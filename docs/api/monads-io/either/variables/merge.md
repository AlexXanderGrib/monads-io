[Monads IO](../../../README.md) / [monads-io/either](../README.md) / merge

# Variable: merge

> `const` **merge**: \{\<`L1`, `R1`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1`, \[`R1`\]\>; \<`L1`, `R1`, `L2`, `R2`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1` \| `L2`, \[`R1`, `R2`\]\>; \<`L1`, `R1`, `L2`, `R2`, `L3`, `R3`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3`, \[`R1`, `R2`, `R3`\]\>; \<`L1`, `R1`, `L2`, `R2`, `L3`, `R3`, `L4`, `R4`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3` \| `L4`, \[`R1`, `R2`, `R3`, `R4`\]\>; \<`L1`, `R1`, `L2`, `R2`, `L3`, `R3`, `L4`, `R4`, `L5`, `R5`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3` \| `L4` \| `L5`, \[`R1`, `R2`, `R3`, `R4`, `R5`\]\>; \<`L1`, `R1`, `L2`, `R2`, `L3`, `R3`, `L4`, `R4`, `L5`, `R5`, `L6`, `R6`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3` \| `L4` \| `L5` \| `L6`, \[`R1`, `R2`, `R3`, `R4`, `R5`, `R6`\]\>; \<`L`, `R`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L`, `R`[]\>; \} = `mergeInOne`

## Call Signature

> \<`L1`, `R1`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1`, \[`R1`\]\>

Collect all Right values in order or return the first Left.

### Type Parameters

#### L1

`L1`

#### R1

`R1`

### Parameters

#### values

\[[`Either`](../type-aliases/Either.md)\<`L1`, `R1`\>\]

### Returns

[`Either`](../type-aliases/Either.md)\<`L1`, \[`R1`\]\>

## Call Signature

> \<`L1`, `R1`, `L2`, `R2`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1` \| `L2`, \[`R1`, `R2`\]\>

Collect all Right values in order or return the first Left.

### Type Parameters

#### L1

`L1`

#### R1

`R1`

#### L2

`L2`

#### R2

`R2`

### Parameters

#### values

\[[`Either`](../type-aliases/Either.md)\<`L1`, `R1`\>, [`Either`](../type-aliases/Either.md)\<`L2`, `R2`\>\]

### Returns

[`Either`](../type-aliases/Either.md)\<`L1` \| `L2`, \[`R1`, `R2`\]\>

## Call Signature

> \<`L1`, `R1`, `L2`, `R2`, `L3`, `R3`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3`, \[`R1`, `R2`, `R3`\]\>

Collect all Right values in order or return the first Left.

### Type Parameters

#### L1

`L1`

#### R1

`R1`

#### L2

`L2`

#### R2

`R2`

#### L3

`L3`

#### R3

`R3`

### Parameters

#### values

\[[`Either`](../type-aliases/Either.md)\<`L1`, `R1`\>, [`Either`](../type-aliases/Either.md)\<`L2`, `R2`\>, [`Either`](../type-aliases/Either.md)\<`L3`, `R3`\>\]

### Returns

[`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3`, \[`R1`, `R2`, `R3`\]\>

## Call Signature

> \<`L1`, `R1`, `L2`, `R2`, `L3`, `R3`, `L4`, `R4`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3` \| `L4`, \[`R1`, `R2`, `R3`, `R4`\]\>

Collect all Right values in order or return the first Left.

### Type Parameters

#### L1

`L1`

#### R1

`R1`

#### L2

`L2`

#### R2

`R2`

#### L3

`L3`

#### R3

`R3`

#### L4

`L4`

#### R4

`R4`

### Parameters

#### values

\[[`Either`](../type-aliases/Either.md)\<`L1`, `R1`\>, [`Either`](../type-aliases/Either.md)\<`L2`, `R2`\>, [`Either`](../type-aliases/Either.md)\<`L3`, `R3`\>, [`Either`](../type-aliases/Either.md)\<`L4`, `R4`\>\]

### Returns

[`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3` \| `L4`, \[`R1`, `R2`, `R3`, `R4`\]\>

## Call Signature

> \<`L1`, `R1`, `L2`, `R2`, `L3`, `R3`, `L4`, `R4`, `L5`, `R5`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3` \| `L4` \| `L5`, \[`R1`, `R2`, `R3`, `R4`, `R5`\]\>

Collect all Right values in order or return the first Left.

### Type Parameters

#### L1

`L1`

#### R1

`R1`

#### L2

`L2`

#### R2

`R2`

#### L3

`L3`

#### R3

`R3`

#### L4

`L4`

#### R4

`R4`

#### L5

`L5`

#### R5

`R5`

### Parameters

#### values

\[[`Either`](../type-aliases/Either.md)\<`L1`, `R1`\>, [`Either`](../type-aliases/Either.md)\<`L2`, `R2`\>, [`Either`](../type-aliases/Either.md)\<`L3`, `R3`\>, [`Either`](../type-aliases/Either.md)\<`L4`, `R4`\>, [`Either`](../type-aliases/Either.md)\<`L5`, `R5`\>\]

### Returns

[`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3` \| `L4` \| `L5`, \[`R1`, `R2`, `R3`, `R4`, `R5`\]\>

## Call Signature

> \<`L1`, `R1`, `L2`, `R2`, `L3`, `R3`, `L4`, `R4`, `L5`, `R5`, `L6`, `R6`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3` \| `L4` \| `L5` \| `L6`, \[`R1`, `R2`, `R3`, `R4`, `R5`, `R6`\]\>

Collect all Right values in order or return the first Left.

### Type Parameters

#### L1

`L1`

#### R1

`R1`

#### L2

`L2`

#### R2

`R2`

#### L3

`L3`

#### R3

`R3`

#### L4

`L4`

#### R4

`R4`

#### L5

`L5`

#### R5

`R5`

#### L6

`L6`

#### R6

`R6`

### Parameters

#### values

\[[`Either`](../type-aliases/Either.md)\<`L1`, `R1`\>, [`Either`](../type-aliases/Either.md)\<`L2`, `R2`\>, [`Either`](../type-aliases/Either.md)\<`L3`, `R3`\>, [`Either`](../type-aliases/Either.md)\<`L4`, `R4`\>, [`Either`](../type-aliases/Either.md)\<`L5`, `R5`\>, [`Either`](../type-aliases/Either.md)\<`L6`, `R6`\>\]

### Returns

[`Either`](../type-aliases/Either.md)\<`L1` \| `L2` \| `L3` \| `L4` \| `L5` \| `L6`, \[`R1`, `R2`, `R3`, `R4`, `R5`, `R6`\]\>

## Call Signature

> \<`L`, `R`\>(`values`): [`Either`](../type-aliases/Either.md)\<`L`, `R`[]\>

Collect all Right values in order or return the first Left.

### Type Parameters

#### L

`L`

#### R

`R`

### Parameters

#### values

[`Either`](../type-aliases/Either.md)\<`L`, `R`\>[]

### Returns

[`Either`](../type-aliases/Either.md)\<`L`, `R`[]\>
