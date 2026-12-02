# Change ledger · change closed-agents-stay-stopped · `openspec/changes/closed-agents-stay-stopped/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: closed-agents-stay-stopped
action: change.propose
route: meaning written
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: the approved proposal and design of the change
purpose: record the change as underway
authority: Yes, I approve the minimal option where we also have the ability to identify sessions that are sitting there for cleanup as well.
base: 05f8a8b51892eaa1ce784d7fcfdbbf85b31ab687
summary: change closed-agents-stay-stopped begins
idea: session-close-stops-process
item: none
planning-only: none

## Idea
`session-close-stops-process`, records read at `ideas` commit 05f8a8b51: intent version 2, research entries 3 to 5, 7 and 8, sequencing decision entry 4 (single change).

## Roadmap item
none: a single change. Planning only: none

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: closed-agents-stay-stopped
action: change.write
route: plan written
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: proposal, design, tasks, drafts/framework-edits.md, idea › intent v2
purpose: self-check the plan against the approved meaning
authority: none needed
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: Plan carries the approved meaning: four tasks, done items 1, 3, 4 proved, 2 dropped; meaning holds
subject: specs and tasks
coverage: new
rigor: Focused
result: pass
execution-approved: yes
acceptance-invalidated: none
of: change › tasks v1; change › drafts v1

## Coverage and rigor
Reviewed the uncommitted plan on ed05d594c. New: the first plan. Focused: small, reversible kit fix with one live check.

## Isolation
none (self-check).

## Lines
### plan-documentation · framework edits
of: change › drafts v1
- **Result**: pass at ed05d594c, against design "Documentation"; `apply-edits --check` finds each old text once.

### write-plan · specs and tasks
of: change › tasks v1
- **Step and product**: write-plan, tasks.md; no specs (skip_specs: true, design says none).
- **Reference**: proposal, design decisions 1-2, envelope; intent v2 done items as approved (2 dropped).
- **Result**: pass. Done item 1 by tasks 1.1 and 4.1, 3 by task 2.1's diff proof, 4 by tasks 2.1 and 4.1; the measure by the owner's observation. The live check stays inside the envelope (two throwaway agents, deleted, no signals). Proof script kept under `evidence/`.

### review-plan-fidelity · the list "A sound plan"
of: change › tasks v1; change › drafts v1
- **Result**: pass at ed05d594c, against (a)-(e).

### meaning-still-holds
of: change › tasks v1
- **Result**: pass: planning found nothing that undermines the design.

---

# 3 · review · review.planning / pending

entry: 3
kind: review
record: change-ledger
change: closed-agents-stay-stopped
action: review.planning
route: plan passed
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: the chain at plan commit c4cd1617f
purpose: review the planning before execution
authority: Yes, I approve the minimal option where we also have the ability to identify sessions that are sitting there for cleanup as well.
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: Plan passes; execute now, here (simple change)
subject: intent, research, proposal and design, specs and tasks
coverage: new
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: change › tasks v1; change › drafts v1; change › proposal v1; change › design v1; idea › intent v2

## Coverage and rigor
New: first plan review. Verification: four tasks in two kit files plus two framework sentences; read-path guards and a report-only list, reversible by revert, each claim provable directly by a check case and one live check; no credible alternative left open after the owner chose the minimal option.
reviewed commit: c4cd1617ff0ec071a20aec1ed2955249ebcfa768
baseline: c4cd1617ff0ec071a20aec1ed2955249ebcfa768

## Isolation
Not isolated: at Verification rigor `review.isolation` gives no isolated review, so this is a simple change and execution runs in this planner session; this review is the planner checking its own plan.

## Lines
### objective-sound · intent v2 as amended at approval
of: idea › intent v2
- **Result**: pass at c4cd1617f, against intent v2 and the design's Owner answers (done item 2 dropped by the owner); unique among ideas and active changes; no aligned proposed idea.

### research-settled · reports 3-5, 7, 8
of: research › reports 3-5, 7-8
- **Result**: pass at c4cd1617f: the two now-questions answered by direct observation; question 3 deferred to paseo-upgrade, nothing depends on it.

### solution-follows · proposal and design
of: change › proposal v1; change › design v1
- **Result**: pass at c4cd1617f: unchanged since ed05d594c; the simplest option, chosen by the owner after comparison; overlaps stated.

### done-items-reached · tasks against done items
of: change › tasks v1
- **Result**: pass at c4cd1617f: item 1 by 1.1 and 4.1, item 3 by 2.1's diff proof, item 4 by 2.1 and 4.1, item 2 recorded as dropped; proofs are planned, not observed.

### plan-faithful · tasks and drafts
of: change › tasks v1; change › drafts v1
- **Result**: pass at c4cd1617f: no delta, per the design; tasks single-worker sized and ordered; `apply-edits --check` finds both old texts; no large test; Execution direction "none" matches the records.

### envelope-and-sequence · effects
of: change › design v1; change › tasks v1
- **Result**: pass at c4cd1617f: the live check uses two throwaway agents, deleted, no signals; within the envelope. Not a sequence item.

