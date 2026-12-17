# Testing guide

This repository's guide under `govkit/standards/testing.md`. It binds this
repository only.

## Level

Growing, set in `check.level` in `govkit.yaml`, which is the level's one
source. The owner's decision of 2026-12-06 ("Yes to record fixes and to
'growing'") was made on that day's measurement (historical, not the current
limits): the everyday run took 230 s against a 300 s limit, three changes
shared one machine, and a release depends on the run.

## Every level

- **Sizes.** Small: runs in the process and starts nothing. Medium: makes
  temporary git repositories or starts the kit's command; most of the
  kit's tests. Large: starts a real agent session; none is in
  `tests/govkit/`. A test's size is seen from what its file sets up.
- **Lanes.** The everyday run is every file in `tests/govkit/`
  (`node --test "tests/govkit/*.test.mjs"`, the check in `govkit.yaml`),
  scoped per project (`exclusive: project`). The slow lane holds the
  17 long test files (`≥ 15 s` in `plans/normal-architect-ladder/test-times.json`,
  moved to `tests/govkit-slow/` by owner decision on 2026-12-17) plus the
  scratch trial (`tests/scratch-trial/README.md`) and the trial of the four
  ways (`govkit/audit/four-ways-trial.md`). **Temporary rule (remove when
  `split-oversized-test-files` reorganizes the test suite after
  `unified-planner-and-fast-execution`):** do not run the whole slow lane
  on every change, and do not rely on GitHub CI for it; instead, whenever a
  change touches code covered by a file in `tests/govkit-slow/`, pin the
  affected slow test file(s) in a task's `Proof:` so the worker and
  `deliver-check` verify them once, and run
  `node --test tests/govkit-slow/*.test.mjs` once before cutting a release.
  Defer reorganizing `tests/govkit-slow/` until after
  `unified-planner-and-fast-execution` lands. A slow-lane failure outside a
  change's scope is filed as a follow-up and blocks no unrelated change.
  The trial of the four ways is made again when a change alters the planning
  card's steps for a way or the routes of that way, and then only for the
  ways the change touches. A way is retired from it once two changes in a
  row pass it without touching it.
- **Once per change.** The everyday run is made once, by the delivery
  check, on the change merged with `main`. Acceptance and the merge reuse
  that result; it runs once more at the merge only when `main` has moved
  since (the owner, 2026-12-06: "A"). A worker runs only the named tests of
  its own task. Reviewers and the planning session run none by hand.
- **Limits.** Each has one source, a setting in `govkit.yaml`; the figures
  here repeat it for the reader.
  - A test file: 30 s (`check.file_limit`), compared with the file's time
    in the everyday run. A time in the run is not the file's time alone: it
    leaves out the start of the process and depends on what runs beside it.
  - The everyday run: 90 s expected (`check.timeout`, with its ceiling), on
    Node 22 on this host (4 cores).
  - A run over its limit passes and is reported; it is never failed for
    its time. The everyday run is stopped only at 360 s, four times its
    limit, as a hang.
- **Measured times.** None is kept here. The delivery check of each change
  records the everyday run's time and each file's time in the run
  (`plans/<name>/test-times.json`), and reports each file over the file
  limit in the review's mechanical check, under the project check line.
- **Failure reporting.** The delivery check records the names of the
  failing tests and the path of the full output.
- **Limits list.** No file is allowed over the file limit. The files over
  it are those the delivery check reports: one a change added or changed is
  settled at its review, by trimming it or by the owner allowing it at
  acceptance; one the change did not touch gets a follow-up, offered once.
- **Quarantine.** `test.skip` with a comment naming the follow-up that
  tracks it.

## Growing

- **Time classes.** Not used: sizes are enough at this suite's size.
- **Limits check.** The delivery check: see "Measured times" and "Limits
  list" above.
- **Tests by changed path.** Not yet proven. No selection is used: every
  change runs the whole everyday run.
- **Lane time.** The delivery check prints and records the everyday run's
  time against its limit. A run over the limit is noted as running long,
  and a follow-up is offered once for that change.
- **Slow-lane record.** Each scratch trial's log goes to `govkit/audit/`
  with its commit, cost, command count and refusals; the planning session
  files what it found as follow-ups.
- **Cost review.** A new test file expected to take over 20 s alone is
  named in the plan's Tests section with its reason.
- **In memory first.** A decision is tested as a plain function, with no
  repository: `govkit/examples/small.example.mjs` shows the kind, with the
  fake clock in `govkit/examples/clock.mjs`. A test that needs a repository
  uses `built`, as below.
- **Fresh repositories are copied.** Each case starts with a full copy of
  one cached pristine one-commit `main` repository per test process, through
  `inRepo` in `tests/govkit/fixtures.mjs`. The case's copy is removed after
  it ends or fails, and the cached template is removed when the process
  exits.
- **Starting states are copied.** A starting state that takes seconds to
  build (a project with approved items, an opened and planned change) is
  built once in a test process and copied into each case, through `built`
  in `tests/govkit/fixtures.mjs`. This is the default for a new slow test:
  building such a state again for every case is the cost the copy
  removes. A case builds fresh instead when:
  - an argument to the build step is a function, or holds the case's own
    path;
  - the case checks what the build step itself writes or prints;
  - the state has a clone or a remote: only the case's one folder is
    copied.
- **Changed lines.** Not yet measured.
