# Plan: single-change-artifact

Items: single-change-artifact
Risk: middle: Modifies core approval-hash, owner-ask, and record-lifecycle checks (floor: middle) with meaningful stakes for approval integrity, though revertible on this branch and not affecting live or published systems.
Openness: middle: The wanted item fixes the requirements and scenarios, while the exact `change.md` grammar, canonical section-hash framing, stripped approval layout, and legacy `plan.md` compatibility allow a few design choices.
Reach: high: Touches the core active-change artifact, approval verification, execution-exception binding, record templates, cards, maintained guides, and CLI modules used across every govkit stage.

## Executive summary
- Replace separate active `item.<id>.md` and `plan.md` drafts with one progressive `plans/<name>/change.md` (`# Intent`, `# Plan`, `# Delivery`), while keeping queued ideas lightweight on the `records` branch and keeping legacy `plans/*/plan.md` readable at every historical git ref.
- Hash `# Intent`, `# Plan` Meaning (`plan.meaning`), `## Execution exceptions` (`plan.exceptions`), `## Tasks` (`plan.tasks`), and `# Delivery` independently with versioned fence-aware SHA-256 framing — separating checked snapshots from continuing owner authority so adding/revising tasks or `# Delivery` never invalidates `# Intent` or unchanged Meaning, while editing `# Intent`, checked metadata, or an exception triggers targeted invalidation and exact structured handoff checks.
- Drop all hand-written essays and duplicate manual fields from `governance-ledger.approval.md` (and `Follow-ups read` from `plan-ledger.md`), compose Phase 1 ordering mechanically from item dependencies and optional priority (shown only when multiple items are ordered), populate `# Delivery` before acceptance check, and generate tight above-the-line owner asks (with **Purpose** [capability supported and practical owner intent], **Definition of Done**, **Ratings & models** in `# Intent`; diff-only plan revisions in `revisedShown`; and **What the agent proved** + **Human acceptance** walkthrough in `# Delivery`) from one pure command-owned composer.
- Leave stateless mechanical gates, `govkit advance`, planner session-spawning changes, and queued `wanted-items-compatible` untouched for follow-on items.

## Parts affected
- `new: govkit/bin/lib/section-hash.mjs`: pure fence-aware CommonMark ATX `# Intent`/`# Plan`/`# Delivery` splitter, canonical `v1` SHA-256 section and sub-section (`intent`, `plan.meaning`, `plan.exceptions`, `plan.tasks`, `delivery`) hasher, and fail-closed grammar validator · used by: `change-artifact.mjs`, `action.mjs`, `plan-state.mjs`, `hand.mjs`, `deliver.mjs`, `complete.mjs`.
- `new: govkit/bin/lib/change-artifact.mjs`: single owner for ref-aware dual-format artifact resolution (`change.md` vs. legacy `plan.md`, fail closed if both exist at one ref), progressive section assembly, and above-the-line vs. below-the-line projection · used by: `paths.mjs`, `inputs.mjs`, `action.mjs`, `record-cmd.mjs`, `plan-state.mjs`, `place-state.mjs`, `hand.mjs`, `deliver.mjs`, `complete.mjs`, `loop.mjs`, `level.mjs`, `models.mjs`, `install.mjs`.
- `new: govkit/bin/lib/ask-composer.mjs`: pure owner-ask composer (no I/O) for `intentShown`, `planShown`, `reviewedShown`, `revisedShown`, and `completionShown` enforcing the above-the-line vs. below-the-line boundary and compact execution-exception summaries (extracted from `plan.mjs` under `code-design` rule 4 so `plan.mjs` does not grow mixed ask-formatting concerns) · used by: `plan.mjs`, `action.mjs`, `plan-state.mjs`, `complete.mjs`.
- `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/items.mjs`: parse `# Intent`/`# Plan`/`# Delivery`, optional item `Priority:`, and structured `## Execution exceptions` alongside legacy `plan.md`; compose Phase 1 dependency/priority ordering mechanically; delegate owner-ask formatting to `ask-composer.mjs` · used by: `action.mjs`, `plan-state.mjs`, `record-cmd.mjs`, `complete.mjs`, `hand.mjs`.
- `govkit/bin/lib/render.mjs`, `govkit/bin/lib/records.mjs`: resolve logical record ID `plan` to `records/change.md` (with `records/plan.md` fallback during expand-and-contract) and support `intent`, `meaning`, `tasks`, and `delivery` entry kinds · used by: `record-cmd.mjs`, `action.mjs`, `text-size.mjs`, `framework.test.mjs`.
- `govkit/bin/lib/action.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/inputs.mjs`: draft/submit/open/route `change.md`; store and verify independent section hashes plus the full checked input set (approval metadata, queued sibling/purpose drafts, composed ordering recommendation, ratings, reviewed commit, item texts) on all owner routes (`intent approved`, `plan written`, `plan approved`, `accepted`, `open`); separate checked snapshots from continuing owner authority; populate `# Delivery` before `accepted --check`; drop essay-section checks/writes and derive `Actions`/`What it serves` from `# Intent`; keep thin adapter wiring in `action.mjs` while pure check/diff decisions live in `section-hash.mjs`, `action-core.mjs`, and `ask-composer.mjs` · used by: `govkit` CLI across all stages.
- `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/install.mjs`: switch direct `planFile` reads to ref-aware `change-artifact.mjs`; enforce structured execution-exception binding (exact task, task hash, resolved `{provider, model, effort}`, owner words, build-authorizing approval commit) in `hand-core.mjs`/`hand.mjs` and commit single-hand `--owner` exceptions to `plan-ledger` (not gitignored `hand.json`); replace whole-file review-base blob equality with section-hash equality in `deliver.mjs`; compose and hash-check `# Delivery` completion asks with command-filled `Follow-ups raised` and separated owner observations vs. acceptance in `complete-core.mjs`/`complete.mjs` · used by: worker hand-over, execution loop, delivery check, completion, model/level commands, and install.
- `new: govkit/records/change.md`, `govkit/records/plan.md` (removed in final cutover), `govkit/records/README.md`, `govkit/records/governance-ledger.md`, `govkit/records/plan-ledger.md`, `govkit/records/items.md`, `govkit/cards/planning.md`, `govkit/cards/completion.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`: progressive `change.md` template, updated record registry, essay-free and duplicate-free governance/plan approval templates, command-composed completion template and card, optional item `Priority:`, and updated size limits · used by: `govkit start`, `govkit record`, `render.mjs`, and `text-limits.mjs`.
- `govkit/docs/what-every-record-asks.md`, `govkit/docs/action-command.md`: update maintained user/operator guides to reflect `change.md` (`# Intent`, `# Plan`, `# Delivery`), essay-free approvals, and hash-checked completion asks · used by: kit users and operators.
- `capabilities/planning.md`, `capabilities/owner-approvals.md`: updated at completion from the item's requirement deltas (R3, R8, R6) · used by: govkit spec and acceptance checks.
- `tests/govkit/` and `tests/govkit-slow/`: unit tests for section hashing, dual-format resolution, ask composition, structured execution-exception binding, and structural boundary guard; updates to existing pinning fast and slow tests (`framework`, `launch`, `check-route`, `plan`, `record`, `reviewed-approval-form`, `render`, `text-limits`, `start-inputs`, `loop`, `fixtures`, `flow`, `hand-shared`, `action-intent`, `action-corrections`, `open`, `complete-merge`, `deliver`, `delivery-gates`, `hand-packets`, `hand-return`, `loop-hand`) · used by: fast and slow test lanes.
- Evidence read: item `single-change-artifact` and downstream item `mechanical-gates-and-advance`; taken follow-ups `a-wanted-item-is-the-first-section-of-it-20261207`, `keep-execution-exceptions-and-approval-s-20261217`, `completion-s-record-can-say-follow-ups-r-20261207`, `the-ask-to-accept-a-change-is-written-by-20261209`, `a-one-word-yes-is-recorded-with-a-long-a-20261207`; prior research `#317`, `#355`, `#369`; and this plan's committed research reports `#377`, `#378`, `#379`.

