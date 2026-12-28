import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const resolve = (specifier) => require.resolve(specifier);

export default {
  plugins: [resolve('stylelint-order'), resolve('stylelint-prettier')],
  extends: [
    resolve('stylelint-config-sass-guidelines'),
    resolve('stylelint-prettier/recommended'),
  ],
  customSyntax: resolve('postcss-scss'),
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla'],
    'declaration-property-value-disallowed-list': {
      '/.*/': ['/var\\(--palette-/'],
    },
    'property-no-unknown': true,
    'max-nesting-depth': null,
    'selector-no-qualifying-type': null,
    'selector-max-id': 1,
    'selector-class-pattern': [
      '^[a-z0-9]+(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)*(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?$',
      {
        message: 'Selector should use kebab-case with optional BEM suffixes.',
      },
    ],
  },
};
