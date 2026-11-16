# Design: runner-file-timeout

## Context

`runTests` in `scripts/test-rules.mjs` (lines 188-249 at `818866f`) builds
`--test-timeout=${BUDGETS[size].test * TIMEOUT_FACTOR * 1000}` for each size
group. On Node 22 this bounds each file, not each test (proposal, "Why").
`evaluateTimings` already fails a run for any test over twice its budget, any
file over twice its `fileLimit`, and a lane over twice its lane budget.
Callers: `./osgk-test` passes `laneBudget` (`BUDGETS.fastLane` or
`BUDGETS.lane`); `scripts/pre-integration-check.mjs` uses the default
`BUDGETS.lane`.

## Goals / Non-Goals

Goal: the Node timeout stops a file only after the largest file timeout in
its group, capped at the lane timeout. Non-goals are in the proposal.

## Decisions

### 1. Pure group-timeout helper

Add, next to `fileLimit`:

```js
// Seconds for one size group's `--test-timeout`, which Node applies to each
// whole file: the largest file timeout in the group, capped at the lane timeout.
export function groupTimeout({files, size, laneTimeout, limits = TEST_LIMITS}) {
  const longest = Math.max(...files.map((file) => fileLimit(file, size, limits) * TIMEOUT_FACTOR));
  return Math.min(longest, laneTimeout);
}
```

`files` is never empty at the call site (empty groups are skipped).

### 2. Runner use

In `runTests`, compute `const laneTimeout = laneBudget * TIMEOUT_FACTOR;`
once, and per group
`const timeout = groupTimeout({files: group, size, laneTimeout});` (seconds),
passing `--test-timeout=${timeout * 1000}`. The progress line becomes:

`test-rules: running N <size> file(s), file timeout T s; per-test timeout P s checked from recorded times`

where `P = BUDGETS[size].test * TIMEOUT_FACTOR`. The comment above `runTests`
says it runs one `node --test` per size with that group's file timeout and
checks test, file and lane times after the run. Reporters, log names,
`failureLines` and `evaluateTimings` are unchanged.

### 3. No specification delta

The `repository-test-limits` requirement "Sizes have budgets and timeouts"
already says each test and file timeout is twice its budget and only a
timeout fails a run. Its entry-point requirement ("run tests with the size
timeouts, check each file's time against its limit") is satisfied: per-test
timeouts are checked from recorded times, and file timeouts are now reachable.
The change restores accepted behaviour, so `skip_specs: true`. The lane
requirement is unchanged (still checked after the run).

## Risks / Trade-offs

- A hung test runs until the group timeout (≤ 120 s change lane, ≤ 30 s fast
  tier) before Node stops it. It still fails and is named.
- A file with a limit below its group's maximum is not stopped at its own
  timeout; `evaluateTimings` still fails it afterwards. Accepted because no
  `fileSeconds` entries exist today.
- Reconsider per-limit groups if `TEST_LIMITS` gains `fileSeconds` entries
  that make this gap material.

## Documentation Plan

Target `docs/testing.md` (project testing guide; it guides agents writing
tests):

- "Budget and timeout" (lines 86-92 at base): the per-test timeout is checked
  from recorded times after the run; `node --test --test-timeout` is set per
  size group to the largest file timeout, capped at the lane timeout, and
  stops a file that runs past it.
- Delete the "Known runner defect" paragraph (lines 94-100) but keep its
  final sentence about the lane line, which belongs to the section.
- "How the entry points run" (line 174): "with that size's timeout" becomes
  "with that group's file timeout".
- Line 165 ("The small-test timeout catches the cost of that.") stays true:
  the after-run check fails the test. Keep it.
- Split reasons: `branch-cleanup` (line 277), `agent-action-runtime` (line 286,
  "must stay under the 20 s per-test timeout"),
  `openspec-archive-rehearsal` (line 290) and `pi-extension` (line 293, "split
  for the same reason"; state the past-tense reason directly so it does not
  depend on the line 286 wording) say the files were split when the
  runner's timeout still covered a whole file at 2 s/20 s; they need not be
  merged back.
- The `test-rules` group row (line 47) gains "group file timeout" in what it
  protects.

Agent-behaviour classification: these are factual corrections to the testing
guide; no procedure or judgment changes. Proof is mechanical: the temporary
real-runner run shows the printed timeouts and outcomes the text describes.
No live agent check is planned.

## Evidence and Acceptance Plan

- **E1 unit:** `tests/test-rules.test.mjs` test "group timeout is the largest
  file timeout capped at the lane timeout": default small group → 120; a
  `fileSeconds: 90` entry → 180; lane cap 30 → 30 and 240 cap with a 150 s
  entry → 240. Cheap, pure; joins the existing `test-rules` group.
- **E2 temporary real-runner run (not committed):** in the worktree, add
  `tests/tmp-medium-long.test.mjs` (medium; three 8 s tests, 24 s total) and
  `tests/tmp-small-slow.test.mjs` (small; one 3 s test), with temporary
  `TEST_SIZES` entries, and call `runTests` with `laneBudget: BUDGETS.lane`
  on those two files. Accept: medium file passes all three tests (would have
  been stopped at 20 s before); the small file's test is reported
  `over timeout` and named; the run exits 1; the progress lines show
  `file timeout 120 s`. Also record that the 3 s small test ran to
  completion and was named only by the after-run check (Node's flag did not
  stop it). Second E2 case, proving the stop and the lane cap: call `runTests`
  with `laneBudget: 2` (lane timeout 4 s) on a temporary small file
  `tests/tmp-hung.test.mjs` with one test that runs about 6 s. Accept: the
  progress line shows `file timeout 4 s`; Node stops the file at about 4 s;
  the test or group is named in the failure lines; the run exits 1. Record output in `evidence/real-runner.md`, then
  remove the files and inventory entries and confirm `git status` shows no
  trace.
- **E3 full runs:** `./osgk-test`, `./osgk-test --integration` and
  `node scripts/pre-integration-check.mjs`; record pass/fail and lane lines in
  `evidence.md`.
- **E4 docs:** the edited `docs/testing.md` passages match E2 output.
