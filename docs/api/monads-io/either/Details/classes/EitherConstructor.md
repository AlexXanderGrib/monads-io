[Monads IO](../../../../README.md) / [monads-io/either](../../README.md) / [Details](../README.md) / EitherConstructor

# Class: EitherConstructor\<L, R\>

Methods shared by both variants of an Either.

## Extended by

- [`Left`](Left.md)
- [`Right`](Right.md)

## Type Parameters

### L

`L`

### R

`R`

## Implements

- [`AsyncMonad`](../../../types/interfaces/AsyncMonad.md)\<`R`\>
- [`Alternative`](../../../types/interfaces/Alternative.md)\<`R`\>
- [`Container`](../../../types/interfaces/Container.md)\<`R`\>
- [`Pipe`](../../../types/interfaces/Pipe.md)
- [`AsyncTap`](../../../types/interfaces/AsyncTap.md)\<`R`\>
- [`Zip`](../../../types/interfaces/Zip.md)\<`R`\>

## Constructors

### Constructor

> **new EitherConstructor**\<`L`, `R`\>(): `EitherConstructor`\<`L`, `R`\>

#### Returns

`EitherConstructor`\<`L`, `R`\>

## Methods

### \[iterator\]()

> **\[iterator\]**(): `Generator`\<[`Left`](Left.md)\<`L`, `never`\>, `R`, `unknown`\>

Delegate with `yield* result` inside [gen](../../functions/gen.md). Only a Left suspends the caller.

#### Returns

`Generator`\<[`Left`](Left.md)\<`L`, `never`\>, `R`, `unknown`\>

---

### any()

> **any**\<`T`\>(`this`): `T`

#### Type Parameters

##### T

`T`

#### Parameters

##### this

[`Either`](../../type-aliases/Either.md)\<`T`, `T`\>

#### Returns

`T`

---

### apply()

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `B`\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Either`](../../type-aliases/Either.md)\<`L`, [`Mapper`](../../../types/type-aliases/Mapper.md)\<`A`, `B`, `P`\>\>

###### argument

[`Either`](../../type-aliases/Either.md)\<`L`, `A`\>

###### parameters

...`P`

##### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `B`\>

##### Implementation of

[`AsyncMonad`](../../../types/interfaces/AsyncMonad.md).[`apply`](../../../types/interfaces/AsyncMonad.md#apply)

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `B`\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Either`](../../type-aliases/Either.md)\<`L`, `A`\>

###### map

[`Either`](../../type-aliases/Either.md)\<`L`, [`Mapper`](../../../types/type-aliases/Mapper.md)\<`A`, `B`, `P`\>\>

###### parameters

...`P`

##### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `B`\>

##### Implementation of

[`AsyncMonad`](../../../types/interfaces/AsyncMonad.md).[`apply`](../../../types/interfaces/AsyncMonad.md#apply)

---

### asyncApply()

#### Call Signature

> **asyncApply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `B`\>\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Either`](../../type-aliases/Either.md)\<`L`, [`Mapper`](../../../types/type-aliases/Mapper.md)\<`A`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>\>

###### argument

[`Either`](../../type-aliases/Either.md)\<`L`, `A`\>

###### parameters

...`P`

##### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `B`\>\>

##### Implementation of

[`AsyncMonad`](../../../types/interfaces/AsyncMonad.md).[`asyncApply`](../../../types/interfaces/AsyncMonad.md#asyncapply)

#### Call Signature

> **asyncApply**\<`A`, `B`, `P`\>(`this`, `map`, ...`parameters`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `B`\>\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Either`](../../type-aliases/Either.md)\<`L`, `A`\>

###### map

[`Either`](../../type-aliases/Either.md)\<`L`, [`Mapper`](../../../types/type-aliases/Mapper.md)\<`A`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>\>

###### parameters

...`P`

##### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `B`\>\>

##### Implementation of

