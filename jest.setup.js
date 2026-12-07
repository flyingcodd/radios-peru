/* eslint-env jest */
// Mock oficial de safe-area-context para que los insets existan en los tests.
jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

// react-native-config es nativo: en los tests se usan valores fijos.
jest.mock('react-native-config', () => ({
  __esModule: true,
  default: { APP_API_URL: 'http://localhost:3000', COUNTRY_CODE: 'PE' },
}));

// react-native-video es nativo: en los tests se reemplaza por un componente vacío.
jest.mock('react-native-video', () => ({
  __esModule: true,
  default: () => null,
}));
