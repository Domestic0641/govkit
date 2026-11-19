# Proposal: the integration-check timeout excludes host-lock waits

## Why

The integration check's `timeout` measures elapsed wall-clock time, and that
includes time the declared command spends waiting for the host test lock. The
Kit's testing standard says waiting never counts toward lane or group time. On
a busy host, a correct change can therefore time out for a reason that has
nothing to do with the change (issue #134). Because waits are counted, projects
have declared large timeouts: OSGK declares 900 s and dagster-etl 3600 s. With
timeouts that large, the check no longer catches a hung suite quickly.

Roadmap Item 4b also calls for a 5-minute default, a 10-minute ceiling, a
distinct timed-out result, and a rule for disposing of large tests at Change
Complete. Issue #135 asks the contract to allow a per-size timeout floor above
"about twice the budget".

## Origin

- **Roadmap:** `roadmaps/test-suite-standards/roadmap.md`, Item 4b "timeout
  ceiling and large-test disposal", as published on `main` (last roadmap edit
  `e0557994`). This change delivers Item 4b's outcome. The roadmap is not
  edited by this change.
- **Issues:** #134 (the timeout counts host-lock waits) and #135 (allow a
  per-size timeout floor). Both are bundled here by owner decision and are
  linked and closed when the change lands.
- **Dependency superseded:** Item 4b listed dagster-etl's audit as a
  dependency. The owner bundled the work and superseded that dependency on
  2026-11-19. The lock-wait exclusion is what makes a 600 s ceiling safe
  without the audit's measurements.
- **Improvement packet scan:** no packet is used. `area-based-test-selection`
  was judged unrelated.

### Confirmed planning meaning

The owner confirmed this meaning on 2026-11-19 ("Approve") in source session
01a1f188-e006-768e-a30b-7af30c8277c3:

1. **Wait file.** The Kit passes the check command a file path in the
   environment variable `OSGK_LOCK_WAIT_FILE`. The command writes the total
   number of seconds it has spent waiting for the host test lock. The Kit
   extends the deadline by that amount: when the timer fires, the Kit re-reads
   the file and, if the extended deadline is still in the future, sets the
   timer again. A missing or unreadable file counts as no wait, so plain
   wall-clock time applies. The result record reports the seconds waited.
   OSGK's own runner writes the file.
2. **Limits.** Default timeout 300 s, ceiling 600 s. A timeout above 600 is
   `invalid-declaration`, and its reason names the migration step. OSGK's
   declaration goes from 900 to 600.
3. **Timed-out status.** A timeout reports the distinct status `timed-out`.
   It exits non-zero and routes to Change Execute in the same way as `fail`.
4. **Large-test disposal.** Change Complete deletes any large test the change
   added, unless the plan named it as the route's one allowed large test. The
   evidence records the commit that held the deleted test. This goes into the
   `osgk-change-complete` skill and the testing standard.
5. **Conditional parts.** A slow-lane result record (commit, pass or fail,
   duration, machine, known failures) is required only of projects that have
   large tests. A release rule is required only of projects with a release
   process.
6. **#135.** Each timeout is about twice its budget, or a stated per-size
   floor if that is higher.
7. **Upgrade notes** in `.openspec-kit/docs/pre-integration-check.md`.
   dagster-etl declares 3600: it either adopts the wait file and lowers its
   timeout, or holds its Kit version.
8. **Specifications and docs.** Spec deltas for `project-integration-check`
   and `test-suite-contract`, plus an update to `docs/testing.md`.
9. **Out of scope:** Item 5b, dagster-etl's adoption, any cap on the wait
   extension, and roadmap edits.
10. **Owner waiver (B):** no live behaviour check for the Change Complete
    disposal instruction. OSGK has no large tests, so no real run can exercise
    the instruction.
11. **Environment variable name (C):** `OSGK_LOCK_WAIT_FILE`.

Publication policy: `balanced` (root `AGENTS.md`).

### Baselines and retained complexity

- **Outcome baseline:** Item 4b's outcome plus #134 and #135, with nothing
  added.
- **Plan baseline considered:** take the lock in the Kit before starting the
  timer. This was rejected because the Kit cannot know which lock a project
  uses, and a check made of several groups releases the lock between groups
  and waits again. A file the command writes covers every wait, including
  waits between groups.
- **Pausing the timer** was rejected. It would need a live channel from the
  command to the Kit. Re-reading a file when the timer fires gives the same
  result with one file read.
- **Retained complexity:** the new `timed-out` status. Item 4b asks for it, and
  it lets a reader tell a hang apart from a failing test without parsing the
  reason text.
