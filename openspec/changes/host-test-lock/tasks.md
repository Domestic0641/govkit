# Tasks

## 1. Lock module

- [ ] 1.1 Create `scripts/host-test-lock.mjs` exporting `acquireHostTestLock` exactly as in design.md "Lock module" (steps 1–6: `flock -n -o` try then blocking holder, busy decided only by `flock`'s exit status, warn-and-run-uncoordinated on `ENOENT` or any holder failure, note JSON `{checkout, branch, startedAt}` at `<lock>.note` with write errors ignored, marker `OSGK_HOST_TEST_LOCK=held`, idempotent `release()`, `unref`ed holder, the message lines verbatim). Do not add a queue, position, estimate or status command; return to planning if one seems needed.

## 2. Runner

- [ ] 2.1 In `runTests` (`scripts/test-rules.mjs`), acquire after the static check and size refusal and before `started`, inside one `try` (covering the existing `mkdtempSync`/`mkdirSync`) whose `finally` releases; add no lock option. Do not change budgets, sizes or `.openspec-kit/lib/integration-check.mjs` (900 s stays).

## 3. Tests and inventory

- [ ] 3.1 Add `tests/host-test-lock.test.mjs` (medium) with the four cases in design.md "Evidence and Acceptance Plan" (busy wait line and `waited`, marker skip, missing `flock` warning, release on parent death), using only a temp lock path; every case and child runs with `OSGK_HOST_TEST_LOCK` removed from its environment, the parent-death case waits for the child to report `held` before SIGKILL, and every case asserts the returned `status`.
- [ ] 3.2 Add the file to `INTEGRATION_TEST_FILES` and `TEST_SIZES` (`medium`) in `scripts/test-inventory.mjs`; add no limits-list entry.

## 4. Documentation

- [ ] 4.1 Add the `docs/testing.md` section described in design.md "Documentation Plan".

## 5. Verification

- [ ] 5.1 Run `./osgk-test`, `./osgk-test --integration` and `openspec validate host-test-lock --strict`; all pass.
- [ ] 5.2 Start two overlapping `./osgk-test` runs from this worktree (the lock is host-wide, so no second worktree is needed); record in `openspec/changes/host-test-lock/evidence/two-run-demo.md` the holder line, `waited N s` and the second run's lane total showing the wait excluded.
- [ ] 5.3 On a quiet host (load average below 1 before starting), run `./osgk-test --integration` once; record lane time, load average and date in `openspec/changes/host-test-lock/evidence/lane-remeasure.md`. If the lane is not below about 100 s, record it there as a follow-up for the roadmap; do not change budgets here.
