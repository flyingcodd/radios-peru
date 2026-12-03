/* eslint-env jest */
// Mock oficial de safe-area-context para que los insets existan en los tests.
jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);
