# Test rules, test groups and the testing standard

Use this guide when you propose, change, review or retire tests in the
OpenSpec Governance Kit's source repository. It has three parts:

- the [testing standard](#testing-standard): this repository's level under
  the kit's rule `verification.testing-standard`, and where this guide
  declares each item the kit's testing-guide template asks for.
- this repository's [test rules](#test-rules): its numbers for those limits,
  and the checks that enforce them. Read them before you add or change a test.
- the [current test groups](#current-test-groups): why each group of tests
  exists and when to reconsider it.

A group is a set of related tests judged together, because they protect the
same behaviour or share most of their setup and upkeep.

Which file runs in which tier is listed only in
[`scripts/test-inventory.mjs`](../scripts/test-inventory.mjs). Do not copy
that list here. Update this guide when a group's purpose, protected risk,
shared setup, trigger, limits or reason to reconsider changes, not for every
ordinary test added to an unchanged group.

## Testing standard

The kit's rule `verification.testing-standard` is the standard; print it
with `./osgk rule verification.testing-standard`. This section follows the
kit's testing-guide template and does not repeat the rule. The numbers are
this repository's own, measured on its reference machine, this 4-CPU VPS.

### Level

**Growing** (owner, change `testing-standard`). Several agents share this
host, and the full pre-integration check once grew from about 175 s to about
520 s ([Test rules](#test-rules)).

### Every level

- **Sizes.** [Sizes](#sizes) and the [static check](#static-check). This
  repository has no large tests (owner, 2026-11-16).
- **Lanes.** The change lane is one entry point's run
  ([How the entry points run](#how-the-entry-points-run)). There is no slow
  lane, because there are no large or long tests.
- **Budgets and timeouts.** [Sizes](#sizes) and
  [Budget and timeout](#budget-and-timeout).
- **Time target.** The change lane's 120 s budget, and 15 s for the fast
  tier. The lowest supported runtime is not yet met
  ([Lowest supported runtime](#lowest-supported-runtime)).
- **Failure reporting.**
  [How the entry points run](#how-the-entry-points-run).
- **Limits list.** `TEST_LIMITS`
  ([Entry rule and the limits list](#entry-rule-and-the-limits-list)), and
  the [kit check limits](#limits).
- **Quarantine.** The `skip` option of `node:test`, with the follow-up's
  name as its reason.

### Growing

- **Time classes.** Every test is short or moderate: the size budgets (1 s
  small, 10 s medium, 60 s a file) leave no room for a long test.
- **Limits check.** The [static check](#static-check) compares
  `TEST_LIMITS` with the merge base
  ([Entry rule and the limits list](#entry-rule-and-the-limits-list)).
- **Tests by changed path.** The kit's checks run by the
  [changed-files map](#while-you-work-the-changed-files-run), with a fallback
  to every checker; the
  [pre-integration check](#pre-integration-check-selection) skips the suite
  only for paths in its skip list. Neither selection is yet proven on a
  sample of real changes.
- **Lane time.** The `lane:` line of every run
  ([Budget and timeout](#budget-and-timeout)).
- **Slow-lane record.** None: there is no slow lane. A project with large
  tests keeps a record of each slow-lane run: the commit, pass or fail, the
  duration, the machine and the known failures. A project that also has a
  release process runs the slow lane before each release and keeps its
  record. Size limits and the lane timeout apply to every project. This
  guide does not say where the slow lane runs.
- **Cost review.** A test the delivery adds, or that a run reports as slow,
  whose recorded time is over half its size budget (0.5 s small, 5 s
  medium), or a file over 30 s.
- **Changed lines.** Not yet measured.

The items not yet met are follow-ups for idea coding-and-testing-standards.

### Share the host test lock

This rule applies when a project's heavy test runs share a host that has
`flock` with other projects. A project whose heavy runs never share a host
need not add the lock. It is guidance that the project's
own runner enforces. This repository's
[`scripts/host-test-lock.mjs`](../scripts/host-test-lock.mjs) is a working
example; it is not part of the kit's payload.

- **Heavy runs only.** The change lane, the integration check and completion
  or slow-lane checks take the host lock `/tmp/host-test.lock`. Fast tiers,
  single files and ad-hoc runs do not. Agents never wrap a command in `flock`
  by hand.
- **Short holds.** A test group is one runner invocation, bounded by its own
  declared timeout. One hold covers at most one test-group run. A check made
  of several groups releases the lock between groups. Holds never expire on
  their own.
- **Blocking waits.** A run waits for the lock by blocking, never by polling.
  Waiting, including between a check's groups, never counts toward lane or
  group time.
- **Shared details.** A separate holder process, which test processes do not
  inherit, holds the lock with `flock`. The holder writes
  `/tmp/host-test.lock.note` as JSON with `checkout`, `branch` and
  `startedAt`, and a waiting run names them. A holding run sets
  `OSGK_HOST_TEST_LOCK=held` for its children, and a nested run that sees it
  does not wait again.
- **No `flock`.** On a host without `flock`, such as Windows or macOS, the run
  warns once and continues without coordination.

## Test rules

These rules bind every test in this repository's `tests/` folder. They exist
because a full pre-integration check grew from about 175 s (2026-11-02) to
about 520 s (2026-11-12) through many reasonable local decisions, with no
number that could stop them. A review on 2026-11-15 found five causes:

- the testing guidance asked for "proportionate" tests and set no limit;
- defects from running tests in the wrong place were answered with heavier
  whole-world tests;
- reviews and incidents only ever added tests, and development scaffolding was
  kept as regression tests;
- "run once" became three to six runs across the lifecycle;
- heavy checks ran at the same time on a shared host, while agents treated
  long checks as normal.

Rules about proportion already existed and did not prevent this, so these
rules have numbers and automatic checks. The wider plan was the
test-suite-standards roadmap, which the owner cut on 2026-11-30; it is in
[`roadmaps/archive/`](../roadmaps/archive/).

### Sizes

Each `tests/*.test.mjs` file has exactly one size in `TEST_SIZES` in
[`scripts/test-inventory.mjs`](../scripts/test-inventory.mjs).

| Size | A test may | Budget |
| --- | --- | --- |
| `small` | Work in-process only: no subprocess, no `git`, no network. | 1 s per test |
| `medium` | Use temporary folders and `git` or `openspec` subprocesses. | 10 s per test |
| `large` | Not allowed. The owner decided on 2026-11-16 that this repository has no large tests and no slow lane, so a new large test is refused. | none |

A file of either size has a budget of 60 s. This per-file budget is this
repository's addition to the testing-guide template, which sets only per-test and lane
budgets. The change lane is the wall-clock total of one entry point's runs
(one `./osgk-test` tier, or the full pre-integration run). It has a budget of
120 s and a timeout of 240 s. The fast tier (`./osgk-test` without arguments)
has its own lane budget of 15 s and timeout of 30 s, so fast feedback stays
fast as the integration tier grows. A file's time is the sum of its top-level
test durations; module load time is not counted.

Because this repository has no large tests, it needs no slow lane, no
slow-lane result record and no release rule.

### Budget and timeout

Budgets are judged on the reference machine, this 4-CPU VPS (see
[measurements](#measurements-2026-11)). The timeout, twice the budget, is the
only thing that fails a run. After the run, the runner checks each test, file
and lane against its timeout from the recorded times: a test over 2 s (small)
or 20 s (medium), a file over twice its limit, or a lane over its timeout
(240 s, or 30 s for the fast tier). A time over budget but within the timeout
is printed and does not fail.

Node's `--test-timeout` bounds each whole file, not each test. The runner sets
it for each size group to the largest file timeout in the group (twice the
file limit, 120 s by default), capped at the lane timeout, and Node stops a
file that runs past it. So:

- a hung test runs until that group timeout before it is stopped;
- a file whose own limit is below the group's is failed and named after the
  run, not stopped at its own timeout;
- a file that Node stops appears as a failed entry named after the file path,
  judged against the per-test timeout, and the file's own line can be within
  its limit. The cancelled test's name is in Node's output and the full log.

The lane line reads `lane: N s of 120 s budget, 240 s timeout` (`of 15 s
budget, 30 s timeout` for the fast tier), with `(over budget)` or
`(over timeout)` added when it applies. If a run fails because the host was
busy, the message names the test or file and its limit.

### Entry rule and the limits list

New and changed tests meet these limits at once. An existing file that goes
over a default, or breaks a static rule, may have an entry in `TEST_LIMITS` in
the same inventory: a measured `fileSeconds` limit, an `exempt` list of rule
names (`clone`, `nested-runner`, `small-spawn`) with a `reason`, or both. An
exemption must give a non-empty reason saying why the exempted pattern is the
behaviour under test. The static check refuses an exemption without one.
Adding or changing a reason does not widen an entry.

The static check fails when, compared with the merge base of the default
branch, an entry is added (a renamed file counts as added), a `fileSeconds`
value is raised or an exemption is widened. Entries can only be lowered or
removed. `TEST_LIMITS` is empty at present.

The check reads the base's `TEST_LIMITS` as text and evaluates only that
literal, so the rest of `scripts/test-inventory.mjs` may import anything.
`TEST_LIMITS` itself must stay a plain object literal (optionally inside
`Object.freeze`); anything else makes the base unresolved.

A `ratchet` failure has no override, and no change may skip, weaken or bypass
the check by itself. Fix the test so that the entry or raise is not needed.
Otherwise the route is the testing standard's: an explicit owner-approved
planning decision that records the reason and the measurement.
The static check cannot see that approval and still fails such a change, so
the plan must say how that failure is handled.

### Lowest supported runtime

The testing standard asks for the change lane to run on the lowest runtime version the
project supports. This repository does not meet that part. The kit declares no
lowest Node.js version, and the runner starts tests with the Node that invokes
it (`process.execPath`; v22.23.3 on the reference machine at the 2026-11
measurements). CI uses Node 22.

### Static check

`node scripts/test-rules.mjs --check` runs the static check by itself. Both
entry points run it before any test, and stop with a non-zero exit when it
fails. It reports:

- `no-size`, `large-size`, `stale-size`: a file has no size, has a size other
  than `small` or `medium`, or a size entry names a missing file.
- `small-spawn`: a small file imports `child_process` or the Git isolation
  helper.
- `nested-runner`: a test file passes `--test` as a process argument, or
  imports `run` (alone or beside a default import) from `node:test`, which
  would run the test runner inside a test.
- `clone`: a test file runs `git clone`.
- `stale-limit`: a `TEST_LIMITS` entry names a missing file.
- `exempt-no-reason`: a `TEST_LIMITS` entry exempts a rule and gives no
  non-empty `reason`.
- `ratchet`: a limit or exemption was added or raised, as above. See the
  entry rule for what to do about it.
- `ratchet-base-unresolved`: the merge base could not be read. The
  pre-integration check fails closed on it. `./osgk-test` prints a warning and
  still runs the other rules and the tests, so a missing remote does not stop
  everyday work.
- `check-ratchet`: a budget in `.openspec-kit/bin/check-limits.json` was raised ("Kit check limits and the changed-files run").

The check reads file text, so it does not see spawning that happens only
inside modules a test imports. The small-test timeout catches the cost of
that. Write tests so that the check does not need to: if a test needs a
process, give the file the `medium` size.

### How the entry points run

`./osgk-test` and `scripts/pre-integration-check.mjs` both call the runner in
[`scripts/test-rules.mjs`](../scripts/test-rules.mjs). It refuses (names, and
runs nothing) any selected file without a size, runs one `node --test` per
size with that group's file timeout, and prints each file's time against its
limit and the lane line. Every file of the selected tier or suite runs; no
file is skipped except by the pre-integration check's
[skip mode](#pre-integration-check-selection).

After the lane line, the runner prints one line per failing test, such as
`test-rules: failed: tests/a.test.mjs: "test name"`, and one for any size
group that exits non-zero without a failing test, such as
`test-rules: failed: medium run exited with status 1; no failing test was reported`.
Its last line is `test-rules: full output: <directory>`. That directory is
under the system temporary folder (`osgk-test-logs/`) and holds `small.log` and
`medium.log` with each run's full output, including every failure's details.
The newest 20 run directories are kept and older ones are removed. No log is
created when the static check fails or a file has no size, because no tests
run.

### One test run at a time per host

This repository follows the [host test lock rule](#share-the-host-test-lock).
Heavy runs hold one host-wide lock, `/tmp/host-test.lock`:
`./osgk-test --integration`, the pre-integration check and the kit's
`check-all.mjs` each hold it for their own run. The fast tier (`./osgk-test`)
does not take the lock and never waits behind a heavy run. Other projects and
older checkouts are not coordinated unless they follow the same rule.

Each heavy test run here is one test group in the rule's sense: one `runTests`
call, which itself starts a `node --test` process per size. The pre-integration
check runs this repository's tests and then the kit's checks as separate
holds, so the lock is released between them. The limits are:

- the 240 s lane timeout fails the run after it ends, but does not stop it;
- each `node --test` process is stopped by its per-file timeout;
- the pre-integration check is also stopped by its 600 s check timeout, which
  excludes time spent waiting for the lock.

The lock is taken after the static check and the size refusal, before the lane
timer starts, so waiting does not count toward lane time.

- **Holder note:** the holder writes `/tmp/host-test.lock.note` (checkout,
  branch, start time). A run that finds the lock busy prints
  `waiting for the host test lock held by <checkout> (<branch>) since <time>`
  (or `held by an unknown run` when there is no readable note), waits, and then
  prints `waited N s for the host test lock`.
- **Holder process:** a separate `flock` process holds the lock, so test
  children never inherit it. It is released when the run ends or dies,
  including by SIGKILL.
- **Marker:** a run that holds the lock sets `OSGK_HOST_TEST_LOCK=held` for its
  children. A nested run that sees it does not wait again. Tests of the lock
  remove the marker from their environment.
- **Warnings:** where `flock` is missing, the run prints
  `flock not found; running without the host test lock` and runs without
  coordination. If the lock cannot be taken for another reason, it prints
  `the host test lock could not be taken (<reason>); running without it`.
- **Holder line limits:** for a run started with `--ref` (such as the
  pre-integration check), the note shows the temporary worktree path and
  `HEAD` rather than the original checkout and branch.
- **Timeout:** the wait does not count against the 600 s integration-check
  timeout. The runner reports its waits through the file named in
  `OSGK_LOCK_WAIT_FILE`, which the kit's integration check reads when its
  timer fires (a wait still in progress is recorded as `waiting-since`). Tests
  of the lock remove this variable from their environment.

The lock adds no queue order, position, estimate or status command.

### CI on GitHub Actions

`.github/workflows/tests.yml` runs on each push to `main` and on manual
`workflow_dispatch`. On a GitHub-hosted `ubuntu-latest` runner with Node 22,
it installs `@fission-ai/openspec@1.14.1` and logs `nproc`, memory and the Node
and OpenSpec versions. It then runs, in order:

1. the fast tier, `./osgk-test`;
2. the kit's checks, `node .openspec-kit/bin/check-all.mjs`;
3. the entry-file check,
   `node .openspec-kit/bin/osgk.mjs agents-block check --entry-files`;
4. the change lane, `./osgk-test --integration`.

The runner's test logs (`/tmp/osgk-test-logs/`) are uploaded as the
`osgk-test-logs` artifact whether the run passes or fails, and are kept for 14
days.

The workflow only reports. It is not a required check, and no lifecycle step
reads its result: the completion step (`change.complete`) and the
pre-integration check decide from local results. The job has a 30-minute
timeout, read-only permissions and no secrets, and a newer run of the same ref
cancels an older one.

Hosted runs print `ratchet-base-unresolved` and do not check the limits
ratchet: the checkout has no `origin/HEAD`, and on `main` the base would be the
commit itself. Local runs and the pre-integration check still enforce it.

### Measurements, 2026-11

These figures were measured on the test suite as it stood before the cutover,
which held many v1 test files that the cutover removed. They name the
reference machine and show the scale; they are not current per-file times.

- On 2026-11-15, on this VPS (4 CPUs, Node v22.23.3), the 23 files of the
  enforced lane took about 12 s, Node start-up included. The slowest single
  test took 5.3 s, and no file was near its 60 s budget.
- On 2026-11-17, on a 2-CPU, 7.9 GiB hosted runner, the fast tier took 3.9 s
  and the change lane 204.4 s: over its 120 s budget, under its 240 s timeout.

The per-file tables and raw output are in the archived `test-rules` change.

## Kit check limits and the changed-files run

The kit's own checkers (`.openspec-kit/bin/check-*.mjs`) run through
`node .openspec-kit/bin/check-all.mjs`. Two files beside it control them:

- `.openspec-kit/bin/check-map.json` maps kit files to the check groups that
  cover them. An entry names groups (`"complete:3,7"`) or a whole checker
  (`"records"`).
- `.openspec-kit/bin/check-limits.json` gives every group a budget in seconds,
  and the full run a budget. Each timeout is twice its budget.

### While you work: the changed-files run

Run `node .openspec-kit/bin/check-all.mjs --changed`. It compares your working
tree with the default branch's merge base and runs only the groups that cover
what changed, in parallel. Add `--list` to see the selection without running
it.

It runs more than the map says when it cannot be sure:

- a changed kit file with no map entry runs every checker;
- a change to `check-all.mjs`, the map, the limits list or `check-lib/` runs
  every checker.

When you add a check group or a kit file, add its map entry and its limits
entry in the same change.

### Limits

- A group over its budget but within its timeout is reported, not failed.
- A group over its timeout is stopped, and the run fails and names it.
- A group with no limits entry fails the run.
- The full run has its own budget and timeout.

Limits only go down. The static check (`node scripts/test-rules.mjs --check`)
reports `check-ratchet` when a change raises a budget above its value at the
default branch's merge base. Raising
one needs the owner's yes, recorded in the change that raises it. Adding an
entry for a new group, lowering a budget or removing a removed group's entry
passes.

### The full run

The full run (`check-all.mjs` with no selection) happens once, in the
pre-integration check at completion ("Pre-integration check selection",
below). No plan or session needs it during development.

## Test-run budget (interim guardrails)

These limits hold until the kit's test framework replaces them. A plan or
session may exceed one only with the owner's yes, naming the limit.

1. **Targeted runs only.** Each task names the checkers or test groups that
   cover its files, and runs those once after its edit. For the kit's own
   checks that is `node .openspec-kit/bin/check-all.mjs --changed`. A failure
   is fixed, then only those checks are rerun. Never rerun a failure to see if
   it passes. No plan or session requires a full run of every checker.
2. **Time limit per run.** A single test command runs for at most 10 minutes.
   A command that would take longer is split, or narrowed to the groups that
   cover the change.
3. **Time limit per execution session.** When an execution session's
   (`change.execute`) test time adds up to 45 minutes, it stops starting new
   runs, checkpoints and escalates to plan review (`review.planning`) with what
   it has measured.
4. **A run budget in every plan.** The plan's tasks file states the targeted
   checkers for each task group and an estimated total test time. An estimate
   over 30 minutes needs the owner's yes.
5. **No multiplying proof rules.** A plan may not require "best of N",
   repeated passes per host, serial one-at-a-time sweeps, or before-and-after
   timing of many units. Plan review flags any such rule as a finding.
6. **Timing work is opt-in.** Speed measurements happen only in a change whose
   outcome is speed, and use one timed run per unit.

These rules cover the development loop. They do not change the
pre-integration check that the completion step runs.

## Pre-integration check selection

[`scripts/pre-integration-check.mjs`](../scripts/pre-integration-check.mjs) is
this repository's declared pre-integration check
(`.osgk/integration-check.yaml`, 600 s timeout). It runs this repository's
tests under the test rules, then the kit's own checks by path, never through
`./osgk`, so that the kit under test is the one that runs:
`node .openspec-kit/bin/check-all.mjs`, then
`node .openspec-kit/bin/osgk.mjs agents-block check --entry-files`.

The script owns the skip list (`roadmaps/`, `improvements/`,
`openspec/changes/`) and the tests that still run when the suite is skipped.
When every changed path, compared with the default branch's merge base, is in
the skip list, it runs only those tests and the kit's `records` checks.
Otherwise it runs the full suite and every kit check. `.openspec-kit/` is not
in the skip list, so a change to the kit always runs everything. Any
uncertainty also runs everything: an unresolved default branch, a failed Git
step, an empty diff, or a changed `model-roles.yaml`. The script prints the
chosen mode. It stops at the first failing part: a failed static check or test
run starts no kit check, and the last lines are then the runner's failure lines
and the path of its full log, so the integration check's kept tail of 40 lines
and 4,000 characters still names the failing test and the log. When every part
passes it ends with a `mode=… base=…` summary line.

A test that reads a skip-list folder from the real repository, rather than a
temporary fixture, must be added to the script's skip-mode tests, or the
folder removed from its skip list. Otherwise a change to that folder would
skip the test.

## Git fixtures

A test file that runs Git imports `./support/git-isolation.mjs` as its first
import, and `osgk-test` preloads it. The helper removes inherited
repository-location variables such as `GIT_DIR`, and gives Git a temporary
global fixture identity. Without it, a fixture's `git init` can reinitialise a
real repository named by an inherited `GIT_DIR`, and a later `git config` or
commit then writes into that repository. Never write identity with
`git config user.*`. Rely on the helper's identity, or pass
`-c user.name=… -c user.email=…` for one command.
`tests/git-isolation.test.mjs` checks both rules. Its scan sees only direct Git
spawns, so a file that runs Git only through imported modules relies on the
`osgk-test` preload.

## Temporary folders

A test removes every temporary folder, worktree and process it creates,
including when it fails. A passing suite does not show that it did, so the
runner proves it mechanically, as below.

- **Make folders with the helper.**
  [`tests/support/temp-dir.mjs`](../tests/support/temp-dir.mjs) has two
  functions. `tempDir(t, prefix)` makes a folder in the system temporary
  folder and removes it when the test `t` ends, even if the test fails.
  `fileTempDir(prefix)` is for a folder made outside any test, such as
  module-level setup; it is removed when the process exits. Do not make
  folders with a file-level `after()` hook: on Node 22 such a hook ran before
  the file's tests, so it removed nothing.
- **Each run has its own folder.** `runTests` in
  [`scripts/test-rules.mjs`](../scripts/test-rules.mjs) creates an
  `osgk-test-run-*` folder, gives it to every test process as `TMPDIR`, `TMP`
  and `TEMP`, and removes it at the end, even if a test process was killed.
  The timing folder and the run logs (`osgk-test-logs`) stay outside it.
- **The guard.** After the tests, the runner lists that folder. If any
  `osgk-*` entry is left, the run fails and prints
  `test-rules: temporary entries left by tests: <names>`. The guard ignores
  `osgk-test-logs`, the runner's own log folder, which a test that runs the
  runner in-process makes inside the run folder. The guard checks only
  `osgk-*` entries; other names are removed with the run folder but not
  checked. `leftoverTempEntries` in `scripts/test-rules.mjs` makes the
  decision, and `tests/test-rules.test.mjs` tests it.

## Current test groups

Each test proves a named claim that no other test already proves, at the
cheapest level that proves it faithfully. Count a test's whole burden
(building, setup, running, diagnosis, cleanup, upkeep), not only its run time.

### Fast tier

| Group | Purpose and credible risk | Apparatus and total burden | Trigger, limitation, and reconsideration |
| --- | --- | --- | --- |
| `git-isolation` | Protect real repositories from test fixtures: an inherited `GIT_DIR` cannot redirect a fixture's Git commands, no test writes identity with `git config`, and every test that spawns Git imports the helper. | One temporary Git repository and a scan of the test files. | Run for changes to `tests/support/git-isolation.mjs` or to how tests spawn Git. The scan sees only direct Git spawns (see [Git fixtures](#git-fixtures)). |
| `roadmap-organization` | Protect the archived roadmap collections: no loose files at the top of `roadmaps/` except its `README.md`, date-free names for any active collection, roadmap-owned review and reference history kept with its collection, and links that resolve from their final locations. Links in archived records to paths the cutover retired (the v1 kit, its skills and its specs) are accepted as history. | Reads the real `roadmaps/` tree and resolves its links; no repository fixture. Low burden. | Run for roadmap storage, navigation or archive changes. It also runs in the pre-integration check's skip mode, because it reads a skip-list folder. It does not test strategy quality; reconsider when the archive's layout or links change. |
| `pre-integration-selection` | Protect the integration gate: this repository's pre-integration check must never skip the full suite for a kit, script or test change, and any uncertainty must run it. | Temporary Git repositories, including a detached two-parent merge and quarantine-style object directories; no network or model. About one second. | Run for changes to `scripts/pre-integration-check.mjs` or its suite selection. It proves the selector's decisions, not a full run of the check; reconsider if the kit offers its own area-based selection. |
| `test-rules` | Protect the test rules themselves: every static rule, the limits ratchet and its base cases, per-file limit and timeout outcomes, the group file timeout, refusal of unsized files, failure lines and the temporary-folder guard. | Pure functions called with inline inputs; no repository fixture, subprocess or Git. Under a second. | Run for changes to `scripts/test-rules.mjs` or to the sizes and limits in `scripts/test-inventory.mjs`. It proves the rule logic, not that `osgk-test` or the pre-integration check wire it in; real runs of those commands show that. |

### Integration tier

| Group | Purpose and credible risk | Apparatus and total burden | Trigger, limitation, and reconsideration |
| --- | --- | --- | --- |
| `cutover-swap` | Protect the one-shot cutover tools: `scripts/cutover-swap.mjs` removes v1, moves and rewrites the kit, stages the result and reports the tree, trailer and literal path list; `--expect` passes on the recorded inputs after the change folder moves and refuses a changed input before changing anything; a leftover under `.openspec-kit/` is refused by name; argument errors and a dirty checkout are refused. `scripts/cutover-complete.mjs` makes the swap commit, checks, tags `v1-final`, integrates (local-only or published) and stops at the first failure; `scripts/cutover-finish.mjs` refuses other sessions, a dirty checkout or a missing result, then fast-forwards, clears v1 leftovers, checks and records its result. | Small fixture repositories holding a v1-shaped tree and the real kit modules the swap uses, a bare origin, a primary checkout with a stand-in `osgk`, and a linked worktree; no network or model. Medium size. | Run for changes to the three cutover scripts or to the kit code they import. These tools ran once, at the cutover, and stay as its record. It proves their behaviour on fixtures, not on this repository's real history. The real `integrate` needs GitHub, so for publication it proves only the shape of each step and the stop at the first failure. Reconsider retiring the group and the scripts once no way back through them is needed. |
| `openspec-archive-transaction` | Protect the OpenSpec CLI's archive behaviour that the kit relies on: synchronization, warnings, blocking, spec retirement, collisions that leave no partial state, rollback and recovery from a partial state, and a cross-device move failure. | Bounded temporary repositories and the real OpenSpec CLI, which CI installs. Filesystem state is necessary; setup and diagnosis are material. | Run for archive or OpenSpec version changes. Narrow only if OpenSpec supplies equivalent transactional proof. |
| `osgk-release-bundle` | Protect the kept release tooling: one platform-neutral GitHub publication sequence; attestation retries that repeat only the unfinished verification; a stop before publication when the source commit is not pushed; tag suggestions and predecessor identities; a build from the canonical source that leaves a dirty caller unchanged; tar flags chosen by tar implementation; a payload equal to the install manifest, with a stop when a manifest line names nothing; identical repeat bundles with each file's hash; and the root launchers. | One disposable committed candidate snapshot (a fresh repository sharing the source's objects read-only; no clone and no source write), a separate bare remote built with `git init --bare` and `push`, and temporary bundles. Packaging and identity diagnosis are material. | Run for payload, packaging, predecessor or publication changes. It makes no claim about a real publication; the first v2 release is the release step of the action-framework idea. Reconsider when packaging gains a smaller accepted boundary. |
| `host-test-lock` | Protect the host test lock: a busy lock prints the holder line, waits and reports the wait; waits are reported through `OSGK_LOCK_WAIT_FILE`; the marker skips the lock; a missing `flock` or a lock that cannot be taken warns and runs uncoordinated; the lock is released when its holder is killed; the fast tier never waits while heavy runs do. | Real `flock` processes on a temporary lock path; cases that need `flock` are skipped where it is missing. | Run for changes to `scripts/host-test-lock.mjs` or the runner's lock use. It proves the lock on this host, not coordination with other projects' runners. |

### Keeping the groups useful

These groups are current reasons, not permanent entitlements. Review their
total cost when scope or apparatus grows materially. Remove, merge, re-tier
or narrow a group when its distinct protection no longer earns its cost. Keep
faithful protection of integration, platform and release behaviour even when
it is expensive.

A change's own evidence records what was observed and decided at delivery
time. This guide records the current reasons. The executable inventory decides
what runs in each tier.

## Agent session evidence transport

For an authorized, sanitized agent-session archive, publish the primary record
as UTF-8 JSONL files grouped by conversational turn. Use
[`scripts/project-sanitized-session-turns.py`](../scripts/project-sanitized-session-turns.py)
on the retained `.jsonl.gz` archive. It copies each sanitized JSONL row byte
for byte, splitting large turns into numbered parts at row boundaries, so that
each text file can be fetched directly from GitHub. Keep the gzip as an
archival copy.

Publish the generated turn-file index and manifest with the evidence. The
manifest records every part's path, SHA-256, source-ordinal range, row count,
tool-call count and tool-output count. It also records the hash of the whole
sanitized stream, and checks that the text files, joined in order, equal the
decompressed archive exactly. Check the archive's redaction and exclusion
rules before publication. A projection does not reopen a frozen source cutoff,
recover truncated tool output, or authorize a new agent run.
