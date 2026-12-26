[Monads IO](../../../README.md) / [monads-io/maybe](../README.md) / gen

# Function: gen()

## Call Signature

> **gen**\<`T`\>(`body`): [`Maybe`](../type-aliases/Maybe.md)\<`T`\>

Compose synchronous steps with `yield* maybe`. Return a plain value for Just.
The first None closes the generator and returns None.

### Type Parameters

#### T

`T`

### Parameters

#### body

() => `Generator`\<[`None`](../Details/classes/None.md)\<`never`\>, `T`, `unknown`\>

### Returns

[`Maybe`](../type-aliases/Maybe.md)\<`T`\>

## Call Signature

> **gen**\<`T`\>(`body`): `Promise`\<[`Maybe`](../type-aliases/Maybe.md)\<`T`\>\>

Compose asynchronous steps with `yield* await promise` and synchronous steps with `yield* maybe`.

### Type Parameters

#### T

`T`

### Parameters

#### body

() => `AsyncGenerator`\<[`None`](../Details/classes/None.md)\<`never`\>, `T`, `unknown`\>

### Returns

`Promise`\<[`Maybe`](../type-aliases/Maybe.md)\<`T`\>\>
