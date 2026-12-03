module.exports = {
  preset: '@react-native/jest-preset',
  // React Navigation publica ESM: Jest tiene que transformarlo.
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|react-native-screens|react-native-safe-area-context)/)',
  ],
  setupFiles: ['./jest.setup.js'],
};
