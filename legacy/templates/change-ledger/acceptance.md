<!-- Replacement drafted by the complete workflow (S2, change draft-complete-workflow, 2026-11-10; held item H-T1 of history/adopted-drafts/complete.mapping.md), from the kit's template: the `of`, `approved` and `realized` properties (HANDOFF §c items 7, 32 and 34), one result per done item, the Realized section for the last item of a sequence not dropped; the success measures moved to the completion entry, whose step marks them pending. Written by change.complete's acceptance stop, which reads the intent's numbered done items and the delivery review's evidence per item. Header written by the helper as front matter: the lines from entry to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: acceptance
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
of: <the delivery review entry read, and the evidence entries its outcome-evidenced line names> (written by record-header)
approved: yes | no
realized: yes | no | not asked
local-only-grant: asked | not asked
pre-integration-check: waived | not waived

## Accepted
Each done item of the intent by its number, with one result: accepted on the evidence presented for it, naming the evidence entries; for an item marked for the owner's observation, what the owner observed, when, and against which commit; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed. A result an earlier acceptance entry records and no correction invalidated is named by that entry's number, not asked again. A limitation, risk or waiver the delivery review recorded is given as the review wrote it.

## Delivery commit
(written by record-header) The delivery commit the review passed, and the review entry's number; left empty, record-header writes both.

## Approval
The owner's answer on completion, in their words, and what a yes covers: the archive, integration into the default branch, and publication and cleanup under the installed policy. On a remote that is not GitHub, `local-only-grant: asked` records that the question carried the start's local-only grant sentence, so the yes is also that grant; otherwise `not asked`. Put the owner's words first, in double quotes: the archived route takes the first quoted passage of this section as the grant. Any exact waiver or resolution the owner granted at this stop, in their words, with what it names: the change, the failing result, the checked tree id and the risk, or the paths and the version kept. A waiver of the pre-integration check also sets `pre-integration-check: waived`.

## Realized
Only for the last item of a sequence that is not dropped: the sequence's items with their derived statuses and changes as `sequence-status` showed them (written by record-header, which puts them first), the question asked, and the owner's answer (the objective is realized, or what remains). Otherwise: not asked, and why (no sequence item, or other items remain).
