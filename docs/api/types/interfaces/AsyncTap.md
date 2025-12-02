[**Package**](../../README.md)

***

[Package](../../modules.md) / [types](../README.md) / AsyncTap

# Interface: AsyncTap\<T\>

Defined in: [types.ts:113](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/types.ts#L113)

## Extends

- [`Tap`](Tap.md)\<`T`\>

## Type Parameters

### T

`T`

## Methods

### asyncTap()

> **asyncTap**\<`P`\>(`callback`, ...`parameters`): `Promise`\<[`Tap`](Tap.md)\<`T`\>\>

Defined in: [types.ts:114](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/types.ts#L114)

#### Type Parameters

##### P

`P` *extends* [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../type-aliases/MaybePromiseLike.md)\<`void`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Tap`](Tap.md)\<`T`\>\>

***

### tap()

> **tap**\<`P`\>(`callback`, ...`parameters`): [`Tap`](Tap.md)\<`T`\>

Defined in: [types.ts:107](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/types.ts#L107)

#### Type Parameters

##### P

`P` *extends* [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../type-aliases/Mapper.md)\<`T`, `void`, `P`\>

##### parameters

...`P`

#### Returns

[`Tap`](Tap.md)\<`T`\>

#### Inherited from

[`Tap`](Tap.md).[`tap`](Tap.md#tap)
