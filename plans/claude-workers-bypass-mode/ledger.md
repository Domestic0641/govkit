# Plan ledger: claude-workers-bypass-mode
phase1-ratings: risk=low openness=low reach=low

---

entry: 1
kind: plan-review
record: plan-ledger
plan: claude-workers-bypass-mode
action: plan-review
route: findings
date: 2026-12-19
session: dc518bd3-bfe2-4704-89fe-6aa1e8d09eec
authority: none needed
base: 4bb93fb99
summary: Findings: keep planner permissions unchanged and correct ratings, task profile, and proof.
reviewer: independent · openai-codex/gpt-6.2-sol
level: review
meaning-unchanged: yes

## Checked
Commit `4bb93fb9955505ddeef9151843b8efca46f11d81`: the change plan and packet's wanted item, sessions purpose and requirements; `govkit/bin/lib/launch-core.mjs`, `govkit/bin/lib/launch.mjs`, their hand-over callers in `hand.mjs` and `hand-standalone.mjs`, the fast launch test files and slow hand-over coverage; `govkit/rules/ratings.md`, `tests/TESTING.md`, `govkit/docs/hand-over.md`, and the packet's code design and testing standards. No plan approval was recorded. No tests run in this review.

## Judgment
Findings; not ready for approval as written. The item serves the sessions purpose by keeping unattended workers from waiting on permission prompts. One pure policy owner and thin transport wiring are appropriate; duplicating the provider check is not simpler to maintain. The planned task has four steps and four files and no evident context-budget issue; it still crosses the separate four-file profile threshold. Openness is low for the stated problem. The packet reports checking the Paseo interfaces at intent; mock-based proof can pin what govkit sends but does not observe native Claude honoring it. No broad research, configuration change or execution exception is warranted. The hand-over guide need not duplicate the exact flags, but the plan's “internal” documentation rationale misses the owner-visible permission change; decide explicitly where to explain the worker-only behavior and what happens to permission prompts.

## Findings
- [corrected] The planned provider-only CLI check would also bypass permissions for native Claude planners, outside the worker-only item. Scope the launch policy to worker callers, list any additional caller and test surfaces in Parts affected, and prove the planner exclusion. · evidence: `startPlanner` and `handPlanningOn` in `govkit/bin/lib/hand.mjs` call `startWorker` with the selected provider and no notice; the CLI branch is shared. · touches: tasks · why: Scoped bypassPermissions to worker callers via fail-closed worker=false default; added hand.mjs and hand-standalone.mjs and planner exclusion tests
- [corrected] Risk is at least middle: this removes an interactive tool-approval guard, not just a launch argument. Account for actions an unattended worker can take before owner intervention, which reverting the launcher cannot undo, and assess whether worker access to live or shared resources calls for high risk. · evidence: `govkit/rules/ratings.md` stakes anchors; `Risks and assumptions` covers only a renamed mode ID. · touches: meaning · why: Raised risk to middle and updated Risks and assumptions for unattended worker actions
- [corrected] Reach is at least middle. Rerate on the corrected Parts affected, including shared session-launch callers even when their behavior must stay unchanged. · evidence: `govkit/rules/ratings.md` rates a few dependent in-use parts or a part others depend on as middle; the plan already names two cooperating launcher modules plus two proof files. · touches: meaning · why: Raised reach to middle on corrected Parts affected including shared callers
- [corrected] Split the four-file task into bounded executor tasks or justify a strong-executor profile. · evidence: the launch-mode task writes four files; `govkit/rules/ratings.md` sets the executor threshold at one to three files and requires splitting or strong-executor for four or more. · touches: tasks · why: Split into two bounded 3-file executor tasks
- [corrected] Pin the affected slow launch coverage in task Proof rather than naming only the fast tests. · evidence: `tests/TESTING.md` requires this when touched code is covered by slow tests; `hand-return.test.mjs` and `hand-rereview.test.mjs` exercise the notice path, while `hand-packets.test.mjs`, `hand-end.test.mjs`, `action-intent.test.mjs`, and `loop-hand.test.mjs` exercise worker or planner CLI starts. · touches: tasks · why: Pinned all six affected slow launch test files in Task 2 Proof
- [corrected] Prove the actual adapter boundaries and put red before the fix in the task order. Assert the mode or its absence on the serialized service request from `startWorker` (the existing `callService` seam can capture it in-process), and on argv when a notice launch falls back to the CLI. Preserve the existing non-Claude payload and argv contracts rather than duplicating them. · evidence: the service scenario currently proposes checking only the request builder; the unit steps list production changes before their red checks. `tests/govkit/launch-contract.test.mjs` already asserts the exact Pi request, and `tests/govkit/launch.test.mjs` the exact Pi argv. · touches: tasks · why: Ordered red tests before production edits and asserted serialized service request and fallback argv while preserving Pi contracts

