[Monads IO](../../../README.md) / [monads-io/either](../README.md) / chain

# Function: chain()

## Call Signature

> **chain**\<`L`, `R`, `NR`, `P`\>(`map`, ...`parameters`): (`either`, ...`parameters`) => `Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `NR`\>\>

Create an asynchronous function that chains a computation on a Right value.

### Type Parameters

#### L

`L`

#### R

`R`

#### NR

`NR`

#### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

### Parameters

#### map

(`value`, ...`parameters`) => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../type-aliases/Either.md)\<`never`, `NR`\>\>

#### parameters

...`P`

### Returns

(`either`, ...`parameters`) => `Promise`\<[`Either`](../type-aliases/Either.md)\<`L`, `NR`\>\>

## Call Signature

> **chain**\<`L`, `R`, `NL`, `P`\>(`map`, ...`parameters`): (`either`, ...`parameters`) => `Promise`\<[`Either`](../type-aliases/Either.md)\<`L` \| `NL`, `R`\>\>

Create an asynchronous function that chains a computation on a Right value.

### Type Parameters

#### L

`L`

#### R

`R`

#### NL

`NL`

#### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

### Parameters

#### map

(`value`, ...`parameters`) => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../type-aliases/Either.md)\<`NL`, `never`\>\>

#### parameters

...`P`

### Returns

(`either`, ...`parameters`) => `Promise`\<[`Either`](../type-aliases/Either.md)\<`L` \| `NL`, `R`\>\>

## Call Signature

> **chain**\<`L`, `R`, `NL`, `NR`, `P`\>(`map`, ...`parameters`): (`either`, ...`parameters`) => `Promise`\<[`Either`](../type-aliases/Either.md)\<`L` \| `NL`, `NR`\>\>

Create an asynchronous function that chains a computation on a Right value.

### Type Parameters

#### L

`L`

#### R

`R`

#### NL

`NL`

#### NR

`NR`

#### P

`P` _extends_ [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

### Parameters

#### map

(`value`, ...`parameters`) => [`MaybePromiseLike`](../../types/type-aliases/MaybePromiseLike.md)\<[`Either`](../type-aliases/Either.md)\<`NL`, `NR`\>\>

#### parameters

...`P`

### Returns

(`either`, ...`parameters`) => `Promise`\<[`Either`](../type-aliases/Either.md)\<`L` \| `NL`, `NR`\>\>
