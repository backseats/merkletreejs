[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / getTreeKey

# Function: getTreeKey()

> **getTreeKey**(`address`, `treeIndex`, `subIndex`, `hashFn`): [`Address32`](../type-aliases/Address32.md)

Defined in: [UnifiedBinaryTree.ts:99](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L99)

Derives a tree key from an address and indices using a hash function.
Used to generate unique keys for different parts of the tree structure.
The resulting key is composed of a 31-byte stem (derived from address and treeIndex)
and a 1-byte subIndex.

## Parameters

### address

[`Address32`](../type-aliases/Address32.md)

A 32-byte address to derive the key from

### treeIndex

`number`

Primary index used to derive different trees for the same address

### subIndex

`number`

Secondary index used to derive different keys within the same tree

### hashFn

[`HashFunction`](../type-aliases/HashFunction.md)

Hash function to use for key derivation

## Returns

[`Address32`](../type-aliases/Address32.md)

A 32-byte key that uniquely identifies this storage slot

## Throws

Error if address is not 32 bytes

## Example

```typescript
const addr32 = oldStyleAddressToAddress32(address)
const treeKey = getTreeKey(addr32, 0, 1, blake3.hash)
// Returns a unique key for this address's tree at index 0, subIndex 1
```
