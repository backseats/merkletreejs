[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [functional](../README.md) / createMerkleTree

# Function: createMerkleTree()

> **createMerkleTree**(`leaves`, `hashFn?`, `options?`): [`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

Creates a Merkle tree from an array of leaves

## Parameters

### leaves

[`LeafData`](../type-aliases/LeafData.md)[]

Array of leaves (strings, buffers, objects, etc.)

### hashFn?

[`HashFunction`](../type-aliases/HashFunction.md) = `defaultHashFn`

Optional hash function (defaults to SHA256)

### options?

[`Options`](../../MerkleTree/interfaces/Options.md) = `{}`

Merkle tree options

## Returns

[`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

MerkleTree instance
