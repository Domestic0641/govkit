# Evidence

## Environment readiness

- The worktree had no `node_modules`, so every test file importing
  `@earendil-works/pi-coding-agent` failed with `ERR_MODULE_NOT_FOUND` (a first
  20-run pass of task 1.1 gave 0/20, none from the race; discarded). Fixed by
  linking `node_modules` to the main checkout's existing install, as the sibling
  `fix-runtime-extension-tests-remove-pause` worktree does. The link is local,
  needed no network, and is excluded from Git (`.git/info/exclude`).

## Task 1.1 Baseline stress (unchanged test)

- Command: 4 background `node -e 'for(;;){}'` burners, then
  `node --test tests/agent-action-runtime-bash.test.mjs` 20 times
  (script `/tmp/stress.sh baseline`; raw output in `evidence/live/baseline.log`).
- Host: 4 CPUs.
- Result at `0b9912cc5`: **20 passed, 0 failed**. The stress did not reproduce
  the race on this host. Per task 1.1, task 4.2's repeated full runs carry the
  proof. Burners were stopped (`ps` shows none).

## Task 1.2 Polling wait

- Replaced the fixed 100 ms sleep with a loop (10 ms step, 2,000 ms deadline
  from the observed abort; failure message names the pid and ms waited) in
  `tests/agent-action-runtime-bash.test.mjs`. The `ESRCH` assertion, the 5 s
  overall assertion and the Windows skip are unchanged.
- `node --test tests/agent-action-runtime-bash.test.mjs`: 9 pass, 0 fail.

## Task 1.3 Stress after the fix

- Same stress as 1.1 (`evidence/live/after-fix.log`): **20 passed, 0 failed**.
  Burners stopped.
- Limitation: the baseline also passed 20/20, so this host did not show the
  race before or after; it shows no regression under load. Task 4.2 carries
  the full-suite proof.

## Task 2.1 failureLines

- Added exported pure `failureLines({entries, groupResults, sizes})` to
  `scripts/test-rules.mjs` and called it in `runTests` after the
  `evaluateTimings` lines; each size group's status (exit code, signal or spawn
  error) is collected in `groupResults`. A group "contributes" a failing entry
  when a failing entry's file has that size in `TEST_SIZES`.
- `node scripts/test-rules.mjs --check`: static check passed.

## Task 2.2 failureLines unit cases

- Added to `tests/test-rules.test.mjs` the design's four cases in three tests:
  failing entry named and passing entry ignored; group failure with no entry
  (including a spawn-error status); group failure with an entry gets no extra
  line.
- `node --test tests/test-rules.test.mjs`: 28 pass, 0 fail.

## Task 3.1 Run log, failure lines and pruning

- Implementation: in `runTests`, a run directory
  `<tmpdir>/osgk-test-logs/<UTC timestamp with : and . as ->-<pid>` is created
  after the static and refusal checks; each size group gets a second `spec`
  reporter writing `<size>.log`; `test-rules: full output: <dir>` is printed
  last, in a `finally`, on passing and failing runs; then all but the newest 20
  run directories are removed, ignoring errors.
- Demonstration (not committed). With the delivery staged (suite selection
  reads the index, so unstaged work gives skip mode), one assertion in
  `tests/distribution-boundary.test.mjs` line 11 was changed in the working tree
  (`/osgk/u` to `/DEMO-BROKEN-ASSERTION/u`) and `node scripts/pre-integration-check.mjs`
  run (exit 1, 111 s, `mode=full`; output in `evidence/live/demo-output.txt`).
  The last lines printed were:

  ```text
  test-rules: lane: 110.9 s of 120 s budget, 240 s timeout
  test-rules: failed: tests/distribution-boundary.test.mjs: "distribution declares the kit root custom skills and managed launchers"
  test-rules: full output: /tmp/osgk-test-logs/2026-11-16T16-18-06-645Z-3251323
  pre-integration check: the test suite failed
  pre-integration check: mode=full base=04dc4bb608bb8db09a92ebc5f9016ef8438a6261 (scripts/test-rules.mjs is outside the untested paths)
  ```

