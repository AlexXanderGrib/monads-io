# <img src="./favicon.svg" width="44" height="44" align="center" alt=""> Monads IO

[![Tests](https://github.com/AlexXanderGrib/monads-io/actions/workflows/test.yml/badge.svg)](https://github.com/AlexXanderGrib/monads-io/actions/workflows/test.yml)
[![npm](https://img.shields.io/npm/v/monads-io.svg)](https://www.npmjs.com/package/monads-io)
[![MIT license](https://img.shields.io/npm/l/monads-io.svg)](./LICENSE.txt)

Monads IO is a TypeScript and JavaScript library for composing functions that work with optional values, typed results or a single value. It has no runtime dependencies and ships ESM, CommonJS and TypeScript declarations.

[Guide to monads](./docs/what-is-monad.md) · [API reference](./docs/api/README.md) · [Contributing](./CONTRIBUTING.md)

```sh
npm install monads-io
```

## Compose steps with gen

Use [`Maybe.gen`](./docs/api/monads-io/maybe/functions/gen.md) or [`Either.gen`](./docs/api/monads-io/either/functions/gen.md) when later steps need several earlier values. Inside the generator, `yield*` reads a `Just` or `Right`. The first `None` or `Left` stops the computation. Return a plain value and `gen` wraps it once.

```typescript
import * as M from "monads-io/maybe";

const teams = new Map([["ada", "Analysis"]]);

function badge(account?: string) {
  return M.gen(function* () {
    const name = yield* M.fromNullable(account);
    const team = yield* M.fromNullable(teams.get(name));
    return `${name} · ${team}`;
  });
}

console.log(badge("ada").unwrap()); // => ada · Analysis
console.log(badge("bob").isNone()); // => true
```

Use `async function*` for a promise of the result. Mix synchronous steps with `yield* await` for promises of containers. TypeScript combines the error types from each step.

```typescript
import * as E from "monads-io/either";

async function loadTeam(name: string): Promise<E.Either<"unknown account", string>> {
  return name === "ada" ? E.right("Analysis") : E.left("unknown account");
}

function badge(account: string) {
  return E.gen(async function* () {
    const name = account.trim();
    if (!name) return yield* E.left("empty name" as const);
    const team = yield* await loadTeam(name);
    return `${name} · ${team}`;
  });
}

const result: E.Either<"empty name" | "unknown account", string> = await badge("ada");
console.log(result.getRight()); // => ada · Analysis
console.log((await badge("bob")).getLeft()); // => unknown account
console.log((await badge("")).getLeft()); // => empty name
```

Both forms run `finally` on early exit. Exceptions and rejected promises propagate. Use `fromTry` or `fromTryAsync` to turn them into a `Left`. The iterator protocol on these containers is designed for `yield*` inside `gen`. For collection processing, use [the Maybe helpers](./docs/api/monads-io/maybe/README.md).

## Which type fits?

| If your function can…                     | Use                        | Possible outcomes                                              |
| ----------------------------------------- | -------------------------- | -------------------------------------------------------------- |
| Find a record or find nothing             | [`Maybe<T>`](#maybe)       | `Just` holds a value of type `T`, `None` marks absence         |
| Fail for a reason the caller needs        | [`Either<L, R>`](#either)  | `Left` holds an error of type `L`, `Right` a value of type `R` |
| Always supply one value for the next step | [`Identity<T>`](#identity) | One wrapped `T`                                                |

### Maybe

An empty shelf and an unknown product need different labels. `fromNullable` turns only `null` and `undefined` into `None`, so a stock count of zero survives.

```typescript
import { fromNullable } from "monads-io/maybe";

const stock = new Map([["PEN", 0]]);

function label(code?: string) {
  return fromNullable(code)
    .map((value) => value.trim().toUpperCase())
    .chain((key) => fromNullable(stock.get(key)))
    .map((count) => `${count} in stock`)
    .unwrapOr("Unknown product");
}

console.log(label(" pen ")); // => 0 in stock
console.log(label("ink")); // => Unknown product
```

Use `map` when the callback returns a plain value. Use `chain` when the callback returns another `Maybe`. Here the lookup can return `None`, which skips the formatting step. The fallback applies once, at the end.

[Maybe API](./docs/api/monads-io/maybe/README.md) · [Instance methods](./docs/api/monads-io/maybe/Details/classes/MaybeConstructor.md)

### Either

Use `Either` when the caller needs a reason. The left type describes the possible errors. The right type describes a successful result.

```typescript
import { left, right, type Either } from "monads-io/either";

type PortError = "Expected digits" | "Port out of range";

function parsePort(text: string): Either<PortError, number> {
  if (!/^\d+$/.test(text)) return left("Expected digits");
  const port = Number(text);
  return port >= 1 && port <= 65535 ? right(port) : left("Port out of range");
}

function address(text: string) {
  return parsePort(text)
    .map((port) => `localhost:${port}`)
    .match({
      left: (reason) => `Invalid port — ${reason}`,
      right: (host) => host
    });
}

console.log(address("8080")); // => localhost:8080
console.log(address("0")); // => Invalid port — Port out of range
```

`map` and `chain` operate on `Right`. Use `mapLeft` to translate a failure, or `match` to handle both outcomes. To convert thrown exceptions or rejected promises into `Left`, use `fromTry` or `fromTryAsync` with an error mapper.

[Either API](./docs/api/monads-io/either/README.md) · [Instance methods](./docs/api/monads-io/either/Details/classes/EitherConstructor.md)

### Identity

`Identity` keeps a single value in a pipeline. It runs every transformation, including when the value is zero or an empty string. This is useful when reusing a series of steps that expect a container.

```typescript
import { from } from "monads-io/identity";

const slug = from("  Lambda Calculus  ")
  .map((title) => title.trim())
  .map((title) => title.toLowerCase())
  .map((title) => title.replace(/\s+/g, "-"))
  .unwrap();

console.log(slug); // => lambda-calculus
```

[Identity API](./docs/api/monads-io/identity/README.md) · [Instance methods](./docs/api/monads-io/identity/interfaces/Identity.md)

## Imports

Import each constructor from its subpath. In CommonJS, use `const { just } = require("monads-io/maybe")`. The [package root](./docs/api/monads-io/README.md) exports shared functions and error classes. The original `Maybe`, `Either` and `Identity` objects remain available for compatibility.

[`monads-io/types`](./docs/api/monads-io/types/README.md) provides types only. For example, use `import type { Mapper } from "monads-io/types"`.

## Credits

Monads IO builds on [JSMonk’s sweet-monads](https://github.com/JSMonk/sweet-monads). Released under the [MIT license](./LICENSE.txt).
