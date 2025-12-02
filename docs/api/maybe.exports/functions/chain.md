[**Package**](../../README.md)

***

[Package](../../modules.md) / [maybe.exports](../README.md) / chain

# Function: chain()

> **chain**\<`A`, `B`, `P`\>(`map`, ...`parameters`): (`maybe`) => `Promise`\<[`Maybe`](../type-aliases/Maybe.md)\<`B`\>\>

Defined in: [maybe.ts:404](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/maybe.ts#L404)

## Type Parameters

### A

`A` = `never`

### B

`B` = `never`

### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md) = \[\]

## Parameters

### map

(`v`, ...`parameters`) => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<[`Maybe`](../type-aliases/Maybe.md)\<`B`\>\>

### parameters

...`P`

## Returns

> (`maybe`): `Promise`\<[`Maybe`](../type-aliases/Maybe.md)\<`B`\>\>

### Parameters

#### maybe

[`Maybe`](../type-aliases/Maybe.md)\<`A`\>

### Returns

`Promise`\<[`Maybe`](../type-aliases/Maybe.md)\<`B`\>\>
