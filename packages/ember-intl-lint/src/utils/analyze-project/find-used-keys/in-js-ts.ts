import type { TranslationKey } from '../../../types/index.js';
import { type Data, findDependencies, inJavascript } from './shared/index.js';

export function inJsTs(file: string, data: Data): TranslationKey[] {
  const dependencies = findDependencies(file, data);

  const keys = inJavascript(file, { dependencies });

  return Array.from(new Set(keys)).sort();
}
