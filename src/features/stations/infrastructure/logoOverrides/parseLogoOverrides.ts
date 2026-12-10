import type { LogoOverrides } from '../../domain/LogoOverrides';

// Formato de logos.json:
// {
//   "version": 2,
//   "baseUrl": "https://.../logos/",          // opcional
//   "logos": {
//     "<stationuuid>": { "name": "Radio X", "logo": "https://... o radio-x.png" }
//   }
// }
// "name" es solo para quien edita el archivo; la app no lo usa. Si "logo" es
// relativo, se arma con baseUrl.

const HTTP_URL = /^https?:\/\//i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function toAbsoluteUrl(logo: string, baseUrl?: string): string | undefined {
  if (HTTP_URL.test(logo)) {
    return logo;
  }
  if (!baseUrl || !HTTP_URL.test(baseUrl)) {
    return undefined;
  }
  return `${baseUrl.replace(/\/+$/, '')}/${logo.replace(/^\/+/, '')}`;
}

/**
 * Valida logos.json y devuelve { id: url absoluta }. Las entradas inválidas
 * se ignoran (una línea mal escrita no tumba toda la lista); si el archivo
 * entero no tiene el formato esperado, lanza.
 */
export function parseLogoOverrides(data: unknown): LogoOverrides {
  if (!isRecord(data) || !isRecord(data.logos)) {
    throw new Error('logos.json no tiene el formato esperado');
  }
  const baseUrl = typeof data.baseUrl === 'string' ? data.baseUrl : undefined;
  const overrides: Record<string, string> = {};
  for (const [id, entry] of Object.entries(data.logos)) {
    const logo = isRecord(entry) ? entry.logo : entry;
    if (typeof logo !== 'string' || !logo.trim()) {
      continue;
    }
    const url = toAbsoluteUrl(logo.trim(), baseUrl);
    if (url) {
      overrides[id.trim()] = url;
    }
  }
  return overrides;
}
