// Reglas estrictas: formato (Prettier) y calidad de código son errores.
// `npm run lint` falla con cualquier error o warning (--max-warnings 0).
module.exports = {
  root: true,
  extends: [
    '@react-native',
    'plugin:@tanstack/query/recommended',
    // Corre Prettier como regla de ESLint (espacios, comillas, punto y coma,
    // comas...). Va al final para desactivar reglas de formato que choquen.
    'plugin:prettier/recommended',
  ],
  ignorePatterns: ['node_modules/', 'android/', 'ios/', 'coverage/', 'vendor/'],
  rules: {
    'prettier/prettier': 'error',
    eqeqeq: ['error', 'smart'],
    curly: ['error', 'all'],
    'no-var': 'error',
    'prefer-const': 'error',
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'react-hooks/exhaustive-deps': 'error',
    'react-native/no-inline-styles': 'error',
    'eslint-comments/no-unused-disable': 'error',
  },
  overrides: [
    {
      // Reglas de TypeScript que usan la información de tipos (como NestJS).
      files: ['*.ts', '*.tsx'],
      extends: ['plugin:@typescript-eslint/recommended-type-checked'],
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
      rules: {
        '@typescript-eslint/no-explicit-any': 'error',
        '@typescript-eslint/no-floating-promises': 'error',
        '@typescript-eslint/consistent-type-imports': [
          'error',
          { fixStyle: 'inline-type-imports' },
        ],
        '@typescript-eslint/no-unused-vars': [
          'error',
          { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
        ],
      },
    },
  ],
};
