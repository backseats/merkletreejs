[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [MerkleTree](../README.md) / Options

# Interface: Options

Defined in: [MerkleTree.ts:25](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L25)

## Properties

### complete?

> `optional` **complete?**: `boolean`

Defined in: [MerkleTree.ts:41](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L41)

If set to `true`, the resulting tree will be a complete tree. Recommended for use of multiProofs.

***

### concatenator?

> `optional` **concatenator?**: (`inputs`) => `Buffer`\<`ArrayBufferLike`\> \| `Buffer`\<`ArrayBufferLike`\>[] \| `BigInt`[]

Defined in: [MerkleTree.ts:43](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L43)

#### Parameters

##### inputs

`Buffer`\<`ArrayBufferLike`\>[]

#### Returns

`Buffer`\<`ArrayBufferLike`\> \| `Buffer`\<`ArrayBufferLike`\>[] \| `BigInt`[]

***

### duplicateOdd?

> `optional` **duplicateOdd?**: `boolean`

Defined in: [MerkleTree.ts:27](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L27)

If set to `true`, an odd node will be duplicated and combined to make a pair to generate the layer hash.

***

### fillDefaultHash?

> `optional` **fillDefaultHash?**: `string` \| `Buffer`\<`ArrayBufferLike`\> \| `TFillDefaultHash`

Defined in: [MerkleTree.ts:39](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L39)

If defined, the resulting hash of this function will be used to fill in odd-numbered layers.

***

### hashLeaves?

> `optional` **hashLeaves?**: `boolean`

Defined in: [MerkleTree.ts:29](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L29)

If set to `true`, the leaves will hashed using the set hashing algorithms.

***

### isBitcoinTree?

> `optional` **isBitcoinTree?**: `boolean`

Defined in: [MerkleTree.ts:31](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L31)

If set to `true`, constructs the Merkle Tree using the [Bitcoin Merkle Tree implementation](http://www.righto.com/2014/02/bitcoin-mining-hard-way-algorithms.html). Enable it when you need to replicate Bitcoin-constructed Merkle Trees. In Bitcoin Merkle Trees, single nodes are combined with themselves, and each output hash is hashed again.

***

### sort?

> `optional` **sort?**: `boolean`

Defined in: [MerkleTree.ts:37](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L37)

If set to `true`, the leaves and hashing pairs will be sorted.

***

### sortLeaves?

> `optional` **sortLeaves?**: `boolean`

Defined in: [MerkleTree.ts:33](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L33)

If set to `true`, the leaves will be sorted. Recommended for use of multiProofs.

***

### sortPairs?

> `optional` **sortPairs?**: `boolean`

Defined in: [MerkleTree.ts:35](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L35)

If set to `true`, the hashing pairs will be sorted.
