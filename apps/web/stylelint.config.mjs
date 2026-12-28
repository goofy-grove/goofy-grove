/** @type {import('stylelint').Config} */
export default {
  plugins: ['stylelint-order', 'stylelint-prettier'],
  extends: [
    'stylelint-config-sass-guidelines',
    'stylelint-prettier/recommended',
  ],
  customSyntax: 'postcss-scss',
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
  overrides: [
    {
      files: ['src/app/styles/tokens/_palette.scss'],
      rules: {
        'color-no-hex': null,
      },
    },
    {
      files: ['src/app/styles/tokens/**/*.scss'],
      rules: {
        'declaration-property-value-disallowed-list': null,
      },
    },
  ],
};
