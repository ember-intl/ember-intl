import baseConfiguration from '@shared-configs/eslint-node/typescript';

export default [
  ...baseConfiguration,
  {
    ignores: ['src/snippets/'],
  },
];
