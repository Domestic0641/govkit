# Real-runner proof (E2), 2026-11-16

Temporary files `tests/tmp-medium-long.test.mjs` (medium; three 8 s tests), `tests/tmp-small-slow.test.mjs` (small; one 3 s test) and `tests/tmp-hung.test.mjs` (small; one ~6 s test), with temporary `TEST_SIZES` entries in `scripts/test-inventory.mjs`. A driver outside the repository (`/tmp/e2/driver.mjs`) imported `runTests` from the worktree. The files and inventory entries were removed afterwards.

## Case 1: `runTests({files: [medium-long, small-slow], laneBudget: BUDGETS.lane})`

Command: `node /tmp/e2/driver.mjs <worktree> long`

Output excerpts:

```
test-rules: running 1 small file(s), file timeout 120 s; per-test timeout 2 s checked from recorded times
✔ slow small (3004.193387ms)
test-rules: running 1 medium file(s), file timeout 120 s; per-test timeout 20 s checked from recorded times
✔ long 1 (8004.693386ms)
✔ long 2 (8007.461365ms)
✔ long 3 (8008.292974ms)
test-rules: tests/tmp-medium-long.test.mjs: 24.0 s of 60 s
test-rules: over timeout: tests/tmp-small-slow.test.mjs: "slow small" took 3.0 s, timeout 2 s (small test budget 1 s)
test-rules: tests/tmp-small-slow.test.mjs: 3.0 s of 60 s
test-rules: lane: 27.3 s of 120 s budget, 240 s timeout
E2 exit code: 1
```

Result: the medium file ran all three 8 s tests (24 s; the old 20 s file timeout would have stopped it); the progress lines show `file timeout 120 s`; the 3 s small test ran to completion (`✔ slow small (3004 ms)`, Node did not stop it) and was named only by the after-run check (`over timeout`); exit code 1.

## Case 2: `runTests({files: [hung], laneBudget: 2})` (lane timeout 4 s)

Command: `node /tmp/e2/driver.mjs <worktree> hung`

Output excerpts:

```
test-rules: running 1 small file(s), file timeout 4 s; per-test timeout 2 s checked from recorded times
✖ tests/tmp-hung.test.mjs (4002.973682ms)
✖ failing tests:
✖ tests/tmp-hung.test.mjs (4002.973682ms)
  'test timed out after 4000ms'
test-rules: over timeout: tests/tmp-hung.test.mjs: "tests/tmp-hung.test.mjs" took 4.0 s, timeout 2 s (small test budget 1 s)
test-rules: tests/tmp-hung.test.mjs: 4.0 s of 60 s
test-rules: lane: 4.1 s of 2 s budget, 4 s timeout (over timeout)
test-rules: failed: tests/tmp-hung.test.mjs: "tests/tmp-hung.test.mjs"
E2 exit code: 1
```

Result: progress line `file timeout 4 s` (the lane cap); Node stopped the file at 4.0 s (`test timed out after 4000ms`, the ~6 s test did not finish); the file and test were named by `over timeout` and `failed:` lines; exit code 1.

## Cleanup check

`git status --short` after removal listed only the intended delivery paths and no `tests/tmp-*` file or `scripts/test-inventory.mjs` change; `node scripts/test-rules.mjs --check` passes.
