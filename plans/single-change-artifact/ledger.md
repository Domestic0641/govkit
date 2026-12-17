# Plan ledger: single-change-artifact

---

entry: 1
kind: approval
record: plan-ledger
plan: single-change-artifact
action: planning
route: plan written
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: Yes
base: 49d5dbe1b
summary: Replace separate active `item.id.md` and `plan.md` drafts with one progressive `plans/name/change.md` (`# Intent`, `# Plan`, `# Delivery`), while keeping queued
approved: meaning
checked: 2026-12-17T14:22:39.108Z
recorded: 2026-12-17T14:22:57.493Z


## Approved
The Meaning part of plans/single-change-artifact/plan.md as checked (fingerprint 83d55b790460).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should governance-ledger.approval.md and plan-ledger.md keep the command-written Shown to the owner block alongside metadata, owner words, and section hashes (removing all hand-written essay sections), or store only a hash of the shown ask?**

- Recommended: Keep the command-written Shown to the owner block in governance-ledger.approval.md, plan-ledger.md approval, and plan-ledger.md completion, while dropping all hand-written essay sections (How it was worked out, Research relied on, Capabilities and overlaps, Why these items, What comes next, and Follow-ups read).
- Other options, not recommended: Storing only a hash of the shown ask, because reading what a one-word Yes actually approved would then require reconstructing the ask from historical code and commits.
- Why: Zero agent authoring burden, keeps every approval record self-contained and auditable offline, and directly resolves owner-approvals R1/R6 plus the-ask-to-accept-a-change-is-written-by-20261209 and a-one-word-yes-is-recorded-with-a-long-a-20261207 (a one-word Yes is recorded verbatim with the exact command-composed ask it answered, never agent-written [to: ...]).

