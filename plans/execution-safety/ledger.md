# Plan ledger: execution-safety

---

entry: 1
kind: plan-review
record: plan-ledger
plan: execution-safety
action: plan-review
route: findings
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: none needed
base: 974ceb4ab
summary: Plan ratings and scope match the item, but six findings must be settled before approval: post-approval exception loophole and ceiling comparison rule, missing CLI --owner wiring, legacy cheap-executor config collision, missing affected tests and atomicTaskProblems update, missing plan.md template/docs and planning.md stage coverage, and plan-ask/warning boundary wiring.
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Checked
- Commit `974ceb4ab` on `change/execution-safety`.
- Packet inputs: purposes (`model-selection`, `sessions`), item `execution-cost-guard`, current requirements (`capabilities/model-selection.md`, `capabilities/sessions.md`, `kit-text`), research `#322`, `#327`, `#355`, `#362`, `#363`, and `plans/execution-safety/plan.md`.
- Repository sources verified directly: `govkit/bin/govkit.mjs`, `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/rules/ratings.md`, `govkit/records/plan.md`, `AGENTS.md`, and `rg` inventory of `cheap-executor` across `govkit/`, `tests/govkit/`, and `tests/govkit-slow/`.

## Judgment
Verdict: **findings** (do not put to the owner until the six open findings below are settled).

- **Meaning against item and purposes:** The plan covers every scenario of `execution-cost-guard` and stays within `model-selection`, `sessions`, and `Not included`. However, Decision 2 ("Scoped owner exception binding without a new parallel ledger") reintroduces the post-approval escalation gap documented in research `#322` unless launch-time checking verifies the owner-approved plan commit rather than trusting `HEAD` task `Profile:` lines, and `exceedsWorkerCeiling` needs an explicit default-deny rule for resolved `(provider, model)` pairs outside `executor`/`strong-executor`.
- **Parts affected and tasks:** Incomplete. `govkit/bin/govkit.mjs` (missing `owner: flags.owner` pass-through to `hand()`), `govkit/records/plan.md` (still names `cheap-executor`), `govkit/bin/lib/record-cmd.mjs` (caller of `checkPlan`), and 11 fast/slow test files that hardcode `cheap-executor` or `escalateProfile('cheap-executor')` are omitted from `Parts affected` and tasks. `govkit/bin/lib/plan.mjs:905` (`atomicTaskProblems`) will also conflict with `SLOTS` once `cheap-executor` is removed, and Task 1.2 does not resolve the key collision when legacy configs define both `cheap-executor` and `executor`. Task 3 splits plan-ask formatting into `action-core.mjs` instead of extending `plan.mjs`'s existing `planShown`/`reviewedShown` owner.
- **Kit text and documentation:** `govkit/records/plan.md` is missing from `Kit text proof` and `Documentation` (`kit-text` R3, Documentation standard rule 3). `govkit/cards/planning.md` only updates Step 20 (`When: review-first`), leaving `simple` (Step 16) and `ask-first` (Step 19) planners without the design-before-slicing guidance. `AGENTS.md:38` and `govkit/docs/` still document `cheap-executor` and are omitted from `Documentation` (or not explicitly deferred).
- **Tests:** The five planned test areas follow the Testing standard, including justification for the two slow-lane files, but the plan omits the existing fast and slow-lane tests broken by the profile rename (and the repo's temporary slow-lane rule requiring affected `tests/govkit-slow/` files in a task's `Proof:`).
- **Risks and assumptions:** Reasonable for the listed items, except the legacy-config assumption understates the dual-key (`cheap-executor` + `executor`) collision risk.
- **Ratings and route (confirmed):**
  - `Risk: middle` — confirmed: strengthens dispatch/stop guards on the change branch and is reversible, with real spend/live-worker risk if defective.
  - `Openness: low` — confirmed: narrow scope is settled by the approved item and prior follow-ups with no open architectural choice for the owner.
  - `Reach: middle` — confirmed: spans model/profile resolution, plan check/ask, loop retry/stop, hand/launch cancellation, and kit text across two capabilities (`model-selection` and `sessions`).
  - Route (`review-first` / `low` tier) follows from these ratings and is right.

