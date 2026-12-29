[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [functional](../README.md) / addLeaf

# Function: addLeaf()

> **addLeaf**(`tree`, `leaf`, `options?`): [`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

Defined in: [functional.ts:56](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/functional.ts#L56)

Adds a leaf to an existing Merkle tree

## Parameters

### tree

[`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

MerkleTree instance

### leaf

[`LeafData`](../type-aliases/LeafData.md)

Leaf to add

### options?

Options object with shouldHash property

#### shouldHash?

`boolean`

## Returns

[`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

Updated MerkleTree instance
