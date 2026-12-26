[Monads IO](../../../../README.md) / [monads-io/maybe](../../README.md) / [Details](../README.md) / Just

# Class: Just\<T\>

Methods shared by both variants of a Maybe.

## Extends

- [`MaybeConstructor`](MaybeConstructor.md)\<`T`\>

## Type Parameters

### T

`T`

## Implements

- [`SerializedJust`](../type-aliases/SerializedJust.md)\<`T`\>

## Properties

### ~~value~~

> `readonly` **value**: `T`

#### Deprecated

Use [getValue](#getvalue) to read the Just value.

#### Implementation of

`SerializedJust.value`

## Accessors

### \[toStringTag\]

#### Get Signature

> **get** **\[toStringTag\]**(): [`Just`](../../enumerations/MaybeState.md#just)

##### Returns

[`Just`](../../enumerations/MaybeState.md#just)

---

### name

#### Get Signature

> **get** **name**(): `"Maybe"`

##### Returns

`"Maybe"`

#### Implementation of

`SerializedJust.name`

---

### type

#### Get Signature

> **get** **type**(): [`Just`](../../enumerations/MaybeState.md#just)

##### Returns

[`Just`](../../enumerations/MaybeState.md#just)

#### Implementation of

`SerializedJust.type`

## Methods

### \[iterator\]()

> **\[iterator\]**(): `Generator`\<[`None`](None.md)\<`never`\>, `T`, `unknown`\>

Delegate with `yield* maybe` inside [gen](../../functions/gen.md). Only a None suspends the caller.

#### Returns

`Generator`\<[`None`](None.md)\<`never`\>, `T`, `unknown`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`[iterator]`](MaybeConstructor.md#iterator)

---

### apply()

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): [`Maybe`](../../type-aliases/Maybe.md)\<`B`\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Maybe`](../../type-aliases/Maybe.md)\<[`Mapper`](../../../types/type-aliases/Mapper.md)\<`A`, `B`, `P`\>\>

###### argument

[`Maybe`](../../type-aliases/Maybe.md)\<`A`\>

###### parameters

...`P`

##### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`B`\>

##### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`apply`](MaybeConstructor.md#apply)

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): [`Maybe`](../../type-aliases/Maybe.md)\<`B`\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Maybe`](../../type-aliases/Maybe.md)\<`A`\>

###### argument

[`Maybe`](../../type-aliases/Maybe.md)\<[`Mapper`](../../../types/type-aliases/Mapper.md)\<`A`, `B`, `P`\>\>

###### parameters

...`P`

##### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`B`\>

##### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`apply`](MaybeConstructor.md#apply)

---

### asyncApply()

#### Call Signature

> **asyncApply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`B`\>\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Maybe`](../../type-aliases/Maybe.md)\<[`Mapper`](../../../types/type-aliases/Mapper.md)\<`A`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>\>

###### argument

[`Maybe`](../../type-aliases/Maybe.md)\<`A`\>

###### parameters

...`P`

##### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`B`\>\>

##### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`asyncApply`](MaybeConstructor.md#asyncapply)

#### Call Signature

> **asyncApply**\<`A`, `B`, `P`\>(`this`, `map`, ...`parameters`): `Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`B`\>\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

[`Maybe`](../../type-aliases/Maybe.md)\<`A`\>

###### map

[`Maybe`](../../type-aliases/Maybe.md)\<[`Mapper`](../../../types/type-aliases/Mapper.md)\<`A`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>\>

###### parameters

...`P`

##### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`B`\>\>

##### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`asyncApply`](MaybeConstructor.md#asyncapply)

---

### asyncChain()

> **asyncChain**\<`T`, `P`\>(`map`, ...`parameters`): `Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

Await a Maybe-returning computation for a Just value.

#### Type Parameters

##### T

`T`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`asyncChain`](MaybeConstructor.md#asyncchain)

---

### asyncMap()

> **asyncMap**\<`T`, `P`\>(`map`, ...`parameters`): `Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

#### Type Parameters

##### T

`T`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`T`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`asyncMap`](MaybeConstructor.md#asyncmap)

---

### asyncTap()

> **asyncTap**\<`P`\>(`callback`, ...`parameters`): `Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`void`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`asyncTap`](MaybeConstructor.md#asynctap)

---

### await()

> **await**\<`T`\>(`this`): `Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

#### Type Parameters

##### T

`T`

#### Parameters

##### this

[`Maybe`](../../type-aliases/Maybe.md)\<[`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`T`\>\>

#### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`await`](MaybeConstructor.md#await)

---

### chain()

> **chain**\<`V`, `P`\>(`map`, ...`parameters`): [`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

Apply a Maybe-returning function to Just. None skips the function.

#### Type Parameters

##### V

`V`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`T`, [`Maybe`](../../type-aliases/Maybe.md)\<`V`\>, `P`\>

##### parameters

...`P`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`chain`](MaybeConstructor.md#chain)

---

### default()

> **default**(`value`): [`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Parameters

##### value

`T`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`default`](MaybeConstructor.md#default)

---

### filter()

#### Call Signature

> **filter**\<`T`\>(`filter`): [`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

##### Type Parameters

###### T

`T`

##### Parameters

###### filter

(`input`) => `input is T`

##### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

##### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`filter`](MaybeConstructor.md#filter)

#### Call Signature

> **filter**(`filter`): [`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

##### Parameters

###### filter

(`input`) => `boolean`

##### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

##### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`filter`](MaybeConstructor.md#filter)

---

### flatMap()

> **flatMap**\<`T`, `P`\>(`map`, ...`parameters`): `T` \| `undefined`

Return the callback result on Just or undefined on None. Use [chain](../../functions/chain.md) to keep a Maybe.

#### Type Parameters

##### T

`T`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`T`, `T`, `P`\>

##### parameters

...`P`

#### Returns

`T` \| `undefined`

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`flatMap`](MaybeConstructor.md#flatmap)

---

### fold()

> **fold**\<`A`, `B`\>(`mapNone`, `mapJust`): `A` \| `B`

Run the first callback on None or the second on Just.

#### Type Parameters

##### A

`A`

##### B

`B` = `A`

#### Parameters

##### mapNone

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`void`, `B`\>

##### mapJust

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`T`, `A`\>

#### Returns

`A` \| `B`

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`fold`](MaybeConstructor.md#fold)

---

### getValue()

> **getValue**(): `T`

#### Returns

`T`

---

### isJust()

#### Call Signature

> **isJust**\<`T`\>(`predicate`): `this is Just<T>`

##### Type Parameters

###### T

`T`

##### Parameters

###### predicate

(`value`) => `value is T`

##### Returns

`this is Just<T>`

##### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`isJust`](MaybeConstructor.md#isjust)

#### Call Signature

> **isJust**(`predicate?`): `this is Just<T>`

##### Parameters

###### predicate?

(`value`) => `boolean`

##### Returns

`this is Just<T>`

##### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`isJust`](MaybeConstructor.md#isjust)

---

### isNone()

> **isNone**(): `this is None<T>`

#### Returns

`this is None<T>`

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`isNone`](MaybeConstructor.md#isnone)

---

### join()

> **join**\<`V`\>(`this`): [`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

Flatten one layer of a nested Maybe.

#### Type Parameters

##### V

`V`

#### Parameters

##### this

[`Maybe`](../../type-aliases/Maybe.md)\<[`Maybe`](../../type-aliases/Maybe.md)\<`V`\>\>

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`join`](MaybeConstructor.md#join)

---

### map()

> **map**\<`V`, `P`\>(`map`, ...`parameters`): [`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

Apply a function to Just and wrap the result in Just. None skips the function.

#### Type Parameters

##### V

`V`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`T`, `V`, `P`\>

##### parameters

...`P`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`map`](MaybeConstructor.md#map)

---

### mapJust()

> **mapJust**\<`V`, `P`\>(`map`, ...`parameters`): [`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

Alias for `map`.

#### Type Parameters

##### V

`V`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`T`, `V`, `P`\>

##### parameters

...`P`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`mapJust`](MaybeConstructor.md#mapjust)

---

### mapNullable()

> **mapNullable**\<`V`, `P`\>(`map`, ...`parameters`): [`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

Transform a Just value and convert a null or undefined result to None.

#### Type Parameters

##### V

`V`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`T`, `V` \| `null` \| `undefined`, `P`\>

##### parameters

...`P`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`mapNullable`](MaybeConstructor.md#mapnullable)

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

###### just

(`value`) => `A`

###### none

() => `B`

#### Returns

`A` \| `B`

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`match`](MaybeConstructor.md#match)

---

### or()

> **or**(`alternative`): [`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Parameters

##### alternative

[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`or`](MaybeConstructor.md#or)

---

### orAsync()

> **orAsync**(`factory`): `Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

#### Parameters

##### factory

() => [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

#### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`orAsync`](MaybeConstructor.md#orasync)

---

### orLazy()

> **orLazy**(`factory`): [`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Parameters

##### factory

() => [`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`orLazy`](MaybeConstructor.md#orlazy)

---

### pipe()

> **pipe**\<`V`, `P`\>(`pipe`, ...`parameters`): `V`

#### Type Parameters

##### V

`V`

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### pipe

[`Mapper`](../../../types/type-aliases/Mapper.md)\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>, `V`, `P`\>

##### parameters

...`P`

#### Returns

`V`

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`pipe`](MaybeConstructor.md#pipe)

---

### pure()

> **pure**(`value`): [`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Parameters

##### value

`T`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`pure`](MaybeConstructor.md#pure)

---

### tap()

> **tap**\<`P`\>(`callback`, ...`parameters`): [`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`T`, `void`, `P`\>

##### parameters

...`P`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`tap`](MaybeConstructor.md#tap)

---

### toJSON()

> **toJSON**(): [`SerializedJust`](../type-aliases/SerializedJust.md)\<`T`\>

#### Returns

[`SerializedJust`](../type-aliases/SerializedJust.md)\<`T`\>

---

### unwrap()

> **unwrap**(`message?`): `T`

Return the Just value or throw an [UnwrapCustomError](../../../classes/UnwrapCustomError.md) on None.

#### Parameters

##### message?

`string` = `UnwrapCustomError.Messages.MAYBE_IS_NONE`

#### Returns

`T`

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`unwrap`](MaybeConstructor.md#unwrap)

---

### unwrapOr()

> **unwrapOr**\<`T`\>(`value`): `T` \| `T`

Return the Just value or the supplied fallback on None.

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`T`

#### Returns

`T` \| `T`

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`unwrapOr`](MaybeConstructor.md#unwrapor)

---

### unwrapOrElse()

> **unwrapOrElse**\<`T`\>(`value`): `T` \| `T`

#### Type Parameters

##### T

`T`

#### Parameters

##### value

() => `T`

#### Returns

`T` \| `T`

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`unwrapOrElse`](MaybeConstructor.md#unwraporelse)

---

### zip()

> **zip**\<`T`\>(`maybe`): [`Maybe`](../../type-aliases/Maybe.md)\<[`Pair`](../../../types/type-aliases/Pair.md)\<`T`, `T`\>\>

#### Type Parameters

##### T

`T`

#### Parameters

##### maybe

[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<[`Pair`](../../../types/type-aliases/Pair.md)\<`T`, `T`\>\>

#### Inherited from

[`MaybeConstructor`](MaybeConstructor.md).[`zip`](MaybeConstructor.md#zip)

---

### create()

> `static` **create**\<`T`\>(`value`): `Just`\<`T`\>

#### Type Parameters

##### T

`T` = `never`

#### Parameters

##### value

`T`

#### Returns

`Just`\<`T`\>
