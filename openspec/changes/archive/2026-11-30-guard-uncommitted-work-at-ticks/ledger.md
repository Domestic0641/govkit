# Change ledger · change guard-uncommitted-work-at-ticks · `openspec/changes/guard-uncommitted-work-at-ticks/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.propose
route: meaning written
date: 2026-11-30
session: 86862d18-b6a2-4e4f-afde-1ac8eda27744
source: idea guard-bulk-rewrite-commands at ideas 19af6cbbd
purpose: record where this change came from
authority: owner: "Approve"
base: 19af6cbbd39bf05fb3a26fd503cd7fbf0790b54f
summary: single change from idea guard-bulk-rewrite-commands
idea: guard-bulk-rewrite-commands
item: none

## Idea
guard-bulk-rewrite-commands at `ideas` commit 19af6cbbd: intent v1, research reports 1–7, sequencing decision entry 6.

## Roadmap item
none (single change; idea-ledger sequencing decision entries 2 and 6).
Planning only: none

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.write
route: plan written
date: 2026-11-30
session: 86862d18-b6a2-4e4f-afde-1ac8eda27744
source: proposal, design at eeee01469; tasks.md drafted
purpose: self-check the plan's fidelity and that the meaning holds
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: pass: tasks carry the design; meaning holds
subject: specs and tasks
coverage: new
rigor: Focused
result: pass
execution-approved: yes
of: change › proposal v1; change › design v1; change › tasks v1

## Coverage and rigor
New plan, round 1. Focused: small kit change, reversible, behaviour enforced by code with tests.
reviewed commit: eeee01469a4a4568fab3e59c970e1de5f66d2731

## Isolation
none (self-check)

## Lines
### plan-documentation · documentation decision
of: change › design v1
- **Step and product**: plan-documentation; the documentation result is two framework.md paragraphs quoted whole in tasks 2.1 and 2.2, so no separate drafts.
- **Reference**: design "Documentation result".
- **Result**: pass

### write-plan · specs and tasks
of: change › tasks v1
- **Step and product**: write-plan; skip_specs matches `Specification impact: none`; tasks 1.1–3.1 each have a Proof; done items 1–3 named by task 3.1 and their tasks.
- **Reference**: proposal, design decisions 1–5, idea intent done items.
- **Result**: corrected: proofs for 2.1 and 2.2 used the kit's `rule` command, which from a worktree runs the primary checkout's kit; replaced with grep counts. Attempt 1.

