[Monads IO](../../../README.md) / [monads-io/maybe](../README.md) / chain

# Function: chain()

> **chain**\<`A`, `B`, `P`\>(`map`, ...`parameters`): (`maybe`) => `Promise`\<[`Maybe`](../type-aliases/Maybe.md)\<`B`\>\>

Create an asynchronous function that chains a computation on a Just value.

## Type Parameters

### A

`A` = `never`

### B

`B` = `never`

### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md) = \[\]

## Parameters

### map

(`v`, ...`parameters`) => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<[`Maybe`](../type-aliases/Maybe.md)\<`B`\>\>

### parameters

...`P`

## Returns

(`maybe`) => `Promise`\<[`Maybe`](../type-aliases/Maybe.md)\<`B`\>\>
