# Plan ledger: fast-test-suite-under-2m

---

entry: 1
kind: plan-review
record: plan-ledger
plan: fast-test-suite-under-2m
action: plan-review
route: findings
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 903a4971b
summary: Four open findings: openness rated too low (low instead of middle), Parts affected/Task 5 mismatch on built.test.mjs and splitting complete-merge.test.mjs, multi-file long-job proofs in Tasks 2–5, and Task 6.2/Decisions requiring full-suite runs barred for workers.
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Read
Commit `903a4971b` and printed packet inputs: capability `review` purpose and requirements (R1–R11), item `fast-test-suite-under-2m`, Research `#298`, Plan `fast-test-suite-under-2m` (Meaning and Tasks), action card `worker`, rules (`findings`, `follow-ups`, `research`), and standards (`code-design`, `testing`, `test-operations`, `documentation`).

Repository files read beyond the printed inputs: `govkit/rules/ratings.md`, `govkit/cards/plan-review.md`, `govkit.yaml`, `tests/TESTING.md`, `.github/workflows/check.yml`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/built.test.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/action-shared.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/hand-core.mjs`. Nothing unapproved was read as approved.

## Do the tasks carry the whole meaning and nothing more?
Checked all six tasks, their `Write:`/`Read:` scopes, their `Proof:` lines, and `Parts affected` / `What changes where` / `Decisions`:

- `Parts affected` and `What changes where` omit `tests/govkit/built.test.mjs`, which Task 1 writes (`1.6`). Conversely, `Parts affected`, `What changes where`, `Decisions`, and `Risks and assumptions` include splitting `tests/govkit/complete-merge.test.mjs` if needed, but Task 5 `Write:` lists only `tests/govkit/complete-merge.test.mjs` (no `new:` split file) and Task 5.1 omits splitting. Raised as an open finding.
- Tasks 2, 3, 4, and 5 use multi-file mini-suites as their `Proof:` commands (3 files in Task 2, ~163 s current sum; 3 files in Task 3, ~136 s; 7 files in Task 4, ~230 s; 5 heaviest real-git files in Task 5, ~283 s). A multi-file long job is not one named test or short check. Raised as an open finding.
- `Decisions` ("three measured passes") and Task 6.2 ("lower `check.timeout` / `check.file_limit` only if supported by measurement; add `--test-concurrency=4` only if a single measured run is faster without contention") require running the full everyday suite (twice to compare concurrency 3 vs 4), which the `worker` card, `test-operations` standard, and `tests/TESTING.md` ("Once per change") forbid workers and planners from doing, and Task 6's `Proof:` (`code-boundaries.test.mjs`) neither runs nor checks those measurements. Raised as an open finding.
- All six tasks are `Where: a worker` (no `Where: here` edits).
- Note: Task 2.3 lists `commandsOf` under `deliver-core.mjs`, whereas `commandsOf` lives in `govkit/bin/lib/proof-results.mjs`.
- Note: Task 6.1 takes up follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`, which was not listed in the approved item's `Follow-ups taken up` (only `project-check-ran-493-9-s-against-the-36-20261214` was); surface this explicitly when asking the owner to approve the plan.

## Are the Tests and Documentation sections sound?
Checked `Tests` and `Documentation` against the `code-design`, `testing`, `test-operations`, and `documentation` standards and `tests/TESTING.md`:

- **Code design and test separation (R11):** Moving pure decision/formatting tests onto zero-I/O `*-core.mjs` modules and keeping real-git lifecycle tests on cached templates aligns with pure decisions / thin I/O shell and avoids mocking internal collaborators or adding production test hooks. `tests/govkit/code-boundaries.test.mjs` enforces the zero-I/O closure and no cross-test imports.
- **Testing standard (R10) and `tests/TESTING.md`:**
  - If `complete-merge.test.mjs` is split into a new test file expected to take over 20 s alone, `tests/TESTING.md` ("Cost review") requires naming it in `Tests` with its reason (covered by the `Parts affected` / Task 5 finding above).
  - Cleanup: `tests/govkit/built.test.mjs:69-80` already proves process-exit cleanup mechanically via a child process for both normal and failing exits. Task 1.6 should cover both per-case `inRepo` cleanup (including on failure) and process-exit cleanup of the cached pristine template repo (recorded as a note).
- **Documentation standard:** `Documentation` names the file (`tests/TESTING.md`), reader (`contributors and agents running or editing tests`), kind (`policy and context`), and point to make (reconciling stale `60 s / 180 s / 720 s` figures and stale `deliver.test.mjs` exception with `govkit.yaml`, and noting pristine `inRepo` template copying). Sound once Task 6.2's `govkit.yaml` measurement contradiction is settled.

## Are the stated risks true, and what was left out?
Tested each stated assumption and risk against the repository and Research `#298`:

- **Assumption 1 (`code-boundaries.test.mjs` and `code-limits.txt` pass):** True. Verified `tests/govkit/code-boundaries.test.mjs:84-107`: `code-limits.txt` only tracks `govkit/bin/**/*.mjs`, not `tests/govkit/`, and the no-cross-test-imports check holds when shared helpers stay in `fixtures.mjs` / `flow.mjs` / `*-shared.mjs`.
- **Assumption 2 (pristine one-commit `main` repo has no absolute paths inside `.git`):** True for plain `git init -q -b main`, local `user.name`/`user.email`, and one commit, while `built` continues to run `rewritePaths` for worktree/govkit states.
- **Risk 1 (pure-core conversion accidentally drops shell coverage):** True and mitigation is sensible, though Research `#298` (`Not checked`) did not inspect every subtest body, so workers will need to classify subtests case by case during execution.
- **Risk 2 (wall time lands between 60 s and 180 s rather than <60 s):** True and aligned with the item's "under 60 seconds if attainable (as fast as possible without losing coverage)".
- **Left out:**
  1. `.github/workflows/check.yml:28-30` reads `check.command` directly from `govkit.yaml` and runs it on `ubuntu-latest` with Node 20.11. Research `#298` (`Not checked`) did not test Node 20.11 CI or non-4-core runners, so adding `--test-concurrency=4` to `govkit.yaml` risks contention or unexpected behavior in CI (included in the Task 6.2 finding).
  2. Research `#298` covers every surface the Meaning touches except `tests/govkit/built.test.mjs` (added by Task 1.6, omitted from `Parts affected`).

## Can the tasks deliver the meaning and serve the purposes?
Once the findings above are settled, the core approach (pristine `inRepo` template caching, extended plain-data `built` builders, pure-core test conversions in the slowest mixed files, and `tests/TESTING.md` reconciliation) directly serves item `fast-test-suite-under-2m` and capability `review`'s purpose ("keeps the project check fast enough for rapid feedback and low verification cost as the kit grows") while keeping untouched `review` requirements (R1–R11) true. As written, however, the plan cannot be executed faithfully without violating worker/planner test-run rules (Task 6.2 / staged measurements), running multi-file long-job proofs (Tasks 2–5), or leaving `Parts affected` and Task 5 inconsistent.

## Is the plan's level right?
Rated by `govkit/rules/ratings.md`:

