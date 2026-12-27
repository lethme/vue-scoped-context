# Vue Scoped Context

A pnpm workspace for [`vue-scoped-context`](packages/vue-scoped-context), a type-safe context library for Vue 3.

## Why scoped context?

Components in a subtree often need to share state and actions without passing props through every intermediate component. `vue-scoped-context` builds on Vue's provide/inject pattern with typed context definitions, per-provider instances, and automatic cleanup when the provider unmounts. Nested providers override the context within their own subtree, so multiple copies of a component can maintain independent state.

## How it works

Define a context with a factory, call `provideNew()` in a provider's setup, and call `use()` in any descendant's setup.

```ts
import { ref } from 'vue';
import { defineContext } from 'vue-scoped-context';

export const Counter = defineContext({
  name: 'Counter',
  factory: () => ({ count: ref(0) }),
});

// In the provider's setup
Counter.provideNew();

// In a descendant's setup
const counter = Counter.use();
```

The package also supports optional lookup with `tryUse()`, lifecycle cleanup with `onDispose`, and an optional Vue DevTools inspector via `vue-scoped-context/devtools`.

Install with `npm i vue-scoped-context` in your Vue project. See the [package README](packages/vue-scoped-context/README.md) for the full guide, API, and DevTools setup.

## Requirements

- Node.js 20 or later
- pnpm 10 or later

## Development

```sh
pnpm install
pnpm build
pnpm test
pnpm typecheck
pnpm lint
```

See the package README for usage and API details. The DevTools inspector is available from the `vue-scoped-context/devtools` subpath.

## Publishing

Build and validate from the workspace root, then publish `vue-scoped-context` from its package directory with `pnpm publish`. Use npm trusted publishing or a narrowly scoped automation token for CI publishing.

## License

MIT. Each package includes its license file.
