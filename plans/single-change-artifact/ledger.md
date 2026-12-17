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
- [open] Correct the owner-facing kit-text estimate and supply sentence-level placement evidence before relying on it · evidence: the single invented description row for records/change.md is costed as 19 words in the approved ledger, and the deleted plan.md still has 157 words planned. Neither represents the proposed template. Account for real retained, removed and new prompts, including registry edits, and justify each addition under kit-text R1/R3; distinguish projected growth from exact acceptance limits · touches: meaning
- [open] Make the template rename work through the record registry and renderer and include their callers and tests in Parts and Write · evidence: records/README.md:11 registers plan.md; render.mjs:15-16 derives the filename from the record ID, records.mjs:46-61 requests plan meaning/tasks, and framework.test.mjs:63 opens the deleted file. None is writable. A plan-path grep will not catch dynamic template loads. Keep the logical ID with a tested mapping or migrate every consumer · touches: tasks
- [open] Reslice the cutover as green expand-and-contract steps with short focused proofs · evidence: draft mapping changes in task 2, template removal in 3 precedes limits in 4 and producers in 6–7; fixtures arrive in 10 after their consumers. Tasks 7–9 each run three whole slow files plus other work rather than a small check. Add compatible readers and fixtures first, switch writers with consumers, remove old templates with exact file/stage limits and tests, and name affected slow files with focused cases per planning R11/R16 · touches: tasks
- [open] Separate checked snapshots from continuing owner authority, and test the actual stop order · evidence: tasks 7–8 hash the whole Plan and require an exact approved task hash, but ask-first can add tasks after the yes and planning R9 permits implementation-only changes. Specify what remains approved when tasks are added or corrected, when an exception must be reauthorized, and how approval commits are located. Prove unchanged meaning proceeds without another ask while changed exception scope cannot launch and Intent stands · touches: tasks
- [open] Preserve the full checked input set on owner routes, not just section digests · evidence: task 7 replaces fingerprints but does not require refusal on changed approval metadata, queued sibling or purpose drafts, or a changed composed recommendation. action.mjs:1586 already binds ask, ratings, reviewed commit and item texts. Add negative route proofs for those changes and a positive alternate-next-step case preserving the checked ask and recording the actual choice under owner-approvals R6 · touches: tasks
- [open] Assign the Delivery writer and its persistence and acceptance sequence · evidence: task 6 unlocks Plan, task 9 consumes Delivery, but no step populates and commits the diff, proof and observation inputs before asking. action.mjs:1107,1191,1382 currently allows an unfilled completion at check and builds the entry before calling accepted. Cover that integration in Write and prove a real progressive run through restart, check, changed Delivery refusal, unchanged acceptance and simple completion without a new stop · touches: tasks
- [open] Commit single-hand exception evidence and cover the existing launch contract · evidence: task 8 calls hand.json durable but git check-ignore confirms .govkit/hand/.../hand.json is ignored. Records R1 requires committed authority before reliance. Bind exact words, hand and tuple without granting a later launch; launch.test.mjs:606–666 currently accepts a prose-only approval and is absent from Write and Proof. Test structured success and refusal of prose, replay and wrong scope at the launch boundary · touches: tasks
- [open] Remove remaining duplicate approval authoring · evidence: task 3.3 retains manual Actions and What it serves prompts in governance-ledger.md:17–24 even though task 4 removes the instruction to answer the draft. Derive actions and capability from Intent as command metadata or remove the duplicate fields; prove simple and beyond-simple asks include required actions without a second manual record · touches: tasks
- [open] Use the required wording profiles and give mixed modules a bounded design · evidence: task 3 assigns original template wording to strong-executor and task 4 assigns card edits to executor despite AGENTS.md requiring a reasoned tier slot for cards and documents. Task 5 also adds final ask wording and multiple policies to plan.mjs; tasks 7–9 grow mixed route and hand modules. Assign judgment to tier slots, isolate pure decisions with explicit owners or justify growth under code-design rule 4, and reserve mechanical work for executor · touches: tasks
- [open] Correct research locators and maintained user instructions · evidence: the plan cites draft numbers 375–377 as reports; the committed list has questions 374–376 and reports 378 (lifecycle), 377 (templates), 379 (ceiling). The packet consequently includes unrelated researcher-profile material. Documentation omits broken links in what-every-record-asks.md:156,241 and obsolete active instructions in action-command.md:98,184–191,643–650. Correct references, name readers and add the affected guides to Parts and Write · touches: tasks