---

entry: 2
kind: owner-answer
record: plan-ledger
plan: claude-workers-bypass-mode
action: level
route: raised
date: 2026-12-19
session: dc518bd3-bfe2-4704-89fe-6aa1e8d09eec
authority: none needed
base: 64f0a5639
summary: level: risk middle, reach middle (plan claude-workers-bypass-mode)


## Rounds answered
- risk middle, reach middle · raised: risk: Removes interactive tool-approval prompts for unattended claude workers; actions taken before owner intervention cannot be undone by reverting the launcher, though workers remain scoped to repo/worktree tasks rather than live production systems; reach: Touches cooperating session-launch modules and callers (launch-core.mjs, launch.mjs, hand.mjs, hand-standalone.mjs) plus fast and slow launch tests
- ratings: sha256:ca5294616bb7c290a1ce5997ef45998ef7cfc3d03990253cce4045de8d994d62

---

entry: 3
kind: plan-review
record: plan-ledger
plan: claude-workers-bypass-mode
action: plan-review
route: findings
date: 2026-12-19
session: dc518bd3-bfe2-4704-89fe-6aa1e8d09eec
authority: none needed
base: ef8d6a35d
summary: Correct the risk assessment and caller proof before approval.
reviewer: independent · openai-codex/gpt-6.2-astra
level: review
meaning-unchanged: yes

## Checked
Reviewed ef8d6a35d against the complete packet, sessions purpose and item, ratings rule, launch adapter, hand-over callers and fast launch tests. No tests run for this plan review.

## Judgment
Needs correction. Worker-only scope serves the item. One policy owner and two transport checks fit; low openness and middle reach are justified. Both executor tasks have three steps and three write files, with no apparent context-budget issue. Parts affected covers the edits; slow tests are verification only. The item records the behaviour; no separate usage guide is needed.

## Findings
- [corrected] Rate risk high unless enforced isolation is evidenced. · evidence: Write lists and always-ask rules instruct workers but do not restrict shell permissions. Removing tool approval can allow irreversible changes beyond the checkout, which the ratings rule explicitly treats as high risk when other projects could be affected. · touches: meaning · why: Raised risk to high and updated Risks and assumptions to reflect un-sandboxed shell permissions under bypassPermissions
- [corrected] Prove caller classification at the actual hand-over entry points. · evidence: After the adapter task, a direct startWorker test supplying worker: true already passes before either caller changes; it cannot go red as required or detect a missing opt-in. Capture launch output from ordinary and standalone worker hand-overs and check actual planner launches remain excluded. Keep transport-only assertions in the adapter task. · touches: tasks · why: Moved transport-only CLI assertions to Task 1 and updated Task 2 to prove caller classification at actual hand-over entry points (ordinary worker, standalone worker, and planner launches)

---

entry: 4
kind: owner-answer
record: plan-ledger
plan: claude-workers-bypass-mode
action: level
route: raised
date: 2026-12-19
session: dc518bd3-bfe2-4704-89fe-6aa1e8d09eec
authority: none needed
base: a06de48bc
summary: level: risk high (plan claude-workers-bypass-mode)


## Rounds answered
- risk high · raised: risk: Removing interactive tool approval (bypassPermissions) lets an unattended claude worker run shell commands with the host user's permissions; Write lists and always-ask rules are instructions rather than enforced OS sandboxing, so irreversible changes outside the checkout are possible
- ratings: sha256:beaa97e9d177d842be0c8e7d9f2392cb56b10a787f7aa2a721b2b6acbef2f548

---

entry: 5
kind: owner-answer
record: plan-ledger
plan: claude-workers-bypass-mode
action: planning
route: corrected
date: 2026-12-19
session: dc518bd3-bfe2-4704-89fe-6aa1e8d09eec
authority: Yes
base: e8dfd0148
summary: the owner answered 2 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 1
- entry 3

---

