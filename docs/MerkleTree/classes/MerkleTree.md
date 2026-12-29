[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [MerkleTree](../README.md) / MerkleTree

# Class: MerkleTree

Defined in: [MerkleTree.ts:61](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L61)

**`Namespace`**

Class reprensenting a Merkle Tree
 MerkleTree

## Extends

- [`Base`](../../Base/classes/Base.md)

## Constructors

### Constructor

> **new MerkleTree**(`leaves`, `hashFn?`, `options?`): `MerkleTree`

Defined in: [MerkleTree.ts:107](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L107)

#### Parameters

##### leaves

`any`[]

Array of hashed leaves. Each leaf must be a Buffer.

##### hashFn?

`any` = `SHA256`

##### options?

[`Options`](../interfaces/Options.md) = `{}`

Additional options

#### Returns

`MerkleTree`

#### Desc

Constructs a Merkle Tree.
All nodes and leaves are stored as Buffers.
Lonely leaf nodes are promoted to the next level up without being hashed again.

#### Example

```js
const MerkleTree = require('merkletreejs')
const crypto = require('crypto')

function sha256(data) {
 // returns Buffer
 return crypto.createHash('sha256').update(data).digest()
}

const leaves = ['a', 'b', 'c'].map(value => keccak(value))

const tree = new MerkleTree(leaves, sha256)
```

#### Overrides

[`Base`](../../Base/classes/Base.md).[`constructor`](../../Base/classes/Base.md#constructor)

## Methods

### addLeaf()

> **addLeaf**(`leaf`, `shouldHash?`): `void`

Defined in: [MerkleTree.ts:335](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L335)

addLeaf

#### Parameters

##### leaf

`TLeaf`

##### shouldHash?

`boolean` = `false`

#### Returns

`void`

#### Desc

Adds a leaf to the tree and re-calculates layers.

#### Example

```js
tree.addLeaf(newLeaf)
```

***

### addLeaves()

> **addLeaves**(`leaves`, `shouldHash?`): `void`

Defined in: [MerkleTree.ts:378](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L378)

addLeaves

#### Parameters

##### leaves

`TLeaf`[]

##### shouldHash?

`boolean` = `false`

#### Returns

`void`

#### Desc

Adds multiple leaves to the tree and re-calculates layers.

#### Example

```js
tree.addLeaves(newLeaves)
```

***

### bigNumberify()

> **bigNumberify**(`value`): `BigInt`

Defined in: [Base.ts:266](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L266)

#### Parameters

##### value

`any`

#### Returns

`BigInt`

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`bigNumberify`](../../Base/classes/Base.md#bignumberify)

***

### binarySearch()

> **binarySearch**(`array`, `element`, `compareFunction`): `number`

Defined in: [Base.ts:127](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L127)

binarySearch

#### Parameters

##### array

`Buffer`\<`ArrayBufferLike`\>[]

Array of items.

##### element

`Buffer`

Item to find.

##### compareFunction

(`a`, `b`) => `number`

#### Returns

`number`

- Index number

#### Desc

Returns the first index of which given item is found in array using binary search.

#### Example

```js
const index = tree.binarySearch(array, element, Buffer.compare)
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`binarySearch`](../../Base/classes/Base.md#binarysearch)

***

### bufferArrayIncludes()

> **bufferArrayIncludes**(`bufferArray`, `targetBuffer`): `boolean`

Defined in: [Base.ts:441](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L441)

#### Parameters

##### bufferArray

`Buffer`\<`ArrayBufferLike`\>[]

##### targetBuffer

`Buffer`

#### Returns

`boolean`

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`bufferArrayIncludes`](../../Base/classes/Base.md#bufferarrayincludes)

***

### bufferify()

> **bufferify**(`value`): `Buffer`

Defined in: [Base.ts:376](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L376)

bufferify

#### Parameters

##### value

`any`

#### Returns

`Buffer`

#### Desc

Returns a buffer type for the given value.

#### Example

```js
const buf = tree.bufferify('0x1234')
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`bufferify`](../../Base/classes/Base.md#bufferify)

***

### bufferifyFn()

> **bufferifyFn**(`f`): `any`

Defined in: [Base.ts:391](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L391)

bufferifyFn

#### Parameters

##### f

`any`

#### Returns

`any`

#### Desc

Returns a function that will bufferify the return value.

#### Example

```js
const fn = tree.bufferifyFn((value) => sha256(value))
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`bufferifyFn`](../../Base/classes/Base.md#bufferifyfn)

***

### bufferIndexOf()

> `protected` **bufferIndexOf**(`array`, `element`, `isSorted?`): `number`

Defined in: [Base.ts:54](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L54)

bufferIndexOf

#### Parameters

##### array

`Buffer`\<`ArrayBufferLike`\>[]

##### element

`Buffer`

##### isSorted?

`boolean` = `false`

#### Returns

`number`

- Index number

#### Desc

Returns the first index of which given buffer is found in array.

#### Example

```js
const index = tree.bufferIndexOf(haystack, needle)
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`bufferIndexOf`](../../Base/classes/Base.md#bufferindexof)

***

### bufferToHex()

> **bufferToHex**(`value`, `withPrefix?`): `string`

Defined in: [Base.ts:345](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L345)

bufferToHex

#### Parameters

##### value

`Buffer`

##### withPrefix?

`boolean` = `true`

#### Returns

`string`

#### Desc

Returns a hex string with 0x prefix for given buffer.

#### Example

```js
const hexStr = tree.bufferToHex(Buffer.from('A'))
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`bufferToHex`](../../Base/classes/Base.md#buffertohex)

***

### getDepth()

> **getDepth**(): `number`

Defined in: [MerkleTree.ts:1757](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1757)

getDepth

#### Returns

`number`

#### Desc

Returns the tree depth (number of layers)

#### Example

```js
const depth = tree.getDepth()
```

***

### getHexLayers()

> **getHexLayers**(): `string`[][]

Defined in: [MerkleTree.ts:725](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L725)

getHexLayers

#### Returns

`string`[][]

#### Desc

Returns multi-dimensional array of all layers of Merkle Tree, including leaves and root as hex strings.

#### Example

```js
const layers = tree.getHexLayers()
```

***

### getHexLayersFlat()

> **getHexLayersFlat**(): `string`[]

Defined in: [MerkleTree.ts:771](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L771)

getHexLayersFlat

#### Returns

`string`[]

#### Desc

Returns single flat array of all layers of Merkle Tree, including leaves and root as hex string.

#### Example

```js
const layers = tree.getHexLayersFlat()
```

***

### getHexLeaf()

> **getHexLeaf**(`index`): `string`

Defined in: [MerkleTree.ts:529](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L529)

getHexLeaf

#### Parameters

##### index

`number`

#### Returns

`string`

#### Desc

Returns the leaf at the given index as a hex string.

#### Example

```js
const leaf = tree.getHexLeaf(1)
```

***

### getHexLeaves()

> **getHexLeaves**(): `string`[]

Defined in: [MerkleTree.ts:653](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L653)

getHexLeaves

#### Returns

`string`[]

#### Desc

Returns array of leaves of Merkle Tree as hex strings.

#### Example

```js
const leaves = tree.getHexLeaves()
```

***

### getHexMultiProof()

> **getHexMultiProof**(`tree`, `indices`): `string`[]

Defined in: [MerkleTree.ts:1375](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1375)

getHexMultiProof

#### Parameters

##### tree

`string`[] \| `Buffer`\<`ArrayBufferLike`\>[]

##### indices

`number`[]

Tree indices.

#### Returns

`string`[]

- Multiproofs as hex strings.

#### Desc

Returns the multiproof for given tree indices as hex strings.

#### Example

```js
const indices = [2, 5, 6]
const proof = tree.getHexMultiProof(indices)
```

***

### getHexProof()

> **getHexProof**(`leaf`, `index?`): `string`[]

Defined in: [MerkleTree.ts:935](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L935)

getHexProof

#### Parameters

##### leaf

`string` \| `Buffer`\<`ArrayBufferLike`\>

Target leaf

##### index?

`number`

Target leaf index in leaves array.
Use if there are leaves containing duplicate data in order to distinguish it.

#### Returns

`string`[]

- Proof array as hex strings.

#### Desc

Returns the proof for a target leaf as hex strings.

#### Example

```js
const proof = tree.getHexProof(leaves[2])
```

***

### getHexProofs()

> **getHexProofs**(): `string`[]

Defined in: [MerkleTree.ts:1020](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1020)

getHexProofs

#### Returns

`string`[]

- Proofs array as hex strings.

#### Desc

Returns the proofs for all leaves as hex strings.

#### Example

```js
const proofs = tree.getHexProofs()
```

***

### getHexRoot()

> **getHexRoot**(): `string`

Defined in: [MerkleTree.ts:814](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L814)

getHexRoot

#### Returns

`string`

#### Desc

Returns the Merkle root hash as a hex string.

#### Example

```js
const root = tree.getHexRoot()
```

***

### getLayerCount()

> **getLayerCount**(): `number`

Defined in: [MerkleTree.ts:784](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L784)

getLayerCount

#### Returns

`number`

#### Desc

Returns the total number of layers.

#### Example

```js
const count = tree.getLayerCount()
```

***

### getLayers()

> **getLayers**(): `Buffer`\<`ArrayBufferLike`\>[][]

Defined in: [MerkleTree.ts:711](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L711)

getLayers

#### Returns

`Buffer`\<`ArrayBufferLike`\>[][]

#### Desc

Returns multi-dimensional array of all layers of Merkle Tree, including leaves and root.

#### Example

```js
const layers = tree.getLayers()
```

***

### getLayersAsObject()

> **getLayersAsObject**(): `any`

Defined in: [MerkleTree.ts:1769](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1769)

getLayersAsObject

#### Returns

`any`

#### Desc

Returns the layers as nested objects instead of an array.

#### Example

```js
const layersObj = tree.getLayersAsObject()
```

***

### getLayersFlat()

> **getLayersFlat**(): `Buffer`\<`ArrayBufferLike`\>[]

Defined in: [MerkleTree.ts:746](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L746)

getLayersFlat

#### Returns

`Buffer`\<`ArrayBufferLike`\>[]

#### Desc

Returns single flat array of all layers of Merkle Tree, including leaves and root.

#### Example

```js
const layers = tree.getLayersFlat()
```

***

### getLeaf()

> **getLeaf**(`index`): `Buffer`

Defined in: [MerkleTree.ts:511](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L511)

getLeaf

#### Parameters

##### index

`number`

#### Returns

`Buffer`

#### Desc

Returns the leaf at the given index.

#### Example

```js
const leaf = tree.getLeaf(1)
```

***

### getLeafCount()

> **getLeafCount**(): `number`

Defined in: [MerkleTree.ts:640](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L640)

getLeafCount

#### Returns

`number`

#### Desc

Returns the total number of leaves.

#### Example

```js
const count = tree.getLeafCount()
```

***

### getLeafIndex()

> **getLeafIndex**(`target`): `number`

Defined in: [MerkleTree.ts:544](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L544)

getLeafIndex

#### Parameters

##### target

`TLeaf`

#### Returns

`number`

#### Desc

Returns the index of the given leaf, or -1 if the leaf is not found.

#### Example

```js
const leaf = Buffer.from('abc')
const index = tree.getLeafIndex(leaf)
```

***

### getLeaves()

> **getLeaves**(`values?`): `Buffer`\<`ArrayBufferLike`\>[]

Defined in: [MerkleTree.ts:433](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L433)

getLeaves

#### Parameters

##### values?

`any`[]

#### Returns

`Buffer`\<`ArrayBufferLike`\>[]

#### Desc

Returns array of leaves of Merkle Tree.

#### Example

```js
const leaves = tree.getLeaves()
```

***

### getMultiProof()

> **getMultiProof**(`tree?`, `indices?`): `Buffer`\<`ArrayBufferLike`\>[]

Defined in: [MerkleTree.ts:1255](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1255)

getMultiProof

#### Parameters

##### tree?

`any`[]

##### indices?

`any`[]

Tree indices.

#### Returns

`Buffer`\<`ArrayBufferLike`\>[]

- Multiproofs

#### Desc

Returns the multiproof for given tree indices.

#### Example

```js
const indices = [2, 5, 6]
const proof = tree.getMultiProof(indices)
```

***

### getOptions()

> **getOptions**(): `object`

Defined in: [MerkleTree.ts:157](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L157)

#### Returns

`object`

##### complete

> **complete**: `boolean`

##### duplicateOdd

> **duplicateOdd**: `boolean`

##### fillDefaultHash

> **fillDefaultHash**: `string`

##### hashLeaves

> **hashLeaves**: `boolean`

##### isBitcoinTree

> **isBitcoinTree**: `boolean`

##### sort

> **sort**: `boolean`

##### sortLeaves

> **sortLeaves**: `boolean`

##### sortPairs

> **sortPairs**: `boolean`

***

### getPositionalHexProof()

> **getPositionalHexProof**(`leaf`, `index?`): (`string` \| `number`)[][]

Defined in: [MerkleTree.ts:1036](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1036)

getPositionalHexProof

#### Parameters

##### leaf

`string` \| `Buffer`\<`ArrayBufferLike`\>

Target leaf

##### index?

`number`

Target leaf index in leaves array.
Use if there are leaves containing duplicate data in order to distinguish it.

#### Returns

(`string` \| `number`)[][]

- Proof array as hex strings. position at index 0

#### Desc

Returns the proof for a target leaf as hex strings and the position in binary (left == 0).

#### Example

```js
const proof = tree.getPositionalHexProof(leaves[2])
```

***

### getProof()

> **getProof**(`leaf`, `index?`): `object`[]

Defined in: [MerkleTree.ts:838](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L838)

getProof

#### Parameters

##### leaf

`string` \| `Buffer`\<`ArrayBufferLike`\>

Target leaf

##### index?

`number`

Target leaf index in leaves array.
Use if there are leaves containing duplicate data in order to distinguish it.

#### Returns

`object`[]

- Array of objects containing a position property of type string
with values of 'left' or 'right' and a data property of type Buffer.

#### Desc

Returns the proof for a target leaf.

#### Examples

```js
const proof = tree.getProof(leaves[2])
```

```js
const leaves = ['a', 'b', 'a'].map(value => keccak(value))
const tree = new MerkleTree(leaves, keccak)
const proof = tree.getProof(leaves[2], 2)
```

***

### getProofFlags()

> **getProofFlags**(`leaves`, `proofs`): `boolean`[]

Defined in: [MerkleTree.ts:1393](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1393)

getProofFlags

#### Parameters

##### leaves

`any`[]

##### proofs

`string`[] \| `Buffer`\<`ArrayBufferLike`\>[]

#### Returns

`boolean`[]

- Boolean flags

#### Desc

Returns list of booleans where proofs should be used instead of hashing.
Proof flags are used in the Solidity multiproof verifiers.

#### Example

```js
const indices = [2, 5, 6]
const proof = tree.getMultiProof(indices)
const proofFlags = tree.getProofFlags(leaves, proof)
```

***

### getProofIndices()

> **getProofIndices**(`treeIndices`, `depth`): `number`[]

Defined in: [MerkleTree.ts:1164](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1164)

getProofIndices

#### Parameters

##### treeIndices

`number`[]

Tree indices

##### depth

`number`

Tree depth; number of layers.

#### Returns

`number`[]

- Proof indices

#### Desc

Returns the proof indices for given tree indices.

#### Example

```js
const proofIndices = tree.getProofIndices([2,5,6], 4)
console.log(proofIndices) // [ 23, 20, 19, 8, 3 ]
```

***

### getProofs()

> **getProofs**(): `any`[]

Defined in: [MerkleTree.ts:956](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L956)

getProofs

#### Returns

`any`[]

- Array of objects containing a position property of type string
with values of 'left' or 'right' and a data property of type Buffer for all leaves.

#### Desc

Returns the proofs for all leaves.

#### Examples

```js
const proofs = tree.getProofs()
```

```js
const leaves = ['a', 'b', 'a'].map(value => keccak(value))
const tree = new MerkleTree(leaves, keccak)
const proofs = tree.getProofs()
```

***

### getProofsDFS()

> **getProofsDFS**(`currentLayer`, `index`, `proof`, `proofs`): `any`[]

Defined in: [MerkleTree.ts:982](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L982)

getProofsDFS

#### Parameters

##### currentLayer

`any`

Current layer index in traverse.

##### index

`any`

Current tarvese node index in traverse.

##### proof

`any`

Proof chain for single leaf.

##### proofs

`any`

Proofs for all leaves

#### Returns

`any`[]

#### Desc

Get all proofs through single traverse

#### Example

```js
const layers = tree.getLayers()
const index = 0;
let proof = [];
let proofs = [];
const proof = tree.getProofsDFS(layers, index, proof, proofs)
```

***

### getRoot()

> **getRoot**(): `Buffer`

Defined in: [MerkleTree.ts:797](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L797)

getRoot

#### Returns

`Buffer`

#### Desc

Returns the Merkle root hash as a Buffer.

#### Example

```js
const root = tree.getRoot()
```

***

### isHexString()

> `protected` **isHexString**(`value`): `boolean`

Defined in: [Base.ts:406](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L406)

isHexString

#### Parameters

##### value

`string`

#### Returns

`boolean`

#### Desc

Returns true if value is a hex string.

#### Example

```js
console.log(MerkleTree.isHexString('0x1234'))
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`isHexString`](../../Base/classes/Base.md#ishexstring)

***

### isUnevenTree()

> **isUnevenTree**(`treeLayers?`): `boolean`

Defined in: [MerkleTree.ts:1906](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1906)

#### Parameters

##### treeLayers?

`any`[]

#### Returns

`boolean`

***

### isValidLeafIndex()

> **isValidLeafIndex**(`idx`): `boolean`

Defined in: [MerkleTree.ts:1915](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1915)

#### Parameters

##### idx

`number`

#### Returns

`boolean`

***

### linearSearch()

> **linearSearch**(`array`, `element`, `eqChecker`): `number`

Defined in: [Base.ts:171](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L171)

linearSearch

#### Parameters

##### array

`Buffer`\<`ArrayBufferLike`\>[]

Array of items.

##### element

`Buffer`

Item to find.

##### eqChecker

(`a`, `b`) => `boolean`

#### Returns

`number`

- Index number

#### Desc

Returns the first index of which given item is found in array using linear search.

#### Example

```js
const index = tree.linearSearch(array, element, (a, b) => a === b)
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`linearSearch`](../../Base/classes/Base.md#linearsearch)

***

### log2()

> `protected` **log2**(`n`): `number`

Defined in: [Base.ts:416](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L416)

log2

#### Parameters

##### n

`number`

#### Returns

`number`

#### Desc

Returns the log2 of number.

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`log2`](../../Base/classes/Base.md#log2)

***

### print()

> **print**(): `void`

Defined in: [Base.ts:38](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L38)

print

#### Returns

`void`

#### Desc

Prints out a visual representation of the merkle tree.

#### Example

```js
tree.print()
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`print`](../../Base/classes/Base.md#print)

***

### removeLeaf()

> **removeLeaf**(`index`): `Buffer`

Defined in: [MerkleTree.ts:462](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L462)

#### Parameters

##### index

`number`

#### Returns

`Buffer`

***

### resetTree()

> **resetTree**(): `void`

Defined in: [MerkleTree.ts:1849](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1849)

resetTree

#### Returns

`void`

#### Desc

Resets the tree by clearing the leaves and layers.

#### Example

```js
tree.resetTree()
```

***

### toString()

> **toString**(): `string`

Defined in: [MerkleTree.ts:1902](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1902)

toString

#### Returns

`string`

#### Desc

Returns a visual representation of the merkle tree as a string.

#### Example

```js
console.log(tree.toString())
```

***

### toTreeString()

> `protected` **toTreeString**(): `string`

Defined in: [MerkleTree.ts:1889](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1889)

toTreeString

#### Returns

`string`

#### Desc

Returns a visual representation of the merkle tree as a string.

#### Example

```js
console.log(tree.toTreeString())
```

***

### updateLeaf()

> **updateLeaf**(`index`, `value`, `shouldHash?`): `void`

Defined in: [MerkleTree.ts:477](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L477)

#### Parameters

##### index

`number`

##### value

`Buffer`

##### shouldHash?

`boolean` = `false`

#### Returns

`void`

***

### verify()

> **verify**(`proof`, `targetNode`, `root`): `boolean`

Defined in: [MerkleTree.ts:1461](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1461)

verify

#### Parameters

##### proof

`any`[]

Array of proof objects that should connect
target node to Merkle root.

##### targetNode

`string` \| `Buffer`\<`ArrayBufferLike`\>

Target node Buffer

##### root

`string` \| `Buffer`\<`ArrayBufferLike`\>

Merkle root Buffer

#### Returns

`boolean`

#### Desc

Returns true if the proof path (array of hashes) can connect the target node
to the Merkle root.

#### Example

```js
const root = tree.getRoot()
const proof = tree.getProof(leaves[2])
const verified = tree.verify(proof, leaves[2], root)
```

***

### verifyMultiProof()

> **verifyMultiProof**(`root`, `proofIndices`, `proofLeaves`, `leavesCount`, `proof`): `boolean`

Defined in: [MerkleTree.ts:1548](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1548)

verifyMultiProof

#### Parameters

##### root

`string` \| `Buffer`\<`ArrayBufferLike`\>

Merkle tree root

##### proofIndices

`number`[]

Leave indices for proof

##### proofLeaves

`string`[] \| `Buffer`\<`ArrayBufferLike`\>[]

Leaf values at indices for proof

##### leavesCount

`number`

Count of original leaves

##### proof

`string`[] \| `Buffer`\<`ArrayBufferLike`\>[]

Multiproofs given indices

#### Returns

`boolean`

#### Desc

Returns true if the multiproofs can connect the leaves to the Merkle root.

#### Example

```js
const leaves = tree.getLeaves()
const root = tree.getRoot()
const treeFlat = tree.getLayersFlat()
const leavesCount = leaves.length
const proofIndices = [2, 5, 6]
const proofLeaves = proofIndices.map(i => leaves[i])
const proof = tree.getMultiProof(treeFlat, indices)
const verified = tree.verifyMultiProof(root, proofIndices, proofLeaves, leavesCount, proof)
```

***

### verifyMultiProofWithFlags()

> **verifyMultiProofWithFlags**(`root`, `leaves`, `proofs`, `proofFlag`): `boolean`

Defined in: [MerkleTree.ts:1672](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1672)

#### Parameters

##### root

`string` \| `Buffer`\<`ArrayBufferLike`\>

##### leaves

`TLeaf`[]

##### proofs

`string`[] \| `Buffer`\<`ArrayBufferLike`\>[]

##### proofFlag

`boolean`[]

#### Returns

`boolean`

***

### zip()

> `protected` **zip**(`a`, `b`): `any`[][]

Defined in: [Base.ts:433](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L433)

zip

#### Parameters

##### a

`any`[]

first array

##### b

`any`[]

second array

#### Returns

`any`[][]

#### Desc

Returns true if value is a hex string.

#### Example

```js
const zipped = tree.zip(['a', 'b'],['A', 'B'])
console.log(zipped) // [ [ 'a', 'A' ], [ 'b', 'B' ] ]
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`zip`](../../Base/classes/Base.md#zip)

***

### bigNumberify()

> `static` **bigNumberify**(`value`): `BigInt`

Defined in: [Base.ts:270](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L270)

#### Parameters

##### value

`any`

#### Returns

`BigInt`

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`bigNumberify`](../../Base/classes/Base.md#bignumberify-1)

***

### binarySearch()

> `static` **binarySearch**(`array`, `element`, `compareFunction`): `number`

Defined in: [Base.ts:80](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L80)

binarySearch

#### Parameters

##### array

`Buffer`\<`ArrayBufferLike`\>[]

Array of items.

##### element

`Buffer`

Item to find.

##### compareFunction

(`a`, `b`) => `number`

#### Returns

`number`

- Index number

#### Desc

Returns the first index of which given item is found in array using binary search.

#### Example

```js
const index = MerkleTree.binarySearch(array, element, Buffer.compare)
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`binarySearch`](../../Base/classes/Base.md#binarysearch-1)

***

### bufferify()

> `static` **bufferify**(`value`): `Buffer`

Defined in: [Base.ts:186](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L186)

bufferify

#### Parameters

##### value

`any`

#### Returns

`Buffer`

#### Desc

Returns a buffer type for the given value.

#### Example

```js
const buf = MerkleTree.bufferify('0x1234')
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`bufferify`](../../Base/classes/Base.md#bufferify-1)

***

### bufferifyFn()

> `static` **bufferifyFn**(`f`): `any`

Defined in: [Base.ts:227](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L227)

bufferifyFn

#### Parameters

##### f

`any`

#### Returns

`any`

#### Desc

Returns a function that will bufferify the return value.

#### Example

```js
const fn = MerkleTree.bufferifyFn((value) => sha256(value))
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`bufferifyFn`](../../Base/classes/Base.md#bufferifyfn-1)

***

### bufferToHex()

> `static` **bufferToHex**(`value`, `withPrefix?`): `string`

Defined in: [Base.ts:359](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L359)

bufferToHex

#### Parameters

##### value

`Buffer`

##### withPrefix?

`boolean` = `true`

#### Returns

`string`

#### Desc

Returns a hex string with 0x prefix for given buffer.

#### Example

```js
const hexStr = MerkleTree.bufferToHex(Buffer.from('A'))
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`bufferToHex`](../../Base/classes/Base.md#buffertohex-1)

***

### getMultiProof()

> `static` **getMultiProof**(`tree`, `indices`): `Buffer`\<`ArrayBufferLike`\>[]

Defined in: [MerkleTree.ts:1836](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1836)

getMultiProof

#### Parameters

##### tree

`string`[] \| `Buffer`\<`ArrayBufferLike`\>[]

Tree as a flat array.

##### indices

`number`[]

Tree indices.

#### Returns

`Buffer`\<`ArrayBufferLike`\>[]

- Multiproofs

#### Desc

Returns the multiproof for given tree indices.

#### Example

```js
const flatTree = tree.getLayersFlat()
const indices = [2, 5, 6]
const proof = MerkleTree.getMultiProof(flatTree, indices)
```

***

### hexZeroPad()

> `static` **hexZeroPad**(`hexStr`, `length`): `string`

Defined in: [Base.ts:437](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L437)

#### Parameters

##### hexStr

`string`

##### length

`number`

#### Returns

`string`

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`hexZeroPad`](../../Base/classes/Base.md#hexzeropad)

***

### isHexString()

> `static` **isHexString**(`v`): `boolean`

Defined in: [Base.ts:317](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L317)

isHexString

#### Parameters

##### v

`string`

#### Returns

`boolean`

#### Desc

Returns true if value is a hex string.

#### Example

```js
console.log(MerkleTree.isHexString('0x1234'))
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`isHexString`](../../Base/classes/Base.md#ishexstring-1)

***

### linearSearch()

> `static` **linearSearch**(`array`, `element`, `eqChecker`): `number`

Defined in: [Base.ts:148](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L148)

linearSearch

#### Parameters

##### array

`Buffer`\<`ArrayBufferLike`\>[]

Array of items.

##### element

`Buffer`

Item to find.

##### eqChecker

(`a`, `b`) => `boolean`

#### Returns

`number`

- Index number

#### Desc

Returns the first index of which given item is found in array using linear search.

#### Example

```js
const index = MerkleTree.linearSearch(array, element, (a, b) => a === b)
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`linearSearch`](../../Base/classes/Base.md#linearsearch-1)

***

### marshalLeaves()

> `static` **marshalLeaves**(`leaves`): `string`

Defined in: [MerkleTree.ts:667](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L667)

marshalLeaves

#### Parameters

##### leaves

`any`[]

#### Returns

`string`

- List of leaves as JSON string

#### Desc

Returns array of leaves of Merkle Tree as a JSON string.

#### Example

```js
const jsonStr = MerkleTree.marshalLeaves(leaves)
```

***

### marshalProof()

> `static` **marshalProof**(`proof`): `string`

Defined in: [MerkleTree.ts:1055](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1055)

marshalProof

#### Parameters

##### proof

`any`[]

Merkle tree proof array

#### Returns

`string`

- Proof array as JSON string.

#### Desc

Returns proof array as JSON string.

#### Example

```js
const jsonStr = MerkleTree.marshalProof(proof)
```

***

### marshalTree()

> `static` **marshalTree**(`tree`): `string`

Defined in: [MerkleTree.ts:1116](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1116)

#### Parameters

##### tree

`MerkleTree`

#### Returns

`string`

***

### print()

> `static` **print**(`tree`): `void`

Defined in: [Base.ts:331](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L331)

print

#### Parameters

##### tree

`any`

Merkle tree instance.

#### Returns

`void`

#### Desc

Prints out a visual representation of the given merkle tree.

#### Example

```js
MerkleTree.print(tree)
```

#### Inherited from

[`Base`](../../Base/classes/Base.md).[`print`](../../Base/classes/Base.md#print-1)

***

### unmarshalLeaves()

> `static` **unmarshalLeaves**(`jsonStr`): `Buffer`\<`ArrayBufferLike`\>[]

Defined in: [MerkleTree.ts:681](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L681)

unmarshalLeaves

#### Parameters

##### jsonStr

`string` \| `object`

#### Returns

`Buffer`\<`ArrayBufferLike`\>[]

- Unmarshalled list of leaves

#### Desc

Returns array of leaves of Merkle Tree as a Buffers.

#### Example

```js
const leaves = MerkleTree.unmarshalLeaves(jsonStr)
```

***

### unmarshalProof()

> `static` **unmarshalProof**(`jsonStr`): `any`[]

Defined in: [MerkleTree.ts:1084](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1084)

unmarshalProof

#### Parameters

##### jsonStr

`string` \| `object`

#### Returns

`any`[]

- Marshalled proof

#### Desc

Returns the proof for a target leaf as a list of Buffers.

#### Example

```js
const proof = MerkleTree.unmarshalProof(jsonStr)
```

***

### unmarshalTree()

> `static` **unmarshalTree**(`jsonStr`, `hashFn?`, `options?`): `MerkleTree`

Defined in: [MerkleTree.ts:1130](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1130)

#### Parameters

##### jsonStr

`string` \| `object`

##### hashFn?

`any` = `SHA256`

##### options?

[`Options`](../interfaces/Options.md) = `{}`

#### Returns

`MerkleTree`

***

### verify()

> `static` **verify**(`proof`, `targetNode`, `root`, `hashFn?`, `options?`): `boolean`

Defined in: [MerkleTree.ts:1817](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleTree.ts#L1817)

verify

#### Parameters

##### proof

`any`[]

Array of proof objects that should connect
target node to Merkle root.

##### targetNode

`string` \| `Buffer`\<`ArrayBufferLike`\>

Target node Buffer

##### root

`string` \| `Buffer`\<`ArrayBufferLike`\>

Merkle root Buffer

##### hashFn?

`any` = `SHA256`

##### options?

[`Options`](../interfaces/Options.md) = `{}`

Additional options

#### Returns

`boolean`

#### Desc

Returns true if the proof path (array of hashes) can connect the target node
to the Merkle root.

#### Example

```js
const verified = MerkleTree.verify(proof, leaf, root, sha256, options)
```