### execute-now-or-hold · execute now or hold
of: change-ledger entry 1
- **Result**: pass: execute now; the meaning was approved without "plan only".

---

# 4 · evidence · change.execute / pending

entry: 4
kind: evidence
record: change-ledger
change: closed-agents-stay-stopped
action: change.execute
route: blocked
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done
authority: none needed
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: task 1.1 done: For a session whose Paseo agent record is archived, `hostLastReply`, `hostLog`, `recordSize` and `deliver` never call `p
task: 1.1
outcome: done

## Number
done item 1

## Claim
For a session whose Paseo agent record is archived, `hostLastReply`, `hostLog`, `recordSize` and `deliver` never call `paseo logs` or `paseo send`. They read Pi's session file, or return null or `''`, or refuse with "the session is closed". Open sessions behave as before.

## Command or observation
`node .openspec-kit/bin/check-session.mjs` (all 41 groups); group 41 run again with the `deliver` guard removed.

## Result
passed: 41 groups ok, 0 problems. With the guard removed, group 41 failed with 2 problems ("closed: delivery refused", "Paseo was called: send closed-1"), so the case detects a missing guard. Supported within tested conditions (stub Paseo, temporary PASEO_HOME).

## Path or commit
.openspec-kit/bin/lib/session-adapter.mjs; .openspec-kit/bin/check-session.mjs

## Limitation
Stub Paseo; the live effect on a real process is task 4.1's.

## Verification
pass: the diff matches the task (one helper, four guards, one group); the proof named by the task ran and passed.

---

# 5 · evidence · change.execute / pending

entry: 5
kind: evidence
record: change-ledger
change: closed-agents-stay-stopped
action: change.execute
route: blocked
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done
authority: none needed
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: task 2.1 done: `osgk cleanup list` has a fifth section, "archived agent". It lists each process whose `PASEO_AGENT_ID` names an archive
task: 2.1
outcome: done

## Number
done item 4

## Claim
`osgk cleanup list` has a fifth section, "archived agent". It lists each process whose `PASEO_AGENT_ID` names an archived agent record, with id, title, pid and memory from `VmRSS`. It has no command and sends no signal. Open agents and archived agents with no process are not listed. Unreadable processes are skipped.

## Command or observation
`node .openspec-kit/bin/check-complete.mjs --only=14`; the same with the section call removed; `archivedRunning()` called once read-only on this host's real `/proc` and `~/.paseo`.

## Result
passed: group 14 ok, 0 problems. With the section removed, group 14 failed ("2.1 archived agents still running: []"). On this host, the read listed exactly one item: agent 95c3d8c5 (a closed decision-point-tests reviewer), pid 2801855, 135 MB. That is the known leftover, so the section finds a real case. Supported within tested conditions. Done item 3 (ends nothing) holds by inspection of the diff: no `kill`/`process.kill` and `command: null`.

## Path or commit
.openspec-kit/bin/lib/cleanup-list.mjs; .openspec-kit/bin/check-complete.mjs

## Limitation
Linux `/proc` only. Agents of other users' processes cannot be read and are skipped. The case runs inside the existing group 14, which also reads the real host through its other calls without asserting on this section.

## Verification
pass: the diff matches the task; the named proof ran and passed; the mutation check shows that the case detects the section's absence.

---

# 6 · evidence · change.execute / pending

entry: 6
kind: evidence
record: change-ledger
change: closed-agents-stay-stopped
action: change.execute
route: blocked
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as partly done
authority: none needed
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: task 3.1 partly done: The two drafted framework sentences are applied, and the changed kit's checks pass.
task: 3.1
outcome: partly done

## Number
none

## Claim
The two drafted framework sentences are applied, and the changed kit's checks pass.

## Command or observation
`node .openspec-kit/bin/osgk.mjs apply-edits closed-agents-stay-stopped` (both edits applied); `node .openspec-kit/bin/check-all.mjs --changed`; then `check-session` 9 and 41, `trace.mjs check`, `check-complete --only=14` and `check-interface`, run at this change and at the base c253ebba2 in a temporary worktree.

## Result
Partly done. Edits applied. Four failures came from `check-all`, and three were corrected in the loop:
- `check-limits.json` lacked a budget for the new group `session:41`; one was added (5 s).
- Harness names in `cleanup-list.mjs`: the process scan moved into the adapter as `archivedRunning`, and `check-session` 9 now passes.
- Edit 1 named Pi and Paseo in F, which `check-interface` 9 forbids. It was reworded to "from the session's own record … reading its log through the harness". The meaning is the same, and group 9 now passes.
- The trace table lacked a "New text" row; one was added to `trace/table/rules.md`, and `trace.mjs check` now reports 0 problems.

Still failing: `check-interface` group 4 ("reopened"). It passes at the base and fails with task 1.1's `deliver` guard, because `bringBack` (`session.mjs:646`) reopens a closed planner session by delivering to it. This is a plan contradiction, so the task is blocked on the blocker entry that follows. Remaining: the correction it proposes, a re-run of `check-all --changed`, and this task's verification.

## Path or commit
.openspec-kit/framework.md; .openspec-kit/bin/check-limits.json; .openspec-kit/trace/table/rules.md

## Limitation
The `check-all` run also showed over-budget times under a load of 10.7 from another change's checkers running at the same time; no group budget failed as a check.

## Verification
not verified: blocked on the reopen contradiction; see the blocker entry.

---

# 7 · blocker · change.execute / pending

entry: 7
kind: blocker
record: change-ledger
change: closed-agents-stay-stopped
action: change.execute
route: blocked
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: check-all --changed on the delivery; check-interface group 4 at base and change
purpose: carry out the reviewed plan
authority: Yes, I approve the minimal option where we also have the ability to identify sessions that are sitting there for cleanup as well.
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: deliver guard breaks the intended reopen of a closed planner session (bringBack)
task: 3.1
step: plan-executable
of: entries 4, 6
safety: no
stop: none

## What stopped
Task 1.1's guard in `deliver` breaks an accepted behaviour; it shows in task 3.1's check run. Design Decision 1 says every `deliver` to a closed session refuses. But `bringBack` (`.openspec-kit/bin/session.mjs:646`, change Sb design D2) deliberately reopens the newest closed planner session of a target by delivering the return packet to it. `check-interface` group 4 ("reopened") passes at base c253ebba2 and fails with the guard: a return now starts a fresh planner instead of reopening the closed one. The design claims no specification impact, so this is a plan contradiction.

## What was tried
`check-all --changed`, with three other failures corrected in the loop (entry 6). Group 4 was then run at the base and with the change; it fails only with the change.

## Best explanation
The research covered closed reviewers and workers only. A planner reopen is intended: `paseo send` un-archives the agent, so its process belongs to an open, tracked session and is not the leak this change targets.

## What would unblock it
Proposed exact correction (correct plan, bounded):
- `deliver(reference, packet, env, {reopen = false} = {})` refuses a closed session unless `reopen` is true; `bringBack` passes `{reopen: true}`.
- Design Decision 1 gains one sentence: "A return that reopens a closed planner session sends on purpose; the session is then open again."
- The change's paths gain `.openspec-kit/bin/session.mjs`, `.openspec-kit/bin/check-limits.json` and `.openspec-kit/trace/table/rules.md`.
- The reworded, harness-neutral framework sentence (entry 6) is accepted in place of the draft's wording.

Question for the owner, asked by planner session 8c72ca1d: may a return still deliberately reopen a closed planner session, as today, while closed reviewers and workers stay stopped?

## Remaining work
Apply the correction and re-prove 1.1. Re-run `check-all --changed` and verify 3.1. Then 4.1 (the live check), the tests entry and `tasks done`.

---

# 8 · review disposition · review.dispose / pending

entry: 8
kind: review disposition
record: change-ledger
change: closed-agents-stay-stopped
action: review.dispose
route: revise meaning
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: change-ledger blockers 6, 7; idea-ledger review 1 line 1; intent v2; design Decision 1; session.mjs bringBack; check-interface group 4
purpose: decide the execution blocker on the deliver guard
authority: the Owner direction section of this entry
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: Blocker accepted, substance, reach meaning: decide whether a return may still reopen a closed planner session
of: review 1 line 1; blocker 7
coverage: bounded
reach: meaning
round: 1

## Lines
### blocker 7 · the deliver guard breaks the reopen of a closed planner session
of: blocker 7; evidence 6
- **Source**: change.execute, step plan-executable (blocker 7, with evidence entry 6 for task 3.1).
- **Assessment**: The claim is verified. `bringBack` (`.openspec-kit/bin/session.mjs:634-652`) delivers a return packet to the newest closed planner session of a target in order to reopen it. `paseo send` un-archives it, so the process that runs belongs to an open session. `check-interface` group 4 passes at c253ebba2 and fails at the delivery with "reopened". Design Decision 1 says "Callers already handle these values", which is false for this caller: the return falls through to a fresh planner start, and an accepted behaviour (Sb D2) changes while the design states "Specification impact: none". Intent v2's done item 1 says "the kit never revives an agent it has closed". Read literally, that forbids the deliberate reopen; read for its purpose (no archived process left running), it allows it. The records do not settle which was meant. Affected:
  - design Decision 1 (the `deliver` contract and the "callers handle" assumption);
  - task 1.1 (the guard and its group 41 case);
  - `bringBack`'s reopen behaviour and `check-interface` group 4;
  - the framework sentence "sends it nothing".

  The three in-loop corrections of evidence 6 (budget row, adapter placement of the scan, harness-neutral sentence and its trace row) preserve meaning. They do need the change's paths widened (`.openspec-kit/bin/session.mjs` if the reopen option is taken, `.openspec-kit/bin/check-limits.json`, `.openspec-kit/trace/table/rules.md`), and the drafted Edit 1 now differs in wording from what was applied.
- **Disposition**: accepted.
- **Class and reach**: substance; meaning; to `change.propose`. Recommended realization:
  - `deliver(reference, packet, env, {reopen = false} = {})` refuses a closed session unless `reopen` is true, and `bringBack` alone passes `{reopen: true}`.
  - Design Decision 1 states the exception, and done item 1 is read as "never revives a closed agent and leaves it archived".
  - The framework sentence says the kit sends nothing to a closed session "except to reopen a planner session on purpose".
  - The alternative, which the owner may choose, is to drop the reopen: a return to a closed planner always starts a fresh one. That changes the accepted behaviour of Sb D2 and needs `check-interface` group 4 changed.
- **Affected surfaces and authority**: design.md Decision 1 and file list; tasks.md 1.1 and 3.1; `drafts/framework-edits.md` Edit 1 (wording); `.openspec-kit/bin/lib/session-adapter.mjs`, `.openspec-kit/bin/session.mjs`, `.openspec-kit/bin/check-session.mjs`, `.openspec-kit/bin/check-interface.mjs` (only under the alternative), `.openspec-kit/bin/check-limits.json`, `.openspec-kit/trace/table/rules.md`, `.openspec-kit/framework.md`. Authority: the owner's approval at `change.propose`, to be asked there.
- **Sequence impact**: none; a single change.

### idea review 1 line 1 · Q1, does Paseo end an idle agent's process
of: idea-ledger review 1 line 1
- **Source**: idea.research review (idea-ledger entry 1).
- **Assessment**: Already disposed by idea-ledger entry 2 (revise objective) and resolved by intent v2, which this change carries.
- **Disposition**: rejected as overtaken: nothing in the plan or delivery needs it any more.
- **Class and reach**: none.
- **Affected surfaces and authority**: none.

## Route
`revise meaning` to `change.propose`, the earliest layer an accepted line reaches: design Decision 1 and the reading of done item 1 change, and only the owner can say whether a deliberate planner reopen stays. Coverage is bounded: the result and its framing stand, and one exception is added or the reopen is dropped. `change.propose` asks one question:

> May a return still reopen a closed planner session on purpose (recommended), or should it always start a fresh one?

`change.write` then corrects the plan, and execution resumes. Tasks 1.1 and 2.1 stay ticked. 3.1 is partly done, and its applied edits stand pending the correction. Execution ran in this planner session; no executor session exists to stop. No other open lines of this change are waiting.

## Execution stop

this session's own unit revival was executing here at 5f798f55a: execution-stop discarded nothing of it; its edits are kept as unverified edits of a stopped unit (the revised plan unwinds or re-proves them)

---

# 9 · review · change.propose / pending

entry: 9
kind: review
record: change-ledger
change: closed-agents-stay-stopped
action: change.propose
route: meaning written
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: disposition 8; design.md
purpose: apply the meaning correction routed by disposition 8
authority: Yes
base: 8d3131c1f965a2f55bc8a364b3352f1621c5590f
summary: Reopen exception and adapter placement written into design Decision 1; approved
subject: proposal and design
coverage: bounded
rigor: Verification
result: corrected
execution-approved: yes
acceptance-invalidated: none
of: change › design v2

## Coverage and rigor
Bounded: one exception added to Decision 1, one placement note, paths widened; the rest of the meaning is unchanged. Verification: small, directly provable by check-interface group 4 and check-session group 41.
reviewed commit: working tree at 8d3131c1f

## Isolation
none (self-check)

## Lines
### blocker 7 · the deliver guard breaks the reopen of a closed planner session
of: blocker 7; disposition 8
- **Step and product**: approve-meaning and write-meaning; design.md Decision 1, the file list, Documentation and Owner answers.
- **Reference**: disposition 8; the owner's "Yes" to the recommended reopen exception.
- **Result**: corrected: applied. `deliver` keeps the refusal except for `{reopen: true}`, passed only by `bringBack`. The scan moves to the adapter. The framework sentence is harness-neutral and names the exception. The paths `session.mjs`, `check-limits.json` and `trace/table/rules.md` are added. 1 attempt.

---

# 10 · review · change.write / pending

entry: 10
kind: review
record: change-ledger
change: closed-agents-stay-stopped
action: change.write
route: plan written
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: design.md at d40217d2c; tasks.md; drafts
purpose: carry the reopen exception into the plan
authority: Yes
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: Task 1.2 added for the reopen option; Edit 1 and task 3.1 updated; meaning holds
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: change › tasks v2

## Coverage and rigor
Bounded: one new task, one draft sentence, one task note. Verification: directly provable by check-session 41 and check-interface 4.
reviewed commit: working tree at d40217d2c

## Isolation
none (self-check)

## Lines
### incoming · design.md newer than the tasks
of: change › design v2 at d40217d2c; disposition 8
- **Result**: applied: task 1.2 carries the reopen exception (ticked 1.1 left unedited); Edit 1 After names the exception; 3.1 depends on 1.2.

### plan-documentation · framework draft
of: change › drafts
- **Result**: pass at d40217d2c, against design Documentation (harness-neutral sentence with the exception).

### write-plan · tasks
of: change › tasks v2
- **Result**: pass at d40217d2c, against design Decision 1 and done items 1, 3, 4; specification impact none, unchanged.

### review-plan-fidelity · sound plan
of: change › tasks v2
- **Result**: pass at d40217d2c, against "A sound plan" (a)–(e).

### meaning-still-holds · approved meaning
of: change › design v2
- **Result**: pass: yes.

---

# 11 · review · review.planning / pending

entry: 11
kind: review
record: change-ledger
change: closed-agents-stay-stopped
action: review.planning
route: plan passed
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: plan commit 138551ead
purpose: bounded review of the reopen correction
authority: Yes
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: Corrected plan passes; execute now, here (simple change)
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: change › tasks v2; entries 9, 10

## Coverage and rigor
Bounded (set by disposition 8): rechecked design Decision 1's exception, task 1.2, task 3.1's dependency and Edit 1. Verification: narrow, directly provable by check-session 41 and check-interface 4. In context; the planner checks its own plan.
reviewed commit: 138551ead00cd242997d4bee47b41634a5efb7d8
baseline: 138551ead00cd242997d4bee47b41634a5efb7d8

## Isolation
none: Verification rigor and a correction round (review.isolation). This session executes the delivery (simple change).

## Lines
### objective-sound · intent unchanged
of: idea › intent v2
- **Result**: pass at 138551ead, against intent v2; the reopen keeps accepted behaviour and does not leave a closed agent running unseen.

### research-settled · no new research needed
of: research report 7
- **Result**: pass at 138551ead, against report 7 (send un-archives the agent).

### solution-follows · design Decision 1 exception
of: change › design v2
- **Result**: pass at 138551ead, against the owner's "Yes"; dropping the reopen rejected; design unchanged since approval d40217d2c.

### done-items-reached · proofs
of: change › tasks v2
- **Result**: pass at 138551ead: done item 1 by 1.1, 1.2 and 4.1; 3 and 4 by 2.1 and 4.1; 2 dropped by the owner.

### plan-faithful · task 1.2, 3.1, Edit 1
of: change › tasks v2; change › drafts
- **Result**: pass at 138551ead; ticked 1.1 untouched; no large test added; Execution direction "none" unchanged.

### envelope-and-sequence · effects
of: change › design v2
- **Result**: pass at 138551ead; new paths inside the approved file list; no new host effect.

### execute-now-or-hold · execute now or hold
of: entry 9
- **Result**: pass: execute now, on the approval "Yes" (entry 9).

---

# 12 · evidence · change.execute / pending

entry: 12
kind: evidence
record: change-ledger
change: closed-agents-stay-stopped
action: change.execute
route: tasks done
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: task 1.2 of tasks.md, its proof and the delivered work
purpose: record task 1.2 as done
authority: none needed
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: task 1.2 done: A closed session is still refused delivery, except the deliberate reopen of a closed planner session by `bringBack`, whi
task: 1.2
outcome: done

## Number
1

## Claim
A closed session is still refused delivery, except the deliberate reopen of a closed planner session by `bringBack`, which passes `{reopen: true}`.

## Command or observation
`node .openspec-kit/bin/check-session.mjs 41`; `node .openspec-kit/bin/check-interface.mjs`; `git grep -n "reopen: true" .openspec-kit/bin`; a mutation check that drops the `!reopen` condition.

## Result
passed. Group 41: 0 problems, the new case shows a reopen delivery reaching the stub's `send` while the plain delivery is still refused. check-interface: 0 problems, group 4 ("reopened") included. The grep shows only `session.mjs:646` (`bringBack`) and the checker. With the condition removed, group 41 fails ("the delivery reaches Paseo: []") and interface group 4 fails ("left-in-records"); restored afterwards.

## Path or commit
- .openspec-kit/bin/session.mjs

## Verification
pass: the proofs task 1.2 names all ran and passed, and the mutation shows both checks guard the exception.

---

# 13 · evidence · change.execute / pending

entry: 13
kind: evidence
record: change-ledger
change: closed-agents-stay-stopped
action: change.execute
route: tasks done
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done
authority: none needed
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: task 3.1 done: Both framework edits are in `framework.md` with the corrected Edit 1 wording (harness-neutral, naming the reopen excepti
task: 3.1
outcome: done

## Number
none

## Claim
Both framework edits are in `framework.md` with the corrected Edit 1 wording (harness-neutral, naming the reopen exception), and the kit's checks pass with them.

## Command or observation
`node .openspec-kit/bin/osgk.mjs apply-edits closed-agents-stay-stopped --check`; `node .openspec-kit/bin/check-all.mjs --changed`; after the trace-row fix, `node .openspec-kit/bin/check-all.mjs framework trace`.

## Result
passed. apply-edits --check: "Edit 1: already applied", "Edit 2: already applied", nothing written. Edit 1 was finished by hand (the earlier wording gained the exception clause), as task 3.1 allows. The first check-all --changed run (379.5 s, load 1.54) passed actions, complete, execute, interface, measure, records, server and session, and failed framework and trace on one cause: the "New text" row in `trace/table/rules.md` still held the earlier sentence. Corrected the row; `check-all framework trace` then passed (exit 0). The other checkers do not read the trace table, so their pass stands. Over-budget timings were warnings, not failures. This supersedes the partly-done entry 6.

## Path or commit
none

## Limitation
The whole `--changed` set was not run again after the trace-row fix; only the two checkers that read it were.

## Verification
pass: both edits are present and the failing checkers pass after a correction aimed at the one known cause.

---

# 14 · evidence · change.execute / pending

entry: 14
kind: evidence
record: change-ledger
change: closed-agents-stay-stopped
action: change.execute
route: tasks done
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: task 4.1 of tasks.md, its proof and the delivered work
purpose: record task 4.1 as done
authority: none needed
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: task 4.1 done: On this host (Paseo 0.11.2) the edited kit closes agents and its reads and delivery do not start them again. `osgk clean
task: 4.1
outcome: done

