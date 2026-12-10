// Tipos de las variables del .env. Agrega aquí cada variable nueva.
declare module 'react-native-config' {
  export interface NativeConfig {
    APP_API_URL?: string;
    COUNTRY_CODE?: string;
    LOGO_OVERRIDES_URL?: string;
  }

  export const Config: NativeConfig;
  export default Config;
}
