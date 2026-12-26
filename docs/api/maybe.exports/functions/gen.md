[**Package**](../../README.md)

***

[Package](../../modules.md) / [maybe.exports](../README.md) / gen

# Function: gen()

## Call Signature

> **gen**\<`T`\>(`body`): [`Maybe`](../type-aliases/Maybe.md)\<`T`\>

Defined in: maybe.ts:416

Compose synchronous steps with `yield* maybe`. Return a plain value for Just.
The first None closes the generator and returns None.

### Type Parameters

#### T

`T`

### Parameters

#### body

() => `Generator`\<[`None`](../-internal-/classes/None.md)\<`never`\>, `T`, `unknown`\>

### Returns

[`Maybe`](../type-aliases/Maybe.md)\<`T`\>

## Call Signature

> **gen**\<`T`\>(`body`): `Promise`\<[`Maybe`](../type-aliases/Maybe.md)\<`T`\>\>

Defined in: maybe.ts:420

Compose asynchronous steps with `yield* await promise` and synchronous steps with `yield* maybe`.

### Type Parameters

#### T

`T`

### Parameters

#### body

() => `AsyncGenerator`\<[`None`](../-internal-/classes/None.md)\<`never`\>, `T`, `unknown`\>

### Returns

`Promise`\<[`Maybe`](../type-aliases/Maybe.md)\<`T`\>\>
