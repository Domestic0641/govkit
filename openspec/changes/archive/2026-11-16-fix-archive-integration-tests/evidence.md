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

Run alone: 14 tests pass, file 24 s (was 147 s) on the loaded host; longest test ~3 s. Levers: shared template, `sh` stand-ins for `git`/`paseo`, in-process `cleanupBranches` for most cases, the two long tests split into named tests. The original is `git show 6056ba675:tests/branch-cleanup.test.mjs`.

## 3.2 default-branch-integration rebuild

Run alone: 17 tests pass, file 25 s (was 154 s) on the loaded host; longest test 6.6 s. Levers: template copies, shell `git`/`gh`/`paseo` stand-ins, the 100 s test split into six named tests on fresh fixtures (idempotence/drift/policy; conflict and default race; released cleanup journeys; push read-back; imported default and hidden paths; active source and enhancement; startup protection). Template fix found on the way: a copied index has stale file times, so `gitFixture` refreshes it (`update-index --refresh`) or the command's caller-state check sees a changed index. Changes of intent: the success-only teardown of recoverable worktrees is gone (the fixture copy is always removed by `t.after`); the later "default-unrelated is preserved" assertion after the enhancement merge is covered where the default is advanced (imported test).

## 3.3 openspec-archive-rehearsal rebuild

Run alone: 42 tests pass, file 70 s (93.6 s for the 49 tests measured just before on the same host, 159 s in the loaded task 0.1 profile); longest test 6.1 s. Levers: Decision 3 merges (see `evidence/claims.md`); AE-7 deleted as a duplicate of `integration-check` AE-3 after confirming `rehearse()` passes `ref` and `tree` to `runCheck` (rehearsal.mjs:465). No template: the file's fixtures have no remote.

## 3.4 transaction and 3.5 fallback

Transaction file 5.9 s (was 39.5 s). The rehearsal file was 70 s after the merges (over the 60 s default), so Decision 6 was applied; the first split made two files of 41 s and 35 s, and later splits (6.1, 6.2) left the final 22-file layout, listed in `evidence/claims.md` "Final file layout" and timed in `evidence/timings.md`. All new files import `git-isolation` first. No defect found in scope. No `TEST_LIMITS` entry.

## 4.1 Unpause

Removed the four files from `PAUSED_TEST_FILES` (five remain); added each of the 22 files of the final layout (the four originals and the 18 split from them) as `medium` in `TEST_SIZES` and to `INTEGRATION_TEST_FILES`. `TEST_LIMITS` unchanged (`git diff` shows no change). `node scripts/test-rules.mjs --check`: "static check passed". The bracket-path test in `default-branch-integration` used `git clone`, which the clone rule rejects, so it now uses the template.

## 5.1 Documentation

`docs/testing.md`: paused table lists five files; intro names the four that came back; the coverage-gap paragraph names the remaining areas; the "stay unrun" sentence now allows the owning part to time a file once; the Measurements pointer names `evidence/profile.md`; "Git fixtures" describes `tests/support/git-template.mjs` and its two users; the "Direct integration and cleanup" paragraph notes template copies and shell stand-ins; the rehearsal row drops "historical replay uses disposable external clones", states the split and points to `integration-check` for the clone claim.

## 6.1 Lane run

First lane run failed: the runner's per-test timeout also covers a whole file, and three files took 20 s. They were split by test into 13 files (about 12 s or less each; same 17 + 14 + 42 + 4 tests). Second run: 161 tests, 159 pass, 0 fail, 2 skipped; lane 60 s of 300 s. Per-file times: `evidence/timings.md`. The ~40 s lane guidance is missed (see there).

## 6.2 Pre-integration check and final layout

Two `./osgk integration-check run` attempts failed ("the test suite failed") on a loaded host (load average about 6 from other sessions): files of 10-12 s alone exceeded the 20 s whole-file timeout. A first, unsaved `node scripts/pre-integration-check.mjs` run also failed once without a visible cause (tail only); later runs of that script passed three times. The cause of that first failure was never found; it is carried as a risk (below). Fix: split the files again so each is 7.5 s or less alone (see `evidence/timings.md`, `evidence/claims.md` "Final file layout").

Declared check on the final tree: see "Final check" below, recorded after the `evidence/` files were final.

## 6.3 Review round 1 corrections (CR1, CR3, CR4)

- CR1: `evidence/timings.md` now lists all 22 files from a fresh lane run (`evidence/lane-final.log`): summed file time 133.5 s against the 100 s target, and per group cleanup 17.7 s (guidance 20), integration 22.7 s (25), rehearsal 86.5 s (40), transaction 6.6 s (15). The rehearsal group and the total miss; the lane took 56.4 s against about 40 s. Misses go to Human Acceptance. The earlier check log `evidence/integration-check-final.log` kept only the output tail and the superseded 16-file layout, so it was removed.
- CR2: owner decision "a" (findings.md): the 22-file layout stays as the Decision 6 fallback; the runner's file-timeout defect is captured separately.
- CR3: `docs/testing.md` names all six template users (three `branch-cleanup*` and three `default-branch-integration*` files) and their support fixtures.
- CR4: 3.4 and 4.1 above now describe the 22-file layout; the `/tmp` reference is gone.

