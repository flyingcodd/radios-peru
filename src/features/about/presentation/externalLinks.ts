import { Linking, Platform } from 'react-native';
import { env } from '../../../shared/config';
import {
  ANDROID_PACKAGE,
  CONTACT_EMAIL,
  IOS_APP_STORE_ID,
} from '../domain/appInfo';

/** Hay una ficha de tienda a la que mandar al usuario en esta plataforma. */
export const canRateApp = Platform.OS === 'android' || IOS_APP_STORE_ID !== '';

/** Abre la ficha de la app en Play Store / App Store para calificarla. */
export async function openStoreForRating(): Promise<void> {
  if (Platform.OS === 'ios') {
    await Linking.openURL(
      `itms-apps://apps.apple.com/app/id${IOS_APP_STORE_ID}?action=write-review`,
    );
    return;
  }
  try {
    // Abre la app de Play Store si está instalada.
    await Linking.openURL(`market://details?id=${ANDROID_PACKAGE}`);
  } catch {
    await Linking.openURL(
      `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`,
    );
  }
}

/** Abre el correo con el asunto y la versión de la app ya puestos. */
export function openFeedbackEmail(): Promise<void> {
  const subject = encodeURIComponent('Comentarios sobre Radio Perú');
  const body = encodeURIComponent(
    `\n\n—\nVersión ${env.appVersion} · ${Platform.OS} ${String(Platform.Version)}`,
  );
  return Linking.openURL(
    `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`,
  );
}

/** Página de la librería en npm (pantalla de licencias). */
export function openPackagePage(name: string): Promise<void> {
  return Linking.openURL(`https://www.npmjs.com/package/${name}`);
}
