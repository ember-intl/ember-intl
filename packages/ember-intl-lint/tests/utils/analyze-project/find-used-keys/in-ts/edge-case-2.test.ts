import { assert, normalizeFile, test } from '@codemod-utils/tests';

import { inJsTs } from '../../../../../src/utils/analyze-project/find-used-keys/index.js';
import { getDependenciesInverse } from '../../../../helpers/index.js';

test('utils | analyze-project | find-used-keys | in-ts > edge case (2)', function () {
  const file = normalizeFile([
    `import { type Registry as Services, service } from '@ember/service';`,
    `import Component from '@glimmer/component';`,
    `import { tKey } from 'ember-intl';`,
    ``,
    `export default class Hello extends Component {`,
    `  @service('intl') declare x: Services['intl'];`,
    ``,
    `  get getter01(): string {`,
    `    return t('key01');`,
    `  }`,
    ``,
    `  get getter02(): string {`,
    `    return x.t('key02');`,
    `  }`,
    ``,
    `  get getter03(): string {`,
    `    return this.x.t('key03');`,
    `  }`,
    ``,
    `  get getter04(): string {`,
    `    const { x } = this;`,
    `    return x.t('key04');`,
    `  }`,
    ``,
    `  get getter05(): string {`,
    `    const x = { t: () => {} };`,
    `    return x.t('key05');`,
    `  }`,
    ``,
    `  get getter06(): string {`,
    `    return t(tKey('key06'));`,
    `  }`,
    ``,
    `  get getter07(): string {`,
    `    return x.t(tKey('key07'));`,
    `  }`,
    ``,
    `  get getter08(): string {`,
    `    return this.x.t(tKey('key08'));`,
    `  }`,
    ``,
    `  get getter09(): string {`,
    `    const { x } = this;`,
    `    return x.t(tKey('key09'));`,
    `  }`,
    ``,
    `  get getter10(): string {`,
    `    const x = { t: () => {} };`,
    `    return x.t(tKey('key10'));`,
    `  }`,
    `}`,
    ``,
  ]);

  const keys = inJsTs(file, {
    dependenciesInverse: getDependenciesInverse(),
  });

  assert.deepStrictEqual(keys, [
    'key02',
    'key03',
    'key04',
    'key05',
    'key06',
    'key07',
    'key08',
    'key09',
    'key10',
  ]);
});
