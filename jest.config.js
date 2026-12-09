module.exports = {
  preset: '@react-native/jest-preset',
  // Varias dependencias publican ESM: Jest tiene que transformarlas.
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|react-native-screens|react-native-safe-area-context|react-native-reanimated|react-native-worklets|react-native-svg)/)',
  ],
  // Resolver oficial de Reanimated 4: en Jest usa sus versiones web.
  resolver: 'react-native-reanimated/jest/resolver',
  // lucide publica ESM como .mjs para React Native; en Jest se usa su build CommonJS.
  moduleNameMapper: {
    '^lucide-react-native$':
      '<rootDir>/node_modules/lucide-react-native/dist/cjs/lucide-react-native.js',
  },
  setupFiles: ['./jest.setup.js'],
};
