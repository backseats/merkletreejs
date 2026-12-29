[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / getTreeKeyForCodeHash

# Function: getTreeKeyForCodeHash()

> **getTreeKeyForCodeHash**(`address`, `hashFn`): [`Address32`](../type-aliases/Address32.md)

Defined in: [UnifiedBinaryTree.ts:151](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L151)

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
