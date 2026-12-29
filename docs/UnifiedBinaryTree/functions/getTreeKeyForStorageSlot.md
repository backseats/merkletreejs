[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / getTreeKeyForStorageSlot

# Function: getTreeKeyForStorageSlot()

> **getTreeKeyForStorageSlot**(`address`, `storageKey`, `hashFn`): [`Address32`](../type-aliases/Address32.md)

Defined in: [UnifiedBinaryTree.ts:180](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L180)

Derives a tree key for a storage slot in a contract's storage.
Handles two types of storage:
1. Header storage (slots 0-63): Used for contract metadata and special storage
2. Main storage (slots 256+): Used for regular contract storage

The storage layout is:
- Header storage: slots [0, 63] mapped to positions [64, 127]
- Main storage: slots [256+] mapped to positions [384+]
This creates gaps in the tree to allow for future extensions.

## Parameters

### address

[`Address32`](../type-aliases/Address32.md)

The 32-byte contract address

### storageKey

`number`

The storage slot number to access

### hashFn

[`HashFunction`](../type-aliases/HashFunction.md)

Hash function to use for key derivation

## Returns

[`Address32`](../type-aliases/Address32.md)

A 32-byte key that uniquely identifies this storage slot

## Example

```typescript
const addr32 = oldStyleAddressToAddress32(contractAddress)
// Get key for a header storage slot (0-63)
const headerKey = getTreeKeyForStorageSlot(addr32, 5, blake3.hash)
// Get key for a main storage slot (256+)
const mainKey = getTreeKeyForStorageSlot(addr32, 300, blake3.hash)
```
