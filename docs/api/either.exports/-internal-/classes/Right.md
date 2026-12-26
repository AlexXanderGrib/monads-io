[**Package**](../../../README.md)

***

[Package](../../../modules.md) / [either.exports](../../README.md) / [\<internal\>](../README.md) / Right

# Class: Right\<L, R\>

Defined in: [either.ts:468](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L468)

## Extends

- [`EitherConstructor`](EitherConstructor.md)\<`L`, `R`\>

## Type Parameters

### L

`L`

### R

`R`

## Implements

- [`SerializedRight`](../type-aliases/SerializedRight.md)\<`R`\>

## Constructors

### Constructor

> `private` **new Right**\<`L`, `R`\>(`right`): `Right`\<`L`, `R`\>

Defined in: [either.ts:531](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L531)

#### Parameters

##### right

`R`

#### Returns

`Right`\<`L`, `R`\>

#### Overrides

[`EitherConstructor`](EitherConstructor.md).[`constructor`](EitherConstructor.md#constructor)

## Properties

### ~~right~~

> `readonly` **right**: `R`

Defined in: [either.ts:483](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L483)

#### Deprecated

Should not be used directly, public only for serialization & type check use [getRight](#getright)

#### See

[getRight](#getright)

#### Memberof

Right

#### Implementation of

`__type`.`right`

## Accessors

### \[toStringTag\]

#### Get Signature

> **get** **\[toStringTag\]**(): [`Right`](../../enumerations/EitherType.md#right)

Defined in: [either.ts:485](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L485)

##### Returns

[`Right`](../../enumerations/EitherType.md#right)

***

### name

#### Get Signature

> **get** **name**(): `"Either"`

Defined in: [either.ts:489](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L489)

##### Returns

`"Either"`

#### Implementation of

`__type`.`name`

***

### type

#### Get Signature

> **get** **type**(): [`Right`](../../enumerations/EitherType.md#right)

Defined in: [either.ts:493](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L493)

##### Returns

[`Right`](../../enumerations/EitherType.md#right)

#### Implementation of

`__type`.`type`

## Methods

### \[iterator\]()

> **\[iterator\]**(): `Generator`\<[`Left`](Left.md)\<`L`, `never`\>, `R`, `unknown`\>

Defined in: either.ts:70

Delegate with `yield* result` inside [gen](../../functions/gen.md). Only a Left suspends the caller.

#### Returns

`Generator`\<[`Left`](Left.md)\<`L`, `never`\>, `R`, `unknown`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`[iterator]`](EitherConstructor.md#iterator)

***

### any()

> **any**\<`T`\>(`this`): `T`

Defined in: [either.ts:374](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L374)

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

***

### apply()

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `B`\>

Defined in: [either.ts:107](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L107)

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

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

Defined in: [either.ts:112](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L112)

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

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

***

### asyncApply()

#### Call Signature

> **asyncApply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `B`\>\>

Defined in: [either.ts:137](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L137)

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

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

Defined in: [either.ts:142](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L142)

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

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

***

### asyncChain()

> **asyncChain**\<`A`, `B`, `P`\>(`map`, ...`parameters`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>\>

Defined in: [either.ts:185](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L185)

#### Type Parameters

##### A

`A`

##### B

`B`

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../../type-aliases/Either.md)\<`A`, `B`\>\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`asyncChain`](EitherConstructor.md#asyncchain)

***

### asyncMap()

> **asyncMap**\<`A`, `B`, `P`\>(`map`, ...`parameters`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>\>

Defined in: [either.ts:94](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L94)

#### Type Parameters

##### A

`A`

##### B

`B`

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`asyncMap`](EitherConstructor.md#asyncmap)

***

### asyncTap()

> **asyncTap**\<`P`\>(`callback`, ...`parameters`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

Defined in: [either.ts:234](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L234)

#### Type Parameters

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<`void`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`asyncTap`](EitherConstructor.md#asynctap)

***

### await()

> **await**\<`T`\>(`this`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `T`\>\>

Defined in: [either.ts:193](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L193)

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

***

### biMap()

> **biMap**\<`A`, `B`\>(`mapLeft`, `mapRight`): [`Either`](../../type-aliases/Either.md)\<`A`, `B`\>

Defined in: [either.ts:90](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L90)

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

***

### chain()

> **chain**\<`A`, `B`, `P`\>(`map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>

Defined in: [either.ts:171](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L171)

#### Type Parameters

##### A

`A`

##### B

`B`

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, [`Either`](../../type-aliases/Either.md)\<`A`, `B`\>, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L` \| `A`, `B`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`chain`](EitherConstructor.md#chain)

***

### chainLeft()

> **chainLeft**\<`A`, `B`, `P`\>(`map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`A`, `R` \| `B`\>

Defined in: [either.ts:178](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L178)

#### Type Parameters

##### A

`A`

##### B

`B`

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`L`, [`Either`](../../type-aliases/Either.md)\<`A`, `B`\>, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`A`, `R` \| `B`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`chainLeft`](EitherConstructor.md#chainleft)

***

### default()

> **default**(`value`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

Defined in: [either.ts:206](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L206)

#### Parameters

##### value

`R`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`default`](EitherConstructor.md#default)

***

### fold()

> **fold**\<`A`, `B`\>(`mapLeft`, `mapRight`): `A` \| `B`

Defined in: [either.ts:295](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L295)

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

#### Throws

- [InvalidStateError](../../../index/classes/InvalidStateError.md) if Either state is neither Left neither Right, this probably should never happen

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`fold`](EitherConstructor.md#fold)

***

### getError()

> **getError**(): `undefined`

Defined in: [either.ts:509](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L509)

#### Returns

`undefined`

***

### getLeft()

> **getLeft**(): `undefined`

Defined in: [either.ts:505](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L505)

#### Returns

`undefined`

***

### getRight()

> **getRight**(): `R`

Defined in: [either.ts:497](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L497)

#### Returns

`R`

***

### getValue()

> **getValue**(): `R`

Defined in: [either.ts:501](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L501)

#### Returns

`R`

***

### isError()

#### Call Signature

> **isError**\<`T`\>(`predicate`): `this is Left<T, R>`

Defined in: [either.ts:268](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L268)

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

Defined in: [either.ts:269](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L269)

##### Parameters

###### predicate?

(`left`) => `boolean`

##### Returns

`this is Left<L, R>`

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isError`](EitherConstructor.md#iserror)

***

### isLeft()

#### Call Signature

> **isLeft**\<`T`\>(`predicate`): `this is Left<T, R>`

Defined in: [either.ts:262](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L262)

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

Defined in: [either.ts:263](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L263)

##### Parameters

###### predicate?

(`left`) => `boolean`

##### Returns

`this is Left<L, R>`

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isLeft`](EitherConstructor.md#isleft)

***

### isOk()

#### Call Signature

> **isOk**\<`T`\>(`predicate?`): `this is Right<L, T>`

Defined in: [either.ts:282](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L282)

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

Defined in: [either.ts:283](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L283)

##### Parameters

###### predicate?

(`right`) => `boolean`

##### Returns

`this is Right<L, R>`

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isOk`](EitherConstructor.md#isok)

***

### isRight()

#### Call Signature

> **isRight**\<`T`\>(`predicate?`): `this is Right<L, T>`

Defined in: [either.ts:274](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L274)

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

Defined in: [either.ts:277](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L277)

##### Parameters

###### predicate?

(`right`) => `boolean`

##### Returns

`this is Right<L, R>`

##### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`isRight`](EitherConstructor.md#isright)

***

### join()

> **join**\<`L1`, `L2`, `R`\>(`this`): [`Either`](../../type-aliases/Either.md)\<`L1` \| `L2`, `R`\>

Defined in: [either.ts:200](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L200)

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

***

### map()

> **map**\<`T`, `P`\>(`map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `T`\>

Defined in: [either.ts:76](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L76)

#### Type Parameters

##### T

`T`

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, `T`, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `T`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`map`](EitherConstructor.md#map)

***

### mapLeft()

> **mapLeft**\<`T`, `P`\>(`map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`T`, `R`\>

Defined in: [either.ts:69](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L69)

#### Type Parameters

##### T

`T`

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`L`, `T`, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`T`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`mapLeft`](EitherConstructor.md#mapleft)

***

### mapRight()

> **mapRight**\<`T`, `P`\>(`map`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `T`\>

Defined in: [either.ts:83](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L83)

#### Type Parameters

##### T

`T`

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, `T`, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `T`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`mapRight`](EitherConstructor.md#mapright)

***

### match()

> **match**\<`A`, `B`\>(`matcher`): `A` \| `B`

Defined in: [either.ts:308](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L308)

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

***

### move()

> **move**\<`T`\>(): `Right`\<`T`, `R`\>

Defined in: [either.ts:527](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L527)

Should be used instead of
```js
return right(result.getRight())
```

Makes types correct without copying

#### Type Parameters

##### T

`T` = `never`

#### Returns

`Right`\<`T`, `R`\>

#### Example

```ts
return result.move()
```

***

### or()

> **or**(`x`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

Defined in: [either.ts:210](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L210)

#### Parameters

##### x

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`or`](EitherConstructor.md#or)

***

### orAsync()

> **orAsync**(`factory`): `Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

Defined in: [either.ts:218](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L218)

#### Parameters

##### factory

() => [`MaybePromiseLike`](../../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

#### Returns

`Promise`\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`orAsync`](EitherConstructor.md#orasync)

***

### orLazy()

> **orLazy**(`factory`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

Defined in: [either.ts:214](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L214)

#### Parameters

##### factory

() => [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`orLazy`](EitherConstructor.md#orlazy)

***

### pipe()

> **pipe**\<`T`, `P`\>(`pipe`, ...`parameters`): `T`

Defined in: [either.ts:253](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L253)

#### Type Parameters

##### T

`T`

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### pipe

[`Mapper`](../../../types/type-aliases/Mapper.md)\<[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>, `T`, `P`\>

##### parameters

...`P`

#### Returns

`T`

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`pipe`](EitherConstructor.md#pipe)

***

### promise()

> **promise**(): `Promise`\<`R`\>

Defined in: [either.ts:350](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L350)

#### Returns

`Promise`\<`R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`promise`](EitherConstructor.md#promise)

***

### pure()

> **pure**(`value`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

Defined in: [either.ts:103](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L103)

#### Parameters

##### value

`R`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`pure`](EitherConstructor.md#pure)

***

### swap()

> **swap**(): [`Either`](../../type-aliases/Either.md)\<`R`, `L`\>

Defined in: [either.ts:346](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L346)

#### Returns

[`Either`](../../type-aliases/Either.md)\<`R`, `L`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`swap`](EitherConstructor.md#swap)

***

### tap()

> **tap**\<`P`\>(`callback`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

Defined in: [either.ts:226](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L226)

#### Type Parameters

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`R`, `void`, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`tap`](EitherConstructor.md#tap)

***

### tapLeft()

> **tapLeft**\<`P`\>(`callback`, ...`parameters`): [`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

Defined in: [either.ts:242](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L242)

#### Type Parameters

##### P

`P` *extends* [`AnyParameters`](../../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../../types/type-aliases/Mapper.md)\<`L`, `void`, `P`\>

##### parameters

...`P`

#### Returns

[`Either`](../../type-aliases/Either.md)\<`L`, `R`\>

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`tapLeft`](EitherConstructor.md#tapleft)

***

### throw()

> **throw**(): `R`

Defined in: [either.ts:359](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L359)

#### Returns

`R`

- Right value if current state is Right,

#### Throws

- [L](EitherConstructor.md#l) if current state is Left

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`throw`](EitherConstructor.md#throw)

***

### toJSON()

> **toJSON**(): [`SerializedRight`](../type-aliases/SerializedRight.md)\<`R`\>

Defined in: [either.ts:537](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L537)

#### Returns

[`SerializedRight`](../type-aliases/SerializedRight.md)\<`R`\>

***

### ~~unwrap()~~

> **unwrap**(`message?`): `R`

Defined in: [either.ts:334](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L334)

#### Parameters

##### message?

`string` = `UnwrapCustomError.Messages.EITHER_IS_LEFT`

Error message, if either is left. By default "Either state is Left"

#### Returns

`R`

- Right value of Either, if right

#### Deprecated

- **If Left value is Error use [throw](#throw) instead**

#### Throws

- [UnwrapCustomError](../../../index/classes/UnwrapCustomError.md) is Left with provided [message](#unwrap-1)

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`unwrap`](EitherConstructor.md#unwrap)

***

### unwrapOr()

> **unwrapOr**\<`T`\>(`value`): `R` \| `T`

Defined in: [either.ts:322](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L322)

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

***

### unwrapOrElse()

> **unwrapOrElse**\<`T`\>(`fallback`): `R` \| `T`

Defined in: [either.ts:318](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L318)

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

***

### ~~value()~~

> **value**(): `L` \| `R`

Defined in: [either.ts:370](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L370)

Return value of Either independent if it is Right or Left

#### Returns

`L` \| `R`

#### Deprecated

- probably should not be used, please refactor code or use [fold](#fold)

#### See

[fold](#fold)

#### Inherited from

[`EitherConstructor`](EitherConstructor.md).[`value`](EitherConstructor.md#value)

***

### zip()

> **zip**\<`A`, `B`\>(`either`): [`Either`](../../type-aliases/Either.md)\<`L` \| `A`, [`Pair`](../../../types/type-aliases/Pair.md)\<`R`, `B`\>\>

Defined in: [either.ts:340](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L340)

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

***

### create()

> `static` **create**\<`R`, `L`\>(`right`): `Right`\<`L`, `R`\>

Defined in: [either.ts:472](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L472)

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
