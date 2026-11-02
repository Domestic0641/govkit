<!-- draft (agent), from the earlier Contents text. 2026-10-26 (templates sitting): the frame's template proposal applied: the "Label" heading is replaced by "Number" (departure D3: the kit's label classes are not carried; the stable number is). Properties: none declared (the proposal's optional `task` property is not added). One entry per task proof, or per done item the owner observes; a permitted correction under recovery.bounded is recorded in the entry of the proof it affected, with the failed run preserved. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Support-files line added 2026-10-27 (remediation R1+R5). Verification section added 2026-11-02 (A3, owner: the verify-units result folds into the evidence entry). Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: evidence
record: change-ledger
change: <name>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>

## Number
The stable number this evidence proves: the task's number in the tasks entry, or the intent's done item number for an item the owner observes. It never changes from its first record through review, acceptance, completion and archive.

## Claim

## Command or observation

## Result

## Path or commit
Support files kept beside this entry in the change folder's `evidence/`: each named here with what it shows, or none.

## Limitation

## Verification
The result of verifying this task's result against its task and the proof it names: pass, or what failed and what was reworked. Written in the same run and the same commit as this entry.