**2. When composing above-the-line owner asks from change.md, should mandatory cross-capability lines (kit-text R3 growth summary when kit text is touched, owner-approvals R3 Not included in # Plan, completion R2 how-to-look + proof summary, and owner-approvals R7 follow-ups raised by this change) stay above the line?**

- Recommended: Yes — keep those four conditional/mandatory lines above the line while keeping Parts affected, Tasks, ### Tests/### Documentation tables, Kit text proof sentence rows, Research relied on, and unrelated open follow-ups strictly below the line (committed and hash-tracked, shown only on request).
- Other options, not recommended: Hiding those four lines below the line, which would violate existing requirements that only the owner may change.
- Why: Prevents single-change-artifact from silently breaking kit-text R3, owner-approvals R3/R7, or completion R2 while still cutting all implementation/inventory clutter from owner asks.

**3. Should we replace govkit/records/plan.md with govkit/records/change.md in govkit/text-limits.txt (adding file records/change.md and removing file records/plan.md for an expected net reduction in kit text, exact bytes confirmed at acceptance) while keeping govkit/records/items.md for lightweight queued ideas?**

- Recommended: Replace govkit/records/plan.md with govkit/records/change.md, keep govkit/records/items.md (with optional ## Priority) for queued ideas, and support legacy plans/*/plan.md in code via the ref-aware reader.
- Other options, not recommended: Keeping both govkit/records/plan.md and govkit/records/change.md, which would add ~5 KB of duplicate template text.
- Why: Avoids maintaining two overlapping active-plan templates and keeps total kit text smaller than today; legacy plans only need read compatibility in code.

### How it will be built

- Replace separate active `item.<id>.md` and `plan.md` drafts with one progressive `plans/<name>/change.md` (`# Intent`, `# Plan`, `# Delivery`), while keeping queued ideas lightweight on the `records` branch and keeping legacy `plans/*/plan.md` readable at every historical git ref.
- Hash `# Intent`, `# Plan`, `# Delivery`, and `# Plan` execution exceptions independently with versioned fence-aware SHA-256 framing so editing `# Plan` or `# Delivery` never invalidates `# Intent`, while editing `# Intent` or an exception triggers targeted invalidation and exact structured handoff checks.
- Drop hand-written essay sections from `governance-ledger.approval.md` (and `Follow-ups read` from `plan-ledger.md`), compose Phase 1 ordering mechanically from item dependencies and optional priority, and generate above-the-line owner asks (including completion acceptance and command-filled `Follow-ups raised`) from one command-owned composer.
- Leave stateless mechanical gates, `govkit advance`, planner session-spawning changes, and queued `wanted-items-compatible` untouched for follow-on items.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Section hashing (pure core) | `new: govkit/bin/lib/section-hash.mjs` | Fence-aware ATX `# Intent`/`# Plan`/`# Delivery` parser; `v1` SHA-256 canonical digest per section plus `plan.exceptions`; fail closed on unclosed fences or duplicate/unknown top-level headings. |
| Artifact boundary (single owner) | `new: govkit/bin/lib/change-artifact.mjs` | Ref-aware `change.md` / legacy `plan.md` resolver (fail closed if both exist); progressive draft lifecycle; above-the-line vs. below-the-line ask projection. |
| Approval & routing | `action.mjs`, `plan-state.mjs`, `place-state.mjs`, `record-cmd.mjs` | Per-section hash storage/checking on `intent approved`, `plan written`, `plan approved`, `accepted`, and `open`; drop essay-section checks; section-aware plan freshness. |
| Execution exceptions | `hand.mjs`, `plan.mjs`, `loop.mjs` | Parse `## Execution exceptions` (worker mix, model/effort, task scope, reason, retry bounds, exposure); enforce structured `{task, taskHash, provider, model, effort, ownerWords, approvalCommit}` check on handoff; reject planning-only or finding-based build authority. |
| Completion ask & follow-ups | `complete.mjs`, `complete-core.mjs`, `cards/completion.md`, `records/plan-ledger.md` | Compose acceptance ask mechanically from `# Delivery` + ledger; hash-check on `accepted`; command-fill `Follow-ups raised`; separate owner observations from acceptance without `[to: ...]` annotations. |
| Kit text templates & cards | `records/change.md`, `records/plan.md` (removed), `records/governance-ledger.md`, `records/plan-ledger.md`, `records/items.md`, `cards/planning.md`, `cards/completion.md` | Progressive template; remove 5 governance essays and `Follow-ups read`; add optional item `Priority:`; replace prose completion-ask instructions with command-composed ask. |

### Simpler alternatives considered

- **Keep separate `item.<id>.md` and `plan.md` files and hash each file independently:** Rejected because it preserves duplicate authoring across files, leaves `# Delivery` outside the active artifact, and does not deliver the single progressive `change.md` with `# Intent`/`# Plan`/`# Delivery` section hashes required by `planning` R8 and downstream `mechanical-gates-and-advance`.
- **Split `change.md` with a plain `^# ` line regex and SHA-1:** Rejected because `# ` lines inside fenced code blocks (such as markdown examples or shell comments) would corrupt section boundaries, and SHA-1 without domain-separated framing is weaker than versioned `v1` SHA-256.
- **Migrate all historical `plans/*/plan.md` files to `change.md`:** Rejected because `completion` R4 forbids reopening completed plans and rewriting historical commits is unnecessary when a single ref-aware reader supports both formats cleanly.

### Not included

- Replacing the four named paths with stateless mechanical gates or adding `govkit advance` (covered by `mechanical-gates-and-advance`).
- Changing planner session spawning or read limits (covered by `unified-planner-and-fast-execution`).
- Rewriting or migrating already-completed historical `plans/*/plan.md` records.
- Changing the testing standard's in-task red verification rule or modifying queued item `wanted-items-compatible`.

### Risks and assumptions

- Assumes: Research Reports 1 and 3 (`outcome: stopped at the budget`) mapped all primary lifecycle, approval, execution-exception, and literal `planFile`/`plan.md` caller seams (`rg` across `govkit/bin/`), and any remaining indirect callers or test-fixture details will be verified directly during task slicing (checked: owner notified that Report 1 stopped at budget and approved the focused follow-up; Report 3 closed both targeted gaps before stopping at budget on indirect/semantic extras).
- Assumes: `change/completion-item-blob` and `change/research-completeness` have no uncommitted branch deltas beyond `main` (checked: Report 3 verified empty `git diff main...<branch>` and clean worktrees; `completion-item-blob` semantics already in `main` will be preserved).
- Risk: A caller bypassing `change-artifact.mjs` reads `plans/<name>/plan.md` directly and misses a `change.md` plan → mitigated by routing `paths.mjs` / `inputs.mjs` through `change-artifact.mjs` and adding a structural test ensuring no production caller outside the accessor hardcodes `plan.md`.
- Risk: Editing `# Delivery` triggers false plan-freshness or review-base failures in `deliver.mjs` / `plan-state.mjs` → mitigated by replacing whole-file plan blob equality with `# Intent` + `# Plan` section-hash equality for `change.md` plans and covering it with unit tests.
- Risk: Rendered card or `start-limits.txt` byte counts shift indirectly when templates change → mitigated by measuring with `node govkit/bin/text-limits.mjs` before delivery and surfacing any non-lowered limit line to the owner at acceptance.

Workers: 4 executor, 6 strong-executor
- task 3: strong-executor — careful record template wording under placement and byte-budget constraints
- task 5: strong-executor — multi-format parser and owner-ask composer across legacy and progressive schemas
- task 6: strong-executor — draft/submission lifecycle and ref-aware input loading across legacy and progressive formats
- task 7: strong-executor — core approval fingerprinting, section invalidation, and route state machine
- task 8: strong-executor — security-sensitive worker authority and execution-exception binding
- task 9: strong-executor — delivery freshness and completion merge/acceptance verification

### The ratings

- Risk: middle: Modifies core approval-hash, owner-ask, and record-lifecycle checks (floor: middle) with meaningful stakes for approval integrity, though revertible on this branch and not affecting live or published systems.
- Openness: middle: The wanted item fixes the requirements and scenarios, while the exact `change.md` grammar, canonical section-hash framing, stripped approval layout, and legacy `plan.md` compatibility allow a few design choices.
- Reach: high: Touches the core active-change artifact, approval verification, execution-exception binding, record templates, cards, and CLI modules used across every govkit stage.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 12132 words now, 11105 words planned (−1027 words, −8.5%)
- govkit/records/governance-ledger.md: 278 words now, 154 words planned (−124 words, −44.6%)
- govkit/records/plan-ledger.md: 725 words now, 737 words planned (+12 words, +1.7%)
- govkit/records/items.md: 315 words now, 328 words planned (+13 words, +4.1%)
- govkit/records/plan.md: 1030 words now, 157 words planned (−873 words, −84.8%)
- govkit/records/change.md: 0 words now, 19 words planned (+19 words, new)
- govkit/cards/completion.md: 376 words now, 297 words planned (−79 words, −21.0%)
- govkit/cards/planning.md: 2019 words now, 2024 words planned (+5 words, +0.2%)

Removed to pay for it:
- govkit/records/governance-ledger.md: "## How it was worked out … what the owner ruled out." (27 words)
- govkit/records/governance-ledger.md: "## Research relied on … this intent rests on" (12 words)
- govkit/records/governance-ledger.md: "## Capabilities and overlaps … or "none found"." (36 words)
- govkit/records/governance-ledger.md: "## Why these items … owner would accept alone)." (28 words)
- govkit/records/governance-ledger.md: "## What comes next … owner said matters most." (21 words)
- govkit/records/plan-ledger.md: "## Follow-ups read … (written by the command)" (7 words)
- govkit/records/plan-ledger.md: "Follow-ups this change raised, with target and status (replace "none" if any)." (12 words)
- govkit/records/plan.md: "# Plan … Profile:" (873 words)
- govkit/cards/completion.md: "Ask: write the message in plain words, in three parts. … Then every offered follow-up the check listed, and the ask." (111 words)
- govkit/cards/planning.md: "answer the approval draft the start printed." (7 words)

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
none open

---

entry: 2
kind: plan-review
record: plan-ledger
plan: single-change-artifact
action: plan-review
route: findings
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 0bec01ee5
summary: Revise before execution: template cutover breaks consumers, approval scope and delivery lifecycle need proof, and the size estimate is unsupported.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Checked
Commit 0bec01ee5, including the actual approval in plans/single-change-artifact/ledger.md, the six packet parts, item, purposes, current requirements, plan, research list and lifecycle and ceiling reports (378, 379), ratings rule, template registry and loaders, approval and completion routes, launch and framework tests, current user guides and packet standards. Static plan review; no implementation tests run.

## Judgment
Revise. Middle risk fits reversible branch work with consequential approval guards; middle openness fits a specified outcome with several format and compatibility choices; high reach fits shared readers across all stages. Ask first and challenge review are right. Independent framed hashes, a single ref-aware reader instead of rewriting history, and retaining the exact command-generated ask as approved metadata are sound. The owner saw the research limits and chose the mandatory lines and template replacement. The exceptions below prevent reliable execution as sliced.

## Findings
- [corrected] Correct the owner-facing kit-text estimate and supply sentence-level placement evidence before relying on it · evidence: the single invented description row for records/change.md is costed as 19 words in the approved ledger, and the deleted plan.md still has 157 words planned. Neither represents the proposed template. Account for real retained, removed and new prompts, including registry edits, and justify each addition under kit-text R1/R3; distinguish projected growth from exact acceptance limits · touches: meaning · why: Replaced 19-word change.md summary with sentence-level rows, full plan.md removal, README registry row, and explicit distinction between projected words and exact acceptance byte limits
- [corrected] Make the template rename work through the record registry and renderer and include their callers and tests in Parts and Write · evidence: records/README.md:11 registers plan.md; render.mjs:15-16 derives the filename from the record ID, records.mjs:46-61 requests plan meaning/tasks, and framework.test.mjs:63 opens the deleted file. None is writable. A plan-path grep will not catch dynamic template loads. Keep the logical ID with a tested mapping or migrate every consumer · touches: tasks · why: Added records/README.md, render.mjs, records.mjs, and framework.test.mjs to Parts/Write with logical plan-to-change.md mapping
- [corrected] Reslice the cutover as green expand-and-contract steps with short focused proofs · evidence: draft mapping changes in task 2, template removal in 3 precedes limits in 4 and producers in 6–7; fixtures arrive in 10 after their consumers. Tasks 7–9 each run three whole slow files plus other work rather than a small check. Add compatible readers and fixtures first, switch writers with consumers, remove old templates with exact file/stage limits and tests, and name affected slow files with focused cases per planning R11/R16 · touches: tasks · why: Resliced into 10 green expand-and-contract tasks with fixtures before consumers, template removal last, and focused proofs
- [corrected] Separate checked snapshots from continuing owner authority, and test the actual stop order · evidence: tasks 7–8 hash the whole Plan and require an exact approved task hash, but ask-first can add tasks after the yes and planning R9 permits implementation-only changes. Specify what remains approved when tasks are added or corrected, when an exception must be reauthorized, and how approval commits are located. Prove unchanged meaning proceeds without another ask while changed exception scope cannot launch and Intent stands · touches: tasks · why: Separated plan.meaning, plan.exceptions, and plan.tasks hashes so task additions/edits preserve unchanged Meaning while exception edits require reauthorization
- [corrected] Preserve the full checked input set on owner routes, not just section digests · evidence: task 7 replaces fingerprints but does not require refusal on changed approval metadata, queued sibling or purpose drafts, or a changed composed recommendation. action.mjs:1586 already binds ask, ratings, reviewed commit and item texts. Add negative route proofs for those changes and a positive alternate-next-step case preserving the checked ask and recording the actual choice under owner-approvals R6 · touches: tasks · why: Preserved full checked input set (metadata, sibling/purpose drafts, ordering, ratings, reviewed commit, item texts) and added positive alternate-next-step proof
- [corrected] Assign the Delivery writer and its persistence and acceptance sequence · evidence: task 6 unlocks Plan, task 9 consumes Delivery, but no step populates and commits the diff, proof and observation inputs before asking. action.mjs:1107,1191,1382 currently allows an unfilled completion at check and builds the entry before calling accepted. Cover that integration in Write and prove a real progressive run through restart, check, changed Delivery refusal, unchanged acceptance and simple completion without a new stop · touches: tasks · why: Assigned complete.mjs/action.mjs to populate and persist # Delivery before accepted --check with full progressive restart/check/acceptance tests
- [corrected] Commit single-hand exception evidence and cover the existing launch contract · evidence: task 8 calls hand.json durable but git check-ignore confirms .govkit/hand/.../hand.json is ignored. Records R1 requires committed authority before reliance. Bind exact words, hand and tuple without granting a later launch; launch.test.mjs:606–666 currently accepts a prose-only approval and is absent from Write and Proof. Test structured success and refusal of prose, replay and wrong scope at the launch boundary · touches: tasks · why: Moved single-hand --owner exception authority from gitignored hand.json to committed plan-ledger entries and added launch.test.mjs coverage
- [corrected] Remove remaining duplicate approval authoring · evidence: task 3.3 retains manual Actions and What it serves prompts in governance-ledger.md:17–24 even though task 4 removes the instruction to answer the draft. Derive actions and capability from Intent as command metadata or remove the duplicate fields; prove simple and beyond-simple asks include required actions without a second manual record · touches: tasks · why: Removed duplicate manual Actions and What it serves prompts from governance-ledger.md and derived them from # Intent
- [corrected] Use the required wording profiles and give mixed modules a bounded design · evidence: task 3 assigns original template wording to strong-executor and task 4 assigns card edits to executor despite AGENTS.md requiring a reasoned tier slot for cards and documents. Task 5 also adds final ask wording and multiple policies to plan.mjs; tasks 7–9 grow mixed route and hand modules. Assign judgment to tier slots, isolate pure decisions with explicit owners or justify growth under code-design rule 4, and reserve mechanical work for executor · touches: tasks · why: Assigned reasoned tier slots (medium.planner, low.planner) to kit-text/card/doc/final-ask tasks and extracted pure ask-composer.mjs
- [corrected] Correct research locators and maintained user instructions · evidence: the plan cites draft numbers 375–377 as reports; the committed list has questions 374–376 and reports 378 (lifecycle), 377 (templates), 379 (ceiling). The packet consequently includes unrelated researcher-profile material. Documentation omits broken links in what-every-record-asks.md:156,241 and obsolete active instructions in action-command.md:98,184–191,643–650. Correct references, name readers and add the affected guides to Parts and Write · touches: tasks · why: Corrected research locators to #377/#378/#379 and added what-every-record-asks.md and action-command.md to Parts, Documentation, and Task 10 Write

---

entry: 3
kind: approval
record: plan-ledger
plan: single-change-artifact
action: planning
route: plan written
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: Yes
base: 6fd7ec5da
summary: Replace separate active `item.id.md` and `plan.md` drafts with one progressive `plans/name/change.md` (`# Intent`, `# Plan`, `# Delivery`), while keeping queued
approved: revised meaning
re-check: in context: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10
checked: 2026-12-17T14:42:06.460Z
recorded: 2026-12-17T14:49:14.307Z


## Approved
The Meaning part of plans/single-change-artifact/plan.md as checked (fingerprint 5de4aa2cdf0e).
## Shown to the owner
#### Executive summary

- Replace separate active `item.<id>.md` and `plan.md` drafts with one progressive `plans/<name>/change.md` (`# Intent`, `# Plan`, `# Delivery`), while keeping queued ideas lightweight on the `records` branch and keeping legacy `plans/*/plan.md` readable at every historical git ref.
- Hash `# Intent`, `# Plan` Meaning (`plan.meaning`), `## Execution exceptions` (`plan.exceptions`), `## Tasks` (`plan.tasks`), and `# Delivery` independently with versioned fence-aware SHA-256 framing — separating checked snapshots from continuing owner authority so adding/revising tasks or `# Delivery` never invalidates `# Intent` or unchanged Meaning, while editing `# Intent`, checked metadata, or an exception triggers targeted invalidation and exact structured handoff checks.
- Drop all hand-written essays and duplicate manual fields from `governance-ledger.approval.md` (and `Follow-ups read` from `plan-ledger.md`), compose Phase 1 ordering mechanically from item dependencies and optional priority (shown only when multiple items are ordered), populate `# Delivery` before acceptance check, and generate tight above-the-line owner asks (with **Purpose** [capability supported and practical owner intent], **Definition of Done**, **Ratings & models** in `# Intent`; diff-only plan revisions in `revisedShown`; and **What the agent proved** + **Human acceptance** walkthrough in `# Delivery`) from one pure command-owned composer.
- Leave stateless mechanical gates, `govkit advance`, planner session-spawning changes, and queued `wanted-items-compatible` untouched for follow-on items.

#### What changes where

| Part | Where | What changes |
|---|---|---|
| Section hashing (pure core) | `new: govkit/bin/lib/section-hash.mjs` | Fence-aware ATX `# Intent`/`# Plan`/`# Delivery` parser; `v1` SHA-256 canonical digest per section (`intent`, `plan.meaning`, `plan.exceptions`, `plan.tasks`, `delivery`); fail closed on unclosed fences or duplicate/unknown top-level headings. |
| Artifact boundary (single owner) | `new: govkit/bin/lib/change-artifact.mjs` | Ref-aware `change.md` / legacy `plan.md` resolver (fail closed if both exist); progressive section assembly; above-the-line vs. below-the-line projection. |
| Owner-ask composer (pure core) | `new: govkit/bin/lib/ask-composer.mjs` | Pure `intentShown` (**Purpose** [capability & practical owner intent], **Definition of Done**, **Ratings & models**), `planShown`, `reviewedShown`, diff-only `revisedShown` (changed bullets/decisions/exceptions only), and `completionShown` (**What the agent proved** + **Human acceptance** walkthrough) enforcing the tight above-the-line boundary. |
| Template registry & renderer | `govkit/records/README.md`, `render.mjs`, `records.mjs` | Map logical record ID `plan` to `change.md` (with `plan.md` fallback during expand phase) supporting `intent`, `meaning`, `tasks`, and `delivery` entry kinds. |
| Approval & routing | `action.mjs`, `action-core.mjs`, `plan-state.mjs`, `place-state.mjs`, `record-cmd.mjs` | Independent section hashes + full checked input set (metadata, sibling/purpose drafts, ordering, ratings, reviewed commit, item texts); separate checked snapshots from continuing authority; derive `Actions`/`What it serves` from `# Intent`; populate `# Delivery` before `accepted --check`. |
| Execution exceptions | `hand.mjs`, `hand-core.mjs`, `plan.mjs`, `loop.mjs` | Parse `## Execution exceptions`; enforce structured `{task, taskHash, provider, model, effort, ownerWords, approvalCommit}` against build-authorizing plan approval; commit single-hand `--owner` exception entries to `plan-ledger` (not gitignored `hand.json`). |
| Completion ask & follow-ups | `complete.mjs`, `complete-core.mjs`, `deliver.mjs`, `cards/completion.md`, `records/plan-ledger.md` | `# Delivery`-safe review-base freshness; hash-checked command-composed acceptance ask from `# Delivery` + ledger; command-filled `Follow-ups raised`; separated owner observations vs. acceptance without `[to: ...]`. |
| Kit text templates, cards & guides | `records/change.md`, `records/plan.md` (removed), `records/README.md`, `records/governance-ledger.md`, `records/plan-ledger.md`, `records/items.md`, `cards/planning.md`, `cards/completion.md`, `docs/what-every-record-asks.md`, `docs/action-command.md` | Progressive template; remove all governance essays and duplicate manual fields; remove `Follow-ups read`; add optional item `Priority:`; command-composed completion card; updated user/operator guides. |

#### Actions that need a yes

- none: all edits and checks run on `change/single-change-artifact` in this worktree, with no deletes outside the branch, no external writes, no pushes, no installs, and no production or Windows changes. (`govkit/text-limits.txt` will add `file records/change.md` and remove `file records/plan.md`, which will be put to the owner with exact measured UTF-8 byte sizes at acceptance under `kit-text` R2; projected word counts below are estimates only.)

#### Risks and assumptions

- Assumes: Research Reports `#378` and `#379` (`outcome: stopped at the budget`) mapped all primary lifecycle, approval, execution-exception, and literal `planFile`/`plan.md` caller seams, while `#377` (`outcome: answered`) mapped templates, limits, capabilities, and tests, and plan review verified the record-registry (`records/README.md`, `render.mjs`, `records.mjs`) and launch-test (`launch.test.mjs`) seams (checked: owner notified of budget-stopped research; plan review findings integrated).
- Assumes: `change/completion-item-blob` and `change/research-completeness` have no uncommitted branch deltas beyond `main` (checked: `#379` verified empty `git diff main...<branch>` and clean worktrees; `completion-item-blob` semantics already in `main` will be preserved).
- Risk: A caller bypassing `change-artifact.mjs` or `render.mjs` reads `plans/<name>/plan.md` or `records/plan.md` directly → mitigated by routing `paths.mjs`, `inputs.mjs`, and `render.mjs` through single owners and adding a structural test (`change-artifact-boundary.test.mjs`) plus `framework.test.mjs` coverage.
- Risk: Editing `# Delivery` triggers false plan-freshness or review-base failures in `deliver.mjs` / `plan-state.mjs` → mitigated by replacing whole-file plan blob equality with `intent` + `plan.meaning` + `plan.tasks` section-hash equality for `change.md` plans and covering it with unit and integration tests.
- Risk: Projected kit-text word counts in the Meaning ask are estimates and rendered card or `start-limits.txt` byte counts can shift indirectly → mitigated by measuring exact UTF-8 bytes with `node govkit/bin/text-limits.mjs` in Task 10 and putting every added, removed, or raised limit line to the owner at acceptance under `kit-text` R2.

#### How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| single-change-artifact | The owner is told what can be done next | The recommendation | Phase 1 check prints a mechanically composed ordering and next-item recommendation derived from item dependencies and optional priority, with no hand-written `What comes next` essay. | proof |
| single-change-artifact | A plan is only a draft until the owner approves it | A plan is being drafted | Pulling an active change creates one progressive `change.md` draft (`# Intent`, then `# Plan` preserving task `Verify:` and `Where:`) with nothing built or merged before approval. | proof |
| single-change-artifact | A plan is only a draft until the owner approves it | Queued ideas stay lightweight | Queued items on `records` remain lightweight without pre-generated `# Plan` or `# Delivery` sections. | proof |
| single-change-artifact | A plan is only a draft until the owner approves it | The owner says no | Withdrawing a draft deletes `change.md` and removes the change branch where one was created. | proof |
| single-change-artifact | What is recorded as approved is what was shown | The check passes | Running `--check` prints the above-the-line owner ask and records independent SHA-256 hashes for the checked `change.md` sections plus checked metadata/inputs. | proof |
| single-change-artifact | What is recorded as approved is what was shown | A draft or approval changed after the check | Editing a checked `change.md` section or checked approval input after `--check` causes the owner route to refuse, name the changed section or input (e.g., `# Intent`), and instruct a re-check. | proof |
| single-change-artifact | What is recorded as approved is what was shown | Editing another section does not invalidate an approved section | Editing `# Plan` (or adding tasks after Meaning approval) or editing `# Delivery` leaves the recorded `# Intent` hash valid and triggers no intent re-approval. | proof |
| single-change-artifact | What is recorded as approved is what was shown | Nothing changed since the check | Taking an owner route with unchanged section hashes and checked inputs records the owner's verbatim words, section hashes, check timestamp, and command-composed ask with no essays, duplicate manual fields, or `[to: ...]` annotations. | proof |
| single-change-artifact | What is recorded as approved is what was shown | Above the line vs below the line | Owner asks at intent, plan, and completion show only above-the-line content (including execution exceptions when present and mandatory cross-capability lines), while `Parts affected`, `Tasks`, test/doc tables, research citations, and unrelated follow-ups stay below the line unless requested. | owner |

### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should governance-ledger.approval.md and plan-ledger.md keep the command-written Shown to the owner block alongside metadata, owner words, and section hashes (removing all hand-written essays and duplicate manual fields), or store only a hash of the shown ask?**

- Recommended: Keep the command-written Shown to the owner block in governance-ledger.approval.md, plan-ledger.md approval, and plan-ledger.md completion, while dropping all hand-written essays (How it was worked out, Research relied on, Capabilities and overlaps, Why these items, What comes next), duplicate manual fields (Actions that need a yes, What it serves), and Follow-ups read.
- Other options, not recommended: Storing only a hash of the shown ask, because reading what a one-word Yes actually approved would then require reconstructing the ask from historical code and commits.
- Why: Zero agent authoring burden, keeps every approval record self-contained and auditable offline, and directly resolves owner-approvals R1/R6 plus the-ask-to-accept-a-change-is-written-by-20261209 and a-one-word-yes-is-recorded-with-a-long-a-20261207.

**2. Should we replace govkit/records/plan.md with govkit/records/change.md in govkit/records/README.md and govkit/text-limits.txt (adding file records/change.md and removing file records/plan.md, exact byte sizes confirmed at acceptance) while keeping govkit/records/items.md for lightweight queued ideas?**

- Recommended: Replace govkit/records/plan.md with govkit/records/change.md via expand-and-contract (adding change.md and dual-template support first, removing plan.md in the final cutover task), keep govkit/records/items.md (with optional ## Priority) for queued ideas, and support legacy plans/*/plan.md in code via the ref-aware reader.
- Other options, not recommended: Keeping both govkit/records/plan.md and govkit/records/change.md, which would add ~5 KB of duplicate template text.
- Why: Avoids maintaining two overlapping active-plan templates while keeping every intermediate task green; legacy plans only need read compatibility in code.

### What this does to the size of kit text

- All kit text: 12132 words now, 11265 words planned (−867 words, −7.1%)
- govkit/records/README.md: 157 words now, 159 words planned (+2 words, +1.3%)
- govkit/records/governance-ledger.md: 278 words now, 111 words planned (−167 words, −60.1%)
- govkit/records/plan-ledger.md: 725 words now, 747 words planned (+22 words, +3.0%)
- govkit/records/items.md: 315 words now, 328 words planned (+13 words, +4.1%)
- govkit/records/plan.md: 1030 words now, 49 words planned (−981 words, −95.2%)
- govkit/records/change.md: 0 words now, 318 words planned (+318 words, new)
- govkit/cards/completion.md: 376 words now, 297 words planned (−79 words, −21.0%)
- govkit/cards/planning.md: 2019 words now, 2024 words planned (+5 words, +0.2%)

Removed to pay for it:
- govkit/records/README.md: "\| plan \| artifact \| the change's branch \| meaning, tasks \| plan.md \|" (14 words)
- govkit/records/governance-ledger.md: "## Actions that need a yes … Leave empty if none is known." (29 words)
- govkit/records/governance-ledger.md: "## What it serves … in one line." (14 words)
- govkit/records/governance-ledger.md: "## How it was worked out … what the owner ruled out." (27 words)
- govkit/records/governance-ledger.md: "## Research relied on … this intent rests on" (12 words)
- govkit/records/governance-ledger.md: "## Capabilities and overlaps … or "none found"." (36 words)
- govkit/records/governance-ledger.md: "## Why these items … owner would accept alone)." (28 words)
- govkit/records/governance-ledger.md: "## What comes next … owner said matters most." (21 words)
- govkit/records/plan-ledger.md: "## Follow-ups read … (written by the command)" (7 words)
- govkit/records/plan-ledger.md: "Follow-ups this change raised, with target and status (replace "none" if any)." (12 words)
- govkit/records/plan.md: "# Plan … why this task is on it" (981 words)
- govkit/cards/completion.md: "Ask: write the message in plain words, in three parts. … Then every offered follow-up the check listed, and the ask." (111 words)
- govkit/cards/planning.md: "answer the approval draft the start printed." (7 words)

Workers: 3 executor, 4 strong-executor
- task 6: strong-executor — draft/submission lifecycle, metadata derivation, and ref-aware input loading
- task 7: strong-executor — core approval fingerprinting, continuing authority, and route state machine
- task 8: strong-executor — security-sensitive worker authority, committed exception ledger, and launch contract
- task 9: strong-executor — delivery freshness, completion merge/acceptance sequence, and remaining reader migration
- Exception: task 4 on medium.planner (antigravity, gemini-4-neon, low) — final wording of kit-text record templates and cards per AGENTS.md
- Exception: task 5 on medium.planner (antigravity, gemini-4-neon, low) — final owner-facing ask wording in ask-composer.mjs and multi-format parser policy
- Exception: task 10 on low.planner (antigravity, gemini-4-neon, low) — final wording of maintained user guides what-every-record-asks.md and action-command.md plus contract cutover

Unchanged protected sections: Items, Simpler alternatives considered, Not included.
## What changed
- Kit text proof: replaced the 19-word summary for `records/change.md` with accurate sentence-level prompt rows, accounted for the full removal of `records/plan.md`, added `records/README.md` registry update, removed duplicate manual `Actions that need a yes` and `What it serves` prompts from `governance-ledger.md`, and distinguished projected word estimates from exact acceptance byte limits (findings 2.1, 2.2, 2.8).
- Parts affected & Decisions: added `records/README.md`, `render.mjs`, `records.mjs`, `ask-composer.mjs` (pure owner-ask module), `what-every-record-asks.md`, `action-command.md`, and `framework.test.mjs`/`launch.test.mjs`; specified sub-section hashing (`plan.meaning`, `plan.exceptions`, `plan.tasks`) separating checked snapshots from continuing authority; preserved full checked input set on owner routes; assigned `# Delivery` population before `accepted --check`; moved single-hand `--owner` exception authority into committed `plan-ledger` entries; corrected research report numbers to `#377`, `#378`, `#379` (findings 2.2–2.10).
- Tasks & Profiles: resliced into 10 green expand-and-contract tasks with focused proofs and assigned reasoned difficulty tier slots (`medium.planner`, `low.planner`) to kit-text/card/doc/final-ask-wording tasks (findings 2.3, 2.9).
- Above-the-line asks & revisions (owner feedback): tightened `# Intent` to show **Purpose** (capability supported and practical owner intent), **Definition of Done** (replacing `You will see`), and **Ratings & models** (omitting single-item ordering clutter); made `revisedShown` diff-only (changed bullets/decisions/exceptions only); and split `# Delivery` into **What the agent proved** plus a numbered **Human acceptance** walkthrough.

## Follow-ups read
none open

---

entry: 4
kind: plan-review
record: plan-ledger
plan: single-change-artifact
action: plan-review
route: passed
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: be446db79
summary: In-context re-check passed: all 10 findings (2.1-2.10) resolved and owner approved revised Meaning and wording exceptions
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes


## Checked
Commit be446db79: plans/single-change-artifact/plan.md; items single-change-artifact; purposes planning, owner-approvals, records, kit-text; the inputs printed by the start.

## Judgment
Passed (owner-approved in-context re-check against findings 2.1–2.10). Every finding is resolved in commit be446db79:
- 2.1: `Kit text proof` now gives sentence-level rows for `records/change.md`, accounts for full `records/plan.md` removal and `records/README.md` registry update, and distinguishes projected word estimates from exact acceptance byte limits.
- 2.2: `records/README.md`, `render.mjs`, `records.mjs`, and `framework.test.mjs` are included in `Parts affected` and `Write` with logical `plan` → `change.md` mapping.
- 2.3: Tasks 1–10 are resliced in green expand-and-contract order (pure cores → fixtures → dual-template expand → writers/checks → final `plan.md` retirement and structural guard) with single-command proofs naming every affected slow file.
- 2.4–2.5: Sub-section hashes (`intent`, `plan.meaning`, `plan.exceptions`, `plan.tasks`, `delivery`) separate checked snapshots from continuing owner authority while preserving the full checked input set and alternate-next-step proof.
- 2.6–2.8: `# Delivery` writer/persistence is assigned to `complete.mjs`/`action.mjs`, single-hand `--owner` exceptions are committed to `plan-ledger` (not gitignored `hand.json`) with `launch.test.mjs` coverage, and duplicate manual `Actions`/`What it serves` prompts are removed from `governance-ledger.md`.
- 2.9–2.10: Reasoned tier slots (`medium.planner`, `low.planner`) are assigned and owner-approved for Tasks 4, 5, and 10; pure `ask-composer.mjs` is extracted; research locators are corrected to `#377`/`#378`/`#379`; and maintained guides `what-every-record-asks.md` and `action-command.md` are in `Parts affected`, `Documentation`, and Task 10 `Write`.
Ratings (risk middle, openness middle, reach high) remain accurate.

## Findings
none
