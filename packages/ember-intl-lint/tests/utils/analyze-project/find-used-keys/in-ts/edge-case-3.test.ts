import { assert, normalizeFile, test } from '@codemod-utils/tests';

import { inJsTs } from '../../../../../src/utils/analyze-project/find-used-keys/index.js';
import { getDependenciesInverse } from '../../../../helpers/index.js';

test('utils | analyze-project | find-used-keys | in-ts > edge case (3)', function () {
  const file = normalizeFile([
    `import Component from '@glimmer/component';`,
    `import { tKey as t } from 'ember-intl';`,
    ``,
    `export default class Hello extends Component {`,
    `  get getter01(): string {`,
    `    return t('key01');`,
    `  }`,
    ``,
    `  get getter02(): string {`,
    `    return intl.t('key02');`,
    `  }`,
    ``,
    `  get getter03(): string {`,
    `    return this.intl.t('key03');`,
    `  }`,
    ``,
    `  get getter04(): string {`,
    `    const { intl } = this;`,
    `    return intl.t('key04');`,
    `  }`,
    ``,
    `  get getter05(): string {`,
    `    const intl = { t: () => {} };`,
    `    return intl.t('key05');`,
    `  }`,
    ``,
    `  get getter06(): string {`,
    `    return t(t('key06'));`,
    `  }`,
    ``,
    `  get getter07(): string {`,
    `    return intl.t(t('key07'));`,
    `  }`,
    ``,
    `  get getter08(): string {`,
    `    return this.intl.t(t('key08'));`,
    `  }`,
    ``,
    `  get getter09(): string {`,
    `    const { intl } = this;`,
    `    return intl.t(t('key09'));`,
    `  }`,
    ``,
    `  get getter10(): string {`,
    `    const intl = { t: () => {} };`,
    `    return intl.t(t('key10'));`,
    `  }`,
    `}`,
    ``,
  ]);

  const keys = inJsTs(file, {
    dependenciesInverse: getDependenciesInverse(),
  });

  assert.deepStrictEqual(keys, [
    'key01',
    'key06',
    'key07',
    'key08',
    'key09',
    'key10',
  ]);
});
