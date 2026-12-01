# Change ledger · change review-and-readiness-read-facts · `openspec/changes/review-and-readiness-read-facts/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: review-and-readiness-read-facts
action: change.propose
route: meaning written
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: idea action-framework sequence version 9, item 7; research entries 15, 21 to 25
purpose: propose sequence item 7 as its own change
authority: owner, 2026-12-01: "ok proceed as recommended. if you are changing any instrucitons/card surfaces please show me the before and after and make sure the reveiewr can rewrite if needed."
base: 1759559d9dfecabc2f688ed7bf3e0296fabc72d3
summary: change review-and-readiness-read-facts for sequence item 7: review and readiness read facts, not words
idea: action-framework
item: 7. Review and readiness read facts, not words

## Idea
`action-framework`, records read at `ideas` commit 1759559d9: intent version 3, research entries 15, 21 to 25, sequence version 9.

## Roadmap item
Item 7, "Review and readiness read facts, not words", of sequence version 9 at `ideas` commit 1759559d9. Inherited: the intent's limits (no change to an action boundary, an owner stop, review isolation or the archive format; a saving that lowers quality does not ship); done items 2 and 5; depends on item 3 (delivered). Predecessor evidence: research entry 23's status of each open item on main at c37ca2252. Sequence review state: written at idea.propose-sequence with the owner's approval; no separate sequence review recorded.
Planning only: none

---

# 2 · blocker · change.write / pending

entry: 2
kind: blocker
record: change-ledger
change: review-and-readiness-read-facts
action: change.write
route: blocked
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: change.write write-plan for change review-and-readiness-read-facts
purpose: write the plan for sequence item 7
authority: owner, 2026-12-01: "1."
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: origin entry 1's item line lacks the item's title, so readiness check 4 asks for every done item of the idea
task: none
step: write-plan
of: entry 1
safety: no
stop: none

