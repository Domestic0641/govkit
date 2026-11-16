# Evidence

## 0.1 Profile

- Claim: every test in the four files has a time; the set-up share is measured; one lane
  baseline is recorded.
- Observation: each file run once with `node --import ./tests/support/git-isolation.mjs
  --test <file>` (4 + 11 + 49 + 4 tests, all passed); `./osgk-test --integration` lane:
  12.7 s of 300 s budget.
- Result: `evidence/profile.md`, `evidence/lane-baseline.log`. Set-up is under 1% of the
  Git files; the cost is the Node `git`/`gh`/`paseo` stand-ins (3-5 times slower than a
  `sh` stand-in) and, in the transaction file, a `find` over `~/.local`.
- Limitation: the four files ran at the same time on a loaded 4-core host, so absolute
  times are inflated; the set-up share comes from throwaway timing scripts outside the
  repository (nothing committed).

## 1.1 Claims inventory

- Claim: every `test(` in the four files has a row in `evidence/claims.md`.
- Check: a script matched each `test(` line to a row: 4 + 9 + 37 + 4 = 54 rows, none missing
  (loops count once; they generate 11 and 49 tests at run time).
- Planned deletions and merges are listed per row; AE-7 is planned for deletion.

## 2.1 Git template

`tests/support/git-template.mjs` added (lazy once-per-process build with `git init` and push, copy per test, `insteadOf` section renamed after copy, `checkout()` by `init` plus `fetch`, shell `git` stand-in). Check: the last test in `tests/branch-cleanup.test.mjs` shows a copy pushes only to its own remote.

## 3.1 branch-cleanup rebuild

Run alone: 14 tests pass, file 24 s (was 147 s) on the loaded host; longest test ~3 s. Levers: shared template, `sh` stand-ins for `git`/`paseo`, in-process `cleanupBranches` for most cases, the two long tests split into named tests. Original kept at `/tmp/prof/branch-cleanup.orig.mjs` (not committed; `git show HEAD:tests/branch-cleanup.test.mjs` is the original).

## 3.2 default-branch-integration rebuild

Run alone: 17 tests pass, file 25 s (was 154 s) on the loaded host; longest test 6.6 s. Levers: template copies, shell `git`/`gh`/`paseo` stand-ins, the 100 s test split into six named tests on fresh fixtures (idempotence/drift/policy; conflict and default race; released cleanup journeys; push read-back; imported default and hidden paths; active source and enhancement; startup protection). Template fix found on the way: a copied index has stale file times, so `gitFixture` refreshes it (`update-index --refresh`) or the command's caller-state check sees a changed index. Changes of intent: the success-only teardown of recoverable worktrees is gone (the fixture copy is always removed by `t.after`); the later "default-unrelated is preserved" assertion after the enhancement merge is covered where the default is advanced (imported test).

## 3.3 openspec-archive-rehearsal rebuild

Run alone: 42 tests pass, file 70 s (93.6 s for the 49 tests measured just before on the same host, 159 s in the loaded task 0.1 profile); longest test 6.1 s. Levers: Decision 3 merges (see `evidence/claims.md`); AE-7 deleted as a duplicate of `integration-check` AE-3 after confirming `rehearse()` passes `ref` and `tree` to `runCheck` (rehearsal.mjs:465). No template: the file's fixtures have no remote.

## 3.4 transaction and 3.5 fallback

Transaction file 5.9 s (was 39.5 s). The rehearsal file was 70 s after the merges (over the 60 s default), so Decision 6 was applied: split into two files of 41 s and 35 s with shared fixtures in `tests/support/rehearsal-fixture.mjs`. All new files import `git-isolation` first. No defect found in scope. No `TEST_LIMITS` entry.

## 4.1 Unpause

Removed the four files from `PAUSED_TEST_FILES` (five remain); added the five files (the four plus `openspec-archive-rehearsal-roadmap-evidence`) as `medium` in `TEST_SIZES` and the new file to `INTEGRATION_TEST_FILES`. `TEST_LIMITS` unchanged (`git diff` shows no change). `node scripts/test-rules.mjs --check`: "static check passed". The bracket-path test in `default-branch-integration` used `git clone`, which the clone rule rejects, so it now uses the template.

## 5.1 Documentation

`docs/testing.md`: paused table lists five files; intro names the four that came back; the coverage-gap paragraph names the remaining areas; the "stay unrun" sentence now allows the owning part to time a file once; the Measurements pointer names `evidence/profile.md`; "Git fixtures" describes `tests/support/git-template.mjs` and its two users; the "Direct integration and cleanup" paragraph notes template copies and shell stand-ins; the rehearsal row drops "historical replay uses disposable external clones", states the split and points to `integration-check` for the clone claim.

## 6.1 Lane run

First lane run failed: the runner's per-test timeout also covers a whole file, and three files took 20 s. They were split by test into 13 files (about 12 s or less each; same 17 + 14 + 42 + 4 tests). Second run: 161 tests, 159 pass, 0 fail, 2 skipped; lane 60 s of 300 s. Per-file times: `evidence/timings.md`. The ~40 s lane guidance is missed (see there).

## 6.2 Pre-integration check and final layout

Two `./osgk integration-check run` attempts failed ("the test suite failed") on a loaded host (load average about 6 from other sessions): files of 10-12 s alone exceeded the 20 s whole-file timeout. A first, unsaved `node scripts/pre-integration-check.mjs` run also failed once without a visible cause (tail only); later runs of that script passed three times. Fix: split the files again so each is 7.5 s or less alone (see `evidence/timings.md`, `evidence/claims.md` "Final file layout").

Final: `./osgk integration-check run` on the committed tree (HEAD before this record) printed `pre-integration check: pass`, `mode=full base=3cbdd96e6bea993e274ce614b26f0f15cdd75e9c`, lane 57.6 s of 300 s (`evidence/integration-check-final.log`). `openspec validate fix-archive-integration-tests --strict`: valid.

Limitations: timings depend on host load; the ~40 s lane guidance and the 100 s summed-file target are missed in parallel lane timing (see `evidence/timings.md`) and go to Human Acceptance. Possible intermittent failure at lower margins is not excluded.
