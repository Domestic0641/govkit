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
- [open] Openness is rated `low` because Research `#298` settled the design, which violates `govkit/rules/ratings.md` ("Rate the problem as the owner brings it ... Choosing an answer does not lower it"); the item allows several distinct optimization approaches, so Openness must be at least `middle` (triggering open-problem review checks under `review` R2) · evidence: plan header `Openness: low`, `Simpler alternatives considered`, `Decisions`, and `govkit/rules/ratings.md:25-28` · touches: meaning
- [open] `Parts affected`, `What changes where`, and `Decisions` do not match the tasks: `tests/govkit/built.test.mjs` is written by Task 1.6 but omitted from `Parts affected`/`What changes where`, while splitting `tests/govkit/complete-merge.test.mjs` is included in `Parts affected`/`What changes where`/`Decisions`/`Risks and assumptions` but omitted from Task 5 `Write:`, Task 5.1, and `Tests` (where `tests/TESTING.md` Cost review requires naming any new >20 s test file) · evidence: plan `Parts affected`, `Decisions`, `Tests`, Task 1 `Write:`, Task 5 `Write:` and `5.1`, `tests/TESTING.md:76-77` · touches: meaning
- [open] Tasks 2, 3, 4, and 5 use multi-file mini-suites as their `Proof:` commands (3–7 slow test files per proof, currently 136–283 s file-time sums), violating the plan-review rule that each proof is one named test or short check rather than a suite or long job · evidence: plan Tasks 2–5 `Proof:` lines and Research `#298` per-file timing table · touches: tasks
- [open] `Decisions` ("three measured passes") and Task 6.2 (measuring suite wall time and comparing `--test-concurrency=4` before editing `govkit.yaml`) require full-suite runs that workers and planners are barred from executing (`worker` card, `test-operations` standard, `tests/TESTING.md`), Task 6's proof does not verify those measurements, and hardcoding `--test-concurrency=4` in `govkit.yaml` also alters CI (`.github/workflows/check.yml:28-30`, Node 20.11, untested in Research `#298`) · evidence: plan `Decisions`, Task 6.2 and `Proof:`, `.github/workflows/check.yml:28-30`, `tests/TESTING.md:32-36` · touches: meaning
- [note] Follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215` is taken up in the plan and Task 6.1 but was not listed in item `fast-test-suite-under-2m`'s `Follow-ups taken up`; surface this added follow-up explicitly in the owner's plan-approval ask.
- [note] Task 1.6 should verify both per-case `inRepo` cleanup (including on failure) and process-exit cleanup of the cached pristine template repo using the child-process pattern in `tests/govkit/built.test.mjs:69-80` to satisfy the Testing standard's mechanical Cleanup rule.
- [note] Task 2.3 names `commandsOf` under `deliver-core.mjs`, whereas `commandsOf` is exported from `govkit/bin/lib/proof-results.mjs`; add `proof-results.mjs` to Task 2 `Read:` if converting `commandsOf` subtests.