## Actions that need a yes
- none: all edits and checks run on `change/single-change-artifact` in this worktree, with no deletes outside the branch, no external writes, no pushes, no installs, and no production or Windows changes. (`govkit/text-limits.txt` will add `file records/change.md` and remove `file records/plan.md`, which will be put to the owner with exact measured UTF-8 byte sizes at acceptance under `kit-text` R2; projected word counts below are estimates only.)

## What changes where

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

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/records/README.md` | remove | \| `plan` \| artifact \| the change's branch \| meaning, tasks \| `plan.md` \| | removed | Replaced by progressive `change.md` entry in the record registry (`planning` R8). |
| `govkit/records/README.md` | add | \| `plan` \| artifact \| the change's branch \| intent, meaning, tasks, delivery \| `change.md` \| | record registry (`records/README.md`) | Registers `change.md` as the template for logical record `plan` with all four progressive entry kinds. |
| `govkit/records/governance-ledger.md` | remove | ## Actions that need a yes … Leave empty if none is known. | removed | Duplicate manual prompt removed; command derives required actions from `# Intent` (`owner-approvals` R6). |
| `govkit/records/governance-ledger.md` | remove | ## What it serves … in one line. | removed | Duplicate manual prompt removed; command derives capability from `# Intent` (`owner-approvals` R6). |
| `govkit/records/governance-ledger.md` | remove | ## How it was worked out … what the owner ruled out. | removed | Hand-written approval essay dropped under `owner-approvals` R6; intent lives in `# Intent`. |
| `govkit/records/governance-ledger.md` | remove | ## Research relied on … this intent rests on | removed | Hand-written approval essay dropped under `owner-approvals` R6; research citations stay below the line in `change.md`. |
| `govkit/records/governance-ledger.md` | remove | ## Capabilities and overlaps … or "none found". | removed | Hand-written approval essay dropped under `owner-approvals` R6. |
| `govkit/records/governance-ledger.md` | remove | ## Why these items … owner would accept alone). | removed | Hand-written approval essay dropped under `owner-approvals` R6. |
| `govkit/records/governance-ledger.md` | remove | ## What comes next … owner said matters most. | removed | Hand-written ordering essay replaced by mechanical dependency/priority composition under `planning` R3. |
| `govkit/records/plan-ledger.md` | remove | ## Follow-ups read … (written by the command) | removed | Dropped from approval record; taken follow-ups live in `# Intent` and unrelated follow-ups stay below the line. |
| `govkit/records/plan-ledger.md` | remove | Follow-ups this change raised, with target and status (replace "none" if any). | removed | Replaced by command-filled `Follow-ups raised` (`completion-s-record-can-say-follow-ups-r-20261207`). |
| `govkit/records/plan-ledger.md` | add | checked: time of the check (written by the command) | record template (`plan-ledger.md` completion) | Command-written check timestamp for hash-verified acceptance under `owner-approvals` R6. |
| `govkit/records/plan-ledger.md` | add | recorded: time the route recorded the entry (written by the command) | record template (`plan-ledger.md` completion) | Command-written record timestamp matching intent and plan approvals. |
| `govkit/records/plan-ledger.md` | add | ## Approved and ## Shown to the owner (written by the command) | record template (`plan-ledger.md` completion) | Records exact section hashes and command-composed acceptance ask (`the-ask-to-accept-a-change-is-written-by-20261209`, `a-one-word-yes-is-recorded-with-a-long-a-20261207`). |
| `govkit/records/plan-ledger.md` | add | > (written by the command) under ## Follow-ups raised | record template (`plan-ledger.md` completion) | Marks `Follow-ups raised` as command-filled from filed follow-ups. |
| `govkit/records/items.md` | add | ## Priority (> Optional. Owner priority or ordering note for Phase 1 recommendation.) | record template (`items.md`) | Captures optional owner priority on lightweight queued items so `planning` R3 can compose ordering mechanically without inventing preference. |
| `govkit/records/plan.md` | remove | # Plan … why this task is on it | removed | Entire superseded active-plan template removed in final contract step (`planning` R8). |
| `govkit/records/change.md` | add | # Change · Entry kind: intent — # Intent with Items, ## Purpose (capability supported and practical owner intent), Ratings & models (risk, openness, reach, reasons, resolved slots), ## What changes, ## Definition of Done (observable outcomes, replacing You will see), ## Not included, ## Depends on, ## Capability deltas, ## Actions that need a yes, and ## Follow-ups taken up (above-the-line owner intent). | record template (`change.md` intent) | Progressive `# Intent` schema replacing separate active item drafts (`planning` R8). |
| `govkit/records/change.md` | add | Entry kind: meaning — # Plan above-the-line sections: ## Executive summary (short plain-sentence bullets), ## Decisions (owner Ask: decisions with Choice, Why, Rejected), ## Simpler alternatives considered (one to three bullets), ## Risks and assumptions (Assumes and Risk bullets), ## How each scenario is shown (Item, Requirement, Scenario, What the owner will see, Confirmed by owner or proof), ## Execution exceptions (compact worker mix, exceptional model/effort, task scope, reason, retry bounds, changed exposure), ## Actions that need a yes, and ## Not included. | record template (`change.md` meaning above the line) | Retains required Meaning judgments and adds compact execution-exception scope (`owner-approvals` R6, `keep-execution-exceptions-and-approval-s-20261217`). |
| `govkit/records/change.md` | add | Entry kind: meaning (below the line) — ## Parts affected (one bullet per path, what changes, what uses it, plus Evidence read), ## What changes where (optional interface/schema table), ## Kit text proof (When: kit-text; File, Change, Sentence, Place, Why rows), and ## Research relied on (entry number and what it settled). | record template (`change.md` meaning below the line) | Keeps technical inventories, kit-text proof, and research citations committed and hash-tracked for reviewers/workers while hidden from owner asks unless requested (`owner-approvals` R6). |
| `govkit/records/change.md` | add | Entry kind: tasks (below the line) — ## Tasks with ### Tests (behaviour, risk, cheapest test, task), ### Documentation (file, reader, kind, point, task), and numbered tasks preserving Realizes, Write, Read, Verify (command, structural, or observation), Actions, numbered single-file steps, Proof (one named test or short check under two minutes), Where (a worker or here with reason), and Profile (slot and reason). | record template (`change.md` tasks) | Preserves all required task verification and execution fields (`planning` R8, R11, R16) below the line so task edits do not invalidate `# Intent` or unchanged Meaning. |
| `govkit/records/change.md` | add | Entry kind: delivery — # Delivery with ## Diff summary, ## What the agent proved (concise summary of tests/evidence, flagging real runs vs. mocked tests), ## Human acceptance (numbered walkthrough of owner-verified outcomes with how to check and expected result), ## Follow-ups raised (command-filled), and ## What acceptance does (merge, check, publish, cleanup), populated before accepted --check. | record template (`change.md` delivery) | Progressive `# Delivery` section enabling independent delivery hashing and human-acceptance-focused command-composed asks (`owner-approvals` R6, `the-ask-to-accept-a-change-is-written-by-20261209`). |
| `govkit/cards/completion.md` | remove | Ask: write the message in plain words, in three parts. … Then every offered follow-up the check listed, and the ask. | removed | Command now composes the acceptance ask directly (`planning` R8 / `owner-approvals` R6 / `kit-text` R1). |
| `govkit/cards/completion.md` | add | Ask: check first: govkit route completion NAME "accepted" --check. Show the text it printed under "Put this to the owner", unchanged, and ask; show the full text only when the owner asks. | card step (`completion.md` `accept`) | Single-action instruction for the owner acceptance stop; matches `planning.md`. |
| `govkit/cards/planning.md` | remove | answer the approval draft the start printed. | removed | Governance approval no longer has hand-written essay sections or duplicate manual fields to answer. |
| `govkit/cards/planning.md` | add | write # Intent in change.md (or lightweight queued items for later work). | card step (`planning.md` `write-intent`) | Tells Phase 1 which artifact to write for active vs. queued work. |

