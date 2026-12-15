# Vue Scoped Context

A pnpm workspace containing a Vue 3 package:

- [`vue-scoped-context`](packages/vue-scoped-context): type-safe, subtree-scoped context utilities.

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
