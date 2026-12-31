[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / StemNode

# Class: StemNode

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

***

### stem

> **stem**: `Buffer`

***

### values

> **values**: `Buffer`\<`ArrayBufferLike`\>[]

## Methods

### setValue()

> **setValue**(`index`, `value`): `void`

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
