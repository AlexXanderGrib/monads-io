[Monads IO](../../../README.md) / [monads-io/maybe](../README.md) / fromJSON

# Function: fromJSON()

> **fromJSON**\<`T`\>(`serialized`): [`Maybe`](../type-aliases/Maybe.md)\<`T`\>

Rebuild a Maybe from its serialized form.

## Type Parameters

### T

`T`

## Parameters

### serialized

[`SerializedMaybe`](../type-aliases/SerializedMaybe.md)\<`T`\>

## Returns

[`Maybe`](../type-aliases/Maybe.md)\<`T`\>

## Throws

A [DeserializationError](../../classes/DeserializationError.md) for an invalid name.
