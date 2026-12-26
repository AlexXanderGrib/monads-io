[Monads IO](../../../README.md) / [monads-io/maybe](../README.md) / filterMap

# Function: filterMap()

> **filterMap**\<`A`, `B`\>(`iterable`, `filterMap`): `Generator`\<`B`, `void`, `void`\>

Map each input to a Maybe and yield only the Just values.

## Type Parameters

### A

`A`

### B

`B`

## Parameters

### iterable

`Iterable`\<`A`\>

### filterMap

(`value`, `index`) => [`Maybe`](../type-aliases/Maybe.md)\<`B`\>

## Returns

`Generator`\<`B`, `void`, `void`\>