## Number
1, 4

## Claim
On this host (Paseo 0.11.2) the edited kit closes agents and its reads and delivery do not start them again. `osgk cleanup` lists an archived agent that something else revived, with its memory and no command. Deleting the agents leaves no process.

## Command or observation
`node openspec/changes/closed-agents-stay-stopped/evidence/live-check.mjs`, output saved as `evidence/live-check.txt`. Two throwaway agents ran on `claude-bridge/claude-haiku-5-5` (Pi provider) with the prompt "Reply with the single word ok.", in a scratch directory.

## Result
passed. Both agents: kit close `{"ok":true}`, 0 processes after the close. The kit's reads gave reply null, log "", recordSize null and deliver `{"ok":false,"detail":"the session is closed"}`. 8 s later there were still 0 processes and both were still archived (done item 1, real use). A direct `paseo logs` on the second revived it (1 process). Cleanup then listed it as "osgk-live-b, pid 3486578, 200 MB" with `command: null`, and did not list the first agent (done item 4, real use). After `paseo delete`, both agents had 0 processes. The script sends no signal. The model alias is claude-bridge/claude-haiku-5-5; its underlying build is unknown.

## Path or commit
`openspec/changes/closed-agents-stay-stopped/evidence/live-check.mjs` (the script); `openspec/changes/closed-agents-stay-stopped/evidence/live-check.txt` (its output).

