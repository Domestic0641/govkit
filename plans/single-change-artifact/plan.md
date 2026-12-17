# Plan: single-change-artifact

Items: single-change-artifact
Risk: middle: Modifies core approval-hash, owner-ask, and record-lifecycle checks (floor: middle) with meaningful stakes for approval integrity, though revertible on this branch and not affecting live or published systems.
Openness: middle: The wanted item fixes the requirements and scenarios, while the exact `change.md` grammar, canonical section-hash framing, stripped approval layout, and legacy `plan.md` compatibility allow a few design choices.
Reach: high: Touches the core active-change artifact, approval verification, execution-exception binding, record templates, cards, and CLI modules used across every govkit stage.

## Executive summary
- Replace separate active `item.<id>.md` and `plan.md` drafts with one progressive `plans/<name>/change.md` (`# Intent`, `# Plan`, `# Delivery`), while keeping queued ideas lightweight on the `records` branch and keeping legacy `plans/*/plan.md` readable at every historical git ref.
- Hash `# Intent`, `# Plan`, `# Delivery`, and `# Plan` execution exceptions independently with versioned fence-aware SHA-256 framing so editing `# Plan` or `# Delivery` never invalidates `# Intent`, while editing `# Intent` or an exception triggers targeted invalidation and exact structured handoff checks.
- Drop hand-written essay sections from `governance-ledger.approval.md` (and `Follow-ups read` from `plan-ledger.md`), compose Phase 1 ordering mechanically from item dependencies and optional priority, and generate above-the-line owner asks (including completion acceptance and command-filled `Follow-ups raised`) from one command-owned composer.
- Leave stateless mechanical gates, `govkit advance`, planner session-spawning changes, and queued `wanted-items-compatible` untouched for follow-on items.

## Parts affected
- `new: govkit/bin/lib/section-hash.mjs`: pure fence-aware CommonMark ATX `# Intent`/`# Plan`/`# Delivery` splitter, canonical `v1` SHA-256 section and execution-exception hasher, and fail-closed grammar validator · used by: `change-artifact.mjs`, `action.mjs`, `plan-state.mjs`, `hand.mjs`, `deliver.mjs`, `complete.mjs`.
- `new: govkit/bin/lib/change-artifact.mjs`: single owner for ref-aware dual-format artifact resolution (`change.md` vs. legacy `plan.md`, fail closed if both exist at one ref), progressive section assembly, and above-the-line vs. below-the-line projection · used by: `paths.mjs`, `inputs.mjs`, `action.mjs`, `record-cmd.mjs`, `plan-state.mjs`, `place-state.mjs`, `hand.mjs`, `deliver.mjs`, `complete.mjs`, `loop.mjs`, `level.mjs`, `models.mjs`, `install.mjs`.
- `govkit/bin/lib/plan.mjs`: parse `# Intent`/`# Plan`/`# Delivery` sections, optional item `Priority:`, and structured `## Execution exceptions` alongside legacy `plan.md`; compose Phase 1 dependency/priority ordering and above-the-line intent, plan, and completion asks · used by: `action.mjs`, `plan-state.mjs`, `record-cmd.mjs`, `complete.mjs`, `hand.mjs`.
- `govkit/bin/lib/action.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/items.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/inputs.mjs`: draft/submit/open/route `change.md`, store and verify independent section hashes on all owner routes (`intent approved`, `plan written`, `plan approved`, `accepted`, `open`), drop essay-section checks/writes, and replace whole-file plan blob equality with section-aware checks for `change.md` · used by: `govkit` CLI across planning, review, execution, and completion.
- `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/install.mjs`: switch direct `planFile` reads to the ref-aware accessor; enforce structured execution-exception binding (exact task, task hash, resolved `{provider, model, effort}`, owner words, build-authorizing approval commit) in `hand.mjs`; compose and hash-check completion asks with command-filled `Follow-ups raised` and separated owner observations vs. acceptance in `complete.mjs` · used by: worker hand-over, execution loop, delivery check, completion, model/level commands, and install.
- `new: govkit/records/change.md`, `govkit/records/plan.md` (removed), `govkit/records/governance-ledger.md`, `govkit/records/plan-ledger.md`, `govkit/records/items.md`, `govkit/cards/planning.md`, `govkit/cards/completion.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`: progressive `change.md` template, essay-free governance/plan approval templates, command-composed completion template and card, optional item `Priority:`, and updated size limits · used by: `govkit start`, `govkit record`, and `text-limits.mjs`.
- `capabilities/planning.md`, `capabilities/owner-approvals.md`: updated at completion from the item's requirement deltas (R3, R8, R6) · used by: govkit spec and acceptance checks.
- `tests/govkit/` and `tests/govkit-slow/`: unit tests for fence-aware section hashing, dual-format resolution, structured execution-exception binding, and above-the-line ask composition; updates to existing pinning unit and slow tests (`check-route`, `plan`, `record`, `reviewed-approval-form`, `text-limits`, `action-intent`, `action-corrections`, `open`, `complete-merge`, `deliver`, `delivery-gates`, `hand-packets`, `hand-return`, `loop-hand`) · used by: fast and slow test lanes.
- Evidence read: item `single-change-artifact` and downstream item `mechanical-gates-and-advance`; taken follow-ups `a-wanted-item-is-the-first-section-of-it-20261207`, `keep-execution-exceptions-and-approval-s-20261217`, `completion-s-record-can-say-follow-ups-r-20261207`, `the-ask-to-accept-a-change-is-written-by-20261209`, `a-one-word-yes-is-recorded-with-a-long-a-20261207`; prior research `#317`, `#355`, `#369`; and this plan's three research reports covering code lifecycle, kit-text/capabilities/tests, and execution-exception/caller seams.

