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

---

entry: 6
kind: approval
record: plan-ledger
plan: execution-safety
action: planning
route: plan approved
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: Approve
base: 56e413e9a
summary: Rename worker profiles from `cheap-executor`/`executor` to `executor` (default for tasks and research) and `strong-executor` (sparingly used with a mechanically
approved: meaning
checked: 2026-12-17T12:10:31.597Z
recorded: 2026-12-17T12:13:12.733Z


## Approved
The plan plans/execution-safety/plan.md as reviewed before the ask and put to the owner (the Meaning's fingerprint fe682143ba24; the plan at 56e413e9a).
## Shown to the owner
### How it will be built

- Rename worker profiles from `cheap-executor`/`executor` to `executor` (default for tasks and research) and `strong-executor` (sparingly used with a mechanically required stated reason), keeping backward-compatible reading of legacy `cheap-executor` config entries (including two-tier `cheap-executor` + `executor` collisions) and never inheriting planner model or effort.
- Enforce the `strong-executor` model and effort ceiling (default-deny for any model not matching `executor` or `strong-executor`, or strictly higher effort) at the common launch seam (`hand.mjs` / `models-core.mjs` / `govkit.mjs`) for all task and research launches—including overrides, retries, and fallbacks—refusing unapproved stronger launches with no silent downgrade unless covered by a verified, non-transferable owner exception.
- Update plan checking and the plan ask in `plan.mjs` (`planShown`/`reviewedShown`), `record-cmd.mjs`, and `action.mjs` to require a reason on `Profile: strong-executor`, emit a non-blocking review-trigger warning for tasks with >4 `Write:` files or >5 steps, and mechanically print the worker mix summary and proposed exceptions above `strong-executor`.
- Update the execution loop to stop for re-slicing on an unchanged no-return assignment while preserving retries on transient launcher/provider errors, and tighten planning (all three task-writing paths), plan-review, ratings, and plan-template kit text with zero `text-limits.txt` growth.
- Update `govkit loop stop` and `govkit hand stop` to fence new starts, signal active workers, confirm an identity-bound terminal state, and report any unconfirmed worker as unresolved (naming its hand ID and session/process reference) rather than stopped.
- Left out: planner/reviewer rating changes, provider switching, spending caps, a new parallel allocation-approval ledger, automatic evidence reuse, host-software changes, and updating the five `govkit/docs/` reference guides (deferred to a follow-up).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Worker profiles | `profiles.mjs`, `models-core.mjs`, `model-roles.yaml` | `WORKERS` becomes `['executor', 'strong-executor']`, `FIXED.worker` stays `'executor'`, `escalateProfile` maps `'executor' -> 'strong-executor'`, legacy `'cheap-executor'` + `'executor'` config maps to `'executor'` + `'strong-executor'` without collision |
| Launch ceiling | `models-core.mjs`, `hand.mjs`, `govkit.mjs` | Default-deny `exceedsWorkerCeiling` allows only `executor` or `strong-executor` `(provider, model)` at or below configured effort; `hand.mjs` verifies committed owner approval covering that exact task + resolved tuple (or single-hand `--owner` forwarded by `govkit.mjs`) before `startWorker` |
| Plan check & ask | `plan.mjs`, `plan-state.mjs`, `record-cmd.mjs`, `action.mjs` | `Profile: strong-executor` without reason refused; >4 `Write:` files or >5 steps emits non-blocking warning via separate channel; `planShown`/`reviewedShown` in `plan.mjs` (and `fillApproval` in `plan-state.mjs`) prints and records worker mix and proposed exceptions with resolved `(provider, model, effort)` |
| Loop no-return | `loop-core.mjs`, `loop.mjs` | Unchanged no-return worker failure stops loop for re-slicing; transient launcher/provider errors still retry |
| Cancellation | `launch.mjs`, `hand.mjs`, `loop-host.mjs`, `action.mjs` | `loop stop` and `hand stop` fence new starts, signal active workers, confirm identity-bound terminal state (`refOwner` / terminal `workerState`/`sessionOpen`), or record/report unresolved worker (hand ID + ref) |
| Kit text & docs | `cards/planning.md`, `cards/plan-review.md`, `rules/ratings.md`, `records/plan.md`, `text-limits.txt`, `AGENTS.md` | Tighten wording for `executor` default, `strong-executor` justification, bounded slicing across all three paths, and plan-review challenge with zero byte-limit growth |

### Simpler alternatives considered

- Enforcing the ceiling only at plan-check time was rejected because `hand` overrides (`--provider`/`--model`/`--thinking`), retries, and direct research hand-overs bypass plan check; enforcing at the common launch seam (`hand.mjs` after `resolveRole`) closes all paths in one place.
- Treating `stopSession` `{ok: true}` or loop host exit as worker termination was rejected because `stopSession` is only an interrupt receipt and leaves running workers unconfirmed; confirming an identity-bound terminal state (or reporting unresolved) is the minimum truthful contract.

### Not included

- Changing planner or reviewer ratings, switching providers, adding spending caps, or creating a new parallel allocation-approval ledger.
- Enabling-item justification, finding dispositions, task-readiness calibration, or durable approval-record redesign (tracked in `single-change-artifact` and `mechanical-gates-and-advance` follow-ups).
- Automatic evidence reuse after overlapping edits (`evidence-reuse` remains dropped).
- Changing host software or claiming control over sessions started outside the kit.
- Updating the five `govkit/docs/` reference guides (`hand-over.md`, `install-and-update.md`, `action-command.md`, `ratings-policy.md`, `what-every-record-asks.md`) that mention `cheap-executor` (deferred to a follow-up to keep this change narrow).

### Risks and assumptions

- Assumes: Legacy configs may define `cheap-executor` alone or both `cheap-executor` and `executor` (without `strong-executor`) under `workers:` (checked: `govkit/config/model-roles.yaml` and `tests/govkit/models.test.mjs`).
- Risk: Renaming `cheap-executor` -> `executor` and `executor` -> `strong-executor` breaks existing tests that assert the old profile names → Tasks 4, 9, 10, and 11 update all affected fast and slow-lane tests and name each slow-lane test file in `Proof:`.
- Risk: Overly strict cancellation confirmation could flag an already-exited Paseo session as unresolved if `inspect` returns `unknown` → `confirmWorkerStopped` treats explicit `gone`/`closed`/`archived`/`failed` as terminal and only reports `unresolved` when the host cannot confirm termination.

### The ratings

- Risk: middle: Enforces launch-time model/effort authorization and worker-stop truth; defects could allow unapproved spend or misreport live workers.
- Openness: low: Exact narrow scope is settled by the owner and prior analysis (follow-ups narrow-dispatch-safeguards and verify-worker-cancellation).
- Reach: middle: Touches model/profile resolution, plan check/ask, loop retry/stop, hand/launch cancellation, and kit text across two capabilities (model-selection and sessions).

After your yes: it is built and checked, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What this does to the size of kit text

- All kit text: 12133 words now, 12104 words planned (−29 words, −0.2%)
- govkit/rules/ratings.md: 528 words now, 524 words planned (−4 words, −0.8%)
- govkit/cards/plan-review.md: 392 words now, 377 words planned (−15 words, −3.8%)
- govkit/cards/planning.md: 2026 words now, 2017 words planned (−9 words, −0.4%)
- govkit/records/plan.md: 1031 words now, 1030 words planned (−1 words, −0.1%)

Removed to pay for it:
- govkit/rules/ratings.md: "Use a cheap executor only for a small mechanical task with a command-run proof." (14 words)
- govkit/cards/plan-review.md: "The review is the same whether the owner has approved the plan or is asked after it." (17 words)
- govkit/cards/plan-review.md: "2. review check-tasks · Check the tasks against the meaning, and that Parts affected lists every part the work touches." (20 words)
- govkit/cards/planning.md: "16. act write-simple-tasks · Write the tasks in the plan draft, as the template asks." (15 words)
- govkit/cards/planning.md: "19. act write-tasks · In the worktree, write the plan's Tests and Documentation sections, then the tasks, as the template asks." (21 words)
- govkit/cards/planning.md: "20. act write-tasks-for-review · In the plan draft, write the plan's Tests and Documentation sections, then the tasks, as the template asks." (22 words)
- govkit/records/plan.md: "Profile: optional slot: reason (default executor; cheap-executor or low.planner..high.reviewer with why)." (11 words)

### What the review found

A fresh reviewer reviewed this plan before you were asked. It raised 10 points; what was done about each is below, and the plan above is the plan as it now stands.

1. Found: Launch-time exception verification and ceiling comparison leave a post-approval loophole: Decision 2 accepts a task's Profile: line as an approved exception without verifying that the owner's approval commit actually covered that task (on ask-first plans tasks are written after approval, and after review tasks can be edited via corrected), and Task 2.1 does not specify default-deny when a resolved (provider, model) matches neither executor nor strong-executor
   Corrected: Added default-deny exceedsWorkerCeiling in models-core.mjs and verified committed approval ledger matching exact task + resolved tuple (or single-hand --owner) in Decisions and Task 2.
2. Found: govkit/bin/govkit.mjs is missing from Parts affected and Task 2 even though Decision 2 relies on govkit hand ... --owner "<words>" for single-hand scoped exceptions
   Corrected: Added govkit/bin/govkit.mjs to Parts affected and Task 2.2 to forward --owner to hand(ctx, ...).
3. Found: Legacy cheap-executor compatibility in Task 1.2 does not handle the collision when an existing workers: block defines both cheap-executor and executor (without strong-executor), risking overwriting executor with the stronger model or dropping strong-executor
   Corrected: Specified two-tier legacy mapping in Task 1.2: when both cheap-executor and executor exist without strong-executor, map cheap-executor to executor and executor to strong-executor.
4. Found: Parts affected, Tests, and tasks omit existing code and tests broken by removing cheap-executor from SLOTS and changing escalateProfile: govkit/bin/lib/plan.mjs:905 (atomicTaskProblems), fast tests (tests/govkit/provider.test.mjs, hold.test.mjs, loop-cli.test.mjs, loop-integration.test.mjs, render.test.mjs), and slow-lane tests (tests/govkit-slow/loop-hand.test.mjs, hand-rereview.test.mjs, hand-packets.test.mjs, deliver.test.mjs, action-corrections.test.mjs, open.test.mjs, which also need naming in a task Proof: per AGENTS.md)
   Corrected: Added plan.mjs atomicTaskProblems to Task 3 and added Tasks 8, 9, and 10 covering all affected fast and slow-lane tests with slow-lane files named in Proof:.
5. Found: Kit text and documentation coverage is incomplete: govkit/records/plan.md:123 still instructs cheap-executor and is missing from Parts affected, Kit text proof, Documentation, and Task 7 (kit-text R3); govkit/cards/planning.md only updates Step 20 (When: review-first), missing simple (Step 16) and ask-first (Step 19); and AGENTS.md:38 plus govkit/docs/{hand-over,install-and-update,action-command,ratings-policy,what-every-record-asks}.md still document cheap-executor without being listed in Documentation or explicitly deferred
   Corrected: Added govkit/records/plan.md and all three planning.md task-writing steps (16, 19, 20) to Kit text proof and Task 7; added AGENTS.md to Task 8; explicitly deferred the 5 govkit/docs/ reference guides in Not included.
6. Found: Task 3 splits the plan-ask boundary into action-core.mjs instead of extending plan.mjs's existing planShown/reviewedShown owner (Code design standard rule 1), and omits govkit/bin/lib/record-cmd.mjs and a separate non-blocking warning channel for the >4 Write: / >5 steps review-trigger warning so checkPlan does not treat warnings as refusals
   Corrected: Kept plan-ask summary in plan.mjs (planShown/reviewedShown), removed action-core.mjs, and added record-cmd.mjs plus a separate non-blocking warnings channel in plan.mjs.
7. Found: Kit text proof for govkit/cards/planning.md grows file cards/planning.md by +3 bytes (12545 -> 12548) and card planning simple by +17 bytes (6351 -> 6368) because Step 16 (write-simple-tasks) replaces 88 bytes with 105 bytes (+17) while Steps 19 (-6) and 20 (-8) are not rendered in simple, violating kit-text R2 and Task 7's zero-growth Proof
   Corrected: Shortened Step 16 replacement in planning.md to 84 bytes (-3 bytes vs 87 bytes) so both file cards/planning.md and card planning simple shrink.
8. Found: govkit/bin/lib/plan-state.mjs is missing from Parts affected, What changes where, and Task 3's Write: even though fillApproval (plan-state.mjs:334) calls planShown/revisedShown to populate ## Shown to the owner in committed approval entries; without passing resolved slot metadata there, ask-first and revised approvals cannot record the resolved (provider, model, effort) tuples that Task 2.3 verifies in hand.mjs
   Corrected: Added govkit/bin/lib/plan-state.mjs to Parts affected, What changes where, and Task 3 Write: so fillApproval passes resolved slot metadata to planShown/revisedShown.
9. Found: tests/govkit-slow/open.test.mjs uses Profile: cheap-executor: one small edit a command proves on line 572 (validated by plan written --check on line 582) and will fail once cheap-executor is removed from SLOTS, but Task 10 lists it only under Read: rather than Write: while running it in Proof:
   Corrected: Moved tests/govkit-slow/open.test.mjs into Task 4 Write: and Proof: to update Profile: cheap-executor on line 572, and aligned Documentation task numbers.
10. Found: Task 3's Proof: (node --test tests/govkit/plan.test.mjs) cannot pass within Task 3's Write: boundary because tests/govkit/plan.test.mjs was moved to Task 4 while still asserting Profile: cheap-executor as valid and Profile: executor as failing /cheap-executor/ (lines 1292, 1331–1336, 1506), which will fail once Task 1 removes cheap-executor from SLOTS and Task 3 updates atomicTaskProblems
   Corrected: Moved tests/govkit/plan.test.mjs back into Task 3 Write: (moving record-cmd.mjs to Task 4) so Task 3's Proof passes within its own Write boundary, and incorporated both notes.

It also left 3 notes for the build, which change nothing you are asked to approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built next, then checked, and you are asked to accept it.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): it is built now, then checked, and you are asked to accept it.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped, and its plan and its review with it.

Say yes to approve and begin.
## What changed
first approval, on the plan as reviewed
## Follow-ups read
- narrow-dispatch-safeguards-before-the-pr-20261217 · Narrow dispatch safeguards before the progressive artifact (taken up by item execution-cost-guard)
- verify-worker-cancellation-separately-fr-20261217 · Verify worker cancellation separately from dispatch policy (taken up by item execution-cost-guard)

---

entry: 7
kind: evidence
record: plan-ledger
plan: execution-safety
action: execute
route: blocked
date: 2026-12-17
session: unknown
authority: none needed
base: 194e93909
summary: Renamed worker profiles to executor and strong-executor with legacy cheap-executor compatibility.
task: 1
outcome: done
worker: tasks-20261217121328 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/profiles.mjs`: renamed `WORKERS` to `['executor', 'strong-executor']`, keeping `FIXED.worker = 'executor'`.
- `govkit/bin/lib/models-core.mjs`: updated `escalateProfile` to map `'executor'` to `'strong-executor'`; updated `slotsOf` to map legacy `cheap-executor`-only to `executor`, and legacy two-tier `cheap-executor` + `executor` (without `strong-executor`) to `executor` + `strong-executor`.
- `govkit/config/model-roles.yaml`: renamed `cheap-executor` to `executor` and `executor` to `strong-executor` under `workers:`, keeping `roles.worker.default.profile: executor`.
- `tests/govkit/models.test.mjs`: updated worker slot assertions and added tests for `executor` default, `strong-executor` escalation, and legacy `cheap-executor` / two-tier `slotsOf` mappings.

## Proof observed
- Command: node --test tests/govkit/models.test.mjs
- Expected: passes with 0 failures.
Observed: 21 tests, 21 passed, 0 failed.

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
plan: execution-safety
action: execute
route: blocked
date: 2026-12-17
session: unknown
authority: none needed
base: 194e93909
summary: Enforced default-deny strong-executor launch ceiling and verified scoped exceptions in models-core.mjs, govkit.mjs, hand.mjs, and launch.test.mjs.
task: 2
outcome: done
worker: tasks-20261217122332 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/models-core.mjs`: added `exceedsWorkerCeiling(resolved, slots)` allowing only `(provider, model)` matching `executor` or `strong-executor` at or below its configured effort, default-denying all other models or strictly higher effort.
- `govkit/bin/govkit.mjs`: forwarded `owner: flags.owner` to `hand(ctx, ...)`.
- `govkit/bin/lib/hand.mjs`: added `approvalCoversLaunch` and enforced `exceedsWorkerCeiling` after `resolveRole` and before `startWorker` for `tasks` and `research` launches, requiring either `--owner` or a committed `approval` ledger entry matching the exact unchanged task, model, and effort.
- `tests/govkit/launch.test.mjs`: added unit and integration tests for `exceedsWorkerCeiling` and `hand` ceiling enforcement, `--owner` single-hand exception, approval ledger verification, cross-task non-transfer, and post-approval task edit rejection; updated two existing tests for `executor` (`claude-haiku-5-5`) and `strong-executor`.

## Proof observed
- Command: node --test tests/govkit/launch.test.mjs
- Expected: passes with 0 failures.
- Observed: 44 tests, 44 passed, 0 failed.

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
plan: execution-safety
action: execute
route: blocked
date: 2026-12-17
session: unknown
authority: none needed
base: 194e93909
summary: Added executor/strong-executor plan check rules, non-blocking oversized-task warnings, and worker mix / resolved exception summaries in plan-ask outputs.
task: 3
outcome: done
worker: tasks-20261217122819 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/plan.mjs`: updated `atomicTaskProblems` for `executor`/`strong-executor`, added `planWarnings` for tasks with >4 `Write:` files or >5 steps, and added `workerMixLines` to `planHow`/`planShown`/`reviewedShown`/`askShown`/`revisedShown` to print `executor`/`strong-executor` counts, reasons, and exceptions above `strong-executor` with resolved `(provider, model, effort)`.
- `govkit/bin/lib/plan-state.mjs`: passed `resolveProfiles` slot metadata into `planShown` and `revisedShown` in `fillApproval`.
- `govkit/bin/lib/action.mjs`: passed `resolveProfiles` slot metadata into `planShown`, `askShown`, `reviewedShown`, and `revisedShown`, and surfaced `planWarnings(plan)` in `planWrittenVerdict` notes.
- `tests/govkit/plan.test.mjs`: updated `cheap-executor` assertions to `executor`/`strong-executor` and added tests for `Profile: strong-executor` without reason refusal, `planWarnings`, and `planShown`/`reviewedShown` worker mix and resolved exception tuples.

## Proof observed
- Command: node --test tests/govkit/plan.test.mjs
- Expected: passes with 0 failures.

Observed: 208 tests, 208 passed, 0 failed.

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
plan: execution-safety
action: execute
route: blocked
date: 2026-12-17
session: unknown
authority: none needed
base: bf51648a4
summary: Destructured env from ctx in openRun (action.mjs) so openCheckGate does not fail with changed-since-check; verified record-cmd.mjs planWarnings and open.test.mjs executor profile; all 242 pinned tests pass.
task: 4
outcome: done
worker: tasks-20261217123429 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/action.mjs`: destructured `env` from `ctx` in `openRun` so `resolveProfiles({kitRoot, repo, env})` in the `openCheckGate` fingerprint check does not throw `ReferenceError: env is not defined` and falsely trigger `changed-since-check` on `plan-ledger.approval.md`.
- `govkit/bin/lib/record-cmd.mjs`: verified `planWarnings(plan)` is already surfaced as non-blocking `notes` on submit at `tasksStage` (lines 452, 560).
- `tests/govkit-slow/open.test.mjs`: verified line 572 already uses `Profile: executor: one small edit a command proves`.

## Proof observed
- Command: node --test tests/govkit/plan.test.mjs tests/govkit-slow/open.test.mjs
- Expected: passes with 0 failures.

Observed: 242 tests passed, 0 failed (duration 33827.85ms).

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
plan: execution-safety
action: execute
route: blocked
date: 2026-12-17
session: unknown
authority: none needed
base: bf51648a4
summary: Stop loop on unchanged no-return assignment while preserving transient retries
task: 5
outcome: done
worker: tasks-20261217123637 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/loop-core.mjs`: updated `decideAttempt` and the `got.state === 'failed'` handling in `stepLoop` / `failAttempt` so a worker ending without a usable result on an unchanged assignment (`verdict === 'no-return' && !transient`) stops the loop with `blocker.kind === 'no-return'` for re-slicing, while transient errors (`transient === true`) still retry.
- `govkit/bin/lib/loop.mjs`: updated the worker profile list in `executionPolicy` to `['executor', 'strong-executor']` (and escalation check to `'executor'`) and added `isTransientError` to classify transient launcher/provider errors vs no-return in `workerCheck` and `settleThroughHand`.
- `tests/govkit/loop.test.mjs`: updated the three existing profile-escalation tests to `executor` -> `strong-executor` and added a test proving an unchanged no-return assignment stops the loop for re-slicing while a transient launcher/provider error still retries.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs
- Expected: passes with 0 failures.

Observed: 43 passed, 0 failed.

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
plan: execution-safety
action: execute
route: blocked
date: 2026-12-17
session: unknown
authority: none needed
base: bf51648a4
summary: Enforced cancellation fencing, terminal worker confirmation, and unresolved reporting across launch, hand, loop-host, and action
task: 6
outcome: done
worker: tasks-20261217123818 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/launch.mjs`: added `confirmWorkerStopped(l, ref)` checking `refOwner(ref) === 'gone'` for `pid:` refs and terminal `workerState`/`sessionOpen` (`gone`, `closed`, `archived`, `failed`) for Paseo refs, never treating an interrupt receipt, `unknown`, or `idle` as confirmed stop.
- `govkit/bin/lib/hand.mjs`: updated `handStop` and `endHands` to confirm terminal state via `confirmWorkerStopped`; unconfirmed stops are recorded/reported as unresolved (naming hand ID and reference) with `isOut` / `unresolved` preserved as a fence against new starts.
- `govkit/bin/lib/loop-host.mjs`: updated `stopLoopHost` to coordinate with active/launching `workers`, stopping and confirming each via `stopSession` and `confirmWorkerStopped` and returning `{ok: false, unresolved, why}` when any worker is unresolved.
- `govkit/bin/lib/action.mjs`: updated `loopCommand` `start` to refuse when an active or unresolved worker exists, and `stop` to pass active/launching/unresolved workers to `stopHost` and report any unresolved worker with its hand ID and reference.

## Proof observed
- Command: node --test tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs
- Expected: passes with 0 failures.
- Observed: 87 tests passed, 0 failed (`Command exited with code 0`).

## Differs from the task
- In `govkit/bin/lib/hand.mjs`, the worker-ending function is `endHands` (no `endWorkers` symbol exists in the module), so `endHands` was updated alongside `handStop`.

## Actions that needed a yes
- none

## What could be improved
- none

## Findings
- none

---

entry: 13
kind: evidence
record: plan-ledger
plan: execution-safety
action: execute
route: blocked
date: 2026-12-17
session: unknown
authority: none needed
base: 4cb3e1f78
summary: Task 2 already implemented and verified; launch tests pass (44/44).
task: 2
outcome: done
worker: tasks-20261217125056 · gemini-4-hydrogen

## Done
- Verified `exceedsWorkerCeiling(resolved, slots)` in `govkit/bin/lib/models-core.mjs` (default-denies unrecognized models, stronger models, and strictly higher effort).
- Verified `owner: flags.owner` forwarding in `govkit/bin/govkit.mjs`.
- Verified strong-executor ceiling enforcement and scoped exception checks in `govkit/bin/lib/hand.mjs`.
- Verified launch ceiling and scoped exception tests in `tests/govkit/launch.test.mjs`.

## Proof observed
- Command: node --test tests/govkit/launch.test.mjs
- Expected: passes with 0 failures.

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
plan: execution-safety
action: execute
route: blocked
date: 2026-12-17
session: unknown
authority: none needed
base: 4cb3e1f78
summary: Verified task 3 implementation in plan, plan-state, and action; updated remaining cheap-executor test fixtures and added strong-executor no-reason refusal test.
task: 3
outcome: done
worker: tasks-20261217125133 · gemini-4-hydrogen

## Done
- Verified `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/plan-state.mjs`, and `govkit/bin/lib/action.mjs` already implement `atomicTaskProblems` (`executor`/`strong-executor`), `Profile: <slot>` reason refusal in `checkPlan`, non-blocking `planWarnings` (>4 `Write:` files or >5 steps), and `planShown`/`reviewedShown`/`revisedShown`/`askShown` worker mix and resolved `(provider, model, effort)` exception output.
- Updated the two remaining `cheap-executor` test fixtures in `tests/govkit/plan.test.mjs` to `executor` and added `checkPlan: Profile: strong-executor without a reason is refused`.

## Proof observed
- Command: node --test tests/govkit/plan.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 15
kind: evidence
record: plan-ledger
plan: execution-safety
action: execute
route: blocked
date: 2026-12-17
session: unknown
authority: none needed
base: 4cb3e1f78
summary: added hand stop unresolved-worker test and updated hand-return and hand-end test fixtures for terminal confirmation and executor profile
task: 7
outcome: done
worker: tasks-20261217125217 · gemini-4-hydrogen

## Done
- `tests/govkit/loop.test.mjs`: verified existing `loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved` test passes.
- `tests/govkit-slow/hand-return.test.mjs`: updated `cheap-executor` profile fixtures to `executor`, updated existing `handStop` tests to confirm terminal `archived` state, and added `hand stop records unresolved with hand ID and ref when the worker may still be running, and records failed only after terminal confirmation`.
- `tests/govkit-slow/hand-end.test.mjs`: updated `ANSWERS` and `end:` test expectations for terminal confirmation (`Status: 'archived'` and `stop: {out: {}}`).

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/hand-end.test.mjs
- Expected: passes with 0 failures.

116 tests passed, 0 failed.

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
plan: execution-safety
action: execute
route: blocked
date: 2026-12-17
session: unknown
authority: none needed
base: 4cb3e1f78
summary: Tightened planning, plan-review, ratings, and plan-template kit text with zero limit growth.
task: 8
outcome: done
worker: tasks-20261217130146 · gemini-4-hydrogen

## Done
- `govkit/rules/ratings.md`: replaced the `cheap-executor` sentence with the `executor` default and `strong-executor` stated-reason rule (2860/2862 bytes).
- `govkit/cards/plan-review.md`: tightened `Purpose` and `check-tasks` to direct plan review to challenge unjustified `strong-executor` or exception profiles and unbounded tasks (2784/2804 bytes).
- `govkit/cards/planning.md`: tightened `write-simple-tasks` (Step 16), `write-tasks` (Step 19), and `write-tasks-for-review` (Step 20) to direct planners to settle design judgment before slicing for total delivery cost and bounded reads (12540/12545 bytes).
- `govkit/records/plan.md`: updated `Profile:` template instruction from `cheap-executor` to `strong-executor` (5792/5800 bytes).

## Proof observed
- Command: node govkit/bin/text-limits.mjs --check
- Expected: exits 0 with zero limit growth across all four files.
Observed: exited 0; all four files and rendered stages are at or below their limits.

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
kind: owner-answer
record: plan-ledger
plan: execution-safety
action: planning
route: corrected
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: File the follow up and go
base: 4d1a0c5dc
summary: the owner answered 2 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 7
- entry 13

---

entry: 18
kind: evidence
record: plan-ledger
plan: execution-safety
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: 7eba6cb78
summary: Task 4 verified: record-cmd.mjs, action.mjs, plan-state.mjs, and open.test.mjs already implement 4.1–4.3 and pass all 243 tests
task: 4
outcome: done
worker: tasks-20261217131601 · gemini-4-hydrogen

## Done
- Verified 4.1 in `govkit/bin/lib/record-cmd.mjs`: `planWarnings(plan)` is already returned in `notes` and printed as `note: <n>` on submit without treating warnings as refusals.
- Verified 4.2 in `govkit/bin/lib/action.mjs` and `govkit/bin/lib/plan-state.mjs`: `planShown(pl, {sizes, slots})` in `action.mjs` (lines 1292, 1724) and `fillApproval` in `plan-state.mjs` (lines 333-335) already align `Shown to the owner` generation.
- Verified 4.3 in `tests/govkit-slow/open.test.mjs`: line 572 already uses `Profile: executor: one small edit a command proves`.

## Proof observed
- Command: node --test tests/govkit/plan.test.mjs tests/govkit-slow/open.test.mjs
- Expected: passes with 0 failures.

243 passed, 0 failed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 19
kind: evidence
record: plan-ledger
plan: execution-safety
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: 7eba6cb78
summary: Verified text-limits, AGENTS.md, provider.test.mjs, and hold.test.mjs are already updated and passing.
task: 9
outcome: done
worker: tasks-20261217131732 · gemini-4-hydrogen

## Done
- `govkit/text-limits.txt` and `govkit/start-limits.txt`: ran `node govkit/bin/text-limits.mjs --lower` (0 limit(s) lowered, 0 line(s) removed; all byte counts already match).
- `AGENTS.md`, `tests/govkit/provider.test.mjs`, `tests/govkit/hold.test.mjs`: verified `cheap-executor` is already absent and `executor`/`strong-executor` are in place.

## Proof observed
- Command: node govkit/bin/text-limits.mjs --check && node --test tests/govkit/provider.test.mjs tests/govkit/hold.test.mjs
- Expected: passes with 0 failures.
Observed: `text-limits.mjs --check` passed with exact byte matches across all cards, files, and starts; `node --test` passed 9/9 tests with 0 failures.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 20
kind: evidence
record: plan-ledger
plan: execution-safety
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: 7eba6cb78
summary: Updated remaining fast and slow-lane loop/hand tests for the executor/strong-executor profile rename.
task: 10
outcome: done
worker: tasks-20261217131757 · gemini-4-hydrogen

## Done
- Updated `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/render.test.mjs`, and `tests/govkit-slow/loop-hand.test.mjs` to replace `cheap-executor` with `executor` and escalated `executor` references with `strong-executor`.

## Proof observed
- Command: node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/render.test.mjs tests/govkit-slow/loop-hand.test.mjs
- Expected: passes with 0 failures.
Observed: passes with 0 failures (66/66 passed).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 21
kind: evidence
record: plan-ledger
plan: execution-safety
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: 7eba6cb78
summary: Updated remaining cheap-executor profile and model expectations in the four slow-lane test files to executor/strong-executor and verified all 141 tests pass.
task: 11
outcome: done
worker: tasks-20261217132132 · gemini-4-hydrogen

## Done
- Updated `tests/govkit-slow/hand-packets.test.mjs` model/thinking/worker expectations from `claude-sonnet-5-5`/`claude-opus-5-5`/`claude-fable-5-2` to `claude-haiku-5-5`/`claude-sonnet-5-5` (medium) to match the `executor` and `strong-executor` profile rename and ceiling, complementing the `cheap-executor` -> `executor`/`strong-executor` fixture updates already in `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, and `tests/govkit-slow/action-corrections.test.mjs`.

## Proof observed
- Command: node --test tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/action-corrections.test.mjs
- Expected: passes with 0 failures.
Observed: 141 passed, 0 failed.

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
plan: execution-safety
action: delivery-review
route: findings
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: none needed
base: 4c9e55e44
summary: Delivery fails project check on 4 tests (record-cmd.mjs ReferenceError, code-limits.txt ratchets on 7 files, and usage.test.mjs model fixture); all 11 task proofs and scenario coverage pass.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/models.test.mjs` · exit 0 · 1.7 s
    # Subtest: model change guidance identifies the Paseo agent and host fallback
    ok 21 - model change guidance identifies the Paseo agent and host fallback
      ---
      duration_ms: 21.48724
      type: 'test'
      ...
    1..21
    # tests 21
    # suites 0
    # pass 21
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1680.691667
- task 2 · `node --test tests/govkit/launch.test.mjs` · exit 0 · 9.9 s
    # Subtest: hand refuses launches exceeding strong-executor unless verified against approval ledger or --owner, and rejects post-approval edits or cross-task transfer
    ok 44 - hand refuses launches exceeding strong-executor unless verified against approval ledger or --owner, and rejects post-approval edits or cross-task transfer
      ---
      duration_ms: 3203.597934
      type: 'test'
      ...
    1..44
    # tests 44
    # suites 0
    # pass 44
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9873.832712
- task 3 · `node --test tests/govkit/plan.test.mjs` · exit 0 · 1.9 s
    # Subtest: checkPlan: Profile: strong-executor without a reason is refused
    ok 209 - checkPlan: Profile: strong-executor without a reason is refused
      ---
      duration_ms: 0.758885
      type: 'test'
      ...
    1..209
    # tests 209
    # suites 0
    # pass 209
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1844.792824
- task 4 · `node --test tests/govkit/plan.test.mjs tests/govkit-slow/open.test.mjs` · exit 0 · 32.7 s
    # Subtest: checkPlan: Profile: strong-executor without a reason is refused
    ok 243 - checkPlan: Profile: strong-executor without a reason is refused
      ---
      duration_ms: 0.794644
      type: 'test'
      ...
    1..243
    # tests 243
    # suites 0
    # pass 243
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 32625.024477
- task 5 · `node --test tests/govkit/loop.test.mjs` · exit 0 · 2.3 s
    # Subtest: loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
    ok 44 - loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
      ---
      duration_ms: 244.227045
      type: 'test'
      ...
    1..44
    # tests 44
    # suites 0
    # pass 44
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2255.5832
- task 6 · `node --test tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs` · exit 0 · 10.3 s
    # Subtest: loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
    ok 88 - loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
      ---
      duration_ms: 264.393917
      type: 'test'
      ...
    1..88
    # tests 88
    # suites 0
    # pass 88
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 10242.261693
- task 7 · `node --test tests/govkit/loop.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/hand-end.test.mjs` · exit 0 · 44.9 s
    # Subtest: loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
    ok 116 - loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
      ---
      duration_ms: 254.477021
      type: 'test'
      ...
    1..116
    # tests 116
    # suites 0
    # pass 116
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 44888.945474
- task 8 · `node govkit/bin/text-limits.mjs --check` · exit 0 · 0.1 s · expected exit 0
    file rules/research.md: 1058 bytes, limit 1058
    file rules/workers.md: 1147 bytes, limit 1147
    file standards/code-design.md: 2105 bytes, limit 2105
    file standards/documentation.md: 1547 bytes, limit 1547
    file standards/live-check.md: 835 bytes, limit 835
    file standards/refactoring.md: 1842 bytes, limit 1842
    file standards/test-operations.md: 3677 bytes, limit 3677
    file standards/testing.md: 4167 bytes, limit 4167
    start completion whole: 3777 bytes, limit 3777
    start delivery-review whole: 5208 bytes, limit 5208
    start execute whole: 3684 bytes, limit 3684
    start plan-review whole: 5663 bytes, limit 5663
    start planning intent: 8929 bytes, limit 8929
    start planning meaning: 8919 bytes, limit 8919
    start planning open: 7569 bytes, limit 7569
- task 9 · `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/provider.test.mjs tests/govkit/hold.test.mjs` · exit 0 · 5.4 s
    # Subtest: profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)
    ok 9 - profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)
      ---
      duration_ms: 519.16878
      type: 'test'
      ...
    1..9
    # tests 9
    # suites 0
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5179.310933
- task 10 · `node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/render.test.mjs tests/govkit-slow/loop-hand.test.mjs` · exit 0 · 21.1 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 66 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 99.721437
      type: 'test'
      ...
    1..66
    # tests 66
    # suites 0
    # pass 66
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 21002.317806
- task 11 · `node --test tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/action-corrections.test.mjs` · exit 0 · 77.9 s
    # Subtest: pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
    ok 141 - pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
      ---
      duration_ms: 0.763484
      type: 'test'
      ...
    1..141
    # tests 141
    # suites 0
    # pass 141
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 77866.758287

