# Plan ledger: govkit-pure-cores

---

entry: 1
kind: approval
record: plan-ledger
plan: govkit-pure-cores
action: planning
route: plan written
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: Yes
base: 39cbb7066
summary: Extracts pure decision and text-composition logic out of 16 overgrown mixed modules in `govkit/bin/lib/` (plus `research.mjs` to fix `start-inputs.mjs`'s transi
approved: meaning
checked: 2026-12-15T00:27:03.510Z
recorded: 2026-12-15T00:30:47.249Z


## Approved
The Meaning part of plans/govkit-pure-cores/plan.md as checked (fingerprint 57879ecd9fdf).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the JS file-size guard use a per-file ratchet at post-split line counts (with a 400-line cap for any new unlisted file), rather than forcing every existing file including plan.mjs and the largest shells under a single hard cap now?**

- Recommended: Per-file line-count ratchet in tests/govkit/code-limits.txt set to each file's post-split line count (cannot grow, lowers as files shrink), plus a 400-line cap on any newly added govkit/bin/**/*.mjs file.
- Other options, not recommended: A hard uniform 400-line cap on all existing files, which would expand scope and risk behaviour regressions during this refactor.
- Why: Prevents any future file growth immediately without forcing risky multi-way splits of already-pure plan.mjs or the largest shells in one pass.

### How it will be built

- Extracts pure decision and text-composition logic out of 16 overgrown mixed modules in `govkit/bin/lib/` (plus `research.mjs` to fix `start-inputs.mjs`'s transitive I/O leak) into dedicated zero-I/O `*-core.mjs` modules.
- Leaves thin git, filesystem, and subprocess shells in the existing module files while preserving exact kit behaviour, outputs, and requirements.
- Adds a fast in-process structural-contract test (`tests/govkit/code-boundaries.test.mjs`) and a separate JS line-count ratchet (`tests/govkit/code-limits.txt`) to the everyday check lane to mechanically enforce zero-I/O pure cores (direct and transitive), ban cross-test imports, and prevent JS file-size regressions.
- Leaves out test-suite speedups (`fast-test-suite-under-2m`), hosted-project refactoring workflows (`hosted-project-refactor-process`), and the pre-existing `git-store.mjs`/`install.mjs` circular import (`git-store-mjs-and-install-mjs-now-import-20261206`).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Pure-core extraction (large mixed modules) | `govkit/bin/lib/{action,hand,deliver,loop,complete,launch,record-cmd}.mjs` → `*-core.mjs` | Move pure decision, routing, packet/report composition, and validation functions into zero-I/O `*-core.mjs`; keep git/fs/process/lock orchestration in the shell |
| Pure-core extraction (medium mixed modules) | `govkit/bin/lib/{framework,inputs,models,install,verification-run,follow-up,records,level,text-size}.mjs` → `*-core.mjs` | Move pure parsing, formatting, rating/level, ledger, and text-size math into zero-I/O `*-core.mjs`; keep file/git/store reads and writes in the shell |
| Transitive purity fix | `govkit/bin/lib/research.mjs` → `research-core.mjs`, `start-inputs.mjs` | Extract `matchCapabilities` into `research-core.mjs` so `start-inputs.mjs` has zero transitive I/O imports |
| Mechanical guards | `new: tests/govkit/code-boundaries.test.mjs`, `new: tests/govkit/code-limits.txt` | Enforce zero-I/O pure-core import closure, ban cross-test imports across `tests/`, and ratchet line counts for `govkit/bin/**/*.mjs` (with a 400-line cap on new unlisted files) |

### Simpler alternatives considered

- Keeping pure functions inside the existing mixed files: rejected because the files remain overgrown and no import-level structural test can mechanically stop I/O from creeping back into pure decision logic.
- Reusing `govkit/text-limits.txt` for JS file-size ratchets: rejected because `govkit/text-limits.txt` governs kit markdown/card byte budgets and has its own `text-size.mjs` contract; a separate `tests/govkit/code-limits.txt` keeps concerns clean.
- Enforcing a single hard 400-line cap across every existing JS file immediately: rejected because `plan.mjs` (1340 lines, already pure) and the largest shells (`action.mjs`, `hand.mjs`, `deliver.mjs`) would require risky multi-way splits in a single pass; per-file ratchets at post-split sizes plus a 400-line cap on new files delivers the guard safely now.

### Risks and assumptions

- Assumes: `govkit/install-manifest.txt` includes the `bin` folder so new `govkit/bin/lib/*-core.mjs` files are automatically shipped in releases (checked: research report `#296` confirmed `bin` is listed in `govkit/install-manifest.txt`).
- Assumes: No existing test file imports another `*.test.mjs` file (checked: research report `#296` grepped `tests/` and found zero cross-test imports).
- Risk: Moving functions out of a shell module could break callers or tests that import them directly from the shell → shells re-export moved pure functions (or update all callers in the same task) and existing tests verify unchanged behaviour.
- Risk: Subtle `Date.now` or `process.env` reads hidden inside moved functions could leak non-determinism into a pure core → each extraction task passes clock/env values in from the shell and keeps pure cores free of I/O imports.

### The ratings

- Risk: middle: Splits 17 library modules across govkit/bin/lib/ into zero-I/O pure cores and thin I/O shells while preserving exact kit behaviour, mitigated by shell re-exports and existing tests.
- Openness: middle: Pure-core module boundaries and the per-file JS line-count ratchet strategy are design choices settled in the Meaning, while kit behaviour stays fixed.
- Reach: high: Touches 17 core library modules in govkit/bin/lib/, adds 17 *-core.mjs modules, and adds a structural-contract test and line-count ratchet to the everyday project check lane.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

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
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- omit-full-research-reports-and-duplicate-20261214 · Omit full research reports and duplicated Proofs run/Mechanical check from delivery-review packets (open when the Meaning was checked)
- language-agnostic-mechanical-enforcement-20261214 · Language-agnostic mechanical enforcement for code-design and test-separation standards (open when the Meaning was checked)
- allow-govkit-to-recover-or-clear-a-deliv-20261214 · Allow govkit to recover or clear a delivery check orphaned by a server restart (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: govkit-pure-cores
action: plan-review
route: findings
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 1ee2e71a3
summary: Challenge review raised 3 open findings: shared pure helpers trapped in unsplit I/O shells (finding.mjs, target.mjs, usage.mjs), cross-core task ordering deadlocks across Tasks 5–7, and Task 6 combining deliver.mjs+hand.mjs with a long multi-file proof.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
- Packet inputs at base `1ee2e71a3`: purpose and requirements of capability `review`, item `govkit-pure-cores`, research report `#296`, plan `govkit-pure-cores` (Meaning and Tasks 1–8), `code-design.md`, `testing.md`, and `test-operations.md`.
- Recorded plan approval in `git show 1ee2e71a3563e07fb01074bd1ced7cef9306e019:plans/govkit-pure-cores/ledger.md` (entry 1, owner authority `Yes`, fingerprint `57879ecd9fdf`).
- Repository surfaces verified directly: `govkit/rules/ratings.md`, `govkit/install-manifest.txt`, `govkit.yaml`, `tests/TESTING.md`, line counts and internal import graph of all 42 `govkit/bin/lib/*.mjs` and 6 `govkit/bin/*.mjs` files, `govkit/bin/lib/{research,render,records,text-size,finding,target,usage,action,deliver,hand,loop,complete,record-cmd}.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/test-times.mjs`, and `tests/govkit/*.test.mjs` file list, sizes, and imports.

## Do the tasks carry the whole meaning and nothing more?
- Coverage of the Meaning: Tasks 1–8 cover all 17 named modules (`research.mjs` plus the 16 overgrown mixed modules), `start-inputs.mjs`, `tests/govkit/code-boundaries.test.mjs`, and `tests/govkit/code-limits.txt`, and write nothing outside `Parts affected`. All tasks use `Where: a worker` (no `Where: here`).
- However, checking the actual import graph revealed two structural blockers and one proof-size issue:
  1. **Shared pure helpers trapped in unsplit I/O shells (Finding 1, touches `meaning`):** `finding.mjs` (137 lines, imports `node:fs`/`target.mjs`), `target.mjs` (107 lines, imports `node:fs`/`node:crypto`/`git-store.mjs`), and `usage.mjs` (93 lines, imports `node:fs`/`git-store.mjs`) are omitted from `Parts affected` and all tasks, yet they own core pure functions (`findingsOf`, `roundsSince`, `touchesOf`, `idOf`, `openLine`; `hv`, `setHeader`, `firstLine`, `collapse`; `costOf`, `costLine`) that the planned `*-core.mjs` modules in Tasks 5–7 depend on. Under Task 1's transitive zero-I/O closure guard, workers cannot import those shells from `*-core.mjs` and cannot edit them, forcing either helper duplication (violating `code-design.md` rule 1 and R11) or leaving pure logic in I/O shells.
  2. **Task execution order deadlocks across Tasks 5–7 (Finding 2, touches `tasks`):** Task 1 enables the transitive zero-I/O guard before extraction begins, yet Task 5 (`loop-core.mjs`, `complete-core.mjs`, `record-core.mjs`) and Task 6 (`deliver-core.mjs`, `hand-core.mjs`) run before Task 7 (`action-core.mjs`), and Task 5 runs before Task 6. In the current codebase, `complete.mjs`, `deliver.mjs`, and `hand.mjs` import pure decision helpers from `action.mjs` (`reviewedPlan`, `checkReviewedPlan`, `writtenPlan`, `unchangedReasons`, `freshPlanDecision`, `holdsOfDraft`, `ITEM_YES`, `DONE_IN_PLACE`, `inPlaceApproval`, `trailersWhere`, `trailersOf`, `simpleOnBranch`, `planUnapproved`, `onlyItemYes`, `timedReviewRecovery`); `loop.mjs` imports pure helpers from `deliver.mjs` (`worktreeProof`, `pendingTaskList`, `draftEvidence`, `draftOutcomes`) and `hand.mjs` (`LOOP_OWNER`, `LOOP_PROFILES`); and `complete.mjs` imports `passOfEntries` from `deliver.mjs`. Earlier cores cannot import those functions while their owners remain mixed I/O shells.
  3. **Task 6 bundles two large modules with a long multi-file Proof (Finding 3, touches `tasks`):** Task 6 extracts both `deliver.mjs` (1312 lines) and `hand.mjs` (1739 lines) — 3051 lines total, larger than Task 7 (`action.mjs`, 2643 lines) — and its Proof combines five test files including `tests/govkit/deliver.test.mjs` (60.8 s alone in the everyday run per `tests/TESTING.md`), `delivery-gates.test.mjs` (529 lines), `hand-packets.test.mjs` (877 lines), and `hand-return.test.mjs` (964 lines). Splitting Task 6 into separate `deliver-core.mjs` and `hand-core.mjs` tasks keeps each proof shorter and scoped to one module.
- Minor note on Task 8: `Write:` and step `8.2` mark `tests/govkit/code-boundaries.test.mjs` as `new:`, even though Task 1 already creates it.

## Are the Tests and Documentation sections sound?
- **Tests section:** Names three fast, in-process structural-contract checks (`code-boundaries.test.mjs` and `code-limits.txt`) with clear regression risks and methods. This fits `testing.md`'s named structural-contract exception and `test-operations.md`'s Growing-level small-test default. Task 1 commits the zero-I/O and cross-test guards before Tasks 2–7 extract the 16 modules; placing the post-split line-count ratchet in Task 8 is sound because exact post-split line counts are only known after extraction.
- **Boundary/standard check:** `code-design.md` rule 1 ("One owner per boundary, decision and piece of state") and R11 are at risk unless Findings 1 and 2 are settled so pure helpers are not duplicated across cores. Note also that Task 1.4 specifies a blocklist of `node:...` built-ins; using a pure-only allowlist (relative `./` pure modules and `node:path`) and banning bare built-ins (e.g. `'fs'`) and dynamic `import(` is stronger and simpler.
- **Documentation section:** `none` is sound; this is an internal refactoring and structural-contract test addition with unchanged kit behaviour and user-facing commands.

## Are the stated risks true, and what was left out?
- **Checked assumptions:**
  - `govkit/install-manifest.txt` lists `bin` (line 3), so new `govkit/bin/lib/*-core.mjs` files are automatically included in releases — true.
  - Zero cross-test imports across `tests/` — verified by grep across `tests/` (only test-fixture string literals mention `.test.mjs`, no actual imports) — true.
- **Checked risks:**
  - Re-exporting moved pure functions from shells mitigates caller breakage — true, though callers not covered by a task's narrow Proof will only fail at delivery check if a re-export is missed.
  - Clock/env leakage (`Date.now`/`process.env`): verified that `govkit/bin/lib/test-times.mjs` (already in the 10-module pure allowlist) has a fallback `new Date()` at line 133, and `usage.mjs` has a fallback `new Date()` at line 67; import-level guards alone do not catch `Date`/`process.env`, which matches the plan's mitigation of passing clock/env in from shells.
- **Left out:**
  - **Shared pure helpers in unsplit I/O shells (`finding.mjs`, `target.mjs`, `usage.mjs`)** — directly causes Finding 1.
  - **Dense circular import web among `action.mjs`, `hand.mjs`, `complete.mjs`, `deliver.mjs`, `record-cmd.mjs`, and `loop.mjs`** — static scan found 676 import cycles in `govkit/bin/lib/`, not just the `git-store.mjs` ↔ `install.mjs` cycle noted in Research `#296`. This directly causes the Task 5–7 ordering deadlock in Finding 2.

## Can the tasks deliver the meaning and serve the purposes?
- The Meaning aligns with item `govkit-pure-cores` and capability `review`'s purpose (enforcing `code-design.md` rule 5 mechanically in the everyday check lane while keeping kit behaviour and R1–R11 unchanged).
- As written, however, Tasks 1–8 cannot cleanly deliver the Meaning without violating R11 (duplicating shared pure helpers) or leaving pure logic behind in shells, because of Findings 1 and 2. Once `finding.mjs`/`target.mjs`/`usage.mjs` pure helpers are brought into scope (or relocated to a pure core) and Tasks 5–7 are dependency-ordered (with Task 6 split), the tasks will deliver the Meaning cleanly while keeping all `review` requirements true.

## Is the research enough to judge the approach?
- Research `#296` is strong on module line counts, direct I/O imports, check-lane configuration (`govkit.yaml`, `.github/workflows/check.yml`), `install-manifest.txt`, and cross-test import scanning (with one minor counting slip: `govkit/bin/lib/` has 42 `.mjs` files, not 46 — all 42 were listed in the tables).
- However, Research `#296` did **not** map the cross-module pure-helper dependency graph between `action.mjs`, `hand.mjs`, `deliver.mjs`, `complete.mjs`, `loop.mjs`, `finding.mjs`, `target.mjs`, and `usage.mjs`, and missed the 676 circular import paths among the command shells. That gap directly hid Findings 1 and 2 until this review.

## Is there a better way the plan did not list?
- The three rejected alternatives in the plan (keeping pure functions in mixed files, overloading `govkit/text-limits.txt`, and imposing a hard 400-line cap on all existing files at once) are rightly rejected.
- **Better unlisted extraction order:** Extract the **shared pure foundation first** — pure helpers currently trapped in `target.mjs` (`hv`, `setHeader`, `firstLine`, `collapse`), `finding.mjs` (`findingsOf`, `roundsSince`, `touchesOf`, `causeOf`, `groupRelated`, `unexplained`, `idOf`, `openLine`), and `usage.mjs` (`costOf`, `costLine`, `usageLine`, `resultLine`), plus `research-core.mjs` — before extracting the larger modules, and order the command cores by dependency (`action-core.mjs` before `deliver-core.mjs`/`hand-core.mjs`, and those before `loop-core.mjs`/`complete-core.mjs`).
- **What would make the approach fail:** (1) Leaving shared pure helpers in unsplit I/O shells or extracting callers before callees under an active transitive zero-I/O guard, causing helper duplication or stranded pure logic; (2) implementing `code-boundaries.test.mjs` with a `node:` blocklist instead of a pure-only import allowlist, allowing bare built-ins or dynamic `import(` to bypass the guard; (3) omitting shell re-exports for moved symbols used by other modules.

## Is the plan's level right?
- **Risk: middle** — Agree. Reverting the branch undoes everything (low undo risk), and nothing is published or touches live data/other projects, but refactoring 17+ core library modules carries moderate regression risk if a re-export or clock/env dependency is missed, and kit reliability rides on doing it cleanly.
- **Openness: middle** — Agree. Pure-core boundary selection, which modules to split, and the file-size ratchet strategy allow a few reasonable designs while kit behaviour stays fixed.
- **Reach: high** — Agree. Touches nearly all core library modules in `govkit/bin/lib/` depended on by every entrypoint and test, and adds a structural-contract test to the everyday check lane.
- **Review level:** `challenge` is right for these ratings.

## What could be improved
- Add a one-way import / acyclicity structural guard in `tests/govkit/code-boundaries.test.mjs` (for pure cores immediately, and across `govkit/bin/lib/` shells once the 676 existing circular imports among `action.mjs`, `hand.mjs`, `complete.mjs`, `deliver.mjs`, `record-cmd.mjs`, and `loop.mjs` are untangled), fulfilling the remaining invariant of `code-design.md` rule 5.
- Reconcile the stale `60 s / 180 s` limit figures in `tests/TESTING.md` with `govkit.yaml` (`150 / 360`), already noted in Research `#296`.

## Findings
- [corrected] Shared pure helpers required by planned `*-core.mjs` modules live in unsplit I/O shells (`finding.mjs`, `target.mjs`, `usage.mjs`) omitted from `Parts affected` and tasks, forcing either helper duplication (violating `code-design.md` rule 1 / R11) or leaving pure logic in shells once Task 1's transitive zero-I/O guard is active · evidence: `govkit/bin/lib/finding.mjs` (imports `node:fs`, owns `findingsOf`/`roundsSince`/`touchesOf`/`idOf`/`openLine`), `govkit/bin/lib/target.mjs` (imports `node:fs`/`node:crypto`/`git-store.mjs`, owns `hv`/`setHeader`/`firstLine`/`collapse`), and `govkit/bin/lib/usage.mjs` (imports `node:fs`/`git-store.mjs`, owns `costOf`/`costLine`) are imported by `action.mjs`, `deliver.mjs`, `hand.mjs`, `complete.mjs`, and `loop.mjs` · touches: meaning · why: Added finding.mjs, target.mjs, and usage.mjs to Parts affected and Task 1 so their pure helpers are extracted into finding-core.mjs, target-core.mjs, and usage-core.mjs.
- [corrected] Task ordering extracts callers before callees under an active transitive zero-I/O guard: Tasks 5 (`loop-core.mjs`, `complete-core.mjs`, `record-core.mjs`) and 6 (`deliver-core.mjs`, `hand-core.mjs`) run before Task 7 (`action-core.mjs`), and Task 5 runs before Task 6, even though `complete.mjs`, `deliver.mjs`, and `hand.mjs` import pure decision helpers from `action.mjs` and `loop.mjs`/`complete.mjs` import pure helpers from `deliver.mjs`/`hand.mjs` · evidence: imports in `govkit/bin/lib/complete.mjs:21,24`, `govkit/bin/lib/deliver.mjs:27`, `govkit/bin/lib/hand.mjs:21,27`, and `govkit/bin/lib/loop.mjs:22-23` · touches: tasks · why: Reordered tasks so action-core.mjs (Task 5), deliver-core.mjs (Task 6), and hand-core.mjs (Task 7) are extracted before loop-core.mjs, complete-core.mjs, and record-core.mjs (Task 8).
- [corrected] Task 6 combines two of the largest modules (`deliver.mjs` 1312 lines + `hand.mjs` 1739 lines = 3051 lines) into one task with a long 5-file Proof including `tests/govkit/deliver.test.mjs` (60.8 s alone in `tests/TESTING.md`) plus `delivery-gates.test.mjs`, `hand-packets.test.mjs`, and `hand-return.test.mjs`; split into separate `deliver-core.mjs` and `hand-core.mjs` tasks with module-scoped proofs · evidence: `wc -l` on `govkit/bin/lib/{deliver,hand}.mjs` and `tests/govkit/{deliver,delivery-gates,hand-packets,hand-return}.test.mjs`; `tests/TESTING.md:54` · touches: tasks · why: Split deliver-core.mjs (Task 6) and hand-core.mjs (Task 7) into separate tasks with fast module-scoped proofs.
- [note] In Task 1.4, enforce pure-core imports with an allowlist (only relative `./` pure modules and `node:path`) and ban bare Node built-ins (e.g. `'fs'`) and dynamic `import(` / `createRequire`, rather than relying only on a `node:...` blocklist.
- [note] In Task 8, remove the `new:` prefix from `tests/govkit/code-boundaries.test.mjs` in `Write:` and step `8.2`, since Task 1 already creates that file.
- [note] Research `#296` and the plan's `Parts affected` / `Research relied on` cite "46 `govkit/bin/lib/*.mjs` modules", whereas the actual count in `govkit/bin/lib/` is 42 (9 already pure + 33 mixed/I/O, all 42 listed in the research tables).

---

entry: 3
kind: approval
record: plan-ledger
plan: govkit-pure-cores
action: planning
route: plan written
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: Yes
base: 4ae7eb078
summary: Extracts pure decision and text-composition logic out of 16 overgrown mixed modules plus 4 shared-helper modules (`research.mjs`, `finding.mjs`, `target.mjs`, `
approved: revised meaning
re-check: in context: answers plan-review finding 2.1 by adding finding.mjs, target.mjs, and usage.mjs to Parts affected so shared pure helpers are extracted rather than duplicated.
checked: 2026-12-15T00:36:50.585Z
recorded: 2026-12-15T00:46:50.635Z


## Approved
The Meaning part of plans/govkit-pure-cores/plan.md as checked (fingerprint 951a4074a592).
## Shown to the owner
#### Executive summary

- Extracts pure decision and text-composition logic out of 16 overgrown mixed modules plus 4 shared-helper modules (`research.mjs`, `finding.mjs`, `target.mjs`, `usage.mjs`) in `govkit/bin/lib/` into 20 dedicated zero-I/O `*-core.mjs` modules.
- Leaves thin git, filesystem, and subprocess shells in the existing module files while preserving exact kit behaviour, outputs, and requirements.
- Adds a fast in-process structural-contract test (`tests/govkit/code-boundaries.test.mjs`) and a separate JS line-count ratchet (`tests/govkit/code-limits.txt`) to the everyday check lane to mechanically enforce zero-I/O pure cores (direct and transitive), ban cross-test imports, and prevent JS file-size regressions.
- Leaves out test-suite speedups (`fast-test-suite-under-2m`), hosted-project refactoring workflows (`hosted-project-refactor-process`), and the pre-existing `git-store.mjs`/`install.mjs` circular import (`git-store-mjs-and-install-mjs-now-import-20261206`).

#### What changes where

| Part | Where | What changes |
|---|---|---|
| Pure-core extraction (large mixed modules) | `govkit/bin/lib/{action,hand,deliver,loop,complete,launch,record-cmd}.mjs` → `*-core.mjs` | Move pure decision, routing, packet/report composition, and validation functions into zero-I/O `*-core.mjs`; keep git/fs/process/lock orchestration in the shell |
| Pure-core extraction (medium mixed modules) | `govkit/bin/lib/{framework,inputs,models,install,verification-run,follow-up,records,level,text-size}.mjs` → `*-core.mjs` | Move pure parsing, formatting, rating/level, ledger, and text-size math into zero-I/O `*-core.mjs`; keep file/git/store reads and writes in the shell |
| Shared pure-helper extraction | `govkit/bin/lib/{research,finding,target,usage}.mjs` → `*-core.mjs`, `start-inputs.mjs` | Extract shared pure helpers (`matchCapabilities`, `findingsOf`/`roundsSince`/`touchesOf`/`idOf`/`openLine`, `hv`/`setHeader`/`firstLine`/`collapse`, `costOf`/`costLine`) into zero-I/O cores so `start-inputs.mjs` and all larger `*-core.mjs` modules stay transitively zero-I/O without duplicating helpers |
| Mechanical guards | `new: tests/govkit/code-boundaries.test.mjs`, `new: tests/govkit/code-limits.txt` | Enforce zero-I/O pure-core import closure, ban cross-test imports across `tests/`, and ratchet line counts for `govkit/bin/**/*.mjs` (with a 400-line cap on new unlisted files) |

Unchanged protected sections: Items, Actions that need a yes, Simpler alternatives considered, Risks and assumptions, How each scenario is shown, Not included, Decisions (one put to the owner, with its Ask line).
## What changed
Added `finding.mjs`, `target.mjs`, and `usage.mjs` (and their new `finding-core.mjs`, `target-core.mjs`, and `usage-core.mjs` pure cores) to `Executive summary`, `Parts affected`, `What changes where`, and `Scope of mixed modules to split` so shared pure helpers are extracted rather than duplicated (settling plan-review finding 2.1); corrected the `govkit/bin/lib/` module count from 46 to 42.

## Follow-ups read
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- omit-full-research-reports-and-duplicate-20261214 · Omit full research reports and duplicated Proofs run/Mechanical check from delivery-review packets (open when the Meaning was checked)
- language-agnostic-mechanical-enforcement-20261214 · Language-agnostic mechanical enforcement for code-design and test-separation standards (open when the Meaning was checked)
- allow-govkit-to-recover-or-clear-a-deliv-20261214 · Allow govkit to recover or clear a delivery check orphaned by a server restart (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: govkit-pure-cores
action: plan-review
route: passed
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 2c5054b7e
summary: In-context re-check confirmed all 3 prior plan-review findings (shared helpers, callee-before-caller ordering, deliver/hand task split) are resolved; plan passes to execution.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## Read
Commit 2c5054b7e: plans/govkit-pure-cores/plan.md; items govkit-pure-cores; purposes review; the inputs printed by the start.

## Do the tasks carry the whole meaning and nothing more?
Yes. Every module listed in `Parts affected` (20 mixed modules → 20 `*-core.mjs` modules, plus `tests/govkit/code-boundaries.test.mjs` and `tests/govkit/code-limits.txt`) is covered by Tasks 1–9. Prior finding 2.1 is resolved by adding `finding-core.mjs`, `target-core.mjs`, and `usage-core.mjs` to `Parts affected` and Task 1. Prior finding 2.2 is resolved by extracting `action-core.mjs` (Task 5), `deliver-core.mjs` (Task 6), and `hand-core.mjs` (Task 7) before `loop-core.mjs`, `complete-core.mjs`, and `record-core.mjs` (Task 8). Prior finding 2.3 is resolved by splitting `deliver-core.mjs` and `hand-core.mjs` into separate tasks with fast module-scoped proofs.

## Are the Tests and Documentation sections sound?
Yes. `Tests` names three fast in-process structural-contract checks in `tests/govkit/code-boundaries.test.mjs` (allowlist-based zero-I/O pure-core import closure with bans on bare built-ins and dynamic `import(`/`createRequire`, cross-test import ban, and ratcheted JS line-count limits in `tests/govkit/code-limits.txt`), matching `code-design.md` rule 5 and `testing.md`. `Documentation` is truthfully `none` since no user-facing behaviour changes.

## Are the stated risks true, and what was left out?
Yes. The stated assumptions (`govkit/install-manifest.txt` includes `bin`, zero existing cross-test imports) and risks (shell re-exports preserving caller imports, passing clock/env from shells) are verified against `#296`. No affected surfaces are omitted now that `finding.mjs`, `target.mjs`, and `usage.mjs` are included.

## Can the tasks deliver the meaning and serve the purposes?
Yes. Each task preserves exact kit behaviour via shell re-exports and proves its boundaries immediately against `code-boundaries.test.mjs` and its module-scoped tests, serving capability `review` and item `govkit-pure-cores`.

## Is the research enough to judge the approach?
Yes. Research `#296` inventoried all 42 `govkit/bin/lib/*.mjs` and 6 `govkit/bin/*.mjs` files, cross-test imports, and check-lane configuration; the module count typo (46 → 42) has been corrected.

## Is there a better way the plan did not list?
No. Per-file ratcheting in `tests/govkit/code-limits.txt` plus a 400-line cap on new files is the simplest safe way to enforce `code-design.md` rule 5 without risky multi-way splits of `plan.mjs` or the largest shells in a single pass.

## Is the plan's level right?
Yes. Risk `middle`, Openness `middle`, and Reach `high` remain accurate for splitting 20 library modules and adding structural guards to the everyday check lane.

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: govkit-pure-cores
action: execute
route: delivered
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 8e9c0872a
summary: Extracted research-core.mjs, finding-core.mjs, target-core.mjs and usage-core.mjs with zero I/O imports, updated their shells to keep existing exports, pointed start-inputs.mjs at research-core.mjs, and added code-boundaries.test.mjs enforcing the pure-core import allowlist closure and banning cross-test imports; the four-file proof passed (26 tests, 26 passed, 0 failed).
task: 1
outcome: done
worker: tasks-20261215004739 · deepseek/deepseek-flash

## Done
- `new: govkit/bin/lib/research-core.mjs`: moved `matchCapabilities`, `collapse`, `asList` and `SEARCH` token helpers out of `research.mjs` with no imports.
- `govkit/bin/lib/research.mjs`: imports `matchCapabilities`, `collapse`, `asList` from `./research-core.mjs` and re-exports `matchCapabilities`; list/show I/O unchanged.
- `govkit/bin/lib/start-inputs.mjs`: imports `matchCapabilities` from `./research-core.mjs`.
- `new: govkit/bin/lib/finding-core.mjs`: moved pure finding helpers (`SETTLES`, `TOUCHES`, `touchesOf`, `causeOf`, `groupRelated`, `idOf`, `openLine`, and the logic of `findingsOf`, `roundsSince`, `unexplained`) with zero I/O imports; ledger text parsing is passed in as a `parseLedger` argument so the core needs no `records.mjs` import.
- `govkit/bin/lib/finding.mjs`: keeps fs/record I/O (`readLedger`, `draftFindings`, `list`, `settle`) and re-exports the pure helpers; the ledger-taking functions bind `parseLedger` from `records.mjs` so their external signatures are unchanged.
- `new: govkit/bin/lib/target-core.mjs`: moved `firstLine`, `collapse`, `hv`, `setHeader` with no imports; `target.mjs` imports and re-exports them and keeps fs/crypto/git-store I/O.
- `new: govkit/bin/lib/usage-core.mjs`: moved `costOf`, `costLine` and their formatting helpers (`whole`, `n`, `days`) with no imports; `usage.mjs` imports `whole` and re-exports `costOf`/`costLine`, keeping fs/git-store price reading and usage trailer reading.
- `new: tests/govkit/code-boundaries.test.mjs`: two fast in-process structural tests. One computes the import closure from every `govkit/bin/lib/*-core.mjs` and the 10 allowlisted pure modules, allowing only `node:path` and relative `./` imports that resolve to pure modules (`*-core.mjs` or the allowlist), and bans dynamic `import(`, `createRequire` and bare built-ins. The other scans every `.mjs` file under `tests/` for imports resolving to `*.test.mjs`.
- No files were committed in the change worktree.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/research.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/usage.test.mjs` — passed: 26 tests, 26 pass, 0 fail (duration ~4.1 s).

## Differs from the task
- In `finding-core.mjs`, `findingsOf`, `roundsSince` and `unexplained` take `parseLedger` as an argument, and `finding.mjs` wraps them with `parseLedger` from `records.mjs`. Reason: `records.mjs` still imports `node:fs` until Task 2 extracts `records-core.mjs`, so `finding-core.mjs` cannot import it and still satisfy Task 1's transitive zero-I/O guard. The shell keeps every original signature; later cores can pass `parseLedger` from the future `records-core.mjs`.
- `causeOf`, `groupRelated`, `unexplained`, `SETTLES` and `TOUCHES` were also moved to `finding-core.mjs` since they are pure and share the core's logic; `finding.mjs` re-exports them.

## Actions that needed a yes
none

## What could be improved
- Task 2 should make `records-core.mjs` the pure owner of `parseLedger`, and later core tasks should import `parseLedger` from `records-core.mjs` and pass it to the `finding-core.mjs` helpers (or simplify `finding-core.mjs` to import `records-core.mjs` once it exists).
- Current `govkit/bin/lib/` has 42 `.mjs` modules, not 46 as noted in the plan-review note; later task descriptions should not rely on the old count.

## Findings
- [note] `finding-core.mjs` exposes `findingsOf`/`roundsSince`/`unexplained` parameterized on `parseLedger` because `records.mjs` remains I/O until Task 2; Task 2/later core tasks should pass the parser from `records-core.mjs`.

---

entry: 6
kind: evidence
record: plan-ledger
plan: govkit-pure-cores
action: execute
route: delivered
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 8e9c0872a
summary: Extracted framework-core.mjs, records-core.mjs and text-size-core.mjs with zero I/O imports, kept the file-loading shells and re-exported the moved pure functions while preserving existing signatures and exports; the four-file proof passed (45 tests, 45 passed, 0 failed).
task: 2
outcome: done
worker: tasks-20261215004932 · deepseek/deepseek-flash

## Done
- `new: govkit/bin/lib/framework-core.mjs`: moved the pure framework parsing, serialization, validation, graph helpers and section builders (`parse`, `serialize`, `check`, `stepLines`, `ruleSection`, `recordSections`, `profileSections`, constants and derived helpers) from `framework.mjs`, importing only `./plan.mjs`.
- `govkit/bin/lib/framework.mjs`: keeps the fs loaders (`files`, `assemble`, `load`, `exists`) and re-exports the pure exports from `./framework-core.mjs`.
- `new: govkit/bin/lib/records-core.mjs`: moved the pure ledger parsing, serialization, validation, entry creation and due-section logic from `records.mjs`, importing only `./plan.mjs` and `./foot.mjs`; template text, record info, header keys and review questions are passed in explicitly instead of loading files.
- `govkit/bin/lib/records.mjs`: keeps header/template/draft I/O (`headerKeys`, `HEADER_KEYS`, `load`, `templateOf`), wraps the moved pure functions with their original argument signatures and re-exports the pure constants and helpers.
- `new: govkit/bin/lib/text-size-core.mjs`: moved pure word/byte measurement, list parsing/formatting, comparison, lowering, change reporting, kit-text path checks and proof-size calculation from `text-size.mjs`, with no imports.
- `govkit/bin/lib/text-size.mjs`: keeps `readList`, `writeList`, file-reading `measure`, card/start measurement setup, and `keepsSizeList`, importing internal helpers from the core and re-exporting the moved pure functions.
- No files were committed in the change worktree.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` — passed: 45 tests, 45 pass, 0 fail (duration ~0.74 s).

## Differs from the task
- The cores take plain inputs where the old modules loaded kit files internally: `records-core.mjs` receives template text, record info, header keys and review questions from the `records.mjs` wrappers; `framework-core.mjs` has no kit-root file reads; `keepsSizeList` stays in `text-size.mjs` beside `measure` because it checks the filesystem. All existing module exports and call signatures remain unchanged.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: govkit-pure-cores
action: execute
route: delivered
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 8e9c0872a
summary: Extracted pure helpers from inputs, models, level and follow-up into zero-I/O core modules and re-exported them from the shells.
task: 3
outcome: done
worker: tasks-20261215005122 · deepseek/deepseek-flash

## Done
- Added `govkit/bin/lib/inputs-core.mjs` with pure level text, kit-text/standards detection, item/capability helpers, trailer parsing, block/lines composition and formatting helpers; `inputs.mjs` keeps repository/git/env/clock reads and re-exports the moved functions.
- Added `govkit/bin/lib/models-core.mjs` with pure rating/profile mixing, standing/intake/reading-limit text, session placement and choice-coverage helpers; `models.mjs` keeps host/config/store reads and re-exports the moved public functions.
- Added `govkit/bin/lib/level-core.mjs` with pure rating reason/validation, plan-text rewrite/merge and hold-text helpers; `level.mjs` keeps draft/git/worktree I/O and re-exports the moved public functions.
- Added `govkit/bin/lib/follow-up-core.mjs` with pure follow-up ID/list/count/similarity/target/formatting/improvement/merge-copy helpers; `follow-up.mjs` keeps git/store/fs/launch I/O and re-exports the moved public functions.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/inputs.test.mjs tests/govkit/models.test.mjs tests/govkit/hold.test.mjs tests/govkit/follow-up.test.mjs` passed (65 tests, 0 failures).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
Follow-ups worth offering: none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: govkit-pure-cores
action: execute
route: delivered
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 8e9c0872a
summary: Extracted pure helpers from install, verification-run and launch into zero-I/O core modules and re-exported them from the shells.
task: 4
outcome: done
worker: tasks-20261215005429 · deepseek/deepseek-flash

## Done
- Added `govkit/bin/lib/install-core.mjs` with pure tag comparison/sorting (`compareTags`, `sortTags`), manifest parsing (`parseManifest`), managed-block location/replacement (`locateBlock`, `withBlock`, `blockOf`), and launcher/settings/block constants; `install.mjs` keeps fs/git/spawn/crypto I/O and `blockText` (using render's notice) and re-exports the moved exports.
- Added `govkit/bin/lib/verification-core.mjs` with pure classification (`VERSION`, `TERMINAL`, `BLOCKING`, `isTerminal`, `isBlocking`), run/generation/artifact naming (`runKey`, `generationId`, `artifactName`, `runNamesFrom`), host liveness normalisation and state transition (`liveness`, `inspect`); `verification-run.mjs` keeps fs/crypto/lock/launch I/O, imports the chain hash and passes keys in, and preserves `keyOf`.
- Added `govkit/bin/lib/launch-core.mjs` with pure `sessionEnv`, `roleFor`, host operation/state classification (`OPERATIONS`, `CANNOT`, `operationsOf`, `ownSession`, `workerStateOf`, `sessionOpenOf`), cron/wake-time math (`cronAt`, `wakeTimes`, `cronOfHour`, `timerTimes`, `lineZone`), `shellQuote`/`shellInvocation`, `createAgentRequest`, not-sent classification and process-reference parsing; `launch.mjs` keeps subprocess/fs/Paseo I/O, supplies host environment/clock defaults in the shell, and re-exports the moved public functions.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/install.test.mjs tests/govkit/launch.test.mjs tests/govkit/delivery-run.test.mjs` passed: 102 tests, 0 failures (4 suites, exit 0).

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
plan: govkit-pure-cores
action: execute
route: delivered
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 8e9c0872a
summary: Extracted pure action decisions and text composition into zero-I/O action-core.mjs, fixed missing LINE export/import in finding-core.mjs/finding.mjs, and passed all 105 proof tests.
task: 5
outcome: done
worker: tasks-20261215005920 · deepseek/deepseek-flash

## Done
- `new: govkit/bin/lib/action-core.mjs`: moved pure plan/route/next/gate/correction/ratings/disposition/draft-hold decisions and text composition out of `action.mjs` (including `freshPlanDecision`'s pure core, `nextDecision`, `reviewedPlanRefusal`, `routesOfAction`, `routeNamed`, `routeWorkerOutRefusal`, `dispositionsOf`, `correctedTo`, `changedDraftKeys`, `routeCheckGate`, `startAdmission`, `draftHolds`, `routeDue`, `followsOf`, `draftsOf`/`needOf`, `planWrittenBasics`/`planWrittenVerdict`, `itemsOf`, `readyItemChecks`, `openPlanDraft`, `openCheckGate`, `draftPlanRefusal`, `leadingWorkerTasks`, `cheaperPlannerPrompt`, and their text helpers) with zero I/O imports.
- `govkit/bin/lib/action.mjs`: kept `start`, `route`, `open`, `draftPlan`, `nameCommand`, `loopCommand`, workspace/continuation locks, git commits and other fs/git/subprocess I/O; wrapped `freshPlanDecision` to gather repository facts and delegate to the pure core; imports from and re-exports the moved public functions from `./action-core.mjs`.
- `govkit/bin/lib/finding-core.mjs` & `govkit/bin/lib/finding.mjs`: exported `LINE` from `finding-core.mjs` and imported it in `finding.mjs` to fix the missing reference from Task 1.

## Proof observed
- `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/check-route.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs`: passed 105 tests, 0 failures (exit 0).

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
plan: govkit-pure-cores
action: execute
route: delivered
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 8e9c0872a
summary: Extracted pure delivery proof selection/coverage, repair-task, disposition, verdict/freshness/reviewer, mechanical-check text and draft-evidence composition into zero-I/O deliver-core.mjs, kept the git/worktree/process/fs shell in deliver.mjs with re-exports; the three-file proof passed (56 tests, 56 passed, 0 failed).
task: 6
outcome: done
worker: tasks-20261215010620 · deepseek/deepseek-flash

## Done
- `new: govkit/bin/lib/deliver-core.mjs`: holds the moved pure delivery logic with zero I/O imports: proof selection/coverage (`expectedMatches`, `proofCoveredByCheck`, `chooseProof`, `sameInputs`, `projectCoverage`, `reuseSentence`), repair-task/draft-evidence decisions (`repairTasksFromPlan`, `repairEvidence`, `entrySound`, `repairNamedTasks`, `repairEntryGenuine`, `pendingSelection`, `draftOutcomes`, `draftEvidenceEntries`, `termsOf`), declaration/disposition parsing (`parseDeclaration`, `dispositionLine` re-exported from `action-core`, `currentDeliveryReview`, `deliveryCorrections`), verdict/freshness/reviewer decisions (`KNOWN_VERDICTS`, `recordedCheck`, `passOfEntries`, `verdictFlag`, `flagFor`, `stateOfVerdicts`, `currentResult`, `freshDecision`, `whoReviews`, `correctedTasks`, `checkWakeDelay`), mechanical-check document/text composition (`reuseSentence`, `mechanicalCheck`, `mechanicalCheckDocument`, `fillDelivery`, `section`, `tail`, `kept`, `indent`, `how`, `seconds`), snapshot predicates (`usableSnapshot`, `changedPaths`), and in-place list matching (`matchesList`, `IN_PLACE_MAX`). It imports only pure modules (`./action-core.mjs`, `./finding-core.mjs`, `./target-core.mjs`, `./records-core.mjs`, `./plan.mjs`, `./test-times.mjs`, `./verification-core.mjs`).
- `govkit/bin/lib/deliver.mjs`: keeps git/worktree/process/lock/fs I/O (deliverCheck, worktreeProof, snapshotOf, deliveredTasks, checkFor, initiateCheck, backgroundHost, backgroundCheck, clearing wakeups, in-place file reads, etc.), wraps `currentResult` to supply the crypto input-key/digest helpers to the pure core, and imports/re-exports the moved pure functions from `./deliver-core.mjs`.
- No files were committed in the change worktree.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/delivery-gates.test.mjs tests/govkit/delivery-results.test.mjs` — passed: 56 tests, 56 pass, 0 fail (duration ~69.4 s).

## Differs from the task
- `currentResult` in `deliver-core.mjs` takes its input-key and digest helpers as a parameter, and `deliver.mjs` wraps it with `inputKey`/`resultDigest` from `verification-run.mjs`; reason: the core must stay zero-I/O and its allowlist permits only `node:path`, while the existing signature and behaviour are unchanged.
- Some additional pure helpers already present in `deliver.mjs` (snapshot predicates, list matching, text helpers) were moved alongside the named categories so the core owns all pure logic from the module.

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
plan: govkit-pure-cores
action: execute
route: delivered
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 8e9c0872a
summary: Extracted pure hand-over result normalization, packet splitting/sizing, research/tasks/loop packet and diff composition, meaning re-review, retry/finding/close decisions, expected-time text, result/cost summaries, and planner-brief composition into zero-I/O hand-core.mjs; hand.mjs keeps fs/git/launch/lock I/O, wraps the three crypto-dependent packet builders and two I/O-backed decision adapters, and re-exports the moved pure functions; the three-file proof passed (110 tests, 110 passed, 0 failed).
task: 7
outcome: done
worker: tasks-20261215011151 · deepseek/deepseek-flash

## Done
- `new: govkit/bin/lib/hand-core.mjs`: holds `normalResult`, `PART_MAX`, `splitPacket`, `sizeOf`, `researchPacket`, `tasksPacket`, loop identity/packet/inputs (`LOOP_OWNER`, `isLoopHand`, `LOOP_PROFILES`, `LOOP_MAX`, `loopIdentity`, `loopPacket`, `loopInputsOf`), retry/pinned decisions (`retryProblemOf`, `pinnedProblemOf`), finding lines/settlement (`findingLinesOf`, `settledFindings`), packet diff and meaning re-review (`packetDiffSection`, `meaningReReview`), expected-time text (`STARTING_MINUTES`, `ENOUGH_RECORDED`, `expectedFrom`, `expectedWords`), result checks/summaries (`resultProblem`, `resultSummary`, `costLine`, `pinProofFields`), `closeDecision`, and `plannerBrief`, with zero I/O imports; it imports pure helpers from `records-core.mjs`, `plan.mjs`, `refusal.mjs`, `target-core.mjs`, `finding-core.mjs`, and `deliver-core.mjs`.
- `govkit/bin/lib/hand.mjs`: keeps fs/git/launch/lock I/O and shell adapters; re-exports the moved pure functions and adds thin wrappers for `researchPacket`, `tasksPacket`, and `loopInputsOf` that supply the `sha1` digest, plus `retryProblem` and `pinnedProblem` adapters that gather I/O facts for the pure decision functions.
- No files were committed in the change worktree.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-return.test.mjs` — passed: 110 tests, 110 pass, 0 fail (duration ~54 s).

## Differs from the task
- The three packet builders (`researchPacket`, `tasksPacket`, `loopInputsOf`) and the retry/pinned checks need the caller's `sha1` digest or I/O-gathered facts. Following the `deliver-core.mjs` pattern, their pure decisions live in `hand-core.mjs`, while `hand.mjs` exposes thin wrappers with the original signatures; the other moved pure functions are directly re-exported.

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
plan: govkit-pure-cores
action: execute
route: delivered
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 8e9c0872a
summary: Extracted pure loop, completion and record decisions and text composition into zero-I/O cores, leaving thin I/O shells that preserve all existing exports.
task: 8
outcome: done
worker: tasks-20261215011832 · deepseek/deepseek-flash

## Done
Created `govkit/bin/lib/loop-core.mjs` with pure loop state, engine, failure-signature, attempt-decision, validation, write-boundary, policy and queue-selection logic; `loop.mjs` now keeps fileStore/process/host/queue I/O and re-exports the moved functions.
Created `govkit/bin/lib/complete-core.mjs` with pure cost, tests, scenario, rating, simple-report, completion-block, delivered-text, requirement-change and completion-entry helpers; `complete.mjs` keeps git/merge/cleanup/launch I/O, wraps the I/O-dependent compositions and re-exports the moved functions.
Created `govkit/bin/lib/record-core.mjs` with pure file-kind, submit/row/recheck/reviewer formatting, short-review detection, ledger-validation and gate-decision helpers; `record-cmd.mjs` keeps draft/record fs/git I/O and re-exports the moved functions.
No commits made in the change worktree.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/loop.test.mjs tests/govkit/complete-times.test.mjs tests/govkit/record.test.mjs` — passed: 72 tests, 72 pass, 0 fail.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
- The `DRAFT_FILE` filename regex is defined in both `govkit/bin/lib/record-core.mjs` and `govkit/bin/lib/items.mjs`; a later change could make record-core its single owner and have items.mjs import it.

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: govkit-pure-cores
action: execute
route: delivered
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 8e9c0872a
summary: Added the checked-in JS line-count ratchet in tests/govkit/code-limits.txt for all 68 govkit/bin/**/*.mjs files and a fast in-process line-count test in tests/govkit/code-boundaries.test.mjs that enforces the ratchet, the 400-line default cap on unlisted new files, and the absence of stale list entries; the proof passed (3 tests, 0 failures).
task: 9
outcome: done
worker: tasks-20261215012227 · deepseek/deepseek-flash

## Done
- `new: tests/govkit/code-limits.txt`: records the exact current line count of every `govkit/bin/**/*.mjs` file (68 entries, sorted by repo-relative path) as its ratcheted maximum.
- `tests/govkit/code-boundaries.test.mjs`: added the structural-contract test `govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files`. It parses `tests/govkit/code-limits.txt`, checks each listed `govkit/bin/**/*.mjs` file is at or below its recorded line count, checks any unlisted new `govkit/bin/**/*.mjs` file is at or below 400 lines, and checks every list entry corresponds to an existing file.
- No files were committed in the change worktree.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs` passed: 3 tests, 3 pass, 0 fail.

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
kind: delivery-review
record: plan-ledger
plan: govkit-pure-cores
action: delivery-review
route: findings
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 1457ac898
summary: All 9 task proofs and structural guards passed, but the project check failed in tests/govkit/open.test.mjs:677 because govkit/bin/lib/action-core.mjs uses RECORDS_BRANCH without importing it from ./paths.mjs (Task 5).
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/research.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/usage.test.mjs` · exit 0 · 4.3 s
    # Subtest: usageLine: a model name with spaces, semicolons or other characters still parses back
    ok 27 - usageLine: a model name with spaces, semicolons or other characters still parses back
      ---
      duration_ms: 0.986205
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
    # duration_ms 4226.901568
- task 2 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` · exit 0 · 0.8 s
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 46 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.450402
      type: 'test'
      ...
    1..46
    # tests 46
    # suites 0
    # pass 46
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 755.517311
- task 3 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/inputs.test.mjs tests/govkit/models.test.mjs tests/govkit/hold.test.mjs tests/govkit/follow-up.test.mjs` · exit 0 · 28.3 s
    # Subtest: model change guidance identifies the Paseo agent and host fallback
    ok 66 - model change guidance identifies the Paseo agent and host fallback
      ---
      duration_ms: 50.700147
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
    # duration_ms 28224.704441
- task 4 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/install.test.mjs tests/govkit/launch.test.mjs tests/govkit/delivery-run.test.mjs` · exit 0 · 46.7 s
    # Subtest: waiting repeats bounded wait calls across the full budget and reports timeout only when it is spent
    ok 87 - waiting repeats bounded wait calls across the full budget and reports timeout only when it is spent
      ---
      duration_ms: 283.6723
      type: 'test'
      ...
    1..87
    # tests 103
    # suites 4
    # pass 103
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 46672.071928
- task 5 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/check-route.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs` · exit 0 · 56.5 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 106 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 31.862209
      type: 'test'
      ...
    1..106
    # tests 106
    # suites 0
    # pass 106
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 56454.932519
- task 6 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/delivery-gates.test.mjs tests/govkit/delivery-results.test.mjs` · exit 0 · 64 s
    # Subtest: timing: two distinct runs of the same slow check give one warning with both measurements
    ok 57 - timing: two distinct runs of the same slow check give one warning with both measurements
      ---
      duration_ms: 541.054188
      type: 'test'
      ...
    1..57
    # tests 57
    # suites 0
    # pass 57
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 63920.86377
- task 7 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-return.test.mjs` · exit 0 · 52 s
    # Subtest: pure timer math: wake-up times from times, legacy first plus ten-minute steps, first check sources, and timer names
    ok 111 - pure timer math: wake-up times from times, legacy first plus ten-minute steps, first check sources, and timer names
      ---
      duration_ms: 0.423922
      type: 'test'
      ...
    1..111
    # tests 111
    # suites 0
    # pass 111
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 51903.789543
- task 8 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/loop.test.mjs tests/govkit/complete-times.test.mjs tests/govkit/record.test.mjs` · exit 0 · 16.5 s
    # Subtest: shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
    ok 73 - shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
      ---
      duration_ms: 325.249528
      type: 'test'
      ...
    1..73
    # tests 73
    # suites 0
    # pass 73
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 16429.525552
- task 9 · `node --test tests/govkit/code-boundaries.test.mjs` · exit 0 · 0.2 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 3 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 28.482831
      type: 'test'
      ...
    1..3
    # tests 3
    # suites 0
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 128.932885

## Mechanical check
- Size: 43 files changed, +4185 -3538 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 5): - In `finding-core.mjs`, `findingsOf`, `roundsSince` and `unexplained` take `parseLedger` as an argument, and `finding.mjs` wraps them with `parseLedger` from `records.mjs`. Reason: `records.mjs` still imports `node:fs` until Task 2 extracts `records-core.mjs`, so `finding-core.mjs` cannot import it and still satisfy Task 1's transitive zero-I/O guard. The shell keeps every original signature; later cores can pass `parseLedger` from the future `records-core.mjs`. - `causeOf`, `groupRelated`, `unexplained`, `SETTLES` and `TOUCHES` were also moved to `finding-core.mjs` since they are pure and share the core's logic; `finding.mjs` re-exports them., task 2 (entry 6): - The cores take plain inputs where the old modules loaded kit files internally: `records-core.mjs` receives template text, record info, header keys and review questions from the `records.mjs` wrappers; `framework-core.mjs` has no kit-root file reads; `keepsSizeList` stays in `text-size.mjs` beside `measure` because it checks the filesystem. All existing module exports and call signatures remain unchanged., task 6 (entry 10): - `currentResult` in `deliver-core.mjs` takes its input-key and digest helpers as a parameter, and `deliver.mjs` wraps it with `inputKey`/`resultDigest` from `verification-run.mjs`; reason: the core must stay zero-I/O and its allowlist permits only `node:path`, while the existing signature and behaviour are unchanged. - Some additional pure helpers already present in `deliver.mjs` (snapshot predicates, list matching, text helpers) were moved alongside the named categories so the core owns all pure logic from the module., task 7 (entry 11): - The three packet builders (`researchPacket`, `tasksPacket`, `loopInputsOf`) and the retry/pinned checks need the caller's `sha1` digest or I/O-gathered facts. Following the `deliver-core.mjs` pattern, their pure decisions live in `hand-core.mjs`, while `hand.mjs` exposes thin wrappers with the original signatures; the other moved pure functions are directly re-exported.
- Open or note findings in the evidence: 5.1 [note] `finding-core.mjs` exposes `findingsOf`/`roundsSince`/`unexplained` parameterized on `parseLedger` because `records.mjs` remains I/O until Task 2; Task 2/later core tasks should pass the parser from `records-core.mjs`.
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 333.9 s
    Exit: 1
    Complete failure inventory (spec): 1 failing test
    - pure: readyItemChecks refuses a drafted item not submitted, an unknown item, a not-ready item and a stale item with its stage wording · tests/govkit/open.test.mjs:677
      AssertionError [ERR_ASSERTION]: The validation function is expected to return "true". Received false
      Caught error:
      ReferenceError: RECORDS_BRANCH is not defined
- Proof lines: task 1 a43707afd429; task 2 18b1d3897594; task 3 7d57a62b64aa; task 4 7b31e429b0b5; task 5 6a2a64c8b0fc; task 6 cf4b28564f45; task 7 6d382909edbe; task 8 c15c08b156f9; task 9 e50f1baaf898
- Inputs: version 1 · project 47f7ee20b728789c0ca1148c041e0ecedb3a8497506db634f5d2eea827c97524 · proof 1 3dee24d57b1d616faf7ddc42f257ba73a7bce3975cf3a981fd7b0d4182dad6d7 · proof 2 892154058ef279daaf11823d4e8addfb756751c0918eaf512f856ecc47733a30 · proof 3 dd68d3f4ff622eb3e46dd7f66d10ff61ae8038f161cd8609c12629701fce2645 · proof 4 35a1c2fa41cfe0d1733135fd1c25dc54c416e059d7e48fe9436c0faf3460b1cb · proof 5 c2b38d0d4e6477ffafe1c86dbe2d04c25478478d8a3f30260d4b4544e271d6c9 · proof 6 3c88660ffacd999bfebfb214401f4892aa9fb385819a3670d01c23dea0282c67 · proof 7 4202eaf3efb30c4470bcdbbc27f52facc30906c8e8c2c3cfa5f672ed8ee7f95e · proof 8 c0a6bd48cd22caf7eb6ff7d3f65c5de3ed94cf7a8db462985309c7757c6253c7 · proof 9 81a6ce5b63d8bec62ad27c4c4579c2ddde891d3b03a189e9b76668674e989c8e
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed
- Checked on: code 51e68ceb6a4823b7af409618f751eb0224f84801 · default branch 39cbb706631d61b250d72a5d9a98c663749f3fd9 · project check failed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 6; differs from the task, task 7; project check failed

## What was read and what the check flagged?
Read the mechanical check output, the plan (`govkit-pure-cores`), research report `#296`, evidence entries 5–13, the changed-files list and diff stat (`8e9c0872a..1457ac898`), `govkit/bin/lib/action-core.mjs` (imports and `readyItemChecks`), `tests/govkit/code-boundaries.test.mjs`, and `tests/govkit/code-limits.txt`.

The mechanical check flagged:
- `project check failed`: 1 failing test in `tests/govkit/open.test.mjs:677` (`ReferenceError: RECORDS_BRANCH is not defined` in `readyItemChecks`).
- `differs from the task` on tasks 1, 2, 6, and 7 (all four are sound dependency-injection adaptations that keep cores zero-I/O while preserving shell signatures).
- Evidence note `5.1` from Task 1 noting `finding-core.mjs` takes `parseLedger` as an argument.

## Is each task delivered as planned?
- Task 1 (shared pure-helper cores + zero-I/O and cross-test guards): delivered as planned; proof passed (27 tests, exit 0). Parameterizing `parseLedger` in `finding-core.mjs` while keeping `finding.mjs` signatures unchanged is sound.
- Task 2 (`framework-core.mjs`, `records-core.mjs`, `text-size-core.mjs`): delivered as planned; proof passed (46 tests, exit 0). Passing template/header inputs into `records-core.mjs` and keeping `keepsSizeList` in `text-size.mjs` preserves zero-I/O cores and shell signatures.
- Task 3 (`inputs-core.mjs`, `models-core.mjs`, `level-core.mjs`, `follow-up-core.mjs`): delivered as planned; proof passed (66 tests, exit 0).
- Task 4 (`install-core.mjs`, `verification-core.mjs`, `launch-core.mjs`): delivered as planned; proof passed (103 tests, exit 0).
- Task 5 (`action-core.mjs`): **failed project check**. Its task proof passed (106 tests, exit 0), but `govkit/bin/lib/action-core.mjs:403` (`readyItemChecks`) references `RECORDS_BRANCH` without importing it from `./paths.mjs` (line 3 imports other constants from `./paths.mjs` but omits `RECORDS_BRANCH`). This breaks `tests/govkit/open.test.mjs:677` with `ReferenceError: RECORDS_BRANCH is not defined`.
- Task 6 (`deliver-core.mjs`): delivered as planned; proof passed (57 tests, exit 0). Passing crypto helpers into `currentResult` keeps the core zero-I/O with unchanged shell signatures.
- Task 7 (`hand-core.mjs`): delivered as planned; proof passed (111 tests, exit 0). Passing `sha1`/I/O facts from `hand.mjs` wrappers keeps the core zero-I/O with unchanged shell signatures.
- Task 8 (`loop-core.mjs`, `complete-core.mjs`, `record-core.mjs`): delivered as planned; proof passed (73 tests, exit 0).
- Task 9 (`tests/govkit/code-limits.txt` and line-count ratchet in `tests/govkit/code-boundaries.test.mjs`): delivered as planned; proof passed (3 tests, exit 0).

## Did anything unplanned change?
No. All 43 changed code and test files are inside the plan's task write scopes (plus `plans/govkit-pure-cores/ledger.md` for recorded evidence), and every file named by a step was changed. Task 5 also exported `LINE` from `finding-core.mjs` and imported it in `finding.mjs` (both in Task 1's write scope) to fix a missing export from Task 1.

## Was every action taken covered by an approval?
none taken: compared evidence entries 5–13 ("Actions that needed a yes": `none` on all 9) against tasks 1–9 (`Actions: none`) and the plan's "Actions that need a yes" (`none`).

## Were the planned tests and documents made?
- Planned tests: all three planned structural-contract checks are implemented in `tests/govkit/code-boundaries.test.mjs` with the 68-file baseline in `tests/govkit/code-limits.txt`: (1) direct and transitive zero-I/O import closure for all `*-core.mjs` and the 10 allowlisted pure modules, (2) zero cross-test imports under `tests/`, and (3) per-file line-count ratchet plus 400-line default cap for new unlisted files and stale-entry detection. All three passed in 0.2 s.
- Planned documents: none planned (internal refactoring with unchanged behaviour).
- Standards check: `tests/govkit/code-boundaries.test.mjs` is a named, fast, in-process structural-contract check compliant with `testing.md` and `code-design.md` rule 5. All 20 extracted `*-core.mjs` modules are mechanically verified zero-I/O.

## Is each scenario shown by evidence?
not applicable: `govkit-pure-cores` changes no capability requirements and introduces no requirement scenarios; kit behaviour remains unchanged.

## What could be improved
- Consolidate the `DRAFT_FILE` regex (currently duplicated in `govkit/bin/lib/record-core.mjs` and `govkit/bin/lib/items.mjs`) so `record-core.mjs` is its single owner and `items.mjs` imports it (noted in Task 8 evidence).

## Findings
- [corrected] Project check fails in `tests/govkit/open.test.mjs:677` (`ReferenceError: RECORDS_BRANCH is not defined`) because `govkit/bin/lib/action-core.mjs:403` uses `RECORDS_BRANCH` in `readyItemChecks` without importing `RECORDS_BRANCH` from `./paths.mjs` on line 3 (Task 5) · evidence: mechanical check project-check failure inventory and `govkit/bin/lib/action-core.mjs:3,403` · touches: delivery · why: Repair in Task 5: import RECORDS_BRANCH from ./paths.mjs in govkit/bin/lib/action-core.mjs.

---

entry: 15
kind: evidence
record: plan-ledger
plan: govkit-pure-cores
action: execute
route: delivered
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: 52bf273ec
summary: Task 5's pure action-core extraction is present in the worktree; fixed the delivery finding by importing RECORDS_BRANCH from ./paths.mjs in action-core.mjs, and the Task 5 proof passes with 106 tests and 0 failures.
task: 5
outcome: done
worker: tasks-20261215013542 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action-core.mjs`: already holds the pure plan/route/next/gate/correction/unchanged/ratings/disposition/draft-hold decisions and text composition moved from `action.mjs`, with zero I/O imports. Added the missing `RECORDS_BRANCH` import from `./paths.mjs` used by `readyItemChecks` (line 403), repairing delivery review entry 14.
- `govkit/bin/lib/action.mjs`: already keeps `start`, `route`, `open`, `draftPlan`, `nameCommand`, `loopCommand`, workspace/continuation locks, git commits, and re-exports the moved pure functions from `./action-core.mjs`.
- No files were committed in the change worktree.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/check-route.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs`: 106 tests, 106 passed, 0 failed; passed.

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
kind: delivery-review
record: plan-ledger
plan: govkit-pure-cores
action: delivery-review
route: passed
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: none needed
base: f43dc8a2c
summary: Short re-check confirmed finding 14.1 (missing RECORDS_BRANCH import in action-core.mjs) is fixed; all 9 task proofs and the full 1146-test project check passed.
reviewer: same context · model unknown



## Proofs run
- task 1 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/research.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/usage.test.mjs` · exit 0 · 4.6 s
    # Subtest: usageLine: a model name with spaces, semicolons or other characters still parses back
    ok 27 - usageLine: a model name with spaces, semicolons or other characters still parses back
      ---
      duration_ms: 1.039525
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
    # duration_ms 4566.245713
- task 2 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` · exit 0 · 0.9 s
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 46 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.556803
      type: 'test'
      ...
    1..46
    # tests 46
    # suites 0
    # pass 46
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 807.396513
- task 3 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/inputs.test.mjs tests/govkit/models.test.mjs tests/govkit/hold.test.mjs tests/govkit/follow-up.test.mjs` · exit 0 · 28.6 s
    # Subtest: model change guidance identifies the Paseo agent and host fallback
    ok 66 - model change guidance identifies the Paseo agent and host fallback
      ---
      duration_ms: 58.02399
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
    # duration_ms 28522.016704
- task 4 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/install.test.mjs tests/govkit/launch.test.mjs tests/govkit/delivery-run.test.mjs` · exit 0 · 43.2 s
    # Subtest: waiting repeats bounded wait calls across the full budget and reports timeout only when it is spent
    ok 87 - waiting repeats bounded wait calls across the full budget and reports timeout only when it is spent
      ---
      duration_ms: 298.506955
      type: 'test'
      ...
    1..87
    # tests 103
    # suites 4
    # pass 103
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 43099.384307
- task 5 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/check-route.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs` · exit 0 · 57.1 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 106 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 30.107961
      type: 'test'
      ...
    1..106
    # tests 106
    # suites 0
    # pass 106
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 57079.025799
- task 6 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/delivery-gates.test.mjs tests/govkit/delivery-results.test.mjs` · exit 0 · 62.2 s
    # Subtest: timing: two distinct runs of the same slow check give one warning with both measurements
    ok 57 - timing: two distinct runs of the same slow check give one warning with both measurements
      ---
      duration_ms: 643.022558
      type: 'test'
      ...
    1..57
    # tests 57
    # suites 0
    # pass 57
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 62113.171347
- task 7 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-return.test.mjs` · exit 0 · 48.9 s
    # Subtest: pure timer math: wake-up times from times, legacy first plus ten-minute steps, first check sources, and timer names
    ok 111 - pure timer math: wake-up times from times, legacy first plus ten-minute steps, first check sources, and timer names
      ---
      duration_ms: 0.398322
      type: 'test'
      ...
    1..111
    # tests 111
    # suites 0
    # pass 111
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 48887.677335
- task 8 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/loop.test.mjs tests/govkit/complete-times.test.mjs tests/govkit/record.test.mjs` · exit 0 · 13.9 s
    # Subtest: shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
    ok 73 - shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
      ---
      duration_ms: 300.98333
      type: 'test'
      ...
    1..73
    # tests 73
    # suites 0
    # pass 73
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 13833.467579
- task 9 · `node --test tests/govkit/code-boundaries.test.mjs` · exit 0 · 0.2 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 3 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 28.528393
      type: 'test'
      ...
    1..3
    # tests 3
    # suites 0
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 129.635093

## Mechanical check
- Size: 43 files changed, +4185 -3538 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 5): - In `finding-core.mjs`, `findingsOf`, `roundsSince` and `unexplained` take `parseLedger` as an argument, and `finding.mjs` wraps them with `parseLedger` from `records.mjs`. Reason: `records.mjs` still imports `node:fs` until Task 2 extracts `records-core.mjs`, so `finding-core.mjs` cannot import it and still satisfy Task 1's transitive zero-I/O guard. The shell keeps every original signature; later cores can pass `parseLedger` from the future `records-core.mjs`. - `causeOf`, `groupRelated`, `unexplained`, `SETTLES` and `TOUCHES` were also moved to `finding-core.mjs` since they are pure and share the core's logic; `finding.mjs` re-exports them., task 2 (entry 6): - The cores take plain inputs where the old modules loaded kit files internally: `records-core.mjs` receives template text, record info, header keys and review questions from the `records.mjs` wrappers; `framework-core.mjs` has no kit-root file reads; `keepsSizeList` stays in `text-size.mjs` beside `measure` because it checks the filesystem. All existing module exports and call signatures remain unchanged., task 6 (entry 10): - `currentResult` in `deliver-core.mjs` takes its input-key and digest helpers as a parameter, and `deliver.mjs` wraps it with `inputKey`/`resultDigest` from `verification-run.mjs`; reason: the core must stay zero-I/O and its allowlist permits only `node:path`, while the existing signature and behaviour are unchanged. - Some additional pure helpers already present in `deliver.mjs` (snapshot predicates, list matching, text helpers) were moved alongside the named categories so the core owns all pure logic from the module., task 7 (entry 11): - The three packet builders (`researchPacket`, `tasksPacket`, `loopInputsOf`) and the retry/pinned checks need the caller's `sha1` digest or I/O-gathered facts. Following the `deliver-core.mjs` pattern, their pure decisions live in `hand-core.mjs`, while `hand.mjs` exposes thin wrappers with the original signatures; the other moved pure functions are directly re-exported.
- Open or note findings in the evidence: 5.1 [note] `finding-core.mjs` exposes `findingsOf`/`roundsSince`/`unexplained` parameterized on `parseLedger` because `records.mjs` remains I/O until Task 2; Task 2/later core tasks should pass the parser from `records-core.mjs`.
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 360.7 s (expected 360 s)
    Time: 360.7 s in the run, against 360 s at growing; 1146 tests
    Test files over 150 s: none
- Ran long: the project's check took 360.7 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 a43707afd429; task 2 18b1d3897594; task 3 7d57a62b64aa; task 4 7b31e429b0b5; task 5 6a2a64c8b0fc; task 6 cf4b28564f45; task 7 6d382909edbe; task 8 c15c08b156f9; task 9 e50f1baaf898
- Inputs: version 1 · project f2233ef585ff2420ac4f706ec5cfad579a804f98d7875db19db837565e95a6f5 · proof 1 bdcb6b1c92e4b7c963de1055a8182d14b2ce39ff02553712e6ac7b6e5b0c10a2 · proof 2 58ad8028cfbb75f3155ceea7f4c7836bb1c9b451229357e4041b43b311660f99 · proof 3 9cb188468dc50d14973d22436879168ddb6aeb55d5dee1d40b62a033d19e6e88 · proof 4 a265baf6bd6b9051dfac230792835322a0ef7ba077704b43858d6accd8ca7c0f · proof 5 137983fc3391a8b2e138ddfab8854b5de1ac5fd5d9bb7e799978de064329b643 · proof 6 6a5d9be95b17abc448243f9b30ed49dcba5669e8ca81d015f561188493cff85f · proof 7 f79543c5fa758a1fd93e3c899ebc335c12d8d8f6362e5ca2ed4079f07b0bcba3 · proof 8 2975c645dac9394ca127551ae63de72733e83dd0734945d7748c5b16a16b5e98 · proof 9 e3d35241e6e3d3e6785f5c31446e08776edffb1f4c9bfc656adaf5db553c8120
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed
- Checked on: code 5845bf70d5997e0ebdd83998bcdf4637948149e4 · default branch 39cbb706631d61b250d72a5d9a98c663749f3fd9 · project check passed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 6; differs from the task, task 7

## What was corrected
Added `RECORDS_BRANCH` to the `./paths.mjs` import on line 3 of `govkit/bin/lib/action-core.mjs` (+1 -1 since fresh review entry 14 at `1457ac898`), resolving delivery finding `14.1` (`ReferenceError: RECORDS_BRANCH is not defined` in `tests/govkit/open.test.mjs:677`).

## Checked against
Finding `14.1`, commit `f43dc8a2c`, Task 5 (`govkit/bin/lib/action-core.mjs`), and mechanical check `run 0002-c7eda695`: all 9 task proofs and the full 1146-test project check passed, zero files changed outside task write scopes, and zero regressions introduced.

## Findings
none

---

entry: 17
kind: completion
record: plan-ledger
plan: govkit-pure-cores
action: completion
route: accepted
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: Yes
base: d3fe4fbc2
summary: accepted: Extracts pure decision and text-composition logic out of 16 overgrown mixed modules plus 4 shared-helper modules (`research.mjs`, `finding.mjs`, `targ
outcome: accepted


## Scenarios
not applicable: `govkit-pure-cores` changes no capability requirements and has no requirement scenarios; accepted on the passing 1,146-test project check and structural-contract proofs.

## Waived
none

## Follow-ups raised
- `add-a-one-way-import-acyclicity-structur-20261215` (new capability, open)
- `reconcile-the-stale-60-s-180-s-limit-fig-20261215` (new capability, open)
- `consolidate-the-draft-file-regex-current-20261215` (new capability, open)
- `the-draft-file-filename-regex-is-defined-20261215` (new capability, open)
- `task-2-should-make-records-core-mjs-the-20261215` (new capability, open)
- `current-govkit-bin-lib-has-42-mjs-module-20261215` (new capability, open)

## Not accepted
none

## Integrated
- Merged: d3fe4fbc2 (change/govkit-pure-cores) into main
- Requirements: no change
- Items delivered: govkit-pure-cores
