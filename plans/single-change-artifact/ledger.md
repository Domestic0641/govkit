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

---

entry: 5
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: 8351dec4a
summary: task 1: Build pure section-hashing core
task: 1
outcome: done
worker: tasks-20261217145020 · openai-codex/gpt-6.1-terra

## Done
Implemented fence-aware section parsing, canonical SHA-256 hashes and hash differences in govkit/bin/lib/section-hash.mjs. Added regression tests in tests/govkit/section-hash.test.mjs.

## Proof observed
- Command: node --test tests/govkit/section-hash.test.mjs
- Expected: passes with all section-hashing and grammar-rejection tests green.

Observed: eight tests passed. Before implementation, the same command failed because the module did not exist.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: 8351dec4a
summary: task 2: build ref-aware change-artifact boundary owner
task: 2
outcome: done
worker: tasks-20261217145127 · openai-codex/gpt-6.1-terra

## Done
Added the change path in govkit/bin/lib/paths.mjs; added ref-aware resolution, progressive assembly and projection helpers in govkit/bin/lib/change-artifact.mjs; added boundary tests in tests/govkit/change-artifact.test.mjs. The projection uses an allowlist of owner-facing plan headings and keeps unknown headings below the line.

## Proof observed
- Command: node --test tests/govkit/change-artifact.test.mjs tests/govkit/records.test.mjs
- Expected: passes.

First run failed because the new module did not exist; after implementation the command passed all 23 tests. Fence handling in the projection and malformed format detection are not separately tested.

## Differs from the task
No.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The handoff did not enumerate every above-the-line heading; the projection uses the owner-facing headings from the existing plan template and excludes unknown headings.

---

entry: 7
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: findings
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 8351dec4a
summary: task 3: Add dual-format support to shared test fixtures before consumer cutover
task: 3
outcome: done
worker: tasks-20261217145359 · openai-codex/gpt-6.1-terra

## Done
Added progressive `change.md` fixture builders and format-aware helpers alongside legacy `plan.md` helpers in `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`, and `tests/govkit/hand-shared.mjs`. (Consumers switch to `change.md` in Tasks 6–9 per the expand-and-contract plan.)

## Proof observed
- Command: node --test tests/govkit/records.test.mjs tests/govkit/check-route.test.mjs
- Expected: passes with zero regressions on existing callers.

Observed: 35 of 35 tests passed (0 failures, 11.7s).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: findings
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 8351dec4a
summary: Added progressive change.md template, stripped governance/plan approval essays, updated planning/completion cards, and enabled dual-template loading in render.mjs and records.mjs.
task: 4
outcome: done
worker: tasks-20261217145552 · gemini-4-neon

## Done
- `govkit/records/change.md` (reader: planning, review, execution, and completion agents; point: defines the progressive `# Intent`, `# Plan`, and `# Delivery` record contract with `intent`, `meaning`, `tasks`, and `delivery` entry kinds, preserving `Realizes:`, `Write:`, `Read:`, `Verify:`, `Actions:`, `Proof:`, `Where:`, `Profile:`, at 5422 bytes < `govkit/records/plan.md` 5792 bytes).
- `govkit/records/governance-ledger.md` (reader: planning agents and auditors; point: removed all five hand-written essays and duplicate manual `Actions that need a yes` and `What it serves` prompts while keeping metadata, owner words, `## Approved`, and `## Shown to the owner`).
- `govkit/records/plan-ledger.md` (reader: planning and completion agents; point: removed `## Follow-ups read` from `approval` and added command-written `checked:`, `recorded:`, `## Approved`, `## Shown to the owner`, and `> (written by the command)` under `## Follow-ups raised` in `completion`).
- `govkit/records/items.md` (reader: planning agents; point: added optional `## Priority` for mechanical Phase 1 ordering on lightweight queued items).
- `govkit/cards/planning.md` (reader: planning sessions; point: updated `write-intent` to write `# Intent` in `change.md` or lightweight queued items without essay drafting).
- `govkit/cards/completion.md` (reader: completion sessions; point: updated `accept` to use the hash-checked command-composed ask from `govkit route completion <name> "accepted" --check`).
- `govkit/bin/lib/render.mjs` and `govkit/bin/lib/records.mjs`: updated `templateOf` to resolve logical record `plan` to `records/change.md` with `records/plan.md` fallback, exported `PLAN_ENTRY_KINDS` and added `intent`/`delivery` getters in `seedDuePlanSections`, and validated both `change.md` and `plan.md` in `templateConditionProblems` while both exist.

## Proof observed
- Command: node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/records.test.mjs
- Expected: passes.

Observed: 52/52 tests passed (0 failed); `wc -c govkit/records/change.md govkit/records/plan.md` reported 5422 vs 5792 bytes.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: findings
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 8351dec4a
summary: task 5: Build pure owner-ask composer and extend plan.mjs/items.mjs for change.md and mechanical ordering
task: 5
outcome: done
worker: tasks-20261217145921 · gemini-4-neon

## Done
- `govkit/bin/lib/ask-composer.mjs`: added pure (no-I/O) owner-ask composer exporting `intentShown`, `planShown`, `reviewedShown`, diff-only `composeRevisedShown`, `completionShown`, and shared ask helpers enforcing the above-the-line vs. below-the-line boundary (keeping `kit-text` R3 growth summary, `Not included`, `Execution exceptions`, `What the agent proved`, numbered owner-only `Human acceptance`, and change-raised `Follow-ups raised` above the line; keeping `Parts affected`, `What changes where`, `Tasks`, test/doc tables, `proof`-only rows, `Kit text proof` sentence dumps, `Research relied on`, and unrelated follow-ups below the line).
- `govkit/bin/lib/plan.mjs`: extended `parsePlan` to parse progressive `change.md` (`# Intent`, `# Plan`, `## Execution exceptions`, `# Delivery`, preserving task `Verify:`, `Where:`, and `Profile:`) alongside legacy `plan.md`; extended `parseItem` to parse optional `## Priority`; updated `orderOf` with priority-aware topological ordering and deterministic ID tie-break; delegated ask composition and `revisedShown` to `ask-composer.mjs`.
- `govkit/bin/lib/items.mjs`: added `composePhaseOneOrdering` to compose Phase 1 ordering and next-item recommendation mechanically from `Depends on`, item states, and optional `Priority:` with deterministic ID tie-break.
- `tests/govkit/plan.test.mjs`: added tests for progressive `change.md` parsing, `## Execution exceptions`, `## Priority`, and mechanical priority+dependency ordering; updated existing template/boundary assertions for `Priority`, `change.md`, and below-the-line `What changes where`.
- `tests/govkit/reviewed-approval-form.test.mjs`: added tests verifying above-the-line vs. below-the-line ask output for intent, plan, diff-only revised, and completion stops.

