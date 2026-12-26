[Monads IO](../../../README.md) / [monads-io/maybe](../README.md) / iterator

# Function: iterator()

> **iterator**\<`T`\>(`callback`): `Generator`\<`T`, `void`, `void`\>

Yield consecutive Just values until the callback returns None.

## Type Parameters

### T

`T`

## Parameters

### callback

() => [`Maybe`](../type-aliases/Maybe.md)\<`T`\>

## Returns

`Generator`\<`T`, `void`, `void`\>