## Actions that need a yes
- none: all edits and checks run on `change/single-change-artifact` in this worktree, with no deletes outside the branch, no external writes, no pushes, no installs, and no production or Windows changes. (`govkit/text-limits.txt` will add `file records/change.md` and remove `file records/plan.md`, which will be put to the owner with exact byte sizes at acceptance under `kit-text` R2.)

## What changes where

| Part | Where | What changes |
|---|---|---|
| Section hashing (pure core) | `new: govkit/bin/lib/section-hash.mjs` | Fence-aware ATX `# Intent`/`# Plan`/`# Delivery` parser; `v1` SHA-256 canonical digest per section plus `plan.exceptions`; fail closed on unclosed fences or duplicate/unknown top-level headings. |
| Artifact boundary (single owner) | `new: govkit/bin/lib/change-artifact.mjs` | Ref-aware `change.md` / legacy `plan.md` resolver (fail closed if both exist); progressive draft lifecycle; above-the-line vs. below-the-line ask projection. |
| Approval & routing | `action.mjs`, `plan-state.mjs`, `place-state.mjs`, `record-cmd.mjs` | Per-section hash storage/checking on `intent approved`, `plan written`, `plan approved`, `accepted`, and `open`; drop essay-section checks; section-aware plan freshness. |
| Execution exceptions | `hand.mjs`, `plan.mjs`, `loop.mjs` | Parse `## Execution exceptions` (worker mix, model/effort, task scope, reason, retry bounds, exposure); enforce structured `{task, taskHash, provider, model, effort, ownerWords, approvalCommit}` check on handoff; reject planning-only or finding-based build authority. |
| Completion ask & follow-ups | `complete.mjs`, `complete-core.mjs`, `cards/completion.md`, `records/plan-ledger.md` | Compose acceptance ask mechanically from `# Delivery` + ledger; hash-check on `accepted`; command-fill `Follow-ups raised`; separate owner observations from acceptance without `[to: ...]` annotations. |
| Kit text templates & cards | `records/change.md`, `records/plan.md` (removed), `records/governance-ledger.md`, `records/plan-ledger.md`, `records/items.md`, `cards/planning.md`, `cards/completion.md` | Progressive template; remove 5 governance essays and `Follow-ups read`; add optional item `Priority:`; replace prose completion-ask instructions with command-composed ask. |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/records/governance-ledger.md` | remove | ## How it was worked out … what the owner ruled out. | removed | Hand-written approval essay dropped under `owner-approvals` R6; intent lives in `# Intent`. |
| `govkit/records/governance-ledger.md` | remove | ## Research relied on … this intent rests on | removed | Hand-written approval essay dropped under `owner-approvals` R6; research citations stay below the line in `change.md`. |
| `govkit/records/governance-ledger.md` | remove | ## Capabilities and overlaps … or "none found". | removed | Hand-written approval essay dropped under `owner-approvals` R6. |
| `govkit/records/governance-ledger.md` | remove | ## Why these items … owner would accept alone). | removed | Hand-written approval essay dropped under `owner-approvals` R6. |
| `govkit/records/governance-ledger.md` | remove | ## What comes next … owner said matters most. | removed | Hand-written ordering essay replaced by mechanical dependency/priority composition under `planning` R3. |
| `govkit/records/plan-ledger.md` | remove | ## Follow-ups read … (written by the command) | removed | Dropped from approval record; taken follow-ups live in `# Intent` and unrelated follow-ups stay below the line. |
| `govkit/records/plan-ledger.md` | remove | Follow-ups this change raised, with target and status (replace "none" if any). | removed | Replaced by command-filled `Follow-ups raised` (`completion-s-record-can-say-follow-ups-r-20261207`). |
| `govkit/records/plan-ledger.md` | add | checked: (written by the command) | record template (`plan-ledger.md` completion) | Command-written check timestamp for hash-verified acceptance under `owner-approvals` R6. |
| `govkit/records/plan-ledger.md` | add | recorded: (written by the command) | record template (`plan-ledger.md` completion) | Command-written record timestamp matching intent and plan approvals. |
| `govkit/records/plan-ledger.md` | add | ## Approved and ## Shown to the owner (written by the command) | record template (`plan-ledger.md` completion) | Records exact section hashes and command-composed acceptance ask (`the-ask-to-accept-a-change-is-written-by-20261209`, `a-one-word-yes-is-recorded-with-a-long-a-20261207`). |
| `govkit/records/plan-ledger.md` | add | > (written by the command) under ## Follow-ups raised | record template (`plan-ledger.md` completion) | Marks `Follow-ups raised` as command-filled from filed follow-ups. |
| `govkit/records/items.md` | add | ## Priority (> Optional. Owner priority or ordering note for Phase 1 recommendation.) | record template (`items.md`) | Captures optional owner priority on lightweight queued items so `planning` R3 can compose ordering mechanically without inventing preference. |
| `govkit/records/plan.md` | remove | # Plan … Profile: | removed | Replaced by the progressive `govkit/records/change.md` template (`planning` R8). |
| `govkit/records/change.md` | add | Progressive # Intent, # Plan (above-the-line summary/decisions/exceptions and below-the-line parts/tasks preserving Verify: and Where:), and # Delivery template sections. | record template (`change.md`) | Single active-change record schema required by `planning` R8 and `owner-approvals` R6; exact prose kept shorter than the removed `plan.md` template. |
| `govkit/cards/completion.md` | remove | Ask: write the message in plain words, in three parts. … Then every offered follow-up the check listed, and the ask. | removed | Command now composes the acceptance ask directly (`planning` R8 / `owner-approvals` R6 / `kit-text` R1). |
| `govkit/cards/completion.md` | add | Ask: check first: govkit route completion NAME "accepted" --check. Show the text it printed under "Put this to the owner", unchanged, and ask; show the full text only when the owner asks. | card step (`completion.md` `accept`) | Single-action instruction for the owner acceptance stop; matches `planning.md`. |
| `govkit/cards/planning.md` | remove | answer the approval draft the start printed. | removed | Governance approval no longer has hand-written essay sections to answer. |
| `govkit/cards/planning.md` | add | write # Intent in change.md (or lightweight queued items for later work). | card step (`planning.md` `write-intent`) | Tells Phase 1 which artifact to write for active vs. queued work. |