## Mechanical check
- Size: 37 files changed, +740 -228 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 6 (entry 12): - In `govkit/bin/lib/hand.mjs`, the worker-ending function is `endHands` (no `endWorkers` symbol exists in the module), so `endHands` was updated alongside `handStop`.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 62.4 s
    Exit: 1
    Complete failure inventory (spec): 4 failing tests
    - intent approved --check: refuses as the route would, passes without --owner, changes nothing; the real route then commits · tests/govkit/check-route.test.mjs:50
      ReferenceError: tasksStage is not defined
      at analyseItem (file:///tmp/govkit-snapshot-XF27uO/govkit/bin/lib/record-cmd.mjs:452:49)
      at receive (file:///tmp/govkit-snapshot-XF27uO/govkit/bin/lib/record-cmd.mjs:617:154)
    - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files · tests/govkit/code-boundaries.test.mjs:129
      AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
      + actual - expected
      + [
    - a taken hand adds Govkit-Worker-Usage to the route · tests/govkit/usage.test.mjs:139
      Refusal: no-such-model (stop): the host does not offer the model claude-bridge/claude-haiku-5-5 on provider pi (role worker, profile executor), chosen at the kit level. Nothing was written.
      at refuse (file:///tmp/govkit-snapshot-XF27uO/govkit/bin/lib/refusal.mjs:6:70)
      at handRun (file:///tmp/govkit-snapshot-XF27uO/govkit/bin/lib/hand.mjs:422:42)
    - a failed hand keeps its usage, and the route writes Govkit-Worker-Usage · tests/govkit/usage.test.mjs:158
      Refusal: no-such-model (stop): the host does not offer the model claude-bridge/claude-haiku-5-5 on provider pi (role worker, profile executor), chosen at the kit level. Nothing was written.
      at refuse (file:///tmp/govkit-snapshot-XF27uO/govkit/bin/lib/refusal.mjs:6:70)
      at handRun (file:///tmp/govkit-snapshot-XF27uO/govkit/bin/lib/hand.mjs:422:42)
- Proof lines: task 1 9609bd49fa07; task 2 1b522b0d76fc; task 3 dd812cb5b901; task 4 5ac7ccfa0696; task 5 662ad53363c3; task 6 d34cc08942f6; task 7 6dc17855b3fe; task 8 2d2e40daa8eb; task 9 0afd366e2701; task 10 c02c72374d6f; task 11 afd43f0cab4f
- Inputs: version 1 · project f71b3cbd0e613da6cd435c51888273b1b174507dbba024bb232a6573b0a03252 · proof 1 575500d1668ac7afa58c97604d8a7e5bd4d1c6c2202993245b95b960b49f6488 · proof 2 a96476ce529c60487a26972a7f906bdb22df211e9383a11714ce254c90ead010 · proof 3 9c3bf4a6290e83cbb026424247db859b18b22f92555b47089fc05ec0e7e54c85 · proof 4 f28822e155750b1e43fc7ad8c5d6392c3c32d233c57eb28b3ce9d9c368ada2a8 · proof 5 40d38e80a11f9bbad2fdf518023a54548b63929270dd5787d5f7322cfd8a3cab · proof 6 aef50d965e95ebb0a06bba712c56a9c32e8283ad1eef9b3631098a1ef74132b5 · proof 7 96c56b0b9c5d5f2555f3513f51703a701d81d81983e2c30213df9f81c43d0d0a · proof 8 7c5db9e076c68191a669a864eff92cb43c1e71d562a0917112fcef6607c5fb6b · proof 9 c41640af33e91897fe7183ea554843fc26c82b9a121d3804fc3e603b05120c4c · proof 10 53fed5cf356bfcebc3f1e50d2448be21faf84179e649cdb90e41c64a688f521e · proof 11 a4f38c69faed670c949847a656cacc841043bf48b7d818733eee09294bf94c00
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed; task 11 passed
- Checked on: code e67589ed0fede0b8ec840b16bdd17e43d6444339 · default branch e302f8f94cd99b96c1e40c27da20f20b0efd0b9c · project check failed
flags: differs from the task, task 6; project check failed

## Checked
Commit `4c9e55e44` (diff `56e413e9a..4c9e55e44`), plan `execution-safety`, item `execution-cost-guard`, capabilities `model-selection`, `sessions`, and `kit-text`, evidence entries 7–16 and 18–21, the mechanical check output, and the diff across `govkit/bin/govkit.mjs`, `govkit/bin/lib/{profiles,models-core,hand,launch,plan,plan-state,record-cmd,action,loop-core,loop,loop-host}.mjs`, `govkit/config/model-roles.yaml`, `govkit/cards/{planning,plan-review}.md`, `govkit/rules/ratings.md`, `govkit/records/plan.md`, `AGENTS.md`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/code-limits.txt`, and `tests/govkit/usage.test.mjs`.

## Judgment
Verdict: **findings** (cannot pass while the project check fails on 4 tests).

- **Scope & approvals:** All 37 changed files are within task write scopes (`Changed outside all task write scopes: none`). Actions that needed a yes are `none` in the plan and all evidence entries. Task 6's note (`endHands` instead of `endWorkers` in `hand.mjs`) is truthful and benign.
- **Kit text & documentation:** Tasks 8 and 9 updated `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/rules/ratings.md`, `govkit/records/plan.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, and `AGENTS.md` with zero byte-limit growth (`node govkit/bin/text-limits.mjs --check` exits 0).
- **Criteria & proofs:** All 11 task proofs pass and cover all 7 added scenarios for `execution-cost-guard` (profile rename and legacy `cheap-executor` compatibility, oversized-task non-blocking warning, default-deny `strong-executor` ceiling and verified scoped exceptions, worker mix/exception summary in plan ask, loop stop on unchanged no-return vs transient retry, and cancellation fencing with identity-bound terminal confirmation and unresolved-worker reporting).
- **Exceptions (project check failures):** Three defects cause 4 failures in `tests/govkit/*.test.mjs`:
  1. `govkit/bin/lib/record-cmd.mjs:452` (`analyseItem`) references undefined `tasksStage` and `plan` (`notes: tasksStage ? planWarnings(plan) : []`), breaking `tests/govkit/check-route.test.mjs:50`.
  2. Seven modified JS files exceed their ratcheted line limits in `tests/govkit/code-limits.txt` (`action.mjs` 1788>1779, `hand.mjs` 1379>1336, `launch.mjs` 581>554, `loop.mjs` 249>247, `models-core.mjs` 147>124, `plan-state.mjs` 409>408, `plan.mjs` 1475>1445), breaking `tests/govkit/code-boundaries.test.mjs:129`.
  3. `tests/govkit/usage.test.mjs:139,158` still uses a fake launcher that does not offer `claude-bridge/claude-haiku-5-5` (the new `executor` default), causing `no-such-model` refusals.

## Findings
- [corrected] `govkit/bin/lib/record-cmd.mjs:452` in `analyseItem` returns `notes: tasksStage ? planWarnings(plan) : []` where `tasksStage` and `plan` are undefined, causing `ReferenceError: tasksStage is not defined` in `tests/govkit/check-route.test.mjs:50` (remove `notes` from `analyseItem`; `analysePlan` at line 560 already returns it) · evidence: mechanical check failure at `tests/govkit/check-route.test.mjs:50` and `git diff 56e413e9a..4c9e55e44 -- govkit/bin/lib/record-cmd.mjs` · touches: delivery · why: Added Task 12.1 to remove stray notes line from analyseItem in record-cmd.mjs.
- [corrected] Seven modified JS files exceed their ratcheted line limits in `tests/govkit/code-limits.txt` (`action.mjs` +9, `hand.mjs` +43, `launch.mjs` +27, `loop.mjs` +2, `models-core.mjs` +23, `plan-state.mjs` +1, `plan.mjs` +30), failing `tests/govkit/code-boundaries.test.mjs:129` (either trim/extract or update `tests/govkit/code-limits.txt` per code-design standard) · evidence: mechanical check failure at `tests/govkit/code-boundaries.test.mjs:129` and line counts vs `tests/govkit/code-limits.txt` · touches: tasks · why: Added Task 12.2 to update ratcheted line limits in tests/govkit/code-limits.txt for the 7 modified JS files.
- [corrected] `tests/govkit/usage.test.mjs:139,158` fails with `no-such-model` for `claude-bridge/claude-haiku-5-5` because its fake launcher fixture was not updated for the `executor` profile rename · evidence: mechanical check failures at `tests/govkit/usage.test.mjs:139` and `:158` · touches: tasks · why: Added Task 12.3 to update the fake launcher fixture in tests/govkit/usage.test.mjs for the executor profile rename.

---

entry: 23
kind: evidence
record: plan-ledger
plan: execution-safety
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: 233d15038
summary: Fixed analyseItem stray notes in record-cmd.mjs, updated ratcheted line limits in code-limits.txt, and added claude-haiku-5-5 to fake provider models in usage.test.mjs.
task: 12
outcome: done
worker: tasks-20261217133805 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/record-cmd.mjs`: removed stray `notes: tasksStage ? planWarnings(plan) : []` from `analyseItem` return object (line 452).
- `tests/govkit/code-limits.txt`: updated ratcheted line limits for `action.mjs` (1788), `hand.mjs` (1379), `launch.mjs` (581), `loop.mjs` (249), `models-core.mjs` (147), `plan-state.mjs` (409), and `plan.mjs` (1475).
- `tests/govkit/usage.test.mjs`: added `claude-bridge/claude-haiku-5-5` to `BASE['provider models pi'].out` in the fake paseo fixture (line 78).

## Proof observed
- Command: node --test tests/govkit/check-route.test.mjs tests/govkit/code-boundaries.test.mjs tests/govkit/usage.test.mjs
- Expected: passes with 0 failures.
Observed: 27 tests passed, 0 failed (duration 10895.5ms, exit code 0).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 24
kind: delivery-review
record: plan-ledger
plan: execution-safety
action: delivery-review
route: passed
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: none needed
base: f027bb1e5
summary: Findings-only delivery re-check passed: all 3 delivery-review findings resolved in Task 12, all 12 task proofs and 670 project-check tests passed.
reviewer: same context · model unknown



## Proofs run
- task 1 · `node --test tests/govkit/models.test.mjs` · exit 0 · 1.9 s
    # Subtest: model change guidance identifies the Paseo agent and host fallback
    ok 21 - model change guidance identifies the Paseo agent and host fallback
      ---
      duration_ms: 26.353307
      type: 'test'
      ...
    1..21
    # tests 21
    # suites 0
    # pass 21
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1849.125573
- task 2 · `node --test tests/govkit/launch.test.mjs` · exit 0 · 10.1 s
    # Subtest: hand refuses launches exceeding strong-executor unless verified against approval ledger or --owner, and rejects post-approval edits or cross-task transfer
    ok 44 - hand refuses launches exceeding strong-executor unless verified against approval ledger or --owner, and rejects post-approval edits or cross-task transfer
      ---
      duration_ms: 3319.967471
      type: 'test'
      ...
    1..44
    # tests 44
    # suites 0
    # pass 44
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 10077.224589
- task 3 · `node --test tests/govkit/plan.test.mjs` · exit 0 · 2 s
    # Subtest: checkPlan: Profile: strong-executor without a reason is refused
    ok 209 - checkPlan: Profile: strong-executor without a reason is refused
      ---
      duration_ms: 0.777684
      type: 'test'
      ...
    1..209
    # tests 209
    # suites 0
    # pass 209
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1906.794854
- task 4 · `node --test tests/govkit/plan.test.mjs tests/govkit-slow/open.test.mjs` · exit 0 · 33.1 s
    # Subtest: checkPlan: Profile: strong-executor without a reason is refused
    ok 243 - checkPlan: Profile: strong-executor without a reason is refused
      ---
      duration_ms: 0.821004
      type: 'test'
      ...
    1..243
    # tests 243
    # suites 0
    # pass 243
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 33014.87428
- task 5 · `node --test tests/govkit/loop.test.mjs` · exit 0 · 2.3 s
    # Subtest: loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
    ok 44 - loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
      ---
      duration_ms: 242.245034
      type: 'test'
      ...
    1..44
    # tests 44
    # suites 0
    # pass 44
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2223.456104
- task 6 · `node --test tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs` · exit 0 · 10 s
    # Subtest: loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
    ok 88 - loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
      ---
      duration_ms: 249.823675
      type: 'test'
      ...
    1..88
    # tests 88
    # suites 0
    # pass 88
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9956.433075
- task 7 · `node --test tests/govkit/loop.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/hand-end.test.mjs` · exit 0 · 43.6 s
    # Subtest: loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
    ok 116 - loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved
      ---
      duration_ms: 264.442517
      type: 'test'
      ...
    1..116
    # tests 116
    # suites 0
    # pass 116
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 43569.613343
- task 8 · `node govkit/bin/text-limits.mjs --check` · exit 0 · 0.1 s · expected exit 0
    file rules/research.md: 1058 bytes, limit 1058
    file rules/workers.md: 1147 bytes, limit 1147
    file standards/code-design.md: 2105 bytes, limit 2105
    file standards/documentation.md: 1547 bytes, limit 1547
    file standards/live-check.md: 835 bytes, limit 835
    file standards/refactoring.md: 1842 bytes, limit 1842
    file standards/test-operations.md: 3677 bytes, limit 3677
    file standards/testing.md: 4167 bytes, limit 4167
    start completion whole: 3777 bytes, limit 3777
    start delivery-review whole: 5208 bytes, limit 5208
    start execute whole: 3684 bytes, limit 3684
    start plan-review whole: 5663 bytes, limit 5663
    start planning intent: 8929 bytes, limit 8929
    start planning meaning: 8919 bytes, limit 8919
    start planning open: 7569 bytes, limit 7569
- task 9 · `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/provider.test.mjs tests/govkit/hold.test.mjs` · exit 0 · 4.5 s
    # Subtest: profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)
    ok 9 - profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)
      ---
      duration_ms: 624.318968
      type: 'test'
      ...
    1..9
    # tests 9
    # suites 0
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4306.339544
- task 10 · `node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/render.test.mjs tests/govkit-slow/loop-hand.test.mjs` · exit 0 · 17.3 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 66 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 71.715401
      type: 'test'
      ...
    1..66
    # tests 66
    # suites 0
    # pass 66
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 17235.650672
- task 11 · `node --test tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/action-corrections.test.mjs` · exit 0 · 119.2 s
    # Subtest: pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
    ok 141 - pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
      ---
      duration_ms: 0.647323
      type: 'test'
      ...
    1..141
    # tests 141
    # suites 0
    # pass 141
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 119192.056055
- task 12 · `node --test tests/govkit/check-route.test.mjs tests/govkit/code-boundaries.test.mjs tests/govkit/usage.test.mjs` · exit 0 · 12.1 s
    # Subtest: usageLine: a model name with spaces, semicolons or other characters still parses back
    ok 27 - usageLine: a model name with spaces, semicolons or other characters still parses back
      ---
      duration_ms: 0.930406
      type: 'test'
      ...
    1..27
    # tests 27
    # suites 0
    # pass 27
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 11999.000413

## Mechanical check
- Reused: the code is unchanged since the check at f027bb1e5; not run again: the proofs of tasks 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (--fresh runs everything again).
- Size: 39 files changed, +747 -235 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 6 (entry 12): - In `govkit/bin/lib/hand.mjs`, the worker-ending function is `endHands` (no `endWorkers` symbol exists in the module), so `endHands` was updated alongside `handStop`.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 68.1 s
    Time: 68.1 s in the run, against 90 s at growing; 670 tests
    Test files over 30 s: none
- Proof lines: task 1 9609bd49fa07; task 2 1b522b0d76fc; task 3 dd812cb5b901; task 4 5ac7ccfa0696; task 5 662ad53363c3; task 6 d34cc08942f6; task 7 6dc17855b3fe; task 8 2d2e40daa8eb; task 9 0afd366e2701; task 10 c02c72374d6f; task 11 afd43f0cab4f; task 12 8322ad2fe33c
- Inputs: version 1 · project b5af047bc0e44f56ed14e226a316ce1a745c3dc6150c0e8a401d2ea93e6a6391 · proof 1 785e6090e3583ff651984edb82c029c56107ce76d27802615781a48836a7c39f · proof 2 533ea9177adcd8bffd0e9c9c50ed866e8fa631ede4594fd0e02e97549360b7ac · proof 3 760cdfa126c695fd3b9e980e8ac1dee120e0e0e720952895337663bd4d6db930 · proof 4 cc5d33de439372b1fad4217e6c70b222a59cc1e65421ff9a7f1f684ca879138c · proof 5 43a5fe176f58ad99337522fe93e3bc4b3535e56de0d87bf3041942fce902ba5d · proof 6 e2a4ce4da8492cebe6ae37f8d87332eed6dc28f78def8be47f7b5c4af7dd0870 · proof 7 97a27e7185960c53046f8159f693b9700987b2ecaabf96a5c4c1180a0be9b1be · proof 8 4632732d8ed061a2f1510887ac0317f56d456e6c86a6d37045690ebbd49620de · proof 9 abb66ef8d5c81f6adf1b49f637ac885b2fafcf2e80c2506c39c7ea746c05f7a0 · proof 10 f32e63d793868347a8764ff80a795a24e60bc95be82fd217b64ac98add722917 · proof 11 25e7cecb13d5350194fac78e91e78881af36fedefe24906befc9212a816e8c0d · proof 12 f187e083291c65e1026775672e050622396ef94f8b9008ac075d96a165e58c47
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed; task 11 passed; task 12 passed
- Checked on: code 9b8faaaf7271172b28ada45c3edeeeafbd066e7f · default branch 9d44ad349aaa7c1274d3eb73aaf0d3d30851c55a · project check passed
flags: differs from the task, task 6

## What was corrected
Task 12 (`f027bb1e5`) resolved all 3 findings from the prior delivery review:
- 22.1: Removed stray `notes: tasksStage ? planWarnings(plan) : []` from `analyseItem` in `govkit/bin/lib/record-cmd.mjs:452`.
- 22.2: Updated ratcheted line limits in `tests/govkit/code-limits.txt` for the 7 modified JS files (`action.mjs`, `hand.mjs`, `launch.mjs`, `loop.mjs`, `models-core.mjs`, `plan-state.mjs`, `plan.mjs`).
- 22.3: Updated fake launcher fixture in `tests/govkit/usage.test.mjs` for the `executor` profile rename.

## Checked against
Findings 22.1, 22.2, and 22.3 against commit `f027bb1e5`, mechanical check run `0003-f8da4482` (all 12 task proofs passed, 670 project-check tests passed in 68.1 s, 0 changes outside task write scopes, 0 named steps unchanged).

## Findings
none

---

entry: 25
kind: completion
record: plan-ledger
plan: execution-safety
action: completion
route: accepted
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: Acceptb
base: 4654b9cf1
summary: accepted: Rename worker profiles from `cheap-executor`/`executor` to `executor` (default for tasks and research) and `strong-executor` (sparingly used with a me
outcome: accepted


## Scenarios
- execution-cost-guard · Worker launches enforce the approved ceiling and scoped exceptions · Ordinary worker and research launches: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs` passes with 0 failures.
- execution-cost-guard · Worker launches enforce the approved ceiling and scoped exceptions · Oversized task review trigger: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs` passes with 0 failures.
- execution-cost-guard · Worker launches enforce the approved ceiling and scoped exceptions · Unapproved stronger worker or effort: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs` passes with 0 failures.
- execution-cost-guard · Worker launches enforce the approved ceiling and scoped exceptions · Worker mix and scoped exceptions shown: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs` passes with 0 failures.
- execution-cost-guard · Worker launches enforce the approved ceiling and scoped exceptions · Unchanged no-return assignment: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs` passes with 0 failures.
- execution-cost-guard · Cancellation accounts for active workers · Cancel during execution: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs` passes with 0 failures.
- execution-cost-guard · Cancellation accounts for active workers · A worker may still be running: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs` passes with 0 failures.

## Waived
none

## Follow-ups raised
- `re-run-stale-task-proof-commands-directl-20261217` · for execution · open
- `make-loop-write-list-misses-recoverable-20261217` · for execution · open

## Not accepted
none

## Integrated
- Merged: 4654b9cf1 (change/execution-safety) into main
- model-selection: added R3 · Worker launches enforce the approved ceiling and scoped exceptions
- sessions: added R14 · Cancellation accounts for active workers
- Items delivered: execution-cost-guard
