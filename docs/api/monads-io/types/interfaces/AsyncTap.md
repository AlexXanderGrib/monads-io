[Monads IO](../../../README.md) / [monads-io/types](../README.md) / AsyncTap

# Interface: AsyncTap\<T\>

Observe a value without replacing the container.

## Extends

- [`Tap`](Tap.md)\<`T`\>

## Type Parameters

### T

`T`

## Methods

### asyncTap()

> **asyncTap**\<`P`\>(`callback`, ...`parameters`): `Promise`\<[`Tap`](Tap.md)\<`T`\>\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../type-aliases/Mapper.md)\<`T`, [`MaybePromiseLike`](../type-aliases/MaybePromiseLike.md)\<`void`\>, `P`\>

##### parameters

...`P`

#### Returns

`Promise`\<[`Tap`](Tap.md)\<`T`\>\>

---

### tap()

> **tap**\<`P`\>(`callback`, ...`parameters`): [`Tap`](Tap.md)\<`T`\>

#### Type Parameters

##### P

`P` _extends_ [`AnyParameters`](../type-aliases/AnyParameters.md)

#### Parameters

##### callback

[`Mapper`](../type-aliases/Mapper.md)\<`T`, `void`, `P`\>

##### parameters

...`P`

#### Returns

[`Tap`](Tap.md)\<`T`\>

#### Inherited from

[`Tap`](Tap.md).[`tap`](Tap.md#tap)
