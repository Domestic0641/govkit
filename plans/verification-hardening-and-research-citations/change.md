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
- `govkit/bin/lib/models-core.mjs`: share pure resolved-ceiling and exception-matching helper (no `plan` -> `hand-core` cycle) · used by: `hand.mjs`, `hand-core.mjs`, `plan.mjs`
- `govkit/bin/lib/hand-core.mjs`: accept the plan's actual `## Execution exceptions` syntax (`:523-583`) and share exception-hash verification · used by: `hand.mjs`, `action.mjs`
- `govkit/bin/lib/plan.mjs`: parse `## Smoke`, update `checkPlan` (`:1036`) and `planWarnings` (`:1022`) for pre-review worker ceiling (distinguishing `forAsk` / `reviewFirst` / `record submit` / committed launch) and non-blocking heuristic coupling warning (4+ files / 2+ dirs on `executor`), and reject any `question` entry in `Research relied on` · used by: `action.mjs`, `record-cmd.mjs`
- `govkit/bin/lib/record-cmd.mjs`: pass ceiling/preview context to `checkPlan` (`:561`) and `planWarnings` (`:580`), and validate research report `answers:` against open `question` IDs on submit · used by: `govkit record submit`
- `govkit/bin/lib/action.mjs`: pass ceiling/`forAsk`/approval context (`:1433,1929,1951`) and research entry metadata (`:1916-1929`) into `checkPlan`/`planWarnings`, and remap both `answers:` draft positions and projected `Research relied on` citations on change-scoped append/retry (`:1587-1604`) · used by: `govkit.mjs`
- `govkit/bin/lib/records-core.mjs`: add pure `answers:` validation and change-scoped append remapping helper (`:237-294`) · used by: `record-cmd.mjs`, `action.mjs`
- `govkit/bin/lib/config.mjs`: accept and validate `review.smoke_paths` in trusted `govkit.yaml` (`:120-126`) with defaults and refusal of malformed or weaker branch settings · used by: `deliver.mjs`, `advance.mjs`
- `govkit/bin/lib/gates-core.mjs`: enforce `## Smoke` requirement in Gate 6 verification decision shared with `advance.mjs` (preventing `reviewerMode: 'none'` bypass on applicable CLI/workflow paths and invalidating reused review evidence when smoke binding changes) · used by: `deliver-core.mjs`, `advance.mjs`
- `govkit/bin/lib/advance.mjs`: pass trusted `review.smoke_paths`, changed paths, `## Smoke` declaration, and current smoke proof binding into Gate 6 (`:113-127,240,369-381`) · used by: `govkit advance`
- `govkit/bin/lib/deliver-core.mjs`: enforce project-agnostic `## Smoke` contract in `freshDecision` and readiness checks · used by: `deliver.mjs`, `action.mjs`
- `govkit/bin/lib/deliver.mjs`: pass changed paths, trusted `review.smoke_paths`, `## Smoke` declaration, and observed proof state into `deliver-core.mjs` · used by: `action.mjs`
- `govkit/rules/ratings.md`: apply exact Reach + Openness task delegation/decomposition wording and cuts (≤ 2537 B) · used by: planning and plan-review
- `govkit/cards/delivery-review.md`: apply exact semantic smoke-judgment wording and cuts (≤ 2735 B) · used by: delivery reviewers
- `govkit/docs/hand-over.md`: update retry/escalation prose to match direct escalation · used by: maintainers and owners
- `govkit/docs/action-command.md`: document `review.smoke_paths` configuration and `## Smoke` declaration/binding format for project owners and planners · used by: project owners and planners
- `govkit/text-limits.txt`: lower exact byte ceilings if trimmed kit-text files shrink (no raises) · used by: `node govkit/bin/text-limits.mjs`
- `govkit/start-limits.txt`: lower exact start-output byte ceiling (`start delivery-review whole`) when `text-limits.mjs --lower` runs (no raises) · used by: `node govkit/bin/text-limits.mjs`
- `new: tests/govkit/cli-flags.test.mjs`: runnable structural test guarding every `allowed` and `FOLLOW` flag in `govkit.mjs` against `VALUE`/`SWITCH` with a negative witness · used by: fast test suite
- `new: tests/govkit/cli-smoke.test.mjs`: real non-mocked isolated CLI smoke verification invoking candidate `govkit/bin/govkit.mjs` in a temp git repo and asserting changed diagnostic output and exit codes · used by: fast test suite and `## Smoke` proof
- `new: tests/govkit/config.test.mjs`: unit tests for `review.smoke_paths` defaults, custom paths, malformed settings, and refusal of weaker branch settings · used by: fast test suite
- `new: tests/govkit/advance-smoke.test.mjs`: standalone fast smoke tests for `advance` CLI edit gating (moved out of `tests/govkit/advance.test.mjs` so `advance.test.mjs` stays untouched at `main`) · used by: fast test suite
- `tests/govkit/loop.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/execution-exceptions.test.mjs`, `tests/govkit/gates-core.test.mjs`, `tests/govkit/advance.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/research-standalone.test.mjs`, `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`: focused unit and integration tests · used by: test suite
- Evidence read: research reports `#426`, `#427`, `#429` (stopped at budget), `#430` (stopped at budget); research note `#432` (reproducible 20-plan audit + outside-practice check); `capabilities/review.md`; `govkit/rules/ratings.md`; `govkit/cards/delivery-review.md`; `govkit/text-limits.txt`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Execution loop | `govkit/bin/lib/loop.mjs`, `loop-core.mjs` | `executor` escalates directly to `strong-executor` on first proof failure (`retries: 0`) |
| Pre-review ceiling & coupling | `govkit/bin/lib/models-core.mjs`, `hand-core.mjs`, `plan.mjs`, `action.mjs`, `record-cmd.mjs` | Share pure ceiling/exception helper without cycle; support `forAsk` vs `reviewFirst` vs committed launch; warn via `planWarnings` on 4+ files / 2+ dirs `executor` |
| Smoke verification | `govkit/bin/lib/config.mjs`, `gates-core.mjs`, `advance.mjs`, `deliver-core.mjs`, `deliver.mjs`, `plan.mjs` | Trusted `review.smoke_paths` + `## Smoke` enforced in Gate 6, `advance`, and `deliver-core` |
| CLI flags | `new: tests/govkit/cli-flags.test.mjs` | Runnable structural guard with negative witness verifying every `allowed` and `FOLLOW` flag is in `VALUE` or `SWITCH` |
| Research append & citations | `govkit/bin/lib/records-core.mjs`, `record-cmd.mjs`, `action.mjs`, `plan.mjs` | Remap draft-position `answers:` and protect projected `Research relied on` citations on change-scoped append/retry; reject any `question` citation |
| Final wording & CLI smoke | `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/docs/hand-over.md`, `govkit/docs/action-command.md`, `govkit/text-limits.txt`, `new: tests/govkit/cli-smoke.test.mjs` | Exact kit-text cuts/additions (≤ current limits), user smoke docs, and real isolated CLI smoke verification |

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
- Pre-review ceiling (record submit, review-before-approval, first ask, changed scope, committed launch using actual exception syntax) and separate `planWarnings` coupling warning on a valid plan · preserves first-approval path while catching invalid/coupled profiles early · `tests/govkit/plan.test.mjs` and `tests/govkit/execution-exceptions.test.mjs` · Task 2
- Trusted `review.smoke_paths` settings (defaults, custom paths, malformed settings, refusal of weaker branch settings) and project-agnostic `## Smoke` gate shared across `gates-core.mjs`, `advance.mjs`, and `deliver-core.mjs` (undeclared CLI refused, non-CLI allowed, small in-context CLI edit via `advance` with `reviewerMode: 'none'` blocked, reused review invalidated on changed smoke binding, passing current accepted) · closes all smoke bypasses · `tests/govkit/config.test.mjs`, `tests/govkit/gates-core.test.mjs`, `tests/govkit/advance.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, and `tests/govkit-slow/delivery-gates.test.mjs` · Task 3
- Runnable CLI flag registry guard with negative witness catching omitted conditional `allowed` and `FOLLOW` flags · prevents silent `unknown option` regressions · `tests/govkit/cli-flags.test.mjs` · Task 4
- Change-scoped `answers:` draft-position remapping and projected `Research relied on` citation protection across conflict retries, plus open-question validation on submit · fixes `answers: 1..N` append bug and competing-entry citation hijacking · `tests/govkit/record.test.mjs`, `tests/govkit/research-standalone.test.mjs`, and `tests/govkit-slow/action-intent.test.mjs` · Task 5
- `Research relied on` refusal of any `question` entry and verification that a fresh review packet contains the intended report even after a competing append · prevents silent report omission in `hand.mjs` · `tests/govkit/plan.test.mjs` and `tests/govkit-slow/hand-packets.test.mjs` · Task 6
- Final real non-mocked isolated CLI smoke verification invoking candidate `node govkit/bin/govkit.mjs` in a temp git repo asserting observable changed diagnostics and exit codes · verifies this CLI change end-to-end without mocks · `tests/govkit/cli-smoke.test.mjs` · Task 8

### Documentation
- `govkit/docs/hand-over.md` · maintainers and owners · policy/behaviour · update execution loop retry/escalation description to direct `executor` -> `strong-executor` escalation · Task 7
- `govkit/docs/action-command.md` · project owners and planners · user guidance · document `review.smoke_paths` in `govkit.yaml` and `## Smoke` declaration/proof binding format before delivery · Task 7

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

