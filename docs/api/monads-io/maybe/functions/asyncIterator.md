[Monads IO](../../../README.md) / [monads-io/maybe](../README.md) / asyncIterator

# Function: asyncIterator()

> **asyncIterator**\<`T`\>(`callback`): `AsyncGenerator`\<`T`, `void`, `void`\>

Await and yield consecutive Just values until the callback returns None.

## Type Parameters

### T

`T`

## Parameters

### callback

() => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<[`Maybe`](../type-aliases/Maybe.md)\<[`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`T`\>\>\>

## Returns

`AsyncGenerator`\<`T`, `void`, `void`\>
