'use strict';

const tsParser = require('@typescript-eslint/parser');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const prettierConfig = require('eslint-config-prettier/flat');
const prettierPlugin = require('eslint-plugin-prettier');
const globals = require('globals');
const aquaRules = require('./eslint.aqua-rules.cjs');

const dbmGlobals = {
  DBM: 'readonly',
  DatabaseAuth: 'readonly',
  Files: 'readonly',
  Mods: 'readonly',
};

const prettierRecommendedRules = {
  ...prettierConfig.rules,
  'prettier/prettier': ['error', {}, { usePrettierrc: true }],
  'arrow-body-style': 'off',
  'prefer-arrow-callback': 'off',
};

const projectJsRules = {
  'func-name-matching': 0,
  'func-names': 0,
  'no-alert': 0,
  'no-catch-shadow': 0,
  'no-eval': 0,
  'no-negated-condition': 0,
  'no-useless-constructor': 0,
  'prefer-destructuring': 0,
  'prefer-rest-params': 0,
  'block-scoped-var': 'off',
  'no-redeclare': 'off',
  'no-var': 'off',
  'no-case-declarations': 'off',
  'consistent-this': 'off',
  'no-template-curly-in-string': 'off',
  'no-return-await': 'off',
  'no-eq-null': 'off',
  'no-use-before-define': [
    'error',
    {
      functions: false,
      classes: true,
      variables: true,
    },
  ],
  strict: 'off',
  'no-unused-vars': [
    'error',
    {
      args: 'none',
      caughtErrors: 'none',
      varsIgnorePattern: '^_',
    },
  ],
};

const projectTsRules = {
  '@typescript-eslint/no-explicit-any': 'off',
  '@typescript-eslint/no-unused-vars': 'off',
  '@typescript-eslint/no-namespace': 'off',
  '@typescript-eslint/ban-ts-comment': 'off',
  '@typescript-eslint/no-this-alias': 'off',
  '@typescript-eslint/no-require-imports': 'off',
  '@typescript-eslint/no-use-before-define': 'off',
  'no-use-before-define': 'off',
  'no-unused-vars': 'off',
  'no-undef': 'off',
  'prettier/prettier': 'off',
  'spaced-comment': 'off',
  'prefer-template': 'off',
  'no-return-await': 'off',
  'no-else-return': 'off',
  'no-implicit-coercion': 'off',
  'no-case-declarations': 'off',
  'prefer-rest-params': 'off',
  'no-fallthrough': 'off',
  'prefer-const': 'off',
  'no-empty': 'off',
  'no-useless-escape': 'off',
  'prefer-spread': 'off',
  'one-var': 'off',
  'object-shorthand': 'off',
  'no-extra-boolean-cast': 'off',
  'func-names': 'off',
  'func-name-matching': 'off',
  'no-eval': 'off',
  'no-alert': 'off',
  'no-catch-shadow': 'off',
  'no-negated-condition': 'off',
  'no-useless-constructor': 'off',
  'prefer-destructuring': 'off',
};

module.exports = [
  {
    ignores: ['**/node_modules/**', '.eslintcache', 'extensions/dashboard_EXT/data/**'],
  },
  {
    files: ['**/*.{js,cjs,mjs,ts}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: {
        ...globals.browser,
        ...globals.node,
        ...dbmGlobals,
      },
    },
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      ...aquaRules,
      ...prettierRecommendedRules,
      ...projectJsRules,
    },
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2022,
      sourceType: 'module',
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
    },
    rules: {
      ...tsPlugin.configs['flat/eslint-recommended'].rules,
      ...prettierConfig.rules,
      ...projectTsRules,
    },
  },
];
