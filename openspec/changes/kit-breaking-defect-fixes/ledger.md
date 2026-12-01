# Change ledger · change kit-breaking-defect-fixes · `openspec/changes/kit-breaking-defect-fixes/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: kit-breaking-defect-fixes
action: change.propose
route: meaning written
date: 2026-12-01
session: 9a94f546-afd6-48fd-9f37-1f98b58a1d8f
source: idea action-framework at ideas 79c000891
purpose: record where this change came from
authority: owner: "Approve"
base: 79c000891faa9e17eab1f0235cc92d7bfb2e8484
summary: sequence item 3 (urgent kit defect fixes) of idea action-framework
idea: action-framework
item: 3. Urgent kit defect fixes

## Idea
action-framework at `ideas` commit 79c000891: intent version 3 (idea.md entry 3), research entries 1, 3, 5 to 13, sequence version 5 (idea.md entry 5); research review ledger entry 3.

## Roadmap item
Item 3, Urgent kit defect fixes, of sequence version 5 at `ideas` commit 79c000891. Dependencies met: item 2 delivered (change `change-measurement-report`); change `kit-checks-within-limits` merged at 71a728a6e. The item's open questions are settled: the completion step's shape is decision 3 of the design (background check), with a return to the owner if it grows; the re-timing after the merge was run on 2026-12-01 (full check 261 s, check-execute alone 37 s). Inherited constraints: no approval point, isolation rule, record or archive format weakened; test runs within the test-run budget. The sequence has no review entry of its own beyond the owner's approval.
Planning only: none

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: kit-breaking-defect-fixes
action: change.write
route: plan written
date: 2026-12-01
session: 9a94f546-afd6-48fd-9f37-1f98b58a1d8f
source: the plan in the worktree at 2d3d0e282
purpose: self-check the plan against the approved meaning
authority: none needed
base: 879e3f4ccd482d5fd93f14bbfb69cee463f04b1f
summary: plan written; two local corrections; meaning holds
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
execution-approved: yes
of: change › tasks v1, change › drafts v1

## Coverage and rigor
Coverage new: the plan's first write, no baseline. Rigor Focused: seven bounded defects in known code, each with a direct check case; the one uncertain shape (the background check, design decision 3) is planned concretely in tasks 3.1 and 3.2 and stays within one task group, so the design's return-to-owner condition does not trigger. Round 1 of the count.
reviewed commit: 2d3d0e282 (approval commit) with the uncommitted plan in the worktree

## Isolation
none: a self-check of change.write; the independent review is review.planning's.

## Lines

### plan-documentation · the drafted framework.md edits
of: change › drafts v1
- **Step and product**: plan-documentation; `drafts/framework-edits.md`, edits 1 to 6.
- **Reference**: the design's Documentation line (review.dispose round count and --continue, change.complete ready-to-archive and blocked route, the hand-off, reviewer-dispatch) and rule docs.one-owner (framework.md the canonical owner, cards and the AGENTS.md block rendered).
- **Result**: corrected: the hand-off contract had no drafted edit; Edit 6 added and task 5.1 applies it (1 attempt). The blocked route's entry requirement is already the default blocked-route rule, so no framework text is drafted for it; the delivery-tests merge is Edit 3.

### write-plan · tasks against the proposal and design
of: change › tasks v1
- **Step and product**: write-plan; `tasks.md` groups 1 to 8.
- **Reference**: design decisions 1 to 7, the intent's done items (idea.md entry 3), plan-readiness, rule work.task-size, the test-run budget.
- **Result**: corrected: task 1.2's wording tripped readiness check 4b by naming the delivery gate's action literally; reworded with no change of meaning (1 attempt). Each decision maps to one group (1→1, 2→2, 3→3, 4→4, 5→5, 6→6, 7→7); group 8 renders, runs the changed checks once and records the done items. Realisations recorded, adding no meaning: decision 6's per-item filter needs a source, realised as an optional `done-items:` line on a sequence item (absent: all items, as today); decision 4's "route check" realised as a `default-not-merged` refusal at `tasks done`; decision 2's follow-up commit realised by origin/for matching across sessions. Run budget estimated at 30 minutes, within rule 4.

### meaning-still-holds · the approved meaning after planning
of: change › proposal and design at 2d3d0e282
- **Step and product**: meaning-still-holds.
- **Reference**: the proposal and design as approved.
- **Result**: pass: nothing found undermines the design; decision 3 fits one task group.

## Limitations
The code was read at the functions named, not run; the exact checker group numbers for new cases are left to the executor through `check-all --list`. The follow-up drafts this change takes are partly uncommitted in the primary checkout (defect 2 itself); task 2.4 covers the cause, not those files.
