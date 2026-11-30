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
> The same file is used for `@ember-intl/lint` and `@ember-intl/vite`. The `Partial`'s in `UserConfig` above mean, you only need to specify the object keys that you need.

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

`@ember-intl/vite` doesn't use `lintOptions`. See [`@ember-intl/lint`](../../ember-intl-lint/docs/configuration.md#lintoptions).
