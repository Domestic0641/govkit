# Intent
Items: claude-workers-bypass-mode

## Purpose
> Capability supported and practical owner intent.
- sessions: Today, workers launched on Paseo with the `claude` provider start without a mode setting, so they default to prompting for permission and stall on unattended tasks. Automated contract and unit tests cover both Paseo launch paths (local service and CLI fallback) and non-`claude` providers.

## Ratings & models
> Rule `ratings`; pre-Gate-0 ratings stay `(first guess)` until firm from Parts affected.
Risk: high: Small localized change to Paseo launch arguments for the claude provider only in launch-core.mjs and launch.mjs; easily reversible and covered by unit and contract tests · raised: Removes interactive tool-approval prompts for unattended claude workers; actions taken before owner intervention cannot be undone by reverting the launcher, though workers remain scoped to repo/worktree tasks rather than live production systems · raised: Removing interactive tool approval (bypassPermissions) lets an unattended claude worker run shell commands with the host user's permissions; Write lists and always-ask rules are instructions rather than enforced OS sandboxing, so irreversible changes outside the checkout are possible
Openness: low: Paseo create_agent settings.modeId and paseo run --mode interfaces and bypassPermissions mode ID are already verified from Paseo
Reach: middle: Affects only govkit/bin/lib/launch-core.mjs, govkit/bin/lib/launch.mjs, tests/govkit/launch-contract.test.mjs, and tests/govkit/launch.test.mjs · raised: Touches cooperating session-launch modules and callers (launch-core.mjs, launch.mjs, hand.mjs, hand-standalone.mjs) plus fast and slow launch tests
Models: planner=low.planner, plan-reviewer=low.reviewer, delivery-reviewer=low.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
> Plain-word bullets of what becomes true in the owner's terms.
- Workers launched on Paseo with the `claude` provider start in bypass mode (`bypassPermissions`) so they run unattended without blocking on permission prompts.
- Both Paseo launch paths (the local service request with finish notification and the `paseo run` CLI fallback) set bypass mode for `claude` workers.
- Workers launched with other providers (such as `pi`, `codex`, or `claude-bridge`) do not receive the `claude` bypass mode setting.

## Definition of Done
> Observable outcomes the owner can look at or run.
- A `claude` worker started by govkit on Paseo runs in `bypassPermissions` mode without pausing for tool permissions.
- Existing launch contract and unit tests verify the `modeId` / `--mode` argument for `claude` and its absence for other providers.

## Not included
- Changing permission modes for providers other than `claude`.
- Making the `claude` permission mode configurable per plan or role.

## Depends on
> "none", or `- <id>: <reason>` for each item that must be delivered first.
- none

## Capability deltas
> Added, changed, or removed requirements with scenarios per capability, or `No requirement changes: <why>`.
- sessions: add Claude workers on Paseo start in bypass mode (3 scenarios)

## Actions that need a yes
> Always-ask actions (rule `always` + project rules): what, where, why; or `- none: <why>`.
- none: none known at intent

## Follow-ups taken up
> Each follow-up this change answers, by id, or "none".
- none

> Any section may be answered "not applicable: <why>".
# Plan

## Executive summary
- Add a single pure provider-to-mode helper (`paseoModeFor(provider, {worker = false})`) in `govkit/bin/lib/launch-core.mjs` returning `'bypassPermissions'` only when `worker === true` and `provider === 'claude'`, and `null` otherwise (fail-closed).
- Wire both Paseo launch paths (`createAgentRequest` for the local service and `paseo run` CLI fallback in `govkit/bin/lib/launch.mjs`) to pass `settings.modeId` / `--mode` when `paseoModeFor(provider, {worker})` is non-null.
- Pass `worker: true` only from worker launch callers (`hand.mjs` worker hand-over and `hand-standalone.mjs` standalone research worker), leaving `startPlanner` and `handPlanningOn` in `hand.mjs` excluded (`worker: false`).
- Prove both adapter boundaries (serialized service request via `callService` seam and CLI fallback argv) plus planner and non-`claude` exclusion in fast launch tests and affected slow launch tests.
- Leaves non-`claude` providers and native Claude planners unchanged, and does not add per-plan or per-role mode configuration.

## Decisions