### 2. Pre-review worker ceiling (shared via models-core) and `planWarnings` coupling check
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/execution-exceptions.test.mjs`
Read: `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/models-core.mjs`: add pure resolved-ceiling and exception-matching helper shared by `plan.mjs` and `hand-core.mjs` (avoiding any reverse `plan` -> `hand-core` import cycle).
- 2.2 `govkit/bin/lib/hand-core.mjs`: in `:523-583`, accept the plan's actual `## Execution exceptions` syntax alongside generated approval lines and reuse the shared helper for exact task, exception-hash, and resolved-tuple authorization.
- 2.3 `govkit/bin/lib/plan.mjs`: extend `checkPlan` (`:1036` signature and task loop `:1139-1180`) to refuse unscoped out-of-ceiling handed tasks while allowing proposed scoped exceptions during preview (`forAsk`, `reviewFirst`, `record submit`) and requiring committed hash/tuple authorization after approval; emit the non-blocking heuristic coupling warning (4+ `Write:` files across 2+ directories on `executor`) via `planWarnings` (`:1022`) on valid plans.
- 2.4 `govkit/bin/lib/action.mjs`: pass resolved ceiling, preview/approval context, and exception-hash inputs into `checkPlan` (`:1433,1929`) and `planWarnings` (`:1951`).
- 2.5 `govkit/bin/lib/record-cmd.mjs`: pass the same resolved ceiling and preview context into `checkPlan` (`:561`) and `planWarnings` (`:580`).
- 2.6 `tests/govkit/plan.test.mjs`: add red-first tests proving record submit, `reviewFirst`, first ask (`forAsk`), changed scope, and `planWarnings` coupling warning on a valid plan (separately from refusal).
- 2.7 `tests/govkit/execution-exceptions.test.mjs`: prove committed launch authorization and stale/unapproved rejection using the plan's actual exception syntax.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/execution-exceptions.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: coordinates shared ceiling/exception contract across models-core, hand-core, plan, action, and record-cmd without import cycles

