[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [functional](../README.md) / unmarshalTree

# Function: unmarshalTree()

> **unmarshalTree**(`jsonStr`, `hashFn?`, `options?`): [`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

Defined in: [functional.ts:401](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/functional.ts#L401)

Unmarshals tree from JSON string

## Parameters

### jsonStr

`string` \| `object`

JSON string or object

### hashFn?

[`HashFunction`](../type-aliases/HashFunction.md) = `defaultHashFn`

Hash function

### options?

[`Options`](../../MerkleTree/interfaces/Options.md) = `{}`

Tree options

## Returns

[`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

MerkleTree instance
