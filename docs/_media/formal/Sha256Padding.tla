---------------------------- MODULE Sha256Padding ----------------------------
(***************************************************************************)
(* The block loop of sha256Core in src/sha256.ts.                          *)
(*                                                                         *)
(* The round function of SHA-256 is copied from @noble/hashes as it is.    *)
(* The loop around it is changed to take a message of any length. This     *)
(* module follows that loop byte by byte and lets TLC check, for every     *)
(* message length up to MaxLength, that the blocks it builds are the       *)
(* padded message of FIPS 180-4: the message, one 0x80 byte, zero bytes up *)
(* to 56 modulo 64, then 8 bytes of length.                                *)
(*                                                                         *)
(* A block is a function from 0..63 to what the byte holds:                *)
(*   <<"message", i>>, "terminator", "zero" or <<"length", j>>.            *)
(* It also checks that the loop ends, and after the right number of blocks.*)
(***************************************************************************)
EXTENDS Naturals, Sequences, TLC

CONSTANT MaxLength

Min(a, b) == IF a < b THEN a ELSE b

\* What the code puts in byte `pos` of the block that starts at `start`.
CodeByte(len, start, pos) ==
  LET inMessage == len > start             \* some of the message is in this block
      blockLen == IF inMessage THEN Min(64, len - start) ELSE 0
      hasTerminator == len >= start /\ blockLen < 64
      last == len < start + 56             \* the code: len - start < 56
  IN  IF pos < blockLen THEN <<"message", start + pos>>
      ELSE IF last /\ pos >= 56 THEN <<"length", pos - 56>>
      ELSE IF hasTerminator /\ pos = blockLen THEN "terminator"
      ELSE "zero"

CodeBlock(len, start) == [pos \in 0..63 |-> CodeByte(len, start, pos)]

\* The blocks the loop builds: it stops after the block that holds the length.
RECURSIVE CodeBlocks(_, _)
CodeBlocks(len, start) ==
  IF len < start + 56 THEN <<CodeBlock(len, start)>>
  ELSE <<CodeBlock(len, start)>> \o CodeBlocks(len, start + 64)

\* FIPS 180-4, section 5.1.1, as bytes.
BlockCount(len) == ((len + 8) \div 64) + 1
SpecByte(len, i) ==
  LET total == 64 * BlockCount(len)
  IN  IF i < len THEN <<"message", i>>
      ELSE IF i = len THEN "terminator"
      ELSE IF i >= total - 8 THEN <<"length", i - (total - 8)>>
      ELSE "zero"
SpecBlocks(len) ==
  [b \in 1..BlockCount(len) |-> [pos \in 0..63 |-> SpecByte(len, 64 * (b - 1) + pos)]]

ASSUME LoopBuildsThePaddedMessage ==
  \A len \in 0..MaxLength : CodeBlocks(len, 0) = SpecBlocks(len)

\* In the block with the length, the last 8 bytes held nothing else, so the
\* length does not overwrite the message or the terminator.
ASSUME LengthOverwritesNothing ==
  \A len \in 0..MaxLength :
    LET start == 64 * (BlockCount(len) - 1)
        used == IF len > start THEN len - start + 1 ELSE IF len = start THEN 1 ELSE 0
    IN  used <= 56
=============================================================================
