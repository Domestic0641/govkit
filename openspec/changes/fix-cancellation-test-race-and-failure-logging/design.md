# Design: fix-cancellation-test-race-and-failure-logging

## Context

See the proposal for the diagnosis. Relevant code at `04dc4bb60`:

- `tests/agent-action-runtime-bash.test.mjs`, test `public native bash
  cancellation terminates a disposable child without a model`: after the
  abort it does `await new Promise(r => setTimeout(r, 100))` and then
  `assert.throws(() => process.kill(pid, 0), /ESRCH/)`, then
  `assert.ok(Date.now() - started < 5000)`.
- `scripts/test-rules.mjs`, `runTests`: per size group it spawns `node --test`
  with `stdio: 'inherit'`, the `spec` reporter to stdout and
  `scripts/test-timing-reporter.mjs` to a temporary JSONL file. The timing
  reporter already records `{file, name, durationMs, passed}` for every
  top-level test, including failures. After both groups it prints
  `evaluateTimings` lines (one per file plus the lane line).
- `scripts/pre-integration-check.mjs` prints two to three lines after
  `runTests` returns; `./osgk-test` prints nothing after it.

## Goals and non-goals

Goals: remove the race without weakening the claim; make every failing test
name appear in the kept record tail; keep the full output of every run so a
failure can be investigated afterwards.

Non-goals: changing the kit's `OUTPUT_TAIL_LINES` / `OUTPUT_TAIL_CHARACTERS`
or the integration-check record format; auditing other tests for similar
fixed waits (the measured failures name only this test); changing sizes,
limits or budgets.

## Decisions

### Decision 1: Poll for the child's exit with a 2 s deadline

Replace the fixed 100 ms sleep with a loop: try `process.kill(pid, 0)`; when
it throws, assert the error matches `ESRCH` and stop; otherwise wait 10 ms and
retry until 2,000 ms have passed since the abort was observed. If the deadline
passes, fail with an assertion naming the pid and the time waited. Keep the
`Date.now() - started < 5000` assertion and the Windows skip unchanged.

The claim stays the same: cancellation terminates the child. Only the
tolerance for scheduling delay changes. 2 s is well under the 10 s medium test
budget and far below the child's 30 s sleep, so a child that cancellation did
not kill still fails the test.

Rejected: a longer fixed sleep (slows every run and still races); listening
for the shell's exit event (the test runs through the public tool and does not
own the child handle).

### Decision 2: Print failure lines after the timing lines

Add a pure exported function `failureLines({entries, groupResults})` in
`scripts/test-rules.mjs`:

- for each timing entry with `passed === false`, in run order:
  `failed: <file>: "<name>"`;
- for each size group whose `node --test` exited non-zero (or failed to
  start) while contributing no failing entry:
  `failed: <size> run exited with status <status>; no failing test was reported`.

`runTests` collects each group's exit status, and after printing the
`evaluateTimings` lines prints the failure lines with the `test-rules: `
prefix. Ordering then is: timing lines, lane line, failure lines, log line.
The kept tail is 40 lines, so up to about 35 failure names survive with the
pre-integration check's trailing lines; a run with more failures than that is
already broken broadly, and the log holds the rest.

### Decision 3: Keep the full output in a pruned log directory

At the start of `runTests` (after the static check and refusal checks pass),
create `join(tmpdir(), 'osgk-test-logs', <run id>)`, where the run id is the
UTC ISO timestamp with `:` and `.` replaced by `-`, followed by `-<pid>`. For
each size group add a third reporter pair:
`--test-reporter=spec --test-reporter-destination=<run dir>/<size>.log`. The
spec reporter's file output includes each failure's assertion and stack, and
test-file stdout and stderr, which is the investigation need.

After the run, print `test-rules: full output: <run dir>` as the runner's last
line, on passing and failing runs alike. Then list the run directories under
`osgk-test-logs`, sort by name, and remove all but the newest 20. Pruning
errors are ignored (another run may be pruning concurrently).

Placing logs outside the repository keeps worktrees clean and needs no
`.gitignore` change; the path printed in the record is enough to find them on
this host. The bound keeps the directory from growing without limit.

Rejected: raising the kit's tail limits (a kit-wide record contract change for
one repository's output shape); teeing stdout through a pipe (changes the
inherited-terminal behaviour and buffering of the current runner).

## Evidence and Acceptance Plan

| Claim | Proof | Kind |
| --- | --- | --- |
| The stress reproduces the race before the fix | Task 1.1: run `node --test tests/agent-action-runtime-bash.test.mjs` 20 times while 4 CPU-burn processes (`node -e 'for(;;){}'`) run; record pass/fail count at `04dc4bb60` | Baseline observation |
| The race is fixed | Task 1.3: the same stress, 20 runs, after the fix: 20 passes | Repeated run under load |
| The fix holds in the full suite | Task 4.2: three consecutive `node scripts/pre-integration-check.mjs` full runs pass | Repeated full run |
| `failureLines` output is correct | Task 2.2: new cases in `tests/test-rules.test.mjs` (failing entry, passing entry ignored, group failure with no entry, group failure with an entry gets no extra line) | Unit test, pure function |
| Failure names and log path survive the kept tail; the log holds the error | Task 3.1: temporarily break one assertion in a small test file, run `node scripts/pre-integration-check.mjs`, pass its captured output through `cleanOutputTail` from `.openspec-kit/lib/integration-check.mjs`, and show the failing test name and log path in the result; show the log contains the assertion error; revert and show `git status` clean for that file | Controlled demonstration, not committed |
| Pruning keeps 20 | Task 3.1: create 25 dummy run directories, run `./osgk-test`, count 20 remaining | Direct observation |
| No regressions | Task 4.2 runs; `node scripts/test-rules.mjs --check`; `openspec validate --strict` | Existing checks |

Evidence goes in `evidence.md` in this change. Raw stress output stays in
`evidence/live/` (ignored by Git) and is summarised.

Test retention: the only new durable tests are the cheap pure-function cases
in the existing `test-rules` group. The stress and demonstration runs are
decision apparatus and are not kept as tests. The group's purpose is
unchanged, so its `docs/testing.md` row changes only to name failure lines
among what it protects.

## Documentation Plan

- `docs/testing.md`, section "How the entry points run": add a short
  paragraph saying that after the lane line the runner prints one `failed:`
  line per failing test, and as its last line the location of the full output
  log under the system temporary directory, keeping the newest 20 runs. Say
  to open that log for error details.
- `docs/testing.md`, `test-rules` group row: add "failure lines" to what it
  protects.

No agent-behaviour instruction changes; both edits are factual reference.
Mechanical proof: the documented line formats match task 3.1's captured output.

## Risks

- **Other fixed-wait races remain.** Only this test failed in the observed
  runs. Any other flaky failure will now be named in the record and can be
  fixed separately.
- **Temporary directory cleared.** System cleanup may delete logs; the
  failure names still appear in the record.
- **Concurrent runs pruning.** Two runs may prune at once; removal uses
  `force` and ignores errors, and each run's own directory is the newest.
