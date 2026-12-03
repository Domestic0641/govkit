<!-- Replacement drafted by the complete workflow (S2, change draft-complete-workflow, 2026-11-10; held item H-T2 of history/adopted-drafts/complete.mapping.md), from the kit's template: the `pending` property and the Success measures section (HANDOFF §c item 32: success measures that need real use are marked pending); the Practice archive and corrections and Pre-integration check sections, the second saying what the last check covers (owner 2026-11-10, for-owner Q8); the Publication and Cleanup sections removed and the Integration section narrowed, because the entry is committed by the archived route before integration and nothing is committed after it (departure D3; for-owner Q1); the recovery facts of an abnormal stop are the blocker entry's (H-I3). The item's delivered status is derived from this entry's existence (`sequence-status`). Header written by the helper as front matter: the lines from entry to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: completion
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
pending: <the success measures recorded pending, by number, or none> (drafted by change.complete from the intent's measures)

## Binding and checkpoints
The initial binding (repository, change, branch, tip at entry) and the checkpoints the result relied on: the delivery commit accepted, and the default branch's tip read for the practice archive and for the last pre-integration check.

## Practice archive and corrections
The practice archive's result with its raw diagnostics, byte proofs and dispositions; a policy pass is not written as a clean raw check. Each correction proved mechanical, with its class, the exact differences and the verification. Both results of an invocation error that was corrected. None where there were none.

## Archive
The archive location and the synchronization outcome: for each capability, the requirements added, modified, removed or renamed, and any capability retired, with its recovery guidance; the comparison of the real specs with the practice archive's; the link rewrites applied and the inventory's verification; each validation result and its limitation.

## Pre-integration check
Each record with its checked tree id: the tree checked before the archive and the integrated tree, each with every run's result; or `pre-integration check: none declared`, once; or `pre-integration check: waived`, with the tree id and the owner's words; or `pre-integration check: reused from <practice tree id>`, with the integrated tree id and the reason, never written as a pass on the integrated tree. The integrated tree's record is of the last check, made before this entry was written: it covers everything that is integrated except this ledger.

## Integration
What the route's command is given: the target branch and its tip, and the installed policy's mode (publishing, or local-only). The results of integration, publication and cleanup are not recorded here: this entry is committed before them, and the command's report and the verified refs establish them.

## Success measures
(written by change.complete: one line per numbered success measure of the intent) Write the result under each measure: confirmed, with what confirmed it; or pending, with what real use will show and when it is read. A pending measure is confirmed or reopened later.

## Recovery
Optional: left out means none.
Only on re-entry after a blocked stop: the blocker entry that recorded it, what the earlier run had applied, and what this run completed. Otherwise not applicable.
