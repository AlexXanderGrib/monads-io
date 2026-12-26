[Monads IO](../../README.md) / [monads-io](../README.md) / bind

# Function: bind()

> **bind**\<`A`, `B`, `P`\>(`map`, `parameters`): (`input`) => `B`

Bind the trailing arguments of a mapper, leaving its first argument open.

## Type Parameters

### A

`A`

### B

`B`

### P

`P` _extends_ [`AnyParameters`](../types/type-aliases/AnyParameters.md)

## Parameters

### map

(`value`, ...`parameters`) => `B`

### parameters

`P`

## Returns

(`input`) => `B`
