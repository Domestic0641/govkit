# Change ledger · change execution-guards-own-workers · `openspec/changes/execution-guards-own-workers/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: execution-guards-own-workers
action: change.propose
route: meaning written
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: idea unit-guard-scope at ideas 24918c585
purpose: record where this change came from
authority: owner: "approve."
base: acfc9a66f5ea82a7c14b02c6954304d56d5b4c8b
summary: single change from idea unit-guard-scope
idea: unit-guard-scope
item: none

## Idea
unit-guard-scope at `ideas` commit 24918c585: intent v1, research report 3, sequencing decision entry 2.

## Roadmap item
none (single change; idea-ledger sequencing decision entry 2).
Planning only: none

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: execution-guards-own-workers
action: change.write
route: plan written
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: proposal, design at 52ef3e9db; tasks.md draft; idea › intent v1
purpose: self-check the plan's fidelity and that the meaning holds
authority: none needed
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: plan faithful; meaning holds
subject: specs and tasks
coverage: new
rigor: Verification
result: pass
execution-approved: yes
of: change › tasks v1

## Coverage and rigor
Reviewed: tasks.md draft over approval commit 52ef3e9db; no baseline (new). Verification: narrow, reversible, directly provable by fixtures. Round 1.
reviewed commit: 52ef3e9db

## Isolation
none (self-check of change.write).

## Lines
### plan-documentation · documentation decision
of: change › design
- **Step and product**: plan-documentation; two wording edits in framework.md, written in task 2.1; no draft needed.
- **Reference**: design "Documentation result".
- **Result**: pass

### write-plan · specs and tasks
of: change › tasks v1
- **Step and product**: write-plan; tasks 1.1–3.2.
- **Reference**: proposal, design decisions 1–3, intent done items 1–4.
- **Result**: pass. All five guards in task 1.1; fail-closed case (c); done 1, 2, 4 by task 3.1, done 3 by a read-only check in task 3.2 (observed by the owner after landing as well, per the intent); skip_specs matches "Specification impact: none".

### review-plan-fidelity · a sound plan
of: change › tasks v1
- **Step and product**: list (a)–(e).
- **Reference**: write-plan list.
- **Result**: pass

### meaning-still-holds
of: change › design
- **Step and product**: meaning check.
- **Reference**: proposal and design.
- **Result**: pass (yes).

## Limitations
Fixture details in check-execute.mjs left to the executor within task 1.1's named cases.

---

# 3 · review · review.planning / pending

entry: 3
kind: review
record: change-ledger
change: execution-guards-own-workers
action: review.planning
route: plan passed
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: chain at plan commit e19ffecaa
purpose: review the planning chain before execution
authority: owner: "approve." (meaning, change.propose)
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: plan passes; execute now, here (simple change)
subject: intent, research, proposal and design, specs and tasks
coverage: new
rigor: Verification
result: pass
execution-approved: yes
of: idea › intent v1, research › report 3, change › tasks v1, entry 2

## Coverage and rigor
Coverage new (no earlier review disposition). Rigor Verification: a narrow, reversible filter on five call sites in kit code, fully provable by fixtures; no spec change, local effects only, no credible alternative left open (design decision 1). Round 1.
reviewed commit: e19ffecaa3c1d1e4682ce6961509cd4aee7674b9

## Isolation
None: at Verification rigor review.isolation gives no isolated review, so this is a simple change and execution runs in this planner session; the delivery review by this session will not be independent, and its entry will say so.

## Lines
### objective-sound · intent v1
of: idea › intent v1
- **Step and product**: objective-sound; the intent at bd05f37b7.
- **Reference**: idea summaries, active changes, proposed ideas.
- **Result**: pass. Unique; overlap with change-measurement-report and kit-upgrade-and-release-bundle is file-level only and managed by landing first; the one proposed idea was taken in; done items observable.

### research-settled · report 3
of: research › report 3
- **Step and product**: research-settled; both questions.
- **Reference**: intent open questions 1–2.
- **Result**: pass. Call sites re-read at their locators in this worktree; label readability shown for one closed worker, and the design fails closed for unreadable labels, so nothing rests on the limit.

### solution-follows · proposal and design
of: change › proposal, change › design
- **Step and product**: solution-follows at 52ef3e9db (unchanged since approval).
- **Reference**: intent, report 3.
- **Result**: pass. Simpler baseline (one guard only) compared and rejected with reason; tagging in findSessions rejected with reason.

### done-items-reached · tasks
of: change › tasks v1
- **Step and product**: done-items-reached.
- **Reference**: intent done items 1–4.
- **Result**: pass. Done 1–2 by task 1.1 cases; done 3 by task 3.2's read-only check against the real change (owner also sees it when change-measurement-report resumes); done 4 by tasks 1.1 and 3.1.

### plan-faithful · tasks
of: change › tasks v1, entry 2
- **Step and product**: plan-faithful.
- **Reference**: proposal, design, skip_specs.
- **Result**: pass. All five guards named with locations; framework wording given verbatim; no large test; execution direction none, consistent with the records. This is the planner checking its own plan.

### envelope-and-sequence · effects
of: change › design
- **Step and product**: envelope-and-sequence.
- **Reference**: design Effect envelope.
- **Result**: pass. Task 3.2 only reads another worktree and the session store; all writes inside owned paths; local only.

### execute-now-or-hold · execute now or hold
of: entry 3
- **Step and product**: execute-now-or-hold.
- **Reference**: owner's "approve." at change.propose; no "plan only".
- **Result**: pass (execute now).

## Limitations
Not independent (same session); acceptable at Verification rigor per review.isolation.

---

# 4 · evidence · change.execute / pending

entry: 4
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: blocked
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done, with its verification
authority: none needed
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: task 1.1 done: `ownSessions` drops sessions whose label target is another target. The five guards apply it: unitFileMissing, executionB
task: 1.1
outcome: done

## Number
Done items 1 and 2 (cases a–c); done item 4 in part (unitTakenCheck filtered).

## Claim
`ownSessions` drops sessions whose label target is another target. The five guards apply it: unitFileMissing, executionBlock, unitTakenCheck, the `--done` apart lookup, and execution-stop (live list and refind). Idea workers are no longer refused, closed or listed. Change workers and unlabelled workers still are.

## Command or observation
`node .openspec-kit/bin/check-execute.mjs` (whole file). Control run: the filter body temporarily replaced with `return sessions;`, then restored.

## Result
Passed: 19 case groups, 0 problems, 42.1 s; group 17 is unchanged and passes. Control: group 19 failed with 5 problems, including (a) and (b) naming `unit baseline-measurement (worker session w-idea)`. That is the reported blocker, so the cases detect it. Supported within the fixture conditions.

## Path or commit
none (code in `.openspec-kit/bin/lib/execute.mjs`, `action.mjs`, `lib/execution-stop.mjs`, `check-execute.mjs`)

