[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / treeHash

# Function: treeHash()

> **treeHash**(`input`, `hashFn`): [`Bytes32`](../type-aliases/Bytes32.md)

Defined in: [UnifiedBinaryTree.ts:71](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L71)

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
