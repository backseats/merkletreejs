[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [UnifiedBinaryTree](../README.md) / InternalNode

# Class: InternalNode

Defined in: [UnifiedBinaryTree.ts:363](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L363)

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

Defined in: [UnifiedBinaryTree.ts:364](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L364)

***

### nodeType

> **nodeType**: `"internal"` = `'internal'`

Defined in: [UnifiedBinaryTree.ts:366](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L366)

***

### right

> **right**: [`BinaryTreeNode`](../type-aliases/BinaryTreeNode.md) = `null`

Defined in: [UnifiedBinaryTree.ts:365](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/UnifiedBinaryTree.ts#L365)
