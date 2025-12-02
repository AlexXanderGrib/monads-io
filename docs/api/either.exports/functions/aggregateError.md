[**Package**](../../README.md)

***

[Package](../../modules.md) / [either.exports](../README.md) / aggregateError

# Function: aggregateError()

> **aggregateError**\<`T`\>(`values`, `message`): `AggregateError` \| `undefined`

Defined in: [either.ts:708](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L708)

## Type Parameters

### T

`T` = `unknown`

## Parameters

### values

[`Either`](../type-aliases/Either.md)\<`T`, `unknown`\>[]

### message

`string` | (`lefts`) => `string` \| `undefined` | `undefined`

## Returns

`AggregateError` \| `undefined`
