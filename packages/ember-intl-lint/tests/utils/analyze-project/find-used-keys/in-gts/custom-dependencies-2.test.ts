import { assert, normalizeFile, test } from '@codemod-utils/tests';

import { inGjsGts } from '../../../../../src/utils/analyze-project/find-used-keys/index.js';

test('utils | analyze-project | find-used-keys | in-gts > custom dependencies (2)', function () {
  const file = normalizeFile([
    `import { t } from 'ember-intl';`,
    `import translate from 'my-app/utils/translate';`,
    `import { tKey as key } from 'my-app/utils/intl';`,
    ``,
    `const value = key('key03');`,
    ``,
    `<template>`,
    `  {{t "key01"}}`,
    `  {{translate "key02"}}`,
    `</template>`,
    ``,
  ]);

  const keys = inGjsGts(file, {
    dependenciesInverse: new Map([
      ['ember-intl', new Set(['t', 'tKey'])],
      ['ember-intl/helpers/t', new Set(['default'])],
      ['ember-intl/helpers/t-key', new Set(['default'])],
      ['my-app/utils/intl', new Set(['tKey'])],
      ['my-app/utils/translate', new Set(['default'])],
    ]),
  });

  assert.deepStrictEqual(keys, ['key01', 'key02', 'key03']);
});
