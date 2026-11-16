# Evidence

## 1.1 Lock module
Ad hoc check: `acquireHostTestLock` with a temp path returned `held`; a second call printed the holder line, waited 2 s after release, printed `waited 2 s`, returned `held`; Node exited. Formal proof is task 3.1.

## 2.1 Runner
`runTests` acquires after static check/size refusal, inside one try with release in finally; `node --test tests/test-rules.test.mjs`: 28 pass. Behavioural proof is task 5.2.

## 3.1 Lock tests
`node --test tests/host-test-lock.test.mjs`: 4 pass (busy wait + waited line, marker skip, missing flock, release on SIGKILL after `held`). Environment cleaned of the marker; every case asserts `status`.

## 3.2 Inventory
Added tests/host-test-lock.test.mjs to INTEGRATION_TEST_FILES and TEST_SIZES (medium); no limits entry.

## 4.1 Documentation
Added "One test run at a time per host" to docs/testing.md after "How the entry points run". Same-context rewrite: text written once from the design bullets, checked against it; no meaning change.

## 5.1 Verification
- `./osgk-test`: exit 0 (lane 2.5 s of 15 s).
- First `./osgk-test --integration` failed 12 files with `ERR_MODULE_NOT_FOUND` for `@earendil-works/pi-coding-agent`: the worktree had no `node_modules`. Cause: unprepared worktree, not the change. Ran the README's documented source-worktree setup (`npm install --ignore-scripts --package-lock=false --no-audit --no-fund`; gitignored, pinned devDependency, no tracked change). This was the only install.
- Rerun `./osgk-test --integration`: exit 0 (load average 2.36 at start; lane on the line above).
- `openspec validate host-test-lock --strict`: valid.

## 5.2 Two-run demo
Recorded in evidence/two-run-demo.md: holder line, `waited 2 s`, lane 2.1 s for the second run.

## 5.3 Lane re-measure
Recorded in evidence/lane-remeasure.md: lane 120.2 s at load 0.92 (1-min); not below ~100 s, so a roadmap follow-up is recorded. No budget changed.

## Pre-integration check
`./osgk integration-check run` on the staged delivery (tree 416be89e73f6187517767620156ce83f1cd64951, before this record):
```
pre-integration check: pass
tree: 416be89e73f6187517767620156ce83f1cd64951
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
pre-integration check: mode=full base=b6a4ecc3a919cdb326c070a75d21355d028cce46 (docs/testing.md is outside the untested paths)
```
Lane in that run: 114.7 s of 120 s.
