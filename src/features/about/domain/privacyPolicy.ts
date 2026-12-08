import { CONTACT_EMAIL } from './appInfo';

// Texto de la política (Figma: 19 · Política de privacidad).
// Un párrafo que empieza con "• " se muestra como viñeta.

export const PRIVACY_POLICY_UPDATED_AT = '2 de diciembre de 2026';

export const PRIVACY_POLICY_INTRO =
  'Radio Perú es una aplicación para escuchar radios del Perú en vivo. No necesitas crear una cuenta y no recopilamos datos personales. Esta política explica qué ocurre con tu información cuando usas la app.';

export const PRIVACY_POLICY_SECTIONS: {
  title: string;
  paragraphs: string[];
}[] = [
  {
    title: '1. Información que se guarda en tu dispositivo',
    paragraphs: [
      'Para que la app funcione guardamos, únicamente en tu teléfono:',
      '• Tu lista de emisoras favoritas.',
      '• Tus preferencias: calidad de audio, temporizador y conexión solo con Wi-Fi.',
      'Estos datos no se envían a ningún servidor nuestro. Se eliminan al desinstalar la app o al borrar sus datos desde los ajustes de tu teléfono.',
    ],
  },
  {
    title: '2. Información que no recopilamos',
    paragraphs: [
      'No pedimos ni almacenamos tu nombre, correo electrónico, número de teléfono, ubicación, contactos, fotos ni identificadores publicitarios. Tampoco vendemos ni compartimos datos personales con terceros.',
    ],
  },
  {
    title: '3. Servicios de terceros',
    paragraphs: [
      'Para mostrarte la lista de emisoras, la app consulta el directorio comunitario Radio Browser. Para reproducir una emisora, tu dispositivo se conecta directamente al servidor de esa emisora.',
      'En ambos casos, esos servicios pueden ver tu dirección IP y datos técnicos básicos de tu conexión, como ocurre al navegar por internet. Cada uno se rige por su propia política de privacidad, sobre la cual Radio Perú no tiene control.',
      'Si decides apoyar el proyecto con una donación, el pago se realiza fuera de Radio Perú, en Yape, y se rige por sus propios términos y política de privacidad. Radio Perú no procesa pagos ni guarda datos de quienes donan.',
    ],
  },
  {
    title: '4. Permisos de la app',
    paragraphs: [
      '• Internet: necesario para cargar y reproducir las emisoras.',
      '• Reproducción en segundo plano: para que la radio siga sonando con la pantalla apagada.',
      '• Controles multimedia y notificación: para pausar o cambiar de emisora desde la pantalla de bloqueo.',
      'No solicitamos acceso a micrófono, cámara, ubicación ni contactos.',
    ],
  },
  {
    title: '5. Contenido de las emisoras',
    paragraphs: [
      'Radio Perú no produce, edita ni aloja las transmisiones. El contenido, los nombres y los logos pertenecen a sus respectivos titulares. Si crees que una emisora no debería aparecer en la app, escríbenos y la revisaremos.',
    ],
  },
  {
    title: '6. Menores de edad',
    paragraphs: [
      'La app no está dirigida a menores de 13 años y no recopila datos de ninguna persona, por lo que tampoco de menores.',
    ],
  },
  {
    title: '7. Tus derechos',
    paragraphs: [
      'De acuerdo con la Ley N.º 29733, Ley de Protección de Datos Personales, y su reglamento, tienes derecho a acceder, rectificar, cancelar y oponerte al tratamiento de tus datos personales. Como Radio Perú no trata datos personales en sus servidores, no hay información tuya que podamos entregar o eliminar; aun así, puedes escribirnos para cualquier consulta.',
    ],
  },
  {
    title: '8. Cambios en esta política',
    paragraphs: [
      'Si hacemos cambios importantes, te lo avisaremos dentro de la app y actualizaremos la fecha que aparece al inicio de este documento.',
    ],
  },
  {
    title: '9. Contacto',
    paragraphs: [
      `¿Tienes preguntas sobre esta política? Escríbenos a ${CONTACT_EMAIL}.`,
    ],
  },
];
