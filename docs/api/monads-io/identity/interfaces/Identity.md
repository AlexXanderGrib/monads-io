[Monads IO](../../../README.md) / [monads-io/identity](../README.md) / Identity

# Interface: Identity\<T\>

A container that always holds one value. Every transformation runs on that value.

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

## Accessors

### \[toStringTag\]

#### Get Signature

> **get** **\[toStringTag\]**(): `"Identity"`

##### Returns

`"Identity"`

---

### name

#### Get Signature

> **get** **name**(): `"Identity"`

##### Returns

`"Identity"`

## Methods

### apply()

#### Call Signature

> **apply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Identity`\<`B`\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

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

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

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

---

### asyncApply()

#### Call Signature

> **asyncApply**\<`A`, `B`, `P`\>(`this`, `argument`, ...`parameters`): `Promise`\<`Identity`\<`B`\>\>

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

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

##### Type Parameters

###### A

`A`

###### B

`B`

###### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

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

---

### asyncChain()

> **asyncChain**\<`B`, `P`\>(`map`, ...`parameters`): `Promise`\<`Identity`\<`B`\>\>

#### Type Parameters

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`Identity`\<`B`\>\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<`Identity`\<`B`\>\>

#### Implementation of

`AsyncMonad.asyncChain`

---

### asyncMap()

> **asyncMap**\<`B`, `P`\>(`map`, ...`parameters`): `Promise`\<`Identity`\<`B`\>\>

#### Type Parameters

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`B`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<`Identity`\<`B`\>\>

---

### asyncTap()

> **asyncTap**\<`P`\>(`callback`, ...`parameters`): `Promise`\<`Identity`\<`T`\>\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<`void`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<`Identity`\<`T`\>\>

#### Implementation of

`AsyncTap.asyncTap`

---

### await()

> **await**\<`X`\>(`this`): `Promise`\<`Identity`\<`X`\>\>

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

---

### chain()

> **chain**\<`B`, `P`\>(`map`, ...`parameters`): `Identity`\<`B`\>

Return the Identity produced by the callback.

#### Type Parameters

##### B

`B`

##### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, `Identity`\<`B`\>, `P`\>

##### parameters

...`P`

#### Returns

`Identity`\<`B`\>

#### Implementation of

`AsyncMonad.chain`

---

### fold()

> **fold**\<`A`\>(`mapper`): `A`

#### Type Parameters

##### A

`A`

#### Parameters

##### mapper

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, `A`\>

#### Returns

`A`

---

### getValue()

> **getValue**(): `T`

#### Returns

`T`

---

### join()

> **join**\<`A`\>(`this`): `Identity`\<`A`\>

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

---

### map()

> **map**\<`A`, `P`\>(`map`, ...`parameters`): `Identity`\<`A`\>

Apply a function to the value and wrap the result in Identity.

#### Type Parameters

##### A

`A`

##### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, `A`, `P`\>

##### parameters

...`P`

#### Returns

`Identity`\<`A`\>

#### Implementation of

`AsyncMonad.map`

---

### pipe()

> **pipe**\<`A`, `P`\>(`pipe`, ...`parameters`): `A`

#### Type Parameters

##### A

`A`

##### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### pipe

[`Mapper`](../../types/type-aliases/Mapper.md)\<`Identity`\<`T`\>, `A`, `P`\>

##### parameters

...`P`

#### Returns

`A`

#### Implementation of

`Pipe.pipe`

---

### pure()

> **pure**(`value`): `Identity`\<`T`\>

#### Parameters

##### value

`T`

#### Returns

`Identity`\<`T`\>

#### Implementation of

`AsyncMonad.pure`

---

### tap()

> **tap**\<`P`\>(`callback`, ...`parameters`): `Identity`\<`T`\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../../types/type-aliases/Mapper.md)\<`T`, `void`, `P`\>

##### parameters

...`P`

#### Returns

`Identity`\<`T`\>

#### Implementation of

`AsyncTap.tap`

---

### unwrap()

> **unwrap**(): `T`

Return the stored value, including falsy values.

#### Returns

`T`

#### Implementation of

`Container.unwrap`

---

### unwrapOr()

> **unwrapOr**\<`X`\>(`value`): `T` \| `X`

Return the stored value if truthy, otherwise return the fallback.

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

---

### unwrapOrElse()

> **unwrapOrElse**\<`X`\>(`fallback`): `T` \| `X`

Return the stored value if truthy, otherwise call the fallback.

#### Type Parameters

##### X

`X`

#### Parameters

##### fallback

() => `X`

#### Returns

`T` \| `X`

---

### zip()

> **zip**\<`A`\>(`other`): `Identity`\<\[`T`, `A`\]\>

#### Type Parameters

##### A

`A`

#### Parameters

##### other

`Identity`\<`A`\>

#### Returns

`Identity`\<\[`T`, `A`\]\>

#### Implementation of

`Zip.zip`
