[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [MerkleTree](../README.md) / Options

# Interface: Options

## Properties

### complete?

> `optional` **complete?**: `boolean`

If set to `true`, the resulting tree will be a complete tree. Recommended for use of multiProofs.

***

### concatenator?

> `optional` **concatenator?**: (`inputs`) => `Buffer`\<`ArrayBufferLike`\> \| `Buffer`\<`ArrayBufferLike`\>[] \| `BigInt`[]

#### Parameters

##### inputs

`Buffer`\<`ArrayBufferLike`\>[]

#### Returns

`Buffer`\<`ArrayBufferLike`\> \| `Buffer`\<`ArrayBufferLike`\>[] \| `BigInt`[]

***

### duplicateOdd?

> `optional` **duplicateOdd?**: `boolean`

If set to `true`, an odd node will be duplicated and combined to make a pair to generate the layer hash.

***

### fillDefaultHash?

> `optional` **fillDefaultHash?**: `string` \| `Buffer`\<`ArrayBufferLike`\> \| `TFillDefaultHash`

If defined, the resulting hash of this function will be used to fill in odd-numbered layers.

***

### hashLeaves?

> `optional` **hashLeaves?**: `boolean`

If set to `true`, the leaves will hashed using the set hashing algorithms.

***

### isBitcoinTree?

> `optional` **isBitcoinTree?**: `boolean`

If set to `true`, constructs the Merkle Tree using the [Bitcoin Merkle Tree implementation](http://www.righto.com/2014/02/bitcoin-mining-hard-way-algorithms.html). Enable it when you need to replicate Bitcoin-constructed Merkle Trees. In Bitcoin Merkle Trees, single nodes are combined with themselves, and each output hash is hashed again.

***

### sort?

> `optional` **sort?**: `boolean`

If set to `true`, the leaves and hashing pairs will be sorted.

***

### sortLeaves?

> `optional` **sortLeaves?**: `boolean`

If set to `true`, the leaves will be sorted. Recommended for use of multiProofs.

***

### sortPairs?

> `optional` **sortPairs?**: `boolean`

If set to `true`, the hashing pairs will be sorted.
