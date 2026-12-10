import Config from 'react-native-config';
import { dependencies, version } from '../../../package.json';

// Configuración por entorno, leída del .env con react-native-config.
// El resto de la app solo usa `env`, nunca Config directamente.

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Falta ${name} en el .env (ver .env.example)`);
  }
  return value;
}

export const env = {
  /** URL base de la API propia. */
  appApiUrl: required('APP_API_URL', Config.APP_API_URL),
  /** País por defecto para las consultas de emisoras (ISO 3166-1). */
  countryCode: Config.COUNTRY_CODE ?? 'PE',
  /** Logos corregidos a mano para emisoras con el logo roto en Radio Browser. */
  logoOverridesUrl:
    Config.LOGO_OVERRIDES_URL ??
    'https://logos-radio-peru.jhonramos0101.workers.dev/logos.json',
  /** Radio Browser pide un User-Agent que identifique a la app. */
  userAgent: `RadiosPeru/${version}`,
  /** Versión de la app (la de package.json). */
  appVersion: version,
  /** Librerías de las que depende la app (pantalla de licencias). */
  appDependencies: dependencies as Record<string, string>,
} as const;
