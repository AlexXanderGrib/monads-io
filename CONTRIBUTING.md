# Contributing to Monads IO

Use a current Node.js 22 or 24 release with npm. CI runs on both lines.

```sh
npm ci
npm run typecheck
npm run lint
npm test
npm run build
```

Vite builds the CommonJS and ESM entry points. TypeScript emits declarations into the same `dist` directory. Run `npm run build:docs` after changing API comments and commit the generated Markdown in `docs/api`. Check it with `npm run check:docs`.

## Test a package locally

```sh
mkdir -p .cache/package
npm pack --pack-destination .cache/package
npm run test:package -- ".cache/package/monads-io-$(node -p 'require("./package.json").version').tgz"
```

Packing runs the library build. The package test installs the archive in a temporary directory, compiles CommonJS and ESM consumers, and runs the TypeScript examples from the README and guide. Keep examples self-contained and mark each expected line of output with `// =>`.

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). Emojis are welcome.
