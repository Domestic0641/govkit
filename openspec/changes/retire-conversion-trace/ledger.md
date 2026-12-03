# Change ledger · change retire-conversion-trace · `openspec/changes/retire-conversion-trace/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: retire-conversion-trace
action: change.propose
route: meaning written
date: 2026-12-03
session: 07331fe9-e263-4b6e-bd28-c9da62a6e6e9
source: the approved proposal and design of the change
purpose: record the change as underway
authority: Approve
base: f02683bc31f9f5843c7cc4e335cdd4feab398d17
summary: change retire-conversion-trace begins
idea: action-framework
item: 18. Retire the conversion trace system
planning-only: none

## Idea
`action-framework`, records read at `ideas` commit f02683bc3: intent version 3 (done items 2 and 5 for this item), research entry 44, sequence version 19.

## Roadmap item
Item 18, "Retire the conversion trace system", of sequence version 19 at `ideas` commit f02683bc3 (its fields from version 18). Inherited: the intent's limits (no change to an action boundary, an owner stop or review isolation; a saving that lowers quality does not ship); the item's Out (splitting `framework.md`, any card rewrite); done items 2 and 5; decisions: git history is the record, a cost budget with a 1.5x stop. Depends on change testing-standard (delivered, merged at e214ba479). Corrected at the meaning stop with the owner's approval: `bin/lib/trace-table.mjs` stays (it is the closing-disposition check, not the conversion trace); both open questions settled (Kit source fields stay, reworded; `docs/framework-history.md` does not exist). Predecessor evidence: follow-up `2026-12-02-retire-cutover-trace-tables`; research entry 44; idea ledger entries 31 and 32. Sequence review state: written at idea.propose-sequence with the owner's approval; no separate sequence review recorded.
