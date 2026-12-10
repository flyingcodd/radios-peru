import { HttpError, type HttpClient } from '../../../../shared/api';
import { err, ok } from '../../../../shared/lib';
import type {
  CachedLogoOverrides,
  LogoOverrideRepository,
} from '../../domain/LogoOverrides';
import type { StationError } from '../../domain/StationRepository';
import { parseLogoOverrides } from './parseLogoOverrides';

/** Lo mínimo que se necesita del almacenamiento local (MMKV lo cumple). */
export type KeyValueCache = {
  getString(key: string): string | undefined;
  set(key: string, value: string): void;
};

const CACHE_KEY = 'logo-overrides';

/**
 * ADAPTADOR: lee logos.json del Worker de Cloudflare y guarda la última
 * copia en el teléfono, para tener los logos sin red y desde el arranque.
 */
export class RemoteLogoOverrideRepository implements LogoOverrideRepository {
  /** `http` ya apunta a logos.json (su baseURL es la URL del archivo). */
  constructor(
    private readonly http: HttpClient,
    private readonly cache: KeyValueCache,
  ) {}

  getCached(): CachedLogoOverrides | undefined {
    const raw = this.cache.getString(CACHE_KEY);
    if (!raw) {
      return undefined;
    }
    try {
      const cached = JSON.parse(raw) as CachedLogoOverrides;
      if (
        typeof cached.updatedAt === 'number' &&
        typeof cached.overrides === 'object' &&
        cached.overrides !== null
      ) {
        return cached;
      }
    } catch {
      // Copia corrupta: se ignora y se vuelve a descargar.
    }
    return undefined;
  }

  async fetch(signal?: AbortSignal) {
    try {
      const data = await this.http.get<unknown>('', { signal });
      const overrides = parseLogoOverrides(data);
      const cached: CachedLogoOverrides = { overrides, updatedAt: Date.now() };
      this.cache.set(CACHE_KEY, JSON.stringify(cached));
      return ok(overrides);
    } catch (error) {
      return err(toStationError(error));
    }
  }
}

function toStationError(error: unknown): StationError {
  if (error instanceof HttpError && error.kind !== 'http') {
    return { kind: 'network' };
  }
  // Status 4xx/5xx o un JSON con formato inválido.
  return { kind: 'unavailable' };
}
