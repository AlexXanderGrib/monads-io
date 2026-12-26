[Monads IO](../../../README.md) / [monads-io/either](../README.md) / fromPromiseSettledResult

# Function: fromPromiseSettledResult()

> **fromPromiseSettledResult**\<`L`, `T`\>(`result`): [`Either`](../type-aliases/Either.md)\<`L`, `T`\>

Convert one result of `Promise.allSettled` to Right or Left.

## Type Parameters

### L

`L` = `never`

### T

`T` = `never`

## Parameters

### result

`PromiseSettledResult`\<`T`\>

## Returns

[`Either`](../type-aliases/Either.md)\<`L`, `T`\>
