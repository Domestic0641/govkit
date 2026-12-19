# Intent
Items: verification-hardening-and-research-citations

## Purpose
> Capability supported and practical owner intent.
- execution, model-selection, review, research: Execution loops still block unnecessarily when a cheap worker fails and retries the same weak model or hits a late runtime profile-ceiling refusal, CLI/workflow changes can pass delivery review on mocked tests alone, and research workers can silently omit reports via unremapped or invalid `answers:` IDs and `question` citations.

## Ratings & models
> Rule `ratings`; pre-Gate-0 ratings stay `(first guess)` until firm from Parts affected.
Risk: middle: Changes execution loop retry/escalation, pre-review worker ceiling enforcement, delivery smoke-proof gates, and research citation/append validation
Openness: middle: Clear outcomes with bounded design choices for retry escalation, ceiling preview vs authorization, project-agnostic smoke verification, and research append remapping
Reach: high: Touches execution, model-selection, review, and research across loop, plan, hand-core, deliver, action, record-cmd, and records-core · raised: Touches core gates from task launch through delivery review across many dependent modules
Models: planner=medium.planner, plan-reviewer=medium.reviewer, delivery-reviewer=medium.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
> Plain-word bullets of what becomes true in the owner's terms.
- When a task fails on the cheap executor, the execution loop escalates directly to the strong executor on retry instead of repeating the weak model; pre-review plan checks refuse unscoped out-of-ceiling worker profiles while preserving the first-approval path for proposed scoped exceptions.
- Task delegation guidance uses task-level Reach and Openness (decompose independent seams for `executor`; assign `strong-executor` when tightly coupled or open), backed by a non-blocking mechanical plan-check coupling warning.
- CLI and workflow changes across any govkit project require a declared real, non-mocked end-to-end smoke proof (refusing undeclared changes and unjustified exemptions, including on reused and no-review routes), while retaining the existing >50% + Gate 6 re-review rule; a runnable structural test guards every CLI flag against silent `unknown option` failures.
- Research report submission validates `answers:` against open question IDs, change-scoped append remaps draft positions to persistent question IDs (including across conflict retries), and `Research relied on` rejects any `question` citation so review packets always include cited reports.

## Definition of Done
> Observable outcomes the owner can look at or run.
- A failed cheap-executor task automatically escalates to `strong-executor` on retry without waking the planner, and unscoped out-of-ceiling worker profiles fail at pre-review plan check while proposed scoped exceptions remain approvable and launch-validated.
- Delivery review on CLI/workflow changes enforces a real non-mocked smoke proof (refusing undeclared, mocked-only, stale, failed, or unjustified exemptions), and `tests/govkit/cli-flags.test.mjs` guards every CLI flag with a proven negative witness.
- Research `answers:` remaps draft positions to persistent question IDs on change-scoped append, invalid `answers:` IDs fail submit, and `Research relied on` rejects any `question` citation so fresh review packets contain cited reports.

## Not included
- `govkit measure` host log discovery, active model pricing, and completion `## ROI metrics` (split per owner decision to follow-up `plan-and-build-govkit-measure-host-log-d-20261219` so log attribution, verified model rates, and ROI definitions can be planned with the strategy layer).
- Mandatory independent re-review on every substantive finding (owner approved keeping the existing >50% + Gate 6 re-review rule).
- Execution loop session/terminal cleanup or lean task packets (already merged in `loop-hygiene-and-lean-packets`).
- Compact owner asks, sequence saving, or visual explorer (`owner-ux-and-visual-explorer`).
- Squash-merge on completion or archiving plans to a private records remote (`clean-history-and-private-records`).

## Depends on
> "none", or `- <id>: <reason>` for each item that must be delivered first.
- none