### 3. Trusted `review.smoke_paths` and Gate 6 / `advance` / `deliver` `## Smoke` enforcement
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/config.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `new: tests/govkit/config.test.mjs`, `tests/govkit/gates-core.test.mjs`, `tests/govkit/advance.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `capabilities/review.md`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/config.mjs`: in `:120-126`, accept and validate `review.smoke_paths` (defaults `bin/`, `cli/`, `govkit/bin/`, `govkit/cards/`, `govkit/rules/`), rejecting malformed settings and weaker branch overrides.
- 3.2 `govkit/bin/lib/plan.mjs`: in the section parser only, parse `## Smoke` declaration (bound smoke proof or `not applicable: <reason>`).
- 3.3 `govkit/bin/lib/gates-core.mjs`: enforce `## Smoke` applicability, presence, binding, and freshness in the Gate 6 verification decision shared with `advance.mjs`, requiring semantic review of the real changed path on applicable CLI/workflow edits even when Gate 6 would otherwise choose `reviewerMode: 'none'`, and invalidating reused review evidence when smoke binding changes.
- 3.4 `govkit/bin/lib/advance.mjs`: in `:113-127,240,369-381`, pass trusted `review.smoke_paths`, changed paths, `## Smoke` declaration, and current smoke proof binding into Gate 6 before completion.
- 3.5 `govkit/bin/lib/deliver-core.mjs`: align `freshDecision` and delivery readiness checks with the shared Gate 6 smoke contract.
- 3.6 `govkit/bin/lib/deliver.mjs`: in `:815-846`, pass changed paths, trusted `review.smoke_paths`, `## Smoke` declaration, and observed/reused proof state into `deliver-core.mjs`.
- 3.7 `new: tests/govkit/config.test.mjs`: prove custom `review.smoke_paths`, defaults, malformed settings, and refusal of weaker branch settings.
- 3.8 `tests/govkit/gates-core.test.mjs`: prove Gate 6 smoke enforcement, `reviewerMode: 'none'` override on applicable CLI edits, and reused-review invalidation on changed smoke binding.
- 3.9 `tests/govkit/advance.test.mjs`: exercise a small in-context CLI edit through `advance` with a passing check and no review (refused without valid smoke + review), plus non-CLI allowed.
- 3.10 `tests/govkit-slow/deliver.test.mjs`: prove undeclared CLI change refused, unjustified exemption/stale/failed/mocked-only refused, and passing current smoke evidence accepted.
- 3.11 `tests/govkit-slow/delivery-gates.test.mjs`: prove reused-check and no-review routes cannot bypass smoke verification on applicable CLI/workflow paths.
Proof: `node --test tests/govkit/config.test.mjs tests/govkit/gates-core.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: enforces shared smoke contract across config, gates-core, advance, deliver-core, and deliver

### 4. Runnable structural CLI flag registry guard with negative witness
Realizes: verification-hardening-and-research-citations
Write: `new: tests/govkit/cli-flags.test.mjs`
Read: `govkit/bin/govkit.mjs`
Verify: command
Actions: none
- 4.1 `new: tests/govkit/cli-flags.test.mjs`: add a runnable structural-contract test verifying every option in `allowed` (across all command branches) and `FOLLOW` in `govkit/bin/govkit.mjs` is registered in `VALUE` or `SWITCH`, plus a negative-witness test proving the validator fails when a conditional `allowed` or `FOLLOW` option is omitted from `VALUE`/`SWITCH`.
Proof: `node --test tests/govkit/cli-flags.test.mjs` passes with 0 failures (including negative witness).
Where: a worker

### 5. Change-scoped research `answers:` & projected citation remapping on append/retry
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/research-standalone.test.mjs`, `tests/govkit-slow/action-intent.test.mjs`
Read: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/research-core.mjs`, `govkit/bin/lib/research-store.mjs`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/records-core.mjs`: in `:237-294`, add pure helpers to (a) validate `answers:` against open `question` entry IDs (distinguishing draft positions from explicit persistent IDs and rejecting collisions/non-questions/already-answered IDs) and (b) remap draft-position `answers:` and projected plan citation numbers to newly allocated persistent IDs during append.
- 5.2 `govkit/bin/lib/record-cmd.mjs`: in `:272-273,376`, invoke `answers:` validation on research report submit while preserving standalone remapping.
- 5.3 `govkit/bin/lib/action.mjs`: in `:1587-1604` change-scoped append/retry loop, remap draft-position `answers:` and protect projected `Research relied on` citations against stale projections on each retry against the latest `records:research.md`.
- 5.4 `tests/govkit/record.test.mjs`: prove invalid/non-question/already-answered `answers:` fail submit and change-scoped append remaps `answers: 1..N` and projected citations even when a competing report/note takes the projected number.
- 5.5 `tests/govkit/research-standalone.test.mjs`: verify standalone research remapping stays green with `answers:` validation enabled.
- 5.6 `tests/govkit-slow/action-intent.test.mjs`: pin the shared change-scoped append route (`:204-232,300-314`) verifying persisted `answers:` links after a concurrent append.
Proof: `node --test tests/govkit/record.test.mjs tests/govkit/research-standalone.test.mjs tests/govkit-slow/action-intent.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: fixes change-scoped append remapping and projected-citation protection across action, records-core, and record-cmd

### 6. `Research relied on` explicit report/note citation guard and review packet proof
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`
Read: `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/action.mjs`: in `:1916-1929` `researchCount` seam only, pass research entry metadata (`entry`, `kind`, `answered`) instead of only an integer count into `checkPlan`.
- 6.2 `govkit/bin/lib/plan.mjs`: in `checkPlan` citation seam (`:1124-1128`) only, reject citing any `question` entry (answered or unanswered) in `Research relied on`, requiring explicit `report` or `note` citations.
- 6.3 `tests/govkit/plan.test.mjs`: add red-first tests proving citing either an unanswered or answered `question` fails plan check while citing a `report` or `note` passes.
- 6.4 `tests/govkit-slow/hand-packets.test.mjs`: prove a fresh review packet built by `hand.mjs` includes the intended cited report's content even after a competing append.
- 6.5 `tests/govkit-slow/hand-packets.test.mjs`: update the `UNIFIED_PLAN()` fixture to include an `## Execution exceptions` entry for its Task 2 `high.reviewer` profile so the two `uniform task pin` tests comply with the Task 2 worker-ceiling check.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit-slow/hand-packets.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: updates action-to-plan citation metadata contract and verifies fresh review packet contents

