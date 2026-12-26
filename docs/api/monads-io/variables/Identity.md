[Monads IO](../../README.md) / [monads-io](../README.md) / Identity

# Variable: Identity

> **Identity**: `Readonly`\<\{ `chain`: \<`A`, `B`, `P`\>(`map`, ...`parameters`) => (`input`) => `Promise`\<[`Identity`](../identity/interfaces/Identity.md)\<`B`\>\>; `from`: \<`T`\>(`value`) => [`Identity`](../identity/interfaces/Identity.md)\<`T`\>; `isIdentity`: \<`T`\>(`value`) => `value is Identity<T>`; `merge`: \{\<`V1`\>(`values`): [`Identity`](../identity/interfaces/Identity.md)\<\[`V1`\]\>; \<`V1`, `V2`\>(`values`): [`Identity`](../identity/interfaces/Identity.md)\<\[`V1`, `V2`\]\>; \<`V1`, `V2`, `V3`\>(`values`): [`Identity`](../identity/interfaces/Identity.md)\<\[`V1`, `V2`, `V3`\]\>; \<`V1`, `V2`, `V3`, `V4`\>(`values`): [`Identity`](../identity/interfaces/Identity.md)\<\[`V1`, `V2`, `V3`, `V4`\]\>; \<`V1`, `V2`, `V3`, `V4`, `V5`\>(`values`): [`Identity`](../identity/interfaces/Identity.md)\<\[`V1`, `V2`, `V3`, `V4`, `V5`\]\>; \<`V1`, `V2`, `V3`, `V4`, `V5`, `V6`\>(`values`): [`Identity`](../identity/interfaces/Identity.md)\<\[`V1`, `V2`, `V3`, `V4`, `V5`, `V6`\]\>; \<`T`\>(`values`): [`Identity`](../identity/interfaces/Identity.md)\<`T`[]\>; \}; \}\>

Identity helpers. Import individual functions from `monads-io/identity` for tree shaking.
