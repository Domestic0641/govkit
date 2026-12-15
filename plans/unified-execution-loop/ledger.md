# Plan ledger: unified-execution-loop

---

entry: 1
kind: approval
record: plan-ledger
plan: unified-execution-loop
action: planning
route: plan written
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: yes
base: f27dde47b
summary: Every worker task (`Where: a worker`) runs serially as an isolated single-task unit through one code-owned execution loop with uniform pre-launch snapshots, pin
approved: meaning
checked: 2026-12-15T15:47:16.076Z
recorded: 2026-12-15T15:50:49.770Z


## Approved
The Meaning part of plans/unified-execution-loop/plan.md as checked (fingerprint 759ad0639e5f).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should automatic cold retries be limited to Verify: command tasks on cheap-executor (1 retry + 1 escalation to executor) and executor (1 retry, no escalation), with zero automatic retries for normal-planner, strong-architect, structural/observation failures, timeouts, and repeated identical failures?**

- Recommended: cheap-executor + command: 1 cold retry on cheap-executor, then 1 escalation to executor; executor + command: 1 cold retry on executor (no escalation); normal-planner / strong-architect (any mode): 0 automatic retries; structural / observation failures, timeouts, and repeated identical failures: 0 automatic retries (stop straight to planner).
- Other options, not recommended: Retrying normal-planner or escalating executor to normal-planner automatically — risks silent cost spikes without planner judgment.
- Why: Bounds cost on expensive judgment/architect profiles while keeping automatic recovery for deterministic command-verified execution tasks.

### How it will be built

- Every worker task (`Where: a worker`) runs serially as an isolated single-task unit through one code-owned execution loop with uniform pre-launch snapshots, pinned `Write`/`Read` boundaries, and code-run verification.
- The binary `Mechanical: eligible | ineligible` gate and multi-task ordinary hand batching are replaced by orthogonal task parameters (`Profile`, `Write`, `Read`, `Verify: command | structural | observation`) and profile-bounded cold retries (zero automatic retries for `normal-planner` and `strong-architect`).
- `Where: here` tasks remain explicit loop-yield points that wake the planner; routine worker dispatches, retries, and escalations do not wake the planner.
- Standards (`testing.md`, `refactoring.md`), the plan template, the execute card, and three capabilities (`execution`, `planning`, `sessions`) are aligned so every task is sliced as an independently verifiable unit.
- Left out: in-session Paseo repair (deferred; cold retries with a bounded failure-and-diff envelope are used), a mechanical test-weakening assertion-diff flag in `deliver-check` (deferred to a follow-up), and changes to `research-completeness` implementation.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Task contract | `plan.mjs`, `records/plan.md` | `PLAN_FORMAT = 'unified-1'`; `Verify: command \| structural \| observation` replaces `Mechanical:`; `Write: none` enforces read-only; `atomic-1`/legacy plans remain readable. |
| Unified queue & dispatch | `action-core.mjs`, `action.mjs`, `loop.mjs` | Every pending `Where: a worker` task runs serially through `govkit loop start <name>` as an isolated single-task unit; `Where: here` yields to the planner; multi-task batching removed. |
| Pinning & return checks | `hand-core.mjs`, `hand.mjs` | Uniform pre-launch snapshot, `hand.json.assignment` pinning, `Write` boundary check, and `pinnedProblem`/`retryProblem` enforcement on every worker task. |
| Loop engine & retries | `loop-core.mjs`, `loop.mjs` | Delete `eligiblePrefix`, `loopQueueOf`, `readOnlyPolicy`, `LOOP_PROFILES`; parameterize `policy` with `verify` mode checks and profile-bounded cold retry/escalation ceilings. |
| Governance & standards | `capabilities/`, `cards/execute.md`, `standards/` | Update R7, R13, R16, execute card, and testing/refactoring standards within existing `text-limits.txt` and `start-limits.txt` byte budgets. |

### Simpler alternatives considered

- Keeping `Mechanical: eligible | ineligible` and widening `LOOP_PROFILES` to include `executor`: rejected because it preserves two dispatch paths (batched ordinary hands vs. single-task loop), leaves `normal-planner`/`strong-architect` tasks without pre-launch snapshots or write-boundary enforcement, and keeps waking the planner between tasks.
- Adding a second assignment schema for non-mechanical loop tasks: rejected because `hand.json.assignment` already carries the pinned terms, commit, hash, and snapshot; generalizing it avoids parallel validation paths.

