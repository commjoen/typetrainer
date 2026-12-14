export default [
  { ignores: ['dist/**', 'node_modules/**', 'cypress/screenshots/**', 'cypress/videos/**'] },
  {
    files: ['src/**/*.js', 'test/**/*.js', 'cypress/**/*.js', 'cypress.config.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        document: 'readonly', localStorage: 'readonly', performance: 'readonly',
        setInterval: 'readonly', clearInterval: 'readonly',
        describe: 'readonly', it: 'readonly', beforeEach: 'readonly', cy: 'readonly',
      },
    },
    rules: { 'no-unused-vars': 'error', 'no-undef': 'error' },
  },
];
