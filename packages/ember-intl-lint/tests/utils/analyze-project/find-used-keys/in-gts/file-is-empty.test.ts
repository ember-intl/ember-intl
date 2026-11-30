import { assert, test } from '@codemod-utils/tests';

import { inGjsGts } from '../../../../../src/utils/analyze-project/find-used-keys/index.js';
import { getDependenciesInverse } from '../../../../helpers/index.js';

test('utils | analyze-project | find-used-keys | in-gts > file is empty', function () {
  const file = '';

  const keys = inGjsGts(file, {
    dependenciesInverse: getDependenciesInverse(),
  });

  assert.deepStrictEqual(keys, []);
});