### Risks and assumptions

- Assumes: `untangle-bin-lib-cycles` SCC2 layering (`deliver -> record-cmd -> hand -> complete -> level -> loop -> action`) is in base `f27dde47b` (checked: `#313`).
- Assumes: All four kit-text files (`testing.md`, `refactoring.md`, `records/plan.md`, `cards/execute.md`) can stay at or below their current `text-limits.txt` and `start-limits.txt` byte limits (checked: `#314` byte counts and replacement lengths).
- Risk: Tightening `hand.json.assignment` pinning and removing `leadingWorkerTasks` batching could break existing test fixtures that expect batched `--tasks 1,2` or `Mechanical:` fields → mitigated by updating affected test suites in the same task as each contract change and keeping `'atomic-1'` read compatibility.
- Risk: Reintroducing a circular import between `hand.mjs` and `loop.mjs` → mitigated by keeping shared loop/hand identity and retry policy in `hand-core.mjs` / `loop-host.mjs` and running `tests/govkit/code-boundaries.test.mjs`.

### The ratings

- Risk: high: Changes core execution loop orchestration, task contract validation, hand assignment pinning, and three capability requirements; a defect could break worker dispatch, write-boundary enforcement, or recovery across all governed changes.
- Openness: middle: Target direction (one loop, orthogonal parameters, cold retries, independently verifiable slicing) is clear; exact verification-mode checks, profile retry ceilings, and legacy plan compatibility are settled here.
- Reach: high: Touches plan, action, hand, loop, and deliver modules, kit standards (testing, refactoring), plan template, execute card, and three capabilities (execution, planning, sessions).

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 13057 words now, 12957 words planned (−100 words, −0.8%)
- govkit/records/plan.md: 1065 words now, 980 words planned (−85 words, −8.0%)
- govkit/cards/execute.md: 314 words now, 302 words planned (−12 words, −3.8%)
- govkit/standards/testing.md: 692 words now, 695 words planned (+3 words, +0.4%)
- govkit/standards/refactoring.md: 267 words now, 261 words planned (−6 words, −2.2%)

Removed to pay for it:
- govkit/records/plan.md: "> Mechanical: eligible only for a small task with one short proof command and no judgment or final wording." (18 words)
- govkit/records/plan.md: "Mechanical: … reason>" (84 words)
- govkit/cards/execute.md: "2. delegate hand-tasks · Hand the next task or group the command names when the last one is back." (19 words)
- govkit/cards/execute.md: "A failed proof is retried only with a correction for a known cause; the proof itself is never changed to pass. A costly or external run gets at most two more attempts." (32 words)
- govkit/standards/testing.md: "The plan names the tests that prove the change does what it promises: each is committed before the code it proves and changed afterwards only by a plan correction, so that the promise does not bend to the code." (39 words)
- govkit/standards/refactoring.md: "4. Decompose for cheap execution: produce the seam and test disposition tables in planning or research before delegating, then slice callee-first with one module or one test file per mechanical task and exact write boundaries." (35 words)

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- main-session-did-not-use-govkit-planning-20261214 · Main session did not use govkit planning and research hand-over for audit leading to proposed items (open when the Meaning was checked)
- check-lock-mjs-s-treestate-and-stopowned-20261214 · `check-lock.mjs`'s `treeState` and `stopOwnedTree` report a killed group as live while the caller blocks in `Atomics.wait` and cannot reap its own child (open when the Meaning was checked)
- allow-govkit-follow-up-merge-to-merge-a-20261214 · Allow govkit follow-up merge to merge a duplicate into a taken follow-up (open when the Meaning was checked)
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- git-apply-of-a-patch-kept-under-govkit-i-20261213 · `git apply` of a patch kept under `.govkit/` is a manual step a planner could avoid by committing the test-only correction through a worker's own diff (open when the Meaning was checked)
- automatically-start-independent-intake-f-20261212 · Automatically start independent intake from any session or workspace without the owner switching (open when the Meaning was checked)
- correct-the-separate-branch-created-noti-20261211 · Correct the separate branch-created notices that still say no commit precedes plan approval (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- choose-the-tests-a-change-runs-from-the-20261209 · Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none (open when the Meaning was checked)
- a-trial-harness-script-that-makes-the-pr-20261209 · A trial harness script that makes the project, sets each moment's starting state with the kit's commands and a Paseo stub, and starts or answers a run (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)
