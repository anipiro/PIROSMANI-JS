// ESLint finds likely bugs (unused variables, unreachable code, `any`...).
// Prettier only handles formatting. (lecture 10)
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default [
  { ignores: ['node_modules/', 'js/lib/', 'coverage/'] },

  js.configs.recommended,

  // Browser code
  {
    files: ['js/**/*.js'],
    languageOptions: { globals: globals.browser },
    rules: {
      'prefer-const': 'error',
      'no-var': 'error',
      eqeqeq: 'error',
    },
  },
  // theme-init.js is a classic script that uses `var` on purpose.
  {
    files: ['js/theme-init.js'],
    languageOptions: { sourceType: 'script' },
    rules: { 'no-var': 'off' },
  },

  // Node scripts and config files
  {
    files: ['scripts/**/*.js', '*.config.js', '*.config.cjs'],
    languageOptions: { globals: globals.node },
  },

  // TypeScript
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ['src/**/*.ts'],
  })),
  {
    files: ['src/**/*.ts'],
    rules: { '@typescript-eslint/no-explicit-any': 'error' },
  },
  {
    files: ['src/**/*.test.ts'],
    languageOptions: { globals: globals.jest },
  },
];
