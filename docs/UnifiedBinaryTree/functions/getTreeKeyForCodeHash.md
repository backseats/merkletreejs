[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / getTreeKeyForCodeHash

# Function: getTreeKeyForCodeHash()

> **getTreeKeyForCodeHash**(`address`, `hashFn`): [`Address32`](../type-aliases/Address32.md)

Derives a key for storing a contract's code hash.

## Parameters

### address

[`Address32`](../type-aliases/Address32.md)

### hashFn

[`HashFunction`](../type-aliases/HashFunction.md)

## Returns

[`Address32`](../type-aliases/Address32.md)

## Example

```typescript
const addr32 = oldStyleAddressToAddress32(contractAddress)
const codeHashKey = getTreeKeyForCodeHash(addr32, hashFn)
tree.insert(codeHashKey, codeHash)
```
