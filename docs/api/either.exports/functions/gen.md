[**Package**](../../README.md)

***

[Package](../../modules.md) / [either.exports](../README.md) / gen

# Function: gen()

## Call Signature

> **gen**\<`F`, `R`\>(`body`): [`Either`](../type-aliases/Either.md)\<`F`\[`"left"`\], `R`\>

Defined in: either.ts:572

Compose synchronous steps with `yield* result`. Return a plain value for Right.
The first Left closes the generator and preserves the original failure.

### Type Parameters

#### F

`F` *extends* [`Left`](../-internal-/classes/Left.md)\<`unknown`, `never`\>

#### R

`R`

### Parameters

#### body

() => `Generator`\<`F`, `R`, `unknown`\>

### Returns

[`Either`](../type-aliases/Either.md)\<`F`\[`"left"`\], `R`\>

## Call Signature

> **gen**\<`F`, `R`\>(`body`): `Promise`\<[`Either`](../type-aliases/Either.md)\<`F`\[`"left"`\], `R`\>\>

Defined in: either.ts:576

Compose asynchronous steps with `yield* await promise` and synchronous steps with `yield* result`.

### Type Parameters

#### F

`F` *extends* [`Left`](../-internal-/classes/Left.md)\<`unknown`, `never`\>

#### R

`R`

### Parameters

#### body

() => `AsyncGenerator`\<`F`, `R`, `unknown`\>

### Returns

`Promise`\<[`Either`](../type-aliases/Either.md)\<`F`\[`"left"`\], `R`\>\>
