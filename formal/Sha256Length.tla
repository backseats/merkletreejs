---------------------------- MODULE Sha256Length ----------------------------
(***************************************************************************)
(* Two facts about sha256Core in src/sha256.ts, for a message of any       *)
(* length. TLAPS checks the proofs.                                        *)
(***************************************************************************)
EXTENDS Naturals, TLAPS

(***************************************************************************)
(* The loop ends. It runs block k when no earlier block was the last one,  *)
(* and block k is the last one when len - 64 * k < 56. Some block has that *)
(* property, and no later block runs.                                      *)
(***************************************************************************)
THEOREM LoopEnds ==
  \A len \in Nat : \E k \in Nat : len < 64 * k + 56
  <1> SUFFICES ASSUME NEW len \in Nat PROVE \E k \in Nat : len < 64 * k + 56
    OBVIOUS
  <1>1. len < 64 * len + 56
    OBVIOUS
  <1> QED
    BY <1>1

(***************************************************************************)
(* The two length words. The code writes floor(len / 2^29) to word 14 and  *)
(* len * 8, cut to 32 bits, to word 15. Together they are the 64-bit bit   *)
(* length: the high word is floor(8 * len / 2^32), and the low word is     *)
(* 8 * len modulo 2^32.                                                    *)
(***************************************************************************)
THEOREM HighLengthWord ==
  \A len \in Nat : \A q \in Nat :
    (536870912 * q <= len /\ len < 536870912 * (q + 1)) =>
      (4294967296 * q <= 8 * len /\ 8 * len < 4294967296 * (q + 1))
  OBVIOUS
=============================================================================