## Proof observed
- Command: node --test tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs
- Expected: passes.
- Observed: 217 passed, 0 failed (exit code 0).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: 8351dec4a
summary: task 6: Switch active drafts to change.md, derive approval metadata, and route inputs through change-artifact.mjs
task: 6
outcome: done
worker: tasks-20261217150459 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/record-core.mjs`: mapped `fileOf('plan')` to `change.md` and accepted both `change.md` and `plan.md` in `kindOfFile` as `{kind: 'plan'}`.
- `govkit/bin/lib/place-state.mjs`: updated `readyToPlan` and `draftPlanRun` to draft active changes into `.govkit/drafts/plan-<name>/change.md`, populating `# Intent` from starting items and ratings/models while unlocking `# Plan` and `## Tasks` in Phase 2.
- `govkit/bin/lib/record-cmd.mjs`: updated `recordNew`, `recordShow`, `recordSubmit`, `startRecords`, `newAll`, `showAll`, `draftFiles`, `analysePlan`, `prefill`, and `receive` to handle progressive `change.md` drafts alongside legacy `plan.md`; dropped the governance-ledger `Actions that need a yes` essay special case; derived `actions` and `capabilities` from `# Intent` as command metadata in `receive`; and stopped defaulting `## Follow-ups raised` to `none` in `completion` prefill for non-simple plans.
- `govkit/bin/lib/inputs.mjs`: added `planArtifact` using `resolveArtifactAt` from `change-artifact.mjs` and routed `planText`, `deliveredIds`, `openPlans`, `templatePlaceholders`, and `inputsBlock` through it so both `change.md` and legacy `plan.md` resolve cleanly.
- `tests/govkit/record.test.mjs` and `tests/govkit/start-inputs.test.mjs`: updated tests for `change.md` drafting/submission and dropped governance-ledger essay sections, and added tests for progressive `change.md` `# Intent` metadata derivation, `completion` `Follow-ups raised` prefill, and ref-aware start inputs.

## Proof observed
- Command: node --test tests/govkit/record.test.mjs tests/govkit/start-inputs.test.mjs
- Expected: passes.

Observed: `node --test tests/govkit/record.test.mjs tests/govkit/start-inputs.test.mjs` ran after the final edit and passed (49 tests, 49 passed, 0 failed).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: findings
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 8351dec4a
summary: task 8: wire structured execution-exception binding and committed single-hand exception evidence
task: 8
outcome: done
worker: tasks-20261217153558 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/hand-core.mjs`: routed `Tasks` block extraction (`blocksOf`, `taskBlockOf`) through `isChangeFormat` (`change-artifact.mjs`) and `parseChangeSections` (`section-hash.mjs`) so `# Delivery` never bleeds into task pins, and added pure `validateExceptionLaunch` checking `{task, taskHash, provider, model, effort, ownerWords, approvalCommit}` against build-authorizing `approval` entries and `plan.exceptions` hash while rejecting prose-only matches, planning-only (`what is wanted`) approvals, `findings`/review entries, wrong scope, and single-hand replay.
- `govkit/bin/lib/hand.mjs`: replaced loose substring/regex matching in `approvalCoversLaunch` with `validateExceptionLaunch`, committed single-hand `--owner` exceptions as `owner-answer` entries in `plan-ledger.md` (binding owner words, hand ID, task, and resolved `{provider, model, effort}` before pinning `HEAD` and `assignment.commit`), and switched plan reads to `resolveArtifactAt` (`change-artifact.mjs`).
- `govkit/bin/lib/loop.mjs`: switched committed plan reads in `executionPolicy` to `resolveArtifactAt` (`change-artifact.mjs`) while preserving retry bounds and hand ceiling checks.
- `tests/govkit/execution-exceptions.test.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`: added unit tests for `validateExceptionLaunch` and `# Delivery` non-interference, updated `launch.test.mjs` ceiling-enforcement test for `change.md`, single-hand ledger commits, and prose/replay rejection, and updated `hand-packets.test.mjs` to write `change.md`.

## Proof observed
- Command: node --test tests/govkit/execution-exceptions.test.mjs tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/loop-hand.test.mjs
- Expected: passes.

Observed: 225 tests passed, 0 failed in 60056ms.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 12
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: findings
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 8351dec4a
summary: task 9: wired # Delivery-safe freshness, hash-checked completion, and remaining change-artifact readers
task: 9
outcome: done
worker: tasks-20261217154508 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`: switched plan reads to `change-artifact.mjs`, added `sameReviewBaseArtifact` comparing `intent` + `plan.meaning` + `plan.tasks` section hashes so `# Delivery` edits do not invalidate `reviewBase`, and made `filesSince` tolerate 2-argument calls.
- `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/complete.mjs`: preserved separation of `owner`-confirmed observations vs. `proof`-confirmed rows, stripped `[to: ...]` annotations from `authority`, built structured `# Delivery` and `completionShown` acceptance-ask inputs, switched plan reads and `done in place` to `change-artifact.mjs` (`change.md`), and recorded `checked:`, `recorded:`, `## Approved`, `## Shown to the owner`, and command-filled `## Follow-ups raised` on completion entries.
- `govkit/bin/lib/level.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/install.mjs`: switched draft/open/ref plan reads to ref-aware `change-artifact.mjs`.
- `tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit-slow/deliver.test.mjs`: updated `buildReviewFirstRevised` and `done in place` for `change.md` and added tests for `# Delivery`-safe `reviewBase`, progressive `change.md` completion (`accepted --check`, changed-`# Delivery` refusal, unchanged acceptance, command-filled `Follow-ups raised`), and progressive simple completion.

## Proof observed
- Command: node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs
- Expected: passes.

Observed: 86 tests run, 86 passed, 0 failed (exit 0).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: findings
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 8351dec4a
summary: task 7: Wire independent section-hash approval checks, full checked inputs, continuing authority, and # Delivery persistence
task: 7
outcome: done
worker: tasks-20261217153214 · gemini-4-hydrogen

