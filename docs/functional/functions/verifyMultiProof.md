[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [functional](../README.md) / verifyMultiProof

# Function: verifyMultiProof()

> **verifyMultiProof**(`root`, `proofIndices`, `proofLeaves`, `leavesCount`, `proof`, `hashFn?`, `options?`): `boolean`

Defined in: [functional.ts:262](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/functional.ts#L262)

Verifies a multiproof

## Parameters

### root

`string` \| `Buffer`\<`ArrayBufferLike`\>

Merkle root

### proofIndices

`number`[]

Leaf indices for proof

### proofLeaves

[`LeafData`](../type-aliases/LeafData.md)[]

Leaf values at indices

### leavesCount

`number`

Total number of leaves

### proof

`string`[] \| `Buffer`\<`ArrayBufferLike`\>[]

Multiproof

### hashFn?

[`HashFunction`](../type-aliases/HashFunction.md) = `defaultHashFn`

Hash function

### options?

[`Options`](../../MerkleTree/interfaces/Options.md) = `{}`

Tree options

## Returns

`boolean`

Boolean indicating if multiproof is valid
