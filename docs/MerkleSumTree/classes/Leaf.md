[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [MerkleSumTree](../README.md) / Leaf

# Class: Leaf

Defined in: [MerkleSumTree.ts:31](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L31)

## Constructors

### Constructor

> **new Leaf**(`hashFn`, `rng`, `data`): `Leaf`

Defined in: [MerkleSumTree.ts:36](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L36)

#### Parameters

##### hashFn

`THashFn`

##### rng

(`number` \| `BigInt`)[]

##### data

`Buffer`\<`ArrayBufferLike`\>

#### Returns

`Leaf`

## Properties

### data

> **data**: `Buffer`\<`ArrayBufferLike`\>

Defined in: [MerkleSumTree.ts:34](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L34)

***

### hashFn

> **hashFn**: `THashFn`

Defined in: [MerkleSumTree.ts:32](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L32)

***

### rng

> **rng**: `BigInt`[]

Defined in: [MerkleSumTree.ts:33](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L33)

## Methods

### getBucket()

> **getBucket**(): [`Bucket`](Bucket.md)

Defined in: [MerkleSumTree.ts:42](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L42)

#### Returns

[`Bucket`](Bucket.md)
