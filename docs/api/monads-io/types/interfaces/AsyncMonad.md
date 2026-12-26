[Monads IO](../../../README.md) / [monads-io/types](../README.md) / AsyncMonad

# Interface: AsyncMonad\<A\>

Sequence computations with `chain` and flatten one nested layer with `join`.

## Extends

- [`Monad`](Monad.md)\<`A`\>
- [`AsyncApplicative`](AsyncApplicative.md)\<`A`\>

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

[`Monad`](Monad.md).[`apply`](Monad.md#apply)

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

[`Monad`](Monad.md).[`apply`](Monad.md#apply)

---

### asyncApply()

#### Call Signature

> **asyncApply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Promise`\<[`Applicative`](Applicative.md)\<`B`\>\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Applicative`](Applicative.md)\<[`Mapper`](../type-aliases/Mapper.md)\<`A`, [`MaybePromiseLike`](../type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>\>

###### argument

[`Applicative`](Applicative.md)\<[`MaybePromiseLike`](../type-aliases/MaybePromiseLike.md)\<`A`\>\>

###### parameters

...`P`

##### Returns

`Promise`\<[`Applicative`](Applicative.md)\<`B`\>\>

##### Inherited from

[`AsyncApplicative`](AsyncApplicative.md).[`asyncApply`](AsyncApplicative.md#asyncapply)

#### Call Signature

> **asyncApply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Promise`\<[`Applicative`](Applicative.md)\<`B`\>\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Applicative`](Applicative.md)\<[`MaybePromiseLike`](../type-aliases/MaybePromiseLike.md)\<`A`\>\>

###### argument

[`Applicative`](Applicative.md)\<[`Mapper`](../type-aliases/Mapper.md)\<`A`, [`MaybePromiseLike`](../type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>\>

###### parameters

...`P`

##### Returns

`Promise`\<[`Applicative`](Applicative.md)\<`B`\>\>

##### Inherited from

[`AsyncApplicative`](AsyncApplicative.md).[`asyncApply`](AsyncApplicative.md#asyncapply)

---

### asyncChain()

> **asyncChain**\<`B`, `P`\>(`map`, ...`parameters`): `Promise`\<`AsyncMonad`\<`B`\>\>

#### Type Parameters

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../type-aliases/Mapper.md)\<`A`, [`MaybePromiseLike`](../type-aliases/MaybePromiseLike.md)\<`AsyncMonad`\<`B`\>\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<`AsyncMonad`\<`B`\>\>

---

### await()

> **await**\<`A`\>(`this`): `Promise`\<`AsyncMonad`\<`A`\>\>

#### Type Parameters

##### A

`A`

#### Parameters

##### this

`AsyncMonad`\<[`MaybePromiseLike`](../type-aliases/MaybePromiseLike.md)\<`A`\>\>

#### Returns

`Promise`\<`AsyncMonad`\<`A`\>\>

---

### chain()

> **chain**\<`B`, `P`\>(`map`, ...`parameters`): [`Monad`](Monad.md)\<`B`\>

#### Type Parameters

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../type-aliases/Mapper.md)\<`A`, [`Monad`](Monad.md)\<`B`\>, `P`\>

##### parameters

...`P`

#### Returns

[`Monad`](Monad.md)\<`B`\>

#### Inherited from

[`Monad`](Monad.md).[`chain`](Monad.md#chain)

---

### join()

> **join**\<`A`\>(`this`): [`Monad`](Monad.md)\<`A`\>

#### Type Parameters

##### A

`A`

#### Parameters

##### this

[`Monad`](Monad.md)\<[`Monad`](Monad.md)\<`A`\>\>

#### Returns

[`Monad`](Monad.md)\<`A`\>

#### Inherited from

[`Monad`](Monad.md).[`join`](Monad.md#join)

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

[`Monad`](Monad.md).[`map`](Monad.md#map)

---

### pure()

> **pure**(`value`): [`Applicative`](Applicative.md)\<`A`\>

#### Parameters

##### value

`A`

#### Returns

[`Applicative`](Applicative.md)\<`A`\>

#### Inherited from

[`Monad`](Monad.md).[`pure`](Monad.md#pure)