Risks and limitations: timings depend on host load. The 100 s summed-file target and the about 40 s lane guidance are missed. A first, unsaved `node scripts/pre-integration-check.mjs` run failed once and the cause is unexplained; later runs and the final check passed, but an intermittent failure is not excluded.

## Final check

`./osgk integration-check run` on the staged corrections (tree before the final edit of this record; `lane-final.log` trailing whitespace was stripped first, then the check was rerun):

```
pre-integration check: pass
tree: 03de06aa88fe788c8d56b4b2c92e2de13bc41e4a
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 70848ms
```

`openspec validate fix-archive-integration-tests --strict`: valid. Only this record changed after the check. Rewrite reconciliation: the revised `docs/testing.md` sentences and the new `timings.md` text were reread for meaning against the evidence; no meaning changed.

## CR5 rework

Rehearsal tests rebuilt (15 files to 12; only AE-7 deleted). Measured with `./osgk-test --integration`: total 98.4 s (target about 100 s, met), rehearsal group 53.6 s (guidance 40 s), lane 43.0 s (guidance about 40 s). The owner waived the group and lane guidance; they are recorded as waived, not passed (`evidence/timings.md`).

pre-integration check (`./osgk integration-check run` after the rework): pass, exit 0, mode=full, lane 44.4 s of 300 s budget, base 3cbdd96e6bea993e274ce614b26f0f15cdd75e9c.

CR6: the earlier `03de06aa` block above predates the CR5 changes. The check was rerun on the final tree (commit after the `timings.md` waiver-source citation; the first attempt on the uncommitted edit failed with `dirty-checkout` and ran no tests). Full result block:

```
pre-integration check: pass
tree: 5492a67d1cf1b266ee98f20c700915babe4ea186
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 45918ms
```

Lane 46.2 s of 300 s budget, mode=full. Only this record changed after the check.

## Completion: practice archive and pre-archive gate

- Accepted checkpoint A `d0e08b9cd`; qualified target T `e0bc7ef2f` (`main`).
- Roadmap Item 3a Status edit was prepared (entry file sha256 `b43a04fc…`), and
  the first practice archive with `--roadmap-file` returned `merge-conflict`
  on `roadmaps/test-suite-standards/roadmap.md` only, class `judgment`: the
  branch's roadmap predates T's roadmap correction. The file was restored to
  its exact entry bytes (sha256 verified). The rerun without `--roadmap-file`
  passed. The Item 3a Done Status entry is not in C; it is material Roadmap
  Develop input (step 8).
- Practice archive (four `--preserved-evidence` logs): `passed`;
  `specCombination` passed with no touched-spec comparisons (`skip_specs`).
  Whitespace: 24 findings, all `preserved-evidence` (raw captured test output
  `hint: ` lines in `lane-after.log`, `lane-baseline.log`, `lane-final.log`,
  `pre-integration-check.log`), source and destination blobs identical.
- Pre-integration check: pass, tree `74fefe71b74af4a937445b85bb24ff7652b58ad0`
  (T commit `e0bc7ef2f`; declaration from T, digest `8064a6c3…`; exit 0,
  49042 ms).

## Completion: archive and links

- Real archive: `openspec-native archive --json --yes` succeeded once;
  archived as `2026-11-16-fix-archive-integration-tests`, `specsUpdated:
  false` (`skip_specs: true`, no accepted-spec changes). No warnings.
- `--compare-synced` against the saved passing rehearsal: `passed`. The active
  change no longer exists.
- Link rewrites: the change's own Markdown has no repository-relative links to
  rewrite. Two incoming path references to `evidence/profile.md` now point at
  the archive: `docs/testing.md` (also drops "which moves to the archive with
  the change") and the comment in `tests/support/git-template.mjs`.
- Roadmap: the Item 3a Done Status entry is **not** in C (merge-conflict with
  T's corrected roadmap, recorded above). Roadmap Develop input: Item 3a in
  `roadmaps/test-suite-standards/roadmap.md` at T is `Proposed.`; set it to
  `Done; [fix-archive-integration-tests](../../openspec/changes/archive/2026-11-16-fix-archive-integration-tests/).`
  Owner context: the runner file-timeout defect (`scripts/test-rules.mjs:187`)
  belongs to Item 3c through a separate Improvement Capture.
- Time-result limits: the rehearsal-group (53.6 s vs 40 s) and lane (43.0 s vs
  40 s) guidance were waived by the owner (Round 3), not passed.

## Completion: pre-integration check on the integrated tree

- X (step 5 checked tree): `74fefe71b74af4a937445b85bb24ff7652b58ad0`.
- T: `e0bc7ef2f3b567666df6b0b02f5ea6d2f1ad4f3a`. C before this record:
  `23bd3014a44c01b5e58821c56d92d32a614b00d3`.
- I (conflict-free `git merge-tree --write-tree T C`):
  `bb94329ab49c0faa46a0ccc1606cb96da60058a1`, checked through a throwaway
  two-parent commit with no ref.
- `./osgk integration-check run`: `pre-integration check: pass`; declaration
  digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`
  (the same on T and C; the declaration is unchanged); command
  `node scripts/pre-integration-check.mjs`; exit 0; 50119 ms; lane 45.8 s of
  300 s. Only this record changed after the check.