## Simpler alternatives considered
- **Keep separate `item.<id>.md` and `plan.md` files and hash each file independently:** Rejected because it preserves duplicate authoring across files, leaves `# Delivery` outside the active artifact, and does not deliver the single progressive `change.md` with `# Intent`/`# Plan`/`# Delivery` section hashes required by `planning` R8 and downstream `mechanical-gates-and-advance`.
- **Split `change.md` with a plain `^# ` line regex and SHA-1:** Rejected because `# ` lines inside fenced code blocks (such as markdown examples or shell comments) would corrupt section boundaries, and SHA-1 without domain-separated framing is weaker than versioned `v1` SHA-256.
- **Migrate all historical `plans/*/plan.md` files to `change.md`:** Rejected because `completion` R4 forbids reopening completed plans and rewriting historical commits is unnecessary when a single ref-aware reader supports both formats cleanly.

## Decisions

### Keep command-written `Shown to the owner` in stripped approval records
- **Ask:** Should `governance-ledger.approval.md` and `plan-ledger.md` keep the command-written `Shown to the owner` block alongside metadata, owner words, and section hashes (removing all hand-written essays and duplicate manual fields), or store only a hash of the shown ask?
- **Choice:** Keep the command-written `Shown to the owner` block in `governance-ledger.approval.md`, `plan-ledger.md` approval, and `plan-ledger.md` completion, while dropping all hand-written essays (`How it was worked out`, `Research relied on`, `Capabilities and overlaps`, `Why these items`, `What comes next`), duplicate manual fields (`Actions that need a yes`, `What it serves`), and `Follow-ups read`.
- **Why:** Zero agent authoring burden, keeps every approval record self-contained and auditable offline, and directly resolves `owner-approvals` R1/R6 plus `the-ask-to-accept-a-change-is-written-by-20261209` and `a-one-word-yes-is-recorded-with-a-long-a-20261207`.
- **Rejected:** Storing only a hash of the shown ask, because reading what a one-word `Yes` actually approved would then require reconstructing the ask from historical code and commits.

### Preserve mandatory cross-capability lines above the line
- **Ask:** When composing above-the-line owner asks from `change.md`, should mandatory cross-capability lines (`kit-text` R3 growth summary when kit text is touched, `owner-approvals` R3 `Not included` in `# Plan`, `completion` R2 how-to-look + proof summary, and `owner-approvals` R7 follow-ups raised by this change) stay above the line?
- **Choice:** Yes — keep those four conditional/mandatory lines above the line while keeping `Parts affected`, `Tasks`, `### Tests`/`### Documentation` tables, `Kit text proof` sentence rows, `Research relied on`, and unrelated open follow-ups strictly below the line (committed and hash-tracked, shown only on request).
- **Why:** Prevents `single-change-artifact` from silently breaking `kit-text` R3, `owner-approvals` R3/R7, or `completion` R2 while still cutting all implementation/inventory clutter from owner asks.
- **Rejected:** Hiding those four lines below the line, which would violate existing requirements that only the owner may change.

### Replace `govkit/records/plan.md` template with `govkit/records/change.md`
- **Ask:** Should we replace `govkit/records/plan.md` with `govkit/records/change.md` in `govkit/records/README.md` and `govkit/text-limits.txt` (adding `file records/change.md` and removing `file records/plan.md`, exact byte sizes confirmed at acceptance) while keeping `govkit/records/items.md` for lightweight queued ideas?
- **Choice:** Replace `govkit/records/plan.md` with `govkit/records/change.md` via expand-and-contract (adding `change.md` and dual-template support first, removing `plan.md` in the final cutover task), keep `govkit/records/items.md` (with optional `## Priority`) for queued ideas, and support legacy `plans/*/plan.md` in code via the ref-aware reader.
- **Why:** Avoids maintaining two overlapping active-plan templates while keeping every intermediate task green; legacy plans only need read compatibility in code.
- **Rejected:** Keeping both `govkit/records/plan.md` and `govkit/records/change.md`, which would add ~5 KB of duplicate template text.

