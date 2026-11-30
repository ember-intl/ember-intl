# Configuration

A configuration file is used to handle these cases:

- Account for translations from addons
- Configure build
- Configure lint

To get started, create the file `ember-intl.config.{js,mjs}` in the root directory and default-export an object.

```js
export default {};
```

The object takes the following shape:

```ts
type UserConfig = Partial<{
  addonPaths: string[];
  buildOptions: Partial<{
    fallbackLocale: string | undefined;
    namespaceKeysByDir: boolean;
    translationsDir: string;
  }>;
  lintOptions: Partial<{
    dependencies: Partial<
      Record<'t' | 'tKey', { importName: string; importPath: string; }[]>
    >;
    rules: Partial<Record<LintRule, boolean | LintRuleOptions>>;
  }>;
}>;
```

> [!TIP]
>
> The same file is used for `@ember-intl/lint` and `@ember-intl/vite`. The `Partial`'s in the `UserConfig` mean, you only need to specify the object keys that you need.

> [!TIP]
>
> Create the file `ember-intl.config.{mts,ts}` to get type checks.
>
> ```ts
> import type { UserConfig } from 'ember-intl/config';
>
> export default {
>   // ...
> } satisfies UserConfig;
> ```
>
> `UserConfig` uses `Partial`'s, which can unintentionally allow `undefined`. In `tsconfig.json`, set `compilerOptions.exactOptionalPropertyTypes` to `true` for strict type checks.


## addonPaths

To include an addon's translations, specify the relative path to the addon's root.

```js
export default {
  addonPaths: ['node_modules/my-v1-addon', 'node_modules/my-v2-addon'],
};
```

Note, if multiple addons define the same key, the last appearing addon's translation wins. (As always, the app's translation takes precedence over an addon's.)


## buildOptions

Build options change how translations are loaded and merged.

```js
export default {
  buildOptions: {
    fallbackLocale: 'en-us',
  },
};
```

For more information, see the [documentation site](https://ember-intl.github.io/ember-intl/docs/advanced/configuration-file#build-options).


## lintOptions

### dependencies

To find the translation keys in use, `@ember-intl/lint` looks for imports from the `ember-intl` package:

```ts
// Named imports
import { t, tKey } from 'ember-intl';

// Default imports
import t from 'ember-intl/helpers/t';
import tKey from 'ember-intl/helpers/t-key';
```

If you have custom definitions of `t` and `tKey`, you can tell `@ember-intl/lint` to account for them in `*.{gjs,gts,js,ts}` files:

```js
export default {
  lintOptions: {
    dependencies: {
      t: [{ importName: 't', importPath: 'my-app/utils/intl' }],
      tKey: [{ importName: 'tKey', importPath: 'my-app/utils/intl' }],
    },
  },
};
```

```ts
/* app/utils/intl.ts */
export function t(key: string): string { /* ... */ }
export function tKey(key: string): string { /* ... */ }
```

For a default export, set the value of `importName` to `'default'`. Relative import paths are not supported.


### rules

To disable a rule, pass `false`.

```js
export default {
  lintOptions: {
    rules: {
      'no-inconsistent-messages': false,
    },
  },
};
```

Lint rules may provide options (always configured as an object). For example, a rule may allow the `ignores` option so that you can ignore translation keys that fail.

```js
export default {
  lintOptions: {
    rules: {
      'no-unused-keys': {
        ignores: ['hello.message', /^backend\.error\./],
      },
    },
  },
};
```

See [docs/lint-rules](./lint-rules) to learn more about each rule and the options that it supports.