## Done
Implemented independent section-hash approval checks (`intent`, `plan.meaning`, `plan.exceptions`, `plan.tasks`, `delivery`), full checked input validation (metadata, sibling/purpose drafts, ordering, ratings, reviewed commit, item texts), continuing authority across task additions/edits, `# Delivery` pre-check persistence, and essay-free routing across `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan-state.mjs`, and `govkit/bin/lib/action.mjs`, with tests in `tests/govkit/check-route.test.mjs`, `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, and `tests/govkit-slow/open.test.mjs`. Re-verified after Task 9 updated `complete.mjs` and `level.mjs`.

## Proof observed
- Command: node --test tests/govkit/check-route.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/open.test.mjs
- Expected: passes.

Observed: 144 of 144 tests passed (0 failures, 57.5s).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: findings
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 8351dec4a
summary: Retired records/plan.md, updated guides, exact limits, and tests; boundary test caught 37 direct plan.md/planFile( references in 9 out-of-unit production modules.
task: 10
outcome: partly done
worker: tasks-20261217155840 · gemini-4-neon

## Done
- Deleted `govkit/records/plan.md`.
- Updated `govkit/records/README.md` (reader: kit contributors and record loaders; point: maps logical record `plan` to `change.md` with entry kinds `intent, meaning, tasks, delivery`).
- Updated `govkit/docs/what-every-record-asks.md` (reader: kit users and operators; point: replaced broken `plan.md` links and record tables with `change.md` sections, `Verify:`, essay-free approvals, and completion fields).
- Updated `govkit/docs/action-command.md` (reader: kit users and operators; point: updated active-change draft/route/fingerprint/completion-ask instructions for `plans/<name>/change.md`, independent SHA-256 section hashing, and command-composed acceptance asks).
- Ran `node govkit/bin/text-limits.mjs --lower` and updated `govkit/text-limits.txt` and `govkit/start-limits.txt` to exact measured UTF-8 byte sizes (removed `file records/plan.md`, added `file records/change.md 5422`, aligned raised/lowered entries).
- Added `tests/govkit/change-artifact-boundary.test.mjs` scanning `govkit/bin/` for direct `plan.md` or `planFile(` references outside `change-artifact.mjs`, `paths.mjs`, `record-core.mjs`, `render.mjs`, and `text-size.mjs`.
- Updated `tests/govkit/framework.test.mjs` (`framework.test.mjs:63`) to test `records/change.md` instead of the deleted `records/plan.md`.

## Proof observed
- Command: node govkit/bin/text-limits.mjs && node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/text-limits.test.mjs
- Expected: exits 0 with 0 boundary violations and exact limits.
- Observed: `node govkit/bin/text-limits.mjs` exited 0 with exact limits; `framework.test.mjs`, `render.test.mjs`, and `text-limits.test.mjs` all passed; `change-artifact-boundary.test.mjs` failed (exit 1) with 37 boundary violations across 9 production modules outside Task 10's Write scope — not verified (blocked on out-of-unit production modules).

## Differs from the task
- `tests/govkit/render.test.mjs` and `tests/govkit/text-limits.test.mjs` needed no edits: `render.test.mjs` already passes against `render.mjs` (`templateOf` still reports `records/plan.md` for missing logical `plan` entries) and `text-limits.test.mjs` passes with the updated `text-limits.txt` and `start-limits.txt`.
- Task 10's Proof could not exit 0 because 9 production modules outside Task 10's `Write:` list still contain direct `plan.md` / `planFile(` references; reported as an open finding for the planner.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] 37 direct `plan.md` / `planFile(` references remain in 9 production modules outside the allowed boundary (`action-core.mjs`, `action.mjs`, `hand.mjs`, `level.mjs`, `models.mjs`, `place-state.mjs`, `plan-state.mjs`, `record-cmd.mjs`, `records.mjs`), causing `tests/govkit/change-artifact-boundary.test.mjs` to fail · evidence: `node --test tests/govkit/change-artifact-boundary.test.mjs` output · touches: tasks · why: Added Task 11 to centralize all 37 remaining direct plan.md/planFile references into change-artifact.mjs helpers and remove the retired records/plan.md fallback in records.mjs

---

entry: 15
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: delivered
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: ca273a907
summary: Task 11: centralized remaining direct plan.md and planFile( references into change-artifact.mjs
task: 11
outcome: done
worker: tasks-20261217160157 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/change-artifact.mjs`: exported `isPlanDraftFile`, `draftFileFor`, `artifactPathFor`, `meaningKeyFor`, `ratingsKeyFor`, `legacyWholeKeyFor`, `resolveDraftIn`, and `resolveWorktreePath`.
- `govkit/bin/lib/action-core.mjs` & `govkit/bin/lib/action.mjs`: removed `ratingsKey` and direct `planFile(`/`plan.md` references; parameterized `reviewedPlanRefusal` and `planWrittenBasics` in `action-core.mjs` (preserving the `action.mjs` `planWrittenBasics` default via `artifactPathFor`) and switched `action.mjs` to `artifactAt` and `change-artifact.mjs` helpers.
- `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/place-state.mjs`, & `govkit/bin/lib/record-cmd.mjs`: replaced all remaining direct `plan.md` and `planFile(` references with `resolveDraftIn`, `resolveWorktreePath`, `resolveArtifactAt`, `isPlanDraftFile`, `artifactPathFor`, and `planAtRef`.
- `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/level.mjs`, & `govkit/bin/lib/models.mjs`: replaced remaining direct `plan.md` and `planFile(` references with `resolveDraftIn` and `artifactPathFor`.
- `govkit/bin/lib/records.mjs`: removed the retired `records/plan.md` expand-phase fallback check in `templateConditionProblems`.

## Proof observed
- Command: node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/check-route.test.mjs tests/govkit/record.test.mjs tests/govkit/framework.test.mjs
- Expected: passes with 0 boundary violations.
- Observed: 62/62 tests passed (0 failed, 0 boundary violations).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 16
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: delivered
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: ca273a907
summary: task 10: Contract cutover verified after Task 11 boundary cleanup
task: 10
outcome: done
worker: tasks-20261217155840 · gemini-4-neon

## Done
Retired `govkit/records/plan.md`, updated `govkit/records/README.md`, updated maintained guides (`govkit/docs/what-every-record-asks.md`, `govkit/docs/action-command.md`), updated exact limits in `govkit/text-limits.txt` and `govkit/start-limits.txt`, and added `tests/govkit/change-artifact-boundary.test.mjs`. Re-verified after Task 11 centralized all remaining direct `plan.md`/`planFile(` references.

## Proof observed
- Command: node govkit/bin/text-limits.mjs && node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/text-limits.test.mjs
- Expected: exits 0 with 0 boundary violations and exact limits.

Observed: `node govkit/bin/text-limits.mjs` exited 0 with all file, card, and start limits exact; 47 of 47 tests passed (0 failures, 0.55s).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 17
kind: delivery-review
record: plan-ledger
plan: single-change-artifact
action: delivery-review
route: findings
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 74d71aaa1
summary: Delivery review finds 3 open issues: plan.test.mjs reads deleted records/plan.md, pure-core boundary check fails on change-artifact.mjs/section-hash.mjs/ask-composer.mjs, and change-artifact.mjs aboveTheLineOf disagrees with the above-the-line contract.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/section-hash.test.mjs` · exit 0 · 0.1 s
    # Subtest: duplicate special plan sections fail closed
    ok 8 - duplicate special plan sections fail closed
      ---
      duration_ms: 0.239641
      type: 'test'
      ...
    1..8
    # tests 8
    # suites 0
    # pass 8
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 101.625775
- task 2 · `node --test tests/govkit/change-artifact.test.mjs tests/govkit/records.test.mjs` · exit 0 · 0.8 s
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 23 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 27.652516
      type: 'test'
      ...
    1..23
    # tests 23
    # suites 0
    # pass 23
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 711.089106
- task 3 · `node --test tests/govkit/records.test.mjs tests/govkit/check-route.test.mjs` · exit 0 · 13.1 s
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 37 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 29.876209
      type: 'test'
      ...
    1..37
    # tests 37
    # suites 0
    # pass 37
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 13016.271775
- task 4 · `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/records.test.mjs` · exit 0 · 0.7 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 52 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 88.38134
      type: 'test'
      ...
    1..52
    # tests 52
    # suites 0
    # pass 52
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 691.399834
- task 5 · `node --test tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs` · exit 1 · 9.3 s
    Exit: 1
    Complete failure inventory (tap): 1 failing test
    - tests/govkit/plan.test.mjs · tests/govkit/plan.test.mjs:1
      error: 'test failed'
      code: 'ERR_TEST_FAILURE'
- task 6 · `node --test tests/govkit/record.test.mjs tests/govkit/start-inputs.test.mjs` · exit 0 · 8.8 s
    # Subtest: ref-aware start inputs resolve both change.md and legacy plan.md for completed, open, and active plans
    ok 49 - ref-aware start inputs resolve both change.md and legacy plan.md for completed, open, and active plans
      ---
      duration_ms: 295.613514
      type: 'test'
      ...
    1..49
    # tests 49
    # suites 0
    # pass 49
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8776.626011
- task 7 · `node --test tests/govkit/check-route.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/open.test.mjs` · exit 0 · 58 s
    # Subtest: owner-approvals R6: alternate next step preserves the checked ask while recording the actual choice
    ok 144 - owner-approvals R6: alternate next step preserves the checked ask while recording the actual choice
      ---
      duration_ms: 521.15723
      type: 'test'
      ...
    1..144
    # tests 144
    # suites 0
    # pass 144
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 57936.441535
- task 8 · `node --test tests/govkit/execution-exceptions.test.mjs tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/loop-hand.test.mjs` · exit 0 · 55 s
    # Subtest: loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
    ok 225 - loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
      ---
      duration_ms: 292.537736
      type: 'test'
      ...
    1..225
    # tests 225
    # suites 0
    # pass 225
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 54915.258825
- task 9 · `node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` · exit 0 · 69.9 s
    # Subtest: coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
    ok 86 - coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
      ---
      duration_ms: 4556.011273
      type: 'test'
      ...
    1..86
    # tests 86
    # suites 0
    # pass 86
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 69851.384662
- task 10 · `node govkit/bin/text-limits.mjs && node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/text-limits.test.mjs` · exit 0 · 0.7 s · expected exit 0
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 47 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.519282
      type: 'test'
      ...
    1..47
    # tests 47
    # suites 0
    # pass 47
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 539.953697
- task 11 · `node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/check-route.test.mjs tests/govkit/record.test.mjs tests/govkit/framework.test.mjs` · exit 0 · 11.9 s
    # Subtest: completion prefill defaults Follow-ups raised to none only for simple plans
    ok 62 - completion prefill defaults Follow-ups raised to none only for simple plans
      ---
      duration_ms: 256.682374
      type: 'test'
      ...
    1..62
    # tests 62
    # suites 0
    # pass 62
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 11833.917197

## Mechanical check
- Size: 57 files changed, +2876 -956 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: 6.1 [note] The handoff did not enumerate every above-the-line heading; the projection uses the owner-facing headings from the existing plan template and excludes unknown headings.
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 59.1 s
    Exit: 1
    Complete failure inventory (spec): 2 failing tests
    - pure cores and allowlisted pure modules have a zero-I/O import closure · tests/govkit/code-boundaries.test.mjs:23
      AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
      + actual - expected
      + [
    - tests/govkit/plan.test.mjs · tests/govkit/plan.test.mjs:1
      'test failed'
- Proof lines: task 1 dd2ec6c92c88; task 2 229e09adb48e; task 3 00f4ec55ae92; task 4 523771de4583; task 5 412788b777c6; task 6 534042f05dae; task 7 9ed66957f7b5; task 8 3099f2b0bff3; task 9 91373c57b8c3; task 10 71a7a919c155; task 11 cda9dbe0fb2a
- Inputs: version 1 · project e5111f7fa31eebfdf3a333c201f86b79354099b7bfddbc7d03846b763d97da45 · proof 1 d2fbffa1586deb9ec671d0bfaac8b36291f605f45b167125b08e1aee5e6b9448 · proof 2 86a532c7ba38345db0ab58cdc6fd2a3d89baf8c446f63d632c191d2b94fe3386 · proof 3 4777ebd294c99f9b1828915b51275fd50710252254ed85e169aeadb3d61d3285 · proof 4 43c7ad9f725c98e2e95e3aa220bda2e03de5fa8c887bd2fcb8018c10da8314d5 · proof 5 ba62703c09d1975d6ac9c746bf08a459d025d97f88a607502f005090642f038e · proof 6 d984c6a383556a8d22e14bfeaadd172bf3c3b56156d2169319e4971b2c36b62a · proof 7 8b2ff0700a062e60c8f3230dc8792fcf853072bab0ddf858ad99039f0c2dd3d3 · proof 8 50af922c1fcd5bd53f2c29810125667455a48b06e002d7b66573dd7878043a42 · proof 9 f1b903e84cf1d3b81a2a934547adc0f815a563dd95880badee56e4a2f76dadda · proof 10 d4bea9d704258bf3106520ac0baea87336d8844af7fa181d2721e1ac5e4a5b4d · proof 11 2fbd06838bf4ab7777bf37d4274fddd7d23ef5ed6defb320486ddca45a3f3f29
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 failed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed; task 11 passed
- Checked on: code d2582e90a83fe39b8d8bc464182a14b3fe44e056 · default branch 04e6b3452760b7dcabcff2c03eac95555e2039fc · project check failed
flags: proof failed, task 5; project check failed

## Checked
- Commit range `8351dec4a..74d71aaa1` (code `d2582e90a83fe39b8d8bc464182a14b3fe44e056` against default branch `04e6b3452760b7dcabcff2c03eac95555e2039fc`).
- Mechanical check output, plan `single-change-artifact`, item `single-change-artifact`, capability specs (`planning`, `owner-approvals`, `records`, `kit-text`), evidence entries 5–16, and diffs across `govkit/bin/lib/` (`section-hash.mjs`, `change-artifact.mjs`, `ask-composer.mjs`, `plan.mjs`, `action-core.mjs`, `plan-state.mjs`, `hand-core.mjs`, `hand.mjs`, `deliver-core.mjs`, `deliver.mjs`, `complete-core.mjs`, `complete.mjs`), kit-text templates/cards/limits (`records/change.md`, `governance-ledger.md`, `plan-ledger.md`, `items.md`, `README.md`, `cards/planning.md`, `cards/completion.md`, `text-limits.txt`, `start-limits.txt`), maintained guides (`docs/what-every-record-asks.md`, `docs/action-command.md`), and tests (`tests/govkit/code-boundaries.test.mjs`, `tests/govkit/code-limits.txt`, `tests/govkit/change-artifact-boundary.test.mjs`, `tests/govkit/plan.test.mjs`).

## Judgment
Verdict: findings (cannot pass while Task 5 proof, project check, and pure-core/above-the-line boundaries have open findings).

- Scope & approvals: All 57 changed code/test/doc/kit-text files fall within Tasks 1–11 write scopes with zero unplanned changes and zero steps skipped. Plan `Actions that need a yes`, every task `Actions:` line, and every evidence entry (`5`–`16`) report `none`; no unapproved always-ask action was taken. At acceptance (`kit-text` R2), put the exact `govkit/text-limits.txt` and `govkit/start-limits.txt` additions/removals/raises to the owner by name: added `file records/change.md` (5422), removed `file records/plan.md` (5792), and raised `card planning intent` (6851 → 6887), `file cards/planning.md` (12540 → 12576), `file records/README.md` (953 → 973), `file records/items.md` (1818 → 1903), `file records/plan-ledger.md` (4459 → 4573), and `start planning intent` (8929 → 8965) — net reduction of 1,597 file bytes and 459 completion-card bytes.
- Proofs & standards exceptions:
  1. Task 5 proof and project check both fail on `tests/govkit/plan.test.mjs:1` because `tests/govkit/plan.test.mjs` still calls `read('plan.md')` at lines 16, 692, 701, 911, and 1384 after Task 10 deleted `govkit/records/plan.md`.
  2. Project check fails `tests/govkit/code-boundaries.test.mjs:23` (`pure cores and allowlisted pure modules have a zero-I/O import closure`): Task 11 added `import {existsSync, readFileSync} from 'node:fs'` directly to `govkit/bin/lib/change-artifact.mjs`, which is imported by pure modules `plan.mjs`, `hand-core.mjs`, and `deliver-core.mjs` (violating Code Design Standard Rule 2, "Pure decisions, thin I/O shell"). Additionally, `section-hash.mjs` (which imports `node:crypto`), `ask-composer.mjs`, and the pure portion of `change-artifact.mjs` are not registered in `PURE_MODULES` / `ALLOWED_NODE` (or split into `*-core.mjs`).
  3. `govkit/bin/lib/change-artifact.mjs:47` (`OWNER_SECTIONS` in `aboveTheLineOf`) includes below-the-line `What changes where` and omits above-the-line `Execution exceptions`, contradicting `ask-composer.mjs` and the plan's above-the-line contract (confirming evidence note 6.1).
  4. All other tasks (1, 3, 4, 6, 7, 8, 9, 10, 11) match their diffs and passed their proofs; structured execution-exception binding (`hand-core.mjs` `validateExceptionLaunch`, committed `plan-ledger` single-hand entries) and `# Delivery`-safe review-base hashing (`deliver-core.mjs`, `complete-core.mjs`) match the plan. All 9 planned documents match the `Kit text proof` rows and accurately describe what was built.
- Criteria & scenarios:
  - `planning` R3 · 1 (Items that depend on others, unchanged): `tests/govkit/record.test.mjs` (Task 6 proof, 49/49); `tests/govkit/plan.test.mjs` blocked by finding 1.
  - `planning` R3 · 2 (The recommendation, changed): `tests/govkit-slow/action-intent.test.mjs` (Task 7 proof, 144/144); `composePhaseOneOrdering` unit test in `tests/govkit/plan.test.mjs` blocked by finding 1.
  - `planning` R8 · 1 (A plan is being drafted, changed), 2 (Queued ideas stay lightweight, added), 3 (The owner says no, changed): proven by `tests/govkit/record.test.mjs` (Task 6, 49/49) and `tests/govkit-slow/action-intent.test.mjs` + `tests/govkit-slow/open.test.mjs` (Task 7, 144/144).
  - `owner-approvals` R6 · 1 (The check passes, changed), 2 (A draft or approval changed after the check, changed), 3 (Editing another section does not invalidate an approved section, added), 4 (No check before the owner route, unchanged), 5 (Nothing changed since the check, changed), 7 (A different next step chosen, unchanged): proven by `tests/govkit/section-hash.test.mjs` (Task 1, 8/8), `tests/govkit/check-route.test.mjs` + `tests/govkit-slow/action-intent.test.mjs` + `tests/govkit-slow/action-corrections.test.mjs` (Task 7, 144/144), and `tests/govkit-slow/complete-merge.test.mjs` + `tests/govkit-slow/deliver.test.mjs` (Task 9, 86/86).
  - `owner-approvals` R6 · 6 (Above the line vs below the line, added, confirmed by `owner`): `ask-composer.mjs` tests in `reviewed-approval-form.test.mjs` are blocked by Task 5's `plan.test.mjs` failure, and `change-artifact.mjs` `aboveTheLineOf` has finding 3.
  - To check: inspect composed intent, plan, and completion asks from `change.md` to confirm only above-the-line owner content appears (intent outcome, Definition of Done, `Not included`, requirement deltas, `Ask:` decisions, `Simpler alternatives considered`, key risks, `owner`-confirmed scenarios, execution exceptions when present, always-ask actions, and delivery diff/proof summary) while `Parts affected`, `What changes where`, `Tasks`, test/doc tables, research citations, and unrelated follow-ups stay below the line.

## Findings
- [corrected] `tests/govkit/plan.test.mjs` still calls `read('plan.md')` at lines 16, 692, 701, 911, and 1384 after Task 10 deleted `govkit/records/plan.md`, failing both Task 5's proof and the project check · evidence: mechanical check (`task 5` exit 1, `project check` exit 1 on `tests/govkit/plan.test.mjs:1`) and `tests/govkit/plan.test.mjs:16,692,701,911,1384` · touches: delivery · why: Task 12 updates tests/govkit/plan.test.mjs to read change.md instead of deleted plan.md
- [corrected] `tests/govkit/code-boundaries.test.mjs:23` fails the project check and violates Code Design Standard Rule 2: `govkit/bin/lib/change-artifact.mjs` imports `node:fs` (`existsSync`, `readFileSync`) while imported by pure modules `plan.mjs`, `hand-core.mjs`, and `deliver-core.mjs`, and new pure modules `section-hash.mjs` (`node:crypto`), `ask-composer.mjs`, and the pure change-artifact helpers are not separated/registered in `tests/govkit/code-boundaries.test.mjs` · evidence: mechanical check (`project check` exit 1 on `tests/govkit/code-boundaries.test.mjs:23`), `govkit/bin/lib/change-artifact.mjs:1`, `govkit/bin/lib/plan.mjs:4-6`, `govkit/bin/lib/hand-core.mjs:8-9`, `govkit/bin/lib/deliver-core.mjs:8-9`, and `tests/govkit/code-boundaries.test.mjs:11-12` · touches: tasks · why: Task 12 makes change-artifact.mjs 100% pure (moving fs wrappers to inputs.mjs), registers change-artifact.mjs/section-hash.mjs/ask-composer.mjs in code-boundaries.test.mjs with node:crypto, and trims ask-composer.mjs under 400 lines
- [corrected] `govkit/bin/lib/change-artifact.mjs:47` (`OWNER_SECTIONS` in `aboveTheLineOf`) includes below-the-line `What changes where` and omits above-the-line `Execution exceptions`, disagreeing with `ask-composer.mjs` and the plan's above-the-line contract · evidence: `govkit/bin/lib/change-artifact.mjs:47`, evidence note 6.1, and `govkit/bin/lib/ask-composer.mjs` · touches: delivery · why: Task 12 aligns OWNER_SECTIONS in change-artifact.mjs by dropping What changes where and adding Execution exceptions
- [note] `govkit/bin/lib/ask-composer.mjs` is 437 lines (over the 400-line diagnostic default cap in `tests/govkit/code-boundaries.test.mjs:122`), and `govkit/docs/what-every-record-asks.md:287` retains pre-existing `Mechanical:` prose above the updated `Verify:` bullet.

---

entry: 18
kind: owner-answer
record: plan-ledger
plan: single-change-artifact
action: planning
route: corrected
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: yes
base: a36ef9afb
summary: the owner answered 2 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 5
- entry 17

---

entry: 19
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: delivered
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 57d45d873
summary: Split change-artifact.mjs into pure helpers, moved fs wrappers to inputs.mjs, tightened ask-composer.mjs under 400 lines, and updated boundary and plan tests.
task: 12
outcome: done
worker: tasks-20261217161812 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/change-artifact.mjs`: removed `node:fs` and `node:path` imports, moved `resolveDraftIn` and `resolveWorktreePath` out, updated `OWNER_SECTIONS` in `aboveTheLineOf` to drop `What changes where` and include `Execution exceptions`, and included `sections.plan.exceptions` in the projected `# Plan` output.
- `govkit/bin/lib/inputs.mjs`: added and exported `resolveDraftIn` and `resolveWorktreePath` using `CHANGE_DRAFT` and `LEGACY_DRAFT` from `change-artifact.mjs`, keeping `change-artifact-boundary.test.mjs` at 0 violations.
- `govkit/bin/lib/action.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/record-cmd.mjs`: updated imports of `resolveDraftIn` and `resolveWorktreePath` to come from `./inputs.mjs`.
- `govkit/bin/lib/ask-composer.mjs`: tightened helper formatting to stay under the 400-line diagnostic cap (382 lines) with no behaviour change.
- `tests/govkit/code-boundaries.test.mjs`: added `'ask-composer.mjs'`, `'change-artifact.mjs'`, and `'section-hash.mjs'` to `PURE_MODULES` and `'node:crypto'` to `ALLOWED_NODE`.
- `tests/govkit/change-artifact.test.mjs`: updated projection test to assert `Execution exceptions` is included and `What changes where` is excluded.
- `tests/govkit/plan.test.mjs`: replaced all 5 `read('plan.md')` calls with `read('change.md')` / progressive template fixtures and aligned the placeholder/scenario-row assertions with `govkit/records/change.md`.

## Proof observed
- Command: node --test tests/govkit/code-boundaries.test.mjs tests/govkit/change-artifact-boundary.test.mjs tests/govkit/change-artifact.test.mjs tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs
- Expected: passes with 0 violations and 0 failures.
- Observed: exited with code 0; 225 tests passed, 0 failed, 0 skipped, 0 boundary violations, and `ask-composer.mjs` is no longer flagged by `code-limits`.

## Differs from the task
- Moved `resolveWorktreePath` (the existing filesystem wrapper in `change-artifact.mjs`) to `inputs.mjs` alongside `resolveDraftIn` rather than introducing a new `findArtifactIn` name; also included `sections.plan.exceptions` in `aboveTheLineOf` in `change-artifact.mjs` because `parseChangeSections` places `## Execution exceptions` in `plan.exceptions` rather than `plan.meaning`.

## Actions that needed a yes
- none

## What could be improved
- none

## Findings
- none

---

entry: 20
kind: delivery-review
record: plan-ledger
plan: single-change-artifact
action: delivery-review
route: findings
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 9360fc15d
summary: Findings: merge of main (e575f8e8f) moved code past Task 12 pre-merge evidence; refresh Task 12 evidence at merged HEAD
reviewer: same context · model unknown



## Proofs run
- task 1 · `node --test tests/govkit/section-hash.test.mjs` · exit 0 · 0.2 s
    # Subtest: duplicate special plan sections fail closed
    ok 8 - duplicate special plan sections fail closed
      ---
      duration_ms: 0.244082
      type: 'test'
      ...
    1..8
    # tests 8
    # suites 0
    # pass 8
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 105.648158
- task 2 · `node --test tests/govkit/change-artifact.test.mjs tests/govkit/records.test.mjs` · exit 0 · 0.7 s
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 23 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 28.604442
      type: 'test'
      ...
    1..23
    # tests 23
    # suites 0
    # pass 23
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 676.53963
- task 3 · `node --test tests/govkit/records.test.mjs tests/govkit/check-route.test.mjs` · exit 0 · 12.9 s
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 37 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 33.072427
      type: 'test'
      ...
    1..37
    # tests 37
    # suites 0
    # pass 37
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 12810.26676
- task 4 · `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/records.test.mjs` · exit 0 · 0.8 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 52 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 75.638708
      type: 'test'
      ...
    1..52
    # tests 52
    # suites 0
    # pass 52
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 702.891379
- task 5 · `node --test tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs` · exit 0 · 8 s
    # Subtest: above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
    ok 217 - above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
      ---
      duration_ms: 4.837467
      type: 'test'
      ...
    1..217
    # tests 217
    # suites 0
    # pass 217
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7960.612745
- task 6 · `node --test tests/govkit/record.test.mjs tests/govkit/start-inputs.test.mjs` · exit 0 · 9 s
    # Subtest: ref-aware start inputs resolve both change.md and legacy plan.md for completed, open, and active plans
    ok 49 - ref-aware start inputs resolve both change.md and legacy plan.md for completed, open, and active plans
      ---
      duration_ms: 305.912452
      type: 'test'
      ...
    1..49
    # tests 49
    # suites 0
    # pass 49
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8908.968353
- task 7 · `node --test tests/govkit/check-route.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/open.test.mjs` · exit 0 · 57.1 s
    # Subtest: owner-approvals R6: alternate next step preserves the checked ask while recording the actual choice
    ok 144 - owner-approvals R6: alternate next step preserves the checked ask while recording the actual choice
      ---
      duration_ms: 512.098257
      type: 'test'
      ...
    1..144
    # tests 144
    # suites 0
    # pass 144
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 57041.424174
- task 8 · `node --test tests/govkit/execution-exceptions.test.mjs tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/loop-hand.test.mjs` · exit 0 · 56.7 s
    # Subtest: loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
    ok 225 - loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
      ---
      duration_ms: 254.345199
      type: 'test'
      ...
    1..225
    # tests 225
    # suites 0
    # pass 225
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 56633.497362
- task 9 · `node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` · exit 0 · 72.7 s
    # Subtest: coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
    ok 86 - coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
      ---
      duration_ms: 4475.207957
      type: 'test'
      ...
    1..86
    # tests 86
    # suites 0
    # pass 86
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 72622.88688
- task 10 · `node govkit/bin/text-limits.mjs && node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/text-limits.test.mjs` · exit 0 · 0.8 s · expected exit 0
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 47 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.465523
      type: 'test'
      ...
    1..47
    # tests 47
    # suites 0
    # pass 47
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 605.444985
- task 11 · `node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/check-route.test.mjs tests/govkit/record.test.mjs tests/govkit/framework.test.mjs` · exit 0 · 13.6 s
    # Subtest: completion prefill defaults Follow-ups raised to none only for simple plans
    ok 62 - completion prefill defaults Follow-ups raised to none only for simple plans
      ---
      duration_ms: 243.9069
      type: 'test'
      ...
    1..62
    # tests 62
    # suites 0
    # pass 62
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 13503.529395
- task 12 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/change-artifact-boundary.test.mjs tests/govkit/change-artifact.test.mjs tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs` · exit 0 · 8.9 s
    # Subtest: above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
    ok 225 - above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
      ---
      duration_ms: 4.695786
      type: 'test'
      ...
    1..225
    # tests 225
    # suites 0
    # pass 225
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8849.222184

## Mechanical check
- Size: 58 files changed, +2852 -978 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 12 (entry 19): - Moved `resolveWorktreePath` (the existing filesystem wrapper in `change-artifact.mjs`) to `inputs.mjs` alongside `resolveDraftIn` rather than introducing a new `findArtifactIn` name; also included `sections.plan.exceptions` in `aboveTheLineOf` in `change-artifact.mjs` because `parseChangeSections` places `## Execution exceptions` in `plan.exceptions` rather than `plan.meaning`.
- Open or note findings in the evidence: 6.1 [note] The handoff did not enumerate every above-the-line heading; the projection uses the owner-facing headings from the existing plan template and excludes unknown headings.
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 60.6 s
    Time: 60.6 s in the run, against 90 s at growing; 696 tests
    Test files over 30 s: none
- Proof lines: task 1 dd2ec6c92c88; task 2 229e09adb48e; task 3 00f4ec55ae92; task 4 523771de4583; task 5 412788b777c6; task 6 534042f05dae; task 7 9ed66957f7b5; task 8 3099f2b0bff3; task 9 91373c57b8c3; task 10 71a7a919c155; task 11 cda9dbe0fb2a; task 12 eb81d37c0d1c
- Inputs: version 1 · project 1a2951dbbf2efd919f90fe9002c33090ff941d7720d18daecc78d91888ce8673 · proof 1 4cc46553c75ca3f9f6c21d339ec7a1db8f8c894daed394498da7df9348fecc3c · proof 2 319d585566d618d877fad70f41b5e76e069ff47a0b6ad21afc43ca028549a563 · proof 3 81a08dc2de2dca9ffdb3f112d21225d938a767b28f66c19cea1374fc5307f872 · proof 4 96ae7880d27771ab28b993c1d54d07e4bf59141d329c5aaae8a9942005b79a22 · proof 5 488dbda2390b6d3fefa09fcf03306b5b88b193d974e9de78035063ad68620b7b · proof 6 70552da57935bcde10b33f0ea0735070c13d7616159bcb2f6d4733cc87e9edc6 · proof 7 7b10f60adebc6319c8054c2160690f7705aee4ba2751c7ef625a64c8666c7b60 · proof 8 80443399c6235c86c18a98956c6f9e77599075db5ff85b5ce89d755c971fa994 · proof 9 ef89c8413a37fa167974be20f3a94c43cc5b800a74f12d5394b47cf9b90a0cf7 · proof 10 312832e6019c44e41a545f65380547be484713021873e86edc4c53753864f8df · proof 11 e19629d16dc2fc343dfa1aa1ba17598ab1b9c37007209e5c70be126b4a0f2fa8 · proof 12 2165d7d130d99603813b3c24919dca5024bf710e4a96efbbed7d459449495eba
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed; task 11 passed; task 12 passed
- Checked on: code 35b485ef28c13ad93e72701f2d1c96580fc4c8fd · default branch 04e6b3452760b7dcabcff2c03eac95555e2039fc · project check passed
flags: differs from the task, task 12

## What was corrected
- Finding 17.1 (`tests/govkit/plan.test.mjs`): replaced remaining `read('plan.md')` calls with `change.md` fixtures; Task 5 proof (217/217) and project check (696/696) now pass.
- Finding 17.2 (`change-artifact.mjs` pure/I/O boundary & `tests/govkit/code-boundaries.test.mjs`): removed `node:fs`/`node:path` imports from `change-artifact.mjs`, moved `resolveDraftIn` and `resolveWorktreePath` into `inputs.mjs` (updating callers), registered `ask-composer.mjs`, `change-artifact.mjs`, and `section-hash.mjs` in `PURE_MODULES` with `node:crypto` in `ALLOWED_NODE`, and trimmed `ask-composer.mjs` under 400 lines.
- Finding 17.3 (`change-artifact.mjs` `OWNER_SECTIONS`): dropped below-the-line `What changes where` and included `Execution exceptions` (`sections.plan.exceptions`) in `aboveTheLineOf`, matching `ask-composer.mjs` and the plan's above-the-line contract.

## Checked against
Findings 17.1, 17.2, 17.3 (and note 17.4); commit e575f8e8f (including Task 12 at 9360fc15d and clean merge of main); deliver-check run 0003-c0a56126 (project check passed; all 12 task proofs passed; 0 unplanned changes; 0 boundary violations). Task 12's minor naming note (`resolveWorktreePath` vs `findArtifactIn`) is accurate and cleaner.

## Findings
- [corrected] Merging main into change/single-change-artifact at e575f8e8f updated govkit/bin/lib/hand.mjs and govkit/bin/lib/plan.mjs after Task 12's pre-merge evidence (9360fc15d), requiring a fresh Task 12 evidence entry at merged HEAD · evidence: repair-outstanding on delivery-review passed · touches: delivery · why: Re-record Task 12 evidence at merged HEAD after main merge (e575f8e8f)

---

entry: 21
kind: evidence
record: plan-ledger
plan: single-change-artifact
action: execute
route: delivered
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: bd3b9a508
summary: task 12: Re-verified Task 12 proof on merged HEAD (e575f8e8f) with main merge resolved
task: 12
outcome: done
worker: tasks-20261217161812 · gemini-4-hydrogen

## Done
Re-verified Task 12's pure `change-artifact.mjs` split, `inputs.mjs` fs wrappers, `ask-composer.mjs` tightening, `code-boundaries.test.mjs`, `change-artifact.test.mjs`, and `plan.test.mjs` after cleanly merging `main` (`researcher-profile`) at `e575f8e8f`.

## Proof observed
- Command: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/change-artifact-boundary.test.mjs tests/govkit/change-artifact.test.mjs tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs`
- Expected: passes with 0 violations and 0 failures.
- Observed: passed (verified on merged HEAD `e575f8e8f` in deliver-check run `0003-c0a56126`, 225/225 tests passed, 0 failures, 0 boundary violations).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 22
kind: delivery-review
record: plan-ledger
plan: single-change-artifact
action: delivery-review
route: passed
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: none needed
base: 1af374a03
summary: Short re-check passed on merged HEAD (1af374a03): all 12 task proofs and 696 project tests passed with 0 open findings
reviewer: same context · model unknown



## Proofs run
- task 1 · `node --test tests/govkit/section-hash.test.mjs` · exit 0 · 0.2 s
    # Subtest: duplicate special plan sections fail closed
    ok 8 - duplicate special plan sections fail closed
      ---
      duration_ms: 0.249321
      type: 'test'
      ...
    1..8
    # tests 8
    # suites 0
    # pass 8
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 106.331482
- task 2 · `node --test tests/govkit/change-artifact.test.mjs tests/govkit/records.test.mjs` · exit 0 · 0.7 s
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 23 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 26.824152
      type: 'test'
      ...
    1..23
    # tests 23
    # suites 0
    # pass 23
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 659.036609
- task 3 · `node --test tests/govkit/records.test.mjs tests/govkit/check-route.test.mjs` · exit 0 · 11.8 s
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 37 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 28.696562
      type: 'test'
      ...
    1..37
    # tests 37
    # suites 0
    # pass 37
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 11750.351047
- task 4 · `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/records.test.mjs` · exit 0 · 0.8 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 52 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 85.698365
      type: 'test'
      ...
    1..52
    # tests 52
    # suites 0
    # pass 52
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 714.795165
- task 5 · `node --test tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs` · exit 0 · 8.4 s
    # Subtest: above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
    ok 219 - above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
      ---
      duration_ms: 5.029469
      type: 'test'
      ...
    1..219
    # tests 219
    # suites 0
    # pass 219
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8320.247079
- task 6 · `node --test tests/govkit/record.test.mjs tests/govkit/start-inputs.test.mjs` · exit 0 · 8.9 s
    # Subtest: ref-aware start inputs resolve both change.md and legacy plan.md for completed, open, and active plans
    ok 49 - ref-aware start inputs resolve both change.md and legacy plan.md for completed, open, and active plans
      ---
      duration_ms: 349.84674
      type: 'test'
      ...
    1..49
    # tests 49
    # suites 0
    # pass 49
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8817.646253
- task 7 · `node --test tests/govkit/check-route.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/open.test.mjs` · exit 0 · 56.3 s
    # Subtest: owner-approvals R6: alternate next step preserves the checked ask while recording the actual choice
    ok 144 - owner-approvals R6: alternate next step preserves the checked ask while recording the actual choice
      ---
      duration_ms: 540.376138
      type: 'test'
      ...
    1..144
    # tests 144
    # suites 0
    # pass 144
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 56251.979019
- task 8 · `node --test tests/govkit/execution-exceptions.test.mjs tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/loop-hand.test.mjs` · exit 0 · 56.2 s
    # Subtest: loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
    ok 227 - loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
      ---
      duration_ms: 268.875841
      type: 'test'
      ...
    1..227
    # tests 227
    # suites 0
    # pass 227
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 56085.91949
- task 9 · `node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` · exit 0 · 72 s
    # Subtest: coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
    ok 86 - coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
      ---
      duration_ms: 4908.011534
      type: 'test'
      ...
    1..86
    # tests 86
    # suites 0
    # pass 86
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 71926.033937
- task 10 · `node govkit/bin/text-limits.mjs && node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/text-limits.test.mjs` · exit 0 · 0.7 s · expected exit 0
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 47 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.530923
      type: 'test'
      ...
    1..47
    # tests 47
    # suites 0
    # pass 47
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 546.477092
- task 11 · `node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/check-route.test.mjs tests/govkit/record.test.mjs tests/govkit/framework.test.mjs` · exit 0 · 12.2 s
    # Subtest: completion prefill defaults Follow-ups raised to none only for simple plans
    ok 62 - completion prefill defaults Follow-ups raised to none only for simple plans
      ---
      duration_ms: 265.181021
      type: 'test'
      ...
    1..62
    # tests 62
    # suites 0
    # pass 62
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 12126.619463
- task 12 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/change-artifact-boundary.test.mjs tests/govkit/change-artifact.test.mjs tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs` · exit 0 · 8.6 s
    # Subtest: above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
    ok 227 - above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
      ---
      duration_ms: 4.648387
      type: 'test'
      ...
    1..227
    # tests 227
    # suites 0
    # pass 227
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8538.083676

## Mechanical check
- Size: 58 files changed, +2925 -992 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 12 (entry 19): - Moved `resolveWorktreePath` (the existing filesystem wrapper in `change-artifact.mjs`) to `inputs.mjs` alongside `resolveDraftIn` rather than introducing a new `findArtifactIn` name; also included `sections.plan.exceptions` in `aboveTheLineOf` in `change-artifact.mjs` because `parseChangeSections` places `## Execution exceptions` in `plan.exceptions` rather than `plan.meaning`.
- Open or note findings in the evidence: 6.1 [note] The handoff did not enumerate every above-the-line heading; the projection uses the owner-facing headings from the existing plan template and excludes unknown headings.
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 60.7 s
    Time: 60.7 s in the run, against 90 s at growing; 703 tests
    Test files over 30 s: none
- Proof lines: task 1 dd2ec6c92c88; task 2 229e09adb48e; task 3 00f4ec55ae92; task 4 523771de4583; task 5 412788b777c6; task 6 534042f05dae; task 7 9ed66957f7b5; task 8 3099f2b0bff3; task 9 91373c57b8c3; task 10 71a7a919c155; task 11 cda9dbe0fb2a; task 12 eb81d37c0d1c
- Inputs: version 1 · project f17b3bcf0a9d2d12b620ed114d4882d616040c08686890a6d7f67c1002d6dd83 · proof 1 612358a493d3b677d5c72ff1aea68230cdb1eef742fcc5cd7c093b54d7c023ed · proof 2 c77775efbd6d774ae0294cd93712782f8545e7578bddd4c0b1019210860ac779 · proof 3 ba840676fa0bf1305c0d06e8741565ff34b6e88a119b6144db689ec5bcb82993 · proof 4 273741883f1e90123d66beb0af95c392323c074b6ae5c8608e99e1cdf849cca3 · proof 5 0b979eb113be196bcb1bb13c24e4294de3ccdbf2e1964c30c534778756e05183 · proof 6 3fc0a705a3994be5d0e23c6a0600d6fa0350ef03eee0c4df02b5ec3691c70361 · proof 7 31649cae33113b538b39ce10fa53ff79e87d37b56dd7aa4c582d90bb41d3ea92 · proof 8 f17b67671efcd8d3551f685ae6421aa1d041ca0d332b8b2b9caa3ff8c8c7771a · proof 9 eeda58d242b78b82b01d7eda5b851d392fc8cbf6a153599bf3e94fdb198a230f · proof 10 2040cd79941d33768044614a63cfcab1d849954fd324bb38f737ac6190a3345b · proof 11 f67da136e6fd9ef36d06d3bd5e12f56d88307e54f2617ee46baedc821646a1b5 · proof 12 ec1626d34e90ee7c1eaa20e0a99ea15190efaf71edc96369467bcdd33dc7809b
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed; task 11 passed; task 12 passed
- Checked on: code 6b476fc3ae058e33ba8760dd9ce874470053ba2c · default branch 04e6b3452760b7dcabcff2c03eac95555e2039fc · project check passed
flags: differs from the task, task 12

## What was corrected
- Finding 20.1: recorded fresh Task 12 evidence at merged HEAD (`1af374a03`) confirming Task 12's pure `change-artifact.mjs` split, `inputs.mjs` fs wrappers, `ask-composer.mjs` tightening, `code-boundaries.test.mjs`, `change-artifact.test.mjs`, and `plan.test.mjs` pass cleanly after merging `main` (`e575f8e8f`).

## Checked against
Finding 20.1 (and prior 17.1–17.3); commit `1af374a03` (same code tree as `e575f8e8f`); reused deliver-check `run 0003-c0a56126` (project check passed, all 12 task proofs passed, 0 unplanned changes, 0 boundary violations, clean merge preview against `main`).

## Findings
none

---

entry: 23
kind: completion
record: plan-ledger
plan: single-change-artifact
action: completion
route: accepted
date: 2026-12-17
session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
authority: yes
base: 4a593bd74
summary: accepted: Replace separate active `item.id.md` and `plan.md` drafts with one progressive `plans/name/change.md` (`# Intent`, `# Plan`, `# Delivery`), while keep
outcome: accepted


## Scenarios
- single-change-artifact · The owner is told what can be done next · The recommendation: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/records.test.mjs` passes.
- single-change-artifact · A plan is only a draft until the owner approves it · A plan is being drafted: confirmed by proof · accepted on the proof: `node --test tests/govkit/section-hash.test.mjs` passes with all section-hashing and grammar-rejection tests green.
- single-change-artifact · A plan is only a draft until the owner approves it · Queued ideas stay lightweight: confirmed by proof · accepted on the proof: `node --test tests/govkit/section-hash.test.mjs` passes with all section-hashing and grammar-rejection tests green.
- single-change-artifact · A plan is only a draft until the owner approves it · The owner says no: confirmed by proof · accepted on the proof: `node --test tests/govkit/section-hash.test.mjs` passes with all section-hashing and grammar-rejection tests green.
- single-change-artifact · What is recorded as approved is what was shown · The check passes: confirmed by proof · accepted on the proof: `node --test tests/govkit/section-hash.test.mjs` passes with all section-hashing and grammar-rejection tests green.
- single-change-artifact · What is recorded as approved is what was shown · A draft or approval changed after the check: confirmed by proof · accepted on the proof: `node --test tests/govkit/section-hash.test.mjs` passes with all section-hashing and grammar-rejection tests green.
- single-change-artifact · What is recorded as approved is what was shown · Editing another section does not invalidate an approved section: confirmed by proof · accepted on the proof: `node --test tests/govkit/section-hash.test.mjs` passes with all section-hashing and grammar-rejection tests green.
- single-change-artifact · What is recorded as approved is what was shown · Nothing changed since the check: confirmed by proof · accepted on the proof: `node --test tests/govkit/section-hash.test.mjs` passes with all section-hashing and grammar-rejection tests green.
- single-change-artifact · What is recorded as approved is what was shown · Above the line vs below the line: confirmed by owner · observed: yes (accepted live above-the-line ask sample shown inline)

## Waived
none

## Follow-ups raised
- require-a-real-non-mocked-end-to-end-smo-20261217 · open · for review · Require a real non-mocked end-to-end smoke run before delivery review passes on CLI/workflow changes

## Not accepted
none

## Integrated
- Merged: 4a593bd74 (change/single-change-artifact) into main
- planning: changed R3 · The owner is told what can be done next
- planning: changed R8 · A plan is only a draft until the owner approves it
- owner-approvals: changed R6 · What is recorded as approved is what was shown
- Items delivered: single-change-artifact
- Kit text limit: raised card planning intent from 6851 to 6887 bytes, on the owner's words: "yes"
- Kit text limit: raised file cards/planning.md from 12540 to 12576 bytes, on the owner's words: "yes"
- Kit text limit: raised file records/README.md from 953 to 973 bytes, on the owner's words: "yes"
- Kit text limit: raised file records/items.md from 1818 to 1903 bytes, on the owner's words: "yes"
- Kit text limit: raised file records/plan-ledger.md from 4459 to 4573 bytes, on the owner's words: "yes"
- Kit text limit: added file records/change.md at 5422 bytes, on the owner's words: "yes"
- Kit text limit: removed file records/plan.md, which was 5792 bytes, on the owner's words: "yes"