### Independent versioned section hashing, continuing authority, and committed exception evidence
- **Choice:** Use a fence-aware CommonMark ATX heading splitter (`# Intent`, `# Plan`, `# Delivery`) with `v1` length-prefixed, domain-separated SHA-256 digests for `intent`, `plan.meaning`, `plan.exceptions`, `plan.tasks`, and `delivery`. Adding or correcting `## Tasks` after ask-first Meaning approval leaves `intent` and `plan.meaning` valid; editing `## Execution exceptions` invalidates exception authorization (requiring reauthorization before launch) while leaving `# Intent` valid; editing `# Intent` invalidates `# Intent` and any dependent `# Plan` approval. Preserve the full checked input set (approval metadata, sibling/purpose drafts, composed ordering, ratings, reviewed commit, item texts) on owner routes. In `hand.mjs`, enforce structured `{task, taskHash, provider, model, effort, ownerWords, approvalCommit}` against build-authorizing plan approval (never planning-only approval or a finding), and commit single-hand `--owner` exceptions as a `plan-ledger` entry (binding exact words, hand ID, task, and tuple without allowing replay) rather than relying on gitignored `hand.json`.
- **Why:** Prevents code fences from breaking section boundaries, preserves ask-first and `planning` R9 task-edit ergonomics, closes loose substring and gitignored-authority gaps (`records` R1, `keep-execution-exceptions-and-approval-s-20261217`), and ensures owner routes catch every drift.
- **Rejected:** Hashing whole `# Plan` as one blob (which would falsely invalidate Meaning when tasks are added after ask-first approval), or storing single-hand exception authority only in gitignored `hand.json`.

### Ref-aware dual-format accessor (`change-artifact.mjs`) and pure `ask-composer.mjs`
- **Choice:** Route all active-plan reads through one module (`change-artifact.mjs`) that resolves `plans/<name>/change.md` first and falls back to `plans/<name>/plan.md` at each git ref independently, failing closed if both exist at the same ref. Extract pure owner-ask formatting into `ask-composer.mjs` (zero I/O) so `plan.mjs` does not grow mixed concerns (`code-design` rule 4).
- **Why:** Keeps historical completed `plans/*/plan.md` commits and `completion-item-blob` semantics intact without migrating closed plans, and keeps pure ask composition isolated from parsing and I/O.
- **Rejected:** Changing `planFile()` in place to `change.md`, or growing `plan.mjs` with new completion-ask and exception-formatting logic.

## Risks and assumptions
- Assumes: Research Reports `#378` and `#379` (`outcome: stopped at the budget`) mapped all primary lifecycle, approval, execution-exception, and literal `planFile`/`plan.md` caller seams, while `#377` (`outcome: answered`) mapped templates, limits, capabilities, and tests, and plan review verified the record-registry (`records/README.md`, `render.mjs`, `records.mjs`) and launch-test (`launch.test.mjs`) seams (checked: owner notified of budget-stopped research; plan review findings integrated).
- Assumes: `change/completion-item-blob` and `change/research-completeness` have no uncommitted branch deltas beyond `main` (checked: `#379` verified empty `git diff main...<branch>` and clean worktrees; `completion-item-blob` semantics already in `main` will be preserved).
- Risk: A caller bypassing `change-artifact.mjs` or `render.mjs` reads `plans/<name>/plan.md` or `records/plan.md` directly → mitigated by routing `paths.mjs`, `inputs.mjs`, and `render.mjs` through single owners and adding a structural test (`change-artifact-boundary.test.mjs`) plus `framework.test.mjs` coverage.
- Risk: Editing `# Delivery` triggers false plan-freshness or review-base failures in `deliver.mjs` / `plan-state.mjs` → mitigated by replacing whole-file plan blob equality with `intent` + `plan.meaning` + `plan.tasks` section-hash equality for `change.md` plans and covering it with unit and integration tests.
- Risk: Projected kit-text word counts in the Meaning ask are estimates and rendered card or `start-limits.txt` byte counts can shift indirectly → mitigated by measuring exact UTF-8 bytes with `node govkit/bin/text-limits.mjs` in Task 10 and putting every added, removed, or raised limit line to the owner at acceptance under `kit-text` R2.

## How each scenario is shown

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

## Not included
- Replacing the four named paths with stateless mechanical gates or adding `govkit advance` (covered by `mechanical-gates-and-advance`).
- Changing planner session spawning or read limits (covered by `unified-planner-and-fast-execution`).
- Rewriting or migrating already-completed historical `plans/*/plan.md` records.
- Changing the testing standard's in-task red verification rule or modifying queued item `wanted-items-compatible`.

## Research relied on
- `#317`: mapped capability requirements, scenarios, and kit-text surfaces for the simplification items including `single-change-artifact`.
- `#355`: recorded the owner-approved planning order and linked execution-exception/approval-scope follow-up `keep-execution-exceptions-and-approval-s-20261217` to `single-change-artifact`.
- `#369`: confirmed the follow-up mapping for the active item sequence.
- `#377` (answered): mapped exact record template layouts/byte counts, kit-text references, `text-limits.txt` + `start-limits.txt` rules, cross-capability requirement tensions, and fast/slow test pins.
- `#378` (stopped at budget): mapped active-change lifecycle, approval fingerprinting across all owner routes (including `plan approved`), owner-ask composition, Phase 1 ordering, legacy `plan.md` compatibility, and CommonMark 0.31.2 fenced-block hashing rules.
- `#379` (stopped at budget): traced worker ceiling and execution-exception predicates (`models-core.mjs`, `hand.mjs`, `loop.mjs`), inventoried all `govkit/bin/` callers of `planFile`/`plan.md`, and verified both open branch tips.

## Tasks

### Tests

