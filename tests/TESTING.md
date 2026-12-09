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
- **Budgets and timeouts.** A test file: 60 s alone. The everyday run:
  180 s. A run over its budget passes and is reported; it is stopped only
  at four times the budget, as a hang. The runner's timeout bounds the
  whole run.
- **Time target.** 180 s for the everyday run, on Node 22 on this host
  (4 cores). Measured 2026-12-07: about 160 s for the run; the files alone
  sum to 382 s.
- **Failure reporting.** The delivery check records the names of the
  failing tests and the path of the full output.
- **Limits list.** None: no file is over 60 s alone. The five longest,
  measured alone on 2026-12-07: `deliver` 46 s, `complete-merge` 45 s,
  `hand-packets` 43 s, `complete-clones-and-checks` 42 s,
  `hand-rereview` 32 s.
- **Quarantine.** `test.skip` with a comment naming the follow-up that
  tracks it.

## Growing

- **Time classes.** Not used: sizes are enough at this suite's size.
- **Limits check.** None yet; the limits list is empty.
- **Tests by changed path.** Not yet proven. No selection is used: every
  change runs the whole everyday run.
- **Lane time.** The delivery check prints and records the run's time
  against the target. When two runs in a row are over 180 s, a follow-up
  is offered.
- **Slow-lane record.** Each scratch trial's log goes to `govkit/audit/`
  with its commit, cost, command count and refusals; the planning session
  files what it found as follow-ups.
- **Cost review.** A new test file expected to take over 20 s alone is
  named in the plan's Tests section with its reason.
- **Changed lines.** Not yet measured.
