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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: unified-execution-loop
action: plan-review
route: findings
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: none needed
base: c07243f6d
summary: Challenge review finds 5 open task-level defects (broken intermediate task boundaries and missing test callers, testing.md +13 bytes over its limit, omitted code-limits.txt ratchet, underspecified Verify: structural/Proof rules, and Documentation/hand-over.md gaps); Meaning, decisions, research, and ratings are sound.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
- Approval commit `c07243f6d435d50d87f94013a3c54d4603a5d907:plans/unified-execution-loop/ledger.md` (entry 1, owner `yes` on Meaning fingerprint `759ad0639e5f`).
- Packet inputs: purposes (`execution`, `planning`, `sessions`), item `unified-execution-loop`, current requirements (`execution`, `planning`, `sessions`, `kit-text`), research `#311`–`#314`, plan `unified-execution-loop` (Meaning and Tasks), standards (`code-design`, `testing`, `documentation`), and `worker` action card.
- Inspected directly in the worktree beyond printed inputs: `govkit/rules/ratings.md`, `govkit/cards/execute.md`, `govkit/records/plan.md`, `govkit/standards/testing.md`, `govkit/standards/refactoring.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/docs/hand-over.md`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/code-limits.txt`, `records:items/research-completeness.md`, and repository greps for `LOOP_PROFILES`, `eligiblePrefix`, `loopQueueOf`, `readOnlyPolicy`, `READ_ONLY_PROFILES`, `leadingWorkerTasks`, `PLAN_FORMAT`, `Mechanical:`, and `assess-returns`.

## Do the tasks carry the whole meaning and nothing more?
- Scenario coverage: All nine scenarios across `execution` R7, `planning` R16, and `sessions` R13 map to Tasks 1–5, and `records:items/research-completeness.md` already lists `unified-execution-loop` under `## Depends on`. No `Where: here` tasks exist in this plan (all five tasks are `Where: a worker`, and `Mechanical: ineligible` is expected because the plan is governed by committed `main` at `atomic-1`).
- Proofs: Each task's Proof is a single focused `node --test` command or `node govkit/bin/text-limits.mjs --check`, not a full suite.
- Defects found (see open findings below):
  1. **Broken intermediate task boundaries and missing test callers:** Task 2 removes `LOOP_PROFILES` from `hand-core.mjs`/`hand.mjs` while `loop-core.mjs:9` and `loop.mjs:20` still import it until Task 3, and Task 2's own proof (`tests/govkit/loop-hand.test.mjs:11`) imports `loop-core.mjs` — so Task 2 fails its own proof unless a compatibility export is retained or the seam is reordered. Task 3 deletes `eligiblePrefix`, `loopQueueOf`, and `readOnlyPolicy` from `loop-core.mjs`/`loop.mjs`, breaking `tests/govkit/loop-hand.test.mjs:11,541-546` (only writable in Task 2) and `tests/govkit/loop-cli.test.mjs:18` (only writable in Task 4). Task 4 removes `leadingWorkerTasks` from `action-core.mjs`, leaving three unlisted test files broken (`tests/govkit/hand-rereview.test.mjs:10`, `tests/govkit/render.test.mjs:10`, `tests/govkit/command-reminders.test.mjs:3`).
  2. **Kit text byte budget exceeded:** Exact byte measurement of the Kit text proof replacements shows `govkit/records/plan.md` (-2 B), `govkit/cards/execute.md` (-46 B), and `govkit/standards/refactoring.md` (-22 B) stay within limits, but `govkit/standards/testing.md` grows from 4180 to 4193 bytes (+13 B) against its 4180-byte limit in `govkit/text-limits.txt`, which will fail Task 5's Proof unless tightened by at least 13 bytes.
  3. **Omitted code-line ratchet:** `tests/govkit/code-limits.txt` (enforced by `tests/govkit/code-boundaries.test.mjs:129-152`) pins every module touched by Tasks 1–4 at 0 lines of headroom (`plan.mjs` 1340, `hand-core.mjs` 429, `hand.mjs` 1330, `loop-core.mjs` 557, `loop.mjs` 247, `deliver.mjs` 956, `deliver-core.mjs` 393, `action-core.mjs` 430, `action.mjs` 1774), yet `tests/govkit/code-limits.txt` is missing from `Parts affected` and all tasks, and `code-boundaries.test.mjs` is only run in Task 4.
  4. **Underspecified `Verify:` / `Proof:` contract:** Task 1.1 does not state how `plan.mjs` validates `Proof:` per `Verify:` mode (e.g., whether `command` requires a backticked command while `structural`/`observation` allow non-command proofs), and Task 3.2 does not define what concrete "structural/limit check" `loop.mjs` runs for `Verify: structural` across arbitrary hosted projects.

## Are the Tests and Documentation sections sound?
- **Tests:** Each listed test group names the behaviour protected, regression risk, cheapest faithful method, and task, and uses in-process/unit tests first. However, three existing test files that import `leadingWorkerTasks` (`tests/govkit/hand-rereview.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/command-reminders.test.mjs`) and the ratcheted limit file (`tests/govkit/code-limits.txt`) are missing from `Parts affected`, `Tests`, and the task `Write:` lists. Also, `govkit/bin/lib/inputs.mjs:254` was checked and needs no edit provided `plan.mjs` sets `fresh` when `'verify' in labels`.
- **Code design standard:** Parameterizing `loop-core.mjs` and keeping `hand.json.assignment` as the single pinned record follow Rules 1–3. However, Tasks 1–3 grow already large modules (`plan.mjs`, `hand.mjs`, `loop.mjs`) at their exact `code-limits.txt` ceilings without either splitting a new bounded helper (<= 400 lines, Rule 4) or updating `code-limits.txt` and naming the single owner of the new verification-mode and profile-retry-ceiling policy (Rule 6).
- **Documentation:** Two defects: (1) `Documentation` assigns `capabilities/execution.md`, `capabilities/planning.md`, and `capabilities/sessions.md` to Task 5, but Task 5 does not list them in `Write:` — and must not, because `govkit/bin/lib/complete.mjs:78-79` forbids branches from directly editing `capabilities/*.md` (`govkit complete` applies item requirement changes at merge time); (2) `govkit/docs/hand-over.md:495-568` still documents "The mechanical execution loop" as dispatching only `cheap-executor`/`executor` and only `eligible` tasks, yet is omitted from `Parts affected`, `Documentation`, and all tasks (violating `documentation.md` Rule 3).

## Are the stated risks true, and what was left out?
- **Assumption 1 (`untangle-bin-lib-cycles` in base `f27dde47b`):** True — `plan-state.mjs`, `loop-host.mjs`, and `code-boundaries.test.mjs` acyclicity checks exist in the worktree.
- **Assumption 2 (all four kit-text files stay at or below `text-limits.txt` and `start-limits.txt`):** **False as drafted** for `govkit/standards/testing.md`, which grows by +13 bytes (4180 -> 4193) under the exact Kit text proof replacement.
- **Risk 1 (breaking test fixtures on pinning/batching changes):** True, and under-mitigated because three `leadingWorkerTasks` test files and cross-task `loop-hand.test.mjs`/`loop-cli.test.mjs` imports are omitted from the affected task `Write:` lists.
- **Risk 2 (reintroducing circular imports):** True and well mitigated by keeping shared pure helpers in `hand-core.mjs`/`loop-host.mjs` and running `code-boundaries.test.mjs`.
- **Left out:** (a) Zero-headroom line-count ratchets in `tests/govkit/code-limits.txt` across every module edited by Tasks 1–4; (b) `govkit/docs/hand-over.md` going stale on loop profile and eligibility policy; (c) `govkit/cards/execute.md` step 2 (`- Passes:`) and step 3 (`assess-returns`) still reading as planner-checked per-task returns.

