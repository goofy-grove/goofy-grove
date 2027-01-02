import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { importX } from 'eslint-plugin-import-x';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const createImportOrderOptions = (pathGroups) => ({
  ...(pathGroups.length > 0 ? { pathGroups } : {}),
  groups: [
    'builtin',
    'external',
    'index',
    'internal',
    'parent',
    'sibling',
    'object',
    'type',
  ],
  'newlines-between': 'always',
  pathGroupsExcludedImportTypes: ['builtin'],
  alphabetize: { order: 'asc', caseInsensitive: true },
});

export const createBaseConfig = ({
  name = 'goofy-grove/typescript',
  files = ['**/*.{ts,tsx}'],
  tsconfigRootDir,
  importOrderPathGroups = [],
} = {}) => {
  if (!tsconfigRootDir) {
    throw new Error('createBaseConfig: tsconfigRootDir is required');
  }

  return {
    name,
    files,
    extends: [
      js.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      importX.flatConfigs.recommended,
      importX.flatConfigs.typescript,
      eslintPluginPrettierRecommended,
    ],
    plugins: {
      '@stylistic': stylistic,
    },
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir,
      },
    },
    settings: {
      'import-x/resolver-next': [
        createTypeScriptImportResolver({
          alwaysTryTypes: true,
          project: `${tsconfigRootDir}/tsconfig.json`,
        }),
      ],
    },
    rules: {
      'no-nested-ternary': 'error',
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: 'if', next: '*' },
        {
          blankLine: 'always',
          prev: '*',
          next: ['if', 'for', 'while', 'switch', 'try'],
        },
        { blankLine: 'always', prev: '*', next: 'return' },
        { blankLine: 'always', prev: ['const', 'let'], next: '*' },
        {
          blankLine: 'any',
          prev: ['const', 'let'],
          next: ['const', 'let'],
        },
        {
          blankLine: 'always',
          prev: ['multiline-const', 'multiline-let'],
          next: '*',
        },
        {
          blankLine: 'always',
          prev: '*',
          next: ['multiline-const', 'multiline-let'],
        },
      ],
      '@typescript-eslint/no-misused-promises': [
        'error',
        {
          checksVoidReturn: {
            attributes: false,
          },
        },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_' },
      ],
      'import-x/no-absolute-path': 'error',
      'import-x/no-named-as-default': 'off',
      'import-x/no-relative-parent-imports': 'off',
      'import-x/no-relative-packages': 'off',
      'import-x/order': [
        'error',
        createImportOrderOptions(importOrderPathGroups),
      ],
      'class-methods-use-this': 'error',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      curly: ['error', 'all'],
    },
  };
};
