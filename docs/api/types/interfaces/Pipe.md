[**Package**](../../README.md)

***

[Package](../../modules.md) / [types](../README.md) / Pipe

# Interface: Pipe

Defined in: [types.ts:95](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/types.ts#L95)

## Methods

### pipe()

> **pipe**\<`T`, `P`\>(`callback`, ...`parameters`): `T`

Defined in: [types.ts:96](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/types.ts#L96)

#### Type Parameters

##### T

`T`

##### P

`P` *extends* [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../type-aliases/Mapper.md)\<`Pipe`, `T`, `P`\>

##### parameters

...`P`

#### Returns

`T`
