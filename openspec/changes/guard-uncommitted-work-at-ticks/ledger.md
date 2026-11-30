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