- Fence-aware section splitting, `v1` SHA-256 canonical hashing (`intent`, `plan.meaning`, `plan.exceptions`, `plan.tasks`, `delivery`), and fail-closed grammar checks (`section-hash.mjs`) · A `# ` line inside a code fence, CRLF drift, or duplicate heading could corrupt section boundaries or silently invalidate `# Intent` · Pure in-memory unit test (`tests/govkit/section-hash.test.mjs`) · Task 1
- Ref-aware dual-format resolution (`change.md` vs. legacy `plan.md`), ambiguous dual-file rejection, progressive assembly, and above-the-line vs. below-the-line projection (`change-artifact.mjs`) · Direct legacy-path reads or leaked below-the-line sections would break historical plans or owner asks · Pure/in-memory unit test (`tests/govkit/change-artifact.test.mjs`) · Task 2
- Shared `change.md` and legacy `plan.md` test fixture helpers (`fixtures.mjs`, `flow.mjs`, `hand-shared.mjs`) · Fixtures lagging behind producers would break downstream tests · Verified by existing fast fixture consumers (`tests/govkit/records.test.mjs`, `tests/govkit/check-route.test.mjs`) · Task 3
- Dual-template loading for logical record `plan` (`records/change.md` with `plan.md` fallback), essay-free governance/plan approval templates, and card rendering · Broken `render.mjs`/`records.mjs` template resolution or malformed card · Existing fast checks (`tests/govkit/framework.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/records.test.mjs`) · Task 4
- Progressive `change.md` parsing, mechanical Phase 1 ordering from `Depends on` + optional `Priority:`, `## Execution exceptions` parsing, and pure above-the-line ask composition (`ask-composer.mjs`) · Broken parser or leaked implementation detail in owner asks · Existing fast unit suites (`tests/govkit/plan.test.mjs`, `tests/govkit/reviewed-approval-form.test.mjs`) · Task 5
- Progressive draft creation (`change.md` vs. lightweight queued items), derived `Actions`/`What it serves` without duplicate manual fields, and ref-aware input loading · Broken draft submission or missing legacy `plan.md` reads in `start` · Existing fast unit suites (`tests/govkit/record.test.mjs`, `tests/govkit/start-inputs.test.mjs`) · Task 6
- Independent section-hash approval checks, continuing authority when tasks are added/corrected after Meaning approval, full checked input set (metadata, sibling/purpose drafts, composed ordering, ratings, reviewed commit, item texts), positive alternate-next-step recording, and `# Delivery` pre-check population · Cross-section false invalidation, unchecked metadata drift, or broken stop order · Fast unit suite (`tests/govkit/check-route.test.mjs`) plus focused slow lifecycle cases in `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, and `tests/govkit-slow/open.test.mjs` because branch/worktree/records-commit lifecycle requires real git repositories; runs in Task 7 Proof and `deliver-check`, narrows when `split-oversized-test-files` splits slow suites · Task 7
- Structured execution-exception handoff predicate, committed single-hand `--owner` exception ledger entries (no replay, no gitignored `hand.json` authority), and launch-contract enforcement (`launch.test.mjs`) · Loose substring/prose model bypass, replay, or planning-only/finding authority leak · New fast unit test (`tests/govkit/execution-exceptions.test.mjs`), `tests/govkit/launch.test.mjs`, `tests/govkit/loop.test.mjs`, plus focused slow cases in `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`; runs in Task 8 Proof and `deliver-check`, narrows when `split-oversized-test-files` reorganizes slow suites · Task 8
- `# Delivery`-safe delivery freshness, progressive restart/check/changed-`# Delivery`-refusal/unchanged-acceptance/simple-completion flows, and command-filled `Follow-ups raised` · False `plan-moved` on `# Delivery` edits, or dropped follow-ups/annotations at completion · Focused slow integration cases in `tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, and `tests/govkit-slow/delivery-gates.test.mjs` because merge/requirement-apply/delivery-check gates require real git repositories; runs in Task 9 Proof and `deliver-check`, narrows when `split-oversized-test-files` reorganizes slow suites · Task 9
- Final template removal (`records/plan.md`), exact UTF-8 byte limits (`text-limits.txt`, `start-limits.txt`), and structural no-direct-`plan.md` boundary guard · Unapproved kit-text growth or future caller bypassing `change-artifact.mjs` · Fast structural and limit checks (`tests/govkit/change-artifact-boundary.test.mjs`, `tests/govkit/framework.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/text-limits.test.mjs`) · Task 10

### Documentation

- `govkit/records/change.md` · planning, review, execution, and completion agents · policy and schema template · defines the progressive `# Intent`, `# Plan` (above-the-line/below-the-line and `## Execution exceptions`), and `# Delivery` record contract · Task 4
- `govkit/records/governance-ledger.md` · planning agents and auditors · policy and schema template · removes all five hand-written essays and duplicate manual `Actions`/`What it serves` prompts while keeping metadata, owner words, section hashes, and command-written `Shown to the owner` · Task 4
- `govkit/records/plan-ledger.md` · planning and completion agents · policy and schema template · removes `Follow-ups read` from plan approvals and adds command-written `checked:`, `recorded:`, `## Approved`, `## Shown to the owner`, and `## Follow-ups raised` to completion entries · Task 4
- `govkit/records/items.md` · planning agents · policy and schema template · adds optional `## Priority` for mechanical Phase 1 ordering on lightweight queued items · Task 4
- `govkit/cards/planning.md` · planning sessions · user/agent workflow card · points Phase 1 to `# Intent` in `change.md` (or lightweight queued items) with no manual approval essay drafting · Task 4
- `govkit/cards/completion.md` · completion sessions · user/agent workflow card · replaces prose completion-ask instructions with the hash-checked command-composed ask check · Task 4
- `govkit/records/README.md` · kit contributors and record loaders · policy and registry table · maps logical record `plan` to `change.md` (`intent, meaning, tasks, delivery`) once `plan.md` is retired · Task 10
- `govkit/docs/what-every-record-asks.md` · kit users and operators · user/operator guide · updates record template links and fields from `plan.md` and governance essays to `change.md` and stripped approvals · Task 10
- `govkit/docs/action-command.md` · kit users and operators · user/operator guide · updates active-change draft/route/fingerprint/completion-ask documentation to reflect `change.md` section hashing and command-composed acceptance asks · Task 10

### 1. Build pure section-hashing core
Realizes: What is recorded as approved is what was shown; A plan is only a draft until the owner approves it
Write: `new: govkit/bin/lib/section-hash.mjs`, `new: tests/govkit/section-hash.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/target.mjs`
Verify: command
Actions: none
- 1.1 `new: govkit/bin/lib/section-hash.mjs`: implement a pure, I/O-free CommonMark 0.31.2 fence-aware top-level ATX heading splitter (`parseChangeSections`) recognizing `# Intent`, `# Plan`, and `# Delivery`, failing closed on unclosed backtick/tilde fences, duplicate section headings, missing `# Intent`, or unknown top-level `# ` headings.
- 1.2 `new: govkit/bin/lib/section-hash.mjs`: implement canonical `v1` SHA-256 hashing (`hashSections`, `hashExecutionExceptions`, `diffSectionHashes`) normalizing CRLF/CR to LF with a single trailing LF, domain-separated and length-prefixed (`v1\0<section>\0<bytes>\0<body\n>`), returning independent `intent`, `plan.meaning`, `plan.exceptions`, `plan.tasks`, and `delivery` digests (`sha256:<64-hex>`).
- 1.3 `new: tests/govkit/section-hash.test.mjs`: add unit tests (verified red before implementation) covering fenced code blocks containing `# Plan`/`# Delivery`, CRLF/LF equivalence, editing `## Tasks` or `# Delivery` without changing `intent` or `plan.meaning`, editing `## Execution exceptions` without changing `intent`, and fail-closed rejections on duplicate headings, unknown headings, or unclosed fences.
Proof: `node --test tests/govkit/section-hash.test.mjs` passes with all section-hashing and grammar-rejection tests green.
Where: a worker
Profile: executor: pure algorithmic module with deterministic unit-test proof

