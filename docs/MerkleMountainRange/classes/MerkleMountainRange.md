[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [MerkleMountainRange](../README.md) / MerkleMountainRange

# Class: MerkleMountainRange

## Desc

The index of this MMR implementation starts from 1 not 0.

## Extends

- [`Base`](../../Base/classes/Base.md)

## Constructors

### Constructor

> **new MerkleMountainRange**(`hashFn?`, `leaves?`, `hashLeafFn?`, `peakBaggingFn?`, `hashBranchFn?`): `MerkleMountainRange`

#### Parameters

##### hashFn?

`any` = `SHA256`

##### leaves?

`any`[] = `[]`

##### hashLeafFn?

`any`

##### peakBaggingFn?

`any`

##### hashBranchFn?

`any`

#### Returns

`MerkleMountainRange`

#### Overrides

[`Base`](../../Base/classes/Base.md).[`constructor`](../../Base/classes/Base.md#constructor)

## Properties

### data

> **data**: `any` = `{}`

***

### hashBranchFn

> **hashBranchFn**: `any`

***

### hashes

> **hashes**: `any` = `{}`

***

### hashLeafFn

> **hashLeafFn**: `any`

***

### peakBaggingFn

> **peakBaggingFn**: `any`

***

### root

> **root**: `Buffer`

***

### size

> **size**: `number` = `0`

***

### width

> **width**: `number` = `0`

## Methods

### append()

> **append**(`data`): `void`

#### Parameters

##### data

`string` \| `Buffer`\<`ArrayBufferLike`\>

#### Returns

`void`

#### Desc

This only stores the hashed value of the leaf.
If you need to retrieve the detail data later, use a map to store them.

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

### getChildren()

> **getChildren**(`index`): `number`[]

#### Parameters

##### index

`number`

#### Returns

`number`[]

#### Desc

It returns the children when it is a parent node.

***

### getHexRoot()

> **getHexRoot**(): `any`

#### Returns

`any`

***

### getLeafIndex()

> **getLeafIndex**(`width`): `number`

#### Parameters

##### width

`number`

#### Returns

`number`

***

### getMerkleProof()

> **getMerkleProof**(`index`): `object`

#### Parameters

##### index

`number`

#### Returns

`object`

##### peakBagging

> **peakBagging**: `any`[]

##### root

> **root**: `Buffer`

##### siblings

> **siblings**: `any`[]

##### width

> **width**: `number`

#### Desc

It returns a merkle proof for a leaf. Note that the index starts from 1.

***

### getNode()

> **getNode**(`index`): `any`

#### Parameters

##### index

`number`

#### Returns

`any`

#### Dev

It returns the hash value of a node for the given position. Note that the index starts from 1.

***

### getPeakIndexes()

> **getPeakIndexes**(`width`): `number`[]

#### Parameters

##### width

`number`

#### Returns

`number`[]

#### Desc

It returns all peaks of the smallest merkle mountain range tree which includes
      the given index(size).

***

### getPeaks()

> **getPeaks**(): `any`[]

#### Returns

`any`[]

***

### getRoot()

> **getRoot**(): `any`

#### Returns

`any`

#### Desc

It returns the root value of the tree.

***

### getSize()

> **getSize**(`width`): `number`

#### Parameters

##### width

`number`

#### Returns

`number`

#### Desc

It returns the size of the tree.

***

### hashBranch()

> **hashBranch**(`index`, `left`, `right`): `any`

#### Parameters

##### index

`number`

##### left

`any`

##### right

`any`

#### Returns

`any`

#### Desc

It returns the hash a parent node with hash(M | Left child | Right child)
      M is the index of the node.

***

### hashLeaf()

> **hashLeaf**(`index`, `dataHash`): `any`

#### Parameters

##### index

`number`

##### dataHash

`string` \| `Buffer`\<`ArrayBufferLike`\>

#### Returns

`any`

#### Desc

It returns the hash of a leaf node with hash(M | DATA )
      M is the index of the node.

***

### heightAt()

> **heightAt**(`index`): `number`

#### Parameters

##### index

`number`

#### Returns

`number`

#### Desc

It returns the height of the index.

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

### isLeaf()

> **isLeaf**(`index`): `boolean`

#### Parameters

##### index

`number`

#### Returns

`boolean`

#### Desc

It returns whether the index is the leaf node or not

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

### mountainHeight()

> **mountainHeight**(`size`): `number`

#### Parameters

##### size

`number`

#### Returns

`number`

#### Desc

It returns the height of the highest peak.

***

### numOfPeaks()

> **numOfPeaks**(`width`): `number`

#### Parameters

##### width

`number`

#### Returns

`number`

***

### peakBagging()

> **peakBagging**(`width`, `peaks`): `any`

#### Parameters

##### width

`number`

##### peaks

`any`[]

#### Returns

`any`

***

### peakMapToPeaks()

> **peakMapToPeaks**(`width`, `peakMap`): `any`[]

#### Parameters

##### width

`number`

##### peakMap

`any`

#### Returns

`any`[]

***

### peaksToPeakMap()

> **peaksToPeakMap**(`width`, `peaks`): `object`

#### Parameters

##### width

`number`

##### peaks

`any`[]

#### Returns

`object`

***

### peakUpdate()

> **peakUpdate**(`width`, `prevPeakMap`, `itemHash`): `object`

#### Parameters

##### width

`number`

##### prevPeakMap

`any`

##### itemHash

`any`

#### Returns

`object`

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

### rollUp()

> **rollUp**(`root`, `width`, `peaks`, `itemHashes`): `any`

#### Parameters

##### root

`any`

##### width

`number`

##### peaks

`any`[]

##### itemHashes

`any`[]

#### Returns

`any`

***

### verify()

> **verify**(`root`, `width`, `index`, `value`, `peaks`, `siblings`): `boolean`

#### Parameters

##### root

`any`

##### width

`number`

##### index

`number`

##### value

`string` \| `Buffer`\<`ArrayBufferLike`\>

##### peaks

`any`[]

##### siblings

`any`[]

#### Returns

`boolean`

#### Desc

It returns true when the given params verifies that the given value exists in the tree or reverts the transaction.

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
