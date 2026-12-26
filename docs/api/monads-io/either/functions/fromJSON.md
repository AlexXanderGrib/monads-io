[Monads IO](../../../README.md) / [monads-io/either](../README.md) / fromJSON

# Function: fromJSON()

> **fromJSON**\<`L`, `R`\>(`serialized`): [`Either`](../type-aliases/Either.md)\<`L`, `R`\>

Rebuild an Either from its serialized form.

## Type Parameters

### L

`L`

### R

`R`

## Parameters

### serialized

[`SerializedEither`](../type-aliases/SerializedEither.md)\<`L`, `R`\>

## Returns

[`Either`](../type-aliases/Either.md)\<`L`, `R`\>

## Throws

A [DeserializationError](../../classes/DeserializationError.md) for an invalid name or variant.
