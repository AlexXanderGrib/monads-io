[Monads IO](../../../README.md) / [monads-io/either](../README.md) / catchAsync

# Function: catchAsync()

> **catchAsync**\<`L`, `R`\>(`method`, `mapCaught?`): `Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>

Await an Either and convert thrown values or rejections to Left.

## Type Parameters

### L

`L`

### R

`R`

## Parameters

### method

`PromiseLike`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\> \| (() => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>)

### mapCaught?

[`MapCaught`](../type-aliases/MapCaught.md)\<`L`\>

## Returns

`Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>
