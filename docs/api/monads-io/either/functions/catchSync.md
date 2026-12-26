[Monads IO](../../../README.md) / [monads-io/either](../README.md) / catchSync

# Function: catchSync()

> **catchSync**\<`L`, `R`\>(`method`, `mapCaught?`): [`Either`](../type-aliases/Either.md)\<`L`, `R`\>

Run a callback that already returns an Either and convert exceptions to Left.

## Type Parameters

### L

`L` = `never`

### R

`R` = `never`

## Parameters

### method

() => [`Either`](../type-aliases/Either.md)\<`L`, `R`\>

### mapCaught?

[`MapCaught`](../type-aliases/MapCaught.md)\<`L`\>

## Returns

[`Either`](../type-aliases/Either.md)\<`L`, `R`\>
