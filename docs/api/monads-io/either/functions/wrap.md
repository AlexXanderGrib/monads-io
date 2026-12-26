[Monads IO](../../../README.md) / [monads-io/either](../README.md) / wrap

# Function: wrap()

> **wrap**\<`L`, `R`, `P`\>(`method`, `mapCaught?`): (`this`, ...`parameters`) => [`Either`](../type-aliases/Either.md)\<`L`, `R`\>

Wrap an Either-returning function so thrown values become Left.

## Type Parameters

### L

`L`

### R

`R`

### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

## Parameters

### method

(...`parameters`) => [`Either`](../type-aliases/Either.md)\<`L`, `R`\>

### mapCaught?

[`MapCaught`](../type-aliases/MapCaught.md)\<`L`\>

## Returns

(`this`, ...`parameters`) => [`Either`](../type-aliases/Either.md)\<`L`, `R`\>
