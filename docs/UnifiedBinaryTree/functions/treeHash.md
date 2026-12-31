[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / treeHash

# Function: treeHash()

> **treeHash**(`input`, `hashFn`): [`Bytes32`](../type-aliases/Bytes32.md)

Applies a hash function to input data with proper buffering.

## Parameters

### input

`Buffer`

### hashFn

[`HashFunction`](../type-aliases/HashFunction.md)

## Returns

[`Bytes32`](../type-aliases/Bytes32.md)

## Example

```typescript
const input = Buffer.from('Hello World')
const hashFn = (data) => blake3.hash(data)
const hash = treeHash(input, hashFn)
// hash = 32-byte BLAKE3 hash of 'Hello World'
```
