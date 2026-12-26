[Monads IO](../../../README.md) / [monads-io/types](../README.md) / Applicative

# Interface: Applicative\<A\>

Wrap a value with `pure` or apply a wrapped function with `apply`.

## Extends

- [`Functor`](Functor.md)\<`A`\>

## Extended by

- [`AsyncApplicative`](AsyncApplicative.md)
- [`Monad`](Monad.md)

## Type Parameters

### A

`A`

## Methods

### apply()

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Applicative`\<`B`\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

##### Parameters

###### this

`Applicative`\<[`Mapper`](../type-aliases/Mapper.md)\<`A`, `B`, `P`\>\>

###### argument

`Applicative`\<`A`\>

###### parameters

...`P`

##### Returns

`Applicative`\<`B`\>

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Applicative`\<`B`\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

##### Parameters

###### this

`Applicative`\<`A`\>

###### argument

`Applicative`\<[`Mapper`](../type-aliases/Mapper.md)\<`A`, `B`, `P`\>\>

###### parameters

...`P`

##### Returns

`Applicative`\<`B`\>

---

### map()

> **map**\<`B`, `P`\>(`map`, ...`parameters`): [`Functor`](Functor.md)\<`B`\>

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

[`Functor`](Functor.md)\<`B`\>

#### Inherited from

[`Functor`](Functor.md).[`map`](Functor.md#map)

---

### pure()

> **pure**(`value`): `Applicative`\<`A`\>

#### Parameters

##### value

`A`

#### Returns

`Applicative`\<`A`\>