### 2. Build ref-aware change-artifact boundary owner
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown
Write: `new: govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/paths.mjs`, `new: tests/govkit/change-artifact.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/plan.mjs`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/paths.mjs`: export `changeFile(plan)` (`plans/<name>/change.md`) alongside existing `planFile(plan)` (`plans/<name>/plan.md`) so legacy paths remain explicit.
- 2.2 `new: govkit/bin/lib/change-artifact.mjs`: implement the single boundary owner for ref-aware dual-format artifact resolution (`resolveArtifactAt(readAtFn, ref, name)` checking `change.md` first, falling back to `plan.md`, and failing closed if both exist at the same ref), progressive section assembly (`# Intent`, `# Plan`, `# Delivery`), and pure above-the-line vs. below-the-line projection helpers (`aboveTheLineOf`, `isChangeFormat`).
- 2.3 `new: tests/govkit/change-artifact.test.mjs`: add unit tests (verified red first) proving ref-aware `change.md` vs. legacy `plan.md` resolution, fail-closed rejection when both files exist at one ref, progressive assembly, and above-the-line vs. below-the-line filtering (confirming `Parts affected`, `Tasks`, test/doc tables, `Kit text proof`, `Research relied on`, and unrelated follow-ups stay below the line).
Proof: `node --test tests/govkit/change-artifact.test.mjs tests/govkit/records.test.mjs` passes.
Where: a worker
Profile: executor: bounded boundary module with direct unit-test proof

### 3. Add dual-format support to shared test fixtures before consumer cutover
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown
Write: `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/hand-shared.mjs`
Read: `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/paths.mjs`
Verify: command
Actions: none
- 3.1 `tests/govkit/fixtures.mjs`: add progressive `change.md` fixture builders alongside existing legacy `plan.md` helpers so all subsequent tasks can test both formats cleanly.
- 3.2 `tests/govkit/flow.mjs`: support `change.md` and legacy `plan.md` plan paths in shared flow helpers without breaking existing legacy callers.
- 3.3 `tests/govkit/hand-shared.mjs`: support `change.md` and legacy `plan.md` paths in shared hand-over test helpers.
Proof: `node --test tests/govkit/records.test.mjs tests/govkit/check-route.test.mjs` passes with zero regressions on existing callers.
Where: a worker
Profile: executor: mechanical shared test-helper expansion with immediate regression proof

### 4. Add progressive templates, strip approval essays, update cards, and enable dual-template loading
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown; The owner is told what can be done next
Write: `new: govkit/records/change.md`, `govkit/records/governance-ledger.md`, `govkit/records/plan-ledger.md`, `govkit/records/items.md`, `govkit/cards/planning.md`, `govkit/cards/completion.md`, `govkit/bin/lib/render.mjs`, `govkit/bin/lib/records.mjs`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/records/plan.md`, `govkit/records/README.md`
Verify: command
Actions: none
- 4.1 `new: govkit/records/change.md`: create the progressive active-change template (`Entry kind: intent`, `meaning`, `tasks`, `delivery`) matching the `Kit text proof` rows, preserving `Realizes:`, `Write:`, `Read:`, `Verify:`, `Actions:`, `Proof:`, `Where:`, `Profile:`, and keeping total bytes strictly below `govkit/records/plan.md` (leave `plan.md` in place until Task 10 contract cutover).
- 4.2 `govkit/records/governance-ledger.md`: remove all five hand-written essays (`How it was worked out`, `Research relied on`, `Capabilities and overlaps`, `Why these items`, `What comes next`) and duplicate manual prompts (`Actions that need a yes`, `What it serves`), keeping metadata, owner words, `## Approved`, and `## Shown to the owner`.
- 4.3 `govkit/records/plan-ledger.md`: remove `## Follow-ups read` from `Entry kind: approval`; in `Entry kind: completion`, add command-written `checked:`, `recorded:`, `## Approved`, `## Shown to the owner`, and change `## Follow-ups raised` to `> (written by the command)`; add optional `## Priority` to `govkit/records/items.md`.
- 4.4 `govkit/cards/planning.md`: update `write-intent` to write `# Intent` in `change.md` (or lightweight queued items) without essay drafting; update `govkit/cards/completion.md` step `accept` to use the hash-checked command-composed ask.
- 4.5 `govkit/bin/lib/render.mjs`: update `templateOf` (and `govkit/bin/lib/records.mjs`) so logical record `plan` resolves to `records/change.md` (falling back to `records/plan.md` when absent) and supports `intent`, `meaning`, `tasks`, and `delivery` entry kinds.
Proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/records.test.mjs` passes.
Where: a worker
Profile: medium.planner: final wording of kit-text record templates and cards per AGENTS.md

### 5. Build pure owner-ask composer and extend `plan.mjs`/`items.mjs` for `change.md` and mechanical ordering
Realizes: The owner is told what can be done next; A plan is only a draft until the owner approves it; What is recorded as approved is what was shown
Write: `new: govkit/bin/lib/ask-composer.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/items.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/reviewed-approval-form.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/change-artifact.mjs`, `govkit/records/change.md`, `govkit/records/items.md`
Verify: command
Actions: none
- 5.1 `new: govkit/bin/lib/ask-composer.mjs`: implement pure (no-I/O) `intentShown` (**Purpose** [capability & practical owner intent], **Definition of Done**, **Ratings & models**, omitting ordering when single-item), `planShown`, `reviewedShown`, diff-only `revisedShown` (printing only changed/added/removed bullets, decisions, and model exceptions plus a one-line list of unchanged sections), and `completionShown` (**What the agent proved** summary flagging real vs. mocked runs + numbered **Human acceptance** walkthrough) enforcing the tight above-the-line vs. below-the-line boundary — keeping mandatory cross-capability lines (`kit-text` R3 growth summary, `owner-approvals` R3 `Not included`, `completion` R2 how-to-look + proof summary, and `owner-approvals` R7 follow-ups raised by this change) above the line, and keeping `Parts affected`, `What changes where`, `Tasks`, test/doc tables, `proof`-only rows, `Kit text proof` sentence dumps, `Research relied on`, and unrelated follow-ups below the line.
- 5.2 `govkit/bin/lib/plan.mjs`: extend `parsePlan` and `parseItem` to parse progressive `change.md` (`# Intent`, `# Plan`, `# Delivery`, `## Execution exceptions`) alongside legacy `plan.md` (preserving task `Verify:`, `Where:`, and `Profile:` and parsing optional `## Priority` on queued items), and delegate ask composition to `ask-composer.mjs`.
- 5.3 `govkit/bin/lib/items.mjs`: compose Phase 1 ordering and next-item recommendation mechanically from `Depends on`, project item states (ready/waiting/in-progress/delivered), and optional `Priority:` (deterministic ID tie-break when unset), without reading a hand-written `What comes next` essay.
- 5.4 `tests/govkit/plan.test.mjs`: add red-first tests for `change.md` parsing, priority+dependency mechanical ordering, and `## Execution exceptions` parsing.
- 5.5 `tests/govkit/reviewed-approval-form.test.mjs`: add/update tests verifying above-the-line vs. below-the-line ask output for intent, plan, and completion stops.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs` passes.
Where: a worker
Profile: medium.planner: final owner-facing ask wording in ask-composer.mjs and multi-format parser policy

### 6. Switch active drafts to `change.md`, derive approval metadata, and route inputs through `change-artifact.mjs`
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown; The owner is told what can be done next
Write: `govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/inputs.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/start-inputs.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/records/change.md`, `govkit/records/governance-ledger.md`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/record-core.mjs`: accept `change.md` alongside `plan.md` in `fileOf`/`kindOfFile` and map active change drafts to `change.md`.
- 6.2 `govkit/bin/lib/place-state.mjs`: draft active changes into `.govkit/drafts/plan-<name>/change.md` (populating `# Intent` from starting item(s) and unlocking `# Plan` in Phase 2) while keeping queued items lightweight on `records`.
- 6.3 `govkit/bin/lib/record-cmd.mjs`: submit and validate progressive `change.md` drafts, drop governance essay and duplicate manual field checks (`Actions`, `What it serves`, `Follow-ups read`), derive `Actions` and capability from `# Intent` as command metadata, and stop defaulting non-simple `Follow-ups raised` to `none`.
- 6.4 `govkit/bin/lib/inputs.mjs`: route active, open, and completed plan reads through ref-aware `change-artifact.mjs` so both legacy `plan.md` and new `change.md` resolve cleanly.
- 6.5 `tests/govkit/record.test.mjs`: add/update tests (alongside `tests/govkit/start-inputs.test.mjs`) for progressive `change.md` drafting/submission, derived simple/beyond-simple actions without a second manual record, and ref-aware start inputs.
Proof: `node --test tests/govkit/record.test.mjs tests/govkit/start-inputs.test.mjs` passes.
Where: a worker
Profile: strong-executor: draft/submission lifecycle, metadata derivation, and ref-aware input loading