## Simpler alternatives considered
- **Keep separate `item.<id>.md` and `plan.md` files and hash each file independently:** Rejected because it preserves duplicate authoring across files, leaves `# Delivery` outside the active artifact, and does not deliver the single progressive `change.md` with `# Intent`/`# Plan`/`# Delivery` section hashes required by `planning` R8 and downstream `mechanical-gates-and-advance`.
- **Split `change.md` with a plain `^# ` line regex and SHA-1:** Rejected because `# ` lines inside fenced code blocks (such as markdown examples or shell comments) would corrupt section boundaries, and SHA-1 without domain-separated framing is weaker than versioned `v1` SHA-256.
- **Migrate all historical `plans/*/plan.md` files to `change.md`:** Rejected because `completion` R4 forbids reopening completed plans and rewriting historical commits is unnecessary when a single ref-aware reader supports both formats cleanly.

## Decisions

### Keep command-written `Shown to the owner` in stripped approval records
- **Ask:** Should `governance-ledger.approval.md` and `plan-ledger.md` keep the command-written `Shown to the owner` block alongside metadata, owner words, and section hashes (removing all hand-written essay sections), or store only a hash of the shown ask?
- **Choice:** Keep the command-written `Shown to the owner` block in `governance-ledger.approval.md`, `plan-ledger.md` approval, and `plan-ledger.md` completion, while dropping all hand-written essay sections (`How it was worked out`, `Research relied on`, `Capabilities and overlaps`, `Why these items`, `What comes next`, and `Follow-ups read`).
- **Why:** Zero agent authoring burden, keeps every approval record self-contained and auditable offline, and directly resolves `owner-approvals` R1/R6 plus `the-ask-to-accept-a-change-is-written-by-20261209` and `a-one-word-yes-is-recorded-with-a-long-a-20261207` (a one-word `Yes` is recorded verbatim with the exact command-composed ask it answered, never agent-written `[to: ...]`).
- **Rejected:** Storing only a hash of the shown ask, because reading what a one-word `Yes` actually approved would then require reconstructing the ask from historical code and commits.

### Preserve mandatory cross-capability lines above the line
- **Ask:** When composing above-the-line owner asks from `change.md`, should mandatory cross-capability lines (`kit-text` R3 growth summary when kit text is touched, `owner-approvals` R3 `Not included` in `# Plan`, `completion` R2 how-to-look + proof summary, and `owner-approvals` R7 follow-ups raised by this change) stay above the line?
- **Choice:** Yes — keep those four conditional/mandatory lines above the line while keeping `Parts affected`, `Tasks`, `### Tests`/`### Documentation` tables, `Kit text proof` sentence rows, `Research relied on`, and unrelated open follow-ups strictly below the line (committed and hash-tracked, shown only on request).
- **Why:** Prevents `single-change-artifact` from silently breaking `kit-text` R3, `owner-approvals` R3/R7, or `completion` R2 while still cutting all implementation/inventory clutter from owner asks.
- **Rejected:** Hiding those four lines below the line, which would violate existing requirements that only the owner may change.

### Replace `govkit/records/plan.md` template with `govkit/records/change.md`
- **Ask:** Should we replace `govkit/records/plan.md` with `govkit/records/change.md` in `govkit/text-limits.txt` (adding `file records/change.md` and removing `file records/plan.md` for an expected net reduction in kit text, exact bytes confirmed at acceptance) while keeping `govkit/records/items.md` for lightweight queued ideas?
- **Choice:** Replace `govkit/records/plan.md` with `govkit/records/change.md`, keep `govkit/records/items.md` (with optional `## Priority`) for queued ideas, and support legacy `plans/*/plan.md` in code via the ref-aware reader.
- **Why:** Avoids maintaining two overlapping active-plan templates and keeps total kit text smaller than today; legacy plans only need read compatibility in code.
- **Rejected:** Keeping both `govkit/records/plan.md` and `govkit/records/change.md`, which would add ~5 KB of duplicate template text.

