import { createBaseConfig } from '@goofy-grove/configs/eslint/base';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig(
  globalIgnores(['dist']),
  createBaseConfig({
    name: 'api/typescript',
    files: ['**/*.ts'],
    tsconfigRootDir: import.meta.dirname,
  }),
);