entry: 6
kind: approval
record: plan-ledger
plan: claude-workers-bypass-mode
action: planning
route: plan approved
date: 2026-12-19
session: dc518bd3-bfe2-4704-89fe-6aa1e8d09eec
authority: Yes
base: bf66e549b
summary: Add a single pure provider-to-mode helper (`paseoModeFor(provider, {worker = false})`) in `govkit/bin/lib/launch-core.mjs` returning `'bypassPermissions'` only 
approved: meaning
checked: 2026-12-19T04:06:35.388Z
recorded: 2026-12-19T04:08:19.078Z


## Approved
artifact: plans/claude-workers-bypass-mode/change.md @ bf66e549b
intent: sha256:4b2cfd9efe7ee4590a94e7f612b51cd1784e807accffec060c323758552259d5
ratings: sha256:beaa97e9d177d842be0c8e7d9f2392cb56b10a787f7aa2a721b2b6acbef2f548
plan.meaning: sha256:dfc524cee1141147cacaa2f8db7e16dcab8ddc5df3e8e3bd568bcc1966cc80ef
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
plan.tasks: sha256:12def89406f019812b4de3cfba618a54b084125dc4dc6a8cfa76df28b83021d4
## Shown to the owner
### How it will be built

- Add a single pure provider-to-mode helper (`paseoModeFor(provider, {worker = false})`) in `govkit/bin/lib/launch-core.mjs` returning `'bypassPermissions'` only when `worker === true` and `provider === 'claude'`, and `null` otherwise (fail-closed).
- Wire both Paseo launch paths (`createAgentRequest` for the local service and `paseo run` CLI fallback in `govkit/bin/lib/launch.mjs`) to pass `settings.modeId` / `--mode` when `paseoModeFor(provider, {worker})` is non-null.
- Pass `worker: true` only from worker launch callers (`hand.mjs` worker hand-over and `hand-standalone.mjs` standalone research worker), leaving `startPlanner` and `handPlanningOn` in `hand.mjs` excluded (`worker: false`).
- Prove both adapter boundaries (serialized service request via `callService` seam and CLI fallback argv) plus planner and non-`claude` exclusion in fast launch tests and affected slow launch tests.
- Leaves non-`claude` providers and native Claude planners unchanged, and does not add per-plan or per-role mode configuration.

### Simpler alternatives considered

- Inlining `worker && provider === 'claude'` in both `createAgentRequest` and `launch.mjs`: saves two lines but duplicates the policy boundary; a one-line exported helper in `launch-core.mjs` is equally small and keeps one owner.

### Not included

- Changing permission modes for providers other than `claude`.
- Enabling bypass mode for native Claude planners (`startPlanner`, `handPlanningOn`).
- Making the `claude` permission mode configurable per plan or role.

### Risks and assumptions

- Assumes: Paseo `create_agent` accepts `settings.modeId: 'bypassPermissions'` and `paseo run` accepts `--mode bypassPermissions` for the `claude` provider (checked: verified against Paseo interfaces at intent).
- Risk: Removing interactive tool-approval prompts (`bypassPermissions`) lets an unattended `claude` worker run shell commands with the host user's permissions before owner intervention; because `Write:` lists and always-ask rules are instructions rather than enforced OS sandboxing, irreversible changes outside the checkout are possible → risk is rated `high`, bypass mode is strictly scoped to explicit `worker: true` launches (fail-closed `worker: false` default keeps native Claude planners excluded), and the reviewed plan requires owner approval before anything is built.
- Risk: Paseo could rename the `bypassPermissions` mode ID in a future release → isolated to one helper in `launch-core.mjs`, immediately visible on launch failure and trivial to update.

Workers: 2 executor, 0 strong-executor

### The ratings

- Risk: high: Small localized change to Paseo launch arguments for the claude provider only in launch-core.mjs and launch.mjs; easily reversible and covered by unit and contract tests · raised: Removes interactive tool-approval prompts for unattended claude workers; actions taken before owner intervention cannot be undone by reverting the launcher, though workers remain scoped to repo/worktree tasks rather than live production systems · raised: Removing interactive tool approval (bypassPermissions) lets an unattended claude worker run shell commands with the host user's permissions; Write lists and always-ask rules are instructions rather than enforced OS sandboxing, so irreversible changes outside the checkout are possible
- Openness: low: Paseo create_agent settings.modeId and paseo run --mode interfaces and bypassPermissions mode ID are already verified from Paseo
- Reach: middle: Affects only govkit/bin/lib/launch-core.mjs, govkit/bin/lib/launch.mjs, tests/govkit/launch-contract.test.mjs, and tests/govkit/launch.test.mjs · raised: Touches cooperating session-launch modules and callers (launch-core.mjs, launch.mjs, hand.mjs, hand-standalone.mjs) plus fast and slow launch tests