### Independent versioned section hashing and structured execution-exception binding
- **Choice:** Use a fence-aware CommonMark ATX heading splitter (`# Intent`, `# Plan`, `# Delivery`) with `v1` length-prefixed, domain-separated SHA-256 digests per section plus a separate `plan.exceptions` sub-hash for `## Execution exceptions`. In `hand.mjs`, replace substring/regex matching with structured validation of `{task, taskHash, provider, model, effort, ownerWords, approvalCommit}` requiring build-authorizing plan approval (never planning-only approval or a finding).
- **Why:** Prevents code fences from breaking section boundaries, guarantees editing `# Plan` or `# Delivery` never invalidates `# Intent`, isolates execution-exception edits from `# Intent`, and closes the loose substring match gap (`keep-execution-exceptions-and-approval-s-20261217`).
- **Rejected:** Whole-file hashing or keeping `hand.mjs`'s substring match on serialized ledger text.

### Ref-aware dual-format accessor (`change-artifact.mjs`)
- **Choice:** Route all active-plan reads through one module (`change-artifact.mjs`) that resolves `plans/<name>/change.md` first and falls back to `plans/<name>/plan.md` at each git ref independently, failing closed if both exist at the same ref.
- **Why:** Keeps all historical completed `plans/*/plan.md` commits and `completion-item-blob` semantics intact without migrating closed plans, while giving new changes one clean progressive artifact.
- **Rejected:** Changing `planFile()` in place to `change.md`, which would break every historical `readAt(ref, planFile(...))` call.

## Risks and assumptions
- Assumes: Research Reports 1 and 3 (`outcome: stopped at the budget`) mapped all primary lifecycle, approval, execution-exception, and literal `planFile`/`plan.md` caller seams (`rg` across `govkit/bin/`), and any remaining indirect callers or test-fixture details will be verified directly during task slicing (checked: owner notified that Report 1 stopped at budget and approved the focused follow-up; Report 3 closed both targeted gaps before stopping at budget on indirect/semantic extras).
- Assumes: `change/completion-item-blob` and `change/research-completeness` have no uncommitted branch deltas beyond `main` (checked: Report 3 verified empty `git diff main...<branch>` and clean worktrees; `completion-item-blob` semantics already in `main` will be preserved).
- Risk: A caller bypassing `change-artifact.mjs` reads `plans/<name>/plan.md` directly and misses a `change.md` plan → mitigated by routing `paths.mjs` / `inputs.mjs` through `change-artifact.mjs` and adding a structural test ensuring no production caller outside the accessor hardcodes `plan.md`.
- Risk: Editing `# Delivery` triggers false plan-freshness or review-base failures in `deliver.mjs` / `plan-state.mjs` → mitigated by replacing whole-file plan blob equality with `# Intent` + `# Plan` section-hash equality for `change.md` plans and covering it with unit tests.
- Risk: Rendered card or `start-limits.txt` byte counts shift indirectly when templates change → mitigated by measuring with `node govkit/bin/text-limits.mjs` before delivery and surfacing any non-lowered limit line to the owner at acceptance.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| single-change-artifact | The owner is told what can be done next | The recommendation | Phase 1 check prints a mechanically composed ordering and next-item recommendation derived from item dependencies and optional priority, with no hand-written `What comes next` essay. | proof |
| single-change-artifact | A plan is only a draft until the owner approves it | A plan is being drafted | Pulling an active change creates one progressive `change.md` draft (`# Intent`, then `# Plan` preserving task `Verify:` and `Where:`) with nothing built or merged before approval. | proof |
| single-change-artifact | A plan is only a draft until the owner approves it | Queued ideas stay lightweight | Queued items on `records` remain lightweight without pre-generated `# Plan` or `# Delivery` sections. | proof |
| single-change-artifact | A plan is only a draft until the owner approves it | The owner says no | Withdrawing a draft deletes `change.md` and removes the change branch where one was created. | proof |
| single-change-artifact | What is recorded as approved is what was shown | The check passes | Running `--check` prints the above-the-line owner ask and records independent SHA-256 hashes for the checked `change.md` sections. | proof |
| single-change-artifact | What is recorded as approved is what was shown | A draft or approval changed after the check | Editing a checked `change.md` section after `--check` causes the owner route to refuse, name the changed section (e.g., `# Intent`), and instruct a re-check. | proof |
| single-change-artifact | What is recorded as approved is what was shown | Editing another section does not invalidate an approved section | Editing `# Plan` or `# Delivery` leaves the recorded `# Intent` hash valid and triggers no intent re-approval. | proof |
| single-change-artifact | What is recorded as approved is what was shown | Nothing changed since the check | Taking an owner route with unchanged section hashes records the owner's verbatim words, section hashes, check timestamp, and command-composed ask with no essay sections or `[to: ...]` annotations. | proof |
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
- `#375` (draft report for Q2 `#373`, answered): mapped exact record template layouts/byte counts, kit-text references, `text-limits.txt` + `start-limits.txt` rules, cross-capability requirement tensions, and fast/slow test pins.
- `#376` (draft report for Q1 `#372`, stopped at budget): mapped active-change lifecycle, approval fingerprinting across all owner routes (including `plan approved`), owner-ask composition, Phase 1 ordering, legacy `plan.md` compatibility, and CommonMark 0.31.2 fenced-block hashing rules.
- `#377` (draft report for Q3 `#374`, stopped at budget): traced worker ceiling and execution-exception predicates (`models-core.mjs`, `hand.mjs`, `loop.mjs`), inventoried all `govkit/bin/` callers of `planFile`/`plan.md`, and verified both open branch tips.


## Tasks

### Tests