### 7. Wire independent section-hash approval checks, full checked inputs, continuing authority, and `# Delivery` persistence
Realizes: What is recorded as approved is what was shown; A plan is only a draft until the owner approves it; The owner is told what can be done next
Write: `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/open.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/ask-composer.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/place-state.mjs`
Verify: command
Actions: none
- 7.1 `govkit/bin/lib/action-core.mjs`: implement pure section-aware check-gate comparison combining `intent`/`plan.meaning`/`plan.exceptions`/`delivery` digests with the full checked input set (approval metadata, queued sibling/purpose drafts, composed ordering recommendation, ratings, reviewed commit, item texts), naming the exact changed section or input on drift while allowing edits to unchecked sections.
- 7.2 `govkit/bin/lib/plan-state.mjs`: record per-section SHA-256 hashes and command-written `Shown to the owner` in approval entries without essays or `[to: ...]` annotations; switch standing-plan freshness from whole-file blob equality to `intent` + `plan.meaning` (and `plan.tasks` where reviewed) section-hash equality so adding/correcting tasks after ask-first Meaning approval leaves Meaning valid.
- 7.3 `govkit/bin/lib/action.mjs`: store and verify independent section hashes + full checked inputs across `intent approved`, `plan written`, `plan approved`, `accepted`, and `open`; populate and persist `# Delivery` before `accepted --check` (integrating `action.mjs:1107,1191,1382`); move `change.md` to `plans/<name>/change.md` on `open` and delete `change.md` and its branch on withdrawal.
- 7.4 `tests/govkit/check-route.test.mjs`: add red-first tests proving targeted `# Intent` invalidation, non-invalidation on `# Plan`/`## Tasks`/`# Delivery` edits, refusal on changed metadata/sibling drafts/ordering/ratings/reviewed-commit, refusal with no prior check, and a positive alternate-next-step case preserving the checked ask while recording the actual choice (`owner-approvals` R6).
- 7.5 `tests/govkit-slow/action-intent.test.mjs`: update end-to-end intent/correction/open tests (alongside `tests/govkit-slow/action-corrections.test.mjs` and `tests/govkit-slow/open.test.mjs`) proving unchanged Meaning proceeds after task additions, essay-free approvals, and `change.md` open/withdraw.
Proof: `node --test tests/govkit/check-route.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/open.test.mjs` passes.
Where: a worker
Profile: strong-executor: core approval fingerprinting, continuing authority, and route state machine

### 8. Wire structured execution-exception binding and committed single-hand exception evidence
Realizes: What is recorded as approved is what was shown; A plan is only a draft until the owner approves it
Write: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `new: tests/govkit/execution-exceptions.test.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/models-core.mjs`
Verify: command
Actions: none
- 8.1 `govkit/bin/lib/hand-core.mjs`: route plan and task-pin parsing through `change-artifact.mjs` and implement the pure structured execution-exception predicate (`validateExceptionLaunch`) checking `{task, taskHash, provider, model, effort, ownerWords, approvalCommit}` against build-authorizing plan approval and `plan.exceptions` hash (rejecting prose-only matches, planning-only approval, findings, wrong scope, and single-hand replay).
- 8.2 `govkit/bin/lib/hand.mjs`: replace loose substring/regex matching in `approvalCoversLaunch` with `validateExceptionLaunch`, commit single-hand `--owner` exceptions as a `plan-ledger` entry (binding exact owner words, hand ID, task, and resolved tuple so `records` R1 holds instead of relying on gitignored `hand.json`), and switch plan reads to `change-artifact.mjs`.
- 8.3 `govkit/bin/lib/loop.mjs`: switch committed plan reads to `change-artifact.mjs` while preserving retry bounds and hand ceiling checks.
- 8.4 `new: tests/govkit/execution-exceptions.test.mjs`: add red-first unit tests proving structured exception enforcement, rejection of prose-only/planning-only/finding authority and replay, invalidation when task or exception terms change, and non-invalidation of `# Intent`.
- 8.5 `tests/govkit/launch.test.mjs`: update launch-contract tests (`launch.test.mjs:606-666`), `tests/govkit/loop.test.mjs`, and slow hand/loop tests (`hand-packets.test.mjs`, `hand-return.test.mjs`, `loop-hand.test.mjs`) for structured exception enforcement and `change.md` packets.
Proof: `node --test tests/govkit/execution-exceptions.test.mjs tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/loop-hand.test.mjs` passes.
Where: a worker
Profile: strong-executor: security-sensitive worker authority, committed exception ledger, and launch contract

### 9. Wire `# Delivery`-safe freshness, hash-checked completion, and remaining readers
Realizes: What is recorded as approved is what was shown; A plan is only a draft until the owner approves it
Write: `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/install.mjs`, `tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/ask-composer.mjs`, `govkit/bin/lib/action.mjs`
Verify: command
Actions: none
- 9.1 `govkit/bin/lib/deliver.mjs`: switch plan reads to `change-artifact.mjs` (and `deliver-core.mjs`) and replace whole-file plan blob equality in simple review-base detection with `intent` + `plan.meaning` + `plan.tasks` section-hash equality so `# Delivery` edits never falsely invalidate the review base.
- 9.2 `govkit/bin/lib/complete-core.mjs`: preserve separation of `owner`-confirmed observations vs. acceptance without `[to: ...]` annotations and build structured `# Delivery` and acceptance-ask inputs.
- 9.3 `govkit/bin/lib/complete.mjs`: switch plan reads to `change-artifact.mjs` (preserving `completion-item-blob` item-blob trailers), populate `# Delivery` before `accepted --check`, compose and hash-check the acceptance ask via `ask-composer.mjs`, record `checked:`, `recorded:`, `## Approved`, `## Shown to the owner`, verbatim owner words, and command-fill `## Follow-ups raised` from actual filed follow-ups.
- 9.4 `govkit/bin/lib/level.mjs`: switch draft/open plan reads to ref-aware `change-artifact.mjs` (and likewise in `govkit/bin/lib/models.mjs` and `govkit/bin/lib/install.mjs`).
- 9.5 `tests/govkit-slow/complete-merge.test.mjs`: add/update tests (alongside `deliver.test.mjs` and `delivery-gates.test.mjs`) proving a progressive run through restart, `accepted --check`, changed-`# Delivery` refusal, unchanged acceptance, simple completion without a new stop, command-filled `Follow-ups raised`, and legacy `plan.md` completion compatibility.
Proof: `node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` passes.
Where: a worker
Profile: strong-executor: delivery freshness, completion merge/acceptance sequence, and remaining reader migration