### 7. Final kit-text and user documentation wording
Realizes: verification-hardening-and-research-citations
Write: `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/docs/hand-over.md`, `govkit/docs/action-command.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`
Read: `govkit/docs/placement.md`
Verify: command
Actions: none
- 7.1 `govkit/rules/ratings.md`: apply the exact cuts and 3 Reach/Openness delegation sentences in `## Kit text proof` (≤ 2537 bytes), preserving the distinction between cross-seam coupling/openness and uniform single-seam edits.
- 7.2 `govkit/cards/delivery-review.md`: apply the exact cut in step 4 and semantic smoke-judgment sentence in step 7 per `## Kit text proof` (≤ 2735 bytes).
- 7.3 `govkit/docs/hand-over.md`: update retry/escalation prose to match direct `executor` -> `strong-executor` escalation.
- 7.4 `govkit/docs/action-command.md`: document `review.smoke_paths` in `govkit.yaml` and `## Smoke` declaration/proof binding format for project owners and planners.
- 7.5 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` if bytes decreased; raise no limit.
Proof: `node govkit/bin/text-limits.mjs` passes with 0 errors.
Where: a worker
Profile: medium.planner: final wording for kit rule, card, and documentation (scoped in Execution exceptions)

### 8. Final real non-mocked isolated CLI smoke verification
Realizes: verification-hardening-and-research-citations
Write: `new: tests/govkit/cli-smoke.test.mjs`
Read: `govkit/bin/govkit.mjs`, `tests/govkit/fixtures.mjs`
Verify: command
Actions: none
- 8.1 `new: tests/govkit/cli-smoke.test.mjs`: invoke candidate `node govkit/bin/govkit.mjs` in an isolated temp git repo (no mocks), verifying end-to-end changed exit codes and diagnostic output for (a) refusing a `question` citation in `Research relied on` and (b) pre-review worker ceiling refusal and 4-file/2-dir `executor` coupling warning, cleaning up the temp dir in `finally`.
Proof: `node --test tests/govkit/cli-smoke.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: constructing a faithful isolated non-mocked CLI repo fixture with governed planning lifecycle and research ledger