[`AsyncMonad`](../../../types/interfaces/AsyncMonad.md).[`asyncApply`](../../../types/interfaces/AsyncMonad.md#asyncapply)

---

### asyncChain()

> **asyncChain**\<`A`, `B`, `P`\>(`map`, ...`parameters`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>\>

Await a computation that returns an Either for the Right value.

#### Type Parameters

##### A

`A`

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../../type-aliases/Either.md)\<`A`, `B`\>\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>\>

#### Implementation of

[`AsyncMonad`](../../../types/interfaces/AsyncMonad.md).[`asyncChain`](../../../types/interfaces/AsyncMonad.md#asyncchain)

---

### asyncMap()

> **asyncMap**\<`A`, `B`, `P`\>(`map`, ...`parameters`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>\>

#### Type Parameters

##### A

`A`

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>\>

---

### asyncTap()

> **asyncTap**\<`P`\>(`callback`, ...`parameters`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`void`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

#### Implementation of

[`AsyncTap`](../../../types/interfaces/AsyncTap.md).[`asyncTap`](../../../types/interfaces/AsyncTap.md#asynctap)

---

### await()

> **await**\<`T`\>(`this`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `T`\>\>

#### Type Parameters

##### T

`T`

#### Parameters

##### this

[`Either`](../../type-aliases/Either.md)\<`L`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`T`\>\>

#### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `T`\>\>

#### Implementation of

[`AsyncMonad`](../../../types/interfaces/AsyncMonad.md).[`await`](../../../types/interfaces/AsyncMonad.md#await)

---

### biMap()

> **biMap**\<`A`, `B`\>(`mapLeft`, `mapRight`): [`Either`](../../type-aliases/Either.md)\<`A`, `B`\>

#### Type Parameters

##### A

`A`

##### B

`B`

#### Parameters

##### mapLeft

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`L`, `A`\>

##### mapRight

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, `B`\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`A`, `B`\>

---

### chain()

> **chain**\<`A`, `B`, `P`\>(`map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>

Run the next computation on Right. Its error type joins the existing left type.

#### Type Parameters

##### A

`A`

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, [`Either`](../../type-aliases/Either.md)\<`A`, `B`\>, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>

#### Implementation of

[`AsyncMonad`](../../../types/interfaces/AsyncMonad.md).[`chain`](../../../types/interfaces/AsyncMonad.md#chain)

---

### chainLeft()

> **chainLeft**\<`A`, `B`, `P`\>(`map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`A`, `R` \| `B`\>

Recover from Left with another Either, preserving any Right value.

#### Type Parameters

##### A

`A`

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`L`, [`Either`](../../type-aliases/Either.md)\<`A`, `B`\>, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`A`, `R` \| `B`\>

---

### default()

> **default**(`value`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Parameters

##### value

`R`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Implementation of

[`Alternative`](../../../types/interfaces/Alternative.md).[`default`](../../../types/interfaces/Alternative.md#default)

---

### fold()

> **fold**\<`A`, `B`\>(`mapLeft`, `mapRight`): `A` \| `B`

Run the first callback on Left or the second on Right.

#### Type Parameters

##### A

`A`

##### B

`B` = `A`

#### Parameters

##### mapLeft

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`L`, `A`\>

##### mapRight

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, `B`\>

#### Returns

`A` \| `B`

---

### isError()

#### Call Signature

> **isError**\<`T`\>(`predicate`): `this is Left<T, R>`

##### Type Parameters

###### T

`T`

##### Parameters

###### predicate

(`left`) => `left is T`

##### Returns

`this is Left<T, R>`

#### Call Signature

> **isError**(`predicate?`): `this is Left<L, R>`

##### Parameters

###### predicate?

(`left`) => `boolean`

##### Returns

`this is Left<L, R>`

---

### isLeft()

#### Call Signature

> **isLeft**\<`T`\>(`predicate`): `this is Left<T, R>`

##### Type Parameters

###### T

`T`

##### Parameters

###### predicate

(`left`) => `left is T`

##### Returns

`this is Left<T, R>`

#### Call Signature

> **isLeft**(`predicate?`): `this is Left<L, R>`

##### Parameters

###### predicate?

(`left`) => `boolean`

##### Returns

`this is Left<L, R>`

---

### isOk()

#### Call Signature

> **isOk**\<`T`\>(`predicate?`): `this is Right<L, T>`

##### Type Parameters

###### T

`T`

##### Parameters

###### predicate?

(`right`) => `right is T`

##### Returns

`this is Right<L, T>`

#### Call Signature

> **isOk**(`predicate?`): `this is Right<L, R>`

##### Parameters

###### predicate?

(`right`) => `boolean`

##### Returns

`this is Right<L, R>`

---

### isRight()

#### Call Signature

> **isRight**\<`T`\>(`predicate?`): `this is Right<L, T>`

##### Type Parameters

###### T

`T`

##### Parameters

###### predicate?

(`right`) => `right is T`

##### Returns

`this is Right<L, T>`

#### Call Signature

> **isRight**(`predicate?`): `this is Right<L, R>`

##### Parameters

###### predicate?

(`right`) => `boolean`

##### Returns

`this is Right<L, R>`

---

### join()

> **join**\<`L1`, `L2`, `R`\>(`this`): [`Either`](../../type-aliases/Either.md)\<`L1` \| `L2`, `R`\>

Flatten a nested Either, preserving the first Left.

#### Type Parameters

##### L1

`L1`

##### L2

`L2`

##### R

`R`

#### Parameters

##### this

[`Either`](../../type-aliases/Either.md)\<`L1`, [`Either`](../../type-aliases/Either.md)\<`L2`, `R`\>\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L1` \| `L2`, `R`\>

#### Implementation of

[`AsyncMonad`](../../../types/interfaces/AsyncMonad.md).[`join`](../../../types/interfaces/AsyncMonad.md#join)

---

### map()

> **map**\<`T`, `P`\>(`map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `T`\>

Transform a Right value, preserving any Left value.

#### Type Parameters

##### T

`T`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, `T`, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `T`\>

#### Implementation of

[`AsyncMonad`](../../../types/interfaces/AsyncMonad.md).[`map`](../../../types/interfaces/AsyncMonad.md#map)

---

### mapLeft()

> **mapLeft**\<`T`, `P`\>(`map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`T`, `R`\>

Transform a Left value, preserving any Right value.

#### Type Parameters

##### T

`T`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`L`, `T`, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`T`, `R`\>

---

### mapRight()

> **mapRight**\<`T`, `P`\>(`map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `T`\>

#### Type Parameters

##### T

`T`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, `T`, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `T`\>

---

### match()

> **match**\<`A`, `B`\>(`matcher`): `A` \| `B`

Run the handler for the current variant and return its result.

#### Type Parameters

##### A

`A`

##### B

`B`

#### Parameters

##### matcher

###### left

(`left`) => `A`

###### right

(`value`) => `B`

#### Returns

`A` \| `B`

---

### or()

> **or**(`alternative`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Parameters

##### alternative

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Implementation of

[`Alternative`](../../../types/interfaces/Alternative.md).[`or`](../../../types/interfaces/Alternative.md#or)

---

### orAsync()

> **orAsync**(`factory`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

#### Parameters

##### factory

() => [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

#### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

---

### orLazy()

> **orLazy**(`factory`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Parameters

##### factory

() => [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

---

### pipe()

> **pipe**\<`T`, `P`\>(`pipe`, ...`parameters`): `T`

#### Type Parameters

##### T

`T`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### pipe

[`Mapper`](../../../types/type-aliases/Mapper.md)\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>, `T`, `P`\>

##### parameters

...`P`

#### Returns

`T`

#### Implementation of

[`Pipe`](../../../types/interfaces/Pipe.md).[`pipe`](../../../types/interfaces/Pipe.md#pipe)

---

### promise()

> **promise**(): `Promise`\<`R`\>

#### Returns

`Promise`\<`R`\>

---

### pure()

> **pure**(`value`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Parameters

##### value

`R`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Implementation of

[`AsyncMonad`](../../../types/interfaces/AsyncMonad.md).[`pure`](../../../types/interfaces/AsyncMonad.md#pure)

---

### swap()

> **swap**(): [`Either`](../../type-aliases/Either.md)\<`R`, `L`\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`R`, `L`\>

---

### tap()

> **tap**\<`P`\>(`callback`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, `void`, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Implementation of

[`AsyncTap`](../../../types/interfaces/AsyncTap.md).[`tap`](../../../types/interfaces/AsyncTap.md#tap)

---

### tapLeft()

> **tapLeft**\<`P`\>(`callback`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`L`, `void`, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

---

### throw()

> **throw**(): `R`

Return the Right value or throw the Left value unchanged.

#### Returns

`R`

---

### ~~unwrap()~~

> **unwrap**(`message?`): `R`

Return the Right value.

#### Parameters

##### message?

`string` = `UnwrapCustomError.Messages.EITHER_IS_LEFT`

#### Returns

`R`

#### Throws

An [UnwrapCustomError](../../../classes/UnwrapCustomError.md) with the supplied message on Left.

#### Deprecated

Use [throw](#throw) to throw the original Left value or [match](#match) to handle both cases.

#### Implementation of

[`Container`](../../../types/interfaces/Container.md).[`unwrap`](../../../types/interfaces/Container.md#unwrap)

---

### unwrapOr()

> **unwrapOr**\<`T`\>(`value`): `R` \| `T`

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`T`

#### Returns

`R` \| `T`

#### Implementation of

[`Container`](../../../types/interfaces/Container.md).[`unwrapOr`](../../../types/interfaces/Container.md#unwrapor)

---

### unwrapOrElse()

> **unwrapOrElse**\<`T`\>(`fallback`): `R` \| `T`

#### Type Parameters

##### T

`T`

#### Parameters

##### fallback

(`value`) => `T`

#### Returns

`R` \| `T`

---

### ~~value()~~

> **value**(): `L` \| `R`

Return the value held by either variant.

#### Returns

`L` \| `R`

#### Deprecated

Use [fold](#fold) to distinguish the two cases.

---

### zip()

> **zip**\<`A`, `B`\>(`either`): [`Either`](../../type-aliases/Either.md)\<`L` \| `A`, [`Pair`](../../../types/type-aliases/Pair.md)\<`R`, `B`\>\>

#### Type Parameters

##### A

`A`

##### B

`B`

#### Parameters

##### either

[`Either`](../../type-aliases/Either.md)\<`A`, `B`\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, [`Pair`](../../../types/type-aliases/Pair.md)\<`R`, `B`\>\>

#### Implementation of

[`Zip`](../../../types/interfaces/Zip.md).[`zip`](../../../types/interfaces/Zip.md#zip)
