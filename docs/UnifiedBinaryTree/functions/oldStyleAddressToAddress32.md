[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / oldStyleAddressToAddress32

# Function: oldStyleAddressToAddress32()

> **oldStyleAddressToAddress32**(`address`): [`Address32`](../type-aliases/Address32.md)

Defined in: [UnifiedBinaryTree.ts:53](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L53)

Converts a 20-byte Ethereum address to a 32-byte address by left-padding with zeros.

## Parameters

### address

[`Address`](../type-aliases/Address.md)

## Returns

[`Address32`](../type-aliases/Address32.md)

## Example

```typescript
const addr20 = Buffer.from('1234567890123456789012345678901234567890', 'hex')
const addr32 = oldStyleAddressToAddress32(addr20)
// addr32 = 0x000000000000123456789012345678901234567890 (32 bytes)
```
