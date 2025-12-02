[**Package**](../../README.md)

***

[Package](../../modules.md) / [either.exports](../README.md) / fromTryAsync

# Function: fromTryAsync()

> **fromTryAsync**\<`L`, `R`\>(`callback`, `mapCaught`): `Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>

Defined in: [either.ts:847](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L847)

## Type Parameters

### L

`L` = `never`

### R

`R` = `never`

## Parameters

### callback

`PromiseLike`\<`R`\> | () => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`R`\>

### mapCaught

[`MapCaught`](../type-aliases/MapCaught.md)\<`L`\> = `eraseType`

## Returns

`Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `R`\>\>
