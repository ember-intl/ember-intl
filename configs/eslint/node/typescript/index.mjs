import baseConfiguration from '@ijlee2-frontend-configs/eslint-node/typescript';

export default [
  {
    ignores: [
      'dist/',
      'dist-for-testing/',
      'node_modules/',
      'src/blueprints/',
      'tests/fixtures/',
      'tmp/',
      '.*/',
    ],
  },
  ...baseConfiguration,
];
