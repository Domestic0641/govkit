# Evidence

## Task 1.1: guard the `touched` call site

`git diff` on `.openspec-kit/bin/openspec-archive-rehearsal.mjs`: the
`node:fs` import gains `existsSync`, and the `touched` assignment is guarded
by `existsSync(changeSpecs)`. `files()` and `compareSynced` are unchanged.

## Task 2.1: regression test (Automated Evidence 1)

New case `skip_specs change without a specs folder rehearses to passed` in
`tests/openspec-archive-rehearsal.test.mjs`. The fixture needed no extra
artifacts beyond removing `specs/` and writing `skip_specs: true`.

- Without the fix (tool restored from `HEAD`): `node --test
  --test-name-pattern='skip_specs change without'` fails with
  `setup-failed`, `ENOENT … canary-change/specs`.
- With the fix: the case passes. It asserts status `passed`, empty
  `specCombination.comparisons`, and an unchanged repository snapshot.

## Task 3.1: no regressions and real no-spec change (Automated Evidence 2 and 3)

- `node --test tests/openspec-archive-rehearsal.test.mjs`: 40 pass, 0 fail.
- Full inventory (`ALL_TEST_FILES` from `scripts/test-inventory.mjs`, one
  `node --test` run): 308 tests, 305 pass, 2 skipped, 1 fail. The one failure
  is the file-level load of `tests/agent-action-runtime.test.mjs`:
  `ERR_MODULE_NOT_FOUND: Cannot find package '@earendil-works/pi-coding-agent'`.
  The worktree has no `node_modules`, so the devDependency is not installed.
  It is independent of this change (that test does not use the rehearsal
  tool; rerunning it alone fails identically). **Limitation:** that file is
  unexercised here. Installing packages is outside the approved envelope, so
  it was not installed.
- `openspec validate fix-rehearsal-without-spec-deltas --strict`: valid.
  `git diff --check`: clean.
- Real no-spec change, run at `940d8dc8`:
  `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change fix-rehearsal-without-spec-deltas --target-ref main --json`
  → `status: passed`. At Plan Review round 1 the same command returned
  `setup-failed` (`ENOENT … specs`).