### 9. Remediate delivery-review findings (loop test pins, default-executor coupling warning, negated smoke wording)
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/gates-core.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/gates-core.test.mjs`
Read: none
Verify: command
Actions: none
- 9.1 `tests/govkit/loop-cli.test.mjs`: add `## Execution exceptions` for `task 1: high.reviewer` in `NONCHEAP` fixture (`:323-342`) so the two tests comply with pre-review worker ceiling enforcement.
- 9.2 `tests/govkit/loop-integration.test.mjs`: update `:54` to assert `'escalate'` instead of `'retry'` on first `executor` proof failure.
- 9.3 `govkit/bin/lib/plan.mjs`: in `planWarnings` (`:1045`), treat omitted `Profile:` on non-`here` worker tasks (`t.profile == null`) as defaulting to `'executor'` so the 4+ file / 2+ dir coupling warning fires for default-executor tasks too.
- 9.4 `govkit/bin/lib/gates-core.mjs`: in `smokeInput` (`:315`), strip negated mock phrases (e.g. `"non-mocked"`, `"no mock"`, `"no mocks"`, `"without mocks"`) before testing for mocked-only wording so `"real, non-mocked"` does not false-positive as `smoke:mocked-only-proof`.
- 9.5 `tests/govkit/plan.test.mjs`: add regression test proving default-executor (`Profile:` omitted) 4+ file / 2+ dir tasks emit the coupling warning.
- 9.6 `tests/govkit/gates-core.test.mjs`: add regression test proving `"real, non-mocked"` and `"no mocks"` smoke descriptions pass while genuine mocked-only descriptions still fail.
Proof: `node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/plan.test.mjs tests/govkit/gates-core.test.mjs` passes with 0 failures.
Where: a worker