After your yes: it is built and checked by a fresh session, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What the review found

A fresh reviewer reviewed this plan before you were asked. It raised 8 points; what was done about each is below, and the plan above is the plan as it now stands.

1. Found: The planned provider-only CLI check would also bypass permissions for native Claude planners, outside the worker-only item. Scope the launch policy to worker callers, list any additional caller and test surfaces in Parts affected, and prove the planner exclusion.
   Corrected: Scoped bypassPermissions to worker callers via fail-closed worker=false default; added hand.mjs and hand-standalone.mjs and planner exclusion tests
2. Found: Risk is at least middle: this removes an interactive tool-approval guard, not just a launch argument. Account for actions an unattended worker can take before owner intervention, which reverting the launcher cannot undo, and assess whether worker access to live or shared resources calls for high risk.
   Corrected: Raised risk to middle and updated Risks and assumptions for unattended worker actions
3. Found: Reach is at least middle. Rerate on the corrected Parts affected, including shared session-launch callers even when their behavior must stay unchanged.
   Corrected: Raised reach to middle on corrected Parts affected including shared callers
4. Found: Split the four-file task into bounded executor tasks or justify a strong-executor profile.
   Corrected: Split into two bounded 3-file executor tasks
5. Found: Pin the affected slow launch coverage in task Proof rather than naming only the fast tests.
   Corrected: Pinned all six affected slow launch test files in Task 2 Proof
6. Found: Prove the actual adapter boundaries and put red before the fix in the task order. Assert the mode or its absence on the serialized service request from startWorker (the existing callService seam can capture it in-process), and on argv when a notice launch falls back to the CLI. Preserve the existing non-Claude payload and argv contracts rather than duplicating them.
   Corrected: Ordered red tests before production edits and asserted serialized service request and fallback argv while preserving Pi contracts
7. Found: Rate risk high unless enforced isolation is evidenced.
   Corrected: Raised risk to high and updated Risks and assumptions to reflect un-sandboxed shell permissions under bypassPermissions
8. Found: Prove caller classification at the actual hand-over entry points.
   Corrected: Moved transport-only CLI assertions to Task 1 and updated Task 2 to prove caller classification at actual hand-over entry points (ordinary worker, standalone worker, and planner launches)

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

---

entry: 7
kind: evidence
record: plan-ledger
plan: claude-workers-bypass-mode
action: execute
route: delivered
date: 2026-12-19
session: dc518bd3-bfe2-4704-89fe-6aa1e8d09eec
authority: none needed
base: f9e111faf
summary: Added Claude worker bypass mode to Paseo service and CLI launch paths.
task: 1
outcome: done
worker: tasks-20261219040837 · openai-codex/gpt-6.1-terra

## Done
Added the shared mode decision and request shaping in govkit/bin/lib/launch-core.mjs, forwarded worker and applied the mode on service and CLI paths in govkit/bin/lib/launch.mjs, and added adapter contract tests in tests/govkit/launch-contract.test.mjs.

## Proof observed
- Command: node --test tests/govkit/launch-contract.test.mjs
- Expected: exits 0 with all tests passing.

Before production edits, the three new tests failed on missing mode in service, direct CLI and fallback CLI. After edits, exit 0: 19 tests passed.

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
plan: claude-workers-bypass-mode
action: execute
route: delivered
date: 2026-12-19
session: dc518bd3-bfe2-4704-89fe-6aa1e8d09eec
authority: none needed
base: f9e111faf
summary: Worker callers opt into Claude bypass mode while planner launches remain excluded.
task: 2
outcome: done
worker: tasks-20261219040950 · openai-codex/gpt-6.1-terra

## Done
- Added caller-level Claude tests for change research, standalone research, initial planner launch and planning handover in tests/govkit/launch.test.mjs; preserved existing Pi assertions.
- Set worker: true for worker handovers in govkit/bin/lib/hand.mjs and govkit/bin/lib/hand-standalone.mjs; planner calls remain unchanged.

