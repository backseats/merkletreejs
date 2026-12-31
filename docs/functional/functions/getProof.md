[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [functional](../README.md) / getProof

# Function: getProof()

> **getProof**(`tree`, `leaf`, `index?`): [`Proof`](../type-aliases/Proof.md)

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
