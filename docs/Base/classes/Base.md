[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [Base](../README.md) / Base

# Class: Base

Defined in: [Base.ts:29](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L29)

## Extended by

- [`IncrementalMerkleTree`](../../IncrementalMerkleTree/classes/IncrementalMerkleTree.md)
- [`MerkleMountainRange`](../../MerkleMountainRange/classes/MerkleMountainRange.md)
- [`MerkleRadixTree`](../../MerkleRadixTree/classes/MerkleRadixTree.md)
- [`MerkleSumTree`](../../MerkleSumTree/classes/MerkleSumTree.md)
- [`MerkleTree`](../../MerkleTree/classes/MerkleTree.md)

## Constructors

### Constructor

> **new Base**(): `Base`

#### Returns

`Base`

## Methods

### bigNumberify()

> **bigNumberify**(`value`): `BigInt`

Defined in: [Base.ts:266](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L266)

#### Parameters

##### value

`any`

#### Returns

`BigInt`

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

***

### bigNumberify()

> `static` **bigNumberify**(`value`): `BigInt`

Defined in: [Base.ts:270](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/Base.ts#L270)

#### Parameters

##### value

`any`

#### Returns

`BigInt`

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
