import Config from 'react-native-config';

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
  /** Radio Browser pide un User-Agent que identifique a la app. */
  userAgent: 'RadiosPeru/0.0.1',
} as const;
