# Plan: all-failing-tests-visible

Items: all-failing-tests-visible
Risk: low: Reversible on its branch, strengthens check diagnostics via one shared formatter, and any regression is caught by focused unit and integration tests.
Openness: low: Bounded defect fixes with clear expected outputs: report all failing test names across delivery/merge/release checks, print wake time on normal delivery-review start, and relax one prose pin.
Reach: middle: Touches six shared check, release, and delivery-review library files and six test files used across changes and releases.

## Parts affected
- `govkit/bin/lib/proof-results.mjs`: fix `withLine` to pass `root` to `relativeTo` and add a shared `formatFailureInventory` formatter that lists every failing test name, file, and first diagnostic lines and flags incomplete, truncated, or unrecognised output · used by: `deliver.mjs`, `check-lock.mjs`, `tests/govkit/delivery-results.test.mjs`
- `govkit/bin/lib/check-lock.mjs`: return `exit` and `truncated` (on `ENOBUFS`) from `runProjectCheck` and expose a shared failure formatter backed by `formatFailureInventory` · used by: `integrate.mjs`, `release.mjs`
- `govkit/bin/lib/integrate.mjs`: report merge check failures through the shared failure formatter instead of a 20-line tail · used by: `complete.mjs`, `tests/govkit/integrate.test.mjs`
- `govkit/bin/lib/release.mjs`: report release check failures through the shared failure formatter instead of a 20-line tail · used by: `govkit release`, `tests/govkit/release.test.mjs`
- `govkit/bin/lib/verification-run.mjs`: persist optional `wakeupAt` timestamp alongside `wakeupIds` on a verification run record · used by: `deliver.mjs`, `tests/govkit/delivery-run.test.mjs`
- `govkit/bin/lib/deliver.mjs`: use `formatFailureInventory` for delivery project-check and task-proof failure output, pass the actual run root to diagnostics, save `wakeupAt` when scheduling a wake-up, and include the next wake time in `pendingCheck` so normal delivery-review starts print it · used by: `action.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/delivery-run.test.mjs`
- `tests/govkit/delivery-results.test.mjs`: unit tests for root-relative paths, TAP/spec full failure formatting, and incomplete/truncated/unrecognised flags · used by: project test suite
- `tests/govkit/integrate.test.mjs`: merge check failure tests asserting all failing test names and incomplete flags · used by: project test suite
- `tests/govkit/release.test.mjs`: release check failure tests asserting all failing test names and incomplete flags · used by: project test suite
- `tests/govkit/deliver.test.mjs`: update project-check failure assertion from old tail-cap to full failure inventory and incomplete flagging · used by: project test suite
- `tests/govkit/delivery-run.test.mjs`: assert normal delivery-review start prints the scheduled next check wake time · used by: project test suite
- `tests/govkit/records.test.mjs`: relax exact-prose regex pin on question section instruction to check structure instead of wording · used by: project test suite
- Evidence read: research report 273 (codebase audit of `proof-results.mjs`, `deliver.mjs`, `check-lock.mjs`, `integrate.mjs`, `release.mjs`, `verification-run.mjs`, `action.mjs`, `records.test.mjs`, and `simple-revision-no-extra-stop` overlap) and the three taken-up follow-ups.

## Actions that need a yes
- none: all edits stay on `change/all-failing-tests-visible` with no pushes, installs, deletions outside the branch, or external writes.

## Kit text proof
not applicable: this plan edits only code and tests, no kit text.

## Tasks

