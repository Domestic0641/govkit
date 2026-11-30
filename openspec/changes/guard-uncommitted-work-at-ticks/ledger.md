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
