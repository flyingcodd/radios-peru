import axios, { type AxiosRequestConfig } from 'axios';
import { HttpError, type HttpClient, type RequestOptions } from './HttpClient';

export type AxiosHttpClientConfig = {
  baseURL: string;
  /** En ms. @default 10000 */
  timeout?: number;
  headers?: Record<string, string>;
  /** Token para el header Authorization (solo para APIs que lo requieran). */
  getAuthToken?: () =>
    | string
    | null
    | undefined
    | Promise<string | null | undefined>;
};

/** ADAPTADOR: implementa HttpClient con axios. */
export function createAxiosHttpClient(
  config: AxiosHttpClientConfig,
): HttpClient {
  const instance = axios.create({
    baseURL: config.baseURL,
    timeout: config.timeout ?? 10_000,
    headers: { Accept: 'application/json', ...config.headers },
  });

  if (config.getAuthToken) {
    const getAuthToken = config.getAuthToken;
    instance.interceptors.request.use(async axiosConfig => {
      const token = await getAuthToken();
      if (token) {
        axiosConfig.headers.set('Authorization', `Bearer ${token}`);
      }
      return axiosConfig;
    });
  }

  async function request<T>(
    method: AxiosRequestConfig['method'],
    url: string,
    options: RequestOptions = {},
    body?: unknown,
  ): Promise<T> {
    try {
      const response = await instance.request<T>({
        method,
        url,
        data: body,
        params: options.params,
        headers: options.headers,
        signal: options.signal,
      });
      return response.data;
    } catch (error) {
      throw toHttpError(error);
    }
  }

  return {
    get: (url, options) => request('GET', url, options),
    post: (url, body, options) => request('POST', url, options, body),
    put: (url, body, options) => request('PUT', url, options, body),
    patch: (url, body, options) => request('PATCH', url, options, body),
    delete: (url, options) => request('DELETE', url, options),
  };
}

function toHttpError(error: unknown): HttpError {
  if (axios.isCancel(error)) {
    return new HttpError('canceled', 'La petición fue cancelada');
  }
  if (axios.isAxiosError(error)) {
    if (error.response) {
      return new HttpError('http', error.message, {
        status: error.response.status,
        data: error.response.data,
      });
    }
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      return new HttpError('timeout', error.message);
    }
    return new HttpError('network', error.message);
  }
  return new HttpError('network', String(error));
}
