[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / chunkifyCode

# Function: chunkifyCode()

> **chunkifyCode**(`code`): [`Bytes32`](../type-aliases/Bytes32.md)[]

Defined in: [UnifiedBinaryTree.ts:245](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L245)

Splits EVM bytecode into 31-byte chunks with metadata.
Each chunk is prefixed with a byte indicating the number of bytes
that are part of PUSH data in the next chunk.

## Parameters

### code

`Buffer`

## Returns

[`Bytes32`](../type-aliases/Bytes32.md)[]

## Example

```typescript
const code = Buffer.from('6001600201', 'hex') // PUSH1 01 PUSH1 02 ADD
const chunks = chunkifyCode(code)
// chunks[0] = [0x01, 0x60, 0x01, 0x60, 0x02, 0x01, 0x00...] (32 bytes)
```