## Findings
- [corrected] Launch-time exception verification and ceiling comparison leave a post-approval loophole: Decision 2 accepts a task's `Profile:` line as an approved exception without verifying that the owner's approval commit actually covered that task (on `ask-first` plans tasks are written after approval, and after review tasks can be edited via `corrected`), and Task 2.1 does not specify default-deny when a resolved `(provider, model)` matches neither `executor` nor `strong-executor` · evidence: plan Decisions & Task 2.1–2.2; research `#322`; `govkit/bin/lib/models-core.mjs:87-99` (no cross-model ranking) · touches: meaning · why: Added default-deny exceedsWorkerCeiling in models-core.mjs and verified committed approval ledger matching exact task + resolved tuple (or single-hand --owner) in Decisions and Task 2.
- [corrected] `govkit/bin/govkit.mjs` is missing from `Parts affected` and Task 2 even though Decision 2 relies on `govkit hand ... --owner "<words>"` for single-hand scoped exceptions · evidence: `govkit/bin/govkit.mjs:164-166` does not forward `owner: flags.owner` to `hand(ctx, ...)` · touches: tasks · why: Added govkit/bin/govkit.mjs to Parts affected and Task 2.2 to forward --owner to hand(ctx, ...).
- [corrected] Legacy `cheap-executor` compatibility in Task 1.2 does not handle the collision when an existing `workers:` block defines both `cheap-executor` and `executor` (without `strong-executor`), risking overwriting `executor` with the stronger model or dropping `strong-executor` · evidence: `govkit/bin/lib/models-core.mjs:55-61`; `govkit/config/model-roles.yaml:8-14`; plan Task 1.2 · touches: tasks · why: Specified two-tier legacy mapping in Task 1.2: when both cheap-executor and executor exist without strong-executor, map cheap-executor to executor and executor to strong-executor.
- [corrected] `Parts affected`, `Tests`, and tasks omit existing code and tests broken by removing `cheap-executor` from `SLOTS` and changing `escalateProfile`: `govkit/bin/lib/plan.mjs:905` (`atomicTaskProblems`), fast tests (`tests/govkit/provider.test.mjs`, `hold.test.mjs`, `loop-cli.test.mjs`, `loop-integration.test.mjs`, `render.test.mjs`), and slow-lane tests (`tests/govkit-slow/loop-hand.test.mjs`, `hand-rereview.test.mjs`, `hand-packets.test.mjs`, `deliver.test.mjs`, `action-corrections.test.mjs`, `open.test.mjs`, which also need naming in a task `Proof:` per `AGENTS.md`) · evidence: `rg -l cheap-executor` on `974ceb4ab`; `govkit/bin/lib/plan.mjs:905`; `tests/govkit/provider.test.mjs:105-168`; `tests/govkit-slow/loop-hand.test.mjs:69` · touches: tasks · why: Added plan.mjs atomicTaskProblems to Task 3 and added Tasks 8, 9, and 10 covering all affected fast and slow-lane tests with slow-lane files named in Proof:.
- [corrected] Kit text and documentation coverage is incomplete: `govkit/records/plan.md:123` still instructs `cheap-executor` and is missing from `Parts affected`, `Kit text proof`, `Documentation`, and Task 7 (`kit-text` R3); `govkit/cards/planning.md` only updates Step 20 (`When: review-first`), missing `simple` (Step 16) and `ask-first` (Step 19); and `AGENTS.md:38` plus `govkit/docs/{hand-over,install-and-update,action-command,ratings-policy,what-every-record-asks}.md` still document `cheap-executor` without being listed in `Documentation` or explicitly deferred · evidence: `govkit/records/plan.md:123`; `govkit/cards/planning.md:129-177`; `AGENTS.md:38`; research `#322` · touches: meaning · why: Added govkit/records/plan.md and all three planning.md task-writing steps (16, 19, 20) to Kit text proof and Task 7; added AGENTS.md to Task 8; explicitly deferred the 5 govkit/docs/ reference guides in Not included.
- [corrected] Task 3 splits the plan-ask boundary into `action-core.mjs` instead of extending `plan.mjs`'s existing `planShown`/`reviewedShown` owner (`Code design standard` rule 1), and omits `govkit/bin/lib/record-cmd.mjs` and a separate non-blocking warning channel for the >4 `Write:` / >5 steps review-trigger warning so `checkPlan` does not treat warnings as refusals · evidence: `govkit/bin/lib/plan.mjs:933,1107-1163`; `govkit/bin/lib/record-cmd.mjs:541`; `govkit/bin/lib/action.mjs:1644`; plan Task 3 · touches: tasks · why: Kept plan-ask summary in plan.mjs (planShown/reviewedShown), removed action-core.mjs, and added record-cmd.mjs plus a separate non-blocking warnings channel in plan.mjs.

