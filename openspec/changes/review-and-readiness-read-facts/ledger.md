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
item: 7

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
