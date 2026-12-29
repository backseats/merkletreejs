[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [WordArray](../README.md) / WordArray

# Class: WordArray

Defined in: [WordArray.ts:14](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/WordArray.ts#L14)

## Constructors

### Constructor

> **new WordArray**(`words?`, `sigBytes?`): `WordArray`

Defined in: [WordArray.ts:18](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/WordArray.ts#L18)

#### Parameters

##### words?

`number`[] = `[]`

##### sigBytes?

`number`

#### Returns

`WordArray`

## Properties

### sigBytes

> **sigBytes**: `number`

Defined in: [WordArray.ts:16](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/WordArray.ts#L16)

***

### words

> **words**: `number`[]

Defined in: [WordArray.ts:15](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/WordArray.ts#L15)

## Methods

### clamp()

> **clamp**(): `void`

Defined in: [WordArray.ts:63](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/WordArray.ts#L63)

#### Returns

`void`

***

### clone()

> **clone**(): `WordArray`

Defined in: [WordArray.ts:70](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/WordArray.ts#L70)

#### Returns

`WordArray`

***

### concat()

> **concat**(`wordArray`): `WordArray`

Defined in: [WordArray.ts:47](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/WordArray.ts#L47)

#### Parameters

##### wordArray

`WordArray`

#### Returns

`WordArray`

***

### toString()

> **toString**(`encoder?`): `string`

Defined in: [WordArray.ts:43](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/WordArray.ts#L43)

#### Parameters

##### encoder?

###### stringify

(`wordArray`) => `string`

#### Returns

`string`

***

### fromBuffer()

> `static` **fromBuffer**(`value`): `WordArray`

Defined in: [WordArray.ts:24](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/WordArray.ts#L24)

#### Parameters

##### value

`Buffer`

#### Returns

`WordArray`
