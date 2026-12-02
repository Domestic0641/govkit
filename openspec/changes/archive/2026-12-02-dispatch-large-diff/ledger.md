# Change ledger · change dispatch-large-diff · `openspec/changes/dispatch-large-diff/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: dispatch-large-diff
action: change.propose
route: meaning written
date: 2026-12-02
session: 90ece5b9-c514-4e5e-bb62-89e602b6a21d
source: the approved proposal and design of the change
purpose: record the change as underway
authority: Approve
base: 73725e0ad6540ec13f59174da43dbb8dcede0476
summary: change dispatch-large-diff begins
idea: dispatch-large-diff
item: none
planning-only: none

## Idea

dispatch-large-diff (intent v1; research report 1, plan 2; sequencing decision: single change)

## Roadmap item

none (single change)

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: dispatch-large-diff
action: change.write
route: plan written
date: 2026-12-02
session: 90ece5b9-c514-4e5e-bb62-89e602b6a21d
source: proposal, design, tasks.md; idea › intent v1
purpose: self-check of the written plan
authority: none needed
base: f1ae600e30f7f1d0100a15980081bf47049ae452
summary: Plan self-check: two code/check tasks and one owner observation; faithful to the approved meaning.
subject: specs and tasks
coverage: new
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: change › tasks v1

## Coverage and rigor
reviewed commit: 01cf968d0 plus the uncommitted tasks.md and the design's Execution direction section. New coverage (first plan); Verification rigor: a two-line, reversible fix with a direct proof.

## Isolation
none (self-check).

## Lines

### review-plan-fidelity · tasks.md against proposal, design and intent
of: change › tasks v1
- **Result**: pass. The tasks carry decisions 1–3 and nothing more. Done items 1 and 2 are proved by task 1.2 and done item 3 is the owner's observation in task 2.1. The run budget is stated, and plan-readiness reports ready.

### meaning-still-holds · the approved meaning against what planning found
of: change › proposal v1, change › design v1
- **Result**: pass. `materialize` is exported and already tested in group 20 of check-session.mjs, so the planned check fits the existing group with no new apparatus, and the meaning holds.

---

# 3 · review · review.planning / pending

entry: 3
kind: review
record: change-ledger
change: dispatch-large-diff
action: review.planning
route: plan passed
date: 2026-12-02
session: 90ece5b9-c514-4e5e-bb62-89e602b6a21d
source: the chain at plan commit f11933343
purpose: gate review of the plan before execution
authority: meaning approved: "Approve"
base: f1ae600e30f7f1d0100a15980081bf47049ae452
summary: Plan passed at Verification rigor; execute now, here (simple change).
subject: intent, research, proposal and design, specs and tasks
coverage: new
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: entries 1–2; idea › intent v1; change › tasks v1

## Coverage and rigor
Coverage new: this is the first plan review. Rigor Verification: two option values in one module, reversible, directly provable by one focused check. There are no credible alternatives beyond the one recorded and rejected, and no agent-facing surface changes.
reviewed commit: f1193334357a082ecbaa9a2b4b3c90f4d8376e99
baseline: f1193334357a082ecbaa9a2b4b3c90f4d8376e99

## Isolation
Not isolated: at Verification rigor review.isolation gives no isolated review, so the change is simple. The plan was written and reviewed in this planner session, so the checks below are the planner checking its own plan.

## Lines

### objective-sound · intent v1
of: idea › intent v1
- **Result**: pass at f11933343, against the idea summaries, the active changes and the proposed ideas. The objective is unique. Its only proposed-idea overlap is its own follow-up, taken in. The done items are observable.

### research-settled · research plan 2, report 1
of: research › plan 2, research › report 1
- **Result**: pass. Question 1 is settled by inspecting the code; questions 2 and 3 are deferred with reopening conditions, and the plan depends on neither.

### solution-follows · proposal and design
of: change › proposal v1, change › design v1
- **Result**: pass. The simpler baseline (the shared helper) was compared and rejected with its reason. The only edit since the approval commit is the Execution direction section, which change.write adds. kit-upgrade-and-release-bundle stays separate, with the boundary stated.

