# Change ledger · change owner-stops-by-turn · `openspec/changes/owner-stops-by-turn/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: owner-stops-by-turn
action: change.propose
route: meaning written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: idea action-framework at ideas 93ce8923f
purpose: record where this change came from
authority: owner: "1. yes 2. yes 3. yes ."
base: 93ce8923f1f3d71b39f5499c46ca287ced4c2306
summary: sequence item 4 (owner stops by turn, not words) of idea action-framework
idea: action-framework
item: 4. Owner stops by turn, not words

## Idea
action-framework at `ideas` commit 93ce8923f: intent version 3 (idea.md entry 3), research entries 15 and 18 (with 3, 5, 11 and 13 for the stop wording), sequence version 8 (idea.md entry 8); research review ledger entries 5 to 7.

## Roadmap item
Item 4, Owner stops by turn, not words, of sequence version 8 at `ideas` commit 93ce8923f. Dependencies met: item 3 delivered (change `kit-breaking-defect-fixes`, archived 2026-12-01, which supplies the owner-turn count). Open questions: none. Inherited constraints: no approval point removed without the owner's yes; no record or archive format weakened; test runs within the test-run budget. Overlap: active change `kit-upgrade-and-release-bundle` shares `session.mjs`, `bin/lib/route.mjs` and `framework.md`; the second to land brings main in first. The sequence has no review entry of its own beyond the owner's approval.
Planning only: none

---

# 2 · review · change.write / plan written

entry: 2
kind: review
record: change-ledger
change: owner-stops-by-turn
action: change.write
route: plan written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: proposal.md, design.md at 97ef89d52; research.md entry 15; the code sites
purpose: Self-check of the written plan for change.write
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: The plan carries the approved meaning; drafts and tasks coherent; done items 3 and 5 named
subject: specs and tasks
coverage: new
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v1; change › drafts v1

## Coverage and rigor
reviewed commit: the plan as drafted in the worktree on 97ef89d52 (tasks.md and drafts/framework-edits.md, uncommitted; the route commits them)
Coverage new: the plan is written for the first time. Rigor Focused, a self-check: the change touches about ten command sites and some twenty framework passages, but each edit follows one approved principle and is directly provable by a targeted check case.

## Isolation
none: a self-check of change.write, not isolated (rule review.isolation).

## Lines

### plan-documentation · the framework drafts
of: change › drafts v1
- **Step and product**: plan-documentation; drafts/framework-edits.md, Edits 1 to 21.
- **Reference**: design decisions 1 to 6; rule docs.one-owner.
- **Result**: pass. Each old passage was checked to occur exactly once in framework.md at 97ef89d52. Canonical owners: owner.authority holds the turn rule ("An owner stop is a turn") and "In the record"; the other places cite them. The AGENTS.md rule block is left for completion to regenerate.

### write-plan · tasks against proposal and design
of: change › tasks v1
- **Step and product**: write-plan; tasks.md, 20 tasks in 10 groups.
- **Reference**: proposal, design decisions 1 to 6 and non-goals; research.md entry 15 sites; intent done items 3 and 5 (sequence version 8, item 4); test-run budget.
- **Result**: pass. Sites 4 and 5 (task 2.1), 6 (5.1), 7 (3.1), 10 (8.1), 11 (7.1, 7.2), 12 (4.2), 13 (6.1), 15 (9.2) and 17 (9.1); decision 4 (Edits 1 to 5); decision 5 (Edits 13, 14, 19 and tasks 6.2, 6.3); decision 6 (9.3). Done item 5 is proved by task 10.2, done item 3 by 10.3 with the owner's observation. Sites 14, 16, 19, 20 and item 5's work are not planned. One realisation the design leaves open: the kit's ask is recorded by the command's own refusal and also by the cleanup list and the archived route's report (task 4.1, Edit 11), so that one owner answer to a list lets each close and release pass; this serves the design's goal that closing and branch release take no second stop, and changes no meaning.

### review-plan-fidelity · a sound plan
of: change › tasks v1; change › drafts v1
- **Step and product**: review-plan-fidelity; the plan as a whole.
- **Reference**: the list "A sound plan" (a) to (e); rule work.task-size.
- **Result**: pass. (a) and (b) as above, no contradiction found between the drafts and the tasks (each edit is applied by exactly one task); (c) done items 3 and 5 named; (d) each task names its files, its helper calls and a targeted checker group, and group 1 is ordered first; (e) the drafts give every replacement text in full.

### meaning-still-holds · the approved meaning
of: change › proposal and design (approval commit 97ef89d52)
- **Step and product**: meaning-still-holds; the design against what planning found.
- **Reference**: design.md, proposal.md.
- **Result**: pass (yes). Planning found the code sites as the design describes them; the waiver of the pre-integration check becomes an acceptance property, which the design's "read from the acceptance entry's fields" already says.

## Limitations
No checker was run while writing the plan. The run budget is an estimate. Whether every site's question can be recorded before the owner answers is shown only by the task's own check cases.