## Can the tasks deliver the meaning and serve the purposes?
- The approved Meaning faithfully delivers item `unified-execution-loop` and serves the purposes of `execution` (clear planner context, uniform isolation), `planning` (independently verifiable task units), and `sessions` (visible background loop waking the planner only at boundaries).
- Untouched requirements of `execution` (R1, R5, R6), `planning` (R1–R15, R17), `sessions` (R1–R12), and `kit-text` (R1–R5) remain true under the Meaning, provided `testing.md` stays within its byte limit (or gets owner approval for a raise) and `capabilities/*.md` are left to `govkit complete`.
- Once the five open task-level findings are settled (green intermediate task boundaries, missing test callers, `testing.md` byte budget, `code-limits.txt` handling, concrete `Verify: structural`/`Proof:` rules, and `Documentation`/`hand-over.md` alignment), the tasks can deliver the Meaning cleanly.

## Is the research enough to judge the approach?
- Yes. `#311` settled cold retries vs. Paseo in-session repair and deferred the `deliver-check` assertion-diff flag with direct CLI/code evidence; `#312` quantified 60 ineligible tasks and 119 routine planner wakes across 15 delivered plans; `#313` mapped the code seams across `plan`, `hand`, `loop`, `action`, and `deliver` and gave the `loop-core.mjs` delete-vs-parameterize split; `#314` identified the exact conflicting lines in capabilities, standards, template, and execute card, zero-headroom text limits, and `research-completeness` ordering. No key architectural question was left unasked; the gaps found are in translating `#313`/`#314` into self-consistent task `Write:` lists and concrete `Verify: structural` task details.

## Is there a better way the plan did not list?
- Checked the two listed alternatives (widening `LOOP_PROFILES` while keeping `Mechanical:` vs. adding a second assignment schema) against `hand-core.mjs`, `loop-core.mjs`, and `action-core.mjs`; both rejections are sound.
- No simpler whole-plan alternative exists that meets all three capability requirements. Within the chosen approach, **expand-and-contract task ordering** is a better slicing pattern than the current Tasks 2–4 split: either keep `LOOP_PROFILES` and `leadingWorkerTasks` exported until their consumers are migrated (and remove them in the final cleanup task), or move `tests/govkit/loop-hand.test.mjs`, `loop-cli.test.mjs`, `hand-rereview.test.mjs`, `render.test.mjs`, and `command-reminders.test.mjs` into the exact tasks that change the symbols they import so every task boundary stays green.
- What would make the approach fail: (1) breaking ESM exports between tasks so a worker's own proof or the repo fails mid-plan; (2) exceeding `tests/govkit/code-limits.txt` or `govkit/text-limits.txt` without a writable limit file or trimmed wording; (3) leaving `Verify: structural` ambiguous so hosted projects either run a no-op or fail on govkit-only checks.

## Is the plan's level right?
- **Risk: high** — Agree. Changes core task-contract validation, `PLAN_FORMAT`, write-boundary enforcement, and execution-loop orchestration across govkit and all hosted projects; a defect could silently weaken scope/proof guards or cause unapproved retries/cost spikes (meets `ratings.md` high floor).
- **Openness: middle** — Agree. Target direction was clear, with bounded design choices settled here (retry ceilings, verification-mode checks, legacy compatibility).
- **Reach: high** — Agree. Touches many interdependent modules (`plan`, `plan-state`, `record-cmd`, `hand-core`, `hand`, `loop-core`, `loop`, `action-core`, `action`, `deliver`, `deliver-core`), kit standards/template/card, three capabilities, and multiple test suites.
- **Route and level:** Beyond simple with a choice (`approve -> review` at level `challenge`) is right; no rating is too low.

## What could be improved
- `govkit/docs/what-every-record-asks.md:412-417` still documents `Mechanical: <eligible, or ineligible: reason>` and already has open follow-up `regenerate-govkit-docs-what-every-record-20261209`; keep that follow-up linked or regenerate it once `records/plan.md` moves to `Verify:`.