- `cleanOutputTail` (from `.openspec-kit/lib/integration-check.mjs`) on that
  output returned 40 lines, 2,722 characters, and kept both the `failed:` line
  naming the test and the `full output:` path (`evidence/live/demo-tail.txt`).
- The log `small.log` in that directory holds the failure: `✖ distribution
  declares the kit root custom skills and managed launchers` and `AssertionError
  [ERR_ASSERTION]: The input did not match the regular expression
  /DEMO-BROKEN-ASSERTION/u` with expected and actual values
  (`evidence/live/demo-small.log`).
- Reverted with `git checkout -- tests/distribution-boundary.test.mjs`
  (restores the index copy, which is the unchanged file); `git status --short`
  for that file is empty.
- Pruning: with 27 run directories present (25 dummies named
  `2000-01-01T00-00-00-000Z-dummyNN`, 2 real), `./osgk-test` printed its
  `full output:` line last and exited 0; **20 directories remained**, the new
  run and the demonstration run among them. The dummies were then removed.
- Limitation: a first full demonstration attempt with nothing staged ran in
  skip mode (3 files) and is not used. Lane time of the full run was 110.9 s of
  the 120 s budget; no budget change is made here.

## Task 4.1 docs/testing.md

- "How the entry points run" gained one paragraph: the `failed:` line formats,
  the `full output:` last runner line and its directory under the system
  temporary directory, where to find error details, the 20-run bound, and that
  no log exists when no tests run. The `test-rules` group row now lists "failure
  lines" among what it protects.
- Match check: the quoted line forms match task 3.1's captured output
  (`test-rules: failed: <file>: "<name>"`, `test-rules: full output: <dir>`) and
  `failureLines`' group form (unit-tested in task 2.2).
- Same-context rewrite: the new paragraph and row text were re-read against the
  design's Documentation Plan after drafting and the row sentence was
  corrected for grammar; no meaning changed, no plan return needed.

## Task 4.2 Three consecutive full runs and validation

Delivery staged first, so each run was `mode=full`. Raw output:
`evidence/live/final-1.txt`, `final-2.txt`, `final-3.txt`.

| Run | Exit | Lane line | Log directory |
| --- | --- | --- | --- |
| 1 | 0 | `lane: 114.1 s of 120 s budget, 240 s timeout` | `/tmp/osgk-test-logs/2026-11-16T16-20-44-239Z-3280351` |
| 2 | 0 | `lane: 115.1 s of 120 s budget, 240 s timeout` | `/tmp/osgk-test-logs/2026-11-16T16-22-38-601Z-3307752` |
| 3 | 0 | `lane: 121.6 s of 120 s budget, 240 s timeout (over budget)` | `/tmp/osgk-test-logs/2026-11-16T16-24-33-985Z-3335583` |

- No `failed:` line in any run; each printed `full output:` as its last runner
  line. Each ended `pre-integration check: mode=full ...`.
- Run 3 was 1.6 s over the 120 s lane budget. That is reported, not failed
  (the timeout is 240 s). The lane was already at 110.9 s in the task 3.1
  demonstration, so the shared 120 s budget is close on this host; this change
  does not alter budgets or limits. Recommend the owner consider the lane
  budget separately.
- `openspec validate fix-cancellation-test-race-and-failure-logging --strict`:
  valid.
- Limitation: the stress in tasks 1.1/1.3 did not reproduce the race on this
  host, so the race fix is supported by 3 of 3 full passes plus 20/20 under
  load, not by an observed before/after failure.
- Only `tasks.md` (the 4.2 checkbox) changed after the runs; no code, test or
  documentation file changed.

## Step 11 pre-integration check (`./osgk integration-check run`)

Recorded tree: the staged delivery, `696dd7eb48b285babc8edd0541141bf932ffc26d`,
before this record was added.

