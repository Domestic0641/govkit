# Bound the check-all run time

## Why

`node openspec-kit2/bin/check-all.mjs` is the complete check that the
action-framework work runs before every delivery handoff and after every merge
with `main`. On the 4-core host it now takes far longer than an agent tool call
can wait, so agents lose the result and run it again, which makes the host
slower still. This blocks the non-GitHub local-integration change (K2 on the
action-framework roadmap), which must merge `main` and pass a full run.

Observed on 2026-11-27:

- A full run took 519 s (load 5–12). K2's own run took 994 s, of which
  check-complete took 929 s. check-complete alone took 430 s, against 135.9 s
  on 2026-11-25.
- Each checker runs its groups one after another in one process. The slowest
  groups are check-complete 10 (117 s), 12 (93 s), 17 (60 s), 15 (36 s) and
  6 (29 s). check-session and check-actions are also serial.
- Agent tool calls stop at about 120 s. K2's run of groups 22 and 23 left an
  empty log; other long runs stopped the same way.
- Several heavy runs shared the 4 cores at once (two check-alls, a dagster
  pytest run, pbi-tools). check-all does not take the shared host test lock
  (`/tmp/host-test.lock`).
- `check-all complete:10,12` passes a plain `10`, but check-complete reads only
  `--only=`, so it silently runs every group.
- `openspec-kit2/` is outside the pre-integration check and outside the limits
  in the testing standard, so nothing else bounds these run times.

## What Changes

- check-all runs every group of every grouped checker as its own process, at
  most `--jobs` at once (default: the number of cores), longest first by the
  times saved from the previous run. Checkers without groups (framework,
  server, trace) still run whole. check-execute still runs alone after the
  others.
- `--detach` starts the run in the background with a log and a status file and
  returns at once. `--status` prints progress, or the final summary when the
  run has ended. A second `--detach` while a run is going reports that run and
  starts nothing.
- check-all holds the shared host test lock for the whole run, so a second
  OSGK heavy run waits instead of competing for the cores. Each unit is
  stopped after 600 s and the whole run after 15 minutes; either limit
  releases the lock. The owner approved this departure from the kit's
  "releases the lock between groups" rule on 2026-11-27 (Plan Review round 1,
  decision A), because check-all's units run at the same time.
- `complete:<groups>` passes `--only=<groups>`, so the named groups are the
  only ones that run.
- One short guidance paragraph in `openspec-kit2/README.md` and
  `openspec-kit2/docs/test-environment.md`: start the full run with
  `--detach` and poll `--status`; run one at a time; while working, run only
  the changed checker or groups.

check-all remains a complete check: every group of every checker still runs
and must print its result line.

## Outcome

check-all stays a complete check but finishes in about 3 minutes on a quiet
4-core host (the parallel phase plus check-execute's alone time). It can be
started and followed within the agent tool-call limit. It does not run at the
same time as other OSGK heavy runs that take the host test lock. Runs from
other projects (for example dagster pytest or pbi-tools) are not coordinated
by the lock; for those, the existing rule to check the load first still
applies. K2 can then merge `main` and finish.

Owner decisions B and D of Plan Review round 1 (2026-11-27) set this wording,
replacing "about 2 minutes" and "other heavy test runs".

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `openspec-kit2/` is a non-normative design and governs nothing; no
accepted requirement or scenario changes (`skip_specs: true`).

## Impact

- Code: `openspec-kit2/bin/check-all.mjs` only. No checker or test content
  changes.
- Docs: `openspec-kit2/README.md` (bin table row for check-all and the "Which
  checkers to run" paragraph) and `openspec-kit2/docs/test-environment.md`.
- Local, uncommitted files: a timings cache and the detached run's log and
  status file, kept outside the repository tree.
- Reuses `scripts/host-test-lock.mjs` (`acquireHostTestLock`) unchanged.

## Origin and roadmap relationship

- **Route:** standalone, decided by the owner after disclosure (2026-11-27).
  The change supports K2 (non-github-local-integration) on the
  action-framework roadmap without changing K2's scope, order or cutover. No
  roadmap status or link is written.
- **Order:** this change goes through Plan Review, Change Execute, Change
  Review and Change Complete into `main`; then K2 merges `main`. K2 does not
  touch `check-all.mjs` (its diff from `main` changes only 8 lines of the
  README), so that merge should be clean.
- **Owner confirmation:** "Appprve" (2026-11-27). It approves this plan, the
  standalone route and Change Execute of the stable reviewed plan.
- **Publication policy:** the recorded `balanced` policy applies.
- **Improvement packets:** scanned `improvements/features/`. None is adopted.
  `area-based-test-selection` is related (choosing tests by changed area) but
  is a separate, larger decision and stays unchanged. The others are
  unrelated.

### Removed or routed

- Enforced per-checker time budgets, and bringing v2 checkers under
  `testing-and-evidence.md`: a rule decision for the roadmap before cutover.
- Making check-complete group 10 cheaper, and any other change to test
  content.
- Area-based test selection (the improvement packet above).

### Baselines

- Smaller (only the `complete:` fix and guidance): rejected. A full run still
  takes 8–16 minutes and is cut off by the tool-call limit.
- Larger (budgets, testing rules, area selection): rejected for now. These need
  roadmap decisions and would delay K2.
- Retained complexity: per-group processes fix the serial run time; `--detach`
  fixes the tool-call cut-off; the host lock (with its time limits) fixes
  stacked OSGK heavy runs. Each answers one observed cause. check-interface
  runs whole because its group 9 checks the output of the other groups.
  Plan Review round 1 added no new work, apart from the guidance live check
  (decision C).
