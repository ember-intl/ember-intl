import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { parseFilePath } from '@codemod-utils/files';

import type {
  DependenciesInverse,
  TranslationKey,
} from '../../../types/index.js';
import {
  inGjsGts,
  inHbs,
  inJsTs,
} from '../../../utils/analyze-project/find-used-keys/index.js';

type Data = {
  dependenciesInverse: DependenciesInverse;
  projectRoot: string;
};

export function task(filePath: string, data: Data): TranslationKey[] {
  const { dependenciesInverse, projectRoot } = data;

  const file = readFileSync(join(projectRoot, filePath), 'utf8');
  const { ext } = parseFilePath(filePath);

  switch (ext) {
    case '.gjs':
    case '.gts': {
      return inGjsGts(file, { dependenciesInverse });
    }

    case '.hbs': {
      return inHbs(file);
    }

    case '.js':
    case '.ts': {
      return inJsTs(file, { dependenciesInverse });
    }

    default: {
      return [];
    }
  }
}
