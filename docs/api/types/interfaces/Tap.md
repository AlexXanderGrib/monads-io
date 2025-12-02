[**Package**](../../README.md)

***

[Package](../../modules.md) / [types](../README.md) / Tap

# Interface: Tap\<T\>

Defined in: [types.ts:106](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/types.ts#L106)

## Extended by

- [`AsyncTap`](AsyncTap.md)

## Type Parameters

### T

`T`

## Methods

### tap()

> **tap**\<`P`\>(`callback`, ...`parameters`): `Tap`\<`T`\>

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

`Tap`\<`T`\>
