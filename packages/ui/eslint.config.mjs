import { createBaseConfig } from '@goofy-grove/configs/eslint/base';
import { createReactConfig } from '@goofy-grove/configs/eslint/react';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig(
  globalIgnores(['dist']),
  createBaseConfig({
    name: 'ui/typescript',
    tsconfigRootDir: import.meta.dirname,
  }),
  createReactConfig(),
);
