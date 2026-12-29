[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [functional](../README.md) / getHexProof

# Function: getHexProof()

> **getHexProof**(`tree`, `leaf`, `index?`): [`HexProof`](../type-aliases/HexProof.md)

Defined in: [functional.ts:103](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/functional.ts#L103)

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
