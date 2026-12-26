# What is a monad?

[Monads IO](../README.md) · [API reference](./api/README.md)

A monad lets you compose functions that return values in the same context. In Monads IO, that context can mean a value might be missing (`Maybe`), a computation might fail (`Either`), or there is exactly one value (`Identity`). Each type defines how to put a value into the context and how to continue with another computation.

## From a value to the next step

Suppose a directory contains a team name for each account. Looking up an account can fail, but putting a name in uppercase always returns a string.

```typescript
import { fromNullable, just, type Maybe } from "monads-io/maybe";

const teams = new Map([["ada", "Analysis"]]);
const findTeam = (account: string) => fromNullable(teams.get(account));

const account = just("ada");
const nested: Maybe<Maybe<string>> = account.map(findTeam);
const team: Maybe<string> = account.chain(findTeam);

console.log(nested.join().unwrap()); // => Analysis
console.log(team.map((name) => name.toUpperCase()).unwrap()); // => ANALYSIS
console.log(just("bob").chain(findTeam).unwrapOr("Unassigned")); // => Unassigned
```

- `just(value)` puts a value in a `Maybe`. Use `fromNullable(value)` when `null` or `undefined` means absence.
- `map(f)` wraps the callback's result. If `f` already returns a `Maybe`, the result has two layers.
- `join()` removes one layer of the same context. `chain(f)` has the same effect as `map(f).join()`.
- A `None` skips both callbacks. `unwrapOr` supplies a fallback. Use `unwrap` only when an absent value should throw.

In Monads IO, the instance method for composing these lookups is `chain`. The separate `Maybe.flatMap` method returns the callback result or `undefined`.

## When the reason matters

Choose `Either` if the caller must distinguish failure cases. This decoder turns an exception into a typed error and then checks the decoded value. A `Left` from the decoder skips validation.

```typescript
import { fromTry, left, right, type Either } from "monads-io/either";

function decodeName(input: string): Either<"bad escape" | "empty", string> {
  return fromTry(
    () => decodeURIComponent(input),
    () => "bad escape" as const
  )
    .map((value) => value.trim())
    .chain((name) => (name ? right(name) : left("empty" as const)));
}

const display = (input: string) =>
  decodeName(input).match({
    left: (reason) => `Rejected — ${reason}`,
    right: (name) => `Hello, ${name}`
  });

console.log(display("Ada%20Lovelace")); // => Hello, Ada Lovelace
console.log(display("%")); // => Rejected — bad escape
console.log(display("%20")); // => Rejected — empty
```

`map` and `chain` let exceptions propagate. Wrap the operation that may throw in `fromTry`. For asynchronous work, `fromTryAsync` also catches promise rejections. Pass an error mapper to give the left side a concrete type.

## Moving between contexts

| Need                                                                  | Operation                                                             |
| --------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Report why a required value is missing                                | `fromMaybe(maybe, reason)` from `monads-io/either`                    |
| Keep only the successful value                                        | `fromEitherRight(result)` from `monads-io/maybe`                      |
| Apply a function that returns a promise of a value                    | `await container.asyncMap(fn)`                                        |
| Apply a function that returns a promise of the same kind of container | `await container.asyncChain(fn)`                                      |
| Run every step on a single value                                      | `from(value)` from `monads-io/identity`, followed by `map` or `chain` |

## Three rules for composition

For pure functions `f` and `g` returning the same kind of container, the following expressions produce equivalent outcomes. Here `pure` stands for `just`, `right` or `from`, and `m` is an existing container.

| Law            | Equivalent expressions                                  |
| -------------- | ------------------------------------------------------- |
| Left identity  | `pure(x).chain(f)` and `f(x)`                           |
| Right identity | `m.chain(pure)` and `m`                                 |
| Associativity  | `m.chain(f).chain(g)` and `m.chain(x => f(x).chain(g))` |

Associativity lets you extract a sequence of steps into a helper without changing where a missing value or failure stops the computation.
