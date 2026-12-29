import { Buffer } from 'buffer'

// The WordArray type of crypto-js, with the parts that hash functions use.
// A crypto-js hash function takes its input as an object with `words` and
// `sigBytes`, and returns one. This file lets the trees call such a function
// without a dependency on crypto-js, which is no longer maintained.
//
// Ported from crypto-js 4.2.0 (core.js), MIT License,
// Copyright (c) 2009-2013 Jeff Mott, Copyright (c) 2013-2016 Evan Vosberg.

// What a hash function reads from its input and gives as its result.
export interface WordArrayLike {
  words: number[]
  sigBytes: number
}

export interface Encoder {
  stringify (wordArray: WordArrayLike): string
  parse (text: string): WordArrayLike
}

// A value that writes itself as text with an encoder, as a WordArray does.
export interface Encodable {
  toString (encoder?: Encoder): string
}

// The bytes of an object with `words` and `sigBytes`, in the order that the
// Hex encoder of crypto-js writes them.
export function wordArrayBytes (wordArray: WordArrayLike): Buffer {
  const words = wordArray.words
  const sigBytes = wordArray.sigBytes
  const bytes: number[] = []
  for (let i = 0; i < sigBytes; i++) {
    bytes.push((words[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff)
  }

  return Buffer.from(bytes)
}

export const Hex: Encoder = {
  stringify (wordArray: WordArrayLike): string {
    return wordArrayBytes(wordArray).toString('hex')
  },

  parse (hexStr: string): WordArray {
    const hexStrLength = hexStr.length
    const words: number[] = []
    for (let i = 0; i < hexStrLength; i += 2) {
      words[i >>> 3] |= parseInt(hexStr.substr(i, 2), 16) << (24 - (i % 8) * 4)
    }

    return new WordArray(words, hexStrLength / 2)
  }
}

export class WordArray implements WordArrayLike, Encodable {
  words: number[]
  sigBytes: number

  constructor (words: number[] = [], sigBytes?: number) {
    this.words = words
    this.sigBytes = sigBytes !== undefined ? sigBytes : words.length * 4
  }

  // The words of a Buffer, 4 bytes for each word, the first byte highest.
  static fromBuffer (value: Buffer): WordArray {
    const length = value.length
    const words: number[] = []
    let i = 0
    for (; i + 4 <= length; i += 4) {
      words.push(value.readInt32BE(i))
    }

    if (i < length) {
      let word = 0
      for (let shift = 24; i < length; i++, shift -= 8) {
        word |= value[i] << shift
      }
      words.push(word)
    }

    return new WordArray(words, length)
  }

  toString (encoder?: Encoder): string {
    return (encoder || Hex).stringify(this)
  }

  concat (wordArray: WordArrayLike): WordArray {
    const thisWords = this.words
    const thatWords = wordArray.words
    const thisSigBytes = this.sigBytes
    const thatSigBytes = wordArray.sigBytes

    this.clamp()
    for (let i = 0; i < thatSigBytes; i++) {
      const thatByte = (thatWords[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff
      thisWords[(thisSigBytes + i) >>> 2] |= thatByte << (24 - ((thisSigBytes + i) % 4) * 8)
    }
    this.sigBytes += thatSigBytes

    return this
  }

  clamp (): void {
    const words = this.words
    const sigBytes = this.sigBytes
    words[sigBytes >>> 2] &= 0xffffffff << (32 - (sigBytes % 4) * 8)
    words.length = Math.ceil(sigBytes / 4)
  }

  clone (): WordArray {
    return new WordArray(this.words.slice(0), this.sigBytes)
  }
}

// True for the result of a crypto-js hash function, from any copy of crypto-js.
export function isWordArrayLike (value: unknown): value is WordArrayLike {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const candidate = value as Partial<WordArrayLike>
  return Array.isArray(candidate.words) && typeof candidate.sigBytes === 'number'
}

// The bytes that `Buffer.from(value.toString(Hex), 'hex')` gives. `value` is a
// WordArray, or an object with its own toString. A WordArray gives its bytes
// to the encoder, so they are taken there, without the text in between.
export function wordArrayToBuffer (value: Encodable): Buffer {
  let bytes: Buffer | null = null
  let hex: string | null = null
  const encoder: Encoder = {
    stringify (wordArray: WordArrayLike): string {
      bytes = wordArrayBytes(wordArray)
      hex = bytes.toString('hex')
      return hex
    },
    parse: Hex.parse
  }

  const text = value.toString(encoder)
  return bytes !== null && text === hex ? bytes : Buffer.from(text, 'hex')
}
