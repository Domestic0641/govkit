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
