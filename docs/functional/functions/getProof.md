[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [functional](../README.md) / getProof

# Function: getProof()

> **getProof**(`tree`, `leaf`, `index?`): [`Proof`](../type-aliases/Proof.md)

Defined in: [functional.ts:88](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/functional.ts#L88)

Gets a proof for a specific leaf

## Parameters

### tree

[`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

MerkleTree instance

### leaf

[`LeafData`](../type-aliases/LeafData.md)

Target leaf

### index?

`number`

Optional leaf index (for duplicate leaves)

## Returns

[`Proof`](../type-aliases/Proof.md)

Proof as array of objects with position and data
