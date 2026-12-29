[**merkletreejs**](../../README.md)

***

[merkletreejs](../../modules.md) / [sha256](../README.md) / sha256OfWords

# Function: sha256OfWords()

> **sha256OfWords**(`words`, `sigBytes`): `Buffer`

Defined in: [sha256.ts:170](https://github.com/backseats/merkletreejs/blob/c3ee9d30bb4b6718673ba0e5a937a92406124643/src/sha256.ts#L170)

sha256OfWords

## Parameters

### words

`number`[]

### sigBytes

`number`

## Returns

`Buffer`

## Desc

Returns the hash that crypto-js SHA256 gives for a WordArray with
these words and this number of bytes. For a whole number of bytes it is the
SHA-256 of the bytes. crypto-js also takes a number of bytes that is not
whole, or not a number, and this function gives the same hash for those.
