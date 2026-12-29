const test = require('tape')
const crypto = require('crypto')
const fs = require('fs')
const path = require('path')
const CryptoJS = require('crypto-js')
const { MerkleTree, MerkleMountainRange } = require('../dist/index')
const { sha256 } = require('../dist/sha256')
const { WordArray, Hex, wordArrayToBuffer } = require('../dist/WordArray')
const { sha256OfWords } = require('../dist/sha256')
const vm = require('vm')
const os = require('os')
const esbuild = require('esbuild')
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

test('sha256 rejects a value that is not bytes, and does not loop', t => {
  t.plan(6)

  for (const value of [true, {}, { length: 1e15 }, 'abc', [1, 2, 3], new ArrayBuffer(4)]) {
    t.throws(() => sha256(value), TypeError)
  }
})

test('the default hash function gives the hash of version 0.6.0 for a leaf that is not a Buffer', t => {
  // Version 0.6.0 used crypto-js SHA256 by default. A tree that is given the
  // real crypto-js SHA256 takes the same steps, so it is the reference here.
  const leaves = [
    'a', 'abc', 'abcd', '0xabc', '0xabcd', 'hello', '', '0x', 'g1', '1g', 'héllo ✓',
    true, false, {}, { a: 1 }, { length: 1e15 }, [1, 2, 3], new ArrayBuffer(4),
    new Uint8Array([0xab, 0xcd]), new Uint16Array([1, 2]), new Date(0)
  ]
  t.plan(leaves.length + 4)

  for (const leaf of leaves) {
    const ours = new MerkleTree([leaf, Buffer.from('q')], undefined, { hashLeaves: true }).getHexRoot()
    const theirs = new MerkleTree([leaf, Buffer.from('q')], CryptoJS.SHA256, { hashLeaves: true }).getHexRoot()
    t.equal(ours, theirs, Object.prototype.toString.call(leaf) + ' ' + String(leaf).slice(0, 12))
  }

  // Values that 0.6.0 recorded, so that the reference itself cannot move.
  t.equal(new MerkleTree(['0xabcd'], undefined, { hashLeaves: true }).getHexRoot(), '0xd1c0915837146822f3aaed255fedaf672deb3ba3fad5a0d4803e954db0544aba')
  t.equal(new MerkleTree(['hello'], undefined, { hashLeaves: true }).getHexRoot(), '0x386e4c8ecbbd885eeff8ee02a0cd66dc56077ca51fd058b67ad9e5cc1bb6d69c')
  t.throws(() => new MerkleTree([5], undefined, { hashLeaves: true }), RangeError, 'a number leaf throws, as in 0.6.0')
  t.throws(() => new MerkleTree(['\ud83d'], undefined, { hashLeaves: true }), URIError, 'half of a surrogate pair throws, as in 0.6.0')
})

test('sha256OfWords gives the hash of crypto-js for any number of bytes', t => {
  t.plan(1)

  let same = true
  for (let hexLength = 0; hexLength <= 300; hexLength++) {
    const text = crypto.randomBytes(150).toString('hex').slice(0, hexLength)
    const wordArray = CryptoJS.enc.Hex.parse(text)
    const theirs = Buffer.from(CryptoJS.SHA256(wordArray).toString(), 'hex')
    const parsed = Hex.parse(text)
    same = same && sha256OfWords(parsed.words, parsed.sigBytes).equals(theirs)
  }
  t.ok(same, 'every hex text of 0 to 300 characters, so also half bytes')
})

test('sha256 leaves no message or hash in its work space', t => {
  t.plan(2)

  const secret = Buffer.from('secret key material 0123456789')
  const first = sha256(secret)
  const second = sha256(secret)
  t.ok(first.equals(second) && first.equals(nodeSha256(secret)))

  // A value whose bytes hash other values while they are read.
  const inner = Buffer.from('inner message')
  const reentrant = new Proxy(Buffer.from('outer message'), {
    get (target, key) {
      if (key === '5') sha256(inner)
      const value = target[key]
      return typeof value === 'function' ? value.bind(target) : value
    }
  })
  t.ok(sha256(reentrant).equals(nodeSha256(Buffer.from('outer message'))), 'a hash that starts inside another one does not change it')
})

