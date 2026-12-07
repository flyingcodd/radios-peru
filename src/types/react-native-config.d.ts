// Tipos de las variables del .env. Agrega aquí cada variable nueva.
declare module 'react-native-config' {
  export interface NativeConfig {
    APP_API_URL?: string;
    COUNTRY_CODE?: string;
  }

  export const Config: NativeConfig;
  export default Config;
}
