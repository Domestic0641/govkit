# Proposal: `change.execute`, `execute.worker`, `review.delivery` and `execution-stop` (item C5)

Short names: **K** is `openspec-kit2/`, **F** is `K/framework.md`, **T** is the test checkout `~/Dev/paseo-remote-exec-v2`, **R** is the run-record folder `~/.cache/osgk-work/c5-live/`, and **C4** is the archived change `openspec/changes/archive/2026-11-23-change-write-and-planning-review/`. [`design.md`](design.md) defines the other short names.

## Why

- **Nothing runs after a reviewed plan.** `review.planning`'s route `plan passed` stops with "change.execute is not built yet (C5)".
- **Four parts don't exist yet:** `change.execute`, `execute.worker`, `review.delivery` and the route `execution-stop`. Nothing in K can execute a plan, survive an interruption or review a delivery.
- **The simple-change form is untested.** The owner settled on 2026-11-20 that a simple change can run in one session (M3, "One pattern for work handed on"). It hasn't been tried.
- **C4 returned three items to C5 by name:** R2-A, R2-B and CR3-2. It also returned F8, the test of the launch-rule line of `execute-now-or-hold`.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **C5**, "Execute and delivery, including re-entry and `execution-stop`", as published at `1d78dbb70` (the entry that returned C4's items to C5, `ce0fa11b6`, and its stable review, `0527544ec`). Order: step 3, "C5, with B5 as its first step". Dependencies C4 and Sb are archived; conversion A4b is done.
- **Register:** entry AD278 (`roadmaps/action-framework-conversion/workspace/conversion/adoption/register.md`), "the executor-level rule, revisited after the runtime's B5", held for C5 (item 44 (f)).
- **C4's findings:** R2-A, R2-B and CR3-2 (C4 `findings.md`), and F8 (C4 `design.md`, D9 and D10).
- **The marks M3 left for C5** (`node K/bin/trace.mjs owner`): `change.execute` `are-the-tasks-done` 1–11, `next-tasks` 1–5 and `do-here` 1, and `review.delivery` `read-delivery` 1–5.
- **Improvement packets:** all nine were scanned. None is used and none changes. `title-close-and-resume-job-workers` and `persist-isolated-review-results` are related, but both concern today's kit (`.openspec-kit/`), not K. The other seven (`add-bounded-cheap-classifier`, `area-based-test-selection`, `cross-platform-line-endings`, `domain-packs`, `guard-bulk-rewrite-commands`, `live-check-design-lessons`, `optimize-harness-context-compaction`) are unrelated. `live-check-design-lessons` was read for the live proof's design; it is not adopted and stays unchanged.

## Confirmed meaning

The owner confirmed the meaning below on 2026-11-23 in Pi session `01a206ec-9f69-7152-bebf-88ae52650fc0`, answering the planning preview with: "Model selections shoukd be : Planner opus medium Reviewer fable low Executor opus low Approve as you recommend , proceed". "As you recommend" chooses the starting position for decision 1 and the recommended answers to decisions 2 to 4. The launch authority was the owner's earlier "So first start initiating chain C5. I think we can initiate that first and then think about fixing the test at the same time."

**Outcome, one change `change-execute-and-delivery-review`:**

1. **First step: the cheap-executor experiment (B5).**
   - A real change in T is planned with `change.write` and reviewed with `review.planning`. That review is also the live attempt at R2-A. If the planner rates it below Focused, R2-A stays a named limitation and no extra runs are spent forcing it.
   - A Sonnet 5.5 medium session then executes that plan task by task from the worker's text. One more run on Haiku 5.5 shows where the plan stops being enough.
   - **Pass:** the tasks are done with their proofs, the owner finds no unapproved decision, and every choice the executor made is incidental and recorded.
   - **Fail:** the next task tightens `change.write`'s task-writing rules, before `change.execute` is built. A larger fix goes to a roadmap update.
   - After B5, register entry AD278 is brought back to the owner.
2. **`osgk change.execute`.** It reads the plan and the ledger at their commits (the marks M3 left for C5). It reads progress through the OpenSpec CLI. The supervisor alone ticks tasks. On re-entry it verifies work that already has drafted evidence and doesn't redo it.
3. **`osgk execute.worker`.** Runs in the same session or in fresh worker sessions, one or several in parallel. It returns evidence entries, and the dispatching session checks the worker's record before acting on it.
4. **`osgk review.delivery`.** Reads the delivery against the review baseline with the review preflight facts (helper H12, command `review-baseline`, with `git-changes`). Isolation is decided by `review.isolation` and reuses C4's `reviewer-dispatch`.
5. **The route `execution-stop`.** It stops a live execution, closes its worker sessions and keeps the delivered work, the ticks and the evidence.
6. **Automatic handoffs on every route:** plan passed → execute, in the same session or a separate executor; execute → worker, in the same session or fresh sessions; tasks done → delivery review; blocked → back to the planner.
7. **C4's items.** R2-A as in step 1. R2-B with decision 1. CR3-2: `route elsewhere --entry` refuses an idea target for `change.write`, `review.planning` and `change.execute`, with a no-model test. F8: the first `plan passed` that launches `change.execute` shows the launch-rule line printed.

**Decisions (the recommended answers, approved):**

1. **Who decides delegation: the starting position, tested.** The agent that hands work on decides whether and when to delegate. The planner notes only which tasks are independent of one another, unless the owner gives execution direction (design D14). The per-task executor-level marks are dropped, and the acceptance preview's requirement for them is revised; that settles R2-B without fixing the reply's text. If B5 or the live runs show the planner's marks were needed, the executor returns it to the owner rather than deciding.
2. **The mid-run plan correction is staged.** `review.dispose` isn't built until C6. As in C4, the test driver writes a disposition entry from the template, and the correction triggers `execution-stop`. The record says the correction was staged.
3. **The scenarios go into K's no-model checks and examples, not into accepted OpenSpec specs**, as C4 did, so `skip_specs: true`.
4. **New checks go in their own test script** (`K/bin/check-execute.mjs`) rather than growing `check-actions` (215 s), so they can run alone. This doesn't fix the slow tests; that stays with the separate Improvement Capture.

### What confirming covered

- The meaning above, the name `change-execute-and-delivery-review`, one change, and the model pairs (planner Opus 5.5 medium, plan reviewer Fable 5.2 low, executor Opus 5.5 low; [`model-roles.yaml`](model-roles.yaml); the reading of "Reviewer" is below). Test sessions use Sonnet 5.5 medium, with one B5 run on Haiku 5.5.
- Change Execute once Plan Review returns the plan stable. The owner did not say "plan only".
- The effect envelope in [`design.md`](design.md): test sessions in T only, at most 34 (raised from 30 by the owner on 2026-11-23, Plan Review round 6); no push before completion; no Windows host; no writes to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.

### What the plan adds to the confirmed meaning

Each is a realization of the confirmed meaning, for Plan Review to check:

- **The Isolated mark.** Decision 1 names the level marks. The plan also stops requiring the `Isolated:` mark in the acceptance preview, because R2-B concerns both marks and decision 1 is to settle R2-B "without fixing the reply's text". `Isolated:` stays an optional plan mark that `next-tasks` honours (design D6).
- **B5's owner judgment is an owner decision gate in execution.** "The owner finds no unapproved decision" needs the owner. After B5's runs, execution returns to the planner, who brings the result and AD278 to the owner and records the answers in `plan-review.md` (design D1, task 2.4). Nothing after B5 runs before the answers. It is an owner decision, not Human Acceptance.
- **Executor and worker models.** With the level marks dropped, the plan names no model. The executor's and workers' pairs come from the owner's words or an agreed orchestration when either names one, otherwise from their role's default (design D3). The executor does not choose a model on its own judgment.
- **The reading of "Reviewer fable low".** It is applied to the isolated Stage 1 plan reviewer (`plan-reviewer` role), as C4's overlay read the owner's identical wording. The isolated Stage 1 change reviewer stays on the planner pair (Opus 5.5 medium). The owner may say otherwise at any handoff; the overlay is the one place to change.
- **The two helpers `git-changes` and `review-baseline`** are built, because F names them as the calls of `change.execute` and `review.delivery` and both are "Not built yet".
- **Routes into C6's actions stop.** `delivery passed` → `change.complete`, and the findings and blocked routes → `review.dispose`, stop with `not-built` and the route committed, as `plan passed` did in C4. A blocked route from an executor apart returns first to the planner session, which then stops.

## Owner-approved corrections during execution

- **The owner's execution direction is carried in the plan** (a protected-meaning correction the owner approved in Plan Review round 7, refined in round 8). Direction on who does the work, how, with which model, and under what constraints goes into the design's Execution direction section and onto the affected tasks. `review.planning` checks it is there, and `change.execute` treats it as binding (design D14).
- **The session cap is 34**, raised from 30 by the owner (Plan Review round 6).

## Compared with smaller and larger options

- **Smallest complete plan (chosen):** one change covering B5, the four parts, the two helpers, the routes, C4's items and the live proof. This is the roadmap's item.
- **Split after B5 into a C5b:** needs a roadmap update and a second planning and review cycle, and loses B5's "fix it in this change" path. Not chosen.
- **Kept despite their cost:** real worker sessions, because the proof of parallel workers and of `execution-stop` needs them; the staged correction, because the "survives a plan correction" proof needs one; the Haiku run, which the roadmap asks for.
- **Removed:** a new session operation for interruption (the driver's `paseo stop` is the interruption); a list or index of executions (execution is found from the change's sessions, as F says); `review.dispose` and `change.complete` (C6).

## What Changes

- New commands in K: `change.execute`, `execute.worker` (`osgk <action> <name>` through `K/bin/action.mjs`), `review.delivery`, the route command `execution-stop`, and the helpers `git-changes` and `review-baseline`.
- `review.planning`'s `plan passed` launches `change.execute` here (simple change) or apart (an executor session); its `hold` stays.
- `route elsewhere --entry` refuses a change action with an idea target (CR3-2).
- F: the cards of the four actions lose what their commands now do (the M3 marks), `next-tasks` takes the starting position, the tasks template drops `Level:`, and the acceptance preview stops requiring level and isolation marks. Each changed sentence is traced.
- `change.write`'s task-writing duties are tightened only if B5 fails (task 3).
- A new check script `K/bin/check-execute.mjs`, a live-proof apparatus in this change's `live-check/`, and the run record in `evidence.md`.

## Capabilities

### New Capabilities

None as accepted OpenSpec specs (decision 3). The behaviour is specified by [`design.md`](design.md) and proven by K's no-model checks and the live proof.

### Modified Capabilities

None. No accepted spec under `openspec/specs/` changes; today's kit (`.openspec-kit/`, `.agents/skills/osgk-*`) is unchanged.

## Boundaries and non-goals

- **The scripted stand-in.** If the final live run `b-l6` misses, the interruption rows (B-R, B-S, B-F) are proven by the scripted stand-in (design D12), labelled "scripted, not live". The owner approved this in Plan Review round 7.

- Delivery only: no `change.complete`, no `review.dispose`, no archive or cleanup through K (C6).
- No change to today's kit, the roadmap, the register, the improvement packets or any accepted spec. AD278 is brought to the owner; the owner's answer is recorded here and goes to the roadmap only through Change Complete's reconciliation.
- No push before completion, no Windows host, no writes to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.
- No fix of the slow tests (separate Improvement Capture).

## Impact

- K: `bin/action.mjs`, `bin/lib/action-admission.mjs`, `bin/lib/change-start.mjs`, `bin/session.mjs` and `bin/lib/session-ops.mjs` where the executor and worker profiles start; new `bin/execution-stop.mjs`, `bin/git-changes.mjs`, `bin/review-baseline.mjs`, `bin/check-execute.mjs` and their libraries; `framework.md`; `templates/change/tasks.md`; `trace/`; `install-manifest.txt`; `bin/osgk.mjs`; examples.
- This change's folder: the plan, `findings.md` if any, `evidence.md`, `live-check/`.

## Evidence and Acceptance Plan

Every result is recorded in [`evidence.md`](evidence.md) under its number.

### Automated Evidence

The checkers (`check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `trace.mjs check`) and the new `check-execute` pass at every group's commit.

1. **CR3-2.** `route elsewhere --entry` with an idea target refuses for each of `change.write`, `review.planning` and `change.execute`, and nothing is committed or started.
2. **Re-entry verifies, does not redo.** With a fake worktree state: an unticked task with a drafted evidence entry is listed for verification, not as open work; a ticked task whose evidence does not support it is listed as a discrepancy, never unticked; a revised plan's frozen ticks stay.
3. **Ticks only after proof.** The tick command refuses a task with no drafted evidence entry or no passing Verification section; a worker label refuses it.
4. **`execution-stop`.** With fake worker sessions: the live ones are closed, a stopped unit's uncommitted edits are discarded and nothing else, the ticks and evidence entries stand, the disposition line names the stopped units; with nothing live it does nothing.
5. **The routes.** `plan passed` here and apart (the launch-rule line printed first, F8), `execute.worker`'s `return`, `tasks done` here and apart, blocked apart returning to the planner, `delivery passed` stopping `not-built`, each with its commit and trailers.
6. **The helpers.** `git-changes` returns the porcelain paths; `review-baseline` returns the plan commit for a first delivery and the last reviewed delivery commit for a correction, the paths changed and the records-only flag.
7. **The acceptance preview.** The `hold` reply lists the tasks' `Independent:` notes and needs no level mark; a plan with `Level:` still reads.

### Live proof

In T, rebuilt from K at the tip under test and reset between runs, at most 34 test sessions in all (raised from 30 by the owner on 2026-11-23, Plan Review round 6) (design D12).

- **Live 1 (B5).** Run (a): a real change planned and reviewed in T (R2-A's attempt), then executed from the worker's text by Sonnet 5.5 medium, then once by Haiku 5.5 from the same plan. Judged by B5's pass and fail; brought to the owner with AD278.
- **Live 2.** Run (b): a real change executes apart with at least two workers in parallel, is interrupted, takes a staged plan correction mid-run through `execution-stop`, resumes and passes a delivery review with evidence for each done item.
- **Live 3.** Run (c): a simple change runs from its reviewed plan through execution and the delivery review in one session, with the same records and route commits as the separate form.

### What follows a result

- B5 fail: task 3 tightens `change.write` and B5's Sonnet run is repeated once on the tightened plan; a fix larger than `change.write`'s task-writing duties returns to the planner for a roadmap update.
- Any other failed row returns to the planner, unrepeated; a setup defect is fixed and repeated once inside the budget.

### Human Acceptance

1. The owner reads the summary at the head of `evidence.md` and looks at T's session list in Paseo (planner, executor, worker and reviewer sessions, all closed).

### Owner decision during execution

- **The B5 gate** (design D1): the owner's judgment that no decision was unapproved, and the answer on AD278. The planner asks and records it in `plan-review.md`; execution does not.

### Limits the owner accepted

- The plan correction is staged, not disposed by `review.dispose` (decision 2).
- R2-A may remain a named limitation if the planner does not rate B5's plan Focused.
