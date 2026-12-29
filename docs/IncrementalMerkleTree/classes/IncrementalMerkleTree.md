[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [IncrementalMerkleTree](../README.md) / IncrementalMerkleTree

# Class: IncrementalMerkleTree

Defined in: [IncrementalMerkleTree.ts:15](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L15)

## Extends

- [`Base`](../../Base/classes/Base.md)

## Constructors

### Constructor

> **new IncrementalMerkleTree**(`hashFn`, `options`): `IncrementalMerkleTree`

Defined in: [IncrementalMerkleTree.ts:24](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L24)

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

### computeRoot()

> **computeRoot**(): `any`

Defined in: [IncrementalMerkleTree.ts:236](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L236)

#### Returns

`any`

***

### copyList()

> **copyList**(`list`): `bigint`[]

Defined in: [IncrementalMerkleTree.ts:158](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L158)

#### Parameters

##### list

`any`[]

#### Returns

`bigint`[]

***

### delete()

> **delete**(`index`): `void`

Defined in: [IncrementalMerkleTree.ts:99](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L99)

#### Parameters

##### index

`number`

#### Returns

`void`

***

### getArity()

> **getArity**(): `number`

Defined in: [IncrementalMerkleTree.ts:137](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L137)

#### Returns

`number`

***

### getDepth()

> **getDepth**(): `number`

Defined in: [IncrementalMerkleTree.ts:133](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L133)

#### Returns

`number`

***

### getHexLayers()

> **getHexLayers**(): `string`[]

Defined in: [IncrementalMerkleTree.ts:192](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L192)

#### Returns

`string`[]

***

### getHexRoot()

> **getHexRoot**(): `string`

Defined in: [IncrementalMerkleTree.ts:62](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L62)

#### Returns

`string`

***

### getLayers()

> **getLayers**(): `any`[]

Defined in: [IncrementalMerkleTree.ts:162](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L162)

#### Returns

`any`[]

***

### getLayersAsObject()

> **getLayersAsObject**(): `any`

Defined in: [IncrementalMerkleTree.ts:204](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L204)

#### Returns

`any`

***

### getLeaves()

> **getLeaves**(): `bigint`[]

Defined in: [IncrementalMerkleTree.ts:149](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L149)

#### Returns

`bigint`[]

***

### getMaxLeaves()

> **getMaxLeaves**(): `number`

Defined in: [IncrementalMerkleTree.ts:141](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L141)

#### Returns

`number`

***

### getProof()

> **getProof**(`index`): `any`

Defined in: [IncrementalMerkleTree.ts:261](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L261)

#### Parameters

##### index

`number`

#### Returns

`any`

***

### getRoot()

> **getRoot**(): `any`

Defined in: [IncrementalMerkleTree.ts:58](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L58)

#### Returns

`any`

***

### indexOf()

> **indexOf**(`leaf`): `number`

Defined in: [IncrementalMerkleTree.ts:145](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L145)

#### Parameters

##### leaf

`any`

#### Returns

`number`

***

### insert()

> **insert**(`leaf`): `void`

Defined in: [IncrementalMerkleTree.ts:66](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L66)

#### Parameters

##### leaf

`any`

#### Returns

`void`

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

### toString()

> **toString**(): `string`

Defined in: [IncrementalMerkleTree.ts:308](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L308)

Returns a string representation of an object.

#### Returns

`string`

***

### toTreeString()

> `protected` **toTreeString**(): `string`

Defined in: [IncrementalMerkleTree.ts:312](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L312)

#### Returns

`string`

***

### update()

> **update**(`index`, `newLeaf`): `void`

Defined in: [IncrementalMerkleTree.ts:103](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L103)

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

Defined in: [IncrementalMerkleTree.ts:294](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/IncrementalMerkleTree.ts#L294)

#### Parameters

##### proof

`any`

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