## Limitation
Case (d) covers execution-stop through `executionStop` with an idea worker as the only live session. The refind path is covered by the same filter call but has no separate case.

## Verification
pass: all of cases (a)–(e) are present and pass, the control shows they fail without the fix, and group 17 passes unchanged.

---

# 5 · evidence · change.execute / pending

entry: 5
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: blocked
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: task 3.2 of tasks.md, its proof and the delivered work
purpose: record task 3.2 as done, with its verification
authority: none needed
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: task 3.2 done: With this kit, the unit guards of `tasks done` no longer refuse change-measurement-report for the idea worker 34ecf500 (
task: 3.2
outcome: done

## Number
Done item 3 (change-measurement-report gets past `tasks done`), checked read-only before integration; the owner sees the live result when that change resumes.

## Claim
With this kit, the unit guards of `tasks done` no longer refuse change-measurement-report for the idea worker 34ecf500 (label target `idea action-framework`, unit baseline-measurement).

## Command or observation
`node openspec/changes/execution-guards-own-workers/evidence/cmr-tasks-done.mjs`. `git status --porcelain` in the change-measurement-report worktree was hashed before and after; both hashes were d82dc83c…, so nothing was written.

## Result
Passed for the unit guards. `findSessions` returns 4 sessions, including the idea worker 34ecf500. `tasksDoneCheck` no longer returns `unit-file-missing` or `unit-taken-by-caller`; it reaches the next check, `no-tests-entry (retry-safe)`. That check belongs to change-measurement-report's own remaining step: drafting its tests entry before `tasks done`. Supported within this read-only run.

## Path or commit
`evidence/cmr-tasks-done.mjs`: the read-only script. `evidence/cmr-tasks-done.txt`: its output, showing the four sessions and the result.

## Limitation
The run used this worktree's kit, not change-measurement-report's own copy after the merge. Whether the full `tasks done` route goes through there also depends on that change's tests entry and its later checks, which this change does not touch.

## Verification
pass: the script matches task 3.2 and writes nothing; the output shows the blocker cause is gone.

---

# 6 · evidence · change.execute / pending

entry: 6
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: blocked
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done, with its verification
authority: none needed
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: task 3.1 done: Done 1 (an idea worker no longer refuses) and done 2 (a change's own worker with a missing unit is still refused) are sh
task: 3.1
outcome: done

## Number
Done items 1, 2 and 4.

## Claim
Done 1 (an idea worker no longer refuses) and done 2 (a change's own worker with a missing unit is still refused) are shown by task 1.1, cases (a)–(c), in evidence entry 4. Done 4 (the other callers): `unitTakenCheck`, the `--done` lookup, `executionBlock` and execution-stop are filtered (entry 4). Reviewer dispatch is not affected, because it does not call `findSessions`.

## Command or observation
`grep -c findSessions .openspec-kit/bin/reviewer-dispatch.mjs .openspec-kit/bin/lib/dispatch.mjs`

## Result
Passed: the grep prints `reviewer-dispatch.mjs:0` and `lib/dispatch.mjs:0`. Entry 4 records cases (a)–(e) passing, and a control run in which they fail without the filter.

## Path or commit
none

## Limitation
Done 3 is in entry 3.2's evidence, not here.

## Verification
pass: the mapping cites entry 4 and the grep output.

---

# 7 · evidence · change.execute / pending

entry: 7
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: blocked
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: framework.md, card-weight.md, trace/table/actions.md
purpose: apply task 2.1's verbatim wording
authority: owner: "approve."
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: wording applied; check-framework fails: change.execute card 8 bytes over its 75,000 limit
task: 2.1
outcome: blocked

## Number
none (task 2.1 is a kit-text clarification)

## Claim
Task 2.1's two wording edits and its appended sentence, applied verbatim, pass `check-framework.mjs`.

## Command or observation
I applied the three edits to `.openspec-kit/framework.md`. `grep -c "worker session of this change"` prints 2. Then I ran `node .openspec-kit/bin/check-framework.mjs`. The same check passes with the edits stashed (0 FAIL).

## Result
Not verified; blocked. Two checks failed:
1. Placement tables: `trace/table/actions.md` holds the old sentence verbatim. This is an in-method fixture correction (one `sed` line). It was applied, then restored, because its path is not in the plan's files.
2. Budget: "change.execute: the card is 75008 bytes, over its limit of 75000". Before this change the card was 74,993 bytes, only 7 under the limit, and the plan's verbatim " of this change" adds 15.

Fitting the card would need one of three things:
- (a) different wording than task 2.1 fixes verbatim, which also changes its grep proof;
- (b) cutting other approved text on the change.execute card;
- (c) raising the card's limit in `docs/card-weight.md`, which was set by change `adopt-outcome-cards`.

All three go beyond the plan, so this is a false plan assumption.
Question for the owner (asked by planner session dfd97211): which way? My recommendation is (a): put the clarification only in the execution-stop paragraph, which is not on the change.execute card, and leave the `tasks done` bullet unchanged. That bullet's behaviour is already narrowed by the code. Option (a) also needs `trace/table/actions.md` added to the plan's files only if that bullet's wording changes.

## Path or commit
none. The framework.md edits are left uncommitted in the worktree. `trace/table/actions.md` was restored.

## Limitation
The other check-framework results were not affected; only these two FAIL lines differ from the stashed run.

## Verification
blocked: proof not met (check-framework fails on the card budget).

---

# 8 · review disposition · review.dispose / pending

entry: 8
kind: review disposition
record: change-ledger
change: execution-guards-own-workers
action: review.dispose
route: revise meaning
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: blocker entry 7; proposal, design, tasks 2.1, card-weight.md
purpose: dispose of the card-budget blocker on task 2.1
authority: none needed
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: accepted: the approved doc wording does not fit change.execute's card budget; reaches meaning
of: blocker 7
reach: meaning
coverage: bounded
round: 2 of the current count; stopped at the limit: no

## Round
Round 1. The count was opened by the first review (planning review, entry 3). The limit was not reached.

## Lines
### Blocker 7 · task 2.1 card budget
of: blocker 7
- **Source**: change.execute, step plan-executable (task 2.1).
- **Assessment**: Verified. Rerunning check-framework with the edits stashed gives 0 FAIL. With the edits applied it gives 2 FAIL:
  - The trace table `trace/table/actions.md` holds the old sentence. This needs a one-line synchronized edit.
  - The change.execute card is 75,008 bytes against a limit of 75,000 (`docs/card-weight.md`, set by change adopt-outcome-cards); it was 74,993 before the edit.

  The proposal and the design's Documentation result both fix the wording "a worker session of this change" in the `tasks done` text, and that text is on the change.execute card. Any fit therefore needs one of three things:
  - (a) leave the `tasks done` bullet unchanged and clarify only the execution-stop paragraph, which is not on that card. The bullet's behaviour is still narrowed by the code; the risk is a reader assuming idea workers count there.
  - (b) trim other approved change.execute card text by at least 8 bytes.
  - (c) raise the change.execute limit, a budget rule another change set.

  Nothing else is affected: tasks 1.1, 3.1 and 3.2 (the code, the proofs and done items 1–4) stand.
- **Disposition**: accepted.
- **Class and reach**: substance; meaning (the approved documentation result changes in every option). Addressed to change.propose. Recommended realization: (a), with the trace table added to the plan only if the bullet changes.
- **Affected surfaces and authority**: `.openspec-kit/framework.md` (the change.execute bullet and the execution-stop paragraph), `.openspec-kit/trace/table/actions.md`, possibly `.openspec-kit/docs/card-weight.md` (c), design Documentation result, proposal line 11, tasks 2.1. Needs the owner's approval at change.propose.
- **Sequence impact**: none; single-change idea.

## Owner direction
none

## Route
revise meaning → change.propose: the earliest layer reached is the approved documentation result. Coverage is bounded: only task 2.1 and the documentation sentences change. No live execution: no executor or worker sessions of this change exist; the planner ran it here. No other open lines.

## Limitations
Option (b) was not explored in detail (which sentences to trim).

---

# 9 · review · change.propose / pending

entry: 9
kind: review
record: change-ledger
change: execution-guards-own-workers
action: change.propose
route: meaning written
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: disposition entry 8; proposal, design
purpose: apply the meaning correction the owner chose
authority: owner: "C"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: option (c) applied: change.execute limit to 76,000; two paths added
subject: proposal and design
coverage: bounded
rigor: Verification
result: corrected
execution-approved: yes
of: entry 8

## Coverage and rigor
Bounded: one documentation decision and two paths. Verification rigor. Round 1.
reviewed commit: 20b9b925e09028ac99c6fb442da6717bf296c360

## Isolation
none (self-check).

## Lines
### Incoming item · Blocker 7 · task 2.1 card budget
of: change-ledger entry 7 (blocker), disposition entry 8
- **Step and product**: write-meaning; proposal and design.
- **Reference**: owner's answer "C".
- **Result**: corrected, applied. Design decision 3 now raises the change.execute limit to 76,000; `docs/card-weight.md` and `trace/table/actions.md` are added to the files; the owner's answer is recorded. Attempt 1.

## Limitations
none

---

# 10 · review · change.write / pending

entry: 10
kind: review
record: change-ledger
change: execution-guards-own-workers
action: change.write
route: plan written
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: tasks.md, proposal and design at 577df9d08
purpose: self-check the revised task 2.1
authority: owner: "C"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: task 2.1 revised for option (c); plan coherent; meaning holds
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: change › tasks v2

## Coverage and rigor
Bounded: only unticked task 2.1 changed; ticked tasks 1.1, 3.1 and 3.2 are untouched and their proofs are still valid. Verification rigor. Round 1 of the count opened by the owner's "C".
reviewed commit: 577df9d080f3d197ca3f4efaa437b00a760926a1

## Isolation
none (self-check).

## Lines
### review-plan-fidelity · tasks v2
of: change › tasks v2
- **Step and product**: review-plan-fidelity; task 2.1.
- **Reference**: design decision 3, the files list, the proof (check-framework passes; grep count 2).
- **Result**: pass. Task 2.1 now covers framework.md, the synchronized trace sentence and both card-weight limit rows plus one note. With 15 bytes added the card is 75,008, which is under 76,000, so the proof is satisfiable.

### meaning-still-holds
of: change › design
- **Step and product**: meaning-still-holds.
- **Reference**: proposal and design at 577df9d08.
- **Result**: pass.

## Limitations
none

---

# 11 · review · review.planning / pending

entry: 11
kind: review
record: change-ledger
change: execution-guards-own-workers
action: review.planning
route: plan passed
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: chain at plan commit 2c47689b5
purpose: bounded recheck of the corrected meaning and plan
authority: owner: "C"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: corrected plan passes; execute now, here
subject: proposal and design, specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: change › tasks v2, entries 8–10

## Coverage and rigor
Bounded (set by disposition entry 8): only the documentation decision, design decision 3, two added paths and task 2.1 changed. The objective, research and tasks 1.1, 3.1 and 3.2 are not invalidated. Verification rigor: one limit value, reversible. Round 1 of the count opened by the owner's "C".
reviewed commit: 2c47689b5dc2621f3d846a75a06f9f74853c99f9

## Isolation
None: Verification rigor, a bounded correction, reviewed in context.

## Lines
### objective-sound · intent v1
of: idea › intent v1
- **Step and product**: objective-sound; unchanged.
- **Reference**: entry 3.
- **Result**: pass (not invalidated).

### research-settled · report 3
of: research › report 3
- **Step and product**: research-settled; unchanged.
- **Reference**: entry 3.
- **Result**: pass (not invalidated).

### solution-follows · design decision 3
of: change › design
- **Step and product**: solution-follows; decision 3 at 577df9d08.
- **Reference**: owner's "C"; disposition entry 8 options.
- **Result**: pass. The rejected options are stated. 76,000 is the next whole kilobyte, so it is the smallest raise.

### done-items-reached · tasks v2
of: change › tasks v2
- **Step and product**: done-items-reached.
- **Reference**: intent done items 1–4.
- **Result**: pass. The mapping is unchanged; task 2.1 carries no done item.

### plan-faithful · task 2.1
of: change › tasks v2
- **Step and product**: plan-faithful; task 2.1.
- **Reference**: design files list and decision 3.
- **Result**: pass. The task covers framework.md, the trace sentence, both limit rows and the note; the proof is satisfiable (75,008 is under 76,000). This is the planner checking its own plan.

### envelope-and-sequence · effects
of: change › design
- **Step and product**: envelope-and-sequence.
- **Reference**: Effect envelope.
- **Result**: pass. Local only.

### execute-now-or-hold · execute now
of: entry 11
- **Step and product**: execute-now-or-hold.
- **Reference**: owner's "C" approving the corrected meaning; no "plan only".
- **Result**: pass (execute now).

## Limitations
Not independent (same session); allowed at Verification rigor.

---

# 12 · evidence · change.execute / pending

entry: 12
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: tasks done
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done, with its verification
authority: none needed
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: task 2.1 done: The kit text says "a worker session of this change" in both guard descriptions and that the parent idea's sessions are n
task: 2.1
outcome: done

## Number
none (a kit-text clarification and its budget)

## Claim
The kit text says "a worker session of this change" in both guard descriptions and that the parent idea's sessions are never closed or checked. The trace table's synchronized sentence matches. The change.execute limit is 76,000 in both card-weight tables, with the note.

## Command or observation
`grep -c "worker session of this change" .openspec-kit/framework.md` and `node .openspec-kit/bin/check-framework.mjs`

## Result
Passed: the grep prints 2 and check-framework exits 0 with no FAIL. This supersedes blocker entry 7, whose failed run (budget 75,008 over 75,000; trace sentence mismatch) is kept unchanged there. The framework.md wording was committed at 1395fb456 and is unchanged since.

## Path or commit
`.openspec-kit/trace/table/actions.md`: the synchronized sentence. `.openspec-kit/docs/card-weight.md`: the two limit rows and the note.

## Limitation
none

## Verification
pass: all of the task's edits are present verbatim and its proof holds.

---

# 13 · evidence · change.execute / pending

entry: 13
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: tasks done
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: the staged delivery
purpose: the tests run before the delivery commit
authority: none needed
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: check-execute, check-framework, check-actions: 0 problems
task: none
outcome: done

## Number
none

## Claim
The targeted checkers that cover the changed files pass on the staged delivery.

## Command or observation
With the delivery staged (`git add -A .openspec-kit`):
- `node .openspec-kit/bin/check-execute.mjs`
- `node .openspec-kit/bin/check-framework.mjs`
- `node .openspec-kit/bin/check-actions.mjs`

## Result
Passed:
- check-execute: 19 case groups, 0 problems, 48.1 s.
- check-framework: exit 0, no FAIL.
- check-actions: exit 0, 0 problems; its run exceeded 120 s.

The full pre-integration check was not run here; change.complete runs it.

## Path or commit
none

## Limitation
check-session.mjs was not run: `session.mjs` is unchanged, and none of the changed functions are in it.

## Verification
pass

---

# 14 · evidence · change.execute / pending

entry: 14
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: blocked
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: review.delivery admission at 5b75306c7; .openspec-kit/bin/lib/git-changes.mjs
purpose: record the kit defect that stops review.delivery, and the owner's choice
authority: owner: "B"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: review.delivery refuses baseline-unreadable: routeCommits reads main's history; owner chose to fold the fix into this change
task: none
outcome: blocked

## Number
none

## Claim
review.delivery cannot start for this change because of a defect in the governing kit.

## Command or observation
`./osgk review.delivery` after the `tasks done` commit 5b75306c7 refuses `baseline-unreadable (stop)`. `routeCommits(repo, name)` in `.openspec-kit/bin/lib/git-changes.mjs` runs `git log --reverse` over all of `refs/heads/change/<name>`, including history from main. Its first `review.planning` / `plan passed` commit is 5edb1d783, which belongs to the merged change guard-uncommitted-work (merge 812544ba2, this branch's merge base). That commit holds no ledger for this change, so `parseRecord('')` throws. This branch's own plan passed commit is 035f5e0bc, and its ledger parses (3 entries).

## Result
Blocked. Every change branched from main after 812544ba2 hits the same refusal, change-measurement-report included. Under build.kit-fixes this would be a separate change, but the owner chose, by answering "B" to the options (a) separate fix first and (b) fold it into this change, to fold the fix into this change. Needed: review.dispose routes it to change.propose ("revise meaning") to add the fix (limit `routeCommits` to this branch's own route commits, for example those after the merge base with main or whose `Osgk-Target` names this change) to the proposal, design and plan.

## Path or commit
none

## Limitation
Other callers of `routeCommits` were not checked for the same exposure; the revised plan should cover them.

## Verification
not verified: blocked before review.delivery.

---

# 15 · review disposition · review.dispose / pending

entry: 15
kind: review disposition
record: change-ledger
change: execution-guards-own-workers
action: review.dispose
route: revise meaning
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: blocker entry 14; git-changes.mjs at b8ab1e816
purpose: dispose the review.delivery admission blocker
authority: owner: "B"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: accepted: routeCommits reads main's history; fold the fix in; reaches meaning
of: blocker 14
reach: meaning
coverage: bounded
round: 2 of the current count; stopped at the limit: no

## Round
Round 2 of the current count, which entry 8 opened (the count as the round check reads it). The owner's "B" chose this correction. Limit not reached.

## Lines
### blocker 14 · review.delivery admission
of: blocker 14
- **Source**: change.execute, after `tasks done`; the review.delivery command's refusal `baseline-unreadable (stop)`.
- **Assessment**: Verified. `routeCommits` in `.openspec-kit/bin/lib/git-changes.mjs` lists every Osgk-From commit reachable from `change/<name>`, main's included, so `reviewBaseline` takes 5edb1d783 (guard-uncommitted-work's plan passed) as this change's first plan passed and finds no ledger there. This branch's own plan passed is 035f5e0bc. The defect is the same family as the objective (guards reading another target's records) and the fix is small: count only route commits that name this change (`Osgk-Target: change/<name>`), or those after the merge base. It affects every other caller of `routeCommits`, which the plan must check. No requirement, permission or effect envelope widens beyond local kit edits.
- **Disposition**: accepted.
- **Class and reach**: substance; meaning; change.propose. The proposal, design (files and decisions) and plan gain the routeCommits fix, a check-execute or check-actions case proving it, and the callers' check.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/git-changes.mjs`, its callers, one checker case; proposal.md, design.md, tasks.md. Authority: the owner's "B", to be confirmed at change.propose's stop.
- **Sequence impact**: none; a single-change idea. change-measurement-report gains the fix too once this lands.

## Owner direction
"B" (answer to the options (a) separate fix first, (b) fold it into this change), this session's latest owner message.

## Route
revise meaning → change.propose, the earliest layer reached. Coverage bounded: the objective and the delivered guard fix stand; the correction adds one related defect fix. No live execution to stop. No other open lines.

## Limitations
The other callers of `routeCommits` were not inspected here; change.propose and change.write establish them.

---

# 16 · review · change.propose / pending

entry: 16
kind: review
record: change-ledger
change: execution-guards-own-workers
action: change.propose
route: meaning written
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: disposition entry 15; proposal, design
purpose: apply the meaning correction the owner chose and approved
authority: owner: "B", then "Yes"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: routeCommits fix folded in: decision 5, git-changes.mjs added
subject: proposal and design
coverage: bounded
rigor: Verification
result: corrected
execution-approved: yes
of: entry 15

## Coverage and rigor
Bounded: one added decision, one goal and one path. Verification rigor. Round 2 of the current count.
reviewed commit: 48211004330922c4019cf6184cd21433003792e3

## Isolation
none (self-check).

## Lines
### Incoming item · blocker 14 · review.delivery admission
of: change-ledger entry 14 (blocker), disposition entry 15
- **Step and product**: write-meaning; proposal and design.
- **Reference**: owner's "B" and "Yes" to the presented version.
- **Result**: corrected, applied. Design decision 5 filters `routeCommits` by `Osgk-Target`; `.openspec-kit/bin/lib/git-changes.mjs` added to the files; a goal added; the owner's answers recorded. Attempt 1.

## Limitations
none

---

# 17 · review · change.write / pending

entry: 17
kind: review
record: change-ledger
change: execution-guards-own-workers
action: change.write
route: plan written
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: proposal and design at 3945606d4; tasks v2
purpose: self-check of tasks v3
authority: owner: "B", then "Yes"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: task 4.1 added for decision 5; plan coherent; meaning holds
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: change › tasks v3

## Coverage and rigor
Bounded: one added task (4.1), the owned-paths line and the Execution direction section. Ticked tasks 1.1–3.2 untouched. Verification rigor. Round 2 of the current count.
reviewed commit: 3945606d4dc2ca37db60f42c79a585110098bb2a

## Isolation
none (self-check).

## Lines
### review-plan-fidelity · tasks v3
of: change › tasks v3
- **Step and product**: review-plan-fidelity; tasks.md and design Execution direction.
- **Reference**: design decision 5, files list; intent done items.
- **Result**: pass. Task 4.1 carries decision 5 with all callers, a check-execute group with a control, and a live `review-baseline` observation; the owned-paths line now matches the design's files (card-weight.md and actions.md were missing from it, corrected). No done item changes; the done-item mapping in 3.1 and 3.2 stands.

### meaning-still-holds · decision 5
of: change › design
- **Step and product**: meaning-still-holds.
- **Reference**: approval commit 3945606d4.
- **Result**: pass. Spec impact stays none.

## Limitations
none

---

# 18 · review · review.planning / pending

entry: 18
kind: review
record: change-ledger
change: execution-guards-own-workers
action: review.planning
route: plan passed
date: 2026-11-30
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: chain at plan commit 56e39d385
purpose: bounded recheck of the route-commit correction
authority: owner: "B", then "Yes"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: corrected plan passes; execute now, here
subject: proposal and design, specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: change › tasks v3, entries 15–17

## Coverage and rigor
Bounded (set by disposition entry 15): design decision 5, one goal, one path, task 4.1 and the Execution direction section. Objective, research and tasks 1.1–3.2 not invalidated. Verification rigor: a small reversible filter, directly provable by a fixture. Round 2 of the current count.
reviewed commit: 56e39d3855355155ead810676462426ec0355d69

## Isolation
None: Verification rigor, a bounded correction, reviewed in context.

## Lines
### objective-sound · intent v1
of: idea › intent v1
- **Step and product**: objective-sound; unchanged.
- **Reference**: entry 11.
- **Result**: pass (not invalidated).

### research-settled · report 3
of: research › report 3
- **Step and product**: research-settled; the new defect was settled by direct inspection recorded in blocker entry 14.
- **Reference**: entry 14; `git-changes.mjs`.
- **Result**: pass.

### solution-follows · design decision 5
of: change › design
- **Step and product**: solution-follows; decision 5 at 3945606d4.
- **Reference**: owner's "B" and "Yes"; entry 15.
- **Result**: pass. The merge-base alternative is stated with why it was rejected. Note: design.md changed since approval only in its Execution direction section, which change.write owns.

### done-items-reached · tasks v3
of: change › tasks v3
- **Step and product**: done-items-reached.
- **Reference**: intent done items 1–4.
- **Result**: pass. Mapping unchanged; task 4.1 supports reaching review.delivery and carries no done item.

### plan-faithful · task 4.1
of: change › tasks v3
- **Step and product**: plan-faithful; task 4.1 and Execution direction.
- **Reference**: decision 5, files list.
- **Result**: pass. All callers named; the check-execute group is one focused case with a control; the owner's "B" is quoted in the Execution direction, citing entry 15. This is the planner checking its own plan.

### envelope-and-sequence · effects
of: change › design
- **Step and product**: envelope-and-sequence.
- **Reference**: Effect envelope.
- **Result**: pass. Local only.

### execute-now-or-hold · execute now
of: entry 18
- **Step and product**: execute-now-or-hold.
- **Reference**: approval at 3945606d4 ("Yes"); no "plan only".
- **Result**: pass (execute now).

## Limitations
Not independent (same session); allowed at Verification rigor.

---

# 19 · evidence · change.execute / pending

entry: 19
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: tasks done
date: 2026-12-01
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: task 4.1 of tasks.md, its proof and the delivered work
purpose: record task 4.1 as done, with its verification
authority: none needed
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: task 4.1 done: `routeCommits` keeps only commits whose `Osgk-Target` is `change/<name>`, so `reviewBaseline` and the plan-commit lookup
task: 4.1
outcome: done

## Number
none (supports reaching review.delivery; design decision 5)

## Claim
`routeCommits` keeps only commits whose `Osgk-Target` is `change/<name>`, so `reviewBaseline` and the plan-commit lookups in `execute.mjs` no longer see other changes' route commits merged in from main.

## Command or observation
1. `node .openspec-kit/bin/check-execute.mjs`
2. Control: filter replaced by `.filter(c => c.from)`, check-execute rerun, file restored from a copy (`git diff --stat` after: only the intended two files).
3. `node .openspec-kit/bin/review-baseline.mjs execution-guards-own-workers` (this worktree's kit; `./osgk` runs main's, which is not yet fixed and still refuses).

## Result
1. passed: 20 case groups, 0 problems, 39.2 s; new group 20 "route commits are the change's own" ok.
2. control failed as stated: group 20 (2 problems), (a) routeCommits listed the foreign plan-passed commit, (b) reviewBaseline threw reading a ledger that the foreign commit does not have. (c) held, as expected, because the lookup takes the newest plan.
3. passed: baseline e19ffecaa (first delivery), "the plan commit the earliest plan passed (035f5e0bc, entry 3) reviewed"; no `baseline-unreadable`. Supported within tested conditions.

## Path or commit
`.openspec-kit/bin/lib/git-changes.mjs`, `.openspec-kit/bin/check-execute.mjs`; no evidence/ files.

## Limitation
`./osgk review-baseline` itself (main's copy) stays refused until this change merges; the fix was proved with the worktree's own script.

## Verification
pass: the filter matches decision 5, every caller goes through `routeCommits`, the new group and its control behave as the task states, and the baseline is this change's own.

---

# 20 · evidence · change.execute / pending

entry: 20
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: tasks done
date: 2026-12-01
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: the staged delivery with task 4.1
purpose: tests run before the delivery commit
authority: owner: "B", then "Yes"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: check-execute, check-framework and check-actions pass
task: none
outcome: done

## Number
none

## Claim
The tests covering what changed pass on the staged delivery, including task 4.1.

## Command or observation
1. `node .openspec-kit/bin/check-execute.mjs`
2. `node .openspec-kit/bin/check-framework.mjs`
3. `node .openspec-kit/bin/check-actions.mjs` (about 3 minutes)

## Result
1. passed: 20 case groups, 0 problems, 39.2 s.
2. passed: 0 FAIL lines.
3. passed: exit 0, 0 problems.

## Path or commit
none

## Limitation
check-session was not run: no session code changed. The full pre-integration check is change.complete's.

## Verification
pass

---

# 21 · review · review.delivery / pending

entry: 21
kind: review
record: change-ledger
change: execution-guards-own-workers
action: review.delivery
route: delivery passed
date: 2026-12-01
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: delivery 3c1c3dafd against baseline e19ffecaa
purpose: first delivery review
authority: owner: "approve.", "C", "B", "Yes"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: delivery passes; done 1, 2, 4 by check, done 3 for the owner
subject: implementation
coverage: new
rigor: Verification
result: pass
execution-approved: yes
of: entries 4–6, 12, 13, 19, 20

## Coverage and rigor
Baseline e19ffecaa (the plan commit entry 3 reviewed); delivery commit 3c1c3dafd. Coverage new: the first review of a complete delivery (the run block's "bounded" is entry 15's plan-correction coverage, which does not carry to this first delivery review). Rigor Verification: small, local, reversible guard filters in the kit, each proved directly by focused check-execute groups with controls; no security or permission surface; no external effect. Round 1 of a new count.
reviewed commit: 3c1c3dafd2cf1d252ddee818b5d19aca17f46149

## Isolation
None: Verification rigor, so review.isolation gives no isolated review. This session executed the delivery (a simple change, in the planner session), so this review is not independent.

## Lines
### review-delivery · implementation against tasks and design
of: entries 4, 12, 19
- **Step and product**: review-delivery; the diff e19ffecaa..3c1c3dafd in action.mjs, execute.mjs, execution-stop.mjs, git-changes.mjs, check-execute.mjs.
- **Reference**: tasks 1.1 and 4.1, design decisions 1–5, specification impact none.
- **Result**: pass. `ownSessions` keeps unlabelled sessions (decision), is applied at each named call site (`unitFileMissing`, `executionBlock`, `unitTakenCheck`, `--done` apart lookup, `executionStop` live and refind). `routeCommits` filters on `Osgk-Target: change/<name>` and keeps its return shape, so every caller is covered without edits. No spec delta, consistent with "Specification impact: none"; no accepted requirement changed. Tests: groups 19 and 20 each name one claim and have a recorded control; no large test added. Follows the file's patterns.

### documents-match-plan · kit text, trace copy, card-weight
of: entry 12
- **Step and product**: documents-match-plan; framework.md (two sentences), trace/table/actions.md (synchronized copy), docs/card-weight.md (both rows and the note).
- **Reference**: task 2.1.
- **Result**: pass. The wording is exactly as planned; the synchronized trace copy matches; the card-weight note names its reason.

### outcome-evidenced · done items
of: entries 5, 6, 13, 19, 20
- **Step and product**: outcome-evidenced; the intent's done items.
- **Reference**: idea intent v1; evidence entries.
- **Result**: pass. Done 1 and done 2: group 19 cases (a)–(c), passed. Done 4: `unitTakenCheck` filtered; reviewer dispatch does not call `findSessions` (entry 5 grep). Done 3 (owner observes): entry 6's read-only check shows change-measurement-report now stops at `no-tests-entry`, no longer at `unit-file-missing`; the owner sees it after integration, when that change writes its own tests entry. Two kit defects found on the way are fixed by owner direction: decision 5 in this change, and route.mjs on main (DIRECT, 13c277859 and 90822adf0). The git-changes fix was also copied to main (DIRECT, 656a14463) so this review could start; merging this branch brings the same lines. No overbuild.

## Limitations
Not independent. check-session was not run (no session code changed). The project's pre-integration check is change.complete's.

---

# 22 · acceptance · change.complete / pending

entry: 22
kind: acceptance
record: change-ledger
change: execution-guards-own-workers
action: change.complete
route: blocked
date: 2026-12-01
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: delivery review entry 21 and its evidence
purpose: owner acceptance of the delivery
authority: owner: "Yes"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: accepted; completion approved
of: entry 21; entries 4, 6, 12, 13, 19, 20
approved: yes
realized: not asked
local-only-grant: not asked

## Accepted
1. Done 1: accepted on the evidence, entries 4 and 6 (check-execute group 19 (a), (b)).
2. Done 2: accepted on the evidence, entries 4 and 6 (group 19 (a), (c)).
3. Done 3 (owner observes): accepted by the owner on entry 6's read-only check at 3c1c3dafd: change-measurement-report's `tasks done` no longer stops at `unit-file-missing`, only at its own missing tests entry. Its real pass is seen after integration; success measure 1 stays pending.
4. Done 4: accepted on the evidence, entries 4 and 6.
The review's limitation as it wrote it: "Not independent. check-session was not run (no session code changed)."

## Delivery commit
3c1c3dafd2cf1d252ddee818b5d19aca17f46149, passed by review entry 21.

## Approval
"Yes". It covers the archive, the pre-integration check, integration into main under the balanced policy (publication not built, so local), and cleanup of this change's branch and worktree.

## Realized
not asked: the change is no sequence item.

---

# 23 · evidence · change.complete / pending

entry: 23
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.complete
route: blocked
date: 2026-12-01
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: change.complete ready-to-archive at dc3ea474a, run by completion worker 05dee7a7
purpose: record the pre-integration check failure that stopped completion
authority: owner: "Yes"
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: pre-integration check fails: check-session group 26, broken by task 4.1's routeCommits filter
task: none
outcome: blocked

## Number
none

## Claim
Completion cannot archive or integrate: the pre-integration check fails because of this delivery.

## Command or observation
Completion worker 05dee7a7, `ready-to-archive`: the practice archive's pre-integration gate ran `node scripts/pre-integration-check.mjs` on tree 7bd5c796e; check-session group 26 (reviewer-dispatch for review.delivery) fails with a `readFileSync` TypeError at `.openspec-kit/bin/check-session.mjs:1589`. The worker's route commit 9de9112cd recorded no blocker entry; this entry records it, written by the planner session from the worker's report.

## Result
Blocked. Cause: task 4.1 made `routeCommits` keep only commits whose `Osgk-Target` is `change/<name>`; the `dispatchRepo` fixture in `check-session.mjs` (lines 1106, 1111, 1112) writes route commits without `Osgk-Target`, so dispatch finds no plan commit. The tests entry before delivery (entry 20) did not run check-session; that choice was wrong, since `routeCommits` is shared with reviewer dispatch. The same defect is on main through DIRECT commit 656a14463. Needed: an execution correction (add `Osgk-Target: change/<name>` to the three fixture commits, run check-session and the other checkers), then review of the correction; the same fixture fix on main.

## Path or commit
9de9112cd (the worker's blocked route commit)

## Limitation
Group 26 was not yet rerun against main; the cause rests on the worker's reading of the code, to be confirmed by the correction's run.

## Verification
not verified: blocked at completion.

---

# 24 · review disposition · review.dispose / pending

entry: 24
kind: review disposition
record: change-ledger
change: execution-guards-own-workers
action: review.dispose
route: rework
date: 2026-12-01
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: blocker entry 23; check-session.mjs dispatchRepo; git-changes.mjs
purpose: dispose the pre-integration failure
authority: owner: "Yes to all but let me know if indeodnent review is needed"
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: accepted: fixture lacks Osgk-Target; rework the delivery here
of: blocker 23
reach: delivery
coverage: bounded
round: 3 of the current count; stopped at the limit: yes

## Round
The owner continued the count past the limit: "This is another defect . 12 characters is random . Continue" (--continue).
Round 3 by the route's count (entries 8, 15, 24); the rule text says entry 21 opened a new count, the tool does not. Limit reached: stopped for the owner, who said "Yes to all but let me know if indeodnent review is needed" and, after the kit's round-limit refusal, "This is another defect . 12 characters is random . Continue".

## Lines
### Blocker 23 · pre-integration check fails in check-session group 26
of: blocker 23
- **Source**: change.complete, step ready-to-archive, completion worker 05dee7a7.
- **Assessment**: Verified: `dispatchRepo` in `.openspec-kit/bin/check-session.mjs` writes the `plan written`, `plan passed` and `tasks done` commits (lines 1106, 1111, 1112) with `Osgk-From` and `Osgk-Route` but no `Osgk-Target`; task 4.1's `routeCommits` now keeps only commits whose `Osgk-Target` is `change/<name>`, as design decision 5 requires, so the dispatch finds no plan commit. Real route commits always carry the trailer (every commit on this branch does), so the product behaviour is right and the fixture is stale. The tests entry (entry 20) skipped check-session though `routeCommits` is shared with reviewer dispatch: a proof gap, now to be closed.
- **Disposition**: accepted.
- **Class and reach**: fidelity; delivery; change.execute. Realization: add `Osgk-Target: change/${name}` to the three fixture commits; rerun check-session, check-execute, check-framework and check-actions; record a new tests entry; `tasks done`.
- **Affected surfaces and authority**: `.openspec-kit/bin/check-session.mjs` (fixture only); the approval at 3945606d4 and task 4.1, which already requires every caller of `routeCommits` to work.
- **Sequence impact**: none.

## Owner direction
"Yes to all but let me know if indeodnent review is needed" (answer to: continue another correction round; the same fixture fix on main under DIRECT; note the follow-up). Only the first part bears on this change.

## Route
rework, here: a simple change in its planner session. Coverage bounded. No live execution. No other open lines. The same fixture fix is needed on main, where 656a14463 carried the filter; that is outside this change and needs the owner's DIRECT approval.

## Limitations
Group 26 was not rerun before this disposition; the rework's run will confirm the cause.

---

# 25 · evidence · change.execute / pending

entry: 25
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: tasks done
date: 2026-12-01
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: disposition 24; blocker 23; .openspec-kit/bin/check-session.mjs
purpose: tests run before the delivery commit, after change.complete's recorded check failure
authority: owner: "This is another defect . 12 characters is random . Continue"
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: fixture carries Osgk-Target; check-session, check-execute, check-framework, check-actions all pass
task: none
outcome: done

## Number
none

## Claim
With the dispatchRepo fixture's three route commits carrying `Osgk-Target: change/${name}`, the routeCommits filter of task 4.1 finds the fixture's plan commit, and check-session group 26 (the failing part blocker 23 names) passes; the other checkers covering the delivered code still pass.

## Command or observation
On the staged delivery in the worktree, in sequence: `node .openspec-kit/bin/check-session.mjs`, `node .openspec-kit/bin/check-execute.mjs`, `node .openspec-kit/bin/check-framework.mjs`, `node .openspec-kit/bin/check-actions.mjs`.

## Result
passed. check-session: exit 0, "0 problems", group 26 "ok" (203 s). check-execute: "20 case groups, 0 problems" (38 s). check-framework: exit 0, no FAIL. check-actions: "0 problems" (167 s). The correction: three fixture lines in check-session.mjs (lines ~1106, 1111, 1112), identical to main's f2527c073. The failed run is preserved in blocker 23. Entry 20's tests omitted check-session; this entry closes that gap.

## Path or commit
none

## Limitation
The project's full pre-integration check is not run here; change.complete runs it.

## Verification
pass: the failing part named by blocker 23 now passes, and the covering checkers report no problems.

---

# 26 · evidence · change.execute / pending

entry: 26
kind: evidence
record: change-ledger
change: execution-guards-own-workers
action: change.execute
route: tasks done
date: 2026-12-01
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: entry 24 blocker 23; .openspec-kit/bin/check-session.mjs
purpose: apply the rework line that disposition 24 routed for blocker 23
authority: owner: "This is another defect . 12 characters is random . Continue"
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: rework of task 4.1: check-session fixture route commits carry Osgk-Target
task: 4.1
outcome: done

## Number
none

## Claim
Task 4.1's routeCommits filter keeps only commits whose `Osgk-Target` names the change; the check-session dispatchRepo fixture now writes that trailer on its `plan written`, `plan passed` and `tasks done` commits, as real route commits do, so the fixture matches the delivered contract.

## Command or observation
Edited the three fixture lines in `.openspec-kit/bin/check-session.mjs`; `diff` against main's f2527c073 shows the file identical. Ran the checkers recorded in entry 25.

## Result
passed: check-session group 26 "ok", 0 problems; check-execute 20 groups, 0 problems; check-framework and check-actions clean (entry 25). The failed run is blocker 23's.

## Path or commit
none

## Limitation
The full pre-integration check is change.complete's.

## Verification
pass: the line's realization (three fixture trailers, four checkers rerun, a tests entry) is complete and the failing group passes.

---

# 27 · review · review.delivery / pending

entry: 27
kind: review
record: change-ledger
change: execution-guards-own-workers
action: review.delivery
route: delivery passed
date: 2026-12-01
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: baseline 3c1c3dafd to delivery 81f1f42fc; entries 23–26
purpose: bounded recheck of the rework that disposition 24 routed
authority: owner: "This is another defect . 12 characters is random . Continue"
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: fixture correction passes; done items unchanged; delivery passes
subject: implementation
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: entries 24–26

## Coverage and rigor
Bounded, set by disposition 24: the correction changes only three fixture lines in `.openspec-kit/bin/check-session.mjs` plus ledger entries; protected meaning is unchanged. Verification rigor, as in entry 21: a narrow, directly provable test-fixture correction with no product-code change. This review covers the corrected fixture and the proof that depends on it (check-session group 26 and the checkers over task 4.1). Round: the count continued by the owner past the limit (disposition 24, round 3).
reviewed commit: 81f1f42fcc1ef990f8d06df4f6ca790115282bcc

## Isolation
None: Verification rigor, and a correction round is reviewed in context (review.isolation). This session executed the delivery under review, so this review is not independent.

## Lines
### read-delivery · the correction against baseline 3c1c3dafd
of: entries 24–26
- **Step and product**: read-delivery; diff 3c1c3dafd..81f1f42fc: check-session.mjs (3 lines) and ledger.md; worktree clean.
- **Reference**: disposition 24's realization.
- **Result**: pass

### Incoming item · blocker 23 via disposition 24
of: entry 23; disposition entry 24
- **Step and product**: the rework line.
- **Reference**: disposition 24.
- **Result**: pass: applied; the three fixture commits carry `Osgk-Target: change/${name}`, identical to main's f2527c073 (entry 26).

### review-delivery · the fixture matches task 4.1's contract
of: entries 25, 26
- **Step and product**: review-delivery; check-session.mjs at 81f1f42fc.
- **Reference**: task 4.1 and design decision 5 (routeCommits keeps only `Osgk-Target: change/<name>` commits).
- **Result**: pass: the fixture now models a real route commit; no product code changed; the test was corrected, not weakened (its assertions are unchanged); no large test added.

### documents-match-plan · documents
of: entries 24–26
- **Step and product**: documents-match-plan; no document changed in this correction.
- **Reference**: the plan's documentation treatment, reviewed in entry 21.
- **Result**: pass (unchanged since entry 21).

### outcome-evidenced · done items
of: entries 25, 26
- **Step and product**: outcome-evidenced; affected proof only.
- **Reference**: the intent's done items 1–4.
- **Result**: pass: done 1, 2, 4 evidence (entry 21) relied on check-execute, rerun clean (20 groups, 0 problems); check-session, check-framework and check-actions clean (entry 25). Done 3 stays for the owner, already accepted in entry 22; its claim is unchanged by a fixture fix.

## Limitations
The full pre-integration check is not run here; change.complete runs it. The review is not independent.

---

# 28 · acceptance · change.complete / pending

entry: 28
kind: acceptance
record: change-ledger
change: execution-guards-own-workers
action: change.complete
route: archived
date: 2026-12-01
session: dfd97211-3e1f-45aa-8203-cdf04cbdda27
source: review entry 27; entries 22, 25, 26; the intent's done items
purpose: acceptance for the corrected delivery commit
authority: owner: "Yes and waive further checks . They are too slow"
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: accepted at 81f1f42fc; completion approved; remaining pre-integration check waived
of: review 27; evidence 25, 26; earlier acceptance 22
approved: yes
realized: not asked
local-only-grant: not asked

## Accepted
1. Done 1: accepted on the evidence, as entry 22 records; rechecked by check-execute in entry 25 (20 groups, 0 problems).
2. Done 2: accepted on the evidence, as entry 22 records; rechecked in entry 25.
3. Done 3 (owner observes): accepted by the owner, as entry 22 records; the correction (a test fixture only) leaves the claim unchanged. Success measure 1 stays pending.
4. Done 4: accepted on the evidence, as entry 22 records; rechecked in entry 25.
The review's limitation as it wrote it: "The full pre-integration check is not run here; change.complete runs it. The review is not independent."

## Delivery commit
81f1f42fcc1ef990f8d06df4f6ca790115282bcc, passed by review entry 27.

## Approval
"Yes and waive further checks . They are too slow". The yes covers the archive, the one commit, local integration into main and cleanup; publication is not built, so nothing is pushed. The owner's waiver names this change and every check that remains in change.complete: the project's declared pre-integration check, on the tree before the archive and on the integrated tree, to be recorded `pre-integration check: waived` with each checked tree id and these words, never passed. Risk stated to the owner: a suite outside the four checkers run in entry 25 could fail on main undetected. Not waivable and still run: the practice archive and strict OpenSpec validation, which the kit never bypasses.

## Realized
not asked: the change is no sequence item.

---

# 29 · completion · change.complete / pending

entry: 29
kind: completion
record: change-ledger
change: execution-guards-own-workers
action: change.complete
route: archived
date: 2026-12-01
session: 6d591aa8-a49e-4790-8501-5b996735ef86
source: the step outputs of change.complete for change execution-guards-own-workers
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 28
base: d8ec6e49250dfd91f3a61df6d52c3da0e72079c0
summary: change execution-guards-own-workers archived at openspec/changes/archive/2026-12-01-execution-guards-own-workers; pre-integration check: reused from 88de61d29c730229021a0835f2bfb3228ba8337b, on the integrated tree 88de61d29c730229021a0835f2bfb3228ba8337b (identical-tree)
pending: 1, 2

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change execution-guards-own-workers; branch change/execution-guards-own-workers; tip at entry d8ec6e49250dfd91f3a61df6d52c3da0e72079c0. Delivery commit accepted: 81f1f42fcc1ef990f8d06df4f6ca790115282bcc (review.delivery entry 27). Default tip read for the practice archive: 812544ba21e916a4204b23e88763b9cb509942cf; for the last pre-integration check: 812544ba21e916a4204b23e88763b9cb509942cf.

## Practice archive and corrections
Practice archive: passed at d8ec6e49250dfd91f3a61df6d52c3da0e72079c0 on the default 812544ba21e916a4204b23e88763b9cb509942cf; archive path openspec/changes/archive/2026-12-01-execution-guards-own-workers; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/execution-guards-own-workers/practice.json. Corrections: none.

## Archive
Archived at openspec/changes/archive/2026-12-01-execution-guards-own-workers. Synchronized specs: none (the change has no spec deltas; specs updated: false); the comparison with the practice archive's saved digests passed. Links: verified from the archived location (1 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree 88de61d29c730229021a0835f2bfb3228ba8337b (default declaration: pass). Integrated tree 88de61d29c730229021a0835f2bfb3228ba8337b (checked tree 88de61d29c730229021a0835f2bfb3228ba8337b): pre-integration check: reused from 88de61d29c730229021a0835f2bfb3228ba8337b, on the integrated tree 88de61d29c730229021a0835f2bfb3228ba8337b (identical-tree). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at 812544ba21e916a4204b23e88763b9cb509942cf; mode: publishing (publication policy balanced; remote is GitHub).

## Success measures
1. Success 1 (change-measurement-report delivers without an override): pending. Entry 6's read-only check showed its `tasks done` no longer stops at `unit-file-missing`; the real pass is read when change-measurement-report is executed after this integration.
2. Success 2 (no later change is blocked by its idea's workers): pending. Confirmed only in real use, read when later changes run `tasks done` with idea research workers present.

## Recovery
Not applicable.
