# Testing guide

This repository's guide under `govkit/standards/testing.md`. It binds this
repository only.

## Level

Growing. The owner's decision of 2026-12-06 ("Yes to record fixes and to
'growing'"), on that day's measurement: the everyday run took 230 s against
a 300 s limit, three changes shared one machine, and a release depends on
the run.

## Every level

- **Sizes.** Small: runs in the process and starts nothing. Medium: makes
  temporary git repositories or starts the kit's command; most of the
  kit's tests. Large: starts a real agent session; none is in
  `tests/govkit/`. A test's size is seen from what its file sets up.
- **Lanes.** The everyday run is every file in `tests/govkit/`
  (`node --test "tests/govkit/*.test.mjs"`, the check in `govkit.yaml`),
  one run at a time on this machine. The slow lane is the scratch trial
  (`tests/scratch-trial/README.md`), started by the planning session with
  the owner's yes, before a release that changes cards, records or routes.
  A slow-lane failure is filed as a follow-up and blocks no change.
  The trial of the four ways (`govkit/audit/four-ways-trial.md`) is in the
  slow lane too: real sessions at the six moments where a way can go wrong.
  It is made again when a change alters the planning card's steps for a
  way or the routes of that way, and then only for the ways the change
  touches. A way is retired from it once two changes in a row pass it
  without touching it.
- **Once per change.** The everyday run is made once, by the delivery
  check, on the change merged with `main`. Acceptance and the merge reuse
  that result; it runs once more at the merge only when `main` has moved
  since (the owner, 2026-12-06: "A"). A worker runs only the named tests of
  its own task. Reviewers and the planning session run none by hand.
- **Limits.** Stated here and nowhere else in this guide; the settings
  that hold them are `check.timeout` and its ceiling in `govkit.yaml`.
  - A test file: 60 s, run alone.
  - The everyday run: 180 s expected, on Node 22 on this host (4 cores).
  - A run over its limit passes and is reported; it is never failed for
    its time. The everyday run is stopped only at 720 s, four times its
    limit, as a hang.
- **Measured times.** The table under "Measured times" below has every
  file's time alone. The everyday run's time is the one the delivery check
  records for each change; no other figure for it is kept here.
- **Failure reporting.** The delivery check records the names of the
  failing tests and the path of the full output.
- **Limits list.** Three files are over the file limit, each awaiting the
  owner's decision to trim it or to allow it over:
  `complete-merge` 89.7 s, `complete-clones-and-checks` 63.2 s,
  `action-corrections` 63.1 s. Until the owner decides, none is allowed
  over and no limit is raised.
- **Quarantine.** `test.skip` with a comment naming the follow-up that
  tracks it.

## Growing

- **Time classes.** Not used: sizes are enough at this suite's size.
- **Limits check.** None: no command checks a file's time against the file
  limit. The limits list is kept by hand from the measured times.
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

## Measured times

Each file in `tests/govkit/` run once alone with `node --test`, one after
another, on this host (4 cores, Node 22) on 2026-12-09, after the starting
states were made to be copied. The load is the host's one-minute load
average when the file started: other work was running on the host
throughout, at between 1.5 and 4.9. The times are therefore those of a
busy host, and are not comparable with a measurement made under a
different load.

| File | Seconds alone | Load at its start |
|---|---:|---:|
| `action-corrections` | 63.1 (over) | 4.88 |
| `action-intent` | 41.8 | 3.66 |
| `batch3b` | 5.1 | 2.36 |
| `built` | 2.7 | 2.33 |
| `check-route` | 29.4 | 2.47 |
| `complete-clones-and-checks` | 63.2 (over) | 2.02 |
| `complete-merge` | 89.7 (over) | 3.47 |
| `convenience` | 3.2 | 1.97 |
| `deliver` | 52.0 | 1.90 |
| `follow-up` | 22.1 | 1.54 |
| `foot` | 0.2 | 1.66 |
| `framework` | 0.6 | 1.66 |
| `git-store` | 2.0 | 1.66 |
| `hand-end` | 15.1 | 1.66 |
| `hand-packets` | 57.2 | 1.74 |
| `hand-rereview` | 48.6 | 1.95 |
| `hand-return` | 22.9 | 1.88 |
| `hold` | 4.3 | 2.09 |
| `install` | 27.2 | 2.08 |
| `integrate` | 7.7 | 2.45 |
| `launch-contract` | 2.7 | 2.46 |
| `launch` | 5.0 | 2.46 |
| `migrate` | 1.0 | 2.42 |
| `models` | 1.9 | 2.47 |
| `move-from-old-kit` | 19.0 | 2.47 |
| `open` | 31.8 | 2.75 |
| `plan` | 0.5 | 2.92 |
| `record` | 9.2 | 2.92 |
| `records` | 0.9 | 3.31 |
| `release` | 4.7 | 3.31 |
| `render` | 0.4 | 3.21 |
| `sweep` | 7.2 | 3.21 |
| `usage` | 4.3 | 3.10 |

The 33 files sum to 646.7 s. The everyday run takes less than the sum,
since it runs the files side by side; its time is in each change's
delivery check.

Measure a file again, alone and with the load noted, when a change alters
its setup or its waits, and replace its row.