### 10. Move new `advance` smoke tests into standalone fast test file
Realizes: verification-hardening-and-research-citations
Write: `new: tests/govkit/advance-smoke.test.mjs`, `tests/govkit/advance.test.mjs`
Read: `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`
Verify: command
Actions: none
- 10.1 `new: tests/govkit/advance-smoke.test.mjs`: move the 2 new smoke tests added by Task 3 out of `tests/govkit/advance.test.mjs` into this standalone fast test file (must run well under 30 s).
- 10.2 `tests/govkit/advance.test.mjs`: revert the Task 3 additions back to `main` (`git checkout main -- tests/govkit/advance.test.mjs`) so `tests/govkit/advance.test.mjs` has zero diff against `main`.
Proof: `node --test tests/govkit/advance-smoke.test.mjs` passes with 0 failures.
Where: a worker

# Delivery

## Diff summary
- `- govkit/bin/lib/action.mjs: +31 -8`
- `- govkit/bin/lib/advance.mjs: +6 -3`
- `- govkit/bin/lib/config.mjs: +22 -2`
- `- govkit/bin/lib/deliver-core.mjs: +6 -2`
- `- govkit/bin/lib/deliver.mjs: +2 -2`
- `- govkit/bin/lib/gates-core.mjs: +43 -1`
- `- govkit/bin/lib/hand-core.mjs: +21 -17`
- `- govkit/bin/lib/loop-core.mjs: +2 -2`
- `- govkit/bin/lib/loop.mjs: +1 -1`
- `- govkit/bin/lib/models-core.mjs: +33 -1`
- `- govkit/bin/lib/plan.mjs: +27 -1`
- `- govkit/bin/lib/record-cmd.mjs: +9 -3`
- `- govkit/bin/lib/records-core.mjs: +49 -0`
- `- govkit/cards/delivery-review.md: +2 -2`
- `- govkit/docs/action-command.md: +26 -0`
- `- govkit/docs/hand-over.md: +7 -8`
- `- govkit/rules/ratings.md: +2 -5`
- `- govkit/start-limits.txt: +1 -1`
- `- govkit/text-limits.txt: +3 -3`
- `- tests/govkit-slow/action-intent.test.mjs: +15 -0`
- `- tests/govkit-slow/deliver.test.mjs: +34 -0`
- `- tests/govkit-slow/delivery-gates.test.mjs: +40 -0`
- `- tests/govkit-slow/hand-packets.test.mjs: +19 -2`
- `- tests/govkit-slow/loop-hand.test.mjs: +5 -5`
- `- tests/govkit/advance-smoke.test.mjs: +114 -0`
- `- tests/govkit/cli-flags.test.mjs: +52 -0`
- `- tests/govkit/cli-smoke.test.mjs: +55 -0`
- `- tests/govkit/config.test.mjs: +47 -0`
- `- tests/govkit/execution-exceptions.test.mjs: +28 -1`
- `- tests/govkit/gates-core.test.mjs: +64 -0`
- `- tests/govkit/loop-cli.test.mjs: +2 -1`
- `- tests/govkit/loop-integration.test.mjs: +3 -3`
- `- tests/govkit/loop.test.mjs: +9 -8`
- `- tests/govkit/plan.test.mjs: +63 -0`
- `- tests/govkit/record.test.mjs: +39 -1`

