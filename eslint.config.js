import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['node_modules/', 'coverage/', 'js/lib/'] },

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
  // A normal script, not a module
  {
    files: ['js/theme-init.js'],
    languageOptions: { sourceType: 'script' },
    rules: { 'no-var': 'off' },
  },

  // Node scripts and config files
  {
    files: ['scripts/**/*.js', 'tests/**/*.js', '*.config.js'],
    languageOptions: { globals: globals.node },
  },

  // Tests also have describe, test and expect
  {
    files: ['tests/**/*.test.js'],
    languageOptions: { globals: globals.jest },
  },
];
