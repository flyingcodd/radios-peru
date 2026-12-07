import { HttpError, type HttpClient } from '../http/HttpClient';
import { createAxiosHttpClient } from '../http/createAxiosHttpClient';

// Radio Browser no tiene una URL fija: publica una lista de servidores
// espejo y pide a los clientes elegir uno y cambiar si falla.
// https://api.radio-browser.info
const DISCOVERY_URL = 'https://all.api.radio-browser.info';
const FALLBACK_SERVERS = ['de1.api.radio-browser.info'];
const MAX_ATTEMPTS = 3;

type ServerDto = { name: string };

type Config = { userAgent: string };

/**
 * HttpClient para Radio Browser con descubrimiento de servidores
 * y reintento en otro servidor si uno falla.
 */
export function createRadioBrowserClient({ userAgent }: Config): HttpClient {
  const headers = { 'User-Agent': userAgent };
  const clients = new Map<string, HttpClient>();
  let servers: Promise<string[]> | null = null;
  let current = 0;

  const discovery = createAxiosHttpClient({
    baseURL: DISCOVERY_URL,
    timeout: 5_000,
    headers,
  });

  function getServers(): Promise<string[]> {
    servers ??= discovery
      .get<ServerDto[]>('/json/servers')
      .then(list => {
        const names = shuffle([...new Set(list.map(server => server.name))]);
        return names.length > 0 ? names : FALLBACK_SERVERS;
      })
      .catch(() => {
        servers = null; // la próxima petición vuelve a intentar descubrir
        return FALLBACK_SERVERS;
      });
    return servers;
  }

  function clientFor(host: string): HttpClient {
    let client = clients.get(host);
    if (!client) {
      client = createAxiosHttpClient({ baseURL: `https://${host}`, headers });
      clients.set(host, client);
    }
    return client;
  }

  async function withFailover<T>(run: (client: HttpClient) => Promise<T>) {
    const list = await getServers();
    const attempts = Math.min(list.length, MAX_ATTEMPTS);
    let lastError: unknown;
    for (let i = 0; i < attempts; i++) {
      const host = list[current % list.length];
      try {
        return await run(clientFor(host));
      } catch (error) {
        if (!(error instanceof HttpError) || !error.isRetryable) {
          throw error;
        }
        lastError = error;
        current++; // siguiente servidor
      }
    }
    throw lastError;
  }

  return {
    get: (url, options) => withFailover(c => c.get(url, options)),
    post: (url, body, options) => withFailover(c => c.post(url, body, options)),
    put: (url, body, options) => withFailover(c => c.put(url, body, options)),
    patch: (url, body, options) =>
      withFailover(c => c.patch(url, body, options)),
    delete: (url, options) => withFailover(c => c.delete(url, options)),
  };
}

function shuffle<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
