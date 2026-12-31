[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [IncrementalMerkleTree](../README.md) / IncrementalMerkleTree

# Class: IncrementalMerkleTree

## Extends

- [`Base`](../../Base/classes/Base.md)

## Constructors

### Constructor

> **new IncrementalMerkleTree**(`hashFn`, `options`): `IncrementalMerkleTree`

#### Parameters

##### hashFn

`any`

##### options

[`Options`](../interfaces/Options.md)

#### Returns

`IncrementalMerkleTree`

#### Overrides

[`Base`](../../Base/classes/Base.md).[`constructor`](../../Base/classes/Base.md#constructor)

## Methods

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

### computeRoot()

> **computeRoot**(): `any`

#### Returns

`any`

***

### copyList()

> **copyList**(`list`): `bigint`[]

#### Parameters

##### list

`any`[]

#### Returns

`bigint`[]

***

### delete()

> **delete**(`index`): `void`

#### Parameters

##### index

`number`

#### Returns

`void`

***

### getArity()

> **getArity**(): `number`

#### Returns

`number`

***

### getDepth()

> **getDepth**(): `number`

#### Returns

`number`

***

### getHexLayers()

> **getHexLayers**(): `string`[]

#### Returns

`string`[]

***

### getHexRoot()

> **getHexRoot**(): `string`

#### Returns

`string`

***

### getLayers()

> **getLayers**(): `any`[]

#### Returns

`any`[]

***

### getLayersAsObject()

> **getLayersAsObject**(): `any`

#### Returns

`any`

***

### getLeaves()

> **getLeaves**(): `bigint`[]

#### Returns

`bigint`[]

***

### getMaxLeaves()

> **getMaxLeaves**(): `number`

#### Returns

`number`

***

### getProof()

> **getProof**(`index`): `any`

#### Parameters

##### index

`number`

#### Returns

`any`

***

### getRoot()

> **getRoot**(): `any`

#### Returns

`any`

***

### indexOf()

> **indexOf**(`leaf`): `number`

#### Parameters

##### leaf

`any`

#### Returns

`number`

***

### insert()

> **insert**(`leaf`): `void`

#### Parameters

##### leaf

`any`

#### Returns

`void`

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

### toString()

> **toString**(): `string`

Returns a string representation of an object.

#### Returns

`string`

***

### toTreeString()

> `protected` **toTreeString**(): `string`

#### Returns

`string`

***

### update()

> **update**(`index`, `newLeaf`): `void`

#### Parameters

##### index

`number`

##### newLeaf

`any`

#### Returns

`void`

***

### verify()

> **verify**(`proof`): `boolean`

#### Parameters

##### proof

`any`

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