- Fence-aware section splitting, `v1` SHA-256 canonical hashing, and fail-closed grammar checks (`section-hash.mjs`) · A `# ` line inside a code fence, CRLF drift, or duplicate heading could corrupt section boundaries or silently invalidate `# Intent` · Pure in-memory unit test with no git/filesystem I/O (`tests/govkit/section-hash.test.mjs`) · Task 1
- Ref-aware dual-format resolution (`change.md` vs. legacy `plan.md`), ambiguous dual-file rejection, progressive assembly, and above-the-line vs. below-the-line projection (`change-artifact.mjs`) · Direct legacy-path reads or leaked below-the-line sections would break historical plans or owner asks · Pure/in-memory unit test (`tests/govkit/change-artifact.test.mjs`) · Task 2
- Kit-text template rendering and exact UTF-8 byte limits (`text-limits.txt` and `start-limits.txt`) · Unapproved kit-text growth, missing limit lines, or broken card rendering · Existing fast checks (`tests/govkit/render.test.mjs`, `tests/govkit/text-limits.test.mjs`) · Task 4
- Progressive `change.md` parsing, mechanical Phase 1 ordering from `Depends on` + optional `Priority:`, execution-exception parsing, and above-the-line ask composition · Broken parser or leaked implementation detail in owner asks · Existing fast unit suites (`tests/govkit/plan.test.mjs`, `tests/govkit/reviewed-approval-form.test.mjs`) · Task 5
- Progressive draft creation (`change.md` vs. lightweight queued items) and ref-aware input loading · Broken draft submission or missing legacy `plan.md` reads in `start` · Existing fast unit suites (`tests/govkit/record.test.mjs`, `tests/govkit/start-inputs.test.mjs`) · Task 6
- Section-hash approval checks across `intent approved`, `plan written`, `plan approved`, `open`, and withdrawal, plus essay-free governance/plan approvals · Cross-section false invalidation or bypassed check gates · Fast unit suite (`tests/govkit/check-route.test.mjs`) plus slow end-to-end git-repo lifecycle suites (`tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/open.test.mjs`) because branch/worktree/records-commit lifecycle requires real git repositories; runs in Task 7 Proof and `deliver-check`, narrows when `split-oversized-test-files` splits slow suites · Task 7
- Structured execution-exception handoff predicate and ref-aware worker/loop reads · Loose substring model bypass or planning-only/finding authority leak · New fast unit test (`tests/govkit/execution-exceptions.test.mjs`) plus `tests/govkit/loop.test.mjs` and slow hand/loop suites (`tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`) because hand packets and retry boundaries require real git worktrees; runs in Task 8 Proof and `deliver-check`, narrows when `split-oversized-test-files` reorganizes slow suites · Task 8
- `# Delivery`-safe delivery freshness and hash-checked command-composed completion asks with command-filled `Follow-ups raised` · False `plan-moved` on `# Delivery` edits, or dropped follow-ups/annotations at completion · Slow integration suites (`tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`) because merge/requirement-apply/delivery-check gates require real git repositories; runs in Task 9 Proof and `deliver-check`, narrows when `split-oversized-test-files` reorganizes slow suites · Task 9
- Structural boundary check ensuring no production caller outside `change-artifact.mjs`, `paths.mjs`, `record-core.mjs`, and `text-size.mjs` hardcodes `plan.md` · Future caller bypassing the ref-aware accessor and breaking `change.md` plans · Fast in-process structural scan (`tests/govkit/change-artifact-boundary.test.mjs`) · Task 10

### Documentation

- `govkit/records/change.md` · planning, review, execution, and completion agents · policy and schema template · defines the progressive `# Intent`, `# Plan` (above-the-line/below-the-line and `## Execution exceptions`), and `# Delivery` record contract replacing `govkit/records/plan.md` · Task 3
- `govkit/records/governance-ledger.md` · planning agents and auditors · policy and schema template · removes the five hand-written approval essays while keeping metadata, owner words, section hashes, and command-written `Shown to the owner` · Task 3
- `govkit/records/plan-ledger.md` · planning and completion agents · policy and schema template · removes `Follow-ups read` from plan approvals and adds command-written `checked:`, `recorded:`, `## Approved`, `## Shown to the owner`, and `## Follow-ups raised` to completion entries · Task 3
- `govkit/records/items.md` · planning agents · policy and schema template · adds optional `## Priority` for mechanical Phase 1 ordering on lightweight queued items · Task 3
- `govkit/cards/planning.md` and `govkit/cards/completion.md` · planning and completion sessions · user/agent workflow cards · points Phase 1 to `# Intent` in `change.md` (no approval essays) and replaces prose completion-ask instructions with the command-composed ask check · Task 4

### 1. Build pure section-hashing core
Realizes: What is recorded as approved is what was shown; A plan is only a draft until the owner approves it
Write: `new: govkit/bin/lib/section-hash.mjs`, `new: tests/govkit/section-hash.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/target.mjs`
Verify: command
Actions: none
- 1.1 `new: govkit/bin/lib/section-hash.mjs`: implement a pure, I/O-free CommonMark 0.31.2 fence-aware top-level ATX heading splitter (`parseChangeSections`) recognizing `# Intent`, `# Plan`, and `# Delivery`, failing closed on unclosed backtick/tilde fences, duplicate section headings, missing `# Intent`, or unknown top-level `# ` headings.
- 1.2 `new: govkit/bin/lib/section-hash.mjs`: implement canonical `v1` SHA-256 hashing (`hashSections`, `hashExecutionExceptions`, `diffSectionHashes`) normalizing CRLF/CR to LF with a single trailing LF, domain-separated and length-prefixed (`v1\0<section>\0<bytes>\0<body\n>`), returning independent `intent`, `plan`, `plan.exceptions`, and `delivery` digests (`sha256:<64-hex>`).
- 1.3 `new: tests/govkit/section-hash.test.mjs`: add unit tests (verified red before implementation) covering fenced code blocks containing `# Plan`/`# Delivery`, CRLF/LF equivalence, editing `# Plan` or `# Delivery` without changing the `# Intent` hash, editing `## Execution exceptions` without changing `# Intent`, and fail-closed rejections on duplicate headings, unknown headings, or unclosed fences.
Proof: `node --test tests/govkit/section-hash.test.mjs` passes with all section-hashing and grammar-rejection tests green.
Where: a worker
Profile: executor: pure algorithmic module with deterministic unit-test proof