## What stopped
At `write-plan`, readiness check 4 (`plan-readiness`) reports six done items of idea `action-framework` (1, 3, 4, 6, 7, 8) named by no task. The cause is origin entry 1's header line `item: 7`: the readiness code finds the sequence item's `done-items:` line only from an `item:` value of the form `<n>. <title>` (as every earlier change's origin has it), so it falls back to every done item of the idea. Sequence item 7 lists `done-items: 2, 5`, and the plan names both.

## What was tried
None: the origin entry is change.propose's record, committed at the approval commit 581e8cc53, and change.write may not edit it.

## Best explanation
change.propose wrote the item number without its title.

## What would unblock it
Correct origin entry 1's header line to `item: 7. Review and readiness read facts, not words`, as change.propose's correction, changing nothing else in the meaning. The owner chose this, 2026-12-01: "1." The approval stands: the item, its meaning and its done items are unchanged.

The owner also asked, for the plan review: "teh edits to the framework look ok but please have fable reivew them and make sure that they are as tight as possible , we do not repeat what commands can accomplish with prose, and we are not repeating content that should have a single owner.  proceed." The criteria are written into `drafts/framework-edits.md` for the plan review.

## Remaining work
The plan (`tasks.md`, `drafts/framework-edits.md`, the design's Execution direction, `model-roles.yaml`) is drafted in the worktree; readiness passes otherwise. After the correction: route "plan written", then review.planning with Fable 5.2 low.

---

# 3 · review disposition · review.dispose / pending

entry: 3
kind: review disposition
record: change-ledger
change: review-and-readiness-read-facts
action: review.dispose
route: revise meaning
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: change ledger entry 2 (blocker, change.write / write-plan); origin entry 1; sequence version 9 item 7 at ideas 52c9012ec; bin/lib/readiness.mjs sequenceDoneItems
purpose: dispose of the blocker so the plan can pass readiness check 4
authority: the Owner direction section of this entry
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: blocker accepted: origin entry 1's item line gets the item's title; fidelity, reaches the meaning's record, bounded
of: blocker 2
coverage: bounded
reach: meaning
round: 1

## Lines

of: blocker 2
- **Source**: change.write, step `write-plan`, readiness check 4.
- **Assessment**: Verified. Origin entry 1 has `item: 7`; `sequenceDoneItems` in `bin/lib/readiness.mjs` takes the item number only from a value starting `<n>.`, so it returns nothing and check 4 asks for all eight done items of idea `action-framework`. Every earlier origin entry has the form `<n>. <title>` (for example `item: 4. Owner stops by turn, not words`). Sequence version 9 item 7 lists `done-items: 2, 5`, and the plan names both. The correction changes no requirement, decision, proof or done item: the approved item, its meaning and its done items stay as approved.
- **Disposition**: accepted.
- **Class and reach**: fidelity; meaning (the origin entry is change.propose's record); change.propose. Realization: origin entry 1's header line becomes `item: 7. Review and readiness read facts, not words`, and nothing else changes.
- **Affected surfaces and authority**: `openspec/changes/review-and-readiness-read-facts/ledger.md`, entry 1's `item` line only. Authority: the approval in origin entry 1, unchanged, and the owner's choice of this route (Owner direction).
- **Sequence impact**: none.

## Owner direction
The owner, 2026-12-01, choosing this correction among the two offered: "1." In the same message, for the plan review: "teh edits to the framework look ok but please have fable reivew them and make sure that they are as tight as possible , we do not repeat what commands can accomplish with prose, and we are not repeating content that should have a single owner.  proceed." The second direction applies at review.planning; its criteria are written in `drafts/framework-edits.md`.

## Route
revise meaning, to change.propose, the action that owns the origin entry; coverage bounded. No live execution. No other open lines on this change. After the correction, change.write takes the route "plan written" and review.planning reviews the plan with Fable 5.2 low against the owner's criteria.

## Limitations
None.

## Execution stop

this session's own unit rank was executing here at 27b4d7dda: execution-stop discarded nothing of it; its edits are kept as unverified edits of a stopped unit (the revised plan unwinds or re-proves them)

---

# 4 · review · change.write / pending

entry: 4
kind: review
record: change-ledger
change: review-and-readiness-read-facts
action: change.write
route: plan written
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: proposal and design at approval commit 0a1ef5e45; intent v3 and sequence v9 item 7; the kit code and framework.md at the worktree
purpose: self-check the written plan before the plan review
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: plan written: 11 tasks in 8 groups, 14 before-and-after edits (one withdrawn), readiness ready; three edits tightened
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
of: change › tasks v1, change › drafts v1

## Coverage and rigor
Focused: a kit change across about six code sites and fourteen instruction sentences, each with a no-model check; the instruction edits are agent-facing.
reviewed commit: 0a1ef5e45 (the plan as drafted in the worktree on it)

## Isolation
none (a self-check).

## Lines

### plan-documentation · the drafted instruction and template edits
of: change › drafts v1
- **Step and product**: plan-documentation; `drafts/framework-edits.md`, each old text checked to occur once in `framework.md` or its template.
- **Reference**: design decisions 2 to 7 and its "Instruction and card surfaces"; the owner's criteria of change ledger entry 3.
- **Result**: corrected: Edit 6 restated the command's refusal text, now one sentence; Edit 12 restated check 4b in the template, now names only when the line is written; Edit 11 (a history line in `record-header`) withdrawn, since the catalogue reads the Properties line; one owner reference fixed. Attempts: 1.

### write-plan · tasks and execution direction
of: change › tasks v1
- **Step and product**: write-plan; `tasks.md`, the design's Execution direction, `model-roles.yaml`.
- **Reference**: the approved proposal and design; done items 2 and 5 (sequence item 7's `done-items:`); the test-run budget.
- **Result**: corrected: task 8.2's proof named a sentence the governing check 4b reads as a later proof; reworded to grep a different fragment. Plan-readiness then ready. Attempts: 1.

### review-plan-fidelity · the plan against "A sound plan"
of: change › tasks v1, change › drafts v1
- **Step and product**: review-plan-fidelity; the whole plan.
- **Reference**: list (a) to (e) of write-plan.
- **Result**: pass: each decision has its group; done items 2 and 5 are named by task 8.3 and tasks 2.1, 3.1, 7.1; every task names its checker groups; estimated test time 20 minutes; drafts are complete with exact old text.

### meaning-still-holds · the approved meaning
of: change › tasks v1
- **Step and product**: meaning-still-holds.
- **Reference**: the proposal and design at 0a1ef5e45.
- **Result**: pass: planning found nothing that undermines the design; yes.

## Limitations
Card weights after the edits are not measured until task 8.2; task 8.2 raises a limit only as the design allows.
