[Monads IO](../../../../README.md) / [monads-io/maybe](../../README.md) / [Details](../README.md) / MaybeConstructor

# Class: MaybeConstructor\<Value\>

Methods shared by both variants of a Maybe.

## Extended by

- [`None`](None.md)
- [`Just`](Just.md)

## Type Parameters

### Value

`Value`

## Implements

- [`Monad`](../../../types/interfaces/Monad.md)\<`Value`\>
- [`Alternative`](../../../types/interfaces/Alternative.md)\<`Value`\>
- [`Container`](../../../types/interfaces/Container.md)\<`Value`\>
- [`Pipe`](../../../types/interfaces/Pipe.md)
- [`AsyncTap`](../../../types/interfaces/AsyncTap.md)\<`Value`\>
- [`Zip`](../../../types/interfaces/Zip.md)\<`Value`\>

## Constructors

### Constructor

> **new MaybeConstructor**\<`Value`\>(): `MaybeConstructor`\<`Value`\>

#### Returns

`MaybeConstructor`\<`Value`\>

## Methods

### \[iterator\]()

> **\[iterator\]**(): `Generator`\<[`None`](None.md)\<`never`\>, `Value`, `unknown`\>

Delegate with `yield* maybe` inside [gen](../../functions/gen.md). Only a None suspends the caller.

#### Returns

`Generator`\<[`None`](None.md)\<`never`\>, `Value`, `unknown`\>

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

##### Implementation of

[`Monad`](../../../types/interfaces/Monad.md).[`apply`](../../../types/interfaces/Monad.md#apply)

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

##### Implementation of

[`Monad`](../../../types/interfaces/Monad.md).[`apply`](../../../types/interfaces/Monad.md#apply)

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

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`Value`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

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

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`Value`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`T`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>\>

---

### asyncTap()

> **asyncTap**\<`P`\>(`callback`, ...`parameters`): `Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`Value`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`void`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>\>

#### Implementation of

[`AsyncTap`](../../../types/interfaces/AsyncTap.md).[`asyncTap`](../../../types/interfaces/AsyncTap.md#asynctap)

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

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`Value`, [`Maybe`](../../type-aliases/Maybe.md)\<`V`\>, `P`\>

##### parameters

...`P`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

#### Implementation of

[`Monad`](../../../types/interfaces/Monad.md).[`chain`](../../../types/interfaces/Monad.md#chain)

---

### default()

> **default**(`value`): [`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Parameters

##### value

`Value`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Implementation of

[`Alternative`](../../../types/interfaces/Alternative.md).[`default`](../../../types/interfaces/Alternative.md#default)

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

#### Call Signature

> **filter**(`filter`): [`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

##### Parameters

###### filter

(`input`) => `boolean`

##### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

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

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`Value`, `T`, `P`\>

##### parameters

...`P`

#### Returns

`T` \| `undefined`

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

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`Value`, `A`\>

#### Returns

`A` \| `B`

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

#### Call Signature

> **isJust**(`predicate?`): `this is Just<Value>`

##### Parameters

###### predicate?

(`value`) => `boolean`

##### Returns

`this is Just<Value>`

---

### isNone()

> **isNone**(): `this is None<Value>`

#### Returns

`this is None<Value>`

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

#### Implementation of

[`Monad`](../../../types/interfaces/Monad.md).[`join`](../../../types/interfaces/Monad.md#join)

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

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`Value`, `V`, `P`\>

##### parameters

...`P`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

#### Implementation of

[`Monad`](../../../types/interfaces/Monad.md).[`map`](../../../types/interfaces/Monad.md#map)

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

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`Value`, `V`, `P`\>

##### parameters

...`P`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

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

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`Value`, `V` \| `null` \| `undefined`, `P`\>

##### parameters

...`P`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`V`\>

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

---

### or()

> **or**(`alternative`): [`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Parameters

##### alternative

[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Implementation of

[`Alternative`](../../../types/interfaces/Alternative.md).[`or`](../../../types/interfaces/Alternative.md#or)

---

### orAsync()

> **orAsync**(`factory`): `Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>\>

#### Parameters

##### factory

() => [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>\>

#### Returns

`Promise`\<[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>\>

---

### orLazy()

> **orLazy**(`factory`): [`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Parameters

##### factory

() => [`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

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

[`Mapper`](../../../types/type-aliases/Mapper.md)\<[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>, `V`, `P`\>

##### parameters

...`P`

#### Returns

`V`

#### Implementation of

[`Pipe`](../../../types/interfaces/Pipe.md).[`pipe`](../../../types/interfaces/Pipe.md#pipe)

---

### pure()

> **pure**(`value`): [`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Parameters

##### value

`Value`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Implementation of

[`Monad`](../../../types/interfaces/Monad.md).[`pure`](../../../types/interfaces/Monad.md#pure)

---

### tap()

> **tap**\<`P`\>(`callback`, ...`parameters`): [`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`Value`, `void`, `P`\>

##### parameters

...`P`

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<`Value`\>

#### Implementation of

[`AsyncTap`](../../../types/interfaces/AsyncTap.md).[`tap`](../../../types/interfaces/AsyncTap.md#tap)

---

### unwrap()

> **unwrap**(`message?`): `Value`

Return the Just value or throw an [UnwrapCustomError](../../../classes/UnwrapCustomError.md) on None.

#### Parameters

##### message?

`string` = `UnwrapCustomError.Messages.MAYBE_IS_NONE`

#### Returns

`Value`

#### Implementation of

[`Container`](../../../types/interfaces/Container.md).[`unwrap`](../../../types/interfaces/Container.md#unwrap)

---

### unwrapOr()

> **unwrapOr**\<`T`\>(`value`): `Value` \| `T`

Return the Just value or the supplied fallback on None.

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`T`

#### Returns

`Value` \| `T`

#### Implementation of

[`Container`](../../../types/interfaces/Container.md).[`unwrapOr`](../../../types/interfaces/Container.md#unwrapor)

---

### unwrapOrElse()

> **unwrapOrElse**\<`T`\>(`value`): `Value` \| `T`

#### Type Parameters

##### T

`T`

#### Parameters

##### value

() => `T`

#### Returns

`Value` \| `T`

---

### zip()

> **zip**\<`T`\>(`maybe`): [`Maybe`](../../type-aliases/Maybe.md)\<[`Pair`](../../../types/type-aliases/Pair.md)\<`Value`, `T`\>\>

#### Type Parameters

##### T

`T`

#### Parameters

##### maybe

[`Maybe`](../../type-aliases/Maybe.md)\<`T`\>

#### Returns

[`Maybe`](../../type-aliases/Maybe.md)\<[`Pair`](../../../types/type-aliases/Pair.md)\<`Value`, `T`\>\>

#### Implementation of

[`Zip`](../../../types/interfaces/Zip.md).[`zip`](../../../types/interfaces/Zip.md#zip)
