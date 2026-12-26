[Monads IO](../../../README.md) / [monads-io/either](../README.md) / fromTryAsync

# Function: fromTryAsync()

> **fromTryAsync**\<`L`, `R`\>(`callback`, `mapCaught?`): `Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>

Await a promise or callback result. Map thrown values and rejections to Left via `mapCaught`.

## Type Parameters

### L

`L` = `never`

### R

`R` = `never`

## Parameters

### callback

`PromiseLike`\<`R`\> \| (() => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`R`\>)

### mapCaught?

[`MapCaught`](../type-aliases/MapCaught.md)\<`L`\> = `eraseType`

## Returns

`Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>
