[Monads IO](../../../README.md) / [monads-io/identity](../README.md) / chain

# Function: chain()

> **chain**\<`A`, `B`, `P`\>(`map`, ...`parameters`): (`input`) => `Promise`\<[`Identity`](../interfaces/Identity.md)\<`B`\>\>

Create an asynchronous function that chains an Identity-returning computation.

## Type Parameters

### A

`A` = `never`

### B

`B` = `never`

### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md) = \[\]

## Parameters

### map

(`value`, ...`parameters`) => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<[`Identity`](../interfaces/Identity.md)\<`B`\>\>

### parameters

...`P`

## Returns

(`input`) => `Promise`\<[`Identity`](../interfaces/Identity.md)\<`B`\>\>
