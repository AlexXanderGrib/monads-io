[Monads IO](../../../README.md) / [monads-io/types](../README.md) / Tap

# Interface: Tap\<T\>

Observe a value without replacing the container.

## Extended by

- [`AsyncTap`](AsyncTap.md)

## Type Parameters

### T

`T`

## Methods

### tap()

> **tap**\<`P`\>(`callback`, ...`parameters`): `Tap`\<`T`\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../type-aliases/Mapper.md)\<`T`, `void`, `P`\>

##### parameters

...`P`

#### Returns

`Tap`\<`T`\>
