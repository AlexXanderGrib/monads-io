[**Package**](../../README.md)

***

[Package](../../modules.md) / [identity.exports](../README.md) / Identity

# Interface: Identity\<T\>

Defined in: [identity.ts:16](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L16)

## Type Parameters

### T

`T`

## Implements

- [`AsyncMonad`](../../types/interfaces/AsyncMonad.md)\<`T`\>
- [`Container`](../../types/interfaces/Container.md)\<`T`\>
- [`AsyncTap`](../../types/interfaces/AsyncTap.md)\<`T`\>
- [`Pipe`](../../types/interfaces/Pipe.md)
- [`Zip`](../../types/interfaces/Zip.md)\<`T`\>

## Properties

### value

> `readonly` **value**: `T`

Defined in: [identity.ts:31](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L31)

## Accessors

### \[toStringTag\]

#### Get Signature

> **get** **\[toStringTag\]**(): `"Identity"`

Defined in: [identity.ts:23](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L23)

##### Returns

`"Identity"`

***

### name

#### Get Signature

> **get** **name**(): `"Identity"`

Defined in: [identity.ts:27](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L27)

##### Returns

`"Identity"`

## Methods

### apply()

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Identity`\<`B`\>

Defined in: [identity.ts:57](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L57)

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

`Identity`\<[`Mapper`](../../types/type-aliases/Mapper.md)\<`A`, `B`, `P`\>\>

###### argument

`Identity`\<`A`\>

###### parameters

...`P`

##### Returns

`Identity`\<`B`\>

##### Implementation of

`AsyncMonad.apply`

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `map`, ...`parameters`): `Identity`\<`B`\>

Defined in: [identity.ts:62](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L62)

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

`Identity`\<`A`\>

###### map

`Identity`\<[`Mapper`](../../types/type-aliases/Mapper.md)\<`A`, `B`, `P`\>\>

###### parameters

...`P`

##### Returns

`Identity`\<`B`\>

##### Implementation of

`AsyncMonad.apply`

***

### asyncApply()

#### Call Signature

> **asyncApply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Promise`\<`Identity`\<`B`\>\>

Defined in: [identity.ts:87](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L87)

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

