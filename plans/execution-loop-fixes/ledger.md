# Plan ledger: execution-loop-fixes

---

entry: 1
kind: plan-review
record: plan-ledger
plan: execution-loop-fixes
action: plan-review
route: passed
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: none needed
base: a69246474
summary: Plan review passed: tasks, parts affected, tests, risks, and ratings are sound against the repository and execution/sessions requirements
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Read
Read commit `a69246474`, item `execution-loop-runtime`, purposes and requirements for `execution` (R1–R7) and `sessions` (R1–R13), research questions `#252` and `#253`, the unapproved plan `execution-loop-fixes` (Meaning and Tasks), `govkit/rules/ratings.md`, `tests/TESTING.md`, and verified referenced files and symbols in `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/govkit.mjs`, and `bin/govkit items --ready`.

## Do the tasks carry the whole meaning and nothing more?
Yes. Every bullet in `execution-loop-runtime`'s `What changes` maps to one or more of Tasks 1–8: post-return write-boundary ordering and folder `Write` matching (Task 1), locked loop saves/stops and blocked-finding visibility (Task 2), single-owner queue and `cli`/`pid:` + `permission` wait handling (Task 3), loop-hand isolation in `handCheck`/`status` and loop worker session closing (Task 4), launch error classification, doubled `Error:` fix, and `sameFolder` Windows-path handling (Task 5), `govkit hand reconcile` (Task 6), un-stubbed cross-module loop integration test (Task 7), and closing `loop-wait-timeout` and `loop-filing-receipt` via `govkit item drop` (Task 8). Every file in each task's `Write` list is in `Parts affected` and exists at HEAD (except `new: tests/govkit/loop-integration.test.mjs`), and every named function (`collect`, `writeBoundary`, `dirtyBlocker`, `authorizedPaths`, `engine`, `recover`, `executionPolicy`, `executionHost`, `pinnedProblem`, `retryProblem`, `handCheck`, `status`, `fileLoopEvidence`, `loopLines`, `endHands`, `handWait`, `refuseUncertainPlanner`, `loopTasks`, `loopQueue`, `loopCommand`, `CALL`, `NOT_SENT`, `messageReason`, `sameFolder`, `createWithNotice`) exists in the repository. Each proof is a focused `node --test` command on 1–2 test files or a single `bin/govkit items --ready` check. Tasks 1–7 are bounded mechanical edits suitable for `cheap-executor`; Task 8's `Where: here` is right because it runs two one-line `records`-branch commands requiring the owner's approval words.

## Are the Tests and Documentation sections sound?
Yes. The Tests section maps each behavior to its regression risk, test kind, file, and task, and justifies `tests/govkit/loop-integration.test.mjs` (a medium `inRepo` test using a fake `paseo` CLI) because unit tests stub `snapshot`/`changed` to `null`. It complies with `govkit/standards/testing.md` and `tests/TESTING.md` (Growing level). The Documentation section ("none") is sound because the changes are runtime defect fixes and one CLI sub-verb whose usage is printed by `govkit.mjs` and refusal messages.

## Are the stated risks true, and what was left out?
Both stated assumptions are true in the repository: `govkit/bin/lib/plan.mjs` (lines 775, 1204) rejects folder `Write` entries on new plans, and `closeSession` in `govkit/bin/lib/launch.mjs` (lines 418–427) is idempotent and returns `{ok: true, did: false, state}` when a session is already closed or gone. Both stated risks (nested `fileStore.exclusive` deadlock; `sameFolder` Windows normalization on POSIX) are real and appropriately mitigated. One risk left out: `tests/govkit/loop-integration.test.mjs` (Task 7) runs a real `inRepo` repository with a fake `paseo` CLI, so if it polls on real-clock waits or leaks temporary repos/processes on failure it could slow the everyday suite or violate the Testing standard's cleanup rule; the executor should keep poll intervals/clocks fast and ensure cleanup on failure.

## Can the tasks deliver the meaning and serve the purposes?
Yes. Tasks 1–8 deliver `execution-loop-runtime` and directly serve the purposes of `execution` (reliable serial code-owned loop without spurious stops) and `sessions` (isolated loop hands, clean session closure, truthful launch reporting, and reconciliation of uncertain hands). All existing requirements in `execution` (R1–R7) and `sessions` (R1–R13) remain true, and mutating the `records` branch in Task 8 is properly listed under `Actions that need a yes`.

## Is the plan's level right?
Yes. Rated against `govkit/rules/ratings.md`:
- Risk: middle (agreed) — subtle locking, race, or isolation defects in the execution loop can slip past unit tests and affect every future change's execution, while no check/guard is weakened and no external/live data is affected.
- Openness: low (agreed) — each defect has one clear behavioral fix under existing `execution` and `sessions` requirements with no open design choice.
- Reach: middle (agreed) — touches five interdependent runtime modules (`loop.mjs`, `hand.mjs`, `action.mjs`, `launch.mjs`, `govkit.mjs`) and seven test files.
The resulting route (beyond simple without a choice: review the plan, then approve it) is right.

## What could be improved
none

## Findings
- [note] The Reach reason mentions six runtime modules including `deliver`, whereas `govkit/bin/lib/deliver.mjs` is only read and not modified; Reach remains middle across the five modified runtime modules · evidence: Plan `Reach:` line and `Parts affected`
- [note] `tests/govkit/loop-integration.test.mjs` (Task 7) should avoid real-clock polling waits and guarantee temporary repo/process cleanup on failure per `govkit/standards/testing.md` · evidence: Plan Task 7 and `Risks and assumptions`