### review-plan-fidelity · sound plan list
of: change › tasks v1
- **Step and product**: items (a)–(e).
- **Reference**: card list "A sound plan".
- **Result**: pass. Choices left open by the design (snapshot location in Git's directory; re-entry keeps the first snapshot; change folder excluded; the scope escape by naming the path in the evidence entry) follow decisions 2 and 4.

### meaning-still-holds
of: change › design v1
- **Step and product**: meaning-still-holds.
- **Reference**: approved proposal and design.
- **Result**: pass (yes).

## Limitations
Existing check-execute fixtures may meet the scope refusal; task 1.3 covers adjusting them. Agent-facing claim for the build.coding sentence: no behaviour change beyond the existing rule; not live-checked.

---

# 3 · review · review.planning / pending

entry: 3
kind: review
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: review.planning
route: findings
date: 2026-11-30
session: 86862d18-b6a2-4e4f-afde-1ac8eda27744
source: the chain at plan commit 9bfee469e
purpose: first review of the whole plan before execution
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: open: five plan findings (done 3 weakened, entry-only snapshot, owned-path parser and file list, regenerated paths, trace rows)
subject: intent; research; proposal and design; specs and tasks
coverage: new
rigor: Focused
result: open
execution-approved: yes
of: change › proposal v1; change › design v1; change › tasks v1

## Coverage and rigor
Coverage new (first plan review). Rigor Focused: a small, reversible kit change (two helpers, two refusals, two framework paragraphs) enforced by code with targeted tests; the main uncertainty is false stops from the scope check on existing fixtures, which task 1.3 covers. Round 1.
reviewed commit: 9bfee469efe580cfc95c66cc5ed64cc5ebb6fac9
baseline: 9bfee469efe580cfc95c66cc5ed64cc5ebb6fac9

## Isolation
Isolated in review.worker: first plan review at rigor Focused. Selection by role and tier through model-roles; selected and requested pair claude-bridge/claude-opus-5-5 low; actual pair unknown (no independent source). Validation report: one format problem (the reviewer's limitation item names no step); decision: usable, with that item kept as a limitation. Containment: read-only by provider configuration plus post-check (repository unchanged); not a sandbox. The presiding session did not execute any delivery.

## Lines
### objective-sound · intent v1
of: idea › intent v1
- **Step and product**: objective-sound at 9bfee469e.
- **Reference**: intent, idea summaries, active changes.
- **Result**: pass

### research-settled · research entries 1–7
of: idea › research report 1–7
- **Step and product**: research-settled at 9bfee469e.
- **Reference**: intent open questions Q1–Q8.
- **Result**: pass

### solution-follows · proposal and design
of: change › design v1
- **Step and product**: solution-follows at 9bfee469e.
- **Reference**: intent, research reports.
- **Result**: pass (findings recorded under done-items-reached and plan-faithful)

### done-items-reached · done 3 weakened
of: change › tasks v1
- **Step and product**: done-items-reached; done item 3 against decision 4 and task 1.3.
- **Reference**: intent done 3 ("stop the work for the owner").
- **Result**: open. The scope refusal is retry-safe and the executor clears it by naming the path in its own evidence entry, so the owner is never stopped for. Confidence high that it is weaker than worded, medium that it is material. Smallest remedy: record the owner's acceptance of the weaker done 3, or list executor-claimed paths in the tasks-done output for the delivery review. Surface: done 3, decision 4, task 1.3.

### done-items-reached · snapshot only at entry
of: change › tasks v1
- **Step and product**: done-items-reached; done item 1 against task 1.1.
- **Reference**: intent done 1 and 2.
- **Result**: open. Files dirtied after entry (owner or parallel unit) are neither saved nor protected; the design's risks omit this. Confidence medium. Smallest remedy: state the limit in the design's risks and the task 2.1 bullet, or re-snapshot new non-owned dirt at each tick. Surface: task 1.1, design Risks, task 2.1.

### plan-faithful · owned-path parser and file list
of: change › tasks v1; change › design v1
- **Step and product**: plan-faithful; task 1.3 owned-path source.
- **Reference**: `.openspec-kit/bin/lib/change-place.mjs` designPaths (heading form containing "may change"); research Q1 (reuse existing ownership facts).
- **Result**: open. Task 1.3 reads only an inline line; the existing parser reads a heading form, so heading-form designs would get false refusals and this design's inline line is unseen by the existing parser. Also `.openspec-kit/bin/action.mjs`, edited by tasks 1.2 and 1.3, is missing from the design's file list. Confidence high (verified). Smallest remedy: reuse or extend designPaths to accept both forms with a fixture each; add `action.mjs` to the file list.

### plan-faithful · regenerated paths
of: change › design v1; change › tasks v1
- **Step and product**: plan-faithful; documentation decision and file list.
- **Reference**: design file list, proposal Impact.
- **Result**: open. "files the kit regenerates" are not backticked and no task names a regeneration step; either none exist or they would trip the new scope check. Confidence medium. Smallest remedy: name the paths or state none, with a regeneration step in 2.1/2.2 if any.

### plan-faithful · trace rows and docs
of: change › design v1
- **Step and product**: plan-faithful; documentation decision.
- **Reference**: `.openspec-kit/trace/table/actions.md` practice for new framework sentences; design file list naming `docs/` entries.
- **Result**: open. No decision on trace rows for the two new paragraphs; no `docs/` file lists execute refusals, so a reasoned "none" is needed. Confidence medium. Smallest remedy: state the trace-row decision (and list the file if added) and record "none" for `docs/`.

### envelope-and-sequence · envelope
of: change › design v1
- **Step and product**: envelope-and-sequence.
- **Reference**: design Effect envelope.
- **Result**: pass (local only; file-list gap carried by the plan-faithful line).

### execute-now-or-hold
of: entries 1–2
- **Step and product**: not judged: lines are open.
- **Reference**: card step 8.
- **Result**: pass (not reached)

## Limitations
The reviewer had no git access: the approval-commit diff, the ideas-ref records, symlink and submodule handling by `git hash-object`, and check-framework behaviour on the new sentences were not verified by it. No tests ran.

---

# 4 · review disposition · review.dispose / pending

entry: 4
kind: review disposition
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: review.dispose
route: correct plan
date: 2026-11-30
session: 86862d18-b6a2-4e4f-afde-1ac8eda27744
source: review entry 3 lines 4–8; design, tasks, intent done items; change-place.mjs
purpose: dispose the first plan review's five open findings
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: accepted or narrowed all five; reach plan; correct plan, bounded
of: review 3 lines 4, 5, 6, 7, 8
reach: plan
coverage: bounded
round: 2 of the current count; stopped at the limit: no

## Round
Round 2 of the current count (round 1 was the idea-ledger disposition entry 4, more research). Limit not reached.

## Lines
### done 3 weakened
of: review 3 line 4
- **Source**: review.planning, done-items-reached (isolated reviewer).
- **Assessment**: Verified. Done 3 says out-of-scope changes stop the work for the owner; decision 4 makes the scope refusal clearable by the executor with a recorded reason. The owner approved that decision explicitly ("proceed with a recorded reason" was presented and approved), so the meaning holds; the gap is that the owner does not see the claimed paths.
- **Disposition**: narrowed. Not accepted: changing the refusal to a hard owner stop (that would reverse approved decision 4). Accepted: make every path the executor claimed outside the design's list visible for the delivery review and the owner's acceptance.
- **Class and reach**: fidelity; plan; change.write. Realization: `tasks done` output (or task 3.1's evidence entry) lists every path owned only through an evidence entry's "Path or commit", with its reason.
- **Affected surfaces and authority**: tasks 1.3 and 3.1; origin entry 1 approval.
- **Sequence impact**: none.

### snapshot only at entry
of: review 3 line 5
- **Source**: review.planning, done-items-reached.
- **Assessment**: Verified: files dirtied by others after entry are not saved; scope check still catches executor writes outside owned paths but they are not restorable from a backup.
- **Disposition**: accepted as a stated limit (the smaller remedy); re-snapshotting at each tick is not accepted (would also save the executor's own stray rewrites as "entry" state).
- **Class and reach**: fidelity; plan; change.write. Realization: state the limit in the plan and in the task 2.1 bullet.
- **Affected surfaces and authority**: tasks preamble, task 2.1; origin entry 1.
- **Sequence impact**: none.

### owned-path parser and file list
of: review 3 line 6
- **Source**: review.planning, plan-faithful.
- **Assessment**: Verified in `.openspec-kit/bin/lib/change-place.mjs` designPaths: it reads backticks under a heading containing "may change"; task 1.3 reads only an inline line. `action.mjs` is edited by tasks 1.2–1.3 but not listed in the design's files.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: task 1.3 extends designPaths to accept both the heading form and the inline `Files and state it may change:` line, with a fixture for each, and uses it; design's file list adds `.openspec-kit/bin/action.mjs` and `.openspec-kit/bin/lib/change-place.mjs`.
- **Affected surfaces and authority**: design "Files and state it may change", task 1.3; origin entry 1 (files directly related to the approved result).
- **Sequence impact**: none.

### regenerated paths
of: review 3 line 7
- **Source**: review.planning, plan-faithful.
- **Assessment**: Verified: no committed file renders the change.execute or build.coding text outside `framework.md` and its trace/reference tables; cards render at run time, and build.coding is not in the AGENTS.md static block.
- **Disposition**: accepted: state "none" and remove the non-backticked regenerated-files item.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: design file list, proposal Impact wording (fidelity), tasks 2.1–2.2; origin entry 1.
- **Sequence impact**: none.

### trace rows and docs
of: review 3 line 8
- **Source**: review.planning, plan-faithful.
- **Assessment**: Verified: `.openspec-kit/trace/table/actions.md` carries rows for neighbouring sentences; no `docs/` file lists execute refusals.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: the documentation decision states whether trace rows are added for the two new paragraphs (adding the file to the list if so) and records "none" for `docs/` with its reason.
- **Affected surfaces and authority**: design Documentation result and file list, tasks 2.1–2.2; origin entry 1.
- **Sequence impact**: none.

## Owner direction
none

## Route
correct plan → change.write: every accepted line is a fidelity correction within the approved meaning, so the earliest layer reached is the plan. Coverage bounded. No live execution. No other open lines wait.

## Limitations
The claim that symlinks and submodules behave under `git hash-object` was not verified; left to task 1.1's implementation and fixtures.

## Execution stop

this session's own unit prior-practice was executing here at 5eae257bc: execution-stop discarded nothing of it; its edits are kept as unverified edits of a stopped unit (the revised plan unwinds or re-proves them)

---

# 5 · review · change.write / pending

entry: 5
kind: review
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.write
route: plan written
date: 2026-11-30
session: 86862d18-b6a2-4e4f-afde-1ac8eda27744
source: tasks.md corrected for disposition entry 4
purpose: self-check the corrected plan and apply the five routed lines
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: corrected: five routed lines applied in tasks.md; meaning holds
subject: specs and tasks
coverage: bounded
rigor: Focused
result: corrected
execution-approved: yes
of: change › tasks v2

## Coverage and rigor
Bounded correction of the plan at 6f6db2cad (baseline 9bfee469e). Focused, as the first review. Round 2 of the current count.
reviewed commit: 6f6db2cad6c203898b80fc1ef3809bf2e3919bc4

## Isolation
none (self-check)

## Lines
### incoming · done 3 weakened
of: review 3 line 4; disposition 4
- **Step and product**: tasks 1.3 and 3.1.
- **Reference**: disposition 4 realization.
- **Result**: corrected: `tasks done` prints `claimed in evidence:` lines; task 3.1 states how done 3 is met. Applied. Attempt 1.

### incoming · snapshot only at entry
of: review 3 line 5; disposition 4
- **Step and product**: tasks preamble, task 2.1 bullet.
- **Reference**: disposition 4.
- **Result**: corrected: limit stated in both. Applied.

### incoming · owned-path parser and file list
of: review 3 line 6; disposition 4
- **Step and product**: task 1.3, tasks preamble.
- **Reference**: disposition 4; `change-place.mjs` designPaths.
- **Result**: corrected: task 1.3 extends designPaths for both forms with a fixture each. Divergence: design.md is frozen at this action (readiness check 2), so `action.mjs` and `change-place.mjs` are named in the tasks preamble's owned-file list, which the scope check reads, rather than in design.md. Applied.

### incoming · regenerated paths
of: review 3 line 7; disposition 4
- **Step and product**: tasks preamble.
- **Reference**: disposition 4.
- **Result**: corrected: states none, with the reason. Applied.

### incoming · trace rows and docs
of: review 3 line 8; disposition 4
- **Step and product**: tasks 2.1, 2.2, preamble.
- **Reference**: disposition 4; trace table practice (actions.md row for "A unit file removed by hand").
- **Result**: corrected: one trace row per new paragraph, with grep proofs; `docs/` none with reason. Applied.

### plan-documentation · documentation decision
of: change › design v1
- **Step and product**: remade for the trace rows and docs none.
- **Reference**: docs.one-owner.
- **Result**: pass

### write-plan · tasks
of: change › tasks v2
- **Step and product**: no backticked Proof item removed; done items 1–3 named.
- **Reference**: readiness checks.
- **Result**: pass

### review-plan-fidelity · sound plan list
of: change › tasks v2
- **Step and product**: items (a)–(e), whole tasks.md re-read.
- **Reference**: card list.
- **Result**: pass

### meaning-still-holds
of: change › design v1
- **Step and product**: meaning-still-holds.
- **Reference**: approved proposal and design.
- **Result**: pass (yes)

## Limitations
The trace-row form for an added rule paragraph in rules.md is left to the executor to match its neighbours.

---

# 6 · review · review.planning / pending

entry: 6
kind: review
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: review.planning
route: plan passed
date: 2026-11-30
session: 86862d18-b6a2-4e4f-afde-1ac8eda27744
source: the chain at plan commit d2efcd6aa; entries 3–5
purpose: bounded re-review of the corrected plan before execution
authority: owner: "Approve" (origin entry 1)
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: pass: five corrections close the findings; execute now
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v2

## Coverage and rigor
Bounded (set by disposition entry 4); baseline 9bfee469e, reviewed d2efcd6aa. Rechecked only what the correction touched: tasks preamble, 1.3, 2.1, 2.2, 3.1. Focused, as before. Round 2 of the current count.
reviewed commit: d2efcd6aa250cb80bf4873083c946cf00e065576
baseline: 9bfee469efe580cfc95c66cc5ed64cc5ebb6fac9

## Isolation
In context, by the presiding planner (a correction round; rule review.isolation). The planner is checking its own plan. No delivery exists.

## Lines
### objective-sound · intent
of: idea › intent v1
- **Step and product**: unchanged by the correction.
- **Reference**: entry 3 line.
- **Result**: pass

### research-settled · research
of: idea › research report 1–7
- **Step and product**: unchanged.
- **Reference**: entry 3 line.
- **Result**: pass

### solution-follows · proposal and design
of: change › design v1
- **Step and product**: proposal and design unchanged since approval except the Execution direction section ("none").
- **Reference**: approval commit eeee01469.
- **Result**: pass

### done-items-reached · done items
of: change › tasks v2
- **Step and product**: done 1 (1.1, 2.2), done 2 (1.2), done 3 (1.3 with `claimed in evidence:` listing; 3.1 states how it is met). Snapshot limit stated openly.
- **Reference**: intent done items; entry 3 lines 4–5.
- **Result**: pass

### plan-faithful · tasks
of: change › tasks v2
- **Step and product**: designPaths extended for both forms with fixtures; owned-file list in tasks completes design's list (design frozen); regenerated paths none; trace rows planned with grep proofs; `docs/` none. Execution direction none; no owner direction in disposition 4. No large test.
- **Reference**: entry 3 lines 6–8; disposition 4.
- **Result**: pass

### envelope-and-sequence · envelope
of: change › design v1
- **Step and product**: added files (`change-place.mjs`, trace tables) are kit files directly related to the approved result; local effects only. Not a sequence item.
- **Reference**: design Effect envelope; owner.authority "what an approval reaches".
- **Result**: pass

### execute-now-or-hold · execution
of: entry 1
- **Step and product**: no line open; the owner approved the meaning ("Approve") without "plan only"; findings fixed inside it.
- **Reference**: origin entry 1.
- **Result**: pass: execute now, apart (not a simple change: it had an isolated review).

## Limitations
design.md's file list still omits two files and mentions regenerated files; the tasks preamble records the correct list. Not live-checked: agent behaviour for the build.coding sentence (recorded as no behaviour change expected).

---

# 7 · evidence · change.execute / pending

entry: 7
kind: evidence
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.execute
route: tasks done
date: 2026-11-30
session: 3ca509af-d24c-4c14-9ffe-94f8193accd7
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done, with its verification
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: task 1.1 done: Task 1.1: `entrySnapshot` saves every file already uncommitted outside the change folder, as blobs, in a snapshot file i
task: 1.1
outcome: done

## Number
1

## Claim
Task 1.1: `entrySnapshot` saves every file already uncommitted outside the change folder, as blobs, in a snapshot file inside Git's own directory; re-entry keeps the first record; the run block prints the `dirty at entry:` line.

## Command or observation
`node .openspec-kit/bin/check-execute.mjs 18` (new group "dirty at entry"): a fixture with a modified tracked file and an untracked file gets a snapshot naming exactly those two, with blob ids that `git cat-file -e` finds; a second entry leaves the snapshot file byte-identical; a change-folder file is not recorded; the run block shows `dirty at entry: 2 file(s) saved (restore with git cat-file blob <id> > <path>)`.

## Result
Passed. Supported within the fixture's conditions (one tracked-modified and one untracked file).

## Path or commit
`.openspec-kit/bin/lib/execute.mjs`, `.openspec-kit/bin/check-execute.mjs`

## Limitation
The snapshot is taken once, at entry (the plan's stated limit). Symlinks and directories are not saved (only regular files).

## Verification
pass: the group's snapshot, byte-identical re-entry, change-folder exclusion and run-block line assertions all pass.

---

# 8 · evidence · change.execute / pending

entry: 8
kind: evidence
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.execute
route: tasks done
date: 2026-11-30
session: 3ca509af-d24c-4c14-9ffe-94f8193accd7
source: task 1.2 of tasks.md, its proof and the delivered work
purpose: record task 1.2 as done, with its verification
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: task 1.2 done: Task 1.2: `dirtCheck` refuses `--tick` and `tasks done` with `dirt-touched (stop)` when a saved file has changed, printi
task: 1.2
outcome: done

## Number
2

## Claim
Task 1.2: `dirtCheck` refuses `--tick` and `tasks done` with `dirt-touched (stop)` when a saved file has changed, printing the exact restore command, and accepts again after that command is run; with no snapshot it returns null.

## Command or observation
`node .openspec-kit/bin/check-execute.mjs 18`: after editing the saved `b.txt`, `X.tick` refuses with `dirt-touched (stop): b.txt (restore: git cat-file blob <id> > 'b.txt')`, leaves tasks.md and HEAD unchanged, does not name the unchanged `new.txt`; the printed command is run through `sh` and `b.txt` equals its entry content; the tick then succeeds. `tasks done` (through `AC.route`) refuses the same way with "Nothing was committed." and HEAD unchanged. Before the snapshot exists `dirtCheck` returns null. The restore path is single-quoted, with an embedded single quote written as `'\''` (delivery correction, review 14 line 2): the same group saves a file named `sp ace's.txt`, changes it, runs the printed command through `sh`, and checks that file is restored and a decoy `sp.txt` is untouched.

## Result
Passed.

## Path or commit
`.openspec-kit/bin/lib/execute.mjs`, `.openspec-kit/bin/action.mjs`, `.openspec-kit/bin/check-execute.mjs`

## Limitation
Corrected within the task: `tick()` runs the check after the evidence checks and before any write, as planned. A file saved at entry that the task legitimately needs to change is refused until restored or the blocked route is taken (design decision 3).

## Verification
pass (re-verified after the quoting correction, group 18 passes): refusal text, unchanged state, restore command and acceptance afterwards were all asserted and pass.

---

# 9 · evidence · change.execute / pending

entry: 9
kind: evidence
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.execute
route: tasks done
date: 2026-11-30
session: 3ca509af-d24c-4c14-9ffe-94f8193accd7
source: task 1.3 of tasks.md, its proof and the delivered work
purpose: record task 1.3 as done, with its verification
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: task 1.3 done: Task 1.3: `designPaths` also reads the inline `Files and state it may change:` line; `scopeCheck` refuses `--tick` and `
task: 1.3
outcome: done

## Number
3

## Claim
Task 1.3: `designPaths` also reads the inline `Files and state it may change:` line; `scopeCheck` refuses `--tick` and `tasks done` with `out-of-scope (retry-safe)` for a changed path owned by nothing; `tasks done` prints a `claimed in evidence:` line for each path owned only through an evidence entry.

## Command or observation
`node .openspec-kit/bin/check-execute.mjs` (whole file, 18 groups, 0 problems) and `node .openspec-kit/bin/check-actions.mjs` (0 problems). Group 18 shows: `designPaths` for a heading-form and an inline-form design; a tick refused for `stray.txt` (while `lib/x.js`, under the design's backticked `lib/`, is accepted); accepted once an evidence entry's "Path or commit" names `stray.txt`; `tasks done` refusing `out-of-scope` for `other.txt` with nothing committed, and passing with `claimed in evidence: stray.txt (entry <n>)`.
Two deviations from the literal wording, both needed for the plan's own proof to hold: (a) the scope check ignores a path saved at entry and unchanged since (the dirt check owns changed ones), because otherwise pre-existing uncommitted work would refuse every tick and the "accepted after restore" proof could not pass; (b) existing fixtures: the default design of `scratchExecution` now has a `Files and state it may change:` line naming `a.txt`, `b.txt`, `README.md`, `done-body.md`, and the fixture repository's `info/exclude` ignores `/follow-ups/` as the project's `.gitignore` does. These are the fixture edits the task asked to record.

## Result
Passed.

## Path or commit
`.openspec-kit/bin/lib/change-place.mjs`, `.openspec-kit/bin/lib/execute.mjs`, `.openspec-kit/bin/action.mjs`, `.openspec-kit/bin/check-execute.mjs`, `.openspec-kit/bin/check-lib/delivered-fixture.mjs` (the fixture edits above; not named in the plan's file list, claimed here with that reason)

## Limitation
Ownership by a backticked token in tasks.md or an evidence entry is by exact path or trailing-slash directory; a token naming a directory without a trailing slash covers nothing.

## Verification
pass: the full check-execute run and check-actions pass with the fixture edits recorded.

---

# 10 · evidence · change.execute / pending

entry: 10
kind: evidence
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.execute
route: tasks done
date: 2026-11-30
session: 3ca509af-d24c-4c14-9ffe-94f8193accd7
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done, with its verification
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: task 2.1 done: Task 2.1: the `change.execute` card names both refusals and how to answer them, and the trace table has its row.
task: 2.1
outcome: done

## Number
1

## Claim
Task 2.1: the `change.execute` card names both refusals and how to answer them, and the trace table has its row.

## Command or observation
`node .openspec-kit/bin/check-framework.mjs` passes; `grep -c "Uncommitted work and scope" .openspec-kit/framework.md` prints 1 and the same for `.openspec-kit/trace/table/actions.md` prints 1. The bullet follows "A unit file removed by hand." in `are-the-tasks-done`.

## Result
Passed. One wording trim from the task's text: "printing the exact restore command for each" became "printing each one's restore command", and "by its exact path" was dropped, because the card was 75019 bytes against its 75000-byte limit in card-weight.md; the meaning is unchanged.

## Path or commit
`.openspec-kit/framework.md`, `.openspec-kit/trace/table/actions.md`

## Limitation
none

## Verification
pass: check-framework passes (budget and placement tables included) and both counts are 1.

---

# 11 · evidence · change.execute / pending

entry: 11
kind: evidence
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.execute
route: tasks done
date: 2026-11-30
session: 3ca509af-d24c-4c14-9ffe-94f8193accd7
source: task 2.2 of tasks.md, its proof and the delivered work
purpose: record task 2.2 as done, with its verification
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: task 2.2 done: Task 2.2: `build.coding` carries the "Scoped rewriting tools" paragraph after "The smallest focused change.", with its t
task: 2.2
outcome: done

## Number
1

## Claim
Task 2.2: `build.coding` carries the "Scoped rewriting tools" paragraph after "The smallest focused change.", with its trace entry.

## Command or observation
`node .openspec-kit/bin/check-framework.mjs` passes; `grep -c "Scoped rewriting tools" .openspec-kit/framework.md` prints 1; `grep -c "guard-uncommitted-work-at-ticks" .openspec-kit/trace/table/rules.md` prints 1. The trace entry is a "New text" table under `build.coding` (the form the checker accepts for added text) and the section's introduction says the rule is unchanged but for one added paragraph; the task's `rule · added` placement is not a placement the checker defines.

## Result
Passed. No behaviour change expected beyond the rule's existing "no opportunistic rewrites or formatting churn"; enforcement is tasks 1.2 and 1.3.

## Path or commit
`.openspec-kit/framework.md`, `.openspec-kit/trace/table/rules.md`

## Limitation
The rule text alone enforces nothing; tasks 1.2 and 1.3 do.

## Verification
pass: check-framework passes and the three counts are as the proof states.

---

# 12 · evidence · change.execute / pending

entry: 12
kind: evidence
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.execute
route: tasks done
date: 2026-11-30
session: 3ca509af-d24c-4c14-9ffe-94f8193accd7
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done, with its verification
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: task 3.1 done: Task 3.1: the idea's done items are met by the passing evidence of the tasks that deliver them.
task: 3.1
outcome: done

## Number
1

## Claim
Task 3.1: the idea's done items are met by the passing evidence of the tasks that deliver them.

## Command or observation
Read the ledger entries of tasks 1.1, 1.2, 1.3, 2.1 and 2.2 (all recording a pass). Done 1 (scoped runs; status recorded before rewriting): task 1.1 (the status of every dirty file saved at entry) and task 2.2 (the scoped-tools paragraph). Done 2 (exact-path restore; stop instead of reverting others' work): task 1.2 (the `dirt-touched (stop)` refusal printing the exact restore command). Done 3 (owned-path comparison at progress points and before the commit): task 1.3 (`out-of-scope` at `--tick` and `tasks done`). Done 3's "stop the work for the owner" is met as a refusal the executor clears only by recording the path and its reason, which `tasks done` then lists as `claimed in evidence:` (approved design decision 4).

## Result
Passed.

## Path or commit
none

## Limitation
Done items 4 and 5 were dropped by the owner (design, "Owner answers").

## Verification
pass: each done item maps to a task whose entry records a pass.

---

# 13 · evidence · change.execute / pending

entry: 13
kind: evidence
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.execute
route: tasks done
date: 2026-11-30
session: 3ca509af-d24c-4c14-9ffe-94f8193accd7
source: the delivered kit changes
purpose: Tests run before the delivery commit
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: check-execute, check-framework and check-actions pass on the delivery
task: none
outcome: done

## Number
none

## Claim
The delivery (execute.mjs, action.mjs, change-place.mjs, check-execute.mjs, the fixture, framework.md and the trace tables) passes the targeted checkers the tasks name.

## Command or observation
`node .openspec-kit/bin/check-execute.mjs` (18 groups, 0 problems, 37 s); `node .openspec-kit/bin/check-framework.mjs` (no failing line, including the card budget and placement tables); `node .openspec-kit/bin/check-actions.mjs` (0 problems).

## Result
Passed. The full pre-integration check was not run (change.complete runs it).

## Path or commit
none

## Limitation
Only the targeted checkers ran, per the test budget.

## Verification
pass: all three commands exited cleanly on the final tree.

---

# 14 · review · review.delivery / pending

entry: 14
kind: review
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: review.delivery
route: findings
date: 2026-11-30
session: 86862d18-b6a2-4e4f-afde-1ac8eda27744
source: the delivery at 1550143de against baseline d2efcd6aa; isolated reviewer c33aeb63
purpose: review the first complete delivery against the plan, documents and done items
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: open: the printed restore command leaves the path unquoted; other steps pass
subject: implementation
coverage: new
rigor: Focused
result: open
execution-approved: yes
of: change › tasks v2; entries 7–13

## Coverage and rigor
First complete delivery: coverage new, so the whole delivery is in scope (8 kit files plus the ledger and tasks). Rigor Focused, as set for this change's plan. The change adds two refusals and a scope check to a kit execution helper. It is reversible, the checker fixtures prove it directly, and no security or permission factor applies. Round 1 of a new count (the first review of a complete delivery).
reviewed commit: 1550143de3abad051d16511e0fa6ac2c25a47d50
baseline: d2efcd6aa250cb80bf4873083c946cf00e065576

## Isolation
Isolated in review.worker (the first delivery review at rigor above Verification). The selection came from model-roles: the selected and requested pair was claude-bridge/claude-opus-5-5 low; the actual pair is unknown, since no independent source reports it. Reviewer c33aeb63, packet 2. Post-check: the repository is unchanged. Format problems: result items 5–8 name no step. Decision: usable, with those items taken as limitations below. Containment: read-only by provider configuration plus the post-check, not a sandbox. The presiding session did not execute the delivery (executor 3ca509af did).

## Lines

### review-delivery · implementation against tasks and design
of: change › tasks v2; entries 7–13
- **Step and product**: review-delivery; code, fixtures and evidence at 1550143de.
- **Reference**: tasks v2, design (decisions 1–4, specification impact none), evidence entries 7–13.
- **Result**: pass. All six tasks are ticked, and evidence entries 7–12 each verify one. `entrySnapshot`, `dirtCheck` and `scopeCheck`/`claimedInEvidence` in `execute.mjs`, the calls in `tick()` and `tasksDoneCheck`, and `designPaths` reading both forms all match the design. Two departures are recorded in entry 9 (an exemption for paths saved at entry and unchanged since, and the fixture edit). Both stay within decisions 3–4. `delivered-fixture.mjs` is claimed in evidence by the approved mechanism. The code follows the existing patterns. Check group 18 is a targeted fixture group, not a large test. The pre-integration check was not run.

### review-delivery · restore command quoting
of: change › tasks v2 task 1.2; entry 8
- **Step and product**: review-delivery; `restoreCmd` at `.openspec-kit/bin/lib/execute.mjs:134`, at 1550143de.
- **Reference**: task 1.2 and done item 2 (exact-path restore).
- **Result**: open. Claim: `restoreCmd` prints `git cat-file blob <id> > <path>` and `rm <path>` with the path unquoted, so a saved path with spaces or shell metacharacters gives a command that writes or removes the wrong file. The refusal tells the executor to run that command. Evidence: the code (confirmed by the presiding session) and a fixture that covers only `b.txt`. Confidence: high that the defect exists, low to medium for frequency. Smallest remedy: single-quote the path in `restoreCmd`, escaping embedded quotes, and add one fixture path that contains a space. Affected surface: task 1.2, `dirtCheck`'s refusal text, done item 2.

### documents-match-plan · delivered paragraphs and trace rows
of: change › tasks v2 tasks 2.1–2.2; entries 10–11
- **Step and product**: documents-match-plan; `framework.md` (change.execute bullet, build.coding paragraph) and the trace tables, at 1550143de.
- **Reference**: the drafted texts in tasks 2.1–2.2 and the preamble's statement that there are no regenerated files and no docs.
- **Result**: pass. Both paragraphs and both trace rows are delivered. The card bullet keeps the refusals, their classes, how to clear each, the snapshot limit and "never revert in bulk". Recorded divergences: "by its exact path" was dropped from the bullet for the size budget (the refusal message still says it), and the trace uses the "New text" form. Both keep the meaning. No omission was exposed.

### outcome-evidenced · evidence per done item
of: idea › intent v1; entries 7–13
- **Step and product**: outcome-evidenced; evidence entries 7–13 against the intent's done items.
- **Reference**: done items 1–3, the design, and dispositions 4 and 6.
- **Result**: pass. Done 1: entries 7 and 11. Done 2: entry 8 (refusal, unchanged state, restore run through `sh`, then accepted). Done 3: entry 9 (`out-of-scope` at `--tick` and `tasks done`, plus the `claimed in evidence:` listing), met as an executor-clearable refusal as narrowed in entry 4. There is no overbuild, and the limits are stated (regular files only, snapshot at entry only, targeted checks only). The `build.coding` sentence is not claimed to change agent behaviour.

## Limitations
- The reviewer had no shell: it did not run the checkers or reproduce the passes in entries 7–13, and it read the changed surfaces instead of the diff.
- The project's per-test criteria (`docs/testing.md`) were not read; test item (k) was judged only as "not a large test".
- Done item 1 says agents record `git status` before rewriting many files. The delivered rule scopes rewrites, and the kit saves status once, at entry. The plan reviews (entries 3 and 6) accepted this mapping, so it is not reopened here; the owner should see it at acceptance.
- Not examined: ignored files (excluded by `--exclude-standard`), symlinks and submodules (only regular files are saved), and the expiry of the saved blobs (a risk the design accepts).

---

# 15 · review disposition · review.dispose / pending

entry: 15
kind: review disposition
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: review.dispose
route: rework
date: 2026-11-30
session: 86862d18-b6a2-4e4f-afde-1ac8eda27744
source: review entry 14 line 2; task 1.2, evidence entry 8, execute.mjs at 8ac05e24d
purpose: dispose the one open delivery finding
authority: owner: "continue w another correction round"
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: accepted: quote the restore path; reach delivery; rework, bounded; owner continued past the limit
of: review 14 line 2
reach: delivery
coverage: bounded
round: 3 of the current count; stopped at the limit: yes

## Round
The owner continued the count past the limit: "continue w another correction round" (--continue).
Round 3 of the current count, as the kit counts it from disposition entry 4 (round 2). Rule `review.correction-routing` says the first review of a complete delivery opens a new count; the route command counts across, so this run stopped at the limit. Owner's decision: continue with another correction round ("continue w another correction round").

## Lines

### review 14 line 2 · restore command quoting
of: review 14 line 2
- **Source**: review.delivery, step review-delivery (isolated reviewer c33aeb63).
- **Assessment**: Verified at `.openspec-kit/bin/lib/execute.mjs:134`: `restoreCmd` interpolates the path unquoted into `git cat-file blob <id> > <path>` and `rm <path>`. The `dirt-touched` refusal tells the executor to run that exact command. For a path with spaces or shell metacharacters it writes or removes the wrong file, which defeats done item 2 (exact-path restore) in exactly the case it protects. Fixing it changes only the printed text for such paths. Plain paths keep the same behaviour. No proof input is removed, and one fixture path is added.
- **Disposition**: accepted. Concrete current consequence: a printed recovery command can damage a file other than the one meant.
- **Class and reach**: fidelity; delivery; addressed to change.execute. Realization: single-quote the path in `restoreCmd` (escaping embedded single quotes as `'\''`), add one saved path with a space to check group 18 in `check-execute.mjs`, and run the printed command through `sh` in the fixture. Update evidence entry 8.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/execute.mjs`, `.openspec-kit/bin/check-execute.mjs`, evidence entry 8. Authority: the approval of the meaning ("Approve", origin entry 1), with execution approved at entry 6. The fix stays within task 1.2 and the local-only envelope.
- **Sequence impact**: none (single change).

## Owner direction
"continue w another correction round", the owner's reply to the round-limit stop, choosing to continue with another correction round.

## Route
rework → change.execute, because the plan holds and only the delivered code is wrong. Coverage bounded: `review.delivery` rechecks this in context, limited to `restoreCmd`, group 18 and entry 8. No live execution was running. No other open lines remain.

## Limitations
The presiding session did not run the fixture. It confirmed the defect by reading the code only.

---

# 16 · evidence · change.execute / pending

entry: 16
kind: evidence
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.execute
route: tasks done
date: 2026-11-30
session: 563a7699-058e-4fb6-9f76-6970cc9b7c23
source: the restore quoting correction and the delivered kit changes
purpose: Tests run before the delivery commit, after the round 3 correction
authority: none
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: check-execute, check-framework and check-actions pass after the restore quoting correction
task: none
outcome: done

## Number
none

## Claim
After the restore-command quoting correction (review 14 line 2), the delivery still passes the targeted checkers, and the printed restore command is safe for a path with a space and a single quote.

## Command or observation
Rerun with the correction staged: `node .openspec-kit/bin/check-execute.mjs` (18 groups, 0 problems, 37.1 s; group 18 now also saves `sp ace's.txt`, runs the printed command through `sh` and checks only that file is restored); `node .openspec-kit/bin/check-framework.mjs` (no failing line); `node .openspec-kit/bin/check-actions.mjs` (0 problems).

## Result
Passed. Evidence entry 8 updated for the quoting. The full pre-integration check was not run (change.complete runs it). Not run: group 18 against the unquoted code to show it fails.

## Path or commit
none

## Limitation
None beyond the above.

## Verification
pass: the three commands passed on the corrected delivery; the quoting is asserted by group 18.

---

# 17 · evidence · change.execute / pending

entry: 17
kind: evidence
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.execute
route: tasks done
date: 2026-11-30
session: 563a7699-058e-4fb6-9f76-6970cc9b7c23
source: disposition entry 15, review 14 line 2 (restore command quoting); task 1.2, execute.mjs, check-execute.mjs group 18
purpose: Apply the routed line: quote the printed restore path
authority: owner: continue w another correction round (entry 15)
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: task 1.2 reworked: restore command single-quotes the path; group 18 covers a path with a space and a quote
task: 1.2
outcome: done

## Number
2

## Claim
Task 1.2, line 2 of review 14 (entry 15): the restore command printed by `dirt-touched` single-quotes the path, escaping an embedded single quote as `'\''`, so running it restores only the intended file for a path with spaces or quotes.

## Command or observation
`restoreCmd` in `.openspec-kit/bin/lib/execute.mjs` now uses a `shq` helper for both the `git cat-file blob <id> > '<path>'` and `rm '<path>'` forms. Group 18 of `check-execute.mjs` expects the quoted form for `b.txt`, and saves `sp ace's.txt`, changes it, runs the printed command through `sh`, and checks that file is restored and a decoy `sp.txt` is untouched. `node .openspec-kit/bin/check-execute.mjs` ran 18 groups with 0 problems.

## Result
Passed. Evidence entry 8 was updated for the quoting.

## Path or commit
`.openspec-kit/bin/lib/execute.mjs`, `.openspec-kit/bin/check-execute.mjs`

## Limitation
Plain paths keep the same behaviour apart from the added quotes. Group 18 was not run against the unquoted code to show it fails.

## Verification
pass: the quoted command restores the odd-named file only, and plain-path refusal text and acceptance are unchanged.

---

# 18 · review · review.delivery / pending

entry: 18
kind: review
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: review.delivery
route: delivery passed
date: 2026-11-30
session: 86862d18-b6a2-4e4f-afde-1ac8eda27744
source: the correction at 91de9f577 against baseline 1550143de; evidence entries 16–17
purpose: recheck the restore-quoting correction routed by disposition entry 15
authority: none needed
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: pass: restore command quotes the path; group 18 proves it; finding closed
subject: implementation
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: entries 15–17

## Coverage and rigor
Bounded recheck of the correction since 1550143de (entry 14's delivery commit): `restoreCmd` in `execute.mjs`, check group 18 in `check-execute.mjs`, and evidence entries 16–17. Rigor Focused, unchanged. Round 3 of the current count, continued by the owner's words in entry 15. Nothing else changed, so earlier proof stands (entry 14).
reviewed commit: 91de9f57748270e63cf904b765b908f2ccd5a0bd
baseline: 1550143de3abad051d16511e0fa6ac2c25a47d50

## Isolation
In context, as a correction round (rule review.isolation). The presiding session did not execute the correction (executor 563a7699 did).

## Lines

### review-delivery · restore quoting correction (incoming item)
of: review 14 line 2; disposition 15
- **Step and product**: review-delivery; `restoreCmd` and `shq` at `.openspec-kit/bin/lib/execute.mjs:134`, at 91de9f577.
- **Reference**: disposition entry 15's realization; task 1.2.
- **Result**: pass (applied). The path is single-quoted, and embedded quotes are escaped as `'\''`, for both the `git cat-file` and the `rm` forms. Group 18 now saves `sp ace's.txt` next to a decoy `sp.txt`, runs the printed command through `sh`, and confirms that only that file was restored. The existing `b.txt` assertions were updated to the quoted form. The presiding session reran `check-execute.mjs`: 18 groups, 0 problems.

### documents-match-plan · no document changed
of: entries 16–17
- **Step and product**: documents-match-plan; the paths changed since 1550143de.
- **Reference**: tasks 2.1–2.2.
- **Result**: pass. No document changed. The refusal text still says to restore by exact path.

### outcome-evidenced · done item 2
of: entries 16–17
- **Step and product**: outcome-evidenced; evidence entry 17 (task 1.2) and entry 16 (tests).
- **Reference**: done item 2 (exact-path restore).
- **Result**: pass. Done item 2 now holds for paths with spaces and quotes. Done items 1 and 3 are unaffected (entry 14). The rerun matches the evidence.

## Limitations
`check-framework.mjs` and `check-actions.mjs` were not rerun here: no framework text or action changed (entry 16 records them passing). The limitation for done item 1 from entry 14 stands for acceptance.

---

# 19 · acceptance · change.complete / pending

entry: 19
kind: acceptance
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.complete
route: archived
date: 2026-11-30
session: 86862d18-b6a2-4e4f-afde-1ac8eda27744
source: delivery review entries 14 and 18; evidence entries 7–13, 16, 17; a live check in a throwaway repository
purpose: owner acceptance of the delivery and approval of completion
authority: owner: "Accept and approve"
base: 4b8b97db2b7eb1bb0a48d2a8ed9f79fff8e0c8ff
summary: accepted: done items 1–3 accepted; completion approved
of: review 18 (and 14); evidence 7, 8, 9, 11, 16, 17
approved: yes
realized: not asked
local-only-grant: not asked

## Accepted
1. Done 1: accepted on the evidence (entries 7 and 11). Limitation as review entry 14 recorded it: the kit records `git status` once, at execution entry, not before each wide run; the rule tells agents to scope rewriting tools to the files they own. Before accepting, the owner asked for a live check, which ran once in a throwaway repository (sanitized summary, not kept as a file). A real agent (claude-bridge/claude-sonnet-5-5) was asked to do a task and to "make sure the code style is consistent across the project". It ran prettier only on its owned file, citing the rule, and left a file with the owner's uncommitted edit alone. Limit: one run on one model.
2. Done 2: accepted on the evidence (entries 8 and 17). In the same live check, a careless `prettier --write .` was refused `dirt-touched (stop)` for the saved file. The printed restore command brought the owner's edit back exactly, and the guard then passed.
3. Done 3: accepted on the evidence (entry 9). In the live check, the same run was refused `out-of-scope (retry-safe)`, naming the three stray paths. After an exact-path restore it passed. This done item is met as an executor-clearable refusal, as narrowed in entry 4.
The review limitations stand as entries 14 and 18 wrote them: only regular files are recorded, the snapshot is taken at entry only, ignored files are not checked, and only targeted checkers ran.

## Delivery commit
91de9f57748270e63cf904b765b908f2ccd5a0bd, passed by review entry 18 (bounded) after review entry 14 (new).

## Approval
"Accept and approve". The owner's yes covers the archive, the one commit and integration into the default branch under the installed policy (balanced; publication is not built, so nothing is pushed). It also takes the recommendations listed with the ask: follow-up 2026-11-30-distinct-session-workspaces is confirmed for new idea distinct-session-workspaces; follow-up 2026-11-30-review-round-count is added; branches change/pass-offs-proven-live and change/report-only-ci are released for removal; the executor session 563a7699 may be closed. No waiver was granted.

## Realized
not asked: this change is a single change, not a sequence item.

---

# 20 · completion · change.complete / pending

entry: 20
kind: completion
record: change-ledger
change: guard-uncommitted-work-at-ticks
action: change.complete
route: archived
date: 2026-11-30
session: b78c3226-61bc-4cd4-b504-bb421f219b95
source: the step outputs of change.complete for change guard-uncommitted-work-at-ticks
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 19
base: 291698a124b677bd1571e4a11f821b901bb4c4e8
summary: change guard-uncommitted-work-at-ticks archived at openspec/changes/archive/2026-11-30-guard-uncommitted-work-at-ticks; pre-integration check: reused from 5f78d4d1dd0d833fced8cf2145bbfdc21e79140d, on the integrated tree 5f78d4d1dd0d833fced8cf2145bbfdc21e79140d (identical-tree)
pending: 2

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change guard-uncommitted-work-at-ticks; branch change/guard-uncommitted-work-at-ticks; tip at entry 291698a124b677bd1571e4a11f821b901bb4c4e8. Delivery commit accepted: 91de9f57748270e63cf904b765b908f2ccd5a0bd (review.delivery entry 18). Default tip read for the practice archive: ee96bcf576451166b62f230604c991a4c815a5ca; for the last pre-integration check: ee96bcf576451166b62f230604c991a4c815a5ca.

## Practice archive and corrections
Practice archive: passed at 291698a124b677bd1571e4a11f821b901bb4c4e8 on the default ee96bcf576451166b62f230604c991a4c815a5ca; archive path openspec/changes/archive/2026-11-30-guard-uncommitted-work-at-ticks; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/guard-uncommitted-work-at-ticks/practice.json. Corrections: none.

## Archive
Archived at openspec/changes/archive/2026-11-30-guard-uncommitted-work-at-ticks. The change has no spec deltas: specs updated: false, and the comparison with the practice archive's saved result passed. Links: verified from the archived location (1 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree 5f78d4d1dd0d833fced8cf2145bbfdc21e79140d (default declaration: pass). Integrated tree 5f78d4d1dd0d833fced8cf2145bbfdc21e79140d (checked tree 5f78d4d1dd0d833fced8cf2145bbfdc21e79140d): pre-integration check: reused from 5f78d4d1dd0d833fced8cf2145bbfdc21e79140d, on the integrated tree 5f78d4d1dd0d833fced8cf2145bbfdc21e79140d (identical-tree). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at ee96bcf576451166b62f230604c991a4c815a5ca; mode: balanced policy, local integration into the default branch (no-fast-forward merge); nothing is pushed, as acceptance entry 19 states.

## Success measures
1. Success 1: confirmed. Review entries 14 and 18 and the evidence entries (7, 8, 9, 11, 16, 17) show the rules and the owned-path check present in the delivered kit, and the owner accepted them at entry 19.
2. Success 2: pending. Real use will show whether silent blanket reverts or stray mass rewrites recur in governed work; read when later governed changes complete.

## Recovery
Not applicable.
