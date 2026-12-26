[Monads IO](../../../README.md) / [monads-io/types](../README.md) / Monad

# Interface: Monad\<A\>

Sequence computations with `chain` and flatten one nested layer with `join`.

## Extends

- [`Applicative`](Applicative.md)\<`A`\>

## Extended by

- [`AsyncMonad`](AsyncMonad.md)

## Type Parameters

### A

`A`

## Methods

### apply()

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): [`Applicative`](Applicative.md)\<`B`\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Applicative`](Applicative.md)\<[`Mapper`](../type-aliases/Mapper.md)\<`A`, `B`, `P`\>\>

###### argument

[`Applicative`](Applicative.md)\<`A`\>

###### parameters

...`P`

##### Returns

[`Applicative`](Applicative.md)\<`B`\>

##### Inherited from

[`Applicative`](Applicative.md).[`apply`](Applicative.md#apply)

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): [`Applicative`](Applicative.md)\<`B`\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Applicative`](Applicative.md)\<`A`\>

###### argument

[`Applicative`](Applicative.md)\<[`Mapper`](../type-aliases/Mapper.md)\<`A`, `B`, `P`\>\>

###### parameters

...`P`

##### Returns

[`Applicative`](Applicative.md)\<`B`\>

##### Inherited from

[`Applicative`](Applicative.md).[`apply`](Applicative.md#apply)

---

### chain()

> **chain**\<`B`, `P`\>(`map`, ...`parameters`): `Monad`\<`B`\>

#### Type Parameters

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../type-aliases/Mapper.md)\<`A`, `Monad`\<`B`\>, `P`\>

##### parameters

...`P`

#### Returns

`Monad`\<`B`\>

---

### join()

> **join**\<`A`\>(`this`): `Monad`\<`A`\>

#### Type Parameters

##### A

`A`

#### Parameters

##### this

`Monad`\<`Monad`\<`A`\>\>

#### Returns

`Monad`\<`A`\>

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

[`Applicative`](Applicative.md).[`map`](Applicative.md#map)

---

### pure()

> **pure**(`value`): [`Applicative`](Applicative.md)\<`A`\>

#### Parameters

##### value

`A`

#### Returns

[`Applicative`](Applicative.md)\<`A`\>

#### Inherited from

[`Applicative`](Applicative.md).[`pure`](Applicative.md#pure)
