import type { ImageSourcePropType } from 'react-native';

// Datos del proyecto que se muestran en Acerca de / Apoya / Privacidad.
// TODO: reemplazar por los valores reales antes de publicar.

/** Correo para comentarios y consultas de privacidad. */
export const CONTACT_EMAIL = 'contacto@tudominio.com';

/** Id del paquete en Play Store (android/app/build.gradle). */
export const ANDROID_PACKAGE = 'com.radiosperu';

/** Id numérico de la app en App Store. Vacío = aún no publicada en iOS. */
export const IOS_APP_STORE_ID = '';

/**
 * QR de Yape para donaciones. Exporta la imagen desde Yape, guárdala en
 * assets/ y pon aquí: require('../../../../assets/yape-qr.png')
 */
export const YAPE_QR: ImageSourcePropType | null = null;