### 2. Build ref-aware change-artifact boundary owner
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown
Write: `new: govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/record-core.mjs`, `new: tests/govkit/change-artifact.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/plan.mjs`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/paths.mjs`: export `changeFile(plan)` (`plans/<name>/change.md`) alongside existing `planFile(plan)` (`plans/<name>/plan.md`) so legacy paths remain explicit.
- 2.2 `govkit/bin/lib/record-core.mjs`: accept `change.md` alongside `plan.md` in `fileOf`/`kindOfFile` and map active change drafts to `change.md`.
- 2.3 `new: govkit/bin/lib/change-artifact.mjs`: implement the single boundary owner for ref-aware dual-format artifact resolution (`resolveArtifactAt(readAtFn, ref, name)` checking `change.md` first, falling back to `plan.md`, and failing closed if both exist at the same ref), progressive section assembly (`# Intent`, `# Plan`, `# Delivery`), and pure above-the-line vs. below-the-line projection helpers (`aboveTheLineOf`, `isChangeFormat`).
- 2.4 `new: tests/govkit/change-artifact.test.mjs`: add unit tests (verified red first) proving ref-aware `change.md` vs. legacy `plan.md` resolution, fail-closed rejection when both files exist at one ref, progressive assembly, and above-the-line vs. below-the-line filtering (confirming `Parts affected`, `Tasks`, test/doc tables, `Kit text proof`, `Research relied on`, and unrelated follow-ups stay below the line).
Proof: `node --test tests/govkit/change-artifact.test.mjs tests/govkit/records.test.mjs` passes.
Where: a worker
Profile: executor: bounded boundary module with direct unit-test proof

### 3. Replace active plan template and strip approval essays
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown; The owner is told what can be done next
Write: `new: govkit/records/change.md`, `govkit/records/plan.md`, `govkit/records/governance-ledger.md`, `govkit/records/plan-ledger.md`, `govkit/records/items.md`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`
Verify: command
Actions: none
- 3.1 `new: govkit/records/change.md`: create the progressive active-change template with `# Intent`, `# Plan` (explicit above-the-line summary/decisions/exceptions/scenarios and below-the-line parts/tasks preserving `Realizes:`, `Write:`, `Read:`, `Verify:`, `Actions:`, `Proof:`, `Where:`, `Profile:`), and `# Delivery`, keeping total size strictly smaller than the removed `plan.md` template.
- 3.2 `govkit/records/plan.md`: remove the superseded active-plan template (legacy `plans/*/plan.md` remains supported in code via `change-artifact.mjs`).
- 3.3 `govkit/records/governance-ledger.md`: remove the five hand-written essay sections (`How it was worked out`, `Research relied on`, `Capabilities and overlaps`, `Why these items`, `What comes next`), keeping metadata, owner words, `## Approved`, `## Shown to the owner`, optional `## Actions that need a yes`, and `## What it serves` (simple).
- 3.4 `govkit/records/plan-ledger.md`: remove `## Follow-ups read` from `Entry kind: approval`; in `Entry kind: completion`, add command-written `checked:`, `recorded:`, `## Approved`, `## Shown to the owner`, and change `## Follow-ups raised` to `> (written by the command)`.
- 3.5 `govkit/records/items.md`: add optional `## Priority` section for lightweight queued items to support mechanical Phase 1 ordering.
Proof: `node --test tests/govkit/records.test.mjs` passes with all updated record templates parsing cleanly.
Where: a worker
Profile: strong-executor: careful record template wording under placement and byte-budget constraints

