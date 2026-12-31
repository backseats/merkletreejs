[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [MerkleTree](../README.md) / MerkleTree

# Class: MerkleTree

**`Namespace`**

Class reprensenting a Merkle Tree
 MerkleTree

## Extends

- [`Base`](../../Base/classes/Base.md)

## Constructors

### Constructor

> **new MerkleTree**(`leaves`, `hashFn?`, `options?`): `MerkleTree`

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

#### Parameters

##### treeLayers?

`any`[]

#### Returns

`boolean`

***

### isValidLeafIndex()

> **isValidLeafIndex**(`idx`): `boolean`

#### Parameters

##### idx

`number`

#### Returns

`boolean`

***

### linearSearch()

> **linearSearch**(`array`, `element`, `eqChecker`): `number`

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

#### Parameters

##### index

`number`

#### Returns

`Buffer`

***

### resetTree()

> **resetTree**(): `void`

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

#### Parameters

##### tree

`MerkleTree`

#### Returns

`string`

***

### print()

> `static` **print**(`tree`): `void`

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
