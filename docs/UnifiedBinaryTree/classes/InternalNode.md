[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / InternalNode

# Class: InternalNode

Internal node in the binary tree with left and right children.
Used to create the tree structure based on key bit patterns.

## Example

```typescript
const node = new InternalNode()
node.left = new StemNode(Buffer.alloc(31, 0))
node.right = new StemNode(Buffer.alloc(31, 1))
```

## Constructors

### Constructor

> **new InternalNode**(): `InternalNode`

#### Returns

`InternalNode`

## Properties

### left

> **left**: [`BinaryTreeNode`](../type-aliases/BinaryTreeNode.md) = `null`

***

### nodeType

> **nodeType**: `"internal"` = `'internal'`

***

### right

> **right**: [`BinaryTreeNode`](../type-aliases/BinaryTreeNode.md) = `null`
