# Formal verification

This folder holds TLA+ proofs and TLA+ models for the proof verifiers in `src/MerkleTree.ts` and for the block loop of `src/sha256.ts`.

Run both checks with `./run.sh`. It downloads TLC and TLAPS into `.cache/` on the first run. It needs Java 11 or newer, and Linux on x86-64 for the TLAPS download.

## What is proved

`MerkleProofSoundness.tla` has three theorems. TLAPS checks every step of their proofs. They hold for trees and proofs of any size.

| Theorem | Function | Statement |
| --- | --- | --- |
| `VerifySound` | `verify` without `sortPairs` | If `verify` accepts, the target is a node of the tree, and each proof item is the real sibling at its place on the way to the root. |
| `SortedVerifySound` | `verify` with `sortPairs` | The same, where a pair can be in either order. |
| `FlagsVerifySound` | `verifyMultiProofWithFlags` | If the verifier accepts, every leaf it was given is a node of the tree. |

`MerkleQueues.tla` follows the queue code of `verifyMultiProofWithFlags`. `FlagsVerifySound` assumes that an accepted run uses every leaf, and uses every hash but the last in a later hash. TLC checks that the queue code gives both, for every input of up to 6 leaves and 6 proof items. This part is a bounded check, not a proof.

## SHA-256

The default hash function is the SHA-256 of `@noble/hashes`. Its round function is copied as it is. The loop around it, `sha256Core` in `src/sha256.ts`, is changed to take a message of any length, so that loop is checked here.

| File | Tool | Statement |
| --- | --- | --- |
| `Sha256Padding.tla` | TLC | For every message length from 0 to 400 bytes, the blocks the loop builds are the padded message of FIPS 180-4, the loop ends after the right number of blocks, and the length bytes overwrite nothing. This is a bounded check. |
| `Sha256Length.tla` | TLAPS | For a message of any length, the loop ends, and the two length words together are the 64-bit bit length. |

The round function itself is not modeled. The tests check the whole function against Node.js and against `@noble/hashes`.

## What the theorems assume

- **The hash function has no collisions.** The proofs treat the hash of a pair as a value that only that pair can give.
- **A leaf is never the hash of a pair.** `merkletreejs` does not enforce this. Without it, an internal node can be passed off as a leaf. To get it, hash leaves in a different way from pairs. For example, hash each leaf twice, as OpenZeppelin's `StandardMerkleTree` does.
- **The tree is a real tree.** Each internal node is the hash of its two children. `test/MerkleTreeExhaustive.test.js` checks that the trees the library builds have a verifying proof for every leaf, for every tree of up to 33 leaves.

## What is not covered

- `getMultiProof`, `getProofFlags` and `verifyMultiProof` (the multiproof by indices). In 0.6.0 these reject most honest proofs, and they are not rewritten yet.
- That the TypeScript code matches the model. The link is by reading: the models are short and follow the code line by line. `test/MerkleTreeExhaustive.test.js` runs the real code on every small input with a hash that cannot collide, and checks the same statements.
- Bitcoin trees. `verify` reverses bytes and hashes twice for them. The theorems cover a tree where one hash combines a pair.
