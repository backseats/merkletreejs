[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / getTreeKeyForCodeChunk

# Function: getTreeKeyForCodeChunk()

> **getTreeKeyForCodeChunk**(`address`, `chunkId`, `hashFn`): [`Address32`](../type-aliases/Address32.md)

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
