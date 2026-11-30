import { findFiles } from '@codemod-utils/files';
import { parallelize } from '@codemod-utils/threads';

import type {
  DependenciesInverse,
  Options,
  Project,
} from '../../types/index.js';
import { task } from './find-used-keys/task.js';

function getDependenciesInverse(
  config: Options['config'],
): DependenciesInverse {
  const { t, tKey } = config.lintOptions.dependencies;
  const inverseMap: DependenciesInverse = new Map();

  [...t, ...tKey].forEach(({ importName, importPath }) => {
    if (inverseMap.has(importPath)) {
      inverseMap.get(importPath)!.add(importName);
    } else {
      inverseMap.set(importPath, new Set([importName]));
    }
  });

  return inverseMap;
}

export async function findUsedKeys(
  options: Options,
): Promise<Project['usedKeys']> {
  const { config, projectRoot, src } = options;

  const filePaths = findFiles(`${src}/**/*.{gjs,gts,hbs,js,ts}`, {
    ignoreList: ['**/*.d.ts'],
    projectRoot,
  });

  const data = {
    dependenciesInverse: getDependenciesInverse(config),
    projectRoot,
  };

  const datasets: Parameters<typeof task>[] = filePaths.map((filePath) => {
    return [filePath, data];
  });

  const allUsedKeys = await parallelize(task, datasets, {
    importMetaUrl: import.meta.url,
    workerFilePath: './find-used-keys/worker.js',
  });

  return new Set(allUsedKeys.flat().sort());
}