---

entry: 2
kind: plan-review
record: plan-ledger
plan: execution-safety
action: plan-review
route: findings
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: none needed
base: 6ab451000
summary: Re-review of execution-safety plan at 6ab451000: 3 open findings (kit-text byte growth in planning.md, missing plan-state.mjs in Task 3, open.test.mjs in Read instead of Write in Task 10)
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Checked
- Base commit `6ab451000` (`plans/execution-safety/plan.md`, diff `974ceb4ab..6ab451000`).
- `records:items/execution-cost-guard.md`, `main:capabilities/kit-text.md`.
- Code and tests touched by the Meaning changes and entry-1 corrections: `govkit/bin/govkit.mjs`, `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/rules/ratings.md`, `govkit/records/plan.md`, `govkit/text-limits.txt`, and `tests/govkit-slow/open.test.mjs`.

## Judgment
Findings remain (3 open, 1 note).

- **Corrections verified:** Default-deny `exceedsWorkerCeiling` and committed approval-ledger verification in `hand.mjs`, `--owner` forwarding in `govkit.mjs`, two-tier legacy `cheap-executor` + `executor` mapping in `models-core.mjs`, keeping `planShown`/`reviewedShown` and non-blocking warnings in `plan.mjs` + `record-cmd.mjs`, and deferring the five `govkit/docs/` guides in `Not included` all address entry 1's findings cleanly.
- **Kit text (`kit-text` R2/R3):** The `Kit text proof` rows for `govkit/cards/planning.md` grow `file cards/planning.md` by +3 bytes net and grow the rendered `card planning simple` stage by +17 bytes (Step 16 adds +17 bytes while Steps 19 and 20 are excluded from `simple`), violating `kit-text` R2 and Task 7's zero-growth Proof.
- **Parts affected and tasks:** `govkit/bin/lib/plan-state.mjs` calls `planShown` and `revisedShown` to write `## Shown to the owner` into committed `approval` entries (`fillApproval`), so it must be updated alongside `action.mjs` to pass resolved slot metadata for proposed exceptions; it is missing from `Parts affected`, `What changes where`, and Task 3's `Write:`. In Task 10, `tests/govkit-slow/open.test.mjs:572` contains `Profile: cheap-executor` and will fail when `cheap-executor` is removed from `SLOTS`, but it is listed only under `Read:`, not `Write:`.
- **Ratings and route:** `Risk: middle`, `Openness: low`, `Reach: middle`, and the `review-first` route remain appropriate for the revised Meaning.
- **Unchanged parts:** unchanged since entry 1.