test('a hash function is called with a Buffer first for every value', t => {
  t.plan(2)

  // 0.6.0 asks the hash function with a Buffer each time, and with a
  // WordArray only when the answer is one. A function can answer the two in
  // different ways, so no call can be left out.
  let bufferCalls = 0
  let wordArrayCalls = 0
  const hashFn = value => {
    if (Buffer.isBuffer(value)) {
      bufferCalls++
      return value.length < 64 ? CryptoJS.SHA256(CryptoJS.enc.Hex.parse(value.toString('hex'))) : nodeSha256(value)
    }
    wordArrayCalls++
    return CryptoJS.SHA256(value)
  }
  const leaves = ['a', 'b', 'c', 'd'].map(value => Buffer.from(value))
  const tree = new MerkleTree(leaves, hashFn, { hashLeaves: true })
  t.deepEqual([bufferCalls, wordArrayCalls], [7, 4], '4 leaves and 3 pairs with a Buffer, 4 leaves again with a WordArray')
  t.equal(tree.getHexRoot(), new MerkleTree(leaves, nodeSha256, { hashLeaves: true }).getHexRoot())
})

test('the browser bundle works without Node.js globals', t => {
  t.plan(6)

  const outfile = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'merkletreejs-')), 'merkletree.js')
  esbuild.buildSync({
    entryPoints: [path.join(__dirname, '..', 'dist', 'index.js')],
    bundle: true,
    minify: true,
    platform: 'browser',
    target: 'es2015',
    legalComments: 'eof',
    outfile,
    logLevel: 'silent'
  })
  const code = fs.readFileSync(outfile, 'utf8')

  const sandbox = { console: { log () {}, warn () {}, error () {} } }
  sandbox.window = sandbox
  sandbox.self = sandbox
  const context = vm.createContext(sandbox)
  vm.runInContext(code, context)
  const run = source => vm.runInContext(source, context)

  t.equal(run('typeof Buffer'), 'undefined', 'the page has no Buffer')
  t.equal(
    run('new MerkleTree([1, 2, 3].map(i => new Uint8Array(32).fill(i)), undefined, { sortPairs: true }).getHexRoot()'),
    new MerkleTree([1, 2, 3].map(i => Buffer.alloc(32, i)), undefined, { sortPairs: true }).getHexRoot(),
    'MerkleTree'
  )
  t.equal(
    run('(() => { const m = new MerkleMountainRange(); for (let i = 0; i < 5; i++) m.append(new Uint8Array([i])); return m.getHexRoot() })()'),
    (() => { const m = new MerkleMountainRange(); for (let i = 0; i < 5; i++) m.append(Buffer.from([i])); return m.getHexRoot() })(),
    'MerkleMountainRange'
  )
  t.equal(
    run(`(() => {
      const hash = data => { const out = new Uint8Array(32); for (let i = 0; i < data.length; i++) out[i % 32] ^= data[i] + i; return out }
      const tree = new MerkleSumTree([{ rng: [0n, 4n], data: new Uint8Array([1]), getBucket () { return { size: 4n, hashed: hash(this.data), parent: null, left: null, right: null } } },
        { rng: [4n, 10n], data: new Uint8Array([2]), getBucket () { return { size: 6n, hashed: hash(this.data), parent: null, left: null, right: null } } }], hash)
      return String(tree.root.size) + ' ' + tree.getProof(0).length
    })()`),
    '10 1',
    'MerkleSumTree'
  )
  t.equal(
    run('(() => { const h = xs => xs.reduce((a, b) => (BigInt(a) * 31n + BigInt(b)) % 1000000007n, 7n); const tree = new IncrementalMerkleTree(h, { depth: 3, arity: 2, zeroValue: 0n }); tree.insert(5n); return String(tree.getRoot()) })()'),
    (() => { const { IncrementalMerkleTree } = require('../dist/index'); const h = xs => xs.reduce((a, b) => (BigInt(a) * 31n + BigInt(b)) % 1000000007n, 7n); const tree = new IncrementalMerkleTree(h, { depth: 3, arity: 2, zeroValue: 0n }); tree.insert(5n); return String(tree.getRoot()) })(),
    'IncrementalMerkleTree'
  )
  t.ok(/Paul Miller/.test(code) && /Jeff Mott/.test(code) && /Luke Plaster/.test(code), 'the bundle keeps the copyright notices')
})

test('the published types do not need a new TypeScript or @types/node', t => {
  t.plan(2)

  const dist = path.join(__dirname, '..', 'dist')
  const types = fs.readdirSync(dist).filter(file => file.endsWith('.d.ts')).map(file => fs.readFileSync(path.join(dist, file), 'utf8')).join('\n')
  t.notOk(/Buffer</.test(types), 'no generic Buffer type')
  t.ok(/constructor\(leaves: any\[\], hashFn\?: any, options\?: Options\)/.test(types), 'hashFn takes any hash function')
})
