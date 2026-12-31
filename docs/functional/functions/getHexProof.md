[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [functional](../README.md) / getHexProof

# Function: getHexProof()

> **getHexProof**(`tree`, `leaf`, `index?`): [`HexProof`](../type-aliases/HexProof.md)

Gets a proof for a specific leaf as hex strings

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

[`HexProof`](../type-aliases/HexProof.md)

Proof as array of hex strings