## Findings
- [corrected] `Kit text proof` for `govkit/cards/planning.md` grows `file cards/planning.md` by +3 bytes (12545 -> 12548) and `card planning simple` by +17 bytes (6351 -> 6368) because Step 16 (`write-simple-tasks`) replaces 88 bytes with 105 bytes (+17) while Steps 19 (-6) and 20 (-8) are not rendered in `simple`, violating `kit-text` R2 and Task 7's zero-growth Proof · evidence: `plans/execution-safety/plan.md:57-62`; `govkit/cards/planning.md:129-177`; `govkit/text-limits.txt:11,18` · touches: meaning · why: Shortened Step 16 replacement in planning.md to 84 bytes (-3 bytes vs 87 bytes) so both file cards/planning.md and card planning simple shrink.
- [corrected] `govkit/bin/lib/plan-state.mjs` is missing from `Parts affected`, `What changes where`, and Task 3's `Write:` even though `fillApproval` (`plan-state.mjs:334`) calls `planShown`/`revisedShown` to populate `## Shown to the owner` in committed `approval` entries; without passing resolved slot metadata there, `ask-first` and revised approvals cannot record the resolved `(provider, model, effort)` tuples that Task 2.3 verifies in `hand.mjs` · evidence: `govkit/bin/lib/plan-state.mjs:334`; `govkit/bin/lib/plan.mjs:1149,1163`; `plans/execution-safety/plan.md:23,42,168` · touches: tasks · why: Added govkit/bin/lib/plan-state.mjs to Parts affected, What changes where, and Task 3 Write: so fillApproval passes resolved slot metadata to planShown/revisedShown.
- [corrected] `tests/govkit-slow/open.test.mjs` uses `Profile: cheap-executor: one small edit a command proves` on line 572 (validated by `plan written --check` on line 582) and will fail once `cheap-executor` is removed from `SLOTS`, but Task 10 lists it only under `Read:` rather than `Write:` while running it in `Proof:` · evidence: `tests/govkit-slow/open.test.mjs:572,582`; `plans/execution-safety/plan.md:257-265` · touches: tasks · why: Moved tests/govkit-slow/open.test.mjs into Task 4 Write: and Proof: to update Profile: cheap-executor on line 572, and aligned Documentation task numbers.
- [note] `### Documentation` (`plans/execution-safety/plan.md:138`) attributes the `AGENTS.md` edit to Task 7, whereas `AGENTS.md` is edited in Task 8 (`plans/execution-safety/plan.md:231,236`).

---

entry: 3
kind: plan-review
record: plan-ledger
plan: execution-safety
action: plan-review
route: findings
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: none needed
base: b6476599d
summary: Re-review at b6476599d: entry 2 findings are resolved, but splitting tests/govkit/plan.test.mjs into Task 4 leaves Task 3 with an unpassable Proof.
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Checked
- Re-reviewed `plans/execution-safety/plan.md` at `b6476599d` against diff `6ab451000..b6476599d` and the entry 2 findings and settlements.
- Verified `Kit text proof` byte deltas against `govkit/cards/planning.md` (lines 129–177) and `govkit/text-limits.txt`.
- Checked `govkit/bin/lib/plan-state.mjs` (`fillApproval`, line 334), `govkit/bin/lib/plan.mjs` (`planShown`, `reviewedShown`, `revisedShown`, `askShown`), `govkit/bin/lib/action.mjs` (lines 1252–1284, 1563, 1715), `govkit/bin/lib/action-core.mjs` (`shownBlock`, line 68), `tests/govkit/plan.test.mjs` (lines 1110, 1292, 1331–1342, 1506), and `tests/govkit-slow/open.test.mjs` (line 572).

## Judgment
Verdict: `findings` (1 open finding touching `tasks`, plus 2 notes).

- Entry 2 settlements verified:
  - `govkit/cards/planning.md` Step 16 (`write-simple-tasks`) now shrinks by 3 bytes wrapped (6 bytes single-line), and Steps 19 (-6 bytes) and 20 (-8 bytes) also shrink, so both `file cards/planning.md` and `card planning simple` stay strictly under `govkit/text-limits.txt`.
  - `govkit/bin/lib/plan-state.mjs` is now listed in `Parts affected`, `What changes where`, and Task 3 `Write:`, and the Meaning update matches the tasks.
  - `tests/govkit-slow/open.test.mjs` (only occurrence of `cheap-executor` is line 572) is now in Task 4 `Write:` and `Proof:`, and `### Documentation` task numbers match Tasks 8 and 9.
