[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / StemNode

# Class: StemNode

Defined in: [UnifiedBinaryTree.ts:320](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L320)

Leaf node in the binary tree that stores actual values.
Contains a 31-byte stem and an array of 256 possible values.

## Example

```typescript
const stem = Buffer.alloc(31, 0)
const node = new StemNode(stem)
node.setValue(0, Buffer.alloc(32).fill(1)) // Set value at index 0
```

## Constructors

### Constructor

> **new StemNode**(`stem`): `StemNode`

Defined in: [UnifiedBinaryTree.ts:330](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L330)

Creates a new StemNode with the given stem.

#### Parameters

##### stem

`Buffer`

The 31-byte stem for this node.

#### Returns

`StemNode`

## Properties

### nodeType

> **nodeType**: `"stem"` = `'stem'`

Defined in: [UnifiedBinaryTree.ts:323](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L323)

***

### stem

> **stem**: `Buffer`

Defined in: [UnifiedBinaryTree.ts:321](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L321)

***

### values

> **values**: `Buffer`\<`ArrayBufferLike`\>[]

Defined in: [UnifiedBinaryTree.ts:322](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L322)

## Methods

### setValue()

> **setValue**(`index`, `value`): `void`

Defined in: [UnifiedBinaryTree.ts:344](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L344)

Sets the value at the given index.

#### Parameters

##### index

`number`

The index to set the value at.

##### value

`Buffer`

The 32-byte value to set.

#### Returns

`void`
