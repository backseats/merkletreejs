[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [functional](../README.md) / addLeaves

# Function: addLeaves()

> **addLeaves**(`tree`, `leaves`, `options?`): [`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

Defined in: [functional.ts:72](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/functional.ts#L72)

Adds multiple leaves to an existing Merkle tree

## Parameters

### tree

[`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

MerkleTree instance

### leaves

[`LeafData`](../type-aliases/LeafData.md)[]

Array of leaves to add

### options?

Options object with shouldHash property

#### shouldHash?

`boolean`

## Returns

[`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

Updated MerkleTree instance