- Attempts 1 and 2 **failed** on that tree, both while other sessions were
  loading the host (load average 6.5 to 8 on 4 CPUs). Each failure was whole-file
  `test timed out after 20000ms` entries in `agent-action-runtime-*` and
  `osgk-updater` files, which take about 10 s when the host is quiet (see the
  task 4.2 runs). Attempt 1 failed 5 files, attempt 2 failed 3 different files
  (lanes 190.0 s and 189.1 s). None of those files is touched by this change.
  The new `failed:` lines named every one of them in the kept tail, which is the
  behaviour this change adds. Cause named and checked (load average, then
  waiting until it fell below 2.5); no code was changed between attempts.
- Attempt 3, after the load fell (0.89 one-minute), **passed**:

```text
pre-integration check: pass
tree: 696dd7eb48b285babc8edd0541141bf932ffc26d
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 129431ms
test-rules: lane: 129.2 s of 120 s budget, 240 s timeout (over budget)
test-rules: full output: /tmp/osgk-test-logs/2026-11-16T16-45-21-317Z-3610128
```

- Limitation: the shared suite's per-file 20 s timeout is only about 2x the
  quiet-host time of the heaviest `agent-action-runtime-*` and `osgk-updater`
  files, and the lane budget (120 s) is near the quiet-host lane time here. A
  loaded host can fail the check without any defect in the tree. This change
  does not alter sizes, limits or budgets; the owner may want a separate
  change. The first two failures happened with the new failure lines in place
  and were named correctly.

## Completion: practice archive and guards (osgk-change-complete)

- Accepted checkpoint A = `35248e655b8e78b371f87281208bdd07213acbda`; target T =
  `2f451f5426327985a17b26eb5b09e469a06e13d1` (main). No roadmap item is
  recorded for this change (proposal: no roadmap write), so the origin-item
  Done Status edit is a no-op.
- Raw `evidence/live/` output is gitignored and local-only, and the rehearsal
  rejected it as an untracked archive source (`setup-failed`). Before the
  rerun it was copied to `~/.cache/osgk-evidence/<change>/live/` (sha256
  list `live.sha256` beside it, all files verified) and the ignored
  `evidence/` directory was removed from the change. The references above to
  `evidence/live/*` now point at that local copy.
- Practice archive: `status: passed`; `specCombination: passed`
  (`openspec/specs/repository-test-limits/spec.md`, digest `8e54cc76e039...`);
  whitespace checks clean; no warnings. Saved JSON (outside the repository):
  `/tmp/osgk-complete-fcl/rehearsal.json`.
- `integrationCheck`: **pass**, tree `afafe429b37a35ee4f7ef0774100fa48b7e6f300`,
  T commit `2f451f5426327985a17b26eb5b09e469a06e13d1`, declaration digest
  `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, exit 0,
  116.6 s.

## Completion: real archive result

- `openspec-native archive --json --yes`: archived as
  `2026-11-16-fix-cancellation-test-race-and-failure-logging`; `specsUpdated`
  true; totals added 1, modified 0, removed 0, renamed 0 (new requirement in
  `openspec/specs/repository-test-limits/spec.md`). No warnings.
- `--compare-synced` against the saved practice JSON: `passed`, no divergent
  paths.
- Links: the archived change has no repository-relative internal links, and no
  file links to the retired active path, so no rewrites were needed.
- Strategy reconciliation: standalone change, no recorded roadmap item, no
  roadmap write and no material strategic consequence; no Roadmap Develop
  handoff.
- Paseo workspace and worktree are retained.

## Completion: pre-integration check before integration (step 11)

- X (practice checked tree) `afafe429b37a35ee4f7ef0774100fa48b7e6f300`;
  integrated tree I `c169056eaefbe964c359dfa4ff2a356d4a45e128`
  (`git merge-tree --write-tree T C` with C = `dd82639604f0c471e89d38444b9521105ff211ad`);
  T = `2f451f5426327985a17b26eb5b09e469a06e13d1`; declaration digest `8064a6c3...d41d`.
- `./osgk integration-check run --ref <throwaway> --practice <saved JSON>`:
  `pre-integration check: reused from afafe429b37a35ee4f7ef0774100fa48b7e6f300`,
  reason `only-evidence-differs`. This is a reuse, not a fresh pass on I.
