[Monads IO](../../../README.md) / [monads-io/types](../README.md) / Alternative

# Interface: Alternative\<T\>

Provide another container or a default value when the current one has no result.

## Type Parameters

### T

`T`

## Methods

### default()

> **default**(`value`): `Alternative`\<`T`\>

#### Parameters

##### value

`T`

#### Returns

`Alternative`\<`T`\>

---

### or()

> **or**(`alternative`): `Alternative`\<`T`\>

#### Parameters

##### alternative

`Alternative`\<`T`\>

#### Returns

`Alternative`\<`T`\>