## What the agent proved
- task 1: done — Executor escalates directly and strong-executor retains its retry.
- task 2: done — Handed tasks with a Profile above the worker ceiling are now refused unless the plan carries the exact exception, with a hash check after approval; a coupling warning was added.
- task 3: done — Trusted review.smoke_paths and a shared Gate 6 smoke contract (declared, bound, passing, current, reviewed) enforced in advance and in delivery's reviewer choice; the five named test files pass.
- task 4: done — Added a structural CLI flag registry guard and omission witnesses.
- task 5: done — Research answers: are validated at submit and remapped, with projected plan citations, on change-scoped append.
- task 6: done — Task 6 done: only 6.5 needed an edit; 6.1 to 6.4 were already in the worktree and passed.
- task 7: done — Applied final wording edits to ratings.md, delivery-review.md, hand-over.md, and action-command.md, and lowered text-limits.txt and start-limits.txt.
- task 8: done — Added tests/govkit/cli-smoke.test.mjs: three real, unmocked CLI runs in scratch git repos covering the question-citation refusal, the worker-ceiling refusal and the executor coupling warning.
- task 9: done — Corrected loop fixtures, default executor coupling warning and negated smoke wording.
- task 10: done — Moved smoke coverage to a standalone fast test file and restored the original advance tests to main.
- delivery check: passed

## Human acceptance
1. none

## Follow-ups raised
- print-the-exact-allowed-scope-until-owne-20261219 (offered): Print the exact allowed/scope/until/owner syntax required by test-times.mjs permissionOf() in the slow-file refusal message
- plan-and-build-govkit-measure-host-log-d-20261219 (open): Plan and build govkit measure host log discovery, verified active model pricing, and completion ROI metrics (strategy-layer observation aligned with objectives)
- pass-modeid-auto-or-bypasspermissions-in-20261219 (open): Pass modeId (auto or bypassPermissions) in launch-core.mjs when launching headless claude workers on Paseo

## What acceptance does
- Merge change/verification-hardening-and-research-citations into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.
