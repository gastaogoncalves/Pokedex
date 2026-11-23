import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist', 'android', 'node_modules'] },
  js.configs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
    },
    rules: {
      'no-restricted-globals': ['error', { name: 'fetch', message: 'Toda chamada de rede fica em servicos/api.js.' }],
    },
  },
  {
    files: ['src/js/servicos/api.js'],
    rules: { 'no-restricted-globals': 'off' },
  },
  {
    files: ['*.config.js', 'scripts/**/*.mjs'],
    languageOptions: { globals: globals.node },
  },
];
