<!-- Replacement drafted by the execute workflow (S2, change draft-execute-workflow, 2026-11-09; held item H-T1 of history/adopted-drafts/execute.mapping.md). Differences from the kit's template at d4fadebb: the `task` and `outcome` properties (HANDOFF §c item 8; the card's outcomes), the Number section reduced to the done item it proves, the result vocabulary stated as template lines under Result (items 14 and 43 (b)), the entry of the tests run before the delivery commit named (the pre-integration check's entry until the kit stopped running that check at execution, `conversion/adoption/sweep.md` SW131 and SW145), and the Verification section's sentence as A3 answer (6) words it; the live check's model alias added in R1 (AF-4); the stopped unit's line added in R2 (owner, 2026-11-09, Q4). Otherwise the kit's text. -->
<!-- draft (agent), from the earlier Contents text. 2026-10-26 (templates sitting): the frame's template proposal applied: the "Label" heading is replaced by "Number" (departure D3: the kit's label classes are not carried; the stable number is). One entry per task proof, or per done item the owner observes; a permitted correction under recovery.bounded is recorded in the entry of the proof it affected, with the failed run preserved. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Support-files line added 2026-10-27 (remediation R1+R5). Verification section added 2026-11-02 (A3, owner: the verify-units result folds into the evidence entry). Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: evidence
record: change-ledger
change: <name>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id: the session that carried the task out, the supervisor's or a worker's>
source: <what the action read or worked on (record-header writes it for a task)>
purpose: <what it set out to do, and why (record-header writes it for a task)>
authority: <the owner's words it rests on, or none needed (record-header writes it for a task)>
base: <commit observed at entry>
summary: <the result, in one line (record-header writes it for a task)>
task: <the task's number in the tasks entry, unchanged from its first record through review, acceptance, completion and archive; none for the entry of the tests run before the delivery commit>
outcome: <done | partly done | blocked>

## Number
The done item of the intent this task's proof reaches, or none; a done item the owner observes has its own entry, written at completion. The task itself is the `task` property.

## Claim

## Command or observation

## Result
One terminal result for the proof: passed; delegated, naming the accepted source and its result; not applicable, with why ("no behaviour change expected" for a meaning-neutral rewording); or waived, recording the exact owner waiver and the known limitation, never passed. An applicable check whose evidence is missing or unusable is not verified, with the specific reason. The claim's evidence: supported within tested conditions, contradicted, inconclusive or superseded, with its limitation, never a score. A permitted correction: the change and the reason, the failed run preserved unchanged. For a live behaviour check, one entry per run: the prompt, the verdict (pass, fail, invalid (setup) or not reproduced), the decisive state and tool-call observations quoted briefly, and the model alias used, with its underlying build recorded as unknown. For an experiment: the generation's terminal state (complete, invalid or failed-safety), the requested, selected and observed runtime settings as separate facts, and the per-claim report. For the tests run before the delivery commit, one entry: each command and its result, on the staged delivery; after a check failure that change.complete recorded, the rerun of the failing part which that record names, or the limitation that the record named none.
A partly done or blocked outcome states what remains or what was tried and what is needed, with the exact unmet condition. A unit stopped by a plan revision keeps this entry with the outcome it had; where the revision changed or removed its task, the Result says the plan revision superseded it. The entry is never verified, since the unit's own uncommitted edits were discarded.

## Path or commit
Optional: left out means none.
(record-header writes the changed paths) Support files in the change's `evidence/` with what each shows, or none.

## Limitation
Optional: left out means none.

## Verification
The result of verifying this task's result against its task and the proof it names: pass, or what failed and what was reworked. Written in the same run and the same commit as this entry.
