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
