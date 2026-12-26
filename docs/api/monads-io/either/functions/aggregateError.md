[Monads IO](../../../README.md) / [monads-io/either](../README.md) / aggregateError

# Function: aggregateError()

> **aggregateError**\<`T`\>(`values`, `message`): `AggregateError` \| `undefined`

Combine all Left values in an AggregateError. Return undefined when all results are Right.

## Type Parameters

### T

`T` = `unknown`

## Parameters

### values

[`Either`](../type-aliases/Either.md)\<`T`, `unknown`\>[]

### message

`string` \| ((`lefts`) => `string` \| `undefined`) \| `undefined`

## Returns

`AggregateError` \| `undefined`