### 10. Contract cutover: retire `records/plan.md`, update guides & exact limits, and enforce structural boundary
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown
Write: `govkit/records/plan.md`, `govkit/records/README.md`, `govkit/docs/what-every-record-asks.md`, `govkit/docs/action-command.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `new: tests/govkit/change-artifact-boundary.test.mjs`, `tests/govkit/framework.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/text-limits.test.mjs`
Read: `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/text-limits.mjs`, `govkit/records/change.md`
Verify: structural
Actions: none
- 10.1 `govkit/records/plan.md`: delete the retired active-plan template and update `govkit/records/README.md` to map logical record `plan` to `change.md` (`intent, meaning, tasks, delivery`).
- 10.2 `govkit/docs/what-every-record-asks.md`: update broken `plan.md` links (`what-every-record-asks.md:156,241`) and record tables to describe `change.md` and essay-free approvals.
- 10.3 `govkit/docs/action-command.md`: update active-change draft/route/fingerprint/completion-ask instructions (`action-command.md:98,184-191,643-650`) to reflect `change.md` section hashing and command-composed acceptance asks.
- 10.4 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower`, add the exact measured `file records/change.md` line (removing `file records/plan.md`), and align `govkit/start-limits.txt`.
- 10.5 `new: tests/govkit/change-artifact-boundary.test.mjs`: add a fast structural contract test scanning `govkit/bin/` to fail if any production module outside `change-artifact.mjs`, `paths.mjs`, `record-core.mjs`, `render.mjs`, and `text-size.mjs` hardcodes `plan.md` or calls `planFile(` directly; update `tests/govkit/framework.test.mjs` (`framework.test.mjs:63`), `render.test.mjs`, and `text-limits.test.mjs`.
Proof: `node govkit/bin/text-limits.mjs && node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/text-limits.test.mjs` exits 0 with 0 boundary violations and exact limits.
Where: a worker
Profile: low.planner: final wording of maintained user guides what-every-record-asks.md and action-command.md plus contract cutover


### 11. Centralize remaining direct plan.md and planFile references into change-artifact.mjs
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown
Write: `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/records.mjs`
Read: `tests/govkit/change-artifact-boundary.test.mjs`, `govkit/bin/lib/paths.mjs`
Verify: command
Actions: none
- 11.1 `govkit/bin/lib/change-artifact.mjs`: export shared draft-resolution and path helpers (`resolveDraftIn`, `artifactPathFor`, `isPlanDraftFile`, `meaningKeyFor`, `ratingsKeyFor`, `legacyWholeKeyFor`) so no other module hardcodes `plan.md` or calls `planFile(` directly.
- 11.2 `govkit/bin/lib/action.mjs`: replace all remaining direct `plan.md` and `planFile(` references (including `action.mjs:138` direct `readAt` and `action-core.mjs:98,219,400`) with `change-artifact.mjs` helpers.
- 11.3 `govkit/bin/lib/plan-state.mjs`: replace remaining direct `plan.md` and `planFile(` references (including `plan-state.mjs:116,204,316,353`, `place-state.mjs:167,233`, and `record-cmd.mjs:47,215,242,331,429,552,599,616,658`) with `change-artifact.mjs` helpers.
- 11.4 `govkit/bin/lib/hand.mjs`: replace remaining direct `plan.md` and `planFile(` references in `hand.mjs:195`, `level.mjs:42,45`, and `models.mjs:155,254` with `change-artifact.mjs` helpers.
- 11.5 `govkit/bin/lib/records.mjs`: remove the retired `records/plan.md` expand-phase fallback check (`records.mjs:75-76`).
Proof: `node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/check-route.test.mjs tests/govkit/record.test.mjs tests/govkit/framework.test.mjs` passes with 0 boundary violations.
Where: a worker
Profile: strong-executor: cross-module boundary cleanup across 10 core library files


### 12. Fix delivery-review findings: pure change-artifact split, plan.test.mjs template reads, and OWNER_SECTIONS alignment
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown
Write: `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/ask-composer.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/change-artifact.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `tests/govkit/change-artifact-boundary.test.mjs`
Verify: command
Actions: none
- 12.1 `govkit/bin/lib/change-artifact.mjs`: remove all `node:fs` imports so `change-artifact.mjs` is 100% pure (zero I/O), and update `OWNER_SECTIONS` in `aboveTheLineOf` to drop `What changes where` and include `Execution exceptions` (matching `ask-composer.mjs` and the plan's above-the-line contract).
- 12.2 `govkit/bin/lib/inputs.mjs`: host the thin filesystem wrappers (`resolveDraftIn`, `findArtifactIn`) and update I/O callers (`action.mjs`, `level.mjs`, `models.mjs`, `place-state.mjs`, `plan-state.mjs`, `record-cmd.mjs`) to import them from `inputs.mjs` while keeping `change-artifact-boundary.test.mjs` at 0 violations.
- 12.3 `govkit/bin/lib/ask-composer.mjs`: tighten helper formatting so `ask-composer.mjs` stays within the 400-line diagnostic cap in `tests/govkit/code-boundaries.test.mjs`.
- 12.4 `tests/govkit/code-boundaries.test.mjs`: add `'ask-composer.mjs'`, `'change-artifact.mjs'`, and `'section-hash.mjs'` to `PURE_MODULES` and `'node:crypto'` to `ALLOWED_NODE` (pure deterministic hashing, zero I/O), and update `tests/govkit/change-artifact.test.mjs` for the corrected `OWNER_SECTIONS`.
- 12.5 `tests/govkit/plan.test.mjs`: replace remaining `read('plan.md')` calls at lines 16, 692, 701, 911, and 1384 with `read('change.md')` (or appropriate progressive template fixtures).
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/change-artifact-boundary.test.mjs tests/govkit/change-artifact.test.mjs tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs` passes with 0 violations and 0 failures.
Where: a worker
Profile: strong-executor: cross-module pure/I/O boundary split and test alignment