### done-items-reached · tasks against the done items
of: change › tasks v1
- **Result**: pass. Done items 1 and 2 are proved by task 1.2: a byte-for-byte diff over 1 MiB and the group 20 run. Done item 3 is the owner's observation after the merge (task 2.1), and it remains necessary because only the real blocked change shows it.

### plan-faithful · specs and tasks
of: change › tasks v1
- **Result**: pass. No delta, which matches `Specification impact: none`. The tasks are concrete, with line references, and add no large test. Execution direction is none, and no document is needed.

### envelope-and-sequence · effects against the envelope
of: change › design v1
- **Result**: pass. All effects are local edits and test runs in the worktree; the test repository is made under the checker's TMP. The change is not a sequence item.

### execute-now-or-hold · execution
of: entry 1
- **Result**: pass. Execute now: the meaning was approved with "Approve", with no "plan only" and no unmet dependency.

---

# 4 · evidence · change.execute / pending

entry: 4
kind: evidence
record: change-ledger
change: dispatch-large-diff
action: change.execute
route: tasks done
date: 2026-12-02
session: 90ece5b9-c514-4e5e-bb62-89e602b6a21d
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done
authority: none needed
base: f1ae600e30f7f1d0100a15980081bf47049ae452
summary: task 1.1 done: Both git `spawnSync` calls in `.openspec-kit/bin/lib/dispatch.mjs` (the local `git` helper and the `cat-file blob` read
task: 1.1
outcome: done

## Number
none

## Claim
Both git `spawnSync` calls in `.openspec-kit/bin/lib/dispatch.mjs` (the local `git` helper and the `cat-file blob` read in `materialize`) carry `maxBuffer: 1 << 28`; nothing else changed.

## Command or observation
`grep -c "maxBuffer: 1 << 28" .openspec-kit/bin/lib/dispatch.mjs`; `git diff -- .openspec-kit/bin/lib/dispatch.mjs`.

## Result
passed: grep prints 2, and the diff touches only those two calls.

## Path or commit
.openspec-kit/bin/lib/dispatch.mjs

## Verification
pass: the proof named by task 1.1 gives 2, as expected.

---

# 5 · evidence · change.execute / pending

entry: 5
kind: evidence
record: change-ledger
change: dispatch-large-diff
action: change.execute
route: tasks done
date: 2026-12-02
session: 90ece5b9-c514-4e5e-bb62-89e602b6a21d
source: task 1.2 of tasks.md, its proof and the delivered work
purpose: record task 1.2 as done
authority: none needed
base: f1ae600e30f7f1d0100a15980081bf47049ae452
summary: task 1.2 done: A delivery review whose diff exceeds 1 MiB has its full diff written by `materialize`; a check in `check-session.mjs` gr
task: 1.2
outcome: done

## Number
done item 1, done item 2

## Claim
A delivery review whose diff exceeds 1 MiB has its full diff written by `materialize`; a check in `check-session.mjs` group 20 protects this.

## Command or observation
1. `node .openspec-kit/bin/check-all.mjs session:20`, run with the new case before task 1.1's edit.
2. The same command after the edit.
3. `node .openspec-kit/bin/check-all.mjs --changed`.

## Result
passed.
1. Before the edit the new case failed with "records-unwritten (blocked): the diff from … cannot be made". That is the reported defect, reproduced on a diff of about 1.5 MB.
2. After the edit `session:20` passes: the diff file equals `git diff base delivery` byte for byte, at more than 1,048,576 bytes.
3. `--changed` passed with no failures in 339.8 s.

## Path or commit
.openspec-kit/bin/check-session.mjs

## Limitation
The `--changed` run reported timing overruns in the parallel set: session:20 took 5.7 s against a 5 s budget, and six other groups this change does not touch also ran over. These are timing notes, not failures. The new case adds about 1 s to group 20 for the 1.5 MB commit and diff.

## Verification
pass: both proof commands named by task 1.2 pass, and the case was seen failing before the fix.

---

# 6 · evidence · change.execute / pending

entry: 6
kind: evidence
record: change-ledger
change: dispatch-large-diff
action: change.execute
route: tasks done
date: 2026-12-02
session: 90ece5b9-c514-4e5e-bb62-89e602b6a21d
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done
authority: none needed
base: f1ae600e30f7f1d0100a15980081bf47049ae452
summary: task 2.1 done: Done item 3 is the owner's observation after this change merges: `./osgk reviewer-dispatch decision-point-tests`, run in
task: 2.1
outcome: done

## Number
done item 3

## Claim
Done item 3 is the owner's observation after this change merges: `./osgk reviewer-dispatch decision-point-tests`, run in that change's worktree, no longer refuses `records-unwritten` for its 1,985,116-byte diff.

## Command or observation
Recorded as a pending owner observation; it can only be seen once the fix is on the default branch.

## Result
not applicable until the merge: pending owner observation. Task 1.2 already shows the same mechanism working on a 1.5 MB diff.

## Path or commit
none

## Verification
pass: this entry names the observation, and that it stays pending until the merge.

---

# 7 · evidence · change.execute / pending

entry: 7
kind: evidence
record: change-ledger
change: dispatch-large-diff
action: change.execute
route: tasks done
date: 2026-12-02
session: 90ece5b9-c514-4e5e-bb62-89e602b6a21d
source: the staged delivery: dispatch.mjs and check-session.mjs
purpose: the tests run before the delivery commit
authority: none needed
base: f1ae600e30f7f1d0100a15980081bf47049ae452
summary: session:20 and --changed pass on the staged delivery
task: none
outcome: done

## Number
none

## Claim
The tests that cover what changed pass on the staged delivery.

## Command or observation
1. `node .openspec-kit/bin/check-all.mjs session:20`
2. `node .openspec-kit/bin/check-all.mjs --changed`

## Result
passed.
1. `session:20` passed in 4.7 s.
2. `--changed` passed with no failures in 339.8 s. Both ran on the same content that is now staged; nothing changed after the runs except ledger and tasks records.

## Limitation
Timing overruns in the parallel set, as entry 5 records. These are timing notes, not failures.

## Verification
pass

---

# 8 · review · review.delivery / pending

entry: 8
kind: review
record: change-ledger
change: dispatch-large-diff
action: review.delivery
route: delivery passed
date: 2026-12-02
session: 90ece5b9-c514-4e5e-bb62-89e602b6a21d
source: the delivery f11933343..a1fc602db
purpose: gate review of the delivery before completion
authority: meaning approved: "Approve"
base: f1ae600e30f7f1d0100a15980081bf47049ae452
summary: Delivery passed at Verification rigor: two maxBuffer options and one focused check; done items 1–2 evidenced, 3 pending the owner.
subject: implementation
coverage: new
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: entries 4–7

## Coverage and rigor
Coverage new: this is the first complete delivery. Rigor Verification: two option values on two git calls in one module, reversible, and directly proved by a focused check that was seen failing before the fix and passing after it.
reviewed commit: a1fc602dbdb7207e7cc6de5e5dad96b98cf3317a
baseline: f1193334357a082ecbaa9a2b4b3c90f4d8376e99

## Isolation
Not isolated: at Verification rigor, review.isolation gives no isolated review. This planner session executed the delivery (a simple change), so this review was not independent.

## Lines

### review-delivery · implementation against tasks and design
of: entries 4–7
- **Result**: pass at a1fc602db, against tasks 1.1–1.2 and design decisions 1–3. The diff of `dispatch.mjs` is exactly the two `maxBuffer: 1 << 28` options. The new group-20 case uses a temporary repository under the checker's `root`, which is inside TMP and cleaned up there. No spec delta, which matches "Specification impact: none". No large test.

### documents-match-plan · documentation
of: change › tasks v1
- **Result**: pass at a1fc602db. The plan says no document changes, and none were delivered.

### outcome-evidenced · done items
of: idea › intent v1, entries 5–7
- **Result**: pass at a1fc602db.
  - Done items 1 and 2: entry 5 shows the check fails with `records-unwritten` before the fix and passes after it, with a byte-identical diff over 1 MiB. `--changed` also passed.
  - Done item 3: the owner observes it after the merge (entry 6), pending.
  - Nothing was overbuilt. The timing overruns in entry 5 are notes, not failures.

---

# 9 · acceptance · change.complete / pending

entry: 9
kind: acceptance
record: change-ledger
change: dispatch-large-diff
action: change.complete
route: archived
date: 2026-12-02
session: 90ece5b9-c514-4e5e-bb62-89e602b6a21d
source: delivery review entry 8 and evidence entries 4–7
purpose: the owner's acceptance and approval of completion
authority: "Yes"
base: f1ae600e30f7f1d0100a15980081bf47049ae452
summary: Done items 1–2 accepted on evidence; 3 pending the owner's observation after the merge; completion approved.
of: review 8; evidence 4, 7
approved: yes
realized: not asked
local-only-grant: not asked
pre-integration-check: not waived

## Accepted
1. Done item 1: accepted on the evidence of entry 5 (the check fails before the fix and passes after it, with a byte-identical diff over 1 MiB) and entry 7.
2. Done item 2: accepted on the evidence of entry 5: the new case in group 20.
3. Done item 3: the owner observes it after the merge (entry 6). It is pending, not yet observed: `./osgk reviewer-dispatch decision-point-tests` in that change's worktree.

The review (entry 8) was not independent: the session that executed the change reviewed it, at Verification rigor.

## Delivery commit
a1fc602dbdb7207e7cc6de5e5dad96b98cf3317a, review entry 8

## Approval
"Yes": to the acceptance ask, which covered the archive, one merge into main, removal of the change branch and its worktree, and no publication (not built). It also answered the cleanup list as recommended: drop the proposed idea progress-control-panel, and close this planner session once the cleanup has reported.

## Realized
Not asked: the change is not a sequence item.

---

# 10 · completion · change.complete / pending

entry: 10
kind: completion
record: change-ledger
change: dispatch-large-diff
action: change.complete
route: archived
date: 2026-12-02
session: a96ad371-89f2-4efa-bb86-ea7797ed1c44
source: the step outputs of change.complete for change dispatch-large-diff
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 9
base: ee0672ccfd0f8234a24a55321c7424e61a0f8ff8
summary: change dispatch-large-diff archived at openspec/changes/archive/2026-12-02-dispatch-large-diff; pre-integration check: reused from 2da19fe0bb089b81e1acb5b42bbaa0410b2fd7e9, on the integrated tree 2da19fe0bb089b81e1acb5b42bbaa0410b2fd7e9 (identical-tree)
pending: 1

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change dispatch-large-diff; branch change/dispatch-large-diff; tip at entry ee0672ccfd0f8234a24a55321c7424e61a0f8ff8. Delivery commit accepted: a1fc602dbdb7207e7cc6de5e5dad96b98cf3317a (review.delivery entry 8). Default tip read for the practice archive: 06dd45c4579c0f4dc97bf5b99aa4e707816b25e4; for the last pre-integration check: 06dd45c4579c0f4dc97bf5b99aa4e707816b25e4.

## Practice archive and corrections
Practice archive: passed at ee0672ccfd0f8234a24a55321c7424e61a0f8ff8 on the default 06dd45c4579c0f4dc97bf5b99aa4e707816b25e4; archive path openspec/changes/archive/2026-12-02-dispatch-large-diff; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/dispatch-large-diff/practice.json. Corrections: none.

## Archive
Archived at openspec/changes/archive/2026-12-02-dispatch-large-diff. Synchronized specs: none (the change has no spec deltas; specs updated: false); the comparison with the practice archive's saved digests passed. Links: verified from the archived location (1 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree 2da19fe0bb089b81e1acb5b42bbaa0410b2fd7e9 (default declaration: pass). Integrated tree 2da19fe0bb089b81e1acb5b42bbaa0410b2fd7e9 (checked tree 2da19fe0bb089b81e1acb5b42bbaa0410b2fd7e9): pre-integration check: reused from 2da19fe0bb089b81e1acb5b42bbaa0410b2fd7e9, on the integrated tree 2da19fe0bb089b81e1acb5b42bbaa0410b2fd7e9 (identical-tree). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at 06dd45c4579c0f4dc97bf5b99aa4e707816b25e4; mode: publishing.

## Success measures
1. Success 1: no delivery review is refused because its diff is too large — confirmed: at completion, and in real use
   pending: at completion the dispatch test over 1 MiB of git output passed in the pre-integration check (tree 2da19fe0bb08); real use is read when the delivery review of decision-point-tests dispatches without a too-large-diff refusal (done item 3, the owner's observation), and is then confirmed or reopened.
(the measures are listed by change.complete; write each result)

## Recovery
Not applicable.
