[Monads IO](../../../../README.md) / [monads-io/either](../../README.md) / [Details](../README.md) / Right

# Class: Right\<L, R\>

Methods shared by both variants of an Either.

## Extends

- [`EitherConstructor`](EitherConstructor.md)\<`L`, `R`\>

## Type Parameters

### L

`L`

### R

`R`

## Implements

- [`SerializedRight`](../type-aliases/SerializedRight.md)\<`R`\>

## Properties

### ~~right~~

> `readonly` **right**: `R`

#### Deprecated

Use [getRight](#getright) to read the Right value.

#### Implementation of

`SerializedRight.right`

## Accessors

### \[toStringTag\]

#### Get Signature

> **get** **\[toStringTag\]**(): [`Right`](../../enumerations/EitherType.md#right)

##### Returns

[`Right`](../../enumerations/EitherType.md#right)

---

### name

#### Get Signature

> **get** **name**(): `"Either"`

##### Returns

`"Either"`

#### Implementation of

`SerializedRight.name`

---

### type

#### Get Signature

> **get** **type**(): [`Right`](../../enumerations/EitherType.md#right)

##### Returns

[`Right`](../../enumerations/EitherType.md#right)

#### Implementation of

`SerializedRight.type`

## Methods

### \[iterator\]()

> **\[iterator\]**(): `Generator`\<[`Left`](Left.md)\<`L`, `never`\>, `R`, `unknown`\>

Delegate with `yield* result` inside [gen](../../functions/gen.md). Only a Left suspends the caller.

#### Returns

`Generator`\<[`Left`](Left.md)\<`L`, `never`\>, `R`, `unknown`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`[iterator]`](EitherConstructor.md#iterator)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`any`](EitherConstructor.md#any)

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

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`apply`](EitherConstructor.md#apply)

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

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`apply`](EitherConstructor.md#apply)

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

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`asyncApply`](EitherConstructor.md#asyncapply)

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

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`asyncApply`](EitherConstructor.md#asyncapply)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`asyncChain`](EitherConstructor.md#asyncchain)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`asyncMap`](EitherConstructor.md#asyncmap)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`asyncTap`](EitherConstructor.md#asynctap)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`await`](EitherConstructor.md#await)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`biMap`](EitherConstructor.md#bimap)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`chain`](EitherConstructor.md#chain)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`chainLeft`](EitherConstructor.md#chainleft)

---

### default()

> **default**(`value`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Parameters

##### value

`R`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`default`](EitherConstructor.md#default)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`fold`](EitherConstructor.md#fold)

---

### getError()

> **getError**(): `undefined`

#### Returns

`undefined`

---

### getLeft()

> **getLeft**(): `undefined`

#### Returns

`undefined`

---

### getRight()

> **getRight**(): `R`

#### Returns

`R`

---

### getValue()

> **getValue**(): `R`

#### Returns

`R`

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

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isError`](EitherConstructor.md#iserror)

#### Call Signature

> **isError**(`predicate?`): `this is Left<L, R>`

##### Parameters

###### predicate?

(`left`) => `boolean`

##### Returns

`this is Left<L, R>`

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isError`](EitherConstructor.md#iserror)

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

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isLeft`](EitherConstructor.md#isleft)

#### Call Signature

> **isLeft**(`predicate?`): `this is Left<L, R>`

##### Parameters

###### predicate?

(`left`) => `boolean`

##### Returns

`this is Left<L, R>`

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isLeft`](EitherConstructor.md#isleft)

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

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isOk`](EitherConstructor.md#isok)

#### Call Signature

> **isOk**(`predicate?`): `this is Right<L, R>`

##### Parameters

###### predicate?

(`right`) => `boolean`

##### Returns

`this is Right<L, R>`

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isOk`](EitherConstructor.md#isok)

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

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isRight`](EitherConstructor.md#isright)

#### Call Signature

> **isRight**(`predicate?`): `this is Right<L, R>`

##### Parameters

###### predicate?

(`right`) => `boolean`

##### Returns

`this is Right<L, R>`

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isRight`](EitherConstructor.md#isright)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`join`](EitherConstructor.md#join)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`map`](EitherConstructor.md#map)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`mapLeft`](EitherConstructor.md#mapleft)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`mapRight`](EitherConstructor.md#mapright)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`match`](EitherConstructor.md#match)

---

### move()

> **move**\<`T`\>(): `Right`\<`T`, `R`\>

Reuse this Right with a different type for the absent Left value.

#### Type Parameters

##### T

`T` = `never`

#### Returns

`Right`\<`T`, `R`\>

---

### or()

> **or**(`alternative`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Parameters

##### alternative

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`or`](EitherConstructor.md#or)

---

### orAsync()

> **orAsync**(`factory`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

#### Parameters

##### factory

() => [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

#### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`orAsync`](EitherConstructor.md#orasync)

---

### orLazy()

> **orLazy**(`factory`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Parameters

##### factory

() => [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`orLazy`](EitherConstructor.md#orlazy)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`pipe`](EitherConstructor.md#pipe)

---

### promise()

> **promise**(): `Promise`\<`R`\>

#### Returns

`Promise`\<`R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`promise`](EitherConstructor.md#promise)

---

### pure()

> **pure**(`value`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Parameters

##### value

`R`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`pure`](EitherConstructor.md#pure)

---

### swap()

> **swap**(): [`Either`](../../type-aliases/Either.md)\<`R`, `L`\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`R`, `L`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`swap`](EitherConstructor.md#swap)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`tap`](EitherConstructor.md#tap)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`tapLeft`](EitherConstructor.md#tapleft)

---

### throw()

> **throw**(): `R`

Return the Right value or throw the Left value unchanged.

#### Returns

`R`

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`throw`](EitherConstructor.md#throw)

---

### toJSON()

> **toJSON**(): [`SerializedRight`](../type-aliases/SerializedRight.md)\<`R`\>

#### Returns

[`SerializedRight`](../type-aliases/SerializedRight.md)\<`R`\>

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`unwrap`](EitherConstructor.md#unwrap)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`unwrapOr`](EitherConstructor.md#unwrapor)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`unwrapOrElse`](EitherConstructor.md#unwraporelse)

---

### ~~value()~~

> **value**(): `L` \| `R`

Return the value held by either variant.

#### Returns

`L` \| `R`

#### Deprecated

Use [fold](#fold) to distinguish the two cases.

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`value`](EitherConstructor.md#value)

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

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`zip`](EitherConstructor.md#zip)

---

### create()

> `static` **create**\<`R`, `L`\>(`right`): `Right`\<`L`, `R`\>

#### Type Parameters

##### R

`R`

##### L

`L` = `unknown`

#### Parameters

##### right

`R`

#### Returns

`Right`\<`L`, `R`\>
