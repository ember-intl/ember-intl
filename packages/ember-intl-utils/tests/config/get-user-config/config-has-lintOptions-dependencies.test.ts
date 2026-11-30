import { assert, loadFixture, normalizeFile, test } from '@codemod-utils/tests';

import { getUserConfig } from '../../../src/config.js';

test('src | config | get-user-config > config has lintOptions.dependencies', async function () {
  const inputProject = {
    'ember-intl.config.mjs': normalizeFile([
      `export default {`,
      `  lintOptions: {`,
      `    dependencies: {`,
      `      t: [{ importName: 't', importPath: 'my-app/utils/intl' }],`,
      `      tKey: [{ importName: 'tKey', importPath: 'my-app/utils/intl' }],`,
      `    },`,
      `  },`,
      `};`,
      ``,
    ]),
  };

  const projectRoot =
    'tmp/utils/config/get-user-config/config-has-lintOptions-dependencies';

  loadFixture(inputProject, { projectRoot });

  const userConfig = await getUserConfig(projectRoot);

  assert.deepStrictEqual(userConfig, {
    lintOptions: {
      dependencies: {
        t: [{ importName: 't', importPath: 'my-app/utils/intl' }],
        tKey: [{ importName: 'tKey', importPath: 'my-app/utils/intl' }],
      },
    },
  });
});
