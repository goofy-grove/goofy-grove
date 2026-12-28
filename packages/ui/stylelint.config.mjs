import stylelintConfig from '@goofy-grove/configs/stylelint/base';

export default {
  ...stylelintConfig,
  overrides: [
    {
      files: ['src/styles/tokens/_palette.scss'],
      rules: {
        'color-no-hex': null,
      },
    },
    {
      files: ['src/styles/tokens/**/*.scss'],
      rules: {
        'declaration-property-value-disallowed-list': null,
      },
    },
  ],
};
