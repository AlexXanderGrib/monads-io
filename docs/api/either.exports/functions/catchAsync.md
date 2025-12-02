[**Package**](../../README.md)

***

[Package](../../modules.md) / [either.exports](../README.md) / catchAsync

# Function: catchAsync()

> **catchAsync**\<`L`, `R`\>(`method`, `mapCaught?`): `Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>

Defined in: [either.ts:821](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L821)

## Type Parameters

### L

`L`

### R

`R`

## Parameters

### method

`PromiseLike`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\> | () => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>

### mapCaught?

[`MapCaught`](../type-aliases/MapCaught.md)\<`L`\>

## Returns

`Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>