- **Risk — middle (agree):** Reverting the branch undoes all edits (low), and no other projects, live data, or published artifacts are affected (not high). However, rewriting test assertions from real-git to pure-core risks silently weakening shell-level checks if done carelessly, and work that could weaken a check or guard is at least `middle`.
- **Openness — middle (disagree with plan's `low`):** `govkit/rules/ratings.md` states: "Rate the problem as the owner brings it: low when it allows one obvious answer, middle when it allows a few, high when it allows many or the problem itself is still to be defined. Choosing an answer does not lower it." The owner's item ("Hyper-optimize the govkit test suite toward under one minute (60 s) if attainable, with zero behaviour or coverage loss") allows several distinct approaches (template caching alone, per-process vs. cross-process caching, pure-core conversions, splitting slow files, concurrency tuning, deeper fixture redesign), which the plan itself weighs in `Simpler alternatives considered` and `Decisions`. Rating openness `low` because Research `#298` settled the design violates the rule and skips the open-problem review steps (`challenge-research` and `challenge-alternatives`) required by `review` R2. Raised as an open finding touching `meaning`.
- **Reach — high (agree):** Touches `tests/govkit/fixtures.mjs` (used across `tests/govkit/`), four shared builder modules, 18+ test files, `govkit.yaml` (used by delivery checks and CI), and `tests/TESTING.md`.

## What could be improved
- In `tests/govkit/fixtures.mjs`, `built(repo, ...)` calls `pristine(repo)` (three `git` subprocesses: `for-each-ref`, `rev-list`, `status`) even on a fresh `inRepo` copy; recording the pristine template's initial fingerprint/token when `inRepo` creates a copy could eliminate those three `git` subprocesses per `built` call without weakening isolation (offer as a follow-up if profiling shows `pristine()` overhead remains material).

## Findings
- [corrected] Openness is rated `low` because Research `#298` settled the design, which violates `govkit/rules/ratings.md` ("Rate the problem as the owner brings it ... Choosing an answer does not lower it"); the item allows several distinct optimization approaches, so Openness must be at least `middle` (triggering open-problem review checks under `review` R2) · evidence: plan header `Openness: low`, `Simpler alternatives considered`, `Decisions`, and `govkit/rules/ratings.md:25-28` · touches: meaning · why: Restored Openness to middle via govkit level and updated plan header.
- [corrected] `Parts affected`, `What changes where`, and `Decisions` do not match the tasks: `tests/govkit/built.test.mjs` is written by Task 1.6 but omitted from `Parts affected`/`What changes where`, while splitting `tests/govkit/complete-merge.test.mjs` is included in `Parts affected`/`What changes where`/`Decisions`/`Risks and assumptions` but omitted from Task 5 `Write:`, Task 5.1, and `Tests` (where `tests/TESTING.md` Cost review requires naming any new >20 s test file) · evidence: plan `Parts affected`, `Decisions`, `Tests`, Task 1 `Write:`, Task 5 `Write:` and `5.1`, `tests/TESTING.md:76-77` · touches: meaning · why: Added tests/govkit/built.test.mjs to Parts affected and What changes where, and removed speculative complete-merge.test.mjs splitting from Meaning so Meaning and Tasks match.
- [corrected] Tasks 2, 3, 4, and 5 use multi-file mini-suites as their `Proof:` commands (3–7 slow test files per proof, currently 136–283 s file-time sums), violating the plan-review rule that each proof is one named test or short check rather than a suite or long job · evidence: plan Tasks 2–5 `Proof:` lines and Research `#298` per-file timing table · touches: tasks · why: Replaced multi-file mini-suites in Tasks 2-5 Proof lines with one short test file per task.
- [corrected] `Decisions` ("three measured passes") and Task 6.2 (measuring suite wall time and comparing `--test-concurrency=4` before editing `govkit.yaml`) require full-suite runs that workers and planners are barred from executing (`worker` card, `test-operations` standard, `tests/TESTING.md`), Task 6's proof does not verify those measurements, and hardcoding `--test-concurrency=4` in `govkit.yaml` also alters CI (`.github/workflows/check.yml:28-30`, Node 20.11, untested in Research `#298`) · evidence: plan `Decisions`, Task 6.2 and `Proof:`, `.github/workflows/check.yml:28-30`, `tests/TESTING.md:32-36` · touches: meaning · why: Removed intermediate full-suite measurement passes and govkit.yaml concurrency/budget edits from Decisions and Task 6; the single delivery project check measures the combined result and CI is untouched.
- [note] Follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215` is taken up in the plan and Task 6.1 but was not listed in item `fast-test-suite-under-2m`'s `Follow-ups taken up`; surface this added follow-up explicitly in the owner's plan-approval ask.
- [note] Task 1.6 should verify both per-case `inRepo` cleanup (including on failure) and process-exit cleanup of the cached pristine template repo using the child-process pattern in `tests/govkit/built.test.mjs:69-80` to satisfy the Testing standard's mechanical Cleanup rule.
- [note] Task 2.3 names `commandsOf` under `deliver-core.mjs`, whereas `commandsOf` is exported from `govkit/bin/lib/proof-results.mjs`; add `proof-results.mjs` to Task 2 `Read:` if converting `commandsOf` subtests.

---

entry: 2
kind: approval
record: plan-ledger
plan: fast-test-suite-under-2m
action: planning
route: plan written
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: Yes
base: e95234032
summary: Speed up the full `tests/govkit/*.test.mjs` project check from ~327–361 s wall time (962 s file-time sum across 1,146 tests) as close to or under 60 s as attain
approved: meaning
checked: 2026-12-15T02:08:18.519Z
recorded: 2026-12-15T02:09:57.633Z


## Approved
The Meaning part of plans/fast-test-suite-under-2m/plan.md as checked (fingerprint 3eac199b7bdf).
## Shown to the owner
### How it will be built

- Speed up the full `tests/govkit/*.test.mjs` project check from ~327–361 s wall time (962 s file-time sum across 1,146 tests) as close to or under 60 s as attainable without losing test coverage, process isolation, or real-git verification.
- Add a per-process pristine `main` template repository copy in `tests/govkit/fixtures.mjs` for `inRepo`, and extend `built` state caching to the remaining slow files that still rebuild workflow states from scratch per test.
- Convert pure-decision, formatting, and text-composition test cases in the slowest mixed test files (`delivery-gates`, `delivery-results`, `deliver`, `hand-packets`, `hand-return`, `hand-rereview`, `action-corrections`, `action-intent`, `open`, `follow-up`, `record`, `loop-hand`, `loop-cli`) to call the zero-I/O `govkit/bin/lib/*-core.mjs` and `proof-results.mjs` modules directly in memory, while keeping real-git route, worktree, merge, clone, and fake-service tests intact.
- Reconcile `tests/TESTING.md` with `govkit.yaml` (`file_limit: 150`, `timeout: 360`, default ceiling `1,440`, clear stale `deliver.test.mjs` exception) to close open follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`.
- Left out: changing `govkit.yaml` or CI concurrency settings, splitting `complete-merge.test.mjs` into a new file, single-process test isolation, hard-linked state copies, weakening real-git shell coverage, and hosted-project refactoring (`hosted-project-refactor-process`).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Shared fixtures | `tests/govkit/fixtures.mjs`, `tests/govkit/built.test.mjs` | Lazy per-process pristine `main` template repo copied by `inRepo` instead of `git init/config/add/commit` per call; isolation and cleanup tests in `built.test.mjs`. |
| Shared builders | `tests/govkit/flow.mjs`, `*-shared.mjs` | Plain-data `built` builders reused by slow files (`action-intent`, `hand-*`, `follow-up`, `record`, `complete-*`). |
| Mixed slow tests | 13 slow `tests/govkit/*.test.mjs` files | Pure-decision/formatting cases moved to direct `*-core.mjs` / `proof-results.mjs` calls; real-git shell cases kept on cached templates. |
| Real-git slow tests | `complete-merge`, `complete-clones-and-checks`, `delivery-run`, `hand-end`, `install` | Use cached templates (plus pure-decision moves in `complete-merge`) while keeping all real-git coverage. |
| Testing docs | `tests/TESTING.md` | Reconcile `tests/TESTING.md` with `govkit.yaml` (`reconcile-the-stale-60-s-180-s-limit-fig-20261215`) and document pristine `inRepo` template copying. |

### Simpler alternatives considered

- **Template caching alone (no pure-core conversions):** simpler, but Research `#298` estimates it only reaches ~200–250 s wall time because most runtime is spent running dozens of `git` subprocesses inside workflow routes for assertions that only test pure decision/formatting logic.
- **Single-process test isolation (`--test-isolation=none`) or hard-linked state copies:** faster startup/copying, but rejected because test files mutate `process.env`, module caches, and `built` exit hooks, and hard links break per-test filesystem isolation.

### Risks and assumptions

- Assumes: `tests/govkit/code-boundaries.test.mjs` and `tests/govkit/code-limits.txt` pass with all converted pure tests (checked: Research `#298` confirmed the 20 `*-core.mjs` modules and 10 allowlisted pure modules are already in place on `main` at `25d06ce74`).
- Assumes: copying a pristine one-commit `main` repo contains no absolute paths inside `.git` that need rewriting (checked: Research `#298` verified plain `git init/config/add/commit` has no absolute paths; `built` continues to run `rewritePaths` for worktree/govkit states).
- Risk: converting a test from real-git to pure-core accidentally drops coverage of a shell-level git or filesystem edge case → only convert assertions that test pure decision, parsing, or formatting logic; keep every test that exercises git refs, worktrees, merges, clones, or subprocesses on real-git fixtures.
- Risk: wall time after all safe optimizations may land between 60 s and 180 s rather than strictly under 60 s → the item explicitly targets "under 60 seconds if attainable (as fast as possible without losing coverage)", so we report the exact measured wall time at delivery and never weaken coverage to force <60 s.

### The ratings

- Risk: middle: Rewrites test files across tests/govkit/ and shared fixtures to use in-memory pure cores and cached template repos while preserving coverage and isolation.
- Openness: middle: The item allows several distinct optimization approaches (pure-core conversions, template caching, and fixture tuning); Research #298 settled our chosen design.
- Reach: high: Touches shared test fixtures (`tests/govkit/fixtures.mjs`, `flow.mjs`, `*-shared.mjs`), `tests/govkit/built.test.mjs`, 18 slow test files in `tests/govkit/`, and `tests/TESTING.md`.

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

entry: 3
kind: plan-review
record: plan-ledger
plan: fast-test-suite-under-2m
action: plan-review
route: passed
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 5a7475b31
summary: Re-review at challenge level after entry 1 findings and entry 2 approval: all four findings and three notes are resolved, Meaning and Tasks match 1-to-1, Research #298 supports the approach, no better unlisted alternative exists, and ratings (middle/middle/high) are sound; passed with one non-blocking note.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
Commit `5a7475b31` (diff `903a4971b..5a7475b31`), printed packet inputs (`packet.1.md`, `packet.2.md`, `packet.3.md`), plan `plans/fast-test-suite-under-2m/plan.md` at HEAD, entry 1 findings and entry 2 owner approval (`git show 5a7475b31d7c29daec3c8431e3b31120ed9dfe51:plans/fast-test-suite-under-2m/ledger.md`), item `fast-test-suite-under-2m` (`records:items/fast-test-suite-under-2m.md`), capability `review` purpose (`records:capabilities/review/purpose.md`) and requirements (`capabilities/review.md`, R1–R11), and Research `#298`.

Repository files read beyond the printed inputs: `govkit/rules/ratings.md`, `govkit/standards/testing.md`, `govkit/standards/test-operations.md`, `govkit/standards/code-design.md`, `govkit/standards/documentation.md`, `govkit.yaml`, `tests/TESTING.md`, `tests/govkit/fixtures.mjs`, `tests/govkit/built.test.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/complete-merge.test.mjs`, and `govkit/bin/lib/proof-results.mjs`. Nothing unapproved was read as approved.

## Do the tasks carry the whole meaning and nothing more?
Checked all four entry 1 findings, all three entry 1 notes, and every changed line in Meaning and Tasks:

- **Meaning-to-Tasks match (Finding 2 resolved):** `Parts affected` and `What changes where` now match Tasks 1–6 `Write:` 1-to-1 across all 25 files (`tests/govkit/built.test.mjs` added to `Reach`, `Parts affected`, and `What changes where`; speculative splitting of `complete-merge.test.mjs` removed from `Executive summary`, `Parts affected`, `What changes where`, `Decisions`, `Risks and assumptions`, and `Not included`; `govkit/bin/lib/complete-core.mjs` added to Task 5 `Read:`).
- **Task proofs (Finding 3 resolved):** Tasks 2–5 `Proof:` lines are now single named test files (`delivery-results.test.mjs`, `hand-rereview.test.mjs`, `record.test.mjs`, `install.test.mjs`) rather than multi-file mini-suites, and each claims only that its named file passes. Task 1 (`built.test.mjs`) and Task 6 (`code-boundaries.test.mjs`) are short single-file checks. All six tasks are `Where: a worker` (no `Where: here` edits).
- **No barred full-suite runs or CI edits (Finding 4 resolved):** `Decisions` ("Combined optimization measured once at delivery") and Task 6 no longer require intermediate full-suite runs or `govkit.yaml` / CI concurrency edits; the single delivery project check measures the combined result.
- **Entry 1 notes resolved:** Follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215` was explicitly surfaced in the Meaning approved by the owner in entry 2 (`5a7475b31`). Task 1.6 now specifies per-case `inRepo` isolation/cleanup (including on failure) and process-exit cleanup of the cached pristine template repo using the child-process pattern in `tests/govkit/built.test.mjs:69-80`. Task 2 `Read:` and Task 2.3 now include `govkit/bin/lib/proof-results.mjs` for `commandsOf`.

## Are the Tests and Documentation sections sound?
Checked the revised `Tests` and `Documentation` sections against the `code-design`, `testing`, `test-operations`, and `documentation` standards and `tests/TESTING.md`:

- **Tests:** Removing `complete-merge.test.mjs` splitting removes the >20 s new-file Cost review concern. Task 1.6 and `Tests` now explicitly cover mechanical cleanup verification (per-case cleanup including on failure, plus child-process exit cleanup of the cached pristine template repo), satisfying the Testing standard's Cleanup rule. Pure-core conversions (`*-core.mjs`, `proof-results.mjs`, `test-times.mjs`) and retained real-git lifecycle tests satisfy R10 and R11.
- **Documentation:** `Documentation` names the file (`tests/TESTING.md`), reader (`contributors and agents running or editing tests`), kind (`policy and context`), and point to make (reconciling stale `60 s / 180 s / 720 s` figures and stale `deliver.test.mjs` exception with `govkit.yaml`, and documenting pristine `inRepo` template copying). With `govkit.yaml` untouched, Task 6.1's figures (`file_limit: 150`, `timeout: 360`, default ceiling `1,440`) match `govkit.yaml` and `govkit/bin/lib/config.mjs`.

## Are the stated risks true, and what was left out?
Checked the revised `Risks and assumptions` against the repository and Research `#298`:

- Both assumptions (`code-boundaries.test.mjs` / `code-limits.txt` compatibility; no absolute paths inside a pristine one-commit `main` repo's `.git`) remain true.
- Both risks (accidentally dropping shell-level coverage during pure-core conversion; wall time landing between 60 s and 180 s rather than strictly under 60 s) remain true and aligned with the approved item and Meaning.
- Removing `--test-concurrency=4` from `govkit.yaml` eliminates the CI Node 20.11 / runner contention risk flagged in entry 1.
- `tests/govkit/built.test.mjs` is now covered in `Parts affected` and verified directly in the repository. No unexamined repository surface remains.

## Can the tasks deliver the meaning and serve the purposes?
Yes. With all four entry 1 findings resolved and the Meaning approved by the owner in entry 2, Tasks 1–6 deliver every part of the Meaning (pristine `inRepo` template caching with cleanup proofs, plain-data `built` builders, pure-core conversions across the 13 slowest mixed files, cached templates plus pure-decision moves across the 5 slowest real-git files, and `tests/TESTING.md` reconciliation), serve item `fast-test-suite-under-2m` and capability `review`'s purpose, and keep all untouched `review` requirements (R1–R11) true.

## Is the research enough to judge the approach?
Yes. Every decision and claim in the Meaning rests on Research `#298`: the full-suite baseline (`327.4 s` wall / `360.7 s` prior run, `962.0 s` file-time sum, `1,146` tests, ranked table showing 17 files cover 81.1%), the 20 zero-I/O `*-core.mjs` modules and 10 allowlisted pure modules on `main` at `25d06ce74`, micro-benchmarks of `inRepo` (`20.9 ms`) vs `fs.cpSync` (`1.4 ms`), exact `govkit.yaml` and `tests/TESTING.md` figures, and follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`. Research `#298` (`Not checked`) honestly notes it did not inspect every individual subtest body in the 13 mixed files, so exact final wall-time savings are estimates; this does not block choosing the approach because the item targets "under 60 seconds if attainable (as fast as possible without losing coverage)" and workers classify each subtest during execution without weakening shell coverage.

## Is there a better way the plan did not list?
Tested `Simpler alternatives considered` against `tests/govkit/fixtures.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/complete-merge.test.mjs`, and Research `#298`:

- **No better unlisted way exists within the project's safety and coverage constraints.** The two rejected alternatives (template caching alone, which reaches only ~200–250 s; single-process isolation or hard links, which break `process.env`/module-cache/filesystem isolation) and the deferred cross-process cache (5–15 s estimated saving for significant race/cleanup complexity) cover the realistic design space. Replacing real `git` calls with mocks would trade away real-git shell coverage, which the item and `testing` standard forbid.
- **What would make the approach fail to reach <60 s:** Because `complete-merge.test.mjs` (105.6 s) is not split into two files, total wall time is lower-bounded by `complete-merge.test.mjs`'s post-optimization runtime (as well as the slowest remaining real-git file). Reading `complete-merge.test.mjs:60-65` and `complete-shared.mjs:20-28` shows real headroom inside Task 1.3 and Task 5.1 (e.g., passing `{config}` to `reviewed()` instead of calling `commitOnMain()` before `reviewed()`, which currently defeats `pristine(repo)` and forces a fresh build, and caching a post-`readyCompletion` state). Even if `complete-merge.test.mjs` stays above 60 s, the approved Meaning explicitly accepts reporting the exact measured wall time without weakening coverage.

## Is the plan's level right?
Confirmed against `govkit/rules/ratings.md`:

- **Risk — middle (agree):** Fully reversible on the branch and affects no external projects or live data, but rewriting test assertions across 18 files risks weakening shell coverage if done carelessly (floor: at least `middle`).
- **Openness — middle (agree; Finding 1 resolved):** The owner's item allows several distinct optimization approaches (template caching, pure-core conversions, fixture tuning, file splitting, concurrency tuning); restoring `Openness: middle` properly triggers this challenge-level review under `review` R2.
- **Reach — high (agree):** Touches shared test fixtures (`tests/govkit/fixtures.mjs`, `flow.mjs`, `*-shared.mjs`), `tests/govkit/built.test.mjs`, 18 slow test files across `tests/govkit/`, and `tests/TESTING.md`.

## What could be improved
none

## Findings
- [note] Tasks 2–5 each verify one named short test file in their `Proof:` (leaving the other 2–6 edited files per task to be exercised by the single delivery project check); workers should still be careful with syntax and imports in the unrun files, and in Task 1.3 / Task 5.1 avoid mutating `repo` before `reviewed(repo)` (e.g., `tests/govkit/complete-merge.test.mjs:60-65`) and consider caching a post-`readyCompletion` state in `tests/govkit/complete-shared.mjs` to maximize `built` cache hits.

---

entry: 4
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: c3275f768
summary: Cached one pristine one-commit `main` template repo per test process for `inRepo` copies with isolation and cleanup proofs, and extended plain-data `built` builders across the shared test helpers.
task: 1
outcome: done
worker: tasks-20261215021253 · deepseek/deepseek-flash

## Done
- `tests/govkit/fixtures.mjs`: `inRepo` now lazily builds one pristine one-commit `main` template repository per test process, copies it into each case with `cpSync(..., {recursive: true})`, removes each case with `rmSync` even on failure, removes the template on process exit (and SIGINT/SIGTERM), and exports `templateFolders` for the helper test.
- `tests/govkit/flow.mjs`: wrapped the shared `planSimple` workflow builder in plain-data `built` caching (`buildPlanSimple`), alongside the existing plain-data `seededIntent`, `openAndPlan` and `toCompletion` builders.
- `tests/govkit/complete-shared.mjs`: added `readyReviewed`, a plain-data `built` state through `readyCompletion` on top of `reviewed`.
- `tests/govkit/hand-shared.mjs`: added plain-data `built` builders `reviewed` (planned and plan-reviewed) and `deliveredAt` (planned, reviewed and delivered).
- `tests/govkit/action-shared.mjs`: added the plain-data `built` `started` builder (seeded project with planning started and first look recorded); left interleaved draft/route commands unwrapped because `built` tokens ignore untracked `.govkit` edits.
- `tests/govkit/built.test.mjs`: added tests for per-case `inRepo` isolation and cleanup after success and failure, and child-process process-exit cleanup of the cached template.

## Proof observed
`node --test tests/govkit/built.test.mjs`: 6 tests, 6 passed, 0 failed (`passed`).

## Differs from the task
- Task 1.2–1.5 share one limitation: existing `built` detects changes only through git refs/status, so wrapping commands tests interleave with direct `.govkit` draft/session edits could copy a stale state. Added only self-contained plain-data builders (`planSimple`, `readyReviewed`, hand `reviewed`/`deliveredAt`, action `started`) and left mutating action commands (`plan`, `take`, `draftItem`) unwrapped.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] Task 1.5's action-shared caching covers the self-contained `started` builder; a later task adopting it should use it on fresh repositories and keep direct draft edits after the copy. · evidence: `tests/govkit/action-shared.mjs` · touches: delivery

---

entry: 5
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: c3275f768
summary: Converted delivery test pure decisions to direct core-module in-memory calls and cached repeated real-git gate states.
task: 2
outcome: done
worker: tasks-20261215021531 · deepseek/deepseek-flash

## Done
- `tests/govkit/delivery-gates.test.mjs`: pure correction, verdict and result tests now import `deliver-core.mjs` directly (`parseDeclaration`, `dispositionLine`, `deliveryCorrections`, `stateOfVerdicts`, `currentResult`) and pass the pure input-key/digest helpers; added direct in-memory `complete-core.mjs` `preflightBlockers` and `deliver-core.mjs` disposition helper tests; cached the repeated `withResearch` and `repairing` real-git states through `built` (and reused the cached repairing state for `approvedRepair`); real preflight/verdict/packet/disposition route tests remain on real-git fixtures.
- `tests/govkit/delivery-results.test.mjs`: reporter sample tests now call `proof-results.mjs` (`inventoryFailures`, `formatFailureInventory`) directly without the old-kit dynamic fallback; the worker-prose/printed-zero observation test now calls `commandsFor` and `chooseProof` in memory; timing decision tests already used `test-times.mjs` directly.
- `tests/govkit/deliver.test.mjs`: pure `whoReviews`, `reuseSentence`, `mechanicalCheck`, `mechanicalCheckDocument`, `verdictFlag`, `freshDecision` and `chooseProof` calls import `deliver-core.mjs` directly; `commandsOf` imports `proof-results.mjs`; added direct pure `chooseProof` test; retained the structured observation result assertion in the existing deliver-check observation test.
- No files outside the three task files were edited.

## Proof observed
`node --test tests/govkit/delivery-results.test.mjs` passed: 34 tests, 34 pass, 0 fail (21.7 s).

## Differs from the task
Most pure-decision subtests already existed in-memory from earlier work; the work converted their imports and dropped I/O-module transit, added the missing direct `complete-core.mjs` preflight and `deliver-core.mjs` disposition/chooseProof pure checks, and converted the observation result classification subtest to `proof-results.mjs`/`deliver-core.mjs`. Real-git preflight tests that assert no writes and merge-preview conflicts were kept on cached templates.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: c3275f768
summary: Converted hand-over test pure packet/result/close decisions to direct hand-core calls and cached remaining real-git hand states with built templates.
task: 3
outcome: done
worker: tasks-20261215021813 · deepseek/deepseek-flash

## Done
- `tests/govkit/hand-packets.test.mjs`: pure research/tasks/loop packet tests now import `researchPacket`, `tasksPacket`, `loopPacket`, `loopInputsOf`, `splitPacket` and `sizeOf` directly from `govkit/bin/lib/hand-core.mjs` (supplying `{sha1}` to the packet builders), with a new in-memory packet-format helper test for `fence`, `normalResult` and `numbersOf`; repeated reviewed/started, planner-prep and atomic-task-ready real-git states now use cached `built` templates (`reviewed`, local `buildIntentApproved`, local `buildAtomicAtWork`).
- `tests/govkit/hand-return.test.mjs`: pure `closeDecision`, `expectedFrom`, `expectedWords` and `STARTING_MINUTES` calls now import `hand-core.mjs` directly; added in-memory subtests for `normalResult`/`resultProblem` result parsing and `pinnedProblemOf` absent/malformed baseline, matching-return and outside-edit decisions; fake-`paseo` hand-flow tests remain on real-git fixtures.
- `tests/govkit/hand-rereview.test.mjs`: pure `packetDiffSection`, `settledFindings`, `meaningReReview`, `costLine` and `sizeOf` calls now import `hand-core.mjs` directly; repeated real-git lifecycle states use cached `built` templates (`reviewed`, `deliveredAt`, local `buildReadyToWrite` and `buildDeliverable`).

## Proof observed
`node --test tests/govkit/hand-rereview.test.mjs` passed: 19 tests, 19 pass, 0 fail (26.3 s).

## Differs from the task
no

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
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: c3275f768
summary: Converted pure-decision subtests in the action, open, follow-up, record and loop suites to the zero-I/O core modules, and moved manual action-intent chains onto cached built templates.
task: 4
outcome: done
worker: tasks-20261215022132 · deepseek/deepseek-flash

## Done
- `tests/govkit/action-corrections.test.mjs`: pure `nextDecision`, `reviewedPlanRefusal`, route and disposition decisions now import from `action-core.mjs`; real-git route, commit and worktree tests stay on fixtures.
- `tests/govkit/action-intent.test.mjs`: pure `startAdmission`, `nextDecision`, `itemsOf`, `draftPlanRefusal` and `freshPlanDecision` tests import from `action-core.mjs`; repeated seed/plan/first-look chains use the cached `started` template, and `markedForAsk` is cached with `built`.
- `tests/govkit/open.test.mjs`: pure `readyItemChecks`, `openPlanDraft` and `openCheckGate` tests import from `action-core.mjs`; open and worktree tests remain on the cached `begin`/`planned` templates.
- `tests/govkit/follow-up.test.mjs`: listing, similarity, format and count subtests now call `follow-up-core.mjs` directly (`similarOf`, `similarWarning`, `listedFollowUps`, `followUpListLine`, `sortFollowUps`, `countsLine`, `followUpIdsOf`, `targetOf`, `movesText`); records-branch add/set/merge/show tests remain on real git.
- `tests/govkit/record.test.mjs`: validation, row formatting, recheck formatting, ledger parsing/validation and receipt gate subtests call `record-core.mjs` and `records-core.mjs` directly; git-backed record tests stay on cached `inRepo` templates.
- `tests/govkit/loop-hand.test.mjs`: packet and identity tests use `hand-core.mjs`; added pure queue, policy, attempt, boundary, validation and notify tests against `loop-core.mjs`.
- `tests/govkit/loop-cli.test.mjs`: added pure CLI formatting and policy tests against `loop-core.mjs` (file names, limits, states, notify text, queue, seeded paths and read-only policy); pure helpers import from core modules.

## Proof observed
`node --test tests/govkit/record.test.mjs` passed: 33 tests, 33 pass, 0 fail (14.2 s file duration), ending in `pass 33`, `fail 0`.

## Differs from the task
No.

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
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: c3275f768
summary: Adopted cached built templates across the remaining real-git suites, moved pure decision tests to core modules, and converted single-repo install tests to cached inRepo copies.
task: 5
outcome: done
worker: tasks-20261215022630 · deepseek/deepseek-flash

## Done
- `tests/govkit/complete-merge.test.mjs`: switched repeated reviewed/ready states to cached `readyReviewed` (including the check.none case via cached `config` so the repo is not mutated before `reviewed`), cached `simpleToCompletion` and `inPlaceYes` builders with `built`, layered simple-work setup on cached `seededIntent`, and imported the pure `simpleReport` and `preflightBlockers` tests directly from `complete-core.mjs`.
- `tests/govkit/complete-clones-and-checks.test.mjs`: switched plain-data reviewed/ready cases to cached `readyReviewed`, used cached `seededIntent` before `toCompletion`, and imported the pure `fillDelivery`, `projectCoverage`, `passOfEntries` and `completionEntry` tests directly from `deliver-core.mjs` and `complete-core.mjs`; clone, origin and check tests keep their real git coverage.
- `tests/govkit/delivery-run.test.mjs`: moved the pure `passOfEntries` test import to `deliver-core.mjs`; the delivered and awaiting-delivered states already used `built` caching per distinct plain-data proof.
- `tests/govkit/hand-end.test.mjs`: added a cached `opened` builder for the repeated begin/openChange worktree state, and used cached `seededIntent` before `toCompletion` in acceptance and completed-session-intake cases; all real hand-end, worktree, withdrawal and intake flows remain.
- `tests/govkit/install.test.mjs`: converted single-repository project tests and independent scenarios to cached `inRepo` copies via an `initProject` helper, while keeping real install/update/version, git worktree and publication coverage; the multi-repository push matrix and nested project build keep their own scratch repositories.
- No files outside the task's Write list were edited.

## Proof observed
`node --test tests/govkit/install.test.mjs` — 20 tests passed, 0 failed (`duration_ms 29361.432993`) · passed

## Differs from the task
No. The other four edited test files were not run as test files per the worker proof rule; their syntax was checked with `node --check` and they are left to the delivery project check.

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
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: c3275f768
summary: Reconciled tests/TESTING.md limits with govkit.yaml, marked the 2026-12-06 level rationale historical, removed the stale deliver.test.mjs exception, and documented pristine inRepo template copying.
task: 6
outcome: done
worker: tasks-20261215022630 · deepseek/deepseek-flash

## Done
- `tests/TESTING.md`: updated the limits to `file_limit: 150` s, `timeout: 360` s and a 1,440 s hang ceiling; marked the 2026-12-06 growing rationale with its 230 s / 300 s measurement as historical, not current limits; removed the stale `deliver.test.mjs` 60.8 s exception from the Limits list; added the pristine per-process `inRepo` template copy lifecycle under Growing, resolving follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`. Reader: contributors and agents running or editing tests; policy/context documentation.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs` — 3 tests passed, 0 failed (`duration_ms 131.677403`) · passed

## Differs from the task
No.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: delivery-review
record: plan-ledger
plan: fast-test-suite-under-2m
action: delivery-review
route: findings
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 20cac8eb3
summary: Delivery review failed: all 6 task proofs passed, but the project check failed with 6 test failures across Tasks 2, 4 and 5 (delivery-gates, follow-up, and hand-end).
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/built.test.mjs` · exit 0 · 2.7 s
    # Subtest: a process that uses the helper leaves no cached original behind, when it ends or when it fails
    ok 6 - a process that uses the helper leaves no cached original behind, when it ends or when it fails
      ---
      duration_ms: 417.86915
      type: 'test'
      ...
    1..6
    # tests 6
    # suites 0
    # pass 6
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2616.351936
- task 2 · `node --test tests/govkit/delivery-results.test.mjs` · exit 0 · 21.8 s
    # Subtest: timing: two distinct runs of the same slow check give one warning with both measurements
    ok 34 - timing: two distinct runs of the same slow check give one warning with both measurements
      ---
      duration_ms: 534.170701
      type: 'test'
      ...
    1..34
    # tests 34
    # suites 0
    # pass 34
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 21708.353819
- task 3 · `node --test tests/govkit/hand-rereview.test.mjs` · exit 0 · 26.2 s
    # Subtest: pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
    ok 19 - pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
      ---
      duration_ms: 0.668004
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
    # duration_ms 26129.683043
- task 4 · `node --test tests/govkit/record.test.mjs` · exit 0 · 13 s
    # Subtest: pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty
    ok 33 - pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty
      ---
      duration_ms: 0.832285
      type: 'test'
      ...
    1..33
    # tests 33
    # suites 0
    # pass 33
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 12915.341771
- task 5 · `node --test tests/govkit/install.test.mjs` · exit 0 · 29.5 s
        1..4
    ok 4 - the visible notice, the commit hooks line and the check notice
      ---
      duration_ms: 6706.775204
      type: 'suite'
      ...
    1..4
    # tests 20
    # suites 4
    # pass 20
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 29441.972055
- task 6 · `node --test tests/govkit/code-boundaries.test.mjs` · exit 0 · 0.2 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 3 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 28.242243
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
    # duration_ms 130.208312

## Mechanical check
- Size: 25 files changed, +773 -336 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 4): - Task 1.2–1.5 share one limitation: existing `built` detects changes only through git refs/status, so wrapping commands tests interleave with direct `.govkit` draft/session edits could copy a stale state. Added only self-contained plain-data builders (`planSimple`, `readyReviewed`, hand `reviewed`/`deliveredAt`, action `started`) and left mutating action commands (`plan`, `take`, `draftItem`) unwrapped., task 2 (entry 5): Most pure-decision subtests already existed in-memory from earlier work; the work converted their imports and dropped I/O-module transit, added the missing direct `complete-core.mjs` preflight and `deliver-core.mjs` disposition/chooseProof pure checks, and converted the observation result classification subtest to `proof-results.mjs`/`deliver-core.mjs`. Real-git preflight tests that assert no writes and merge-preview conflicts were kept on cached templates., task 5 (entry 8): No. The other four edited test files were not run as test files per the worker proof rule; their syntax was checked with `node --check` and they are left to the delivery project check.
- Open or note findings in the evidence: 4.1 [note] Task 1.5's action-shared caching covers the self-contained `started` builder; a later task adopting it should use it on fresh repositories and keep direct draft edits after the copy. · evidence: `tests/govkit/action-shared.mjs` · touches: delivery
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 333.6 s
    Exit: 1
    Complete failure inventory (spec): 6 failing tests
    - pure: disposition helpers decide named repairs and pending tasks from plain entries · tests/govkit/delivery-gates.test.mjs:396
      TypeError: Cannot read properties of undefined (reading 'values')
      at repairTasksFromPlan (file:///tmp/govkit-snapshot-QJfqwG/govkit/bin/lib/deliver-core.mjs:168:40)
      at TestContext.<anonymous> (file:///tmp/govkit-snapshot-QJfqwG/tests/govkit/delivery-gates.test.mjs:398:20)
    - pure: countsLine, listedFollowUps, followUpListLine and sortFollowUps format, filter and order follow-ups · tests/govkit/follow-up.test.mjs:317
      AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
      + actual - expected
      [
    - end: an acceptance closes the workers and removes the wake-ups before the worktree goes · tests/govkit/hand-end.test.mjs:108
      Error: Command failed: git -C  for-each-ref --format=%(refname)
      fatal: cannot change to 'undefined': No such file or directory
      at genericNodeError (node:internal/errors:983:15)
    - end: an acceptance leaves every workspace on the change's folder, closes no planner, renames the calling session done · <change>, and explains how to take another request · tests/govkit/hand-end.test.mjs:124
      Error: Command failed: git -C  for-each-ref --format=%(refname)
      fatal: cannot change to 'undefined': No such file or directory
      at genericNodeError (node:internal/errors:983:15)
    - end: an acceptance from a main session that is not the change's planner leaves its name alone · tests/govkit/hand-end.test.mjs:145
      Error: Command failed: git -C  for-each-ref --format=%(refname)
      fatal: cannot change to 'undefined': No such file or directory
      at genericNodeError (node:internal/errors:983:15)
    - completed session intake: accept, research in the primary checkout and hand off to one fresh planner · tests/govkit/hand-end.test.mjs:262
      Error: Command failed: git -C  for-each-ref --format=%(refname)
      fatal: cannot change to 'undefined': No such file or directory
      at genericNodeError (node:internal/errors:983:15)
- Proof lines: task 1 e9ffd5f66986; task 2 ea9c923b89d7; task 3 ac21e42518ed; task 4 4bd0bc4dd21f; task 5 9be42a6aeda3; task 6 e50f1baaf898
- Inputs: version 1 · project 19e8a4a019bb71c8f7d3f7903c916037684931e756d4747e27ef66b00b314776 · proof 1 96bd6dadfdd748d29d16b5a04e41e253d74cc5d931615a2a274c2d570b9b3bfe · proof 2 0b4612dbeb25b41220d5eda7bb3adf6be0b62807d3ed5f54e7e09ba386824127 · proof 3 d53d7572c9e3fadb4c257d29b371ea95d14d8f509ffea2b68b8f8afd31e6ef1a · proof 4 a930e213743c847e00841786e2f404397ff20edc6751e1eadb53078dcdb0921c · proof 5 0e0b2bd5bad044a3932fa99493309c15a95ee53ddf7ec3e41ad9ab4406336b4d · proof 6 eadb670af807dae8c9b88802508cf0aa1defdeddd88a866500776d5676601567
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed
- Checked on: code 24bec506486a92ea17ba79b3c0471142826d2e85 · default branch 25d06ce74257e961316eefafa72218f543d1d238 · project check failed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 5; project check failed

## What was read and what the check flagged?
Read the mechanical check, the item, the `review` capability requirements, Research #298, the plan, evidence entries 4–9, the changed-file list, and git diffs across `c3275f768..20cac8eb3` (including `tests/govkit/fixtures.mjs`, `tests/govkit/built.test.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/action-shared.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/hand-end.test.mjs`, and `tests/TESTING.md`). The mechanical check flagged: `differs from the task, task 1`; `differs from the task, task 2`; `differs from the task, task 5`; and `project check failed` (exit 1, 333.6 s, 6 failing tests).

## Is each task delivered as planned?
- **Task 1 (cached pristine `inRepo` template and shared `built` builders):** Delivered as planned. `tests/govkit/fixtures.mjs` caches one pristine one-commit `main` template per process, copies it with `cpSync`, cleans up each case in `finally`, and removes the template on exit/SIGINT/SIGTERM. Shared plain-data builders were added in `flow.mjs`, `complete-shared.mjs`, `hand-shared.mjs`, and `action-shared.mjs` (leaving mutating interleaved commands unwrapped as noted in entry 4, which is sound). Proof `node --test tests/govkit/built.test.mjs` passed (6/6, 2.7 s).
- **Task 2 (delivery suites pure-core conversion):** Proof `node --test tests/govkit/delivery-results.test.mjs` passed (34/34, 21.8 s), and the pure-core import conversions and `built` caching are in place. However, the new pure test added in `tests/govkit/delivery-gates.test.mjs:396` (`pure: disposition helpers decide named repairs and pending tasks from plain entries`) failed in the project check with `TypeError: Cannot read properties of undefined (reading 'values')` at `deliver-core.mjs:168` (called from `delivery-gates.test.mjs:398`). Finding raised.
- **Task 3 (hand-over suites pure-core conversion and `built` templates):** Delivered as planned. Proof `node --test tests/govkit/hand-rereview.test.mjs` passed (19/19, 26.2 s), and none of the Task 3 files failed in the project check.
- **Task 4 (action, open, follow-up, record, and loop suites):** Proof `node --test tests/govkit/record.test.mjs` passed (33/33, 13 s). However, the new pure test added in `tests/govkit/follow-up.test.mjs:317` (`pure: countsLine, listedFollowUps, followUpListLine and sortFollowUps format, filter and order follow-ups`) failed in the project check with `AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal`. Finding raised.
- **Task 5 (complete-merge and remaining slow real-git suites):** Proof `node --test tests/govkit/install.test.mjs` passed (20/20, 29.5 s). However, 4 tests in `tests/govkit/hand-end.test.mjs` (lines 108, 124, 145, 262) failed in the project check with `git -C undefined for-each-ref` because the edit changed `seed(repo); approveIntent(repo); const wt = toCompletion(repo)` to `const wt = toCompletion(seededIntent(repo))`, and `seededIntent(repo)` returns `undefined` rather than `repo`. Finding raised.
- **Task 6 (`tests/TESTING.md` reconciliation):** Delivered as planned. `tests/TESTING.md` updates limits to match `govkit.yaml` (`file_limit: 150`, `timeout: 360`, hang ceiling `1,440`), marks the 2026-12-06 rationale historical, removes the stale `deliver.test.mjs` 60.8 s exception, and documents pristine `inRepo` template copying. Proof `node --test tests/govkit/code-boundaries.test.mjs` passed (3/3, 0.2 s).

## Did anything unplanned change?
No. All 25 changed files (plus the plan ledger) are within the tasks' `Write:` scopes; `Changed outside all task write scopes: none` and `Named by a step, and not changed: none`.

## Was every action taken covered by an approval?
None taken. Compared the plan's "Actions that need a yes" (`none`), all six tasks' `Actions:` lines (`none`), and all six evidence entries' "Actions that needed a yes" (`none`).

## Were the planned tests and documents made?
- **Tests:** The planned `inRepo` isolation/cleanup tests in `tests/govkit/built.test.mjs` were written and passed. Pure-core decision tests and cached template usages were added across the planned suites, and `code-boundaries.test.mjs` passed (confirming zero-I/O pure-core boundaries and ratcheted limits). However, 6 tests across `delivery-gates.test.mjs`, `follow-up.test.mjs`, and `hand-end.test.mjs` failed in the project check and must be fixed before the delivery can pass.
- **Documentation:** `tests/TESTING.md` makes its planned point to contributors and agents and is true of `govkit.yaml` and `tests/govkit/fixtures.mjs`.

## Is each scenario shown by evidence?
not applicable: `fast-test-suite-under-2m` changes no requirements or scenarios (tests are restructured for speed while kit behaviour stays identical).

## What could be improved
none

## Findings
- [corrected] Project check failed in Task 2 (`tests/govkit/delivery-gates.test.mjs:396`, `pure: disposition helpers decide named repairs and pending tasks from plain entries`): `repairTasksFromPlan(pinned, TWO_PLAN)` threw `TypeError: Cannot read properties of undefined (reading 'values')` at `deliver-core.mjs:168`. · evidence: mechanical check project check failure inventory (`tests/govkit/delivery-gates.test.mjs:396-398`) · touches: delivery · why: Re-run Task 2 to fix repairTasksFromPlan call in tests/govkit/delivery-gates.test.mjs:396.
- [corrected] Project check failed in Task 4 (`tests/govkit/follow-up.test.mjs:317`, `pure: countsLine, listedFollowUps, followUpListLine and sortFollowUps format, filter and order follow-ups`): `AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal` in the new pure test assertions. · evidence: mechanical check project check failure inventory (`tests/govkit/follow-up.test.mjs:317-338`) · touches: delivery · why: Re-run Task 4 to fix pure assertion in tests/govkit/follow-up.test.mjs:317.
- [corrected] Project check failed in Task 5 (`tests/govkit/hand-end.test.mjs` lines 108, 124, 145, 262): 4 tests failed with `git -C undefined for-each-ref` because `toCompletion(seededIntent(repo))` passes `seededIntent(repo)`'s `undefined` return value instead of calling `seededIntent(repo); toCompletion(repo)`. · evidence: mechanical check project check failure inventory and diff of `tests/govkit/hand-end.test.mjs` · touches: delivery · why: Re-run Task 5 to fix seededIntent(repo); toCompletion(repo) in tests/govkit/hand-end.test.mjs.

---

entry: 11
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: findings
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: aedcd0b3b
summary: Fixed the delivery-review failure in delivery-gates.test.mjs and re-ran the delivery-results proof.
task: 2
outcome: done
worker: tasks-20261215025737 · deepseek/deepseek-flash


## Done
Fixed tests/govkit/delivery-gates.test.mjs:397 to pass `{map: new Map(...)}` to `repairTasksFromPlan`, matching the pinned-disposition shape from `pinnedDisposition`.

## Proof observed
`node --test tests/govkit/delivery-results.test.mjs` passed: 34 tests, 0 failures, exit 0.

## Differs from the task
No planned scope change. The delivery-review finding in delivery-gates.test.mjs was corrected; that file is edited by this task but is not its named Proof.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] First pass only reduced full project check wall time to 333.6 s (vs 360.7 s baseline) because pure-core tests were added alongside slow real-git tests instead of replacing them and heavy stage setup remains uncached; owner approved revising the plan for a targeted second pass (replacing redundant real-git decision tests and adding stage-snapshot caching + skipping redundant pristine() git calls). · evidence: delivery check run 0002-7a9ff276 (333.6 s) and owner yes · touches: meaning · why: Updated Executive summary and added Tasks 7-10 for the targeted second pass (replacing redundant real-git decision tests, skipping redundant pristine() git calls, and caching stage snapshots).

---

entry: 12
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: findings
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: aedcd0b3b
summary: Fixed the pure follow-up filter assertions and re-ran the record proof.
task: 4
outcome: done
worker: tasks-20261215025737 · deepseek/deepseek-flash


## Done
Fixed tests/govkit/follow-up.test.mjs:328-329 so the pure `listedFollowUps` assertions expect merged follow-ups to stay hidden unless `status: 'merged'` is asked for (`['keep']` for `for: 'notes'`, `['open-one']` for `plan: 'p1'`).

## Proof observed
`node --test tests/govkit/record.test.mjs` passed: 33 tests, 0 failures, exit 0.

## Differs from the task
No planned scope change. The delivery-review finding in follow-up.test.mjs was corrected; that file is edited by this task but is not its named Proof.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] First pass only reduced full project check wall time to 333.6 s (vs 360.7 s baseline) because pure-core tests were added alongside slow real-git tests instead of replacing them and heavy stage setup remains uncached; owner approved revising the plan for a targeted second pass (replacing redundant real-git decision tests and adding stage-snapshot caching + skipping redundant pristine() git calls). · evidence: delivery check run 0002-7a9ff276 (333.6 s) and owner yes · touches: meaning · why: Duplicate of 11.1; settled by Tasks 7-10.

---

entry: 13
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: findings
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: aedcd0b3b
summary: Fixed seededIntent calling in hand-end.test.mjs and re-ran the install proof.
task: 5
outcome: done
worker: tasks-20261215025737 · deepseek/deepseek-flash


## Done
Fixed tests/govkit/hand-end.test.mjs lines 110, 126, 147 and 263 to call `seededIntent(repo)` as a statement and then `toCompletion(repo)`, instead of passing `seededIntent(repo)`'s undefined return value.

## Proof observed
`node --test tests/govkit/install.test.mjs` passed: 20 tests, 0 failures, exit 0.

## Differs from the task
No planned scope change. The delivery-review finding in hand-end.test.mjs was corrected; that file is edited by this task but is not its named Proof.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] First pass only reduced full project check wall time to 333.6 s (vs 360.7 s baseline) because pure-core tests were added alongside slow real-git tests instead of replacing them and heavy stage setup remains uncached; owner approved revising the plan for a targeted second pass (replacing redundant real-git decision tests and adding stage-snapshot caching + skipping redundant pristine() git calls). · evidence: delivery check run 0002-7a9ff276 (333.6 s) and owner yes · touches: meaning · why: Duplicate of 11.1; settled by Tasks 7-10.

---

entry: 14
kind: approval
record: plan-ledger
plan: fast-test-suite-under-2m
action: planning
route: plan written
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: Yes
base: 1cda4e8ea
summary: Speed up the full `tests/govkit/*.test.mjs` project check from ~327–361 s wall time (962 s file-time sum across 1,146 tests) to under 120 s (and as close to or 
approved: revised meaning
re-check: in context: 11.1, 12.1, 13.1
checked: 2026-12-15T03:03:44.845Z
recorded: 2026-12-15T03:04:33.963Z


## Approved
The Meaning part of plans/fast-test-suite-under-2m/plan.md as checked (fingerprint 1cb60df03102).
## Shown to the owner
#### Executive summary

- Speed up the full `tests/govkit/*.test.mjs` project check from ~327–361 s wall time (962 s file-time sum across 1,146 tests) to under 120 s (and as close to or under 60 s as attainable) without losing test coverage, process isolation, or real-git boundary verification.
- Add a per-process pristine `main` template repository copy in `tests/govkit/fixtures.mjs` for `inRepo`, skip redundant `pristine()` git checks on fresh `inRepo` copies, and cache full stage snapshots (`planned`, `executed`, `delivered`, `reviewed`) in shared builders.
- **Replace** (not duplicate) redundant real-git decision, formatting, and refusal tests in the slowest mixed test files (`complete-merge`, `complete-clones-and-checks`, `deliver`, `delivery-gates`, `delivery-results`, `delivery-run`, `hand-packets`, `hand-return`, `hand-rereview`, `hand-end`, `action-corrections`, `action-intent`, `open`, `follow-up`, `record`, `loop-hand`, `loop-cli`) with direct in-memory `govkit/bin/lib/*-core.mjs` / `proof-results.mjs` tests, while keeping focused real-git boundary tests (worktrees, refs, merges, clones, fake-service) on cached stage snapshots.
- Reconcile `tests/TESTING.md` with `govkit.yaml` (`file_limit: 150`, `timeout: 360`, default ceiling `1,440`, clear stale `deliver.test.mjs` exception) to close open follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`.
- Left out: changing `govkit.yaml` or CI concurrency settings, splitting `complete-merge.test.mjs` into a new file, single-process test isolation, hard-linked state copies, weakening real-git boundary coverage, and hosted-project refactoring (`hosted-project-refactor-process`).

Unchanged protected sections: Items, What changes where, Actions that need a yes, Simpler alternatives considered, Risks and assumptions, How each scenario is shown, Not included.
## What changed
Updated Executive summary to target under 120 s (and as close to or under 60 s as attainable) by replacing (not duplicating) redundant real-git decision tests with pure-core tests, skipping redundant `pristine()` git calls on fresh `inRepo` copies, and caching full stage snapshots (`planned`, `executed`, `delivered`, `reviewed`) in shared builders; added Tasks 7–10.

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

entry: 15
kind: plan-review
record: plan-ledger
plan: fast-test-suite-under-2m
action: plan-review
route: passed
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: e2ba57f3e
summary: In-context recheck of the revised plan (Tasks 7–10) for findings 11.1, 12.1, 13.1 passed with 0 open findings.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## What was corrected
Findings 11.1, 12.1, and 13.1: updated Executive summary to target under 120 s (and as close to or under 60 s as attainable) by replacing redundant real-git decision tests with pure-core tests, skipping redundant `pristine()` git calls on fresh `inRepo` copies, and caching full stage snapshots in shared builders; added Tasks 7–10, each with one single-file proof.

## Checked against
Commit e2ba57f3e (`plans/fast-test-suite-under-2m/plan.md`), owner approval of the revised Meaning, Research #298, and delivery check run 0002-7a9ff276 (333.6 s).

## Findings
none

---

entry: 16
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 2a8fd473b
summary: Skipped redundant pristine() git checks on fresh inRepo copies via a fresh-copy token, and added cached stage-snapshot builders across the shared test helpers.
task: 7
outcome: done
worker: tasks-20261215030526 · deepseek/deepseek-flash

## Done
- `tests/govkit/fixtures.mjs`: tracked fresh `inRepo` copies with a cheap filesystem fingerprint token; `built()` uses the token to treat an untouched fresh copy as the pristine `init` state without running `pristine()`'s three git calls, verifies and rejects a changed copy through `pristine()`, and invalidates the token when `built()` mutates/copies into the repo or when the repo leaves `inRepo`.
- `tests/govkit/flow.mjs`: added cached `planned`, `reviewed`, `executed` and `delivered` stage-snapshot builders through `built()`.
- `tests/govkit/complete-shared.mjs`: added the cached `readyCompletion` stage snapshot (alias of `readyReviewed`) alongside `reviewed`, using `built()`.
- `tests/govkit/hand-shared.mjs`: cached the `planned` hand-over snapshot through `built()` and layered `reviewed`/`deliveredAt` directly on it.
- `tests/govkit/action-shared.mjs`: added cached `drafted` and `approved` action stage snapshots alongside `started` through `built()`.
- `tests/govkit/built.test.mjs`: added a child-process test with a logging `git` wrapper proving fresh `inRepo` copies skip `pristine()`'s refname/rev-list/status checks while a modified copy still runs `pristine()` and builds in place.

## Proof observed
`node --test tests/govkit/built.test.mjs` passed: 7 tests, 0 failures, exit 0.

## Differs from the task
No.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 17
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 2a8fd473b
summary: Replaced redundant real-git decision/formatting coverage in the completion and delivery suites with direct complete-core/deliver-core/proof-results/test-times tests, moved remaining real-git states onto cached snapshots, and fixed the numeric repair fixture.
task: 8
outcome: done
worker: tasks-20261215030752 · deepseek/deepseek-flash

## Done
- `tests/govkit/complete-merge.test.mjs`: added direct `complete-core.mjs` tests for `requirementChanges` add/change/remove and clashes, `deliveredLines`, `completionScenarios`, `confirmRows`/`confirmLines`, `completionReviewLines`, `ratingLinesFrom` and `appliedText`; trimmed the real-git start-completion test to its boundary wiring and cached the item-yes simple path with a `built` `simpleByItem` snapshot used by both success and no-yes cases.
- `tests/govkit/complete-clones-and-checks.test.mjs`: added direct `deliver-core.mjs` tests for `usableSnapshot`, `changedPaths` and `sameInputs`, and direct `complete-core.mjs` tests for `confirmRows`/`confirmLines`; kept the real-git record-new completion test focused on draft submission.
- `tests/govkit/deliver.test.mjs`: added direct `deliver-core.mjs` / `proof-results.mjs` tests for `commandsFor`, `expectedMatches`, `proofCoveredByCheck`, `kept`, `proofsByTask`, `verdictsOfMech`, `sameInputs`, `scopeOf`/`sameScope` and `checkWakeDelay`; replaced the unique observation-proof real-git case with a cached default-delivery clean-flags boundary case.
- `tests/govkit/delivery-gates.test.mjs`: added direct disposition tests for `currentDeliveryReview`, `draftEvidenceEntries`, `draftOutcomes`, `repairEvidence`, `repairNamedTasks` and `repairEntryGenuine`; cached the repeat-delivery packet's research-delivered state through `built`; corrected the existing disposition fixture to use numeric task ids so `repairTasksFromPlan` and `repairNamedTasks` are exercised with the real pinned shape.
- `tests/govkit/delivery-results.test.mjs`: replaced pure reporter/timing real-git checks with direct `expectedMatches`, `test-times.mjs` (`filesOver`, `unsettled`, `checkLines`, `groupWarnings`, `warningLine`) tests; kept focused real-git boundary tests for diagnostics, execution/exit, ledger-covered timing, hang ceiling and absent reporter data on cached delivered states.
- Only the five named test files were edited; no commit was made in the change worktree.

## Proof observed
`node --test tests/govkit/delivery-gates.test.mjs` passed: 23 tests, 23 pass, 0 fail (65.3 s file duration), ending in `# pass 23`, `# fail 0`.

## Differs from the task
The proof initially exposed a mismatch in the existing pure disposition fixture in `delivery-gates.test.mjs` (`repairTasksFromPlan` was given string task ids, while pinned tasks are numbers); corrected the fixture as part of this file's pure decision coverage. The other four edited test files were syntax-checked with `node --check` and left to the delivery project check per the worker proof rule.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 18
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 2a8fd473b
summary: Replaced redundant real-git hand-over/delivery-run decision coverage with direct hand-core/deliver-core checks, cached repeated hand states, and moved hand-end completion states onto cached snapshots.
task: 9
outcome: done
worker: tasks-20261215031339 · deepseek/deepseek-flash

## Done
- `tests/govkit/hand-packets.test.mjs`: split the mixed refusal and wait tests so their wrong-checkout/dirty-worktree and task-return parts run from cached `planned`/`reviewed` stage snapshots instead of rebuilding an opened/planned/reviewed state in place; kept direct `hand-core.mjs` packet composition, splitting, size and format tests.
- `tests/govkit/hand-return.test.mjs`: moved the loop-owned hand loop onto the cached `reviewed(repo, LOOP_TASK_PLAN)` stage snapshot, keeping the direct `hand-core.mjs` result parsing, pinned snapshot and close-decision tests alongside the fake-`paseo` lifecycle tests.
- `tests/govkit/hand-rereview.test.mjs`: reused the cached `seededIntent` p0 state in the sessions lifecycle test; direct `hand-core.mjs` re-review decision tests remain in place.
- `tests/govkit/hand-end.test.mjs`: added a cached `readyForCompletion` snapshot (seeded intent, completion-next change, completion draft filled) and used it in the acceptance and completed-session intake tests so they no longer rebuild that state per case.
- `tests/govkit/delivery-run.test.mjs`: removed unnecessary seeded-project setup from the pure fake-host run-state tests (forget, process-reference state decisions and invalidation decisions) so they run on the cached pristine `inRepo` template; kept `deliver-core.mjs` pass checks and the real-git lifecycle tests on cached delivered/awaiting-delivered snapshots.

## Proof observed
`node --test tests/govkit/hand-packets.test.mjs` passed: 49 tests, 49 pass, 0 fail, exit 0 (49.3 s). The other four edited files were syntax-checked with `node --check` and left to the delivery project check per the worker proof rule.

## Differs from the task
No.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 19
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 2a8fd473b
summary: Replaced redundant real-git decision and setup in the action, open, follow-up, record, and loop suites with direct core checks and cached stage snapshots, keeping focused git/records-branch boundaries.
task: 10
outcome: done
worker: tasks-20261215031850 · deepseek/deepseek-flash

## Done
- `tests/govkit/action-corrections.test.mjs`: cached the repeated meaning-stage setup through a per-process `built` snapshot, added direct `action-core.mjs` coverage for `withoutRouteLines`, `changedDraftKeys`, and `routeCheckGate`, and kept route/commit/worktree tests on cached `openAndPlan`/`seededIntent` snapshots.
- `tests/govkit/action-intent.test.mjs`: copied the plain seeded project from a per-process `built` snapshot for the cases that need only the seed commit, while keeping the existing direct `action-core.mjs` admission/items/draft-refusal/next-decision tests and real route checks.
- `tests/govkit/open.test.mjs`: cached repeated meaning-stage states through a per-process `built` snapshot and kept the worktree/open route and refusal tests on cached `begin`/`planned`/`seededIntent` snapshots alongside the direct `action-core.mjs` ready-item/open-plan/check-gate tests.
- `tests/govkit/follow-up.test.mjs`: replaced the per-test seeded scratch repository setup with a per-process `built` seeded snapshot, added direct `follow-up-core.mjs` tests for `followUpOf`, `mergedLines`, and `improvementsOf`, and trimmed the merge test's duplicate section-demotion formatting assertions now covered by the core test while retaining its records-branch commit/status/note checks.
- `tests/govkit/record.test.mjs`: replaced repeated seed/start/first-look setup with per-process `built` snapshots (`planning`, `started`, `highStarted`, `meaning`, `seededIntent`) for the record-new/submit/approval tests, and kept the direct `record-core.mjs`/`records-core.mjs` validation, formatting, ledger, and gate tests.
- `tests/govkit/loop-hand.test.mjs`: cached the planned/reviewed/execute-started states per plan text through `built`, reused the snapshot across loop hand and real filing-receipt cases, and trimmed packet-content assertions already proved by the direct `hand-core.mjs` packet tests while keeping the fake-`paseo` and real-git hand lifecycle tests.
- `tests/govkit/loop-cli.test.mjs`: cached the planned/reviewed/execute-started states per plan text through `built` and reused them for all loop start/run/status/hand cases, keeping the direct `loop-core.mjs` queue/policy/format tests and real loop-command boundaries.

## Proof observed
`node --test tests/govkit/action-corrections.test.mjs` passed: 39 tests, 39 pass, 0 fail, exit 0 (53.5 s). The other six edited files were syntax-checked with `node --check` and left to the delivery project check per the worker proof rule.

## Differs from the task
No.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 20
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 2a8fd473b
summary: Converted pure-decision delivery tests to in-memory core calls and fixed the review finding in delivery-gates.
task: 2
outcome: done
worker: tasks-20261215032539 · deepseek/deepseek-flash

## Done
- `tests/govkit/delivery-gates.test.mjs`: pure verdict, correction, preflight, disposition, draft-evidence and repair tests call `deliver-core.mjs` / `complete-core.mjs` directly; real-git gate tests use cached built states. Fixed the `repairTasksFromPlan` pure test to pass numeric pinned task ids as the core expects.
- `tests/govkit/delivery-results.test.mjs`: converted reporter sample and timing/result decision tests to in-memory `deliver-core.mjs` / `test-times.mjs` / `proof-results.mjs` calls.
- `tests/govkit/deliver.test.mjs`: converted pure decision/composition subtests (`mechanicalCheck`, `freshDecision`, `verdictFlag`, `chooseProof`, `commandsOf`) to direct in-memory calls; real git-diff, project-check and run-lifecycle tests remain on real-git fixtures.

## Proof observed
- `node --test tests/govkit/delivery-results.test.mjs`: 33 tests passed, 0 failed · passed
- Delivery review finding test `node --test --test-name-pattern="repairTasksFromPlan|disposition helpers" tests/govkit/delivery-gates.test.mjs`: 1 test passed, 0 failed · passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 21
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 2a8fd473b
summary: Converted pure-decision action, open, follow-up, record and loop tests to in-memory core calls and fixed the follow-up review assertion.
task: 4
outcome: done
worker: tasks-20261215032539 · deepseek/deepseek-flash

## Done
- `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`: pure `nextDecision`, `reviewedPlanRefusal`, start-admission and items decision tests call `action-core.mjs`; real route/commit/worktree tests remain on real-git fixtures, with manual `inRepo` chains moved onto cached built templates.
- `tests/govkit/open.test.mjs`: pure decision/input/refusal tests call the cores; worktree/open route tests use cached templates.
- `tests/govkit/follow-up.test.mjs`: listing, similarity, format and count tests call `follow-up-core.mjs` in memory; records-branch commit tests remain on real-git fixtures. The pure `improvementsOf` assertion now matches the core output.
- `tests/govkit/record.test.mjs`: validation and formatting tests call `record-core.mjs` / `records-core.mjs`; git-backed tests use cached templates.
- `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop-cli.test.mjs`: pure queue/policy/attempt and CLI formatting tests call `loop-core.mjs` / `action-core.mjs` in memory.

## Proof observed
- `node --test tests/govkit/record.test.mjs`: 33 tests passed, 0 failed · passed
- Delivery review finding tests `node --test --test-name-pattern="followUpOf parses|countsLine" tests/govkit/follow-up.test.mjs`: 2 tests passed, 0 failed · passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 22
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 2a8fd473b
summary: Optimized remaining slow real-git suites with cached templates and moved complete-merge pure decisions to complete-core.
task: 5
outcome: done
worker: tasks-20261215032539 · deepseek/deepseek-flash

## Done
- `tests/govkit/complete-merge.test.mjs`: repeated reviewed/ready starting states use cached `built` templates; pure decision and text-composition subtests call `complete-core.mjs` directly.
- `tests/govkit/complete-clones-and-checks.test.mjs`: added pure snapshot/confirmation tests and adopted cached built states while retaining real clone/remote/check coverage.
- `tests/govkit/delivery-run.test.mjs`: removed redundant `seed` steps and uses cached template copies while retaining real delivery-run lifecycle coverage.
- `tests/govkit/hand-end.test.mjs`: repeated completion starting states use a cached `readyCompletion` snapshot; fixed the `seededIntent(repo); toCompletion(repo)` call sequence for the review finding.
- `tests/govkit/install.test.mjs`: no edit needed; every case already uses `inRepo`, which now copies the cached pristine template, keeping real install/update coverage intact.

## Proof observed
- `node --test tests/govkit/install.test.mjs`: 20 tests passed, 0 failed · passed
- Delivery review finding tests `node --test --test-name-pattern="acceptance closes the workers|acceptance leaves every|acceptance from a main|completed session intake" tests/govkit/hand-end.test.mjs`: 5 tests passed, 0 failed · passed

## Differs from the task
- `tests/govkit/install.test.mjs` was left unchanged because it already uses `inRepo` everywhere, which now copies the cached pristine template per process.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 23
kind: delivery-review
record: plan-ledger
plan: fast-test-suite-under-2m
action: delivery-review
route: findings
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 549213cb7
summary: Earlier findings in Tasks 2, 4, and 5 are corrected, but the project check fails with 2 assertion errors introduced in Task 8 and still takes 290.8 s against the revised Meaning target of under 120 s.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/built.test.mjs` · exit 0 · 3.1 s
    # Subtest: a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
    ok 7 - a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
      ---
      duration_ms: 397.654272
      type: 'test'
      ...
    1..7
    # tests 7
    # suites 0
    # pass 7
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 3024.625813
- task 2 · `node --test tests/govkit/delivery-results.test.mjs` · exit 0 · 18.2 s
    # Subtest: timing: measured warnings with the same cause are grouped with every measurement
    ok 33 - timing: measured warnings with the same cause are grouped with every measurement
      ---
      duration_ms: 0.584723
      type: 'test'
      ...
    1..33
    # tests 33
    # suites 0
    # pass 33
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 18172.463053
- task 3 · `node --test tests/govkit/hand-rereview.test.mjs` · exit 0 · 28.7 s
    # Subtest: pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
    ok 19 - pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
      ---
      duration_ms: 0.730524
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
    # duration_ms 28668.97307
- task 4 · `node --test tests/govkit/record.test.mjs` · exit 0 · 9.1 s
    # Subtest: pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty
    ok 33 - pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty
      ---
      duration_ms: 0.761884
      type: 'test'
      ...
    1..33
    # tests 33
    # suites 0
    # pass 33
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9102.578236
- task 5 · `node --test tests/govkit/install.test.mjs` · exit 0 · 29.7 s
        1..4
    ok 4 - the visible notice, the commit hooks line and the check notice
      ---
      duration_ms: 6723.620766
      type: 'suite'
      ...
    1..4
    # tests 20
    # suites 4
    # pass 20
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 29618.482672
- task 6 · `node --test tests/govkit/code-boundaries.test.mjs` · exit 0 · 0.2 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 3 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 28.922562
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
    # duration_ms 128.849403
- task 7 · `node --test tests/govkit/built.test.mjs` · exit 0 · 3 s
    # Subtest: a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
    ok 7 - a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
      ---
      duration_ms: 387.182812
      type: 'test'
      ...
    1..7
    # tests 7
    # suites 0
    # pass 7
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2909.322204
- task 8 · `node --test tests/govkit/delivery-gates.test.mjs` · exit 0 · 47.4 s
    # Subtest: coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
    ok 23 - coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
      ---
      duration_ms: 4206.959819
      type: 'test'
      ...
    1..23
    # tests 23
    # suites 0
    # pass 23
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 47349.800029
- task 9 · `node --test tests/govkit/hand-packets.test.mjs` · exit 0 · 48.9 s
    # Subtest: pure packet format helpers: fences outgrow inner backticks, results unwrap, and position lists parse
    ok 49 - pure packet format helpers: fences outgrow inner backticks, results unwrap, and position lists parse
      ---
      duration_ms: 0.520003
      type: 'test'
      ...
    1..49
    # tests 49
    # suites 0
    # pass 49
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 48849.308173
- task 10 · `node --test tests/govkit/action-corrections.test.mjs` · exit 0 · 50.8 s
    # Subtest: pure: withoutRouteLines drops route-filled headers and changedDraftKeys/routeCheckGate compare plain draft facts
    ok 39 - pure: withoutRouteLines drops route-filled headers and changedDraftKeys/routeCheckGate compare plain draft facts
      ---
      duration_ms: 0.680324
      type: 'test'
      ...
    1..39
    # tests 39
    # suites 0
    # pass 39
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 50726.70202

## Mechanical check
- Size: 23 files changed, +493 -218 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: tests/govkit/install.test.mjs, tests/TESTING.md
- Evidence that differs from the task: task 1 (entry 4): - Task 1.2–1.5 share one limitation: existing `built` detects changes only through git refs/status, so wrapping commands tests interleave with direct `.govkit` draft/session edits could copy a stale state. Added only self-contained plain-data builders (`planSimple`, `readyReviewed`, hand `reviewed`/`deliveredAt`, action `started`) and left mutating action commands (`plan`, `take`, `draftItem`) unwrapped., task 5 (entry 22): - `tests/govkit/install.test.mjs` was left unchanged because it already uses `inRepo` everywhere, which now copies the cached pristine template per process., task 8 (entry 17): The proof initially exposed a mismatch in the existing pure disposition fixture in `delivery-gates.test.mjs` (`repairTasksFromPlan` was given string task ids, while pinned tasks are numbers); corrected the fixture as part of this file's pure decision coverage. The other four edited test files were syntax-checked with `node --check` and left to the delivery project check per the worker proof rule.
- Open or note findings in the evidence: 4.1 [note] Task 1.5's action-shared caching covers the self-contained `started` builder; a later task adopting it should use it on fresh repositories and keep direct draft edits after the copy. · evidence: `tests/govkit/action-shared.mjs` · touches: delivery
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 290.8 s
    Exit: 1
    Complete failure inventory (spec): 2 failing tests
    - pure: requirementChanges applies item operations and reports clashes from plain capability text · tests/govkit/complete-merge.test.mjs:411
      AssertionError [ERR_ASSERTION]: The input did not match the regular expression /### Requirement: Notes can be listed \(R2\) \(removed\)\n\(plan `p1`\)/. Input:
      '# notes\n' +
      '\n' +
    - deliver-check: a clean passing delivery ends with flags: none · tests/govkit/deliver.test.mjs:181
      AssertionError [ERR_ASSERTION]: The input did not match the regular expression /\nflags: none\n/. Input:
      '- Size: 1 file changed, +1 -0 lines\n' +
      '- Changed outside all task write scopes: none\n' +
- Proof lines: task 1 e9ffd5f66986; task 2 ea9c923b89d7; task 3 ac21e42518ed; task 4 4bd0bc4dd21f; task 5 9be42a6aeda3; task 6 e50f1baaf898; task 7 e9ffd5f66986; task 8 b9bbc4240038; task 9 7ee99f51cf73; task 10 c465faea8287
- Inputs: version 1 · project 33fb6ede4d02967fefef0ddaf5ed44dd1833a2782f8a524a4030948b6a5b051e · proof 1 72a49a16d62a9479a355a9bd358ae504f1352ec8da19a2076c77e68c257d37ea · proof 2 46f1f60d48ac8e76c90231291fde48c8e22d021aecec846863d88731e8a44b05 · proof 3 82eec519601261f652f3ee451c15153394852f5966bcd6c01b54bb3cd5ce5fcb · proof 4 170cbd5afaa737c3fd35bdce49fe29bdac4a6fd9670bd4826001d7a27e8de3e9 · proof 5 bff164d203951b000cdcbad0911a4f2e3ce6730608890b5161e2ed37eb48f4cb · proof 6 fbb1436a28884b7231ba257704673ec2a205014dd1b8b7f0ee5114928943ec03 · proof 7 72a49a16d62a9479a355a9bd358ae504f1352ec8da19a2076c77e68c257d37ea · proof 8 7c8a3063590586b3df0a16840fd0bf9bebe63685dd877a53d57fe6c743670aac · proof 9 c6e9dcb71f41028a76abfc48343e01942e97f2c4877b3725009b84c534baa682 · proof 10 387380252e5d3efd9f763e897b75a5aab8f102981f7edecdb4bb02e17d8021d8
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed
- Checked on: code f5b0069c16a35008d53fe8322baf8cce5ec6f5c6 · default branch 25d06ce74257e961316eefafa72218f543d1d238 · project check failed
flags: differs from the task, task 1; differs from the task, task 5; differs from the task, task 8; project check failed

## What was read and what the check flagged?
Read the re-review packet (entries 11, 12, 13, 16, 17, 18, 19, 20, 21, 22; Meaning diff; code diff `20cac8eb3..549213cb7`; Research #298; mechanical check) and `plans/fast-test-suite-under-2m/plan.md` at HEAD. The mechanical check passed all 10 task proofs, reported 0 unplanned files, and flagged: `differs from the task, task 1; differs from the task, task 5; differs from the task, task 8; project check failed` (exit 1, 290.8 s, 2 failing tests in `tests/govkit/complete-merge.test.mjs:411` and `tests/govkit/deliver.test.mjs:181`).

## Is each task delivered as planned?
- Earlier findings (entry 10) in Tasks 2, 4, and 5: all three are corrected (`delivery-gates.test.mjs:397` passes `{map: new Map([[1, {tasks: [1, 2]}]])}` and passes; `follow-up.test.mjs:375-376` expects merged follow-ups hidden and passes; `hand-end.test.mjs` calls `seededIntent(repo)` then `toCompletion(repo)` via `readyForCompletion` and passes).
- Task 7: delivered as planned. `fixtures.mjs` tracks fresh `inRepo` copies with a filesystem fingerprint token to skip `pristine()` git calls while verifying modified copies, shared builders add cached stage snapshots, and `built.test.mjs` proves both paths (7/7 passed, 3.0 s).
- Task 8: failed in the project check. While `delivery-gates.test.mjs` passed (23/23, 47.4 s), the full project check failed on two assertions introduced by Task 8: `tests/govkit/complete-merge.test.mjs:411` (`requirementChanges` removed-requirement format mismatch) and `tests/govkit/deliver.test.mjs:181` (`/\nflags: none\n/` regex mismatch on `dc.mech`).
- Tasks 8, 9, and 10 against the revised Meaning: the revised Meaning requires speeding up the full project check to under 120 s by replacing (not duplicating) redundant real-git decision, formatting, and refusal tests with direct core tests. Tasks 8–10 mostly added pure-core tests and cached builders while trimming very few real-git tests (net diff `+493 -218`), leaving the full project check at 290.8 s (over 2.4x the 120 s target).

## Did anything unplanned change?
No. The mechanical check reports `Changed outside all task write scopes: none`, and every file in the diff `20cac8eb3..549213cb7` falls within Tasks 7–10 (and the settled corrections for Tasks 2, 4, and 5).

## Was every action taken covered by an approval?
none taken: compared evidence entries 11–13 and 16–22 ("Actions that needed a yes: none") against Tasks 1–10 (`Actions: none`) and the plan's "Actions that need a yes" (`none`).

## Were the planned tests and documents made?
Task 7's `built.test.mjs` fresh-copy `pristine()` test was written and passed (7/7). Task 8 introduced two failing tests in `tests/govkit/complete-merge.test.mjs:411` and `tests/govkit/deliver.test.mjs:181` that were not run directly by Task 8's proof and failed the project check. `tests/TESTING.md` is unchanged since entry 10.

## Is each scenario shown by evidence?
not applicable: `fast-test-suite-under-2m` changes no requirements or scenarios.

## What could be improved
none

## Findings
- [corrected] Project check failed in Task 8 (`tests/govkit/complete-merge.test.mjs:411`, `pure: requirementChanges applies item operations and reports clashes from plain capability text`): `AssertionError [ERR_ASSERTION]` on `/### Requirement: Notes can be listed \(R2\) \(removed\)\n\(plan `p1`\)/`. · evidence: mechanical check project check failure inventory (`tests/govkit/complete-merge.test.mjs:411`) · touches: delivery · why: Re-run Task 8 to fix complete-merge.test.mjs:411.
- [corrected] Project check failed in Task 8 (`tests/govkit/deliver.test.mjs:181`, `deliver-check: a clean passing delivery ends with flags: none`): `AssertionError [ERR_ASSERTION]` on `/\nflags: none\n/` against `dc.mech`. · evidence: mechanical check project check failure inventory (`tests/govkit/deliver.test.mjs:181`) · touches: delivery · why: Re-run Task 8 to fix deliver.test.mjs:181.
- [corrected] The full project check took 290.8 s, missing the revised Meaning's target of under 120 s: Tasks 8–10 mostly added pure-core tests alongside existing real-git tests (net `+493 -218` lines) instead of replacing redundant real-git decision, formatting, and refusal tests. · evidence: mechanical check project check duration (`290.8 s`) and diff `20cac8eb3..549213cb7` (`+493 -218`) against Executive summary `< 120 s` target · touches: delivery · why: Re-run Tasks 8-10 on normal-planner profile to replace (delete) redundant real-git decision/formatting tests only when proven truly redundant with an in-memory pure-core test while keeping all real-git boundary coverage.

---

entry: 24
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: findings
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 22762cf79
summary: task 8: fixed pure-core assertions and removed redundant real-git decision tests across complete and delivery suites
task: 8
outcome: done
worker: tasks-20261215033912 · gemini-4-neon

## Done
- `tests/govkit/complete-merge.test.mjs`: fixed `requirementChanges` calls (passing plan name `'p1'` instead of `{plan: 'p1'}`), deleted redundant real-git decision/formatting tests (`check.none`, two-item requirement changes, duplicate/stale blocks in merge-conflict test, `Now ready` stale, `start completion` formatting, simple `noChange`/raise/check-failed, beyond-simple ratings, and beyond-simple kit text limits), and trimmed `done in place` refusal loop from 7 `inRepo` runs to 2 representative real-git boundary cases while keeping all real-git merge, conflict, remote, simple, done-in-place, and kit-limit boundary tests.
- `tests/govkit/complete-clones-and-checks.test.mjs`: moved `plan-moved` real-git tests onto cached `reviewed`/`readyReviewed` stage snapshots, trimmed publication-policy edit test from 2 uncached `origin` builds to 1 (`cut`), and deleted redundant `record new` and `in-context delivery re-check` real-git tests already covered by pure-core tests.
- `tests/govkit/deliver.test.mjs`: fixed `deliver-check: a clean passing delivery ends with flags: none` regex to `/\nflags: none$/`, deleted redundant real-git TAP inventory, `record new`, `who reviews` level/risk, simple/beyond-simple draft section tests, and trimmed `coordination: proof reuse` negative controls already covered by pure `chooseProof`/`proofCoveredByCheck` tests.
- `tests/govkit/delivery-gates.test.mjs`: deleted two redundant real-git `preflight` tests already covered by `pure: preflight blockers`, keeping the real-git read-only `preflight` boundary test and all cached verdict/disposition/red-baseline tests.
- `tests/govkit/delivery-results.test.mjs`: combined explicit nonzero exit, expected output, and per-task failure attribution into a single `delivered` repo test, removing 3 unshared repo builds while preserving all assertions.

## Proof observed
`node --test tests/govkit/delivery-gates.test.mjs` — 21 tests, 21 passed, 0 failed (61.6 s); passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] Tasks 9 and 10 need a granular per-test disposition catalogue (`DELETE-REDUNDANT` with proof of pure-core equivalence, `CACHE-STAGE`, or `KEEP`) produced via govkit's research workflow before delegating execution to `deepseek-flash`. · evidence: owner chose option 2 (per-test catalogue research pass) · touches: tasks · why: Updated Tasks 9 and 10 with the exact granular per-test DELETE-REDUNDANT (9 titles) and CACHE-STAGE (5 titles) dispositions from the govkit research catalogue.

---

entry: 25
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 2aa1176aa
summary: Executed hand-over suite dispositions: deleted the redundant result-wrapping wait test, moved the changed/omitted proof and unusable-baseline cases into the pure pinned-snapshot test, and switched the sessions-at-the-yes test to the cached started fixture.
task: 9
outcome: done
worker: tasks-20261215035340 · deepseek/deepseek-flash

## Done
- `tests/govkit/hand-packets.test.mjs`: deleted `wait: a result in a code fence, or with CRLF line ends and a BOM, is taken as the entries; prose before the entry still fails` (already covered by `pure packet format helpers` and `wait: returned and taken for research`).
- `tests/govkit/hand-return.test.mjs`: added the four changed/omitted `Command` and `Expected` refusal cases to `pure pinned snapshot` over `hand-core.pinnedProblemOf` (the malformed-baseline loop there already covered the three unusable-baseline cases), then deleted the four-title changed/omitted proof loop and the three-title unusable-baseline loop while preserving their assertions; trimmed the adjacent unusable-baseline comment.
- `tests/govkit/hand-rereview.test.mjs`: imported `started` from `action-shared.mjs` and switched `C sessions at the yes` to `started(repo)`, preserving all assertions.

## Proof observed
`node --test tests/govkit/hand-packets.test.mjs` — 48 tests, 48 pass, 0 fail (`duration_ms 46002.626509`); passed.

## Differs from the task
No. The other two edited files were not run as test files per the worker proof rule; their syntax was checked with `node --check` and they are left to the delivery project check.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 26
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 2aa1176aa
summary: Executed action and loop suite dispositions: switched the follow-up and draft/intent tests to cached started fixtures and deleted the pure loop-CLI queue test already covered in loop-hand.test.mjs.
task: 10
outcome: done
worker: tasks-20261215035340 · deepseek/deepseek-flash

## Done
- `tests/govkit/action-corrections.test.mjs`: imported `started` from `action-shared.mjs` and switched `intent approved sets taken the follow-ups...` and `intent approved: the owner's yes covers an offered follow-up...` to `started(repo)`, preserving all assertions.
- `tests/govkit/action-intent.test.mjs`: switched `draft: a new item and a new purpose...` to `started(repo, {items: {alpha: {}}})` and `intent approved: purposes, items, the approval and research...` to `started(repo)`, reading `base` from `git rev-parse --short HEAD` to keep the existing base assertions, and preserving all assertions.
- `tests/govkit/loop-cli.test.mjs`: deleted `pure: the CLI queue, seeded edits and policy decisions come from loop-core over plain tasks and evidence` (already covered in `loop-hand.test.mjs`).

## Proof observed
`node --test tests/govkit/action-corrections.test.mjs` — 39 tests, 39 pass, 0 fail (`duration_ms 46978.025405`); passed.

## Differs from the task
No. The other two edited files were not run as test files per the worker proof rule; their syntax was checked with `node --check` and they are left to the delivery project check.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 27
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 2aa1176aa
summary: task 8: removed redundant real-git and duplicate delivery tests, and added pure flags-none coverage
task: 8
outcome: done
worker: tasks-20261215035613 · deepseek/deepseek-flash

## Done
- `tests/govkit/deliver.test.mjs`: replaced the redundant real-git `deliver-check: a clean passing delivery ends with flags: none` test with a direct `mechanicalCheck` flags-none assertion in the existing pure mechanical-check test, keeping the clean-passing integration coverage already asserted by the start delivery-review and CLI tests.
- `tests/govkit/delivery-results.test.mjs`: deleted the duplicate `expectedMatches` test already covered by deliver.test.mjs's pure proof-contract test, and dropped the unused import.
- `tests/govkit/complete-merge.test.mjs`: verified the `requirementChanges` calls now pass the plan name `'p1'` (the prior assertion failure is fixed at base). The remaining real-git tests in `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`, `deliver.test.mjs`, `delivery-gates.test.mjs`, and `delivery-results.test.mjs` cover git/ref/worktree/merge/clone/subprocess boundaries and are already on cached stage snapshots where applicable.

## Proof observed
`node --test tests/govkit/delivery-gates.test.mjs` — 21 tests, 21 passed, 0 failed (42.2 s); passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 28
kind: delivery-review
record: plan-ledger
plan: fast-test-suite-under-2m
action: delivery-review
route: findings
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 7a5a44726
summary: Re-review at 7a5a44726: Tasks 9 and 10 delivered cleanly and deliver.test.mjs:181 is fixed, but the project check still fails in complete-merge.test.mjs:328 and took 262.5 s against the < 120 s target.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/built.test.mjs` · exit 0 · 3 s
    # Subtest: a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
    ok 7 - a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
      ---
      duration_ms: 397.36842
      type: 'test'
      ...
    1..7
    # tests 7
    # suites 0
    # pass 7
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2988.261734
- task 2 · `node --test tests/govkit/delivery-results.test.mjs` · exit 0 · 13.4 s
    # Subtest: timing: measured warnings with the same cause are grouped with every measurement
    ok 30 - timing: measured warnings with the same cause are grouped with every measurement
      ---
      duration_ms: 0.596923
      type: 'test'
      ...
    1..30
    # tests 30
    # suites 0
    # pass 30
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 13382.830973
- task 3 · `node --test tests/govkit/hand-rereview.test.mjs` · exit 0 · 30.8 s
    # Subtest: pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
    ok 19 - pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
      ---
      duration_ms: 0.604044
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
    # duration_ms 30791.09375
- task 4 · `node --test tests/govkit/record.test.mjs` · exit 0 · 10 s
    # Subtest: pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty
    ok 33 - pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty
      ---
      duration_ms: 0.810444
      type: 'test'
      ...
    1..33
    # tests 33
    # suites 0
    # pass 33
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9967.034069
- task 5 · `node --test tests/govkit/install.test.mjs` · exit 0 · 30 s
        1..4
    ok 4 - the visible notice, the commit hooks line and the check notice
      ---
      duration_ms: 6906.200052
      type: 'suite'
      ...
    1..4
    # tests 20
    # suites 4
    # pass 20
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 30003.870411
- task 6 · `node --test tests/govkit/code-boundaries.test.mjs` · exit 0 · 0.2 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 3 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 28.013557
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
    # duration_ms 127.391553
- task 7 · `node --test tests/govkit/built.test.mjs` · exit 0 · 2.9 s
    # Subtest: a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
    ok 7 - a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
      ---
      duration_ms: 392.754276
      type: 'test'
      ...
    1..7
    # tests 7
    # suites 0
    # pass 7
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2902.72911
- task 8 · `node --test tests/govkit/delivery-gates.test.mjs` · exit 0 · 49.8 s
    # Subtest: coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
    ok 21 - coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
      ---
      duration_ms: 4475.157391
      type: 'test'
      ...
    1..21
    # tests 21
    # suites 0
    # pass 21
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 49733.48176
- task 9 · `node --test tests/govkit/hand-packets.test.mjs` · exit 0 · 47 s
    # Subtest: pure packet format helpers: fences outgrow inner backticks, results unwrap, and position lists parse
    ok 48 - pure packet format helpers: fences outgrow inner backticks, results unwrap, and position lists parse
      ---
      duration_ms: 0.501443
      type: 'test'
      ...
    1..48
    # tests 48
    # suites 0
    # pass 48
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 46963.263483
- task 10 · `node --test tests/govkit/action-corrections.test.mjs` · exit 0 · 46.9 s
    # Subtest: pure: withoutRouteLines drops route-filled headers and changedDraftKeys/routeCheckGate compare plain draft facts
    ok 39 - pure: withoutRouteLines drops route-filled headers and changedDraftKeys/routeCheckGate compare plain draft facts
      ---
      duration_ms: 0.655684
      type: 'test'
      ...
    1..39
    # tests 39
    # suites 0
    # pass 39
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 46808.162097

## Mechanical check
- Size: 23 files changed, +534 -666 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: tests/govkit/install.test.mjs, tests/TESTING.md
- Evidence that differs from the task: task 1 (entry 4): - Task 1.2–1.5 share one limitation: existing `built` detects changes only through git refs/status, so wrapping commands tests interleave with direct `.govkit` draft/session edits could copy a stale state. Added only self-contained plain-data builders (`planSimple`, `readyReviewed`, hand `reviewed`/`deliveredAt`, action `started`) and left mutating action commands (`plan`, `take`, `draftItem`) unwrapped., task 5 (entry 22): - `tests/govkit/install.test.mjs` was left unchanged because it already uses `inRepo` everywhere, which now copies the cached pristine template per process., task 9 (entry 25): No. The other two edited files were not run as test files per the worker proof rule; their syntax was checked with `node --check` and they are left to the delivery project check., task 10 (entry 26): No. The other two edited files were not run as test files per the worker proof rule; their syntax was checked with `node --check` and they are left to the delivery project check.
- Open or note findings in the evidence: 4.1 [note] Task 1.5's action-shared caching covers the self-contained `started` builder; a later task adopting it should use it on fresh repositories and keep direct draft edits after the copy. · evidence: `tests/govkit/action-shared.mjs` · touches: delivery
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 262.5 s
    Exit: 1
    Complete failure inventory (spec): 1 failing test
    - pure: requirementChanges applies item operations and reports clashes from plain capability text · tests/govkit/complete-merge.test.mjs:328
      AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
      + actual - expected
      [
- Proof lines: task 1 e9ffd5f66986; task 2 ea9c923b89d7; task 3 ac21e42518ed; task 4 4bd0bc4dd21f; task 5 9be42a6aeda3; task 6 e50f1baaf898; task 7 e9ffd5f66986; task 8 b9bbc4240038; task 9 7ee99f51cf73; task 10 c465faea8287
- Inputs: version 1 · project f218c7a0eacc6e92ef2b12dedaaa5a436e73f778ccb5b1cf9d7fa42a32d4da71 · proof 1 82cba4dee8d82f4e5b2f43596a2d3b9a88ba468c81031dcd22a27bb3b162f975 · proof 2 660d26ad254db7f6efa758a538e4a901da6002a49bc784315cb660a31d6b78f6 · proof 3 0e294d6ecd8db90ea69c67d217af4a059d59dafa9e9767ce450fbe02d068c0d7 · proof 4 0c2ac8ca9d2b657fea56919b3985349426f62f907cde4985ad0ef30dae31c225 · proof 5 99eb906c1784f11862def58142559ee4bc47a066909e3f53d23b0f97b3f97786 · proof 6 b36f73a226c8284b7464abf72ce38cb6c5150ccaf0ab6c049db2fd84ed64276f · proof 7 82cba4dee8d82f4e5b2f43596a2d3b9a88ba468c81031dcd22a27bb3b162f975 · proof 8 b6c85dba22555d25029ef623c7ee3c021c12c452081ce15f5f0863132a3fe2d5 · proof 9 70195df6d1cd5905ba2182b5af1b2217a5a9c2212106c2e4ef2182b5af1b2217 · proof 10 e66c7f2eb530be1104911c2c530065eba6e4e20a95275f8d689e8f04e27a09fc
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed
- Checked on: code 420bb5e9fb6b679ee50ad06a08d984a0d05630b5 · default branch 25d06ce74257e961316eefafa72218f543d1d238 · project check failed
flags: differs from the task, task 1; differs from the task, task 5; differs from the task, task 9; differs from the task, task 10; project check failed

## What was read and what the check flagged?
Read the re-review packet (mechanical check at `7a5a44726`, diff `549213cb7..7a5a44726`, evidence entries 24–27, earlier findings from entry 23), `plans/fast-test-suite-under-2m/plan.md`, and `tests/govkit/complete-merge.test.mjs` around line 328. The mechanical check flagged: `differs from the task` for tasks 1, 5, 9, and 10 (tasks 9 and 10 are non-deviations caused by explanatory prose after `No.` in the worker evidence), and `project check failed` (exit 1, 262.5 s, 1 failing test: `tests/govkit/complete-merge.test.mjs:328`).

## Is each task delivered as planned?
- Tasks 1–7: unchanged since entry 23.
- Task 8 (entries 24, 27): `tests/govkit/deliver.test.mjs:181` is fixed by moving the `flags: none` assertion to the pure mechanical-check test, and redundant real-git decision/formatting tests were removed across `complete-merge`, `complete-clones-and-checks`, `deliver`, `delivery-gates`, and `delivery-results`. However, `tests/govkit/complete-merge.test.mjs:328` (`pure: requirementChanges applies item operations and reports clashes from plain capability text`) still fails in the project check (`AssertionError [ERR_ASSERTION]` on `deliveredLines` order at lines 363–365).
- Task 9 (entry 25): delivered as planned. All three granular dispositions (9.1–9.3) in `hand-packets.test.mjs`, `hand-return.test.mjs`, and `hand-rereview.test.mjs` match the diff, and the task proof (`node --test tests/govkit/hand-packets.test.mjs`, 48/48 pass) passed.
- Task 10 (entry 26): delivered as planned. All three granular dispositions (10.1–10.3) in `action-corrections.test.mjs`, `action-intent.test.mjs`, and `loop-cli.test.mjs` match the diff, and the task proof (`node --test tests/govkit/action-corrections.test.mjs`, 39/39 pass) passed.
- Overall target: the full project check took 262.5 s (down from 290.8 s in entry 23), which still misses the plan's Executive summary target of under 120 s.

## Did anything unplanned change?
No. The mechanical check reports `Changed outside all task write scopes: none`, and every edit in `549213cb7..7a5a44726` belongs to Tasks 8, 9, or 10.

## Was every action taken covered by an approval?
none taken (evidence entries 24–27 all report `Actions that needed a yes: none`, matching the plan's `Actions that need a yes: none`).

## Were the planned tests and documents made?
Unchanged since entry 23, except that Task 8's pure test `pure: requirementChanges applies item operations and reports clashes from plain capability text` in `tests/govkit/complete-merge.test.mjs:328` failed in the project check.

## Is each scenario shown by evidence?
unchanged since entry 23

## What could be improved
none

## Findings
- [corrected] Project check failed in Task 8 (`tests/govkit/complete-merge.test.mjs:328`, `pure: requirementChanges applies item operations and reports clashes from plain capability text`): `AssertionError [ERR_ASSERTION]` on `assert.deepEqual(deliveredLines(...))` at lines 363–365 where expected order is `changed, removed, added` instead of `deliveredLines`'s actual order (`added, changed, removed`). · evidence: mechanical check project check failure inventory (`tests/govkit/complete-merge.test.mjs:328`) · touches: delivery · why: Re-run Task 8 to fix expected array order (added, changed, removed) in tests/govkit/complete-merge.test.mjs:363-365.
- [accepted] The full project check took 262.5 s, still missing the revised Meaning's target of under 120 s (down from 290.8 s in entry 23 after Tasks 8–10 removed redundant real-git tests, net `+534 -666` lines). · evidence: mechanical check project check duration (`262.5 s`) against Executive summary `< 120 s` target · touches: delivery · why: Owner chose option 1 ('1') to accept the measured ~262.5 s floor (~98 s faster than 360.7 s baseline with zero real-git coverage loss) and filed follow-up design-a-fast-slow-test-lane-split-and-p-20261215 for slow-lane + path-based test selection under Growing.

---

entry: 29
kind: owner-answer
record: plan-ledger
plan: fast-test-suite-under-2m
action: planning
route: delivery corrected
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: 1
base: 48cc6b3da
summary: the owner answered 3 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 23
- entry 24
- entry 28

---

entry: 30
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: f9fdc111c
summary: Fixed Task 8 delivery finding by correcting deliveredLines expected order in complete-merge.test.mjs to added, changed, removed; task 8 proof passed.
task: 8
outcome: done
worker: tasks-20261215043233 · deepseek/deepseek-flash

## Done
Updated tests/govkit/complete-merge.test.mjs lines 363-365 so `pure: requirementChanges applies item operations and reports clashes from plain capability text` expects `deliveredLines` in `changeLines` order: added R3, changed R1, removed R2.

## Proof observed
`node --test tests/govkit/delivery-gates.test.mjs` — 21 tests passed, 0 failed; passed.

## Differs from the task
The delivery-review finding named complete-merge.test.mjs; per the packet's worker procedure I ran only the task's Proof file (delivery-gates.test.mjs) and did not run complete-merge.test.mjs. The corrected order was checked against `changeLines` in govkit/bin/lib/complete-core.mjs.

## Actions that needed a yes
none

## What could be improved
- none

## Findings
- none

---

entry: 31
kind: delivery-review
record: plan-ledger
plan: fast-test-suite-under-2m
action: delivery-review
route: blocked
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 36a2aeeae
summary: Re-review passed: Task 8's deliveredLines order fix in complete-merge.test.mjs resolves entry 28's failure, and all 10 task proofs plus the full project check (282.9 s, 1,141 tests) pass with no open findings.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/built.test.mjs` · exit 0 · 3.1 s
    # Subtest: a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
    ok 7 - a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
      ---
      duration_ms: 389.241705
      type: 'test'
      ...
    1..7
    # tests 7
    # suites 0
    # pass 7
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 3068.556259
- task 2 · `node --test tests/govkit/delivery-results.test.mjs` · exit 0 · 13 s
    # Subtest: timing: measured warnings with the same cause are grouped with every measurement
    ok 30 - timing: measured warnings with the same cause are grouped with every measurement
      ---
      duration_ms: 0.510242
      type: 'test'
      ...
    1..30
    # tests 30
    # suites 0
    # pass 30
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 12960.053123
- task 3 · `node --test tests/govkit/hand-rereview.test.mjs` · exit 0 · 28.4 s
    # Subtest: pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
    ok 19 - pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
      ---
      duration_ms: 0.713124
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
    # duration_ms 28312.209232
- task 4 · `node --test tests/govkit/record.test.mjs` · exit 0 · 9 s
    # Subtest: pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty
    ok 33 - pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty
      ---
      duration_ms: 0.795404
      type: 'test'
      ...
    1..33
    # tests 33
    # suites 0
    # pass 33
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8934.182735
- task 5 · `node --test tests/govkit/install.test.mjs` · exit 0 · 29.6 s
        1..4
    ok 4 - the visible notice, the commit hooks line and the check notice
      ---
      duration_ms: 6644.091204
      type: 'suite'
      ...
    1..4
    # tests 20
    # suites 4
    # pass 20
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 29569.358692
- task 6 · `node --test tests/govkit/code-boundaries.test.mjs` · exit 0 · 0.2 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 3 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 28.079558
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
    # duration_ms 130.202051
- task 7 · `node --test tests/govkit/built.test.mjs` · exit 0 · 3 s
    # Subtest: a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
    ok 7 - a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
      ---
      duration_ms: 394.291373
      type: 'test'
      ...
    1..7
    # tests 7
    # suites 0
    # pass 7
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2930.011482
- task 8 · `node --test tests/govkit/delivery-gates.test.mjs` · exit 0 · 44.7 s
    # Subtest: coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
    ok 21 - coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
      ---
      duration_ms: 4111.770634
      type: 'test'
      ...
    1..21
    # tests 21
    # suites 0
    # pass 21
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 44694.777939
- task 9 · `node --test tests/govkit/hand-packets.test.mjs` · exit 0 · 48.5 s
    # Subtest: pure packet format helpers: fences outgrow inner backticks, results unwrap, and position lists parse
    ok 48 - pure packet format helpers: fences outgrow inner backticks, results unwrap, and position lists parse
      ---
      duration_ms: 0.535323
      type: 'test'
      ...
    1..48
    # tests 48
    # suites 0
    # pass 48
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 48429.207867
- task 10 · `node --test tests/govkit/action-corrections.test.mjs` · exit 0 · 50.4 s
    # Subtest: pure: withoutRouteLines drops route-filled headers and changedDraftKeys/routeCheckGate compare plain draft facts
    ok 39 - pure: withoutRouteLines drops route-filled headers and changedDraftKeys/routeCheckGate compare plain draft facts
      ---
      duration_ms: 0.580403
      type: 'test'
      ...
    1..39
    # tests 39
    # suites 0
    # pass 39
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 50325.779481

## Mechanical check
- Size: 23 files changed, +534 -666 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: tests/govkit/install.test.mjs, tests/TESTING.md
- Evidence that differs from the task: task 1 (entry 4): - Task 1.2–1.5 share one limitation: existing `built` detects changes only through git refs/status, so wrapping commands tests interleave with direct `.govkit` draft/session edits could copy a stale state. Added only self-contained plain-data builders (`planSimple`, `readyReviewed`, hand `reviewed`/`deliveredAt`, action `started`) and left mutating action commands (`plan`, `take`, `draftItem`) unwrapped., task 5 (entry 22): - `tests/govkit/install.test.mjs` was left unchanged because it already uses `inRepo` everywhere, which now copies the cached pristine template per process., task 8 (entry 30): The delivery-review finding named complete-merge.test.mjs; per the packet's worker procedure I ran only the task's Proof file (delivery-gates.test.mjs) and did not run complete-merge.test.mjs. The corrected order was checked against `changeLines` in govkit/bin/lib/complete-core.mjs., task 9 (entry 25): No. The other two edited files were not run as test files per the worker proof rule; their syntax was checked with `node --check` and they are left to the delivery project check., task 10 (entry 26): No. The other two edited files were not run as test files per the worker proof rule; their syntax was checked with `node --check` and they are left to the delivery project check.
- Open or note findings in the evidence: 4.1 [note] Task 1.5's action-shared caching covers the self-contained `started` builder; a later task adopting it should use it on fresh repositories and keep direct draft edits after the copy. · evidence: `tests/govkit/action-shared.mjs` · touches: delivery
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 282.9 s
    Time: 282.9 s in the run, against 360 s at growing; 1141 tests
    Test files over 150 s: none
- Proof lines: task 1 e9ffd5f66986; task 2 ea9c923b89d7; task 3 ac21e42518ed; task 4 4bd0bc4dd21f; task 5 9be42a6aeda3; task 6 e50f1baaf898; task 7 e9ffd5f66986; task 8 b9bbc4240038; task 9 7ee99f51cf73; task 10 c465faea8287
- Inputs: version 1 · project 0a917979fd551e3aebf94bf461c841b82a3e116380775399e23885c0e8053a32 · proof 1 dd380251556ecf356eb46cf72c91ad02cde2eb3366395fe7b59064da813938f8 · proof 2 0df8a2203b31823e0241bda6708a27e711b0e601c556d4304839347c3988e1a6 · proof 3 589cc53882a7402c963cd83de77fb48eb2a504685ea176c4e61106134d2ef340 · proof 4 6f889692702dc6f4eb64fff2ae5ac13567cf817703a19a4386ba2bfdb38ad334 · proof 5 1c2d8ae8202f57435ab6230ac2c3d27966d8b679b6259d4ad47e38dcb0252e6b · proof 6 01d50f81279937410984af028c019093a01bf1663f0d79bd964d5e14bc4d75c0 · proof 7 dd380251556ecf356eb46cf72c91ad02cde2eb3366395fe7b59064da813938f8 · proof 8 7d73a8f8433eab1e4f092b98b902b5e067e82a31d83550e24129cc260f7ba0e9 · proof 9 65b398c80e8e506a601988e4f53ed353bc476b6ef88597658f36e92404b8d47b · proof 10 ebc5a4edaeab85f0542d283a3ec8b68043ab75aca41ae3e9a40015c8facdef58
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed
- Checked on: code a2926ccc89843a941859648626422e187754aef4 · default branch 25d06ce74257e961316eefafa72218f543d1d238 · project check passed
flags: differs from the task, task 1; differs from the task, task 5; differs from the task, task 8; differs from the task, task 9; differs from the task, task 10

## What was read and what the check flagged?
Read the mechanical check at `36a2aeeae`, `plans/fast-test-suite-under-2m/plan.md`, evidence entry 30, the diff `7a5a44726..36a2aeeae` (`tests/govkit/complete-merge.test.mjs`), and the changed files list. The check flagged `differs from the task` on tasks 1, 5, 8, 9, and 10; the new flag on task 8 (entry 30) is benign because the worker followed the proof rule and the delivery project check ran `complete-merge.test.mjs` and passed (`282.9 s`, `1,141` tests, `0` files over `150 s`). All 10 task proofs passed.

## Is each task delivered as planned?
Task 8's 2-line fix in `tests/govkit/complete-merge.test.mjs:363-365` updates the expected `deliveredLines` order to `added R3`, `changed R1`, `removed R2`, `items delivered: alpha`, resolving entry 28's assertion failure. Task 8's proof (`delivery-gates.test.mjs`, 21/21 passed) and the full project check (`282.9 s`, 1,141 tests, 0 failures) both pass. Tasks 1–7, 9, and 10 are unchanged since entry 28.

## Did anything unplanned change?
No. The only diff since entry 28 (`7a5a44726..36a2aeeae`) is 2 lines in `tests/govkit/complete-merge.test.mjs`, inside Task 8's write scope (`Changed outside all task write scopes: none`).

## Was every action taken covered by an approval?
None taken. Evidence entry 30 reports `Actions that needed a yes: none`, matching Task 8's `Actions: none` and the plan's `Actions that need a yes: none`. Earlier tasks are unchanged since entry 28.

## Were the planned tests and documents made?
`tests/govkit/complete-merge.test.mjs` now passes in the full project check (`282.9 s`, 1,141 tests, 0 failures) with the corrected `deliveredLines` order matching `changeLines` in `govkit/bin/lib/complete-core.mjs`. All other planned tests and `tests/TESTING.md` are unchanged since entry 28.

## Is each scenario shown by evidence?
unchanged since entry 28

## What could be improved
none

## Findings
none

---

entry: 32
kind: owner-answer
record: plan-ledger
plan: fast-test-suite-under-2m
action: planning
route: delivery corrected
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: I just want you to complete this change. You need to make it happen now.
base: 594fe80ea
summary: the owner's words on the route delivery corrected, which needed none

> Any section may be answered "not applicable: <why>".

## Rounds answered
- none: the route needed no owner, so no round is answered

---

entry: 33
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 977e80918
summary: Verified Task 1 already satisfied in the worktree: pristine per-process inRepo template copying, plain-data built builders, and isolation/cleanup proofs all pass.
task: 1
outcome: done
worker: tasks-20261215044753 · deepseek/deepseek-flash


## Done
No new edits were needed: the worktree at base 977e80918 already carries Task 1's implementation from earlier execution evidence.
- `tests/govkit/fixtures.mjs`: `inRepo` lazily builds one pristine one-commit `main` template repository per test process, copies it with `cpSync` (full copy), removes each case copy with `rmSync` even on failure, and removes the template on process exit (with signal handling and a `templateFolders` export for tests).
- `tests/govkit/flow.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/action-shared.mjs`: shared plain-data `built` builders (`seededIntent`, `openAndPlan`, `planned`, `reviewed`, `executed`, `delivered`, `planSimple`, `toCompletion`, `readyReviewed`/`readyCompletion`, hand `reviewed`/`deliveredAt`, action `started`).
- `tests/govkit/built.test.mjs`: covers per-case `inRepo` isolation and cleanup after success and failure, child-process cleanup of the cached template on exit and failure, and skipping redundant `pristine()` checks on fresh copies while modified copies still trigger them.

## Proof observed
`node --test tests/govkit/built.test.mjs`: 7 tests, 7 passed, 0 failed (passed).

## Differs from the task
No. Existing work already satisfies the task; no further changes were made.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 34
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 977e80918
summary: Verified Task 3 already satisfied in the worktree: pure hand-over decision/packet tests call hand-core directly and real-git cases use cached built templates; hand-rereview proof passes.
task: 3
outcome: done
worker: tasks-20261215044753 · deepseek/deepseek-flash


## Done
No new edits were needed: the worktree at base 977e80918 already carries Task 3's implementation from earlier execution evidence.
- `tests/govkit/hand-packets.test.mjs`: pure packet composition, split, size, and format tests call `hand-core.mjs` directly (`researchPacket`, `tasksPacket`, `loopPacket`, `loopInputsOf`, `splitPacket`, `sizeOf`, `fence`, `normalResult`, `numbersOf`); remaining real-git cases run on cached `begin`, `planned`, `reviewed`, `yesToPlan` and `atomicAtWork` templates.
- `tests/govkit/hand-return.test.mjs`: pure result parsing, expected time, close decision, pinned snapshot and timer math tests call `hand-core.mjs` directly; fake-`paseo`/service hand-flow tests use real-git fixtures and cached `begin`/`planned`/`reviewed`/`atWork` stage templates.
- `tests/govkit/hand-rereview.test.mjs`: pure rereview packet diff, finding, cost, meaning, atomic lifecycle and timing-decision tests call `hand-core.mjs`/`action.mjs` directly; real-git rereview lifecycle cases use cached `inRepo` and `built` stage templates (`readyToWrite`, `deliverable`, `reviewed`, `deliveredAt`, `started`).

## Proof observed
`node --test tests/govkit/hand-rereview.test.mjs`: 19 tests, 19 passed, 0 failed (passed).

## Differs from the task
No. Existing work already satisfies the task; no further changes were made.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 35
kind: evidence
record: plan-ledger
plan: fast-test-suite-under-2m
action: execute
route: delivered
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: 977e80918
summary: Verified Task 6 already satisfied in the worktree: tests/TESTING.md matches govkit.yaml limits, treats the 2026-12-06 rationale as historical, and documents pristine inRepo template copying.
task: 6
outcome: done
worker: tasks-20261215044753 · deepseek/deepseek-flash


## Done
No new edits were needed: `tests/TESTING.md` at base 977e80918 already satisfies Task 6.
- `tests/TESTING.md` (reader: contributors and agents running or editing tests; point: project testing policy and context) states the `govkit.yaml` limits: 150 s per test file (`check.file_limit`), 360 s expected everyday run (`check.timeout`), and 1,440 s hang ceiling; it contains no stale `60 s / 180 s / 720 s` figures or `deliver.test.mjs` 60.8 s exception.
- The 2026-12-06 level rationale is marked historical and not the current limits.
- Under Growing, "Fresh repositories are copied" documents the per-process cached pristine one-commit `main` repository copied by `inRepo`, with per-case removal on success or failure and template removal on process exit, resolving follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs`: 3 tests, 3 passed, 0 failed (passed).

## Differs from the task
No. Existing work already satisfies the task; no further changes were made.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 36
kind: delivery-review
record: plan-ledger
plan: fast-test-suite-under-2m
action: delivery-review
route: passed
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: none needed
base: e65e34c87
summary: Short in-context delivery re-check passed with 0 open findings; Tasks 1, 3, and 6 evidence refreshed with 0 code changes since fresh review (entry 31) and reused passing check run 0008-b8de713b (282.9 s, 1,141 tests, 0 failures).
reviewer: same context · model unknown



## Proofs run
- task 1 · `node --test tests/govkit/built.test.mjs` · exit 0 · 3.1 s
    # Subtest: a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
    ok 7 - a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
      ---
      duration_ms: 389.241705
      type: 'test'
      ...
    1..7
    # tests 7
    # suites 0
    # pass 7
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 3068.556259
- task 2 · `node --test tests/govkit/delivery-results.test.mjs` · exit 0 · 13 s
    # Subtest: timing: measured warnings with the same cause are grouped with every measurement
    ok 30 - timing: measured warnings with the same cause are grouped with every measurement
      ---
      duration_ms: 0.510242
      type: 'test'
      ...
    1..30
    # tests 30
    # suites 0
    # pass 30
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 12960.053123
- task 3 · `node --test tests/govkit/hand-rereview.test.mjs` · exit 0 · 28.4 s
    # Subtest: pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
    ok 19 - pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line
      ---
      duration_ms: 0.713124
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
    # duration_ms 28312.209232
- task 4 · `node --test tests/govkit/record.test.mjs` · exit 0 · 9 s
    # Subtest: pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty
    ok 33 - pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty
      ---
      duration_ms: 0.795404
      type: 'test'
      ...
    1..33
    # tests 33
    # suites 0
    # pass 33
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8934.182735
- task 5 · `node --test tests/govkit/install.test.mjs` · exit 0 · 29.6 s
        1..4
    ok 4 - the visible notice, the commit hooks line and the check notice
      ---
      duration_ms: 6644.091204
      type: 'suite'
      ...
    1..4
    # tests 20
    # suites 4
    # pass 20
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 29569.358692
- task 6 · `node --test tests/govkit/code-boundaries.test.mjs` · exit 0 · 0.2 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 3 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 28.079558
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
    # duration_ms 130.202051
- task 7 · `node --test tests/govkit/built.test.mjs` · exit 0 · 3 s
    # Subtest: a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
    ok 7 - a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine
      ---
      duration_ms: 394.291373
      type: 'test'
      ...
    1..7
    # tests 7
    # suites 0
    # pass 7
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2930.011482
- task 8 · `node --test tests/govkit/delivery-gates.test.mjs` · exit 0 · 44.7 s
    # Subtest: coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
    ok 21 - coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour
      ---
      duration_ms: 4111.770634
      type: 'test'
      ...
    1..21
    # tests 21
    # suites 0
    # pass 21
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 44694.777939
- task 9 · `node --test tests/govkit/hand-packets.test.mjs` · exit 0 · 48.5 s
    # Subtest: pure packet format helpers: fences outgrow inner backticks, results unwrap, and position lists parse
    ok 48 - pure packet format helpers: fences outgrow inner backticks, results unwrap, and position lists parse
      ---
      duration_ms: 0.535323
      type: 'test'
      ...
    1..48
    # tests 48
    # suites 0
    # pass 48
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 48429.207867
- task 10 · `node --test tests/govkit/action-corrections.test.mjs` · exit 0 · 50.4 s
    # Subtest: pure: withoutRouteLines drops route-filled headers and changedDraftKeys/routeCheckGate compare plain draft facts
    ok 39 - pure: withoutRouteLines drops route-filled headers and changedDraftKeys/routeCheckGate compare plain draft facts
      ---
      duration_ms: 0.580403
      type: 'test'
      ...
    1..39
    # tests 39
    # suites 0
    # pass 39
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 50325.779481

## Mechanical check
- Size: 23 files changed, +534 -666 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: tests/govkit/install.test.mjs, tests/TESTING.md
- Evidence that differs from the task: task 1 (entry 4): - Task 1.2–1.5 share one limitation: existing `built` detects changes only through git refs/status, so wrapping commands tests interleave with direct `.govkit` draft/session edits could copy a stale state. Added only self-contained plain-data builders (`planSimple`, `readyReviewed`, hand `reviewed`/`deliveredAt`, action `started`) and left mutating action commands (`plan`, `take`, `draftItem`) unwrapped., task 5 (entry 22): - `tests/govkit/install.test.mjs` was left unchanged because it already uses `inRepo` everywhere, which now copies the cached pristine template per process., task 8 (entry 30): The delivery-review finding named complete-merge.test.mjs; per the packet's worker procedure I ran only the task's Proof file (delivery-gates.test.mjs) and did not run complete-merge.test.mjs. The corrected order was checked against `changeLines` in govkit/bin/lib/complete-core.mjs., task 9 (entry 25): No. The other two edited files were not run as test files per the worker proof rule; their syntax was checked with `node --check` and they are left to the delivery project check., task 10 (entry 26): No. The other two edited files were not run as test files per the worker proof rule; their syntax was checked with `node --check` and they are left to the delivery project check.
- Open or note findings in the evidence: 4.1 [note] Task 1.5's action-shared caching covers the self-contained `started` builder; a later task adopting it should use it on fresh repositories and keep direct draft edits after the copy. · evidence: `tests/govkit/action-shared.mjs` · touches: delivery
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 282.9 s
    Time: 282.9 s in the run, against 360 s at growing; 1141 tests
    Test files over 150 s: none
- Proof lines: task 1 e9ffd5f66986; task 2 ea9c923b89d7; task 3 ac21e42518ed; task 4 4bd0bc4dd21f; task 5 9be42a6aeda3; task 6 e50f1baaf898; task 7 e9ffd5f66986; task 8 b9bbc4240038; task 9 7ee99f51cf73; task 10 c465faea8287
- Inputs: version 1 · project 0a917979fd551e3aebf94bf461c841b82a3e116380775399e23885c0e8053a32 · proof 1 dd380251556ecf356eb46cf72c91ad02cde2eb3366395fe7b59064da813938f8 · proof 2 0df8a2203b31823e0241bda6708a27e711b0e601c556d4304839347c3988e1a6 · proof 3 589cc53882a7402c963cd83de77fb48eb2a504685ea176c4e61106134d2ef340 · proof 4 6f889692702dc6f4eb64fff2ae5ac13567cf817703a19a4386ba2bfdb38ad334 · proof 5 1c2d8ae8202f57435ab6230ac2c3d27966d8b679b6259d4ad47e38dcb0252e6b · proof 6 01d50f81279937410984af028c019093a01bf1663f0d79bd964d5e14bc4d75c0 · proof 7 dd380251556ecf356eb46cf72c91ad02cde2eb3366395fe7b59064da813938f8 · proof 8 7d73a8f8433eab1e4f092b98b902b5e067e82a31d83550e24129cc260f7ba0e9 · proof 9 65b398c80e8e506a601988e4f53ed353bc476b6ef88597658f36e92404b8d47b · proof 10 ebc5a4edaeab85f0542d283a3ec8b68043ab75aca41ae3e9a40015c8facdef58
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed
- Checked on: code a2926ccc89843a941859648626422e187754aef4 · default branch 25d06ce74257e961316eefafa72218f543d1d238 · project check passed
flags: differs from the task, task 1; differs from the task, task 5; differs from the task, task 8; differs from the task, task 9; differs from the task, task 10

## What was corrected
Refreshed current-round evidence entries for Tasks 1, 3, and 6 (at base `977e80918`, committed at `e65e34c87`) to satisfy the `evidence-stale` guard after the plan revision at `2a8fd473b`; 0 code files changed since the fresh delivery review (entry 31 at `36a2aeeae`).

## Checked against
Commit `e65e34c87`, fresh delivery review entry 31 (`36a2aeeae`), and reused passing mechanical check `run 0008-b8de713b` (all 10 task proofs passed; full project check passed in 282.9 s, 1,141 tests, 0 failures).

## Findings
none

---

entry: 37
kind: completion
record: plan-ledger
plan: fast-test-suite-under-2m
action: completion
route: accepted
date: 2026-12-15
session: 65ad9f1c-3cea-4688-9065-b791f6d95033
authority: Yes
base: 614bccc95
summary: accepted: Speed up the full `tests/govkit/*.test.mjs` project check from ~327–361 s wall time (962 s file-time sum across 1,146 tests) to under 120 s (and as cl
outcome: accepted


## Scenarios
not applicable: `fast-test-suite-under-2m` changes no requirements or scenarios.

## Waived
none

## Follow-ups raised
- `ensure-planners-use-govkit-hand-unit-res-20261215` (target: research, status: open)
- `design-a-fast-slow-test-lane-split-and-p-20261215` (target: review, status: open)
- `do-not-mark-unchanged-earlier-tasks-evid-20261215` (target: review, status: open)

## Not accepted
none

## Integrated
- Merged: 614bccc95 (change/fast-test-suite-under-2m) into main
- Requirements: no change
- Items delivered: fast-test-suite-under-2m