## Limitation
One run. Cleanup also listed an unrelated archived reviewer that was still running: 2c70e872 of change decision-point-tests, pid 3480489, 137 MB. It was left untouched. This is not a live check of agent behaviour, because no agent decision is under test.

## Verification
pass: the output shows every observation the proof of task 4.1 names.

---

# 15 · evidence · change.execute / pending

entry: 15
kind: evidence
record: change-ledger
change: closed-agents-stay-stopped
action: change.execute
route: tasks done
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: the staged delivery
purpose: tests that cover what changed, before the delivery commit
authority: none needed
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: Covering checks pass on the staged delivery
task: none
outcome: done

## Number
none

## Claim
The checks that cover the changed files pass on the staged delivery.

## Command or observation
On the staged delivery (`git add -A`), the following ran:
- `node .openspec-kit/bin/check-session.mjs 41`
- `node .openspec-kit/bin/check-complete.mjs --only=14`
- `node .openspec-kit/bin/check-all.mjs interface framework trace`

Earlier in this run, `node .openspec-kit/bin/check-all.mjs --changed` ran (task 3.1, entry 13).

## Result
passed:
- check-session 41: 0 problems.
- check-complete 14: 1 group, 0 problems.
- interface, framework and trace: no failures (92.1 s, load 1.74).