### 4. Update planning/completion cards and exact kit-text size limits
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown
Write: `govkit/cards/planning.md`, `govkit/cards/completion.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit/render.test.mjs`, `tests/govkit/text-limits.test.mjs`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/bin/text-limits.mjs`, `govkit/bin/lib/text-size.mjs`
Verify: command
Actions: none
- 4.1 `govkit/cards/planning.md`: update step `write-intent` to write `# Intent` in `change.md` (or lightweight queued items) without hand-written approval essays.
- 4.2 `govkit/cards/completion.md`: replace step `accept`'s prose ask instructions with `check first: govkit route completion <name> "accepted" --check. Show the text it printed under "Put this to the owner", unchanged, and ask; show the full text only when the owner asks.`
- 4.3 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` and add the exact measured `file records/change.md` byte line (removing `file records/plan.md`).
- 4.4 `govkit/start-limits.txt`: align any lowered start-output byte limits via `node govkit/bin/text-limits.mjs --lower`.
- 4.5 `tests/govkit/render.test.mjs`: update any template-name assertions pinned to `records/plan.md` and confirm `tests/govkit/text-limits.test.mjs` passes.
Proof: `node govkit/bin/text-limits.mjs && node --test tests/govkit/render.test.mjs tests/govkit/text-limits.test.mjs` exits 0 with all limits exact and tests passing.
Where: a worker
Profile: executor: exact card edits from Kit text proof and mechanical byte-limit lowering with command-run proof

### 5. Parse progressive `change.md`, mechanical Phase 1 ordering, and above-the-line asks
Realizes: The owner is told what can be done next; A plan is only a draft until the owner approves it; What is recorded as approved is what was shown
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/items.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/reviewed-approval-form.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/change-artifact.mjs`, `govkit/records/change.md`, `govkit/records/items.md`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/plan.mjs`: extend `parsePlan` and `parseItem` to parse progressive `change.md` (`# Intent`, `# Plan`, `# Delivery`, `## Execution exceptions`) alongside legacy `plan.md`, preserving task `Verify:`, `Where:`, and `Profile:` fields and parsing optional `## Priority` on queued items.
- 5.2 `govkit/bin/lib/items.mjs`: compose Phase 1 ordering and next-item recommendation mechanically from `Depends on`, project item states (ready/waiting/in-progress/delivered), and optional `Priority:` (deterministic ID tie-break when unset), without reading a hand-written `What comes next` essay.
- 5.3 `govkit/bin/lib/plan.mjs`: update `intentShown`, `planShown`, `reviewedShown`, `revisedShown`, and add `completionShown` to enforce the approved above-the-line vs. below-the-line boundary — showing compact expected worker mix and execution exceptions when present, keeping mandatory cross-capability lines (`kit-text` R3 growth summary, `owner-approvals` R3 `Not included`, `completion` R2 how-to-look + proof summary, and `owner-approvals` R7 follow-ups raised by this change) above the line, and keeping `Parts affected`, `Tasks`, test/doc tables, `Kit text proof` sentence rows, `Research relied on`, and unrelated follow-ups below the line.
- 5.4 `tests/govkit/plan.test.mjs`: add red-first tests for `change.md` parsing, priority+dependency mechanical ordering, and `## Execution exceptions` parsing.
- 5.5 `tests/govkit/reviewed-approval-form.test.mjs`: add/update tests verifying above-the-line vs. below-the-line ask output for intent, plan, and completion stops.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/reviewed-approval-form.test.mjs` passes.
Where: a worker
Profile: strong-executor: multi-format parser and owner-ask composer across legacy and progressive schemas

### 6. Wire progressive draft creation and ref-aware inputs
Realizes: A plan is only a draft until the owner approves it; The owner is told what can be done next
Write: `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/inputs.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/start-inputs.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/records/change.md`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/place-state.mjs`: draft active changes into `.govkit/drafts/plan-<name>/change.md` (with `# Intent` populated from starting item(s) and `# Plan` unlocked in Phase 2) while keeping queued items lightweight on `records`.
- 6.2 `govkit/bin/lib/record-cmd.mjs`: submit and validate progressive `change.md` drafts, drop governance essay section checks and `Follow-ups read`, and stop defaulting non-simple `Follow-ups raised` to `none`.
- 6.3 `govkit/bin/lib/inputs.mjs`: route active, open, and completed plan reads through ref-aware `change-artifact.mjs` so both legacy `plan.md` and new `change.md` resolve cleanly.
- 6.4 `tests/govkit/record.test.mjs`: update and add tests for progressive `change.md` drafting/submission and essay-free approval records.
- 6.5 `tests/govkit/start-inputs.test.mjs`: verify start inputs load `change.md` and legacy `plan.md` identically without leaking below-the-line clutter.
Proof: `node --test tests/govkit/record.test.mjs tests/govkit/start-inputs.test.mjs` passes.
Where: a worker
Profile: strong-executor: draft/submission lifecycle and ref-aware input loading across legacy and progressive formats

### 7. Wire independent section-hash approval checks and essay-free routing
Realizes: What is recorded as approved is what was shown; A plan is only a draft until the owner approves it; The owner is told what can be done next
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/open.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/records/governance-ledger.md`
Verify: command
Actions: none
- 7.1 `govkit/bin/lib/action-core.mjs`: replace single-key draft fingerprint checks with section-aware hash comparison (`intent`, `plan`, `plan.exceptions`, `delivery`) that names the exact changed section on drift (e.g., `# Intent`) and treats edits to unapproved/other sections as non-invalidating.
- 7.2 `govkit/bin/lib/plan-state.mjs`: record per-section SHA-256 hashes and command-written `Shown to the owner` in approval entries without essays or `[to: ...]` annotations, and switch standing-plan freshness checks from whole-file blob equality to `# Intent` + `# Plan` section-hash equality for `change.md`.
- 7.3 `govkit/bin/lib/action.mjs`: store and verify independent section hashes across `intent approved`, `plan written`, `plan approved`, and `open`; ensure editing `# Intent` invalidates dependent `# Plan` approval; move `change.md` to `plans/<name>/change.md` on `open`; delete `change.md` and branch on withdrawal.
- 7.4 `tests/govkit/check-route.test.mjs`: add red-first tests proving targeted `# Intent` invalidation, non-invalidation on `# Plan`/`# Delivery` edits, and refusal with no prior check.
- 7.5 `tests/govkit-slow/action-intent.test.mjs`: update end-to-end intent/correction/open tests (alongside `tests/govkit-slow/action-corrections.test.mjs` and `tests/govkit-slow/open.test.mjs`) for essay-free approvals, mechanical ordering, and `change.md` open/withdraw.
Proof: `node --test tests/govkit/check-route.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/open.test.mjs` passes.
Where: a worker
Profile: strong-executor: core approval fingerprinting, section invalidation, and route state machine

