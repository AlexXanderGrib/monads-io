[**Package**](../../README.md)

***

[Package](../../modules.md) / [either.exports](../README.md) / fromTry

# Function: fromTry()

> **fromTry**\<`L`, `T`\>(`callback`, `mapCaught`): [`Either`](../type-aliases/Either.md)\<`L`, `T`\>

Defined in: [either.ts:836](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L836)

## Type Parameters

### L

`L` = `never`

### T

`T` = `never`

## Parameters

### callback

() => `T`

### mapCaught

[`MapCaught`](../type-aliases/MapCaught.md)\<`L`\> = `eraseType`

## Returns

[`Either`](../type-aliases/Either.md)\<`L`, `T`\>
