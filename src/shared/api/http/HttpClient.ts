// PUERTO: contrato HTTP que usa la app. Ninguna feature importa axios
// directamente, así se puede cambiar de librería tocando solo el adaptador.

export type QueryParams = Record<
  string,
  string | number | boolean | null | undefined
>;

export type RequestOptions = {
  params?: QueryParams;
  headers?: Record<string, string>;
  /** Para cancelar la petición (TanStack Query entrega uno en queryFn). */
  signal?: AbortSignal;
};

export interface HttpClient {
  get<T>(url: string, options?: RequestOptions): Promise<T>;
  post<T>(url: string, body?: unknown, options?: RequestOptions): Promise<T>;
  put<T>(url: string, body?: unknown, options?: RequestOptions): Promise<T>;
  patch<T>(url: string, body?: unknown, options?: RequestOptions): Promise<T>;
  delete<T>(url: string, options?: RequestOptions): Promise<T>;
}

export type HttpErrorKind =
  /** Sin conexión o el servidor no respondió. */
  | 'network'
  | 'timeout'
  /** El servidor respondió con un status 4xx/5xx. */
  | 'http'
  | 'canceled';

/** Único tipo de error que lanza un HttpClient. */
export class HttpError extends Error {
  readonly kind: HttpErrorKind;
  readonly status?: number;
  readonly data?: unknown;

  constructor(
    kind: HttpErrorKind,
    message: string,
    extra: { status?: number; data?: unknown } = {},
  ) {
    super(message);
    this.name = 'HttpError';
    this.kind = kind;
    this.status = extra.status;
    this.data = extra.data;
  }

  /** Vale la pena reintentar en otro momento u otro servidor. */
  get isRetryable(): boolean {
    return (
      this.kind === 'network' ||
      this.kind === 'timeout' ||
      (this.kind === 'http' && (this.status ?? 0) >= 500)
    );
  }
}
