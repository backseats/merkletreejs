[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / getTreeKeyForBasicData

# Function: getTreeKeyForBasicData()

> **getTreeKeyForBasicData**(`address`, `hashFn`): [`Address32`](../type-aliases/Address32.md)

Defined in: [UnifiedBinaryTree.ts:137](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L137)

Derives a key for storing an account's basic data (nonce, balance, etc.).

## Parameters

### address

[`Address32`](../type-aliases/Address32.md)

### hashFn

[`HashFunction`](../type-aliases/HashFunction.md)

## Returns

[`Address32`](../type-aliases/Address32.md)

## Example

```typescript
const addr32 = oldStyleAddressToAddress32(address)
const basicDataKey = getTreeKeyForBasicData(addr32, hashFn)
tree.insert(basicDataKey, accountData)
```
