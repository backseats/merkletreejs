[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [MerkleSumTree](../README.md) / MerkleSumTree

# Class: MerkleSumTree

Defined in: [MerkleSumTree.ts:63](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L63)

## Extends

- [`Base`](../../Base/classes/Base.md)

## Constructors

### Constructor

> **new MerkleSumTree**(`leaves`, `hashFn`): `MerkleSumTree`

Defined in: [MerkleSumTree.ts:69](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L69)

#### Parameters

##### leaves

[`Leaf`](Leaf.md)[]

##### hashFn

`THashFn`

#### Returns

`MerkleSumTree`

#### Overrides

[`Base`](../../Base/classes/Base.md).[`constructor`](../../Base/classes/Base.md#constructor)

## Properties

### buckets

> **buckets**: [`Bucket`](Bucket.md)[]

Defined in: [MerkleSumTree.ts:66](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L66)

***

### hashFn

> **hashFn**: `THashFn`

Defined in: [MerkleSumTree.ts:64](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L64)

***

### leaves

> **leaves**: [`Leaf`](Leaf.md)[]

Defined in: [MerkleSumTree.ts:65](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L65)

***

### root

> **root**: [`Bucket`](Bucket.md)

Defined in: [MerkleSumTree.ts:67](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L67)

## Methods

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

### getProof()

> **getProof**(`index`): `any`[]

Defined in: [MerkleSumTree.ts:131](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L131)

#### Parameters

##### index

`number` \| `BigInt`

#### Returns

`any`[]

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

### sizeToBuffer()

> **sizeToBuffer**(`size`): `Buffer`

Defined in: [MerkleSumTree.ts:113](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L113)

#### Parameters

##### size

`BigInt`

#### Returns

`Buffer`

***

### sum()

> **sum**(`arr`): `bigint`

Defined in: [MerkleSumTree.ts:143](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L143)

#### Parameters

##### arr

`BigInt`[]

#### Returns

`bigint`

***

### verifyProof()

> **verifyProof**(`root`, `leaf`, `proof`): `boolean`

Defined in: [MerkleSumTree.ts:152](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L152)

#### Parameters

##### root

[`Bucket`](Bucket.md)

##### leaf

[`Leaf`](Leaf.md)

##### proof

[`ProofStep`](ProofStep.md)[]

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

### checkConsecutive()

> `static` **checkConsecutive**(`leaves`): `void`

Defined in: [MerkleSumTree.ts:120](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/MerkleSumTree.ts#L120)

#### Parameters

##### leaves

[`Leaf`](Leaf.md)[]

#### Returns

`void`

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