## Proof observed
- Command: node --test tests/govkit/launch.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-end.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/loop-hand.test.mjs
- Expected: exits 0 with all tests passing.

Before the caller changes, the command failed on both new worker bypass assertions; the planner assertion passed. After the changes, it exited 0: 285 passed, 0 failed.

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
kind: delivery-review
record: plan-ledger
plan: claude-workers-bypass-mode
action: delivery-review
route: passed
date: 2026-12-19
session: dc518bd3-bfe2-4704-89fe-6aa1e8d09eec
authority: none needed
base: 922fe1b9c
summary: Delivery passed: Claude workers on Paseo start in bypassPermissions mode on both service and CLI paths while planners and non-Claude providers remain unchanged.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/launch-contract.test.mjs` · exit 0 · 4.8 s · expected exit 0
    # Subtest: a notice to a session is queued and does not wait, so an active turn is never interrupted or steered
    ok 19 - a notice to a session is queued and does not wait, so an active turn is never interrupted or steered
      ---
      duration_ms: 38.474218
      type: 'test'
      ...
    1..19
    # tests 19
    # suites 0
    # pass 19
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4716.397463
- task 2 · `node --test tests/govkit/launch.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-end.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/loop-hand.test.mjs` · passed · 124.6 s (expected 120 s) · expected exit 0
    # Subtest: hand refuses launches exceeding strong-executor unless verified against structured approval ledger or --owner, and rejects prose-only, replay, post-approval edits, or cross-task transfer
    ok 285 - hand refuses launches exceeding strong-executor unless verified against structured approval ledger or --owner, and rejects prose-only, replay, post-approval edits, or cross-task transfer
      ---
      duration_ms: 4973.127917
      type: 'test'
      ...
    1..285
    # tests 285
    # suites 0
    # pass 285
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 124574.286301

## Mechanical check
- Size: 6 files changed, +96 -10 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 123.1 s (expected 90 s)
    Time: 123.1 s in the run, against 90 s at growing; 833 tests
    Test files over 30 s: tests/govkit/advance.test.mjs 40 s in the run (old)
- Ran long: proof `node --test tests/govkit/launch.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-end.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/loop-hand.test.mjs` of task 2 took 124.6 s (expected 120 s); the project's check took 123.1 s (expected 90 s); it passed, and a follow-up is offered
- Proof lines: task 1 5d26bc06549e; task 2 25e023bb0697
- Inputs: version 1 · project efb4f0cd579a97bc06301a57e7c8611f788793e5d1773188e7a628da290b69c7 · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 421e43f4da802cd809c85ad08a603feb0ea09bfdee0a192181b4b0ed1f11ff16 · proof 2 eac0c53897aa0339778ddb07dc8ceaadf9bbd518a474d9c9897515b340724755
- Verdicts: project passed; task 1 passed; task 2 passed
- Checked on: code 0769f397f64c164b127dc3f555ab8f1637683f56 · default branch 86de2d9ef5c779c94a3096203eb43a59101af392 · project check passed
flags: none

## Checked
- Commit range `bf66e549b..922fe1b9c` (HEAD `922fe1b9c`)
- Diff across all 6 changed code/test files: `govkit/bin/lib/launch-core.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-standalone.mjs`, `tests/govkit/launch-contract.test.mjs`, `tests/govkit/launch.test.mjs`
- Plan, item `claude-workers-bypass-mode`, capability `sessions`, evidence entries 7 and 8, and mechanical check output

## Judgment
Passed.

- **Scope and approvals:** All edits stay within approved `# Intent`, the 6 planned files, and clear of `Not included` (non-`claude` providers and native Claude planners remain unchanged; no per-plan or per-role mode configuration was added). No always-ask actions were planned or taken.
- **Code design and testing standards:** `paseoModeFor(provider, {worker = false} = {})` in `govkit/bin/lib/launch-core.mjs` provides a single pure, fail-closed policy owner; `govkit/bin/lib/launch.mjs` stays a thin I/O adapter forwarding `worker` to `createAgentRequest` and `paseo run`; only worker callers (`hand.mjs` worker hand-over and `hand-standalone.mjs`) opt in with `worker: true`, leaving `startPlanner` and `handPlanningOn` excluded. Tests stub only at the Paseo adapter boundary, clean up temporary directories, and were verified red before production edits and green after.
- **Criteria and proof:**
  - *Claude worker started with finish notice:* confirmed by `notice requests set bypass mode only for Claude workers` in `tests/govkit/launch-contract.test.mjs` (task 1 proof: exit 0, 19/19 passed), asserting `settings.modeId === 'bypassPermissions'` on the serialized `create_agent` request via `callService`.
  - *Claude worker started via Paseo CLI fallback:* confirmed by `direct start sets bypass mode only for Claude workers` and `notice refusal fallback sets bypass mode only for Claude workers` in `tests/govkit/launch-contract.test.mjs` (task 1 proof) and caller-level tests for change research and standalone research in `tests/govkit/launch.test.mjs` (task 2 proof: exit 0, 285/285 passed across fast and affected slow tests).
  - *Non-Claude worker is unchanged:* confirmed by `MODE_CASES` (`codex`, `claude-bridge`, `pi`) in `tests/govkit/launch-contract.test.mjs` plus preserved Pi assertions in `tests/govkit/launch-contract.test.mjs` and `tests/govkit/launch.test.mjs`, and the passing project check (833/833 tests).
  - *Planner exclusion:* confirmed by `worker: false` cases in `tests/govkit/launch-contract.test.mjs` and `Claude planner starts and planning handovers omit bypass mode` in `tests/govkit/launch.test.mjs`.

