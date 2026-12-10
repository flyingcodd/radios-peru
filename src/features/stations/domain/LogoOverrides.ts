import type { Station } from './Station';
import type { StationError } from './StationRepository';
import type { Result } from '../../../shared/lib';

/**
 * Logos corregidos a mano, por id de emisora (el stationuuid de Radio
 * Browser). Reemplazan al logo que trae el catálogo cuando falta o está roto.
 */
export type LogoOverrides = Readonly<Record<string, string>>;

export type CachedLogoOverrides = {
  overrides: LogoOverrides;
  /** Cuándo se descargó (ms desde epoch). */
  updatedAt: number;
};

/** PUERTO: de dónde salen los logos corregidos. */
export interface LogoOverrideRepository {
  /** La última lista guardada en el teléfono. Síncrono: sirve para el primer render. */
  getCached(): CachedLogoOverrides | undefined;
  /** Descarga la lista actual y la guarda para la próxima vez. */
  fetch(signal?: AbortSignal): Promise<Result<LogoOverrides, StationError>>;
}

/** El logo corregido si hay uno; si no, el del catálogo. */
export function resolveLogoUrl(
  station: Pick<Station, 'id' | 'logoUrl'>,
  overrides?: LogoOverrides,
): string | undefined {
  return overrides?.[station.id] ?? station.logoUrl;
}
