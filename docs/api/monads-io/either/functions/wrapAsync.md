[Monads IO](../../../README.md) / [monads-io/either](../README.md) / wrapAsync

# Function: wrapAsync()

> **wrapAsync**\<`L`, `R`, `P`\>(`method`): (`this`, ...`parameters`) => `Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>

Wrap an Either-returning function so thrown values and rejections become Left.

## Type Parameters

### L

`L`

### R

`R`

### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

## Parameters

### method

(...`parameters`) => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>

## Returns

(`this`, ...`parameters`) => `Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>
