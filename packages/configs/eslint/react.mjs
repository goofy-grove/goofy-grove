import { importX } from 'eslint-plugin-import-x';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export const createReactConfig = ({
  name = 'goofy-grove/react',
  files = ['**/*.{ts,tsx}'],
} = {}) => ({
  name,
  files,
  extends: [
    reactHooks.configs.flat['recommended-latest'],
    reactRefresh.configs.vite,
    importX.flatConfigs.react,
  ],
});
