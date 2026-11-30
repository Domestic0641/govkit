# Task 6.4 rerun: `test-suite-contract` and `repository-test-limits` against v2 and the kept tooling

Rerun after the task 6.4 escalation (Plan Review Round 3), on the two edited specs only. The first run's tables
(`6-4-edited.md`, `6-4-unchanged.md`) stay as evidence. Each requirement below is the accepted spec with this
change's delta applied (removed requirements are left out and listed at the end).

- **Checkout read:** `change/governed-cutover` at `d2de2e18b` plus the task 6.5 edits (uncommitted at the time of reading;
  committed in the `execute:` checkpoint that follows).
- **Citations:** `docs/testing.md`, `scripts/pre-integration-check.mjs`, `scripts/test-inventory.mjs` and
  `.github/workflows/tests.yml` are read from `swap/files/` (*staged*). `scripts/test-rules.mjs`,
  `scripts/host-test-lock.mjs` and `osgk-test` are kept tooling the swap leaves unchanged (last edit `203b6fcab`).
  `.openspec-kit/` is read from `openspec-kit2/` (same line numbers).
- **Verdicts:** *holds* / *MISMATCH* / *unclear*, as in the first run.
- **Checks run for this read (throwaway swapped tree `/tmp/t65`, see `evidence.md` 6.5):** a pre-integration run with one failing
  test, with an unsized test file, and a full run with a failing kit check. Nothing else was run.

Result: **18 requirements read (6 + 12); 17 holds, 0 MISMATCH, 1 unclear.**

## `test-suite-contract` (6 requirements)

| requirement | verdict | citation | note |
| --- | --- | --- | --- |
| The testing guide defines which test-suite limits a project declares (sizes, lanes, budgets and timeouts with the floor, limits list, only-down, lowest runtime, failure reporting; six scenarios) | holds | `docs/testing.md:33-34` sizes, `36-38` lanes (large only in the slow lane), `39-45` budget, timeout, the 30 s floor example, "only a timeout fails a run", `--test-timeout` bounding a file, `46-48` limits list, `49-53` only down, `54-55` lowest runtime, `56-57` failure reporting (names each failure in its last lines, prints the path of its full log) *(staged)* | Each part and each scenario has its sentence. The failure-reporting part is now also met by this repository's declared command (`scripts/pre-integration-check.mjs:84-97` *(staged)*; run in the throwaway: the last 40 lines held the failing test's line and `test-rules: full output: <dir>`). |
| Each project chooses its own numbers | holds | `docs/testing.md:28-31,41-42` *(staged)* | "The project measures on its own named reference machine and chooses every number. The numbers in this repository's test rules are an example only." The floor is marked "for example". |
| Test-suite limits only go down without an owner-approved planning decision | holds | `docs/testing.md:49-53` *(staged)*; `scripts/test-rules.mjs:115-128,163-169` | Lower or remove freely; a raise, added entry or widened exemption needs an owner-approved planning decision recording the reason and measurement; no bypass of the check. The check exists as described. |
| The contract is guidance that the project enforces | **unclear** | `docs/testing.md:25-29` *(staged)*; `.openspec-kit/framework.md:972,974` | The guide and the requirement say the project's own runner or check enforces it and that the only kit check is the completion step's review of added tests against the declared sizes. At `framework.md:972` `change.complete` lists the added tests and judges which are large against the project's declared sizes, and is blocked by an added large test that the plan does not name (974). That part holds. Reading that could fail: plan review (`framework.md:1120`, item k) and change review (`1224`, item k) also apply the project's per-test criteria and raise a finding for a large test the plan does not name (the rule at `2858`). If "kit check" includes those review findings, "the only kit check" is too strong. If it means a blocking check on added tests against the declared sizes, it holds. The first run recorded the same lines as a mismatch; the owner's approved wording (design D6) keeps "the only kit check" in the completion step. Left to the planner at the 6.3 disposition. |
| Projects that share a host share one test lock (five scenarios) | holds | `docs/testing.md:65-92` *(staged)*; `scripts/host-test-lock.mjs:5,51-99`; `scripts/test-rules.mjs:215,233` | Heavy runs only, no hand-wrapped `flock`; one hold per test group (one runner invocation), no expiry; blocking waits that do not count; `/tmp/host-test.lock`, holder note, `OSGK_HOST_TEST_LOCK`, the missing-`flock` warning; a project alone on its host need not add it. The fast tier passes `hostLock: false` (`test-rules.mjs:206`). |
| The slow-lane record and release rule are conditional | holds | `docs/testing.md:58-64` *(staged)* | The record (commit, pass or fail, duration, machine, known failures) is required only with large tests; the release rule only with large tests and a release process; size limits and the lane timeout apply to every project; the guide does not say where the slow lane runs. |