The `--changed` run passed actions, complete, execute, measure, records, server and session. Of its two failures, trace and framework, both came from the trace-table row, and both pass now.

## Limitation
The full `--changed` set was not repeated after the trace-row fix. The fix touched only the trace table, which the other checkers do not read.

## Verification
pass.

---

# 16 · review · review.delivery / pending

entry: 16
kind: review
record: change-ledger
change: closed-agents-stay-stopped
action: review.delivery
route: delivery passed
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: delivery dfa2c85e6 against baseline c4cd1617f
purpose: review the first complete delivery
authority: Yes, I approve the minimal option where we also have the ability to identify sessions that are sitting there for cleanup as well.
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: Delivery carries out the plan; done items 1, 3, 4 evidenced, 2 dropped
subject: implementation
coverage: new
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: entries 4, 5, 12–15

## Coverage and rigor
New: the first complete delivery. Verification: 78 added lines in 8 kit files, reversible, directly provable by focused checks and one live run; no permission or destructive effect (the change sends no signal).
reviewed commit: dfa2c85e6271b650f1aabeca86a958cddf20fcc9
baseline: c4cd1617ff0ec071a20aec1ed2955249ebcfa768

## Isolation
none. Verification rigor gives no isolated review (review.isolation). This session executed the delivery (simple change), so this review is not independent.

