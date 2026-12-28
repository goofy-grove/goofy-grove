import importAliases from '@dword-design/eslint-plugin-import-alias';
import { createBaseConfig } from '@goofy-grove/configs/eslint/base';
import { createReactConfig } from '@goofy-grove/configs/eslint/react';
import pluginRouter from '@tanstack/eslint-plugin-router';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig(
  globalIgnores([
    'dist',
    'storybook-static',
    'src/app/lib/@tanstack/router/route-tree.gen.ts',
  ]),
  createBaseConfig({
    name: 'web/typescript',
    tsconfigRootDir: import.meta.dirname,
    importOrderPathGroups: [
      { pattern: '@app/**', group: 'internal', position: 'after' },
      { pattern: '@pages/**', group: 'internal', position: 'after' },
      { pattern: '@widgets/**', group: 'internal', position: 'after' },
      { pattern: '@features/**', group: 'internal', position: 'after' },
      { pattern: '@entities/**', group: 'internal', position: 'after' },
      { pattern: '@shared/**', group: 'internal', position: 'after' },
    ],
  }),
  createReactConfig(),
  {
    name: 'web/router',
    files: ['**/*.{ts,tsx}'],
    extends: [
      pluginRouter.configs['flat/recommended'],
      importAliases.configs.recommended,
    ],
    rules: {
      '@dword-design/import-alias/prefer-alias': [
        'error',
        {
          shouldReadTsConfig: true,
          shouldReadBabelConfig: false,
        },
      ],
      '@typescript-eslint/only-throw-error': [
        'error',
        {
          allow: [
            {
              from: 'package',
              package: '@tanstack/router-core',
              name: 'Redirect',
            },
            {
              from: 'package',
              package: '@tanstack/router-core',
              name: 'NotFoundError',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['stories/**/*.{ts,tsx}', '.storybook/**/*.{ts,tsx}'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    files: ['.storybook/**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  {
    files: ['vite.config.ts'],
    languageOptions: { globals: globals.node },
  },
);
