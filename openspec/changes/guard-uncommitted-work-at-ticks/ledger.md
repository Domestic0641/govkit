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
