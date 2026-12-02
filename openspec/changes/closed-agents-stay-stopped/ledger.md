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
