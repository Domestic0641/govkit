# Intent
Items: claude-workers-bypass-mode

## Purpose
> Capability supported and practical owner intent.
- sessions: Today, workers launched on Paseo with the `claude` provider start without a mode setting, so they default to prompting for permission and stall on unattended tasks. Automated contract and unit tests cover both Paseo launch paths (local service and CLI fallback) and non-`claude` providers.

## Ratings & models
> Rule `ratings`; pre-Gate-0 ratings stay `(first guess)` until firm from Parts affected.
Risk: middle: Small localized change to Paseo launch arguments for the claude provider only in launch-core.mjs and launch.mjs; easily reversible and covered by unit and contract tests · raised: Removes interactive tool-approval prompts for unattended claude workers; actions taken before owner intervention cannot be undone by reverting the launcher, though workers remain scoped to repo/worktree tasks rather than live production systems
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
- Add a single pure provider-to-mode helper (`paseoModeFor`) in `govkit/bin/lib/launch-core.mjs` returning `'bypassPermissions'` for `provider === 'claude'` and `null` otherwise.
- Wire both Paseo launch paths (`createAgentRequest` for the local service and `paseo run` CLI fallback in `govkit/bin/lib/launch.mjs`) to pass `settings.modeId` / `--mode` when `paseoModeFor(provider)` is non-null.
- Cover both paths and non-`claude` providers (`pi`, `codex`, `claude-bridge`) in `tests/govkit/launch-contract.test.mjs` and `tests/govkit/launch.test.mjs`.
- Leaves non-`claude` providers unchanged and does not add per-plan or per-role mode configuration.

## Decisions