## Capability deltas
> Added, changed, or removed requirements with scenarios per capability, or `No requirement changes: <why>`.
- execution: No requirement changes: escalating directly from `executor` to `strong-executor` on failure and rejecting unscoped out-of-ceiling task profiles at pre-review check reinforce existing `execution` R7 (*Worker tasks run through a serial, code-owned execution loop*) and `model-selection` R3 (*Worker launches enforce the approved ceiling and scoped exceptions*).
- model-selection: No requirement changes: adding task-level Reach/Openness delegation guidance and a non-blocking coupling warning refine existing `model-selection` R2 (*The ratings pick each role's profile*) and R3 without changing who chooses models or ceilings.
- review: No requirement changes: requiring declared real non-mocked smoke verification on CLI/workflow changes and structural CLI flag guards reinforce existing `review` R4, R5, and R10 while keeping the existing >50% + Gate 6 re-review rule.
- research: No requirement changes: remapping change-scoped `answers:` on append, validating against open question IDs, and refusing `question` citations in `Research relied on` enforce existing `research` R2 and `review` R5.

## Actions that need a yes
> Always-ask actions (rule `always` + project rules): what, where, why; or `- none: <why>`.
- none: none known at intent

## Follow-ups taken up
> Each follow-up this change answers, by id, or "none".
- require-a-real-non-mocked-end-to-end-smo-20261217
- validate-research-answers-against-open-q-20261217
- improve-govkit-bin-lib-hand-mjs-research-20261214
- add-a-structural-test-in-tests-govkit-or-20261215
- on-retry-move-up-a-profile-tier-instead-20261214

> Any section may be answered "not applicable: <why>".
# Plan

## Executive summary
- Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce pre-review worker ceilings in `plan.mjs` / `action.mjs` / `record-cmd.mjs` (preserving the first-approval path for proposed scoped exceptions while reusing `hand-core.mjs`'s exact hash/tuple launch validation), and add a non-blocking coupling warning for `executor` tasks with 4+ files across 2+ directories.
- Enforce a project-agnostic real, non-mocked smoke proof contract in `deliver-core.mjs` / `deliver.mjs` (configurable `review.smoke_paths`, `Smoke:` declaration bound to task proof, refusing undeclared CLI changes, unjustified exemptions, and mocked-only/stale/failed/no-review bypasses) plus a runnable CLI flag structural guard in `tests/govkit/cli-flags.test.mjs`.
- Fix change-scoped research append remapping (`action.mjs` / `records-core.mjs`) so draft positions `1..N` resolve to persistent question IDs even across conflict retries, validate `answers:` against open questions on submit, and reject any `question` citation in `Research relied on` so `hand.mjs` review packets always include cited reports.
- Separate all final wording edits (`ratings.md`, `delivery-review.md`, `hand-over.md`, `text-limits.txt`) into a dedicated judgment task (`medium.planner`, scoped in `## Execution exceptions`) and verify this change itself with a real non-mocked isolated CLI smoke run.
- Split `govkit measure` log discovery/pricing and completion `## ROI metrics` to follow-up `plan-and-build-govkit-measure-host-log-d-20261219` per owner decision.

## Smoke
`node --test tests/govkit/cli-smoke.test.mjs` (Task 8): invokes candidate `node govkit/bin/govkit.mjs` in an isolated temp git repo with no mocks, asserting (a) `Research relied on` rejects a `question` citation with non-zero exit and diagnostic naming the question entry, (b) `plan written --check` enforces the worker ceiling and emits the coupling warning on a 4-file/2-dir `executor` task, and (c) temp dir is removed on exit.

## Decisions

### Direct escalation on `executor` failure
- **Choice:** Set `retries: 0` on `executor` command-proof policy in `govkit/bin/lib/loop.mjs` so `executor` escalates directly to `strong-executor` on first proof failure, while keeping `strong-executor`'s 1 bounded retry and all timeout, non-transient no-return, identical-failure, and recovery guards.
- **Why:** Retrying the same weak model wastes a full worker turn on the same failure; `strong-executor` has no higher worker tier so keeping its 1 bounded retry preserves recovery.
- **Rejected:** Removing retries on `strong-executor` too (would wake the planner on transient proof slips).

### Pre-review worker ceiling: preview/ask vs committed authorization, plus coupling heuristic
- **Choice:** Reuse `hand-core.mjs:537-583` / `hand.mjs:329-345` resolved-tuple and exception-hash validation boundary. In `checkPlan` (called by both `action.mjs` and `record-cmd.mjs`), distinguish preview/ask (`forAsk` / pre-approval): refuse any handed (`Where: a worker`) task exceeding the resolved worker ceiling when it has **no** matching scoped `## Execution exceptions` entry; allow a *proposed* scoped exception during `forAsk` so the owner can review and approve it; and at post-approval/dispatch verify exact committed task, exception hash, and resolved `(provider, model, effort)` tuple. Emit a non-blocking heuristic warning when an `executor` task lists 4+ `Write:` files across 2+ directories (observed in `#432` across 20 plans: 0/52 blocks below vs 3/57 at/above; heuristic only, not a causal cutoff).
- **Why:** Prevents unscoped out-of-ceiling profiles from reaching plan review without blocking the first-approval path required by `model-selection` R3, and keeps one validation owner (`hand-core.mjs`).
- **Rejected:** Blanket refusal of proposed exceptions during `forAsk` (blocks proposing exceptions) or duplicating a weaker launch check in `plan.mjs`.

### Project-agnostic non-mocked smoke proof contract
- **Choice:** Identify CLI/workflow changes via configurable `review.smoke_paths` in `govkit.yaml` (defaulting to `bin/`, `cli/`, `govkit/bin/`, `govkit/cards/`, `govkit/rules/`). Require a `## Smoke` section in `# Plan` (bound to a task's `Proof:` command + expected observable output, or `not applicable: <reason>` ONLY when no applicable path is touched). In `deliver-core.mjs` / `deliver.mjs`, refuse delivery pass on applicable changes when `## Smoke` is missing, unjustified (`not applicable` on an applicable path), stale, failed, or bound to an unrelated/mocked-only proof, and force review of the real changed path even when Gate 6 would otherwise skip review (`mode: 'none'`). Reviewer judges semantically (`delivery-review.md`) whether the command genuinely exercises the real changed path without mocks.
- **Why:** Closes the undeclared-smoke, unjustified-exemption, reused-stale, and no-review loopholes across any govkit project while keeping semantic non-mock judgment with the reviewer.
- **Rejected:** Checking only when a smoke proof happens to be declared, or allowing any `not applicable` string on applicable CLI paths.

### Change-scoped research `answers:` remapping and explicit `report`/`note` citations
- **Choice:** At change-scoped append to `records:research.md` (`action.mjs:1587-1604` + `records-core.mjs:284-294`), resolve draft-position `answers: 1..N` to the newly allocated persistent question IDs on every append attempt (revalidating against the latest ledger on conflict retry), preserve explicitly supplied persistent open-question IDs, and reject collisions or non-open/non-question IDs on submit (`record-cmd.mjs`). In `plan.mjs`, reject citing **any** `question` entry (answered or unanswered) in `Research relied on` so plans cite `report`/`note` entries explicitly and `hand.mjs` always includes them in fresh review packets.
- **Why:** Fixes the root-cause append bug observed in this plan's own commit (`answers: 1..6` never remapped to `#420..#425`) and prevents silent report omission in `hand.mjs`.
- **Rejected:** Accepting draft positions at submit without remapping at append, or allowing answered `question` citations in `Research relied on`.

### Split `measure` / ROI metrics and separate wording judgment
- **Choice:** Per owner decision ("1 - agree do a first. Then b can be planned properly"), move `govkit measure` log discovery/pricing and completion `## ROI metrics` to follow-up `plan-and-build-govkit-measure-host-log-d-20261219`. Place final wording for `ratings.md`, `delivery-review.md`, `hand-over.md`, and `text-limits.txt` in dedicated judgment Task 7 (`medium.planner`, scoped in `## Execution exceptions`).
- **Why:** Keeps this change bounded and provable now, while giving `measure`/ROI dedicated research aligned with the strategy layer.
- **Rejected:** Guessing unverified model rates and global log attribution inside this change.

## Simpler alternatives considered
- Changing only `loop-core.mjs` defaults: rejected because `loop.mjs` overrides the execution policy at runtime.
- Keeping `Research relied on` range-only (`1..count`): rejected because citing a `question` entry causes `hand.mjs` to omit the answering report.

## Risks and assumptions
- Assumes: `review.smoke_paths` defaults cover standard CLI/workflow entrypoints and projects with custom layouts configure `review.smoke_paths` in `govkit.yaml` (checked: `govkit.yaml` settings loader).
- Risk: Research reports `#429` and `#430` stopped at budget (leaving full historical profile reconstruction and exhaustive append call-graph tracing unverified in those reports) → `#432` supplies the reproducible 20-plan audit and outside-practice check, and `measure`/ROI reports `#428` and `#431` are deferred with follow-up `plan-and-build-govkit-measure-host-log-d-20261219`.
- Risk: Zero-headroom kit-text files (`govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`) could exceed `govkit/text-limits.txt` → Task 7 applies the exact cuts in `## Kit text proof` and verifies with `node govkit/bin/text-limits.mjs`.

## How each scenario is shown
not applicable: no requirements or scenarios are added, changed, or removed.

## Execution exceptions
- Task 7 uses `medium.planner` (`antigravity · gemini-4-neon · low`) for final wording of `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, and `govkit/docs/hand-over.md` per `AGENTS.md` (judgment tier slot required for cards, rules, and documentation wording; bounded to Task 7 only, 1 attempt).

## Actions that need a yes
- none: host `~/.config/govkit/model-roles.yaml` update was separately approved and applied; all remaining edits stay on `change/verification-hardening-and-research-citations`.

## Not included
- `govkit measure` host log discovery, active model pricing, and completion `## ROI metrics` (deferred to follow-up `plan-and-build-govkit-measure-host-log-d-20261219`).
- Mandatory independent re-review on every substantive finding (owner approved keeping the existing >50% + Gate 6 re-review rule).
- Execution loop session/terminal cleanup or lean task packets (already merged in `loop-hygiene-and-lean-packets`).
- Compact owner asks, sequence saving, or visual explorer (`owner-ux-and-visual-explorer`).
- Squash-merge on completion or archiving plans to a private records remote (`clean-history-and-private-records`).

## Parts affected
- `govkit/bin/lib/loop.mjs`: set `retries: 0` on `executor` command-proof policy · used by: execution loop
- `govkit/bin/lib/loop-core.mjs`: update escalation text for direct `executor` -> `strong-executor` escalation · used by: `loop.mjs`
- `govkit/bin/lib/hand-core.mjs`: share resolved-tuple and exception-hash validation helper for pre-review and launch · used by: `hand.mjs`, `plan.mjs`
- `govkit/bin/lib/plan.mjs`: parse `## Smoke`, enforce pre-review worker ceiling (distinguishing `forAsk` proposed exceptions from unscoped profiles), emit heuristic coupling warning (4+ files / 2+ dirs on `executor`), and reject any `question` entry in `Research relied on` · used by: `action.mjs`, `record-cmd.mjs`
- `govkit/bin/lib/record-cmd.mjs`: pass ceiling/preview context to `checkPlan` and validate research report `answers:` against open `question` IDs on submit · used by: `govkit record submit`
- `govkit/bin/lib/action.mjs`: pass ceiling/`forAsk`/approval context and research entry metadata into `checkPlan`, and remap change-scoped `answers:` draft positions to persistent question IDs on append/retry (`1587–1604`) · used by: `govkit.mjs`
- `govkit/bin/lib/records-core.mjs`: add pure `answers:` validation and change-scoped append remapping helper (`284–294`) · used by: `record-cmd.mjs`, `action.mjs`
- `govkit/bin/lib/deliver-core.mjs`: enforce project-agnostic `## Smoke` contract (applicable path detection via `review.smoke_paths`, refusing undeclared/unjustified/stale/failed/no-review bypasses) · used by: `deliver.mjs`, `action.mjs`
- `govkit/bin/lib/deliver.mjs`: pass changed paths, `review.smoke_paths`, `## Smoke` declaration, and observed proof state into `deliver-core.mjs` · used by: `action.mjs`
- `govkit/rules/ratings.md`: apply exact Reach + Openness task delegation/decomposition wording and cuts (≤ 2537 B) · used by: planning and plan-review
- `govkit/cards/delivery-review.md`: apply exact semantic smoke-judgment wording and cuts (≤ 2735 B) · used by: delivery reviewers
- `govkit/docs/hand-over.md`: update retry/escalation prose to match direct escalation · used by: maintainers and owners
- `govkit/text-limits.txt`: lower exact byte ceilings if trimmed kit-text files shrink (no raises) · used by: `node govkit/bin/text-limits.mjs`
- `new: tests/govkit/cli-flags.test.mjs`: runnable structural test guarding every `allowed` and `FOLLOW` flag in `govkit.mjs` against `VALUE`/`SWITCH` with a negative witness · used by: fast test suite
- `new: tests/govkit/cli-smoke.test.mjs`: real non-mocked isolated CLI smoke test invoking candidate `govkit/bin/govkit.mjs` in a temp git repo and asserting changed diagnostic output and exit codes · used by: fast test suite and `## Smoke` proof
- `tests/govkit/loop.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/research-standalone.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`: focused unit and integration tests · used by: test suite
- Evidence read: research reports `#426`, `#427`, `#429` (stopped at budget), `#430` (stopped at budget); research note `#432` (reproducible 20-plan audit + outside-practice check); `capabilities/review.md`; `govkit/rules/ratings.md`; `govkit/cards/delivery-review.md`; `govkit/text-limits.txt`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Execution loop | `govkit/bin/lib/loop.mjs`, `loop-core.mjs` | `executor` escalates directly to `strong-executor` on first proof failure (`retries: 0`) |
| Pre-review ceiling & coupling | `govkit/bin/lib/hand-core.mjs`, `plan.mjs`, `action.mjs`, `record-cmd.mjs` | Reuse `hand-core.mjs` ceiling/exception boundary; allow proposed exceptions on `forAsk`, refuse unscoped/unapproved; warn on 4+ files / 2+ dirs `executor` |
| Smoke verification | `govkit/bin/lib/deliver-core.mjs`, `deliver.mjs`, `plan.mjs` | `## Smoke` declaration + `review.smoke_paths`; refuse undeclared, unjustified, stale, failed, or no-review bypasses |
| CLI flags | `new: tests/govkit/cli-flags.test.mjs` | Runnable structural guard with negative witness verifying every `allowed` and `FOLLOW` flag is in `VALUE` or `SWITCH` |
| Research append & citations | `govkit/bin/lib/records-core.mjs`, `record-cmd.mjs`, `action.mjs`, `plan.mjs` | Remap draft-position `answers:` to persistent IDs on change-scoped append/retry; validate open questions on submit; reject any `question` in `Research relied on` |
| Final wording & CLI smoke | `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/docs/hand-over.md`, `govkit/text-limits.txt` | Exact kit-text cuts/additions (≤ current limits) and real isolated CLI smoke run |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/ratings.md` | remove | Work that adds, changes or removes a requirement is rated by the same questions as any other work, asked of what that requirement governs. | `ratings` rule `## The three ratings` | Redundant with Summary ("Every piece of work that changes the project"); frees 137 B |
| `govkit/rules/ratings.md` | remove | A fresh reviewer receives the work and its evidence, without the author's summary. | `ratings` rule `## The three ratings` | Already stated in `capabilities/review.md` R5 and `plan-review.md`; frees 82 B |
| `govkit/rules/ratings.md` | remove | A profile is a model and an effort. See `govkit models`. Default tasks to `executor`; use `strong-executor` only with a stated reason. | `ratings` rule `## Who runs on what` | Replaced by the 3 Reach/Openness sentences below; frees 134 B |
| `govkit/rules/ratings.md` | add | A profile is a model and effort (`govkit models`). | `ratings` rule `## Who runs on what` | Preserves profile definition concisely |
| `govkit/rules/ratings.md` | add | Default tasks to `executor` when reach and openness are low (1–3 files in one seam, well-specified transform or test). | `ratings` rule `## Who runs on what` | Code cannot judge task openness; guides planner decomposition |
| `govkit/rules/ratings.md` | add | When a task spans 4+ files, crosses seams, or has open design choices, split it for `executor` or assign `strong-executor` with a reason. | `ratings` rule `## Who runs on what` | Code cannot decide how to decompose seams or weigh design openness |
| `govkit/cards/delivery-review.md` | remove | Compare the actions the evidence says were taken (its section "Actions that needed a yes") with the tasks' "Actions:" lines, the plan's section "Actions that need a yes" and the owner's later yes on the ledger's lines; one that none of them covers is a finding. | `delivery-review` card step 4 `actions-match` | Replaced by tighter sentence below; frees 264 B |
| `govkit/cards/delivery-review.md` | add | Compare actions taken in evidence against planned Actions and owner approvals; any uncovered action is a finding. | `delivery-review` card step 4 `actions-match` | Preserves action-matching judgment in fewer bytes |
| `govkit/cards/delivery-review.md` | add | When a change affects CLI or workflow behaviour, judge whether the smoke proof genuinely exercises the real changed path without mocks. | `delivery-review` card step 7 `criteria-shown` | Mechanical checks verify presence/freshness only; code cannot semantically judge whether a command avoids mocks |

## Research relied on
- `#426`: Mapped loop retry/escalation policy (`loop.mjs`, `loop-core.mjs`), plan-time profile checks, `ratings.md` byte limits, and follow-up `on-retry-move-up-a-profile-tier-instead-20261214`.
- `#427`: Mapped delivery smoke-check seams, CLI option registries (`govkit.mjs`), research citation seams, and four taken-up follow-ups.
- `#429`: Mapped `plan.mjs` `checkPlan` + `models-core.mjs:exceedsWorkerCeiling` seams and `ratings.md` byte-trimming candidates (stopped at budget; historical audit completed in `#432`).
- `#430`: Designed project-agnostic smoke proof via existing proof/reuse machinery and traced `answers:` draft-position vs standalone remapping (stopped at budget; append seam verified in plan review entry 5).
- `#432`: Reproducible 20-plan (172-task) audit (heuristic only: 0/52 blocks at 1–3 files vs 3/57 at 4+ files across 2+ dirs), brief outside-practice check on task coupling and non-mocked CLI smoke testing, and stopped-report disclosure.

## Tasks

### Tests
- Direct `executor` -> `strong-executor` escalation on first proof failure · prevents wasted weak-model retries · `tests/govkit/loop.test.mjs` and `tests/govkit-slow/loop-hand.test.mjs` · Task 1
- Pre-review ceiling (proposed exception allowed on `forAsk`, unscoped profile refused, stale/changed scope and unapproved dispatch refused) and 4+ file / 2+ dir `executor` coupling warning · preserves first-approval path while catching invalid/coupled profiles early · `tests/govkit/plan.test.mjs` · Task 2
- Project-agnostic `## Smoke` gate (undeclared CLI refused, non-CLI not blocked, unjustified exemption, mocked-only/unrelated/stale/failed and no-review bypasses refused, passing current accepted) · closes all smoke bypasses · `tests/govkit-slow/deliver.test.mjs` and `tests/govkit-slow/delivery-gates.test.mjs` · Task 3
- Runnable CLI flag registry guard with negative witness catching omitted conditional `allowed` and `FOLLOW` flags · prevents silent `unknown option` regressions · `tests/govkit/cli-flags.test.mjs` · Task 4
- Change-scoped `answers:` draft-position remapping across conflict retries and open-question validation on submit · fixes `answers: 1..N` append bug · `tests/govkit/record.test.mjs` and `tests/govkit/research-standalone.test.mjs` · Task 5
- `Research relied on` refusal of any `question` entry and verification of fresh review packet contents · prevents silent report omission in `hand.mjs` · `tests/govkit/plan.test.mjs` and `tests/govkit-slow/hand-packets.test.mjs` · Task 6
- Real non-mocked isolated CLI smoke run of `node govkit/bin/govkit.mjs` asserting changed diagnostic output and exit codes · proves this CLI change itself without mocks · `tests/govkit/cli-smoke.test.mjs` · Task 8

### Documentation
- `govkit/docs/hand-over.md` · maintainers and owners · policy/behaviour · update execution loop retry/escalation description to direct `executor` -> `strong-executor` escalation · Task 7

### 1. Direct executor-to-strong-executor retry escalation
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/loop-core.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/loop.mjs`: set `retries: 0` on `executor` command-proof policy so `executor` escalates directly to `strong-executor` on first proof failure while preserving `strong-executor`'s 1 retry and all timeout/no-return/repeated-failure/recovery guards.
- 1.2 `govkit/bin/lib/loop-core.mjs`: update escalation message text (`:636`) for direct `executor` -> `strong-executor` escalation.
- 1.3 `tests/govkit/loop.test.mjs`: prove `executor` escalates on first failure without repeating `executor` and `strong-executor` keeps its retry.
- 1.4 `tests/govkit-slow/loop-hand.test.mjs`: update loop hand integration pins for direct escalation.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: crosses loop policy, core text, and fast/slow test pins

### 2. Pre-review worker ceiling (reusing hand-core boundary) and heuristic coupling warning
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/hand-core.mjs`: export shared ceiling/exception-scope check (`:537-583`) so pre-review and launch share one validation owner (verifying exact task, exception hash, and resolved tuple on committed authorization, and matching scoped exception shape on preview/`forAsk`).
- 2.2 `govkit/bin/lib/action.mjs`: pass resolved worker ceiling, `forAsk` preview flag, and recorded approval/exception-hash context into `checkPlan` at `:1433,1929` callers only.
- 2.3 `govkit/bin/lib/record-cmd.mjs`: pass the same resolved worker ceiling and approval context into `checkPlan` at `:561` caller only.
- 2.4 `govkit/bin/lib/plan.mjs`: in `checkPlan` task loop (`:1139-1180`) only, refuse unscoped out-of-ceiling handed tasks, allow proposed scoped exceptions on `forAsk`, require committed hash/tuple match after approval, allow `Where: here` judgment tasks, and emit a non-blocking heuristic warning when an `executor` task lists 4+ `Write:` files across 2+ directories.
- 2.5 `tests/govkit/plan.test.mjs`: prove first-approval `forAsk` allows a proposed scoped exception, unscoped out-of-ceiling fails pre-review, stale/changed scope or unapproved dispatch fails authorization, `Where: here` passes, and a 4+ file / 2+ dir `executor` task emits the coupling warning.
Proof: `node --test tests/govkit/plan.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: shares hand-core exception/ceiling boundary across action, record-cmd, and plan

### 3. Project-agnostic `## Smoke` verification gate in delivery review
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `capabilities/review.md`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/plan.mjs`: in the section parser only, parse `## Smoke` declaration (bound smoke command/task proof or `not applicable: <reason>`).
- 3.2 `govkit/bin/lib/deliver-core.mjs`: in `freshDecision` and readiness checks, detect applicable CLI/workflow paths via `review.smoke_paths` (default `bin/`, `cli/`, `govkit/bin/`, `govkit/cards/`, `govkit/rules/`); refuse delivery pass on applicable changes when `## Smoke` is missing, unjustified (`not applicable` on an applicable path), stale, failed, or bound to an unrelated/mocked-only proof; require review of the real changed path even when Gate 6 would otherwise return `mode: 'none'`.
- 3.3 `govkit/bin/lib/deliver.mjs`: in `:815-846` readiness/review facts only, pass changed paths, `review.smoke_paths`, `## Smoke` declaration, and observed/reused proof state into `deliver-core.mjs`.
- 3.4 `tests/govkit-slow/deliver.test.mjs`: prove undeclared CLI change refused, non-CLI change not blocked, unjustified exemption/stale/failed/mocked-only bypasses refused, and passing current (or valid reused) smoke evidence accepted.
- 3.5 `tests/govkit-slow/delivery-gates.test.mjs`: prove no-review (`mode: 'none'`) and reused-check routes cannot bypass smoke verification on applicable CLI/workflow paths.
Proof: `node --test tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: enforces smoke contract across plan parser, deliver-core, deliver, and slow gate tests

### 4. Runnable structural CLI flag registry guard with negative witness
Realizes: verification-hardening-and-research-citations
Write: `new: tests/govkit/cli-flags.test.mjs`
Read: `govkit/bin/govkit.mjs`
Verify: command
Actions: none
- 4.1 `new: tests/govkit/cli-flags.test.mjs`: add a runnable structural-contract test verifying every option in `allowed` (across all command branches) and `FOLLOW` in `govkit/bin/govkit.mjs` is registered in `VALUE` or `SWITCH`, plus a negative-witness test proving the validator fails when a conditional `allowed` or `FOLLOW` option is omitted from `VALUE`/`SWITCH`.
Proof: `node --test tests/govkit/cli-flags.test.mjs` passes with 0 failures (including negative witness).
Where: a worker

### 5. Change-scoped research `answers:` append remapping and submit validation
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/research-standalone.test.mjs`
Read: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/research-core.mjs`, `govkit/bin/lib/research-store.mjs`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/records-core.mjs`: in `:237-294` validation and append helpers only, add pure helpers to (a) validate `answers:` against open `question` entry IDs (distinguishing draft positions from explicit persistent IDs and rejecting collisions/non-questions/already-answered IDs) and (b) remap draft-position `answers:` to newly allocated persistent question IDs during append.
- 5.2 `govkit/bin/lib/record-cmd.mjs`: in `:272-273,376` submit seam only, invoke `answers:` validation on research report submit while preserving standalone remapping.
- 5.3 `govkit/bin/lib/action.mjs`: in `:1587-1604` change-scoped append/retry loop only, remap draft-position `answers:` to persistent question IDs on each append attempt, revalidating against the latest `records:research.md` on conflict retry.
- 5.4 `tests/govkit/record.test.mjs`: prove invalid/non-question/already-answered `answers:` fail submit and change-scoped append remaps `answers: 1..N` to persistent question IDs even after a concurrent append.
- 5.5 `tests/govkit/research-standalone.test.mjs`: verify standalone research remapping stays green with `answers:` validation enabled.
Proof: `node --test tests/govkit/record.test.mjs tests/govkit/research-standalone.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: fixes change-scoped append remapping across action, records-core, and record-cmd

### 6. `Research relied on` explicit report/note citation guard and review packet proof
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`
Read: `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/action.mjs`: in `:1916-1929` `researchCount` seam only, pass research entry metadata (`entry`, `kind`, `answered`) instead of only an integer count into `checkPlan`.
- 6.2 `govkit/bin/lib/plan.mjs`: in `checkPlan` citation seam (`:1124-1128`) only, reject citing any `question` entry (answered or unanswered) in `Research relied on`, requiring explicit `report` or `note` citations.
- 6.3 `tests/govkit/plan.test.mjs`: prove citing either an unanswered or answered `question` fails plan check while citing a `report` or `note` passes.
- 6.4 `tests/govkit-slow/hand-packets.test.mjs`: prove a fresh review packet built by `hand.mjs` includes the cited report's content.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit-slow/hand-packets.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: updates action-to-plan citation metadata contract and verifies fresh review packet contents

### 7. Final kit-text/doc wording and isolated non-mocked CLI smoke proof
Realizes: verification-hardening-and-research-citations
Write: `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/docs/hand-over.md`, `govkit/text-limits.txt`
Read: `govkit/docs/placement.md`
Verify: command
Actions: none
- 7.1 `govkit/rules/ratings.md`: apply the exact cuts and 3 Reach/Openness delegation sentences in `## Kit text proof` (≤ 2537 bytes).
- 7.2 `govkit/cards/delivery-review.md`: apply the exact cut in step 4 and semantic smoke-judgment sentence in step 7 per `## Kit text proof` (≤ 2735 bytes).
- 7.3 `govkit/docs/hand-over.md`: update retry/escalation prose to match direct `executor` -> `strong-executor` escalation.
- 7.4 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` if bytes decreased; raise no limit.
Proof: `node govkit/bin/text-limits.mjs` passes with 0 errors.
Where: a worker
Profile: medium.planner: final wording for kit rule, card, and documentation (scoped in Execution exceptions)

### 8. Real non-mocked isolated CLI smoke proof for this change
Realizes: verification-hardening-and-research-citations
Write: `new: tests/govkit/cli-smoke.test.mjs`
Read: `govkit/bin/govkit.mjs`
Verify: command
Actions: none
- 8.1 `new: tests/govkit/cli-smoke.test.mjs`: invoke candidate `node govkit/bin/govkit.mjs` in an isolated temp git repo (no mocks), asserting observable changed exit codes and diagnostics for (a) refusing a `question` citation in `Research relied on` and (b) pre-review worker ceiling refusal and 4-file/2-dir `executor` coupling warning, cleaning up the temp dir in `finally`.
Proof: `node --test tests/govkit/cli-smoke.test.mjs` passes with 0 failures.
Where: a worker