## Findings
none

---

entry: 10
kind: completion
record: plan-ledger
plan: claude-workers-bypass-mode
action: completion
route: accepted
date: 2026-12-19
session: dc518bd3-bfe2-4704-89fe-6aa1e8d09eec
authority: Yes
base: f2a8bb716
summary: accepted: Add a single pure provider-to-mode helper (`paseoModeFor(provider, {worker = false})`) in `govkit/bin/lib/launch-core.mjs` returning `'bypassPermissio
outcome: accepted
checked: 2026-12-19T04:26:38.784Z
recorded: 2026-12-19T04:44:48.716Z


## Approved
artifact: plans/claude-workers-bypass-mode/change.md
delivery: sha256:16287d8a419f2a5e552fe01d6d8524e292bf0362edc0548fd3ab6c83fdf6674e
items: claude-workers-bypass-mode

## Shown to the owner
### Diff summary

- `- govkit/bin/lib/hand-standalone.mjs: +1 -1`
- `- govkit/bin/lib/hand.mjs: +1 -1`
- `- govkit/bin/lib/launch-core.mjs: +7 -2`
- `- govkit/bin/lib/launch.mjs: +7 -5`
- `- tests/govkit/launch-contract.test.mjs: +38 -0`
- `- tests/govkit/launch.test.mjs: +42 -1`

### What the agent proved

- task 1: done — Added Claude worker bypass mode to Paseo service and CLI launch paths.
- task 2: done — Worker callers opt into Claude bypass mode while planner launches remain excluded.
- delivery check: passed

### Human acceptance

1. claude-workers-bypass-mode · Claude workers on Paseo start in bypass mode · Claude worker started with finish notice (proof): Serialized `create_agent` service request from `startWorker` includes `settings.modeId: 'bypassPermissions'` when `worker: true` and `provider: 'claude'`
2. claude-workers-bypass-mode · Claude workers on Paseo start in bypass mode · Claude worker started via Paseo CLI fallback (proof): `startWorker` CLI fallback (`paseo run`) passes `--mode bypassPermissions` when `worker: true` and `provider: 'claude'` (including notice-refused fallback), and omits `--mode` for planners (`worker: false`)
3. claude-workers-bypass-mode · Claude workers on Paseo start in bypass mode · Non-Claude worker is unchanged (proof): Existing Pi payload and argv contracts stay unchanged, and neither `settings.modeId` nor `--mode` is set for non-`claude` providers (`codex`, `claude-bridge`)

### What acceptance does

- Merge change/claude-workers-bypass-mode into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.

## Scenarios
- claude-workers-bypass-mode · Claude workers on Paseo start in bypass mode · Claude worker started with finish notice: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all tests passing.
- claude-workers-bypass-mode · Claude workers on Paseo start in bypass mode · Claude worker started via Paseo CLI fallback: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all tests passing.
- claude-workers-bypass-mode · Claude workers on Paseo start in bypass mode · Non-Claude worker is unchanged: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all tests passing.

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
- Merged: f2a8bb716 (change/claude-workers-bypass-mode) into main
- sessions: added R15 · Claude workers on Paseo start in bypass mode
- Items delivered: claude-workers-bypass-mode