### Single policy owner for Paseo provider mode
- **Choice:** Define `paseoModeFor(provider)` in `govkit/bin/lib/launch-core.mjs` and use it in both `createAgentRequest` and `govkit/bin/lib/launch.mjs`.
- **Why:** Keeps the provider-to-mode policy in one pure module (`code-design` #1 and #2) so the service request and CLI fallback cannot drift.
- **Rejected:** Duplicating `provider === 'claude'` checks separately in `launch-core.mjs` and `launch.mjs`, which splits one policy across two modules.

## Simpler alternatives considered
- Inlining `provider === 'claude'` directly in both `createAgentRequest` and `launch.mjs`: saves two lines but duplicates the policy boundary; a one-line exported helper in `launch-core.mjs` is equally small and keeps one owner.

## Risks and assumptions
- Assumes: Paseo `create_agent` accepts `settings.modeId: 'bypassPermissions'` and `paseo run` accepts `--mode bypassPermissions` for the `claude` provider (checked: verified against Paseo interfaces at intent).
- Risk: Paseo could rename the `bypassPermissions` mode ID in a future release → isolated to one helper in `launch-core.mjs`, immediately visible on launch failure and trivial to update.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| claude-workers-bypass-mode | Claude workers on Paseo start in bypass mode | Claude worker started with finish notice | `createAgentRequest` includes `settings.modeId: 'bypassPermissions'` when `provider` is `'claude'` | proof |
| claude-workers-bypass-mode | Claude workers on Paseo start in bypass mode | Claude worker started via Paseo CLI fallback | `startWorker` passes `--mode bypassPermissions` to `paseo run` when `provider` is `'claude'` | proof |
| claude-workers-bypass-mode | Claude workers on Paseo start in bypass mode | Non-Claude worker is unchanged | Neither `settings.modeId` nor `--mode` is set for non-`claude` providers (`pi`, `codex`, `claude-bridge`) | proof |

## Execution exceptions
- none

## Actions that need a yes
- none: all edits stay on the change branch and only local focused unit/contract tests are run

## Not included
- Changing permission modes for providers other than `claude`.
- Making the `claude` permission mode configurable per plan or role.

## Parts affected
- `govkit/bin/lib/launch-core.mjs`: add `paseoModeFor(provider)` and include `modeId` in `createAgentRequest` `settings` when non-null · used by: `govkit/bin/lib/launch.mjs` and `tests/govkit/launch-contract.test.mjs`
- `govkit/bin/lib/launch.mjs`: import `paseoModeFor` and append `--mode <mode>` to `paseo run` args when non-null · used by: `startWorker` callers and `tests/govkit/launch.test.mjs`
- `tests/govkit/launch-contract.test.mjs`: add contract tests for `createAgentRequest` `settings.modeId` on `claude` vs non-`claude` providers · used by: fast test lane
- `tests/govkit/launch.test.mjs`: add unit tests for `startWorker` `paseo run --mode` on `claude` vs non-`claude` providers · used by: fast test lane
- Evidence read: `govkit/bin/lib/launch-core.mjs`, `govkit/bin/lib/launch.mjs`, `tests/govkit/launch-contract.test.mjs`, `tests/govkit/launch.test.mjs`

## What changes where

| Part | Where | What changes |
|---|---|---|
| `govkit/bin/lib/launch-core.mjs` | `paseoModeFor`, `createAgentRequest` | Add `paseoModeFor(provider)` returning `'bypassPermissions'` for `'claude'` else `null`; set `settings.modeId` when non-null |
| `govkit/bin/lib/launch.mjs` | `startWorker` (`paseo run` args) | Import `paseoModeFor` and append `--mode <mode>` when non-null |
| `tests/govkit/launch-contract.test.mjs` | `createAgentRequest` contract test | Assert `settings.modeId === 'bypassPermissions'` for `'claude'` and absent for `'pi'`, `'codex'`, `'claude-bridge'` |
| `tests/govkit/launch.test.mjs` | `startWorker` CLI fallback test | Assert `--mode bypassPermissions` passed for `'claude'` and absent for non-`claude` providers |

## Kit text proof
not applicable: no kit text (cards, rules, templates, or standards) is changed.

## Research relied on
- none needed: Paseo `create_agent` `settings.modeId`, `paseo run --mode`, and `bypassPermissions` were verified at intent, and both launch call sites were located directly in `govkit/bin/lib/launch-core.mjs` and `govkit/bin/lib/launch.mjs`.

## Tasks

### Tests
- `createAgentRequest` sets `settings.modeId: 'bypassPermissions'` for `provider: 'claude'` and omits `modeId` for `pi`, `codex`, and `claude-bridge` · prevents `claude` workers from stalling on permission prompts or leaking bypass mode to other providers · unit/contract test in `tests/govkit/launch-contract.test.mjs` · Task 1
- `startWorker` CLI fallback (`paseo run`) includes `--mode bypassPermissions` for `provider: 'claude'` and omits `--mode` for non-`claude` providers · prevents CLI fallback from losing bypass mode or leaking it to other providers · unit test with fake Paseo CLI in `tests/govkit/launch.test.mjs` · Task 1

### Documentation
- none: internal Paseo launch argument change; no user-facing documentation or kit text is affected.

### 1. Set bypassPermissions mode for claude workers on both Paseo launch paths
Realizes: Claude workers on Paseo start in bypass mode
Write: `govkit/bin/lib/launch-core.mjs`, `govkit/bin/lib/launch.mjs`, `tests/govkit/launch-contract.test.mjs`, `tests/govkit/launch.test.mjs`
Read: none
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/launch-core.mjs`: add exported `paseoModeFor(provider)` returning `'bypassPermissions'` for `'claude'` and `null` otherwise, and include `modeId` in `createAgentRequest` `settings` when `paseoModeFor(provider)` is non-null.
- 1.2 `govkit/bin/lib/launch.mjs`: import `paseoModeFor` from `./launch-core.mjs` and append `--mode <mode>` to `paseo run` args when `paseoModeFor(provider)` is non-null.
- 1.3 `tests/govkit/launch-contract.test.mjs`: add contract test verifying `createAgentRequest` sets `settings.modeId: 'bypassPermissions'` for `provider: 'claude'` and omits `modeId` for `'pi'`, `'codex'`, and `'claude-bridge'` (verify red before fix).
- 1.4 `tests/govkit/launch.test.mjs`: add unit test verifying `startWorker` CLI fallback passes `--mode bypassPermissions` for `provider: 'claude'` and omits `--mode` for non-`claude` providers (verify red before fix).
Proof: `node --test tests/govkit/launch-contract.test.mjs tests/govkit/launch.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: executor: mechanical localized change with command-run test proof