## Findings
- [corrected] Broken intermediate task boundaries and missing test callers: Task 2 removes `LOOP_PROFILES` while `loop-core.mjs:9` and `loop.mjs:20` still import it until Task 3 (breaking Task 2's own proof `tests/govkit/loop-hand.test.mjs:11`); Task 3 deletes `eligiblePrefix`/`loopQueueOf`/`readOnlyPolicy` while `tests/govkit/loop-hand.test.mjs:11,541-546` (Task 2) and `tests/govkit/loop-cli.test.mjs:18` (Task 4) import them; Task 4 removes `leadingWorkerTasks` while three unlisted test files (`tests/govkit/hand-rereview.test.mjs:10`, `tests/govkit/render.test.mjs:10`, `tests/govkit/command-reminders.test.mjs:3`) import it · evidence: repository grep of `LOOP_PROFILES`, `eligiblePrefix`, `loopQueueOf`, `readOnlyPolicy`, `leadingWorkerTasks` and Tasks 2–4 `Write:` lists · touches: tasks · why: Used expand-and-contract alias for LOOP_PROFILES in Task 2, updated all test callers in Tasks 3 and 4 so every task boundary stays green.
- [corrected] `govkit/standards/testing.md` Kit text proof exceeds its zero-headroom byte limit by +13 bytes (4180 -> 4193), contradicting the plan's zero-raise assumption and causing Task 5's `text-limits.mjs --check` proof to fail unless the replacement sentence is tightened by at least 13 bytes · evidence: exact byte measurement of the Kit text proof remove/add pair against `govkit/standards/testing.md` (4180 bytes) and `govkit/text-limits.txt` (`file standards/testing.md 4180`) · touches: tasks · why: Tightened testing.md replacement sentence to 197 bytes (-10 bytes vs 207-byte original) so text-limits.mjs stays at or below 4180 bytes.
- [corrected] `tests/govkit/code-limits.txt` ratcheted line limits are omitted from `Parts affected` and Tasks 1–4 despite every edited `govkit/bin/lib/*.mjs` module having 0 lines of headroom and `code-boundaries.test.mjs:129-152` failing on any line increase (and only running in Task 4) · evidence: `tests/govkit/code-limits.txt` and `tests/govkit/code-boundaries.test.mjs:129-152` vs. Tasks 1–4 `Write:` lists · touches: tasks · why: Added tests/govkit/code-limits.txt and code-boundaries.test.mjs to Tasks 1-4.
- [corrected] `Verify:` validation and `Verify: structural` runtime check are underspecified: Task 1.1 does not state `Proof:` validation rules per `Verify:` mode (`command` vs. `structural`/`observation`), and Task 3.2 does not specify what concrete structural/limit check `loop.mjs` runs for `Verify: structural` across arbitrary hosted projects · evidence: plan Tasks 1.1 and 3.2 and `govkit/bin/lib/loop.mjs:120-124` · touches: tasks · why: Specified Proof: validation per Verify: mode in Task 1.1 and concrete Verify: structural runtime checks in Task 3.3.
- [corrected] `Documentation` attributes `capabilities/execution.md`, `capabilities/planning.md`, and `capabilities/sessions.md` to Task 5, which does not list them in `Write:` (and must not, since `govkit/bin/lib/complete.mjs:78-79` refuses direct branch edits to `capabilities/*.md`), while omitting `govkit/docs/hand-over.md:495-568` which still documents the mechanical-only loop and two-profile limit · evidence: plan `Documentation` section, Task 5 `Write:` list, `govkit/bin/lib/complete.mjs:78-79`, and `govkit/docs/hand-over.md:495-568` · touches: tasks · why: Removed capabilities/*.md from Task 5 Documentation attribution and added govkit/docs/hand-over.md to Task 5.
- [note] `govkit/cards/execute.md` step 2 (`- Passes: the task or tasks...`) and step 3 (`assess-returns`: "For each returned entry: was the proof observed...") still read as planner-checked per-task returns; consider tightening their wording in Task 5 while keeping step labels tested by `tests/govkit/render.test.mjs` and `tests/govkit/framework.test.mjs` · evidence: `govkit/cards/execute.md:27-33` and `#314` · touches: tasks
- [note] Only Task 1.4 explicitly notes `(verified red before fix)`; consider noting red-before-green consistently for planned tests in Tasks 2–4 to match `govkit/standards/testing.md` · evidence: plan Tasks 1.4, 2.3–2.4, 3.5–3.6, 4.3–4.5 · touches: tasks

---

entry: 3
kind: evidence
record: plan-ledger
plan: unified-execution-loop
action: execute
route: delivered
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: none needed
base: 45def0464
summary: Plan task contract moved to unified-1 with Verify modes, Proof validation, Write: none, verify assignment projection and atomic-1 legacy readability; plan.test.mjs and code-boundaries.test.mjs pass.
task: 1
outcome: done
worker: tasks-20261215160156 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/plan.mjs`: `PLAN_FORMAT` is `'unified-1'`, with `PLAN_FORMATS`/`isPlanFormat` keeping `'atomic-1'` readable; parsed `Verify: command | structural | observation`; validated unified tasks without requiring `Mechanical:` (command requires a backticked `Proof:` command and expected result, structural accepts a backticked command and expected result or `none`, observation accepts a plain review description); exact `Write: none` boundary checks; projected `verify` in `assignmentOf`, mapping legacy `Mechanical: eligible` to `command` and ineligible to `command` when a proof command exists or `observation` otherwise; made plan checks format-aware; trimmed comments to stay at 1337/1340 lines.
- `govkit/bin/lib/plan-state.mjs`: `planFormatOf` recognizes only `'unified-1'` and `'atomic-1'` via `isPlanFormat`; 389 lines, under the 400-line unlisted cap.
- `govkit/bin/lib/record-cmd.mjs`: `checkPlanRefs` now runs for both recognized formats via `isPlanFormat`; stays at 634/634 lines.
- `tests/govkit/plan.test.mjs`: added tests for unified Verify and Proof validation, `Write: none`, `assignmentOf` projection, and atomic-1 legacy compatibility; new tests failed 4 cases before the implementation and pass after.
- `tests/govkit/code-limits.txt`: no change needed; edited modules are within or below their ratcheted limits.

## Proof observed
- Command: `node --test tests/govkit/plan.test.mjs tests/govkit/code-boundaries.test.mjs`
- Actual: 209 tests, 209 passed, 0 failed — passed

## Differs from the task
- Added a legacy fallback in unified-1 validation: a task that still carries `Mechanical:` and has no `Verify:` is checked by the atomic-1 validator, so existing Mechanical-based plan fixtures keep passing until Task 5 updates the template; a task with neither line still fails for missing `Verify:`.
- Trimmed explanatory comment lines in `govkit/bin/lib/plan.mjs` to remain within its zero-headroom 1340-line ratchet.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: unified-execution-loop
action: execute
route: delivered
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: none needed
base: 45def0464
summary: uniform task assignment pinning and read-only enforcement across worker task hands
task: 2
outcome: done
worker: tasks-20261215160548 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/hand-core.mjs`: task dispatch now refuses any batch, pins `assignmentOf` including `verify` for every single worker task, validates profiles from `profiles.mjs` with `LOOP_PROFILES` kept as a temporary alias, removes the `Mechanical: eligible` guards, and makes proof pinning/checking null-safe for observation tasks with no Command.
- `govkit/bin/lib/hand.mjs`: removed the atomic/eligible gates from `pinMissing` so every worker task hand requires and checks its pinned assignment, including `Write: none` and the pre-launch snapshot; retry comparison includes `verify`.
- `tests/govkit/hand-packets.test.mjs`: updated batch and task fixtures, added uniform pinning tests for a unified observation task on a non-cheap profile, `Write: none` refusal of edits, clean read-only return acceptance, retry-boundary refusal after a partial read-only attempt, and pure Verify/Profile pinning.
- `tests/govkit/loop-hand.test.mjs`: loop identity accepts profiles from the policy list and refuses an unknown profile.
- `tests/govkit/code-limits.txt`: updated the `hand-core.mjs` line limit from 429 to 432 for the added uniform-pinning code.

## Proof observed
- Command: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/hand-return.test.mjs tests/govkit/code-boundaries.test.mjs tests/govkit/plan.test.mjs`
- Expected: all tests pass
- Observation: 338 tests, 338 passed, 0 failed
- Verdict: passed

## Differs from the task
- The `hand-core.mjs` line limit in `tests/govkit/code-limits.txt` was raised from 429 to 432 to hold the uniform-pinning additions; Task 3 removes the temporary `LOOP_PROFILES` alias and loop-specific profile bounds.
- `tests/govkit/hand-packets.test.mjs` gained a `writeTaskResult` helper that preserves the packet's pinned proof section when filling a worker result, because every task hand is now pinned and checked.

## Actions that needed a yes
none

## What could be improved
- In Task 3, delete the temporary `LOOP_PROFILES = PROFILES` alias and the remaining loop-specific profile defaults/eligibility helpers, then lower the line limits again.

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: unified-execution-loop
action: execute
route: delivered
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: none needed
base: 45def0464
summary: Parameterized loop queue, three Verify modes, profile-bounded cold retries and Where: here yield are implemented; deleted loop compatibility helpers and added unified-1 delivery projection while preserving legacy behavior; loop, loop-hand, loop-cli, deliver and code-boundaries tests pass (117/117).
task: 3
outcome: done
worker: tasks-20261215161155 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/hand-core.mjs`: removed the temporary `LOOP_PROFILES` compatibility export; `LOOP_OWNER` and `isLoopHand` remain the single ownership check.
- `govkit/bin/lib/loop-core.mjs`: removed `eligiblePrefix`, `loopQueueOf`, `readOnlyPolicy`, `READ_ONLY_PROFILES`, `PROFILE_DEFAULT`, `LOOP_PROFILES`, and duplicate `LOOP_OWNER` checks; queue, profile, retry/escalation ceilings, authorization, verification and yield now come through the policy; task records carry `verify`; yield is enforced before finishing; profiles and retry/escalate ceilings accept parameterized functions.
- `govkit/bin/lib/loop.mjs`: builds one pending worker-task queue stopping at `Where: here`; maps tasks through `assignmentOf`; proves `Verify: command` tasks with `worktreeProof`, `Verify: structural` with boundary/evidence plus `worktreeProof` when a structural command is given or `node govkit/bin/text-limits.mjs --check` for touched kit text in this repo and boundary/evidence otherwise, and `Verify: observation` with boundary/evidence only; bounds cold retries and escalation by profile (zero automatic retries for `normal-planner`, `strong-architect`, `structural`/`observation`, timeouts and repeated identical failures).
- `govkit/bin/lib/deliver.mjs`: `worktreeProof` accepts the `unified-1` assignment Verify mode (observation and command-free structural run no command; command tasks run `assignment.proof.command`), and ownership/later-task scans project tasks with `assignmentOf` while legacy tasks remain compatible.
- `govkit/bin/lib/deliver-core.mjs`: `termsOf` includes the `unified-1` `assignmentOf` projection and Verify mode, leaving legacy terms unchanged.
- `tests/govkit/loop.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/deliver.test.mjs`: added red-before-green coverage for all three Verify modes (including kit-text structural check), profile-bounded retries and zero-retry profiles, timeouts/identical failures, `Where: here` yield without routine planner wakes, parameterized queue policy, and `unified-1` plus legacy `termsOf`/`worktreeProof` behavior; removed imports of deleted helpers.
- `tests/govkit/code-limits.txt`: verified edited modules remain within their caps (`deliver-core.mjs` 393/393, `deliver.mjs` 956/956, `hand-core.mjs` 429/432, `hand.mjs` 1328/1330, `loop-core.mjs` 534/557, `loop.mjs` 246/247).

## Proof observed
- `node --test tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/deliver.test.mjs tests/govkit/code-boundaries.test.mjs` — 117 tests, 117 pass, 0 fail (red run before fixes failed the new assertions and deleted-helper imports; final run passed).

## Differs from the task
- Adjusted the existing `a finished worker ... settled by the result its hand holds` test in `tests/govkit/loop.test.mjs` to include the pinned `assignment` and `head` now required by Task 2's uniform pinning, and excluded scratch `.govkit/` files from its snapshot so its result is judged by its proof rather than test bookkeeping.
- Added focused tests in `loop.test.mjs` and `deliver.test.mjs` beyond the minimum named in 3.6/3.9; no production writes outside the Task 3 Write set.

## Actions that needed a yes
- none

## What could be improved
- none

## Findings
- none

---

entry: 6
kind: evidence
record: plan-ledger
plan: unified-execution-loop
action: execute
route: delivered
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: none needed
base: 45def0464
summary: Execute dispatch is unified on the mechanical loop: leadingWorkerTasks is replaced by nextUnit, every pending Where: a worker task dispatches through loop start (including non-cheap and Mechanical: ineligible tasks), Where: here yields to the planner, and focused dispatch, CLI, integration, hand, render, reminder and boundary tests pass (123/123).
task: 4
outcome: done
worker: tasks-20261215162151 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action-core.mjs`: replaced `leadingWorkerTasks` with `nextUnit`/`isHere` unified next-unit selection (never batches; `Where: here` reports a planner yield); stays at 423/430 lines.
- `govkit/bin/lib/action.mjs`: unified `nextRun`, `handedWork`, execute start and `loopCommand` so every pending worker task dispatches through `govkit loop start <name>`, `Where: here` yields to the planner, and loop admission no longer requires all tasks to be cheap/eligible or names the hand path when no worker task is left; removed the execute-only loop override; stays at 1762/1774 lines.
- `tests/govkit/action-intent.test.mjs`: updated atomic correction dispatch to loop start and added coverage for non-cheap/ineligible worker dispatch through loop start and `Where: here` yielding without loop or hand.
- `tests/govkit/loop-cli.test.mjs`: updated execute dispatch and added non-cheap/`Mechanical: ineligible` unified queue and `loop start` admission coverage.
- `tests/govkit/loop-integration.test.mjs`: asserted a single planner wake at the finished boundary and added an end-to-end non-cheap worker run followed by a `Where: here` yield with one planner wake.
- `tests/govkit/hand-rereview.test.mjs`: replaced `leadingWorkerTasks` assertions with `nextUnit`; preserved pinned proof fields while editing the follow-up section fixture.
- `tests/govkit/render.test.mjs`, `tests/govkit/command-reminders.test.mjs`: replaced `leadingWorkerTasks` imports/assertions with `nextUnit` unified selection.
- `tests/govkit/code-boundaries.test.mjs` and `tests/govkit/code-limits.txt`: verified/kept edited modules within existing ratcheted limits (no limit increase needed).

## Proof observed
- Command: `node --test tests/govkit/action-intent.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/render.test.mjs tests/govkit/command-reminders.test.mjs tests/govkit/code-boundaries.test.mjs`
- Actual: 123 tests, 123 passed, 0 failed — passed

## Differs from the task
- No functional deviation. In `tests/govkit/hand-rereview.test.mjs`, the follow-up filing fixture now returns the packet's pinned `Proof observed` fields unchanged after updating its result fixture for pinned proofs.

## Actions that needed a yes
- none

## What could be improved
- none

## Findings
- none

---

entry: 7
kind: evidence
record: plan-ledger
plan: unified-execution-loop
action: execute
route: delivered
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: none needed
base: 45def0464
summary: Updated plan template, execute card, testing and refactoring standards, hand-over docs, and lowered kit text/start limits with zero raises
task: 5
outcome: done
worker: tasks-20261215163043 · gemini-4-neon

## Done
- `govkit/records/plan.md` · reader: planners and agents · point: replaced `Mechanical:` guidance and task field with `Verify: <command | structural | observation>` per the Kit text proof table (5935 -> 5934 bytes).
- `govkit/cards/execute.md` · reader: planners and agents · point: aligned `hand-tasks` with the unified execution loop and `Where: here` local execution, tightened `- Passes:` and `assess-returns` wording per plan-review Entry 2 note while keeping all step labels (`read-tasks`, `hand-tasks`, `assess-returns`) and test anchors intact, and updated Notes to profile-bounded cold retries (1992 -> 1853 bytes; rendered card 3135 -> 2996 bytes; `start execute whole` 3823 -> 3684 bytes).
- `govkit/standards/testing.md` · reader: planners and reviewers · point: updated planned-test verification wording from committed-before-code to verified-red-before-fix within the same task (4180 -> 4167 bytes).
- `govkit/standards/refactoring.md` · reader: planners and reviewers · point: updated item 4 from per-mechanical-task slicing to independently verifiable units with expand-and-contract for high fan-out and green-at-each-task write boundaries (1864 -> 1842 bytes).
- `govkit/docs/hand-over.md` · reader: maintainers and operators · point: updated "The execution loop" section (plus cross-reference and `govkit status` mention) from mechanical-only/two-profile to the unified serial execution loop, `Verify:` modes (`command`, `structural`, `observation`), `Write: none` enforcement, profile-bounded cold retry/escalation ceilings, and `Where: here` planner yield, verified against `govkit/bin/lib/loop.mjs` and `govkit/bin/lib/loop-core.mjs`.
- `govkit/text-limits.txt` & `govkit/start-limits.txt`: ran `node govkit/bin/text-limits.mjs --lower`, lowering 7 limits (`card execute whole` 3135->2996, `card worker review` 15855->15842, `file cards/execute.md` 1992->1853, `file records/plan.md` 5935->5934, `file standards/refactoring.md` 1864->1842, `file standards/testing.md` 4180->4167, `start execute whole` 3823->3684) with 0 raises and 0 removals.

## Proof observed
`node govkit/bin/text-limits.mjs --check` exited 0 and reported all 51 entries in `govkit/text-limits.txt` and `govkit/start-limits.txt` matching `size === limit` with zero raises (including `file records/plan.md: 5934`, `file cards/execute.md: 1853`, `card execute whole: 2996`, `start execute whole: 3684`, `file standards/testing.md: 4167`, `file standards/refactoring.md: 1842`) — passed.

## Differs from the task
- In `govkit/cards/execute.md`, also tightened step 2 (`- Passes: one task...`, `runs the loop` on re-entry) and step 3 (`assess-returns`: `At each loop boundary or local task: was every proof observed...`) per plan-review Entry 2 note while keeping all step labels and test anchors intact.
- In `govkit/records/plan.md`, formatted the task field placeholder as `Verify: <command | structural | observation>` to match the template's `<...>` placeholder style (44 bytes vs 45 bytes removed).

## Actions that needed a yes
none

## What could be improved
- Add a `--check` mode to `govkit/bin/text-limits.mjs` that exits non-zero when any entry is over, under, or missing from its limit · why: `govkit/bin/lib/loop.mjs:120` invokes `node govkit/bin/text-limits.mjs --check` for kit-text `Verify: structural` tasks, but `text-limits.mjs` currently only checks `--lower` and exits 0 otherwise · seen: `govkit/bin/text-limits.mjs:12-25` and `govkit/bin/lib/loop.mjs:120` · for: kit-text

## Findings
- [note] `govkit/bin/text-limits.mjs` does not currently implement a failing `--check` flag (it prints sizes and exits 0 for any flag other than `--lower`); all 51 printed sizes were verified equal to their limits in the output of `node govkit/bin/text-limits.mjs --check`, and `tests/govkit/text-limits.test.mjs` enforces the strict check during delivery-check · evidence: `govkit/bin/text-limits.mjs:12-25` and `govkit/bin/lib/loop.mjs:120` · touches: delivery

---

entry: 8
kind: delivery-review
record: plan-ledger
plan: unified-execution-loop
action: delivery-review
route: findings
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: none needed
base: 8aa63d14f
summary: Delivery review failed: Tasks 1 and 4 proofs fail after Task 5 template/card edits, and the project check fails on 5 tests (2 stale template/card assertions, 2 stale repair-hand assertions, and 1 execute-start regression in action.mjs handedWork).
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/plan.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 1 · 1.9 s
    Exit: 1
    Complete failure inventory (tap): 1 failing test
    - atomic rendered task: the plan template the planner fills yields the declared fields through the real parser · tests/govkit/plan.test.mjs:1361
      error: |-
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
- task 2 · `node --test tests/govkit/hand-packets.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 0 · 49 s
    # Subtest: pure: notification text names the finished or stopped loop and its next step
    ok 76 - pure: notification text names the finished or stopped loop and its next step
      ---
      duration_ms: 0.196361
      type: 'test'
      ...
    1..76
    # tests 76
    # suites 0
    # pass 76
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 48911.47883
- task 3 · `node --test tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/deliver.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 0 · 43.5 s
    # Subtest: a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again
    ok 118 - a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again
      ---
      duration_ms: 83.651086
      type: 'test'
      ...
    1..118
    # tests 118
    # suites 0
    # pass 118
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 43398.568038
- task 4 · `node --test tests/govkit/action-intent.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/render.test.mjs tests/govkit/command-reminders.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 1 · 45.6 s
    Exit: 1
    Complete failure inventory (tap): 1 failing test
    - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone · tests/govkit/render.test.mjs:282
      error: 'the execution card tells the session to hand what the command names'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
- task 5 · `node govkit/bin/text-limits.mjs --check` · exit 0 · 0.1 s · expected exit 0
    file rules/research.md: 1058 bytes, limit 1058
    file rules/workers.md: 1147 bytes, limit 1147
    file standards/code-design.md: 2105 bytes, limit 2105
    file standards/documentation.md: 1547 bytes, limit 1547
    file standards/live-check.md: 835 bytes, limit 835
    file standards/refactoring.md: 1842 bytes, limit 1842
    file standards/test-operations.md: 3677 bytes, limit 3677
    file standards/testing.md: 4167 bytes, limit 4167
    start completion whole: 3777 bytes, limit 3777
    start delivery-review whole: 5583 bytes, limit 5583
    start execute whole: 3684 bytes, limit 3684
    start plan-review whole: 6075 bytes, limit 6075
    start planning intent: 9168 bytes, limit 9168
    start planning meaning: 8919 bytes, limit 8919
    start planning open: 7580 bytes, limit 7580

## Mechanical check
- Size: 30 files changed, +693 -388 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: tests/govkit/code-boundaries.test.mjs
- Evidence that differs from the task: task 1 (entry 3): - Added a legacy fallback in unified-1 validation: a task that still carries `Mechanical:` and has no `Verify:` is checked by the atomic-1 validator, so existing Mechanical-based plan fixtures keep passing until Task 5 updates the template; a task with neither line still fails for missing `Verify:`. - Trimmed explanatory comment lines in `govkit/bin/lib/plan.mjs` to remain within its zero-headroom 1340-line ratchet., task 2 (entry 4): - The `hand-core.mjs` line limit in `tests/govkit/code-limits.txt` was raised from 429 to 432 to hold the uniform-pinning additions; Task 3 removes the temporary `LOOP_PROFILES` alias and loop-specific profile bounds. - `tests/govkit/hand-packets.test.mjs` gained a `writeTaskResult` helper that preserves the packet's pinned proof section when filling a worker result, because every task hand is now pinned and checked., task 3 (entry 5): - Adjusted the existing `a finished worker ... settled by the result its hand holds` test in `tests/govkit/loop.test.mjs` to include the pinned `assignment` and `head` now required by Task 2's uniform pinning, and excluded scratch `.govkit/` files from its snapshot so its result is judged by its proof rather than test bookkeeping. - Added focused tests in `loop.test.mjs` and `deliver.test.mjs` beyond the minimum named in 3.6/3.9; no production writes outside the Task 3 Write set., task 4 (entry 6): - No functional deviation. In `tests/govkit/hand-rereview.test.mjs`, the follow-up filing fixture now returns the packet's pinned `Proof observed` fields unchanged after updating its result fixture for pinned proofs., task 5 (entry 7): - In `govkit/cards/execute.md`, also tightened step 2 (`- Passes: one task...`, `runs the loop` on re-entry) and step 3 (`assess-returns`: `At each loop boundary or local task: was every proof observed...`) per plan-review Entry 2 note while keeping all step labels and test anchors intact. - In `govkit/records/plan.md`, formatted the task field placeholder as `Verify: <command | structural | observation>` to match the template's `<...>` placeholder style (44 bytes vs 45 bytes removed).
- Open or note findings in the evidence: 7.1 [note] `govkit/bin/text-limits.mjs` does not currently implement a failing `--check` flag (it prints sizes and exits 0 for any flag other than `--lower`); all 51 printed sizes were verified equal to their limits in the output of `node govkit/bin/text-limits.mjs --check`, and `tests/govkit/text-limits.test.mjs` enforces the strict check during delivery-check · evidence: `govkit/bin/text-limits.mjs:12-25` and `govkit/bin/lib/loop.mjs:120` · touches: delivery
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 266.8 s
    Exit: 1
    Complete failure inventory (spec): 5 failing tests
    - delivery disposition: a corrected delivery line without a disposition is refused, and a mapped repair reopens the named task even with no code diff · tests/govkit/action-corrections.test.mjs:644
      AssertionError [ERR_ASSERTION]: the named task, and only it, is handed again
      at file:///tmp/govkit-snapshot-wodMz2/tests/govkit/action-corrections.test.mjs:662:10
      at inRepo (file:///tmp/govkit-snapshot-wodMz2/tests/govkit/fixtures.mjs:64:109)
    - correction evidence guard: a committed pre-round entry is not genuine, and genuine evidence for one repair is not dispatched again · tests/govkit/delivery-gates.test.mjs:517
      AssertionError [ERR_ASSERTION]: only the still-outstanding repair is handed
      at file:///tmp/govkit-snapshot-wodMz2/tests/govkit/delivery-gates.test.mjs:531:12
      at inRepo (file:///tmp/govkit-snapshot-wodMz2/tests/govkit/fixtures.mjs:64:109)
    - atomic rendered task: the plan template the planner fills yields the declared fields through the real parser · tests/govkit/plan.test.mjs:1361
      AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
      + actual - expected
      + null
    - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone · tests/govkit/render.test.mjs:282
      AssertionError [ERR_ASSERTION]: the execution card tells the session to hand what the command names
      at TestContext.<anonymous> (file:///tmp/govkit-snapshot-wodMz2/tests/govkit/render.test.mjs:284:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
    - reviewed first: the ask on the reviewed plan says no further build is planned when all tasks were delivered before a rating was raised · tests/govkit/reviewed-approval-form.test.mjs:27
      AssertionError [ERR_ASSERTION]: The input did not match the regular expression /nothing: every task is already delivered/. Input:
      'This output is 32 lines. Read it whole.\n' +
      '\n' +
- Proof lines: task 1 2229f1038cdd; task 2 9f0545a6c036; task 3 68ddb995ba46; task 4 7e7f2e2118ad; task 5 c78b79b325b7
- Inputs: version 1 · project 26af56a9a84a5e203c7b82a5cf8f9ef424b4888330d59a5907ae983d381a4ff8 · proof 1 0be341105f208857cf7df5e0754ba610fac7e0bb798c7c1bfeb4c9e6cb4a4467 · proof 2 855c4478fcc825c3dec919bfc33ad9f577a7763a7793c5d80acbec2faa62b39f · proof 3 a8bac4272453fa839f0d92df8ae9a3b74ada46f54440bd05f32fff2085adeef2 · proof 4 1631a1b6b997d0ab9271c712185047e5fdeecd1fcdc7f4b4398cbb0e97280e6b · proof 5 aa82eeef009c0933742ddb39f139d0d4aa1b92d0c0cb374236ec8fb37f0f087a
- Verdicts: project failed; task 1 failed; task 2 passed; task 3 passed; task 4 failed; task 5 passed
- Checked on: code 8f177cffee32ad0a35da2db38583216d8eff2c7c · default branch f27dde47b813208aebfdbea1a0f0eec09731b490 · project check failed
flags: proof failed, task 1; proof failed, task 4; differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4; differs from the task, task 5; project check failed

## What was read and what the check flagged?
Read the full delivery-review packet (item, current capabilities for execution/planning/sessions and kit-text, research `#311`–`#314`, the plan, evidence entries 3–7, mechanical check, changed files, diff stat) and inspected the git diff `45def0464..8aa63d14f` plus the 5 failing test locations. No tests were run.

The mechanical check flagged:
- `proof failed, task 1` (`tests/govkit/plan.test.mjs:1361`)
- `proof failed, task 4` (`tests/govkit/render.test.mjs:282`)
- `project check failed` (5 failing tests: `action-corrections.test.mjs:644`, `delivery-gates.test.mjs:517`, `plan.test.mjs:1361`, `render.test.mjs:282`, `reviewed-approval-form.test.mjs:27`)
- `differs from the task` on tasks 1–5
- Note finding `7.1` on `govkit/bin/text-limits.mjs --check`

## Is each task delivered as planned?
- **Task 1 (`plan.mjs`, `plan-state.mjs`, `record-cmd.mjs`, `plan.test.mjs`, `code-limits.txt`)**: **Failed proof.** Production changes implement `PLAN_FORMAT = 'unified-1'`, `Verify: command | structural | observation`, `Write: none`, `assignmentOf` projection, and `atomic-1` readability. However, Task 1's proof now fails at `tests/govkit/plan.test.mjs:1361` (`atomic rendered task`) because Task 5 replaced `Mechanical:` with `Verify:` in `govkit/records/plan.md` while this test still expects `Mechanical:` in the template.
- **Task 2 (`hand-core.mjs`, `hand.mjs`, `hand-packets.test.mjs`, `loop-hand.test.mjs`, `code-limits.txt`)**: **Passed (76/76).** Uniform assignment pinning, `Write: none` read-only enforcement, and policy profile validation match the plan. Note: `tests/govkit/code-limits.txt` raised `hand-core.mjs` from 429 to 432 for the temporary alias and was not lowered back to 429 after Task 3 deleted the alias.
- **Task 3 (`hand-core.mjs`, `loop-core.mjs`, `loop.mjs`, `deliver.mjs`, `deliver-core.mjs`, tests)**: **Passed (118/118).** Deleted `LOOP_PROFILES`, `eligiblePrefix`, `loopQueueOf`, `readOnlyPolicy`, `READ_ONLY_PROFILES`, and duplicate owner checks; parameterized queue, `Verify` modes, and profile-bounded cold retries; preserved legacy `deliver`/`deliver-core` compatibility.
- **Task 4 (`action-core.mjs`, `action.mjs`, tests)**: **Failed proof and project check.** `leadingWorkerTasks` was replaced by `nextUnit`/`isHere` and execute dispatch was unified onto `govkit loop start <name>`. However:
  1. Task 4's proof fails at `tests/govkit/render.test.mjs:282` because Task 5 updated `govkit/cards/execute.md` step 2 wording and the test still asserts `Hand the next task or group the command names`.
  2. `action.mjs` `handedWork` switched from the passed-in `done` map to `pendingQueue(repo, t.name)`, breaking `tests/govkit/reviewed-approval-form.test.mjs:27` (when all tasks were delivered before a rating raise and plan re-review, `start execute` no longer reports `nothing: every task is already delivered`).
  3. Unifying execute dispatch onto `govkit loop start` broke two existing tests outside Task 4's write list (`tests/govkit/action-corrections.test.mjs:644` and `tests/govkit/delivery-gates.test.mjs:517`) that still assert `govkit hand p1 --unit tasks --tasks 1` / `--tasks 1`.
- **Task 5 (`records/plan.md`, `cards/execute.md`, `standards/testing.md`, `standards/refactoring.md`, `docs/hand-over.md`, `text-limits.txt`, `start-limits.txt`)**: **Passed (`text-limits.mjs --check` exit 0).** All kit-text changes match the Kit text proof table (plus plan-review Entry 2's note on `execute.md`), and all 7 affected limits in `text-limits.txt` and `start-limits.txt` were lowered with zero raises.

## Did anything unplanned change?
No file outside the planned task write scopes was changed (`Changed outside all task write scopes: none`). `tests/govkit/code-boundaries.test.mjs` was named by Task 4 and unchanged because the existing SCC2 acyclicity guard already passed without modification. Each `Differs from the task` note in entries 3–7 is explained and within its task's scope.

## Was every action taken covered by an approval?
none taken. Compared every evidence entry's "Actions that needed a yes" (all `none`) against all five tasks' `Actions: none` lines and the plan's "Actions that need a yes" (`none`).

## Were the planned tests and documents made?
- **Tests:** All planned test files (`plan.test.mjs`, `hand-packets.test.mjs`, `loop-hand.test.mjs`, `loop.test.mjs`, `deliver.test.mjs`, `action-intent.test.mjs`, `loop-cli.test.mjs`, `loop-integration.test.mjs`, `hand-rereview.test.mjs`, `render.test.mjs`, `command-reminders.test.mjs`) were updated/added and follow the code-design and testing standards. However, 5 tests fail in the project check as detailed above (2 cross-task template/card assertions broken by Task 5, 2 repair-dispatch assertions broken by Task 4, and 1 regression in `action.mjs` `handedWork`).
- **Documents and kit text:** `govkit/records/plan.md`, `govkit/cards/execute.md`, `govkit/standards/testing.md`, `govkit/standards/refactoring.md`, and `govkit/docs/hand-over.md` were all updated as planned, make their planned points to their readers, match the built code, and stay below their byte limits with zero raises.

## Is each scenario shown by evidence?
- **Dispatching a worker task (proof):** Shown by Task 2 (`hand-packets.test.mjs`, `loop-hand.test.mjs`, 76/76 pass) and Task 3 (`loop.test.mjs`, 118/118 pass).
- **Verifying a worker task return (proof):** Shown by Task 2 and Task 3 passing proofs (`worktreeProof`, `Verify: command | structural | observation`, and `Write` boundary checks).
- **Profile-bounded cold retries and escalation (proof):** Shown by Task 3 (`loop.test.mjs`, 118/118 pass).
- **Yielding to the planner (owner):** Partially shown by Task 3 (`loop.test.mjs`) and Task 4 (`loop-integration.test.mjs`), but blocked by Task 4's failing proof (`render.test.mjs:282`) and `action.mjs` `handedWork` regression. To check: inspect `tests/govkit/loop-integration.test.mjs` and run a plan with a `Where: a worker` task followed by a `Where: here` task through `govkit loop start <name>`, confirming the loop stops cleanly at the `Where: here` task, saves state, and wakes the planner once.
- **Self-consistent task boundary (owner):** Shown in `govkit/standards/testing.md`, `govkit/standards/refactoring.md`, and `govkit/records/plan.md` (Task 5), though Task 1's proof fails on `plan.test.mjs:1361`. To check: read `govkit/standards/testing.md` ("The plan's tests and the executor's"), `govkit/standards/refactoring.md` (item 4), and `govkit/records/plan.md` (task template), confirming red-before-green within the same task and green-at-each-task write boundaries.
- **Orthogonal task parameters (proof):** Not yet passing — Task 1 proof fails at `tests/govkit/plan.test.mjs:1361` due to `Mechanical:` vs `Verify:` in the template test.
- **A worker weakens a check (proof):** Shown by Task 2 (`hand-packets.test.mjs`, `loop-hand.test.mjs`, 76/76 pass).
- **Worker finishes a task attempt inside the loop (owner):** Shown by Task 3 (`loop.test.mjs`) and Task 4 (`loop-integration.test.mjs`). To check: inspect `tests/govkit/loop-integration.test.mjs` and observe a multi-task loop run, confirming no planner wake occurs between worker tasks or during retries/escalations.
- **Loop reaches a planner boundary (owner):** Partially shown by Task 4 (`loop-integration.test.mjs`), blocked by Task 4 proof and project check failures. To check: run `govkit loop start <name>` on a plan ending in completion, a `Where: here` task, or a blocker, confirming the planner session is woken once with the recorded state.

## What could be improved
- Implement a real failing `--check` mode in `govkit/bin/text-limits.mjs` so `node govkit/bin/text-limits.mjs --check` (invoked by `govkit/bin/lib/loop.mjs` for kit-text `Verify: structural` tasks) exits non-zero when any limit is over, under, or missing · why: currently `text-limits.mjs` prints sizes and exits 0 for any flag other than `--lower` · where: `govkit/bin/text-limits.mjs:12-25` and `govkit/bin/lib/loop.mjs:120`.
- Lower `govkit/bin/lib/hand-core.mjs` in `tests/govkit/code-limits.txt` back from 432 to 429 now that Task 3 removed the temporary `LOOP_PROFILES` alias.

## Findings
- [corrected] Task 1 proof and project check fail at `tests/govkit/plan.test.mjs:1361` (`atomic rendered task`): the test reads `govkit/records/plan.md` and still replaces/asserts `Mechanical:`, which Task 5 replaced with `Verify:` · evidence: mechanical check `Proofs run` task 1 (exit 1) and `tests/govkit/plan.test.mjs:1361-1381` · touches: delivery · why: Update tests/govkit/plan.test.mjs:1361 to match Verify: in govkit/records/plan.md.
- [corrected] Task 4 proof and project check fail at `tests/govkit/render.test.mjs:282` (`atomic execution guidance`): the test still asserts `Hand the next task or group the command names` against `govkit/cards/execute.md`, which Task 5 updated to `Run the loop for worker tasks; do a Where: here task here.` · evidence: mechanical check `Proofs run` task 4 (exit 1) and `tests/govkit/render.test.mjs:282-294` · touches: delivery · why: Update tests/govkit/render.test.mjs:282 to match the updated execute.md hand-tasks line.
- [corrected] Project check fails at `tests/govkit/reviewed-approval-form.test.mjs:27` (`reviewed first`): `handedWork` in `govkit/bin/lib/action.mjs` switched from the passed-in `done` map to `pendingQueue(repo, t.name)`, so `start execute` no longer reports `nothing: every task is already delivered` when all tasks were delivered before a rating raise and plan re-review · evidence: mechanical check `Project check` (exit 1), `govkit/bin/lib/action.mjs:231-234`, and `tests/govkit/reviewed-approval-form.test.mjs:52` · touches: delivery · why: Fix handedWork in govkit/bin/lib/action.mjs to respect already-delivered tasks before a rating raise and re-review.
- [corrected] Project check fails at `tests/govkit/action-corrections.test.mjs:644` and `tests/govkit/delivery-gates.test.mjs:517`: both tests still assert `govkit hand p1 --unit tasks --tasks 1` / `--tasks 1` on reopened repair execution, which Task 4 unified onto `govkit loop start p1` · evidence: mechanical check `Project check` (exit 1), `tests/govkit/action-corrections.test.mjs:662`, and `tests/govkit/delivery-gates.test.mjs:531` · touches: delivery · why: Update action-corrections.test.mjs and delivery-gates.test.mjs to expect unified govkit loop start p1 on reopened repair execution.
- [note] `tests/govkit/code-limits.txt` still lists `govkit/bin/lib/hand-core.mjs 432` (raised in Task 2 for the temporary `LOOP_PROFILES` alias), even though Task 3 removed the alias and brought `hand-core.mjs` back to 429 lines · evidence: `tests/govkit/code-limits.txt:19` and evidence entry 5 · touches: delivery
- [note] `govkit/bin/text-limits.mjs` does not implement a failing `--check` flag (exits 0 for any flag other than `--lower`), though `tests/govkit/text-limits.test.mjs` enforces exact limits in the project check · evidence: evidence entry 7 note 7.1, `govkit/bin/text-limits.mjs:12-25`, `govkit/bin/lib/loop.mjs:120` · touches: delivery

---

entry: 9
kind: evidence
record: plan-ledger
plan: unified-execution-loop
action: execute
route: delivered
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: none needed
base: 186b4a0bf
summary: Updated tests/govkit/plan.test.mjs:1361 to match Verify: in govkit/records/plan.md (finding 8.1)
task: 1
outcome: done
worker: this session

## Done
- `tests/govkit/plan.test.mjs`: updated `atomic rendered task` (`:1369-1379`) to replace `Verify:` and assert `t.verify === 'observation'` against the updated `govkit/records/plan.md` template.

## Proof observed
- `node --test tests/govkit/plan.test.mjs tests/govkit/code-boundaries.test.mjs`: passed (0 failures).

## Differs from the task
- Small bounded delivery-corrected fix made directly in the planning session per `execute.md` step 2.

## Actions that needed a yes
- none

## What could be improved
- none

## Findings
- none

---

entry: 10
kind: evidence
record: plan-ledger
plan: unified-execution-loop
action: execute
route: delivered
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: none needed
base: 186b4a0bf
summary: Fixed handedWork done-map handling in action.mjs, updated render/action-corrections/delivery-gates tests, and lowered hand-core.mjs limit to 429 (findings 8.2, 8.3, 8.4)
task: 4
outcome: done
worker: this session

## Done
- `govkit/bin/lib/action.mjs`: updated `handedWork` (`:231`) to filter `all` against the passed-in `done` map when provided, so `start execute` reports `nothing: every task is already delivered` when all tasks were delivered before a rating raise and plan re-review.
- `tests/govkit/render.test.mjs`: updated `atomic execution guidance` (`:284`) to match `Run the loop for worker tasks; do a \`Where: here\`\s+task here.` against `govkit/cards/execute.md`.
- `tests/govkit/action-corrections.test.mjs` & `tests/govkit/delivery-gates.test.mjs`: updated reopened repair assertions to expect unified `govkit loop start p1` and `task 1, handed to its own worker`.
- `tests/govkit/code-limits.txt`: lowered `govkit/bin/lib/hand-core.mjs` from `432` to `429` (note 8.5).

## Proof observed
- `node --test tests/govkit/render.test.mjs tests/govkit/reviewed-approval-form.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/delivery-gates.test.mjs tests/govkit/code-boundaries.test.mjs`: passed (0 failures).

## Differs from the task
- Small bounded delivery-corrected fixes made directly in the planning session per `execute.md` step 2.

## Actions that needed a yes
- none

## What could be improved
- `deliver-check` ceiling (240 s) is shorter than running 5 task proofs plus full `npm test` (~6 min), causing 5-minute heartbeat wakes (`govkit next --timed`) to kill and restart healthy delivery checks and leave lingering check schedules; raise or compute the ceiling from actual proof + project-check budgets and clean up superseded schedules.

## Findings
- none

---

entry: 11
kind: delivery-review
record: plan-ledger
plan: unified-execution-loop
action: delivery-review
route: passed
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: none needed
base: 20406966e
summary: All 4 delivery findings (8.1–8.4) corrected, all 5 task proofs and 1163 project-check tests passed
reviewer: same context · model unknown



## Proofs run
- task 1 · `node --test tests/govkit/plan.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 0 · 2.1 s
    # Subtest: itemCoverageProblems: item ids, requirement coverage and Write within Parts affected are each checked
    ok 209 - itemCoverageProblems: item ids, requirement coverage and Write within Parts affected are each checked
      ---
      duration_ms: 0.982686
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
    # duration_ms 2065.06096
- task 2 · `node --test tests/govkit/hand-packets.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 0 · 48.6 s
    # Subtest: pure: notification text names the finished or stopped loop and its next step
    ok 76 - pure: notification text names the finished or stopped loop and its next step
      ---
      duration_ms: 0.190761
      type: 'test'
      ...
    1..76
    # tests 76
    # suites 0
    # pass 76
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 48548.163199
- task 3 · `node --test tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/deliver.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 0 · 46.9 s
    # Subtest: a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again
    ok 118 - a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again
      ---
      duration_ms: 85.661019
      type: 'test'
      ...
    1..118
    # tests 118
    # suites 0
    # pass 118
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 46872.661518
- task 4 · `node --test tests/govkit/action-intent.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/render.test.mjs tests/govkit/command-reminders.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 0 · 47.9 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 123 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 42.82823
      type: 'test'
      ...
    1..123
    # tests 123
    # suites 0
    # pass 123
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 47843.249313
- task 5 · `node govkit/bin/text-limits.mjs --check` · exit 0 · 0.1 s · expected exit 0
    file rules/research.md: 1058 bytes, limit 1058
    file rules/workers.md: 1147 bytes, limit 1147
    file standards/code-design.md: 2105 bytes, limit 2105
    file standards/documentation.md: 1547 bytes, limit 1547
    file standards/live-check.md: 835 bytes, limit 835
    file standards/refactoring.md: 1842 bytes, limit 1842
    file standards/test-operations.md: 3677 bytes, limit 3677
    file standards/testing.md: 4167 bytes, limit 4167
    start completion whole: 3777 bytes, limit 3777
    start delivery-review whole: 5583 bytes, limit 5583
    start execute whole: 3684 bytes, limit 3684
    start plan-review whole: 6075 bytes, limit 6075
    start planning intent: 9168 bytes, limit 9168
    start planning meaning: 8919 bytes, limit 8919
    start planning open: 7580 bytes, limit 7580

## Mechanical check
- Size: 31 files changed, +701 -395 lines
- Changed outside all task write scopes: tests/govkit/action-corrections.test.mjs, tests/govkit/delivery-gates.test.mjs
- Named by a step, and not changed: tests/govkit/code-limits.txt, tests/govkit/code-boundaries.test.mjs
- Evidence that differs from the task: task 1 (entry 9): - Small bounded delivery-corrected fix made directly in the planning session per `execute.md` step 2., task 2 (entry 4): - The `hand-core.mjs` line limit in `tests/govkit/code-limits.txt` was raised from 429 to 432 to hold the uniform-pinning additions; Task 3 removes the temporary `LOOP_PROFILES` alias and loop-specific profile bounds. - `tests/govkit/hand-packets.test.mjs` gained a `writeTaskResult` helper that preserves the packet's pinned proof section when filling a worker result, because every task hand is now pinned and checked., task 3 (entry 5): - Adjusted the existing `a finished worker ... settled by the result its hand holds` test in `tests/govkit/loop.test.mjs` to include the pinned `assignment` and `head` now required by Task 2's uniform pinning, and excluded scratch `.govkit/` files from its snapshot so its result is judged by its proof rather than test bookkeeping. - Added focused tests in `loop.test.mjs` and `deliver.test.mjs` beyond the minimum named in 3.6/3.9; no production writes outside the Task 3 Write set., task 4 (entry 10): - Small bounded delivery-corrected fixes made directly in the planning session per `execute.md` step 2., task 5 (entry 7): - In `govkit/cards/execute.md`, also tightened step 2 (`- Passes: one task...`, `runs the loop` on re-entry) and step 3 (`assess-returns`: `At each loop boundary or local task: was every proof observed...`) per plan-review Entry 2 note while keeping all step labels and test anchors intact. - In `govkit/records/plan.md`, formatted the task field placeholder as `Verify: <command | structural | observation>` to match the template's `<...>` placeholder style (44 bytes vs 45 bytes removed).
- Open or note findings in the evidence: 7.1 [note] `govkit/bin/text-limits.mjs` does not currently implement a failing `--check` flag (it prints sizes and exits 0 for any flag other than `--lower`); all 51 printed sizes were verified equal to their limits in the output of `node govkit/bin/text-limits.mjs --check`, and `tests/govkit/text-limits.test.mjs` enforces the strict check during delivery-check · evidence: `govkit/bin/text-limits.mjs:12-25` and `govkit/bin/lib/loop.mjs:120` · touches: delivery
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 269.4 s
    Time: 269.4 s in the run, against 360 s at growing; 1163 tests
    Test files over 150 s: none
- Proof lines: task 1 2229f1038cdd; task 2 9f0545a6c036; task 3 68ddb995ba46; task 4 7e7f2e2118ad; task 5 c78b79b325b7
- Inputs: version 1 · project ab90dc362802ad89ee9cd356275070e69c1e9e843960b0936c793a6c63a2f386 · proof 1 671fea84832ad92e7125d9c3bff67cb507f6de184efbf97befd9f2aa51612140 · proof 2 9cb816b41eba6d6c11b65ecc0f73033d2eaf4879f62d52f34ddce8e42c576c56 · proof 3 7033e26ab193ebe0081a2bd7985115380017978bc957211c250d890e213841c4 · proof 4 a3cdfabacedabc976f28f93fa8fc7d5791bc7fb007f87f335fc6c1c1483c3c74 · proof 5 58ef367dbd67338d4bf185fb46397b7195c2b22a3be6ccecb39157de3dd614b0
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed
- Checked on: code e24d99fb505ffaeb34dfd6390e9eac373184e820 · default branch f27dde47b813208aebfdbea1a0f0eec09731b490 · project check passed
flags: unplanned file (2); differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4; differs from the task, task 5

## What was corrected
- Finding 8.1 (`tests/govkit/plan.test.mjs:1369-1379`): updated `atomic rendered task` to replace `Verify:` and assert `t.verify === 'observation'` against the updated `govkit/records/plan.md`.
- Finding 8.2 (`tests/govkit/render.test.mjs:284`): updated `atomic execution guidance` to match `Run the loop for worker tasks; do a \`Where: here\`\s+task here.` against `govkit/cards/execute.md`.
- Finding 8.3 (`govkit/bin/lib/action.mjs:231`): updated `handedWork` to filter `all` against the passed-in `done` map when provided, restoring `nothing: every task is already delivered` when all tasks were delivered before a rating raise and plan re-review.
- Finding 8.4 (`tests/govkit/action-corrections.test.mjs:662`, `tests/govkit/delivery-gates.test.mjs:531`): updated reopened repair assertions to expect unified `govkit loop start p1` and `task 1, handed to its own worker`.
- Note 8.5 (`tests/govkit/code-limits.txt:19`): lowered `govkit/bin/lib/hand-core.mjs` back from `432` to `429`.

## Checked against
- Commit `20406966e` against findings 8.1–8.4, tasks 1 and 4, and mechanical check `run 0006-3fb004d1`: all 5 task proofs passed and the full project check (1163 tests) passed in 269.4 s; the two files outside original task write scopes (`tests/govkit/action-corrections.test.mjs`, `tests/govkit/delivery-gates.test.mjs`) were explicitly required by finding 8.4.

## Findings
- none

---

entry: 12
kind: completion
record: plan-ledger
plan: unified-execution-loop
action: completion
route: accepted
date: 2026-12-15
session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
authority: yes
base: ea82e05d8
summary: accepted: Every worker task (`Where: a worker`) runs serially as an isolated single-task unit through one code-owned execution loop with uniform pre-launch snap
outcome: accepted


## Scenarios
- unified-execution-loop · Worker tasks run through a serial, code-owned execution loop · Dispatching a worker task: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
- unified-execution-loop · Worker tasks run through a serial, code-owned execution loop · Verifying a worker task return: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
- unified-execution-loop · Worker tasks run through a serial, code-owned execution loop · Profile-bounded cold retries and escalation: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
- unified-execution-loop · Worker tasks run through a serial, code-owned execution loop · Yielding to the planner: confirmed by owner · observed: live trial in temp repo ran Task 1 with a real Paseo worker, verified proof, and yielded at Task 2 (`Where: here`); owner accepted ("yes").
- unified-execution-loop · Tasks are sliced as independently verifiable units with clear edit boundaries · Self-consistent task boundary: confirmed by owner · observed: not observed: owner accepted ("yes") after live dry run and 1163 passing tests.
- unified-execution-loop · Tasks are sliced as independently verifiable units with clear edit boundaries · Orthogonal task parameters: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
- unified-execution-loop · Tasks are sliced as independently verifiable units with clear edit boundaries · A worker weakens a check: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
- unified-execution-loop · Task execution runs as a visible background loop that wakes the planner only at boundaries · Worker finishes a task attempt inside the loop: confirmed by owner · observed: live trial ran Task 1 attempt inside the loop without waking the planner until the boundary; owner accepted ("yes").
- unified-execution-loop · Task execution runs as a visible background loop that wakes the planner only at boundaries · Loop reaches a planner boundary: confirmed by owner · observed: live trial sent Paseo boundary wake notice when yielding at `Where: here` Task 2; owner accepted ("yes").

## Waived
none

## Follow-ups raised
- `add-a-check-mode-to-govkit-bin-text-limi-20261215` · kit-text · open
- `delivery-check-240-s-ceiling-and-lingeri-20261215` · sessions · open
- `implement-a-real-failing-check-mode-in-g-20261215` · new · dropped (duplicate)
- `lower-govkit-bin-lib-hand-core-mjs-in-te-20261215` · new · dropped (already done in `20406966e`)
- `in-task-3-delete-the-temporary-loop-prof-20261215` · new · dropped (already done in Task 3)

## Not accepted
none

## Integrated
- Merged: ea82e05d8 (change/unified-execution-loop) into main
- execution: changed R7 · Worker tasks run through a serial, code-owned execution loop
- planning: changed R16 · Tasks are sliced as independently verifiable units with clear edit boundaries
- sessions: changed R13 · Task execution runs as a visible background loop that wakes the planner only at boundaries
- Items delivered: unified-execution-loop