### Single fail-closed policy owner for Paseo worker mode
- **Choice:** Define `paseoModeFor(provider, {worker = false} = {})` in `govkit/bin/lib/launch-core.mjs`, default `worker = false` in `createAgentRequest` and `startWorker`, and pass `worker: true` only from worker launch callers (`hand.mjs` worker hand-over and `hand-standalone.mjs`).
- **Why:** Keeps the provider-and-role-to-mode policy in one pure module (`code-design` #1 and #2) and fails closed so planner callers (`startPlanner`, `handPlanningOn`) and any future non-worker callers never accidentally receive `bypassPermissions`.
- **Rejected:** Checking only `provider === 'claude'` (leaks bypass mode to native Claude planners) or duplicating `provider === 'claude'` checks across `launch-core.mjs` and `launch.mjs`.

## Simpler alternatives considered
- Inlining `worker && provider === 'claude'` in both `createAgentRequest` and `launch.mjs`: saves two lines but duplicates the policy boundary; a one-line exported helper in `launch-core.mjs` is equally small and keeps one owner.

## Risks and assumptions
- Assumes: Paseo `create_agent` accepts `settings.modeId: 'bypassPermissions'` and `paseo run` accepts `--mode bypassPermissions` for the `claude` provider (checked: verified against Paseo interfaces at intent).
- Risk: Removing interactive tool-approval prompts (`bypassPermissions`) lets an unattended `claude` worker run shell commands with the host user's permissions before owner intervention; because `Write:` lists and always-ask rules are instructions rather than enforced OS sandboxing, irreversible changes outside the checkout are possible → risk is rated `high`, bypass mode is strictly scoped to explicit `worker: true` launches (fail-closed `worker: false` default keeps native Claude planners excluded), and the reviewed plan requires owner approval before anything is built.
- Risk: Paseo could rename the `bypassPermissions` mode ID in a future release → isolated to one helper in `launch-core.mjs`, immediately visible on launch failure and trivial to update.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| claude-workers-bypass-mode | Claude workers on Paseo start in bypass mode | Claude worker started with finish notice | Serialized `create_agent` service request from `startWorker` includes `settings.modeId: 'bypassPermissions'` when `worker: true` and `provider: 'claude'` | proof |
| claude-workers-bypass-mode | Claude workers on Paseo start in bypass mode | Claude worker started via Paseo CLI fallback | `startWorker` CLI fallback (`paseo run`) passes `--mode bypassPermissions` when `worker: true` and `provider: 'claude'` (including notice-refused fallback), and omits `--mode` for planners (`worker: false`) | proof |
| claude-workers-bypass-mode | Claude workers on Paseo start in bypass mode | Non-Claude worker is unchanged | Existing Pi payload and argv contracts stay unchanged, and neither `settings.modeId` nor `--mode` is set for non-`claude` providers (`codex`, `claude-bridge`) | proof |

## Execution exceptions
- none

## Actions that need a yes
- none: all edits stay on the change branch and only local focused fast and slow tests are run

## Not included
- Changing permission modes for providers other than `claude`.
- Enabling bypass mode for native Claude planners (`startPlanner`, `handPlanningOn`).
- Making the `claude` permission mode configurable per plan or role.

## Parts affected
- `govkit/bin/lib/launch-core.mjs`: add `paseoModeFor(provider, {worker = false})` and include `modeId` in `createAgentRequest` `settings` when non-null · used by: `govkit/bin/lib/launch.mjs` and `tests/govkit/launch-contract.test.mjs`
- `govkit/bin/lib/launch.mjs`: accept `worker = false` in `startWorker`, forward `worker` to `createWithNotice`/`createAgentRequest`, and append `--mode <mode>` to `paseo run` args when `paseoModeFor(provider, {worker})` is non-null · used by: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-standalone.mjs`, and `tests/govkit/launch.test.mjs`
- `govkit/bin/lib/hand.mjs`: pass `worker: true` in the worker hand-over `startWorker` call; leave `startPlanner` and `handPlanningOn` at `worker: false` · used by: `govkit hand` and planning hand-over callers
- `govkit/bin/lib/hand-standalone.mjs`: pass `worker: true` in the standalone research worker `startWorker` call · used by: standalone `govkit research`
- `tests/govkit/launch-contract.test.mjs`: add transport/adapter contract tests asserting `settings.modeId` on the serialized `startWorker` service request (via `callService` seam), `--mode` on notice-refused CLI fallback argv, and direct `startWorker` CLI args for `claude` workers (`worker: true`) vs planners (`worker: false`) and non-`claude` providers (`codex`, `claude-bridge`), preserving existing Pi assertions · used by: fast test lane
- `tests/govkit/launch.test.mjs`: add caller-level unit tests exercising actual hand-over entry points (ordinary worker hand-over in `hand.mjs`, standalone research worker in `hand-standalone.mjs`, and planner launches `startPlanner`/`handPlanningOn` in `hand.mjs`) against a fake Paseo CLI/service stub, proving `claude` workers opt into bypass mode while `claude` planners remain excluded, preserving existing Pi argv assertions · used by: fast test lane
- Evidence read: `govkit/bin/lib/launch-core.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-standalone.mjs`, `tests/govkit/launch-contract.test.mjs`, `tests/govkit/launch.test.mjs`

## What changes where

| Part | Where | What changes |
|---|---|---|
| `govkit/bin/lib/launch-core.mjs` | `paseoModeFor`, `createAgentRequest` | Add `paseoModeFor(provider, {worker = false} = {})` returning `'bypassPermissions'` iff `worker && provider === 'claude'` else `null`; set `settings.modeId` when non-null |
| `govkit/bin/lib/launch.mjs` | `startWorker`, `createWithNotice` | Accept `worker = false`, forward to `createAgentRequest`, and append `--mode <mode>` to `paseo run` args when `paseoModeFor(provider, {worker})` is non-null |
| `govkit/bin/lib/hand.mjs` | worker `hand` (`startWorker` call) | Pass `worker: true` for worker launches; keep `startPlanner` and `handPlanningOn` at `worker: false` |
| `govkit/bin/lib/hand-standalone.mjs` | standalone research `startWorker` call | Pass `worker: true` for standalone research worker launches |
| `tests/govkit/launch-contract.test.mjs` | service, fallback & CLI adapter tests | Assert serialized `create_agent` request via `callService`, notice-refused fallback argv, and direct `startWorker` CLI args for `claude` worker (`worker: true`), `claude` planner (`worker: false`), and non-`claude` providers |
| `tests/govkit/launch.test.mjs` | caller-level hand-over tests | Exercise ordinary worker hand-over (`hand.mjs`), standalone research worker (`hand-standalone.mjs`), and planner launches (`startPlanner`/`handPlanningOn`) to prove `claude` workers pass bypass mode and `claude` planners do not |

## Kit text proof
not applicable: no kit text (cards, rules, templates, or standards) is changed.

## Research relied on
- none needed: Paseo `create_agent` `settings.modeId`, `paseo run --mode`, and `bypassPermissions` were verified at intent, and all `startWorker` call sites were located directly in `launch-core.mjs`, `launch.mjs`, `hand.mjs`, and `hand-standalone.mjs`.

## Tasks

### Tests
- Serialized `startWorker` service request (via `callService` seam), notice-refused CLI fallback argv, and direct `startWorker` CLI args set `settings.modeId: 'bypassPermissions'` / `--mode bypassPermissions` for `claude` workers (`worker: true`) and omit them for `claude` planners (`worker: false`) and non-`claude` providers (`codex`, `claude-bridge`), while preserving existing Pi contract assertions · prevents `claude` workers from stalling on permission prompts or leaking bypass mode to planners or other providers · contract test in `tests/govkit/launch-contract.test.mjs` · Task 1
- Actual hand-over callers (ordinary worker hand-over in `hand.mjs`, standalone research worker in `hand-standalone.mjs`, and planner launches `startPlanner`/`handPlanningOn` in `hand.mjs`) pass bypass mode for `claude` workers and omit it for `claude` planners, while preserving existing Pi argv assertions · proves caller classification end-to-end and fails red if a worker caller misses `worker: true` or a planner leaks it · caller-level unit test in `tests/govkit/launch.test.mjs` · Task 2

### Documentation
- none: internal Paseo launch argument change; no user-facing documentation or kit text is affected.

### 1. Add fail-closed worker bypass mode to Paseo launch core and adapter
Realizes: Claude workers on Paseo start in bypass mode
Write: `govkit/bin/lib/launch-core.mjs`, `govkit/bin/lib/launch.mjs`, `tests/govkit/launch-contract.test.mjs`
Read: none
Verify: command
Actions: none
- 1.1 `tests/govkit/launch-contract.test.mjs`: add failing (red) transport/adapter contract tests asserting that `startWorker` sends `settings.modeId: 'bypassPermissions'` in the serialized `create_agent` request (captured via the existing `callService` seam), passes `--mode bypassPermissions` on notice-refused CLI fallback argv, and passes `--mode bypassPermissions` on direct CLI `paseo run` args when `worker: true` and `provider: 'claude'`, and omits both when `worker: false` (planner) or for non-`claude` providers (`codex`, `claude-bridge`), preserving existing Pi assertions. Verify red before editing production code.
- 1.2 `govkit/bin/lib/launch-core.mjs`: add exported `paseoModeFor(provider, {worker = false} = {})` returning `'bypassPermissions'` when `worker && provider === 'claude'` and `null` otherwise; accept `worker = false` in `createAgentRequest` and include `modeId` in `settings` when `paseoModeFor(provider, {worker})` is non-null.
- 1.3 `govkit/bin/lib/launch.mjs`: accept `worker = false` in `startWorker`, forward `worker` to `createWithNotice`/`createAgentRequest`, and append `--mode <mode>` to `paseo run` args when `paseoModeFor(provider, {worker})` is non-null.
Proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: executor: localized 3-file change with command-run contract test proof

### 2. Opt worker callers into bypass mode and keep planners excluded
Realizes: Claude workers on Paseo start in bypass mode
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-standalone.mjs`, `tests/govkit/launch.test.mjs`
Read: `govkit/bin/lib/launch.mjs`
Verify: command
Actions: none
- 2.1 `tests/govkit/launch.test.mjs`: add failing (red) caller-level tests that invoke the actual hand-over entry points — ordinary worker hand-over (`hand.mjs`), standalone research worker (`hand-standalone.mjs`), and planner launches (`startPlanner` / `handPlanningOn` in `hand.mjs`) — with `provider: 'claude'` against a fake Paseo CLI/service stub, asserting that both worker callers pass bypass mode while planner launches omit it, and preserving existing Pi argv assertions. Verify red before editing callers.
- 2.2 `govkit/bin/lib/hand.mjs`: pass `worker: true` in the worker hand-over `startWorker` call; leave `startPlanner` and `handPlanningOn` at the fail-closed `worker: false` default.
- 2.3 `govkit/bin/lib/hand-standalone.mjs`: pass `worker: true` in the standalone research worker `startWorker` call.
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-end.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/loop-hand.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: executor: localized 3-file caller wiring and unit test proof plus affected slow tests

# Delivery

## Diff summary
- `- govkit/bin/lib/hand-standalone.mjs: +1 -1`
- `- govkit/bin/lib/hand.mjs: +1 -1`
- `- govkit/bin/lib/launch-core.mjs: +7 -2`
- `- govkit/bin/lib/launch.mjs: +7 -5`
- `- tests/govkit/launch-contract.test.mjs: +38 -0`
- `- tests/govkit/launch.test.mjs: +42 -1`

## What the agent proved
- task 1: done — Added Claude worker bypass mode to Paseo service and CLI launch paths.
- task 2: done — Worker callers opt into Claude bypass mode while planner launches remain excluded.
- delivery check: passed

## Human acceptance
1. claude-workers-bypass-mode · Claude workers on Paseo start in bypass mode · Claude worker started with finish notice (proof): Serialized `create_agent` service request from `startWorker` includes `settings.modeId: 'bypassPermissions'` when `worker: true` and `provider: 'claude'`
2. claude-workers-bypass-mode · Claude workers on Paseo start in bypass mode · Claude worker started via Paseo CLI fallback (proof): `startWorker` CLI fallback (`paseo run`) passes `--mode bypassPermissions` when `worker: true` and `provider: 'claude'` (including notice-refused fallback), and omits `--mode` for planners (`worker: false`)
3. claude-workers-bypass-mode · Claude workers on Paseo start in bypass mode · Non-Claude worker is unchanged (proof): Existing Pi payload and argv contracts stay unchanged, and neither `settings.modeId` nor `--mode` is set for non-`claude` providers (`codex`, `claude-bridge`)

## Follow-ups raised
- none

## What acceptance does
- Merge change/claude-workers-bypass-mode into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.