## Lines
### review-delivery · implementation against tasks and design
of: entries 4, 5, 12, 13, 14, 15
- **Result**: pass at dfa2c85e6, against tasks 1.1–4.1 and design Decisions 1–2. Every task is ticked with a passing evidence entry. `isClosed` and the four guards match Decision 1, and the `{reopen}` exception is passed only by `bringBack`. The process scan is in the adapter, and the cleanup section has `command: null`. No delta was written: the specification impact is none. The added checks are small cases in existing groups (session 41 and complete 14) with budgets. No large test was added.

### documents-match-plan · framework edits
of: change › drafts
- **Result**: pass at dfa2c85e6, against `drafts/framework-edits.md`. `apply-edits --check` reports both edits applied. The sentence names no harness, and its "New text" trace row matches. The cleanup contract sentence tells the reader that the list reports archived agents and never ends them.

### outcome-evidenced · done items
of: idea › intent v2; entries 12–15
- **Result**: pass at dfa2c85e6:
  - **Done item 1:** group 41 and the live run show 0 processes after the kit's reads and delivery, with both agents still archived. The reopen exception is deliberate and un-archives the agent (design Decision 1).
  - **Done item 3:** the diff of `.openspec-kit/bin` adds no `kill`, signal, `paseo delete` or `paseo stop` call.
  - **Done item 4:** complete 14 and the live run list the revived agent with its memory and no command.
  - **Done item 2:** dropped by the owner at the meaning's approval, so nothing was built for it.

  One limitation remains. An agent that something outside the kit revives is only listed, not stopped. That is the approved scope.