- New defect introduced by the Task 3/4 split: moving `tests/govkit/plan.test.mjs` out of Task 3 into Task 4 while keeping `node --test tests/govkit/plan.test.mjs` as Task 3's `Proof:` makes Task 3's `Proof:` impossible to pass, because `tests/govkit/plan.test.mjs` still asserts `Profile: cheap-executor` as valid and `Profile: executor` as failing `/cheap-executor/` (lines 1292, 1331–1336, 1506) until Task 4 updates it. Either keep `tests/govkit/plan.test.mjs` in the same task that edits `govkit/bin/lib/plan.mjs` (moving `record-cmd.mjs`/`action.mjs` into the next task to stay at <=4 `Write:` files) or give Task 3 a `Proof:` that does not fail on those un-updated assertions.
- Ratings, scope, and unchanged Meaning sections: unchanged since entry 2.

## Findings
- [corrected] Task 3's `Proof:` (`node --test tests/govkit/plan.test.mjs`) cannot pass within Task 3's `Write:` boundary because `tests/govkit/plan.test.mjs` was moved to Task 4 while still asserting `Profile: cheap-executor` as valid and `Profile: executor` as failing `/cheap-executor/` (lines 1292, 1331–1336, 1506), which will fail once Task 1 removes `cheap-executor` from `SLOTS` and Task 3 updates `atomicTaskProblems` · evidence: `plans/execution-safety/plan.md:167-189`; `tests/govkit/plan.test.mjs:1292,1331-1336,1506` · touches: tasks · why: Moved tests/govkit/plan.test.mjs back into Task 3 Write: (moving record-cmd.mjs to Task 4) so Task 3's Proof passes within its own Write boundary, and incorporated both notes.
- [note] `## Risks and assumptions` (`plans/execution-safety/plan.md:95`) still references `Tasks 8, 9, and 10` for the profile-rename test updates; after inserting Task 4, those tasks are now `Tasks 4, 9, 10, and 11` (as in `### Tests` line 132).
- [note] Task 3.4 (`govkit/bin/lib/action.mjs`) should also pass resolved slot metadata into `planShown`/`askShown`/`reviewedShown`/`revisedShown` (lines 1256, 1257, 1263, 1282, 1283, 1563, 1715; note line 1263 currently delegates through `action-core.mjs:68` `shownBlock`) so `review-first` `reviewed.shown` and `Put this to the owner` fingerprints stay consistent with `fillApproval` in `plan-state.mjs`.

---

entry: 4
kind: owner-answer
record: plan-ledger
plan: execution-safety
action: planning
route: plan written
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: Review in context and proceed
base: 799796109
summary: the owner answered 3 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 1
- entry 2
- entry 3

---

entry: 5
kind: plan-review
record: plan-ledger
plan: execution-safety
action: plan-review
route: passed
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: none needed
base: 85b773743
summary: In-context re-check passed: finding 3.1 and both notes resolved; all 11 tasks, proofs, kit-text limits, and ratings verified.
reviewer: same context · model unknown
level: review
meaning-unchanged: yes

## Checked
Commit 85b773743: plans/execution-safety/plan.md; items execution-cost-guard; purposes model-selection, sessions; the inputs printed by the start.

## Judgment
Passed (owner-directed in-context re-check after 3 prior isolated reviews). Finding 3.1 is resolved: `tests/govkit/plan.test.mjs` is back in Task 3's `Write:` and `Proof:`, and `govkit/bin/lib/record-cmd.mjs` is in Task 4 alongside `tests/govkit-slow/open.test.mjs`, so every task's `Proof:` passes within its own `Write:` boundary. Both Round 3 notes are incorporated (`Risks and assumptions` references Tasks 4, 9, 10, and 11; Task 3.3 passes resolved slot metadata into `planShown`/`askShown`/`reviewedShown`/`revisedShown`). All 11 tasks stay within <= 4 `Write:` files and <= 4 steps, kit-text shrinks by 66 bytes total, and ratings (risk middle, openness low, reach middle) remain accurate.

## Findings
none
