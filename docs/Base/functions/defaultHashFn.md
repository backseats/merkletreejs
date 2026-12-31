[**@chonksxyz/merkletreejs**](../../README.md)

***

[@chonksxyz/merkletreejs](../../modules.md) / [Base](../README.md) / defaultHashFn

# Function: defaultHashFn()

> **defaultHashFn**(`value`): `Buffer`

defaultHashFn

## Parameters

### value

`any`

## Returns

`Buffer`

## Desc

The hash function of a tree that is given none: SHA-256 of the bytes
of a Buffer. For a value that is not a Buffer it gives the hash that the
default of version 0.6.0 gave, which was crypto-js SHA256 of the value's
text read as hex.