## Limitations
The full `--changed` set was not repeated after the trace-row fix, for the reason entry 13 gives.

---

# 17 · acceptance · change.complete / pending

entry: 17
kind: acceptance
record: change-ledger
change: closed-agents-stay-stopped
action: change.complete
route: blocked
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: delivery review entry 16; evidence entries 4, 5, 12–15
purpose: owner acceptance of the delivery
authority: Yes
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: Owner accepted: done items 1, 3, 4 on evidence; 2 not applicable (dropped)
of: review 16; evidence 4, 5, 12, 15
approved: yes
realized: not asked
local-only-grant: not asked
pre-integration-check: not waived

## Accepted
- **Done item 1:** accepted on the evidence of entries 4, 12 and 14. Group 41 and the live run show no restart after the kit's reads and delivery. The reopen exception is deliberate (design Decision 1).
- **Done item 2:** not applicable. The owner dropped it at the meaning's approval, so nothing was built for it.
- **Done item 3:** accepted on the evidence of entries 5 and 16. The diff adds no kill, signal, stop or delete call.
- **Done item 4:** accepted on the evidence of entries 5 and 14. Cleanup lists the revived agent with its memory and no command.

Limitation, as the review recorded it: an agent revived outside the kit is only listed. The full `--changed` set was not repeated after the trace-row fix.

## Delivery commit
dfa2c85e6271b650f1aabeca86a958cddf20fcc9, review entry 16

## Approval
"Yes": completion approved. This covers the archive, one commit, integration into main, and publication and cleanup under the balanced policy. The same yes accepts the cleanup recommendations: drop proposed idea follow-up 2026-12-02-progress-control-panel, and close this planner session once cleanup has reported.

## Realized
Not asked: not a sequence item.

---

# 18 · blocker · change.complete / pending

entry: 18
kind: blocker
record: change-ledger
change: closed-agents-stay-stopped
action: change.complete
route: blocked
date: 2026-12-02
session: b6884dc9-7694-4f5d-b2c9-2912389af5e3
source: change.complete ready-to-archive guard table and the pre-integration check log
purpose: record why completion stopped before the archive
authority: none needed
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: pre-integration check failed on one timing budget under host load; nothing archived
task: none
step: ready-to-archive
of: none
safety: no
stop: none

## What stopped
At ready-to-archive the pre-integration check ended `fail` on tree 21645defd8e2ac949ba0ee180f248f7a419c3eae (default 08838e4a5, exit 1, 672.6 s, after a 293 s lock wait). The practice archive guard failed with it (integration-check-failed). The other guards passed; nothing was archived or integrated. Log: the change's practice-result store, check-run-1796240509968.log.

## What was tried
`--run` three times (the first two only waited for the background check). No re-run of the check: the cause below is known, and a re-run under the same load would not differ.

## Best explanation
Exactly one checker failed: complete:27 "change.complete: the pre-integration check, its waiver and its background run", which took 40.4 s against a 40 s budget (the failure line says 40124 ms). All other checkers passed (actions, execute, framework, interface, measure, records, server, session, trace). The run's own summary reports 4 cores at load 5.80, with many other units over budget (complete:28, session:21, execute, actions:7 and others) and the full run at 370.9 s against 360 s. The host was loaded by other governed runs. The delivery's files (session-adapter, cleanup-list, check-complete, check-session, session, framework, rules trace) are not implicated by the failing unit's output; this is a timing-budget miss, not a behaviour failure. Not proven: that the unit passes at lower load.

## What would unblock it
Either (a) re-run the pre-integration check when the host load is low (a fresh `change.complete --run` starts a new check), or (b) the owner's exact waiver of the pre-integration check at the acceptance stop, naming the change, the failing result (complete:27 at 40.1 s over a 40 s budget), the tree id above and the risk (a behaviour defect in the unit hidden by the timing miss). Recommendation: (a).

