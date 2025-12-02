[**Package**](../../README.md)

***

[Package](../../modules.md) / [either.exports](../README.md) / wrap

# Function: wrap()

> **wrap**\<`L`, `R`, `P`\>(`method`, `mapCaught?`): (`this`, ...`parameters`) => [`Either`](../type-aliases/Either.md)\<`L`, `R`\>

Defined in: [either.ts:794](https://github.com/AlexXanderGrib/monads-io/blob/539512d24e9e376a9329dd6530cffd721322f8b5/src/either.ts#L794)

## Type Parameters

### L

`L`

### R

`R`

### P

`P` *extends* [`AnyParameters`](../../types/type-aliases/AnyParameters.md)

## Parameters

### method

(...`parameters`) => [`Either`](../type-aliases/Either.md)\<`L`, `R`\>

### mapCaught?

[`MapCaught`](../type-aliases/MapCaught.md)\<`L`\>

## Returns

> (`this`, ...`parameters`): [`Either`](../type-aliases/Either.md)\<`L`, `R`\>

### Parameters

#### this

`any`

#### parameters

...`P`

### Returns

[`Either`](../type-aliases/Either.md)\<`L`, `R`\>
