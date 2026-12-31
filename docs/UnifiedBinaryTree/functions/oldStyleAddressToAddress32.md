[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / oldStyleAddressToAddress32

# Function: oldStyleAddressToAddress32()

> **oldStyleAddressToAddress32**(`address`): [`Address32`](../type-aliases/Address32.md)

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
