[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [WordArray](../README.md) / WordArray

# Class: WordArray

## Constructors

### Constructor

> **new WordArray**(`words?`, `sigBytes?`): `WordArray`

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

***

### words

> **words**: `number`[]

## Methods

### clamp()

> **clamp**(): `void`

#### Returns

`void`

***

### clone()

> **clone**(): `WordArray`

#### Returns

`WordArray`

***

### concat()

> **concat**(`wordArray`): `WordArray`

#### Parameters

##### wordArray

`WordArray`

#### Returns

`WordArray`

***

### toString()

> **toString**(`encoder?`): `string`

#### Parameters

##### encoder?

###### stringify

(`wordArray`) => `string`

#### Returns

`string`

***

### fromBuffer()

> `static` **fromBuffer**(`value`): `WordArray`

#### Parameters

##### value

`Buffer`

#### Returns

`WordArray`
