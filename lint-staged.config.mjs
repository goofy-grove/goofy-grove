export default {
  '*.md': 'prettier --write',
  'apps/web/{src,stories,.storybook}/**/*.{ts,tsx}':
    'npm --workspace @goofy-grove/web run check:lint:staged:fix --',
  'apps/web/{src,stories,.storybook}/**/*.scss': [
    'npm --workspace @goofy-grove/web run check:styles:staged:fix --',
    'npm --workspace @goofy-grove/web run check:format:staged:fix --',
  ],
  'apps/web/**/*': () => [
    'npm --workspace @goofy-grove/web run check:types',
    'npm --workspace @goofy-grove/web run check:architecture',
    'npm --workspace @goofy-grove/web run check:storybook',
  ],
  'packages/configs/**/*.{json,mjs}': 'prettier --write',
  'packages/configs/**/*': () => 'npm run check:configs',
  'packages/api/**/*.{ts,mjs}': 'prettier --write',
  'packages/api/**/*': () => 'npm run check:api',
  'packages/ui/**/*.{ts,tsx,scss,mjs}': 'prettier --write',
  'packages/ui/**/*': () => 'npm run check:ui',
  'apps/server/**/*.{rs,toml,lock}': () => 'npm run check:rust:fix',
};
