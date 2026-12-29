import { Buffer } from 'buffer'

// SHA-256 (FIPS 180-4). It is the default hash function of the trees, and it
// needs no dependency, in Node.js or in a browser.

const isPrime = (n: number): boolean => {
  for (let factor = 2; factor * factor <= n; factor++) {
    if (n % factor === 0) {
      return false
    }
  }
  return true
}

const fractionalBits = (n: number): number => ((n - Math.floor(n)) * 0x100000000) | 0

// The initial hash value is made from the square roots of the first 8
// primes, and the round constants from the cube roots of the first 64.
const INITIAL: number[] = []
const ROUND: number[] = []
for (let n = 2; ROUND.length < 64; n++) {
  if (isPrime(n)) {
    if (INITIAL.length < 8) {
      INITIAL.push(fractionalBits(Math.pow(n, 1 / 2)))
    }
    ROUND.push(fractionalBits(Math.pow(n, 1 / 3)))
  }
}

// Work space for one block. sha256 does not call itself, so one is enough.
const w = new Int32Array(64)

const rotateRight = (value: number, bits: number): number => (value >>> bits) | (value << (32 - bits))

/**
 * sha256
 * @desc Returns the SHA-256 hash of the given bytes.
 * @param {Buffer|Uint8Array} data
 * @return {Buffer}
 */
export function sha256 (data: Uint8Array): Buffer {
  const length = data.length

  // The message, then the byte 0x80, then zeros, then the bit length in the
  // last 8 bytes, to a whole number of 64-byte blocks.
  const paddedLength = (((length + 8) >> 6) + 1) << 6
  const padded = new Uint8Array(paddedLength)
  padded.set(data)
  padded[length] = 0x80
  const view = new DataView(padded.buffer)
  view.setUint32(paddedLength - 8, Math.floor(length / 0x20000000))
  view.setUint32(paddedLength - 4, (length << 3) >>> 0)

  const state = INITIAL.slice()
  for (let offset = 0; offset < paddedLength; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getInt32(offset + i * 4)
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotateRight(w[i - 15], 7) ^ rotateRight(w[i - 15], 18) ^ (w[i - 15] >>> 3)
      const s1 = rotateRight(w[i - 2], 17) ^ rotateRight(w[i - 2], 19) ^ (w[i - 2] >>> 10)
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0
    }

    let [a, b, c, d, e, f, g, h] = state
    for (let i = 0; i < 64; i++) {
      const s1 = rotateRight(e, 6) ^ rotateRight(e, 11) ^ rotateRight(e, 25)
      const choice = (e & f) ^ (~e & g)
      const t1 = (h + s1 + choice + ROUND[i] + w[i]) | 0
      const s0 = rotateRight(a, 2) ^ rotateRight(a, 13) ^ rotateRight(a, 22)
      const majority = (a & b) ^ (a & c) ^ (b & c)
      const t2 = (s0 + majority) | 0

      h = g
      g = f
      f = e
      e = (d + t1) | 0
      d = c
      c = b
      b = a
      a = (t1 + t2) | 0
    }

    state[0] = (state[0] + a) | 0
    state[1] = (state[1] + b) | 0
    state[2] = (state[2] + c) | 0
    state[3] = (state[3] + d) | 0
    state[4] = (state[4] + e) | 0
    state[5] = (state[5] + f) | 0
    state[6] = (state[6] + g) | 0
    state[7] = (state[7] + h) | 0
  }

  const out = Buffer.alloc(32)
  for (let i = 0; i < 8; i++) {
    out.writeInt32BE(state[i], i * 4)
  }
  return out
}

export default sha256
