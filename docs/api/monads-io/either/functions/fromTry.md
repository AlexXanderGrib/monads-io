[Monads IO](../../../README.md) / [monads-io/either](../README.md) / fromTry

# Function: fromTry()

> **fromTry**\<`L`, `T`\>(`callback`, `mapCaught?`): [`Either`](../type-aliases/Either.md)\<`L`, `T`\>

Run a callback and wrap its result in Right. A thrown value becomes Left via `mapCaught`.

## Type Parameters

### L

`L` = `never`

### T

`T` = `never`

## Parameters

### callback

() => `T`

### mapCaught?

[`MapCaught`](../type-aliases/MapCaught.md)\<`L`\> = `eraseType`

## Returns

[`Either`](../type-aliases/Either.md)\<`L`, `T`\>
