[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [functional](../README.md) / verifyProof

# Function: verifyProof()

> **verifyProof**(`proof`, `leaf`, `root`, `hashFn?`, `options?`): `boolean`

Verifies a proof against a root and target leaf

## Parameters

### proof

[`Proof`](../type-aliases/Proof.md) \| [`HexProof`](../type-aliases/HexProof.md)

Proof array

### leaf

[`LeafData`](../type-aliases/LeafData.md)

Target leaf

### root

`string` \| `Buffer`\<`ArrayBufferLike`\>

Merkle root

### hashFn?

[`HashFunction`](../type-aliases/HashFunction.md) = `defaultHashFn`

Hash function used to create the tree

### options?

[`Options`](../../MerkleTree/interfaces/Options.md) = `{}`

Options used to create the tree

## Returns

`boolean`

Boolean indicating if proof is valid
