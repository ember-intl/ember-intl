import type { DependenciesInverse } from '../../src/types/index.js';

export function getDependenciesInverse(): DependenciesInverse {
  return new Map([
    ['ember-intl', new Set(['t', 'tKey'])],
    ['ember-intl/helpers/t', new Set(['default'])],
    ['ember-intl/helpers/t-key', new Set(['default'])],
  ]);
}
