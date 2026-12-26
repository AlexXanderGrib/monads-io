[Monads IO](../../../README.md) / [monads-io/either](../README.md) / fromPromise

# Function: fromPromise()

> **fromPromise**\<`L`, `T`\>(`promise`, `mapCaught?`): `Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `T`\>\>

Map fulfillment to Right and rejection to Left. Supply `mapCaught` to type the failure.

## Type Parameters

### L

`L` = `never`

### T

`T` = `never`

## Parameters

### promise

[`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`T`\>

### mapCaught?

[`MapCaught`](../type-aliases/MapCaught.md)\<`L`\>

## Returns

`Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `T`\>\>