### 8. Wire structured execution-exception binding and ref-aware hand/loop reads
Realizes: What is recorded as approved is what was shown; A plan is only a draft until the owner approves it
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/loop.mjs`, `new: tests/govkit/execution-exceptions.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/models-core.mjs`
Verify: command
Actions: none
- 8.1 `govkit/bin/lib/hand-core.mjs`: route plan and task-pin parsing through `change-artifact.mjs` for both `change.md` and legacy `plan.md`.
- 8.2 `govkit/bin/lib/hand.mjs`: replace loose substring/regex matching in `approvalCoversLaunch` with structured validation of `{task, taskHash, provider, model, effort, ownerWords, approvalCommit}` against the committed build-authorizing plan approval and `plan.exceptions` hash (rejecting planning-only approvals or findings as build authority), record single-hand `--owner` words and resolved tuple durably in `hand.json`, and switch plan reads to `change-artifact.mjs`.
- 8.3 `govkit/bin/lib/loop.mjs`: switch committed plan reads to `change-artifact.mjs` while preserving retry bounds and hand ceiling checks.
- 8.4 `new: tests/govkit/execution-exceptions.test.mjs`: add red-first unit tests proving structured exception enforcement, rejection of planning-only/finding authority, invalidation when task or exception terms change, and non-invalidation of `# Intent`.
- 8.5 `tests/govkit/loop.test.mjs`: update loop and hand slow tests (`hand-packets.test.mjs`, `hand-return.test.mjs`, `loop-hand.test.mjs`) for `change.md` packets and structured exception checks.
Proof: `node --test tests/govkit/execution-exceptions.test.mjs tests/govkit/loop.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/loop-hand.test.mjs` passes.
Where: a worker
Profile: strong-executor: security-sensitive worker authority and execution-exception binding

### 9. Wire `# Delivery`-safe freshness and hash-checked command-composed completion
Realizes: What is recorded as approved is what was shown; A plan is only a draft until the owner approves it
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/complete-core.mjs`, `tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`
Verify: command
Actions: none
- 9.1 `govkit/bin/lib/deliver.mjs`: switch plan reads to `change-artifact.mjs` and replace whole-file plan blob equality in simple review-base detection with `# Intent` + `# Plan` section-hash equality for `change.md` plans so `# Delivery` edits never falsely invalidate the review base.
- 9.2 `govkit/bin/lib/deliver-core.mjs`: accept `change.md` alongside legacy `plan.md` when parsing repair tasks.
- 9.3 `govkit/bin/lib/complete-core.mjs`: preserve separation of `owner`-confirmed observations vs. acceptance without `[to: ...]` annotations and build structured completion ask inputs.
- 9.4 `govkit/bin/lib/complete.mjs`: switch plan reads to `change-artifact.mjs` (preserving `completion-item-blob` item-blob trailers), wire `accepted --check` to compose the acceptance ask via `completionShown` and store section + ask hashes in `.start.json`, verify hashes on `accepted`, record `checked:`, `recorded:`, `## Approved`, `## Shown to the owner`, verbatim owner words, and command-fill `## Follow-ups raised` from actual filed follow-ups.
- 9.5 `tests/govkit-slow/complete-merge.test.mjs`: add/update tests (alongside `deliver.test.mjs` and `delivery-gates.test.mjs`) verifying `# Delivery`-safe freshness, hash-checked completion asks, command-filled `Follow-ups raised`, and legacy `plan.md` completion compatibility.
Proof: `node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` passes.
Where: a worker
Profile: strong-executor: delivery freshness and completion merge/acceptance verification

### 10. Migrate remaining readers, update shared fixtures, and enforce structural boundary
Realizes: A plan is only a draft until the owner approves it; What is recorded as approved is what was shown
Write: `govkit/bin/lib/level.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/install.mjs`, `new: tests/govkit/change-artifact-boundary.test.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/hand-shared.mjs`
Read: `govkit/bin/lib/change-artifact.mjs`, `govkit/bin/lib/paths.mjs`
Verify: structural
Actions: none
- 10.1 `govkit/bin/lib/level.mjs`: switch draft/open plan reads to ref-aware `change-artifact.mjs`.
- 10.2 `govkit/bin/lib/models.mjs`: switch committed/draft plan rating reads to ref-aware `change-artifact.mjs`.
- 10.3 `govkit/bin/lib/install.mjs`: switch plan presence checks to `change-artifact.mjs`.
- 10.4 `new: tests/govkit/change-artifact-boundary.test.mjs`: add a fast structural contract test scanning `govkit/bin/` to fail if any production module outside `change-artifact.mjs`, `paths.mjs`, `record-core.mjs`, and `text-size.mjs` hardcodes `plan.md` or calls `planFile(` directly for active reads.
- 10.5 `tests/govkit/fixtures.mjs`: update shared test helpers (alongside `flow.mjs` and `hand-shared.mjs`) to support `change.md` fixtures cleanly while retaining an explicit legacy `plan.md` helper for backward-compatibility tests.
Proof: `node --test tests/govkit/change-artifact-boundary.test.mjs tests/govkit/framework.test.mjs tests/govkit/text-limits.test.mjs` passes with 0 boundary violations and exact limits.
Where: a worker
Profile: executor: small remaining reader migrations, structural guard, and fixture cleanup with command-run proof