- **Removed or routed:** a cap on the wait extension (out of scope by owner
  decision); dagster-etl adoption (that project's own work).

## What changes

- `.openspec-kit/lib/integration-check.mjs`: the wait file, re-armed deadline,
  `lockWaitSeconds` in the record, 300/600 limits, the `timed-out` status and
  the ceiling migration reason.
- `.openspec-kit/bin/integration-check.mjs`: prints the waited seconds.
- `scripts/host-test-lock.mjs` and `scripts/test-rules.mjs`: OSGK's runner adds
  its waited seconds to the wait file.
- `.osgk/integration-check.yaml`: `timeout: 600`.
- `.openspec-kit/standards/testing-and-evidence.md`: the declaration limits,
  the wait file, the `timed-out` routing, the #135 timeout floor, large-test
  disposal, the conditional slow-lane record and the conditional release rule.
- `.agents/skills/osgk-change-complete/SKILL.md`: the disposal step, and
  `timed-out` added wherever `fail` is routed.
- `.agents/skills/osgk-change-execute/SKILL.md`: `timed-out` named where a
  Complete-returned failure is handled.
- `.openspec-kit/docs/pre-integration-check.md`: limits, status and upgrade
  notes.
- `docs/testing.md`: OSGK's numbers and the wait file.
- Tests: `tests/integration-check.test.mjs` and
  `tests/host-test-lock.test.mjs`.

## Outcome

A project's integration check fails for time only when the declared command
itself runs past its timeout, excluding any time spent waiting for the host
lock. A timeout reports `timed-out`. Timeouts are short enough to catch a hang
(at most 10 minutes). Change Complete leaves no unplanned large test behind.

## Non-goals

- Item 5b (lifecycle use of CI results).
- dagster-etl's adoption of the wait file or new timeout.
- A cap on how far waits may extend the deadline.
- Any roadmap edit, including Item 4b's status.
- Defining where a slow lane runs.

## Evidence and Acceptance Plan

Evidence is recorded in `evidence.md`. Tests that are cheap to run are enough
for this change. The full declared check runs once, at Change Complete.

### Automated Evidence

#### Automated Evidence 1: waits extend the deadline

`tests/integration-check.test.mjs` covers four cases:

- A command that runs past its timeout, but whose wait file covers the
  overrun, passes, and the record shows `lockWaitSeconds`.
- The same command with no wait file reports `timed-out`.
- An unreadable or garbage file is treated as zero seconds.
- A command that keeps raising its wait value is still stopped once its run
  time, excluding waits, passes the timeout.

All four use second-scale timeouts so they stay within the medium budget.

#### Automated Evidence 2: limits and status

`tests/integration-check.test.mjs` covers:

- The default timeout of 300 s.
- 600 s is valid.
- 601 s is `invalid-declaration` with the ceiling migration reason.
- `timed-out` exits non-zero.
- The archive rehearsal helper treats `timed-out` as not passing.

#### Automated Evidence 3: OSGK's runner writes the file

`tests/host-test-lock.test.mjs` checks three things:

- After a busy wait, the waited seconds are added to `OSGK_LOCK_WAIT_FILE`.
- When the variable is unset, nothing is written.
- A nested or uncoordinated run writes nothing, or 0.

#### Automated Evidence 4: validation and scope

The delivery passes:

- `openspec validate timeout-excludes-lock-waits --strict`;
- the focused test files;
- the link check;
- `git diff --check` against the merge base.

Its diff touches only the paths listed in "What changes" plus this change
folder.

### Live agent-behaviour check

The affected agent-facing surfaces are the `osgk-change-complete` and
`osgk-change-execute` skills and the testing standard.

- **Disposal instruction:** waived by the owner (B). OSGK has no large tests,
  so there is no real run to observe.
- **`timed-out` routing wording:** a mechanical addition of a status name next
  to `fail`. No behaviour change is expected beyond the new name.
- **Standard's numeric and conditional text:** guidance for projects. It is
  checked by review, not by a live run.

### Human Acceptance

#### Human Acceptance 1: upgrade notes are actionable

The owner reads the upgrade notes and confirms that a project declaring
`timeout: 3600` knows its two options.

## Capabilities

### Modified

- `project-integration-check`
- `test-suite-contract`

## Impact

Projects declaring a timeout above 600 s get `invalid-declaration` after
upgrading until they migrate. The upgrade notes cover this, and dagster-etl
is the known case. OSGK's own completion check depends on its runner writing
the wait file.