## Remaining work
Steps resolve-before-archive, archive-change, links-and-integration-check and record-completion, and the archived route. The acceptance entry (17, owner's yes) stays valid and is uncommitted in the worktree; the blocked route commits it with this entry.

---

# 19 · review disposition · review.dispose / pending

entry: 19
kind: review disposition
record: change-ledger
change: closed-agents-stay-stopped
action: review.dispose
route: resume
date: 2026-12-02
session: 8c72ca1d-63a6-44bd-bf10-65131f5d7dae
source: blocker 18; evidence 6 and 13; the pre-integration check log
purpose: decide the completion blocker
authority: the Owner direction section of this entry
base: 6b05afc0adf631128bb78465e48d22ee61b5465f
summary: Blocker 18: timing miss under load, reach none; resume change.complete to re-run the check
of: blocker 6, 18
coverage: bounded
reach: none
round: none (not a correction route)

## Lines
### Blocker 18
of: blocker 18
- **Source**: change.complete, step ready-to-archive.
- **Assessment**: The pre-integration check failed on one unit only: complete:27 took 40.1 s against a 40 s budget. The host load was 5.80 on 4 cores, and many other units were over budget too. The unit's output does not point at the delivery's files. The load average is now about 3, so a fresh check has a credible new reason to pass (`recovery.bounded`). No meaning, plan or delivery changes.
- **Disposition**: accepted, with no correction. Re-run the check at lower load. No waiver is needed unless the check fails again.
- **Class and reach**: fidelity; none; change.complete.
- **Affected surfaces and authority**: none changed. The authority is the owner's completion "Yes" in acceptance entry 17.

### Evidence 6
of: blocker 6
- **Source**: change.execute, task 3.1 (partly done).
- **Assessment**: Disposition entry 8 already disposed of this line, and evidence entry 13 completed task 3.1.
- **Disposition**: rejected as overtaken.
- **Class and reach**: fidelity; none; none.
- **Affected surfaces and authority**: none.

## Route
`resume` to change.complete, the action that raised blocker 18. It runs a fresh pre-integration check, and its acceptance stop asks for a waiver only if the check fails again. No live execution is running. No other open lines are waiting.

## Limitations
It is not proven that complete:27 passes at lower load. The re-run will show it.

---

# 20 · completion · change.complete / pending

entry: 20
kind: completion
record: change-ledger
change: closed-agents-stay-stopped
action: change.complete
route: archived
date: 2026-12-02
session: b6884dc9-7694-4f5d-b2c9-2912389af5e3
source: the step outputs of change.complete for change closed-agents-stay-stopped
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 17
base: 6854e4642ab2425b633b8df693b622e667d8fb9c
summary: change closed-agents-stay-stopped archived at openspec/changes/archive/2026-12-02-closed-agents-stay-stopped; pre-integration check: reused from f063e69f79e923194684bb77e270f33faaaabcc8, on the integrated tree f063e69f79e923194684bb77e270f33faaaabcc8 (identical-tree)
pending: 1

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change closed-agents-stay-stopped; branch change/closed-agents-stay-stopped; tip at entry 6854e4642ab2425b633b8df693b622e667d8fb9c. Delivery commit accepted: dfa2c85e6271b650f1aabeca86a958cddf20fcc9 (review.delivery entry 16). Default tip read for the practice archive: 08838e4a53803f3b327c2aa786c23cf2a4da15ab; for the last pre-integration check: 08838e4a53803f3b327c2aa786c23cf2a4da15ab.

## Practice archive and corrections
Practice archive: passed at 6854e4642ab2425b633b8df693b622e667d8fb9c on the default 08838e4a53803f3b327c2aa786c23cf2a4da15ab; archive path openspec/changes/archive/2026-12-02-closed-agents-stay-stopped; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/closed-agents-stay-stopped/practice.json. Corrections: none. An earlier pre-integration check (blocker entry 18) failed on one timing budget under host load (complete:27, 40.1 s over 40 s); a fresh check after the load fell passed, with no code change.

## Archive
Archived at openspec/changes/archive/2026-12-02-closed-agents-stay-stopped. Synchronized specs: openspec/specs/distribution-boundary/spec.md, openspec/specs/governance-framework/spec.md, openspec/specs/kit-self-governance/spec.md, openspec/specs/openspec-runtime-integration/spec.md, openspec/specs/repository-test-limits/spec.md, openspec/specs/test-suite-contract/spec.md, openspec/specs/toolkit-installation/spec.md; the comparison with the practice archive's saved digests passed. Links: verified from the archived location (0 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree f063e69f79e923194684bb77e270f33faaaabcc8 (default declaration: pass). Integrated tree f063e69f79e923194684bb77e270f33faaaabcc8 (checked tree f063e69f79e923194684bb77e270f33faaaabcc8): pre-integration check: reused from f063e69f79e923194684bb77e270f33faaaabcc8, on the integrated tree f063e69f79e923194684bb77e270f33faaaabcc8 (identical-tree). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at 08838e4a53803f3b327c2aa786c23cf2a4da15ab; mode: publishing.

## Success measures
1. Success 1: in real governed runs on this host, the count of archived agents still running stays at zero — confirmed: in real use
   pending: real use will show whether the count of archived agents still running stays at zero in governed runs on this host; read it with `osgk cleanup list` (its archived-agent section) at the next few completions, and reopen if any appears. The delivery's live check (task 4.1, evidence/live-check.txt) is supporting evidence only.

## Recovery
Not applicable.
