[**Package**](../../README.md)

***

[Package](../../modules.md) / [types](../README.md) / Functor

# Interface: Functor\<A\>

Defined in: [types.ts:22](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/types.ts#L22)

## Extended by

- [`AsyncFunctor`](AsyncFunctor.md)
- [`Applicative`](Applicative.md)

## Type Parameters

### A

`A`

## Methods

### map()

> **map**\<`B`, `P`\>(`map`, ...`parameters`): `Functor`\<`B`\>

Defined in: [types.ts:25](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/types.ts#L25)

#### Type Parameters

##### B

`B`

##### P

`P` *extends* [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### map

[`Mapper`](../type-aliases/Mapper.md)\<`A`, `B`, `P`\>

##### parameters

...`P`

#### Returns

`Functor`\<`B`\>
