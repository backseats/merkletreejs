[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / getTreeKeyForCodeChunk

# Function: getTreeKeyForCodeChunk()

> **getTreeKeyForCodeChunk**(`address`, `chunkId`, `hashFn`): [`Address32`](../type-aliases/Address32.md)

Defined in: [UnifiedBinaryTree.ts:219](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L219)

Derives a key for storing a chunk of contract code.
Used when contract code is split into 32-byte chunks.

## Parameters

### address

[`Address32`](../type-aliases/Address32.md)

### chunkId

`number`

### hashFn

[`HashFunction`](../type-aliases/HashFunction.md)

## Returns

[`Address32`](../type-aliases/Address32.md)

## Example

```typescript
const addr32 = oldStyleAddressToAddress32(contractAddress)
const chunks = chunkifyCode(contractCode)
chunks.forEach((chunk, i) => {
  const key = getTreeKeyForCodeChunk(addr32, i, hashFn)
  tree.insert(key, chunk)
})
```
