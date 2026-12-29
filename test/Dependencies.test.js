const test = require('tape')
const crypto = require('crypto')
const fs = require('fs')
const path = require('path')
const CryptoJS = require('crypto-js')
const { MerkleTree, MerkleMountainRange } = require('../dist/index')
const { sha256 } = require('../dist/sha256')
const { WordArray, Hex, wordArrayToBuffer } = require('../dist/WordArray')
const { sha256: nobleSha256 } = require('@noble/hashes/sha256')

const nodeSha256 = data => crypto.createHash('sha256').update(data).digest()

test('the package has no runtime dependencies', t => {
  t.plan(2)

  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'))
  t.deepEqual(manifest.dependencies || {}, {})

  // `buffer` is part of Node.js, and bundlers supply it for browsers.
  const imports = new Set()
  const sourceDir = path.join(__dirname, '..', 'src')
  for (const file of fs.readdirSync(sourceDir)) {
    const source = fs.readFileSync(path.join(sourceDir, file), 'utf8')
    for (const match of source.matchAll(/^import .* from '([^']+)'/gm)) {
      if (!match[1].startsWith('.')) imports.add(match[1])
    }
  }
  t.deepEqual([...imports], ['buffer'])
})

test('sha256 gives the same hash as Node.js', t => {
  t.plan(3)

  t.equal(sha256(Buffer.from('abc')).toString('hex'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')

  let same = true
  for (let length = 0; length <= 260; length++) {
    const data = crypto.randomBytes(length)
    same = same && sha256(data).equals(nodeSha256(data)) && sha256(data).equals(Buffer.from(nobleSha256(data)))
  }
  t.ok(same, 'every length from 0 to 260 bytes, also against @noble/hashes')

  const large = crypto.randomBytes(1000003)
  t.ok(sha256(large).equals(nodeSha256(large)), 'a message of 1,000,003 bytes')
})

test('the default hash function gives the same trees as crypto-js SHA256', t => {
  t.plan(4)

  const leaves = []
  for (let i = 0; i < 37; i++) leaves.push(nodeSha256(Buffer.from(String(i))))

  for (const options of [{}, { sortPairs: true }, { isBitcoinTree: true }]) {
    t.equal(new MerkleTree(leaves, undefined, options).getHexRoot(), new MerkleTree(leaves, CryptoJS.SHA256, options).getHexRoot(), JSON.stringify(options))
  }

  const ours = new MerkleMountainRange()
  const theirs = new MerkleMountainRange(CryptoJS.SHA256)
  for (let i = 0; i < 9; i++) {
    ours.append(Buffer.from(String(i)))
    theirs.append(Buffer.from(String(i)))
  }
  t.equal(ours.getHexRoot(), theirs.getHexRoot(), 'MerkleMountainRange')
})

test('crypto-js hash functions and values still work', t => {
  t.plan(5)

  const leaves = ['a', 'b', 'c'].map(value => CryptoJS.SHA256(value))
  const tree = new MerkleTree(leaves, CryptoJS.SHA256)
  t.equal(tree.getHexRoot(), '0x7075152d03a5cd92104887b476862778ec0c87be5c2fa1c0a90f87c49fad6eff')
  t.ok(tree.verify(tree.getProof(leaves[1]), leaves[1], tree.getRoot()))

  const keccak = new MerkleTree(leaves, data => CryptoJS.SHA3(data, { outputLength: 256 }))
  t.ok(keccak.verify(keccak.getProof(leaves[2]), leaves[2], keccak.getRoot()), 'SHA3 from crypto-js')

  const bytes = crypto.randomBytes(45)
  const ours = WordArray.fromBuffer(bytes)
  const theirs = CryptoJS.enc.Hex.parse(bytes.toString('hex'))
  t.deepEqual([ours.words, ours.sigBytes, ours.toString(), Hex.parse(bytes.toString('hex')).words], [theirs.words, theirs.sigBytes, theirs.toString(), theirs.words], 'WordArray has the words of crypto-js')
  t.ok(wordArrayToBuffer(theirs).equals(bytes), 'a crypto-js WordArray gives its bytes')
})
