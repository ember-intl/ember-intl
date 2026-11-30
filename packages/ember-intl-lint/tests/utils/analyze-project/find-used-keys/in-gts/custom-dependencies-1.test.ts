import { assert, normalizeFile, test } from '@codemod-utils/tests';

import { inGjsGts } from '../../../../../src/utils/analyze-project/find-used-keys/index.js';

test('utils | analyze-project | find-used-keys | in-gts > custom dependencies (1)', function () {
  const file = normalizeFile([
    `import { t, tKey } from 'ember-intl';`,
    `import { t as appT } from 'my-app/utils/intl';`,
    ``,
    `const key = tKey('key03');`,
    ``,
    `<template>`,
    `  {{t "key01"}}`,
    `  {{appT "key02"}}`,
    `</template>`,
    ``,
  ]);

  const keys = inGjsGts(file, {
    dependenciesInverse: new Map([
      ['ember-intl', new Set(['t', 'tKey'])],
      ['ember-intl/helpers/t', new Set(['default'])],
      ['ember-intl/helpers/t-key', new Set(['default'])],
      ['my-app/utils/intl', new Set(['t'])],
    ]),
  });

  assert.deepStrictEqual(keys, ['key01', 'key02', 'key03']);
});