`Identity`\<[`Mapper`](../../types/type-aliases/Mapper.md)\<`A`, [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>\>

###### argument

`Identity`\<`A`\>

###### parameters

...`P`

##### Returns

`Promise`\<`Identity`\<`B`\>\>

##### Implementation of

`AsyncMonad.asyncApply`

#### Call Signature

> **asyncApply**\<`A`, `B`, `P`\>(`this`, `map`, ...`parameters`): `Promise`\<`Identity`\<`B`\>\>

Defined in: [identity.ts:92](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L92)

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

##### Parameters

###### this

`Identity`\<`A`\>

###### map

`Identity`\<[`Mapper`](../../types/type-aliases/Mapper.md)\<`A`, [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>\>

###### parameters

...`P`

##### Returns

`Promise`\<`Identity`\<`B`\>\>

##### Implementation of

`AsyncMonad.asyncApply`

***

### asyncChain()

> **asyncChain**\<`B`, `P`\>(`map`, ...`parameters`): `Promise`\<`Identity`\<`B`\>\>

Defined in: [identity.ts:129](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L129)

#### Type Parameters

##### B

`B`

##### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`Identity`\<`B`\>\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<`Identity`\<`B`\>\>

#### Implementation of

`AsyncMonad.asyncChain`

***

### asyncMap()

> **asyncMap**\<`B`, `P`\>(`map`, ...`parameters`): `Promise`\<`Identity`\<`B`\>\>

Defined in: [identity.ts:42](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L42)

#### Type Parameters

##### B

`B`

##### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<`Identity`\<`B`\>\>

***

### asyncTap()

> **asyncTap**\<`P`\>(`callback`, ...`parameters`): `Promise`\<`Identity`\<`T`\>\>

Defined in: [identity.ts:164](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L164)

#### Type Parameters

##### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`void`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<`Identity`\<`T`\>\>

#### Implementation of

`AsyncTap.asyncTap`

***

### await()

> **await**\<`X`\>(`this`): `Promise`\<`Identity`\<`X`\>\>

Defined in: [identity.ts:139](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L139)

#### Type Parameters

##### X

`X`

#### Parameters

##### this

`Identity`\<[`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`X`\>\>

#### Returns

`Promise`\<`Identity`\<`X`\>\>

#### Implementation of

`AsyncMonad.await`

***

### chain()

> **chain**\<`B`, `P`\>(`map`, ...`parameters`): `Identity`\<`B`\>

Defined in: [identity.ts:122](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L122)

#### Type Parameters

##### B

`B`

##### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, `Identity`\<`B`\>, `P`\>

##### parameters

...`P`

#### Returns

`Identity`\<`B`\>

#### Implementation of

`AsyncMonad.chain`

***

### fold()

> **fold**\<`A`\>(`mapper`): `A`

Defined in: [identity.ts:203](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L203)

#### Type Parameters

##### A

`A`

#### Parameters

##### mapper

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, `A`\>

#### Returns

`A`

***

### getValue()

> **getValue**(): `T`

Defined in: [identity.ts:207](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L207)

#### Returns

`T`

***

### join()

> **join**\<`A`\>(`this`): `Identity`\<`A`\>

Defined in: [identity.ts:145](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L145)

#### Type Parameters

##### A

`A`

#### Parameters

##### this

`Identity`\<`Identity`\<`A`\>\>

#### Returns

`Identity`\<`A`\>

#### Implementation of

`AsyncMonad.join`

***

### map()

> **map**\<`A`, `P`\>(`map`, ...`parameters`): `Identity`\<`A`\>

Defined in: [identity.ts:35](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L35)

#### Type Parameters

##### A

`A`

##### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, `A`, `P`\>

##### parameters

...`P`

#### Returns

`Identity`\<`A`\>

#### Implementation of

`AsyncMonad.map`

***

### pipe()

> **pipe**\<`A`, `P`\>(`pipe`, ...`parameters`): `A`

Defined in: [identity.ts:175](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L175)

#### Type Parameters

##### A

`A`

##### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### pipe

[`Mapper`](../../types/type-aliases/Mapper.md)\<`Identity`\<`T`\>, `A`, `P`\>

##### parameters

...`P`

#### Returns

`A`

#### Implementation of

`Pipe.pipe`

***

### pure()

> **pure**(`value`): `Identity`\<`T`\>

Defined in: [identity.ts:53](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L53)

#### Parameters

##### value

`T`

#### Returns

`Identity`\<`T`\>

#### Implementation of

`AsyncMonad.pure`

***

### tap()

> **tap**\<`P`\>(`callback`, ...`parameters`): `Identity`\<`T`\>

Defined in: [identity.ts:156](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L156)

#### Type Parameters

##### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, `void`, `P`\>

##### parameters

...`P`

#### Returns

`Identity`\<`T`\>

#### Implementation of

`AsyncTap.tap`

***

### unwrap()

> **unwrap**(): `T`

Defined in: [identity.ts:191](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L191)

#### Returns

`T`

#### Implementation of

`Container.unwrap`

***

### unwrapOr()

> **unwrapOr**\<`X`\>(`value`): `T` \| `X`

Defined in: [identity.ts:187](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L187)

#### Type Parameters

##### X

`X`

#### Parameters

##### value

`X`

#### Returns

`T` \| `X`

#### Implementation of

`Container.unwrapOr`

***

### unwrapOrElse()

> **unwrapOrElse**\<`X`\>(`fallback`): `T` \| `X`

Defined in: [identity.ts:183](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L183)

#### Type Parameters

##### X

`X`

#### Parameters

##### fallback

() => `X`

#### Returns

`T` \| `X`

***

### zip()

> **zip**\<`A`\>(`either`): `Identity`\<\[`T`, `A`\]\>

Defined in: [identity.ts:197](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/identity.ts#L197)

#### Type Parameters

##### A

`A`

#### Parameters

##### either

`Identity`\<`A`\>

#### Returns

`Identity`\<\[`T`, `A`\]\>

#### Implementation of

`Zip.zip`
