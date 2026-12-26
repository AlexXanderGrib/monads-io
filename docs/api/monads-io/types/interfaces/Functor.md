[Monads IO](../../../README.md) / [monads-io/types](../README.md) / Functor

# Interface: Functor\<A\>

Map a function over a value while preserving its context.

## Extended by

- [`AsyncFunctor`](AsyncFunctor.md)
- [`Applicative`](Applicative.md)

## Type Parameters

### A

`A`

## Methods

### map()

> **map**\<`B`, `P`\>(`map`, ...`parameters`): `Functor`\<`B`\>

#### Type Parameters

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../type-aliases/Mapper.md)\<`A`, `B`, `P`\>

##### parameters

...`P`

#### Returns

`Functor`\<`B`\>