Removed by delta, so not read: "The testing standard defines which test-suite limits a project declares" (renamed to the guide
requirement above) and "Change Complete disposes of unplanned large tests" (v2 has no disposal: `framework.md:972,974` only blocks).

## `repository-test-limits` (12 requirements)

| requirement | verdict | citation | note |
| --- | --- | --- | --- |
| Every test file has a size | holds | `scripts/test-rules.mjs:103-108,176-178,220-225`; `scripts/test-inventory.mjs` `TEST_SIZES` *(staged)* | `no-size`, `large-size`, `stale-size` are reported; an unsized selected file is refused with nothing run. Run in the throwaway: an unsized file gave `no-size: tests/zz-nosize.test.mjs` and `the static check failed; no tests were run`. |
| Sizes have budgets and timeouts | holds | `scripts/test-rules.mjs:23-29,34-36,49-74` | 1 s and 10 s per test, 60 s per file, timeout factor 2, a file's time is the sum of its top-level tests; only a timeout fails. |
| Existing files keep a measured limit that only goes down | holds | `scripts/test-rules.mjs:115-128,163-169` | Added entry (a rename counts as added), raised `fileSeconds` or widened `exempt` fails as `ratchet`; lowering or removing passes. |
| The ratchet has a defined base | holds | `scripts/test-rules.mjs:96-98,119-120,147-149,215-219`; `scripts/pre-integration-check.mjs:88` *(staged)*; `osgk-test:12` | No `TEST_LIMITS` in the base: every entry accepted. Unresolved base: the check fails (`failOnUnresolvedBase: true`), `./osgk-test` warns and runs (`false`). |
| The static check refuses forbidden patterns | holds | `scripts/test-rules.mjs:92-94,109-115` | `small-spawn`, `nested-runner`, `clone` without exemption, `stale-size`. |
| Both entry points enforce the rules | holds | `osgk-test:12`; `scripts/pre-integration-check.mjs:84-97` *(staged)*; `scripts/test-rules.mjs:215-268` | Static check first, size timeouts, file limits, lane line, in both. The first run's unclear reading is closed by task 6.5: when the static check fails or a file is unsized, `runTests` returns 1 and the staged check stops, so nothing more runs (throwaway run: `the static check failed; no tests were run`, then `the test suite failed; nothing more was run`, exit 1). |
| The change lane has a budget and a timeout | holds | `scripts/test-rules.mjs:23-29,68-72,201-207,240,264-265` | Lane 120 s / 240 s; fast tier 15 s / 30 s (`tierOptions`). Over the timeout fails; over budget is reported. Reading: the lane is the `runTests` run (the runs the entry point makes of the test runner); the kit checks that follow in the pre-integration check are not part of the lane total (they took about 360 s in the throwaway). |
| Every exemption gives a reason | holds | `scripts/test-rules.mjs:116-118,121-127` | `exempt-no-reason` names the file; the ratchet compares only `fileSeconds` and the exempt rule names. |
| A test run names its failures and keeps its full output | holds | `scripts/test-rules.mjs:81-87,184-192,234-239,266-278`; `scripts/pre-integration-check.mjs:84-97` *(staged)* | Failure lines after the timing and lane lines (268), a group line when a size group exits non-zero without a failing test (81), full log outside the repository with its location printed last (276), 20 kept (184-190), no log when no tests start (219,224). The first run's mismatch is fixed by task 6.5: with one failing test the staged check stops after the runner, and the last 40 lines (cut to 4,000 characters) held `test-rules: failed: tests/zz-fail.test.mjs: "deliberate failing test zz"`, `test-rules: full output: /tmp/osgk-test-logs/…` and the stop line. |
| Test runs on one host do not overlap | holds | `scripts/host-test-lock.mjs:7-31,51-99`; `scripts/test-rules.mjs:201-207,226-240,272` | Separate `flock` holder, not inherited; fast tier takes no lock; busy lock reported and waited for; wait not in lane time (lock taken at 233, lane timer at 240); marker, holder death, no `flock`. |
| CI reports the change lane on main | holds | `.github/workflows/tests.yml:35-42` *(staged)*; `docs/testing.md:299-309` *(staged)* | Push to `main` and `workflow_dispatch`, `ubuntu-latest`, `nproc` and `free -m`, logs uploaded `if: always()`. The order is now the fast tier (35), the kit's checks (37, `check-all.mjs`), the entry-file check (39, part of the kit's checks), then the change lane (41). Report-only; the completion step and pre-integration check decide from local results. |
| The runner reports lock waits to the integration check | holds | `scripts/host-test-lock.mjs:36-49,52,57-62,70-71,79-88` | `<completed> waiting-since <ms>` before blocking, the total after, atomic writes, nothing for nested, uncoordinated or non-busy runs. |

## Outcome

No mismatch. One unclear reading (row "The contract is guidance that the project enforces"), left to the planner.
