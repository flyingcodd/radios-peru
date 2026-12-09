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

// react-native-mmkv es nativo (Nitro): en los tests se guarda en memoria.
jest.mock('react-native-mmkv', () => ({
  createMMKV: () => {
    const values = new Map();
    return {
      getString: key => values.get(key),
      set: (key, value) => values.set(key, value),
      remove: key => values.delete(key),
      clearAll: () => values.clear(),
    };
  },
}));

// Mock oficial de netinfo: el módulo nativo no existe en los tests.
jest.mock('@react-native-community/netinfo', () =>
  require('@react-native-community/netinfo/jest/netinfo-mock'),
);