### 1. Shared failure formatter and root-relative paths
Realizes: all-failing-tests-visible
Write: `govkit/bin/lib/proof-results.mjs`, `tests/govkit/delivery-results.test.mjs`
Read: none
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/proof-results.mjs`: pass `root` through `withLine` to `relativeTo(file, root)` so extracted file paths are relative to the run root, and add exported `formatFailureInventory(output, {exit, root, truncated})` that lists every failing test name with its file and first diagnostic lines (bounding each diagnostic line to at most 200 characters with `…` so huge diagnostic lines stay compact) for both TAP and Node spec formats and explicitly flags incomplete, truncated, or unrecognised output (with a short fallback tail when no failing test names were extracted).
- 1.2 `tests/govkit/delivery-results.test.mjs`: add unit tests covering root-relative path stripping, full failure formatting for multi-file TAP and spec outputs, and explicit incomplete, truncated, and unrecognised flags.
Proof: `node --test tests/govkit/delivery-results.test.mjs` passes with 0 failures.
Where: a worker
Profile: cheap-executor: bounded pure formatter and unit tests with direct command-run proof.

### 2. Full failure reporting in merge and release checks
Realizes: all-failing-tests-visible
Write: `govkit/bin/lib/check-lock.mjs`, `govkit/bin/lib/integrate.mjs`, `govkit/bin/lib/release.mjs`, `tests/govkit/integrate.test.mjs`, `tests/govkit/release.test.mjs`
Read: `govkit/bin/lib/proof-results.mjs`
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/lib/check-lock.mjs`: include `exit` and `truncated` (`ENOBUFS`) on `runProjectCheck` results and export `formatProjectCheckFailure(result, root)` backed by `formatFailureInventory`.
- 2.2 `govkit/bin/lib/integrate.mjs`: replace the 20-line `tail(r.out)` in `buildMerge` check-failed reporting with `formatProjectCheckFailure(r, dir)`.
- 2.3 `govkit/bin/lib/release.mjs`: replace the 20-line `tail(r.out)` in `release` check-failed reporting with `formatProjectCheckFailure(r, repo)`.
- 2.4 `tests/govkit/integrate.test.mjs`: add test coverage asserting a failing merge check with multiple failing tests reports every failing test name and flags incomplete or unrecognised output.
- 2.5 `tests/govkit/release.test.mjs`: add test coverage asserting a failing release check with multiple failing tests reports every failing test name and flags incomplete or unrecognised output.
Proof: `node --test tests/govkit/integrate.test.mjs tests/govkit/release.test.mjs` passes with 0 failures.
Where: a worker
Profile: cheap-executor: bounded wiring of shared formatter into merge/release checks with direct command-run proof.

### 3. Full failure reporting and normal-start wake time in delivery checks
Realizes: all-failing-tests-visible
Write: `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/delivery-run.test.mjs`
Read: `govkit/bin/lib/proof-results.mjs`, `govkit/bin/lib/launch.mjs`
Mechanical: eligible
Actions: none
- 3.1 `govkit/bin/lib/verification-run.mjs`: persist optional `wakeupAt` ISO timestamp alongside `wakeupIds` on the verification run record.
- 3.2 `govkit/bin/lib/deliver.mjs`: use `formatFailureInventory` for project-check display, `runProofSpec`, and `worktreeProof` (preserving incomplete/truncated/unrecognised flags), pass the actual run root to `saveDiagnostics` and `formatFailureInventory`, save `times[0]` as `wakeupAt` in `initiateCheck`, include `the next check is at <wakeupAt>` in `pendingCheck(run)` when `run.wakeupAt` is present, and populate `code` and `onto` from `CHECKED.exec(mech)` in `adoptedCheck` on reused passed background runs (owner-directed follow-up `populate-code-onto-and-inputs-on-reused-20261214`).
- 3.3 `tests/govkit/deliver.test.mjs`: update the project-check failure test from the old tail-cap assertion to assert full failing-test names, diagnostics, and incomplete output flagging.
- 3.4 `tests/govkit/delivery-run.test.mjs`: add test coverage asserting that starting a delivery review while a background check is running prints `the next check is at <ISO>`, and that reusing a passed background run populates `code`, `onto`, and `inputs`.
Proof: `node --test tests/govkit/deliver.test.mjs tests/govkit/delivery-run.test.mjs` passes with 0 failures.
Where: a worker
Profile: cheap-executor: bounded wiring of shared formatter and persisted wake time with direct command-run proof.

### 4. Relax stale exact-prose regex pin in records test
Realizes: all-failing-tests-visible
Write: `tests/govkit/records.test.mjs`
Read: `govkit/bin/lib/records.mjs`
Mechanical: eligible
Actions: none
- 4.1 `tests/govkit/records.test.mjs`: replace the exact-prose regex assertion on `## Are the stated risks true, and what was left out?` with a structural assertion checking that the heading is followed by a non-empty instruction line (`> \S`), keeping the remaining assertions in that test unchanged.
Proof: `node --test tests/govkit/records.test.mjs` passes with 0 failures.
Where: a worker
Profile: cheap-executor: single test assertion relaxation with direct command-run proof.
