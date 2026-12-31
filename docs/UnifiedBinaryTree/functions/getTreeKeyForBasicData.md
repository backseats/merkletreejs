[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / getTreeKeyForBasicData

# Function: getTreeKeyForBasicData()

> **getTreeKeyForBasicData**(`address`, `hashFn`): [`Address32`](../type-aliases/Address32.md)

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
