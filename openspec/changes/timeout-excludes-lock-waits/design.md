# Design: the integration-check timeout excludes host-lock waits

## Context

`executeDeclaration` in `.openspec-kit/lib/integration-check.mjs` starts a
single `setTimeout(timeoutSeconds)` before it spawns the command. When the
timer fires, the helper kills the process tree and reports `fail` with reason
`timeout:<n>s`. The declared command in OSGK, `scripts/pre-integration-check.mjs`,
takes the host test lock through `runTests` → `acquireHostTestLock`
(`scripts/host-test-lock.mjs`), which already measures `waitedSeconds`. The
limits are `DEFAULT_TIMEOUT_SECONDS = 900` and
`MAXIMUM_TIMEOUT_SECONDS = 3600`.

## Decisions

### D1: A wait file that the command writes and the Kit reads when the timer fires

For each run, the Kit creates a fresh temporary directory outside the checked
tree and passes the path `<dir>/lock-wait` in `OSGK_LOCK_WAIT_FILE`, added to
the command's environment (in both the in-place and the `--ref` runs). The
Kit does not create the file itself. The directory is removed after the run.

- **Contents:** one non-negative decimal number, the total seconds the command
  has waited for the host lock so far, with optional surrounding whitespace.
  Any other content, a missing file or a read error counts as `0`.
- **Deadline:** when the timer fires, the Kit reads the file as `W` and
  computes `deadline = start + timeout + W`. If `deadline` is still in the
  future, it sets the timer again for the remaining time. Otherwise it stops
  the command as today. The file is read only when the timer fires and once
  more after the command ends, for the record. It is never polled.
- **Record:** `lockWaitSeconds` holds the last value read, rounded to whole
  seconds. It is present on every executed record and is `0` when there was
  no file. The CLI's human output adds the line `lock wait: N s` when `N > 0`.
- **No cap:** the extension has no upper limit (owner decision, out of scope).
  A command that writes a value larger than its real waits only cheats
  itself.

**Alternatives rejected:**

- Taking the lock in the Kit: the Kit cannot know which lock a project uses,
  and a check made of several groups waits once per group.
- Pausing the timer through a live channel: more machinery for the same
  result.

### D2: OSGK's runner adds its waits to the file

In `scripts/host-test-lock.mjs`, after a busy wait (status `held`,
`busy === true`), `acquireHostTestLock` adds the unrounded waited seconds to
the number in `env.OSGK_LOCK_WAIT_FILE`, when that variable is set. It reads
the current value (treated as 0 when missing or unreadable), adds the new
wait, and writes the total. Write errors are ignored, because the file is
advisory. Nested, uncoordinated and not-busy runs write nothing. Adding
rather than overwriting keeps the total correct for a check that runs several
groups.

The function gains no new parameters. It already receives `env`, and tests
inject a temporary path through that `env`.

### D3: Limits and the ceiling migration reason

- `DEFAULT_TIMEOUT_SECONDS = 300` and `MAXIMUM_TIMEOUT_SECONDS = 600`.
- A timeout that is an integer above 600 gets the reason
  `timeout-above-ceiling: 600 s maximum; lower timeout and report host-lock waits through OSGK_LOCK_WAIT_FILE (see .openspec-kit/docs/pre-integration-check.md#upgrade-notes)`.
- Zero, negative or non-integer values keep `bad-timeout`.
- `.osgk/integration-check.yaml` declares `timeout: 600`. OSGK's change lane
  has a 240 s lane timeout, and its runs before this change took under 340 s
  of wall time including waits, so 600 s excluding waits leaves room.

### D4: The `timed-out` status

`finishRecord` reports `status: 'timed-out'` with reason `timeout:<n>s` (and
the wait added, for example `timeout:600s (+35 s lock wait)`).
`statusExitCodes` maps `timed-out` to `1`. Practice-pass reuse already
requires `pass`, so no change is needed there. The archive-rehearsal helper
already treats any status other than `pass` or `none-declared` as a failure
(`.openspec-kit/bin/openspec-archive-rehearsal.mjs` around line 481). The
executor confirms this with a test and changes no code there.

Wherever the skills and the standard route `fail`, they now say "`fail` or
`timed-out`", and the routing is the same: back to Change Execute.

### D5: Large-test disposal and conditional parts (standard and Complete skill)

Testing standard, under "Declare a test-suite contract":

- **Timeouts (#135):** "Each timeout is about twice its budget, or a stated
  per-size floor if that is higher."
- **Large-test disposal:** "Change Complete deletes each large test the change
  added, unless the plan named it as the route's one allowed large test. The
  evidence records the commit that held each deleted test."
- **Slow-lane result record:** required only when the project has large
  tests. It records the commit, pass or fail, duration, machine and known
  failures. The Kit does not say where the lane runs.
- **Release rule:** applies only when the project has a release process and
  large tests. The slow lane runs before each release, and its result record
  is kept (roadmap "Terms": the slow lane runs "on a schedule and before
  release or risky integration"). Size limits, the lane timeout and
  large-test disposal apply to every project.

`osgk-change-complete` adds one numbered sub-step before the practice archive
(step 5's preparation area):

1. Identify large tests that the change added, using the project's size
   declaration.
2. Delete each one that the plan does not name as the route's one allowed
   large test, in the change's own commit.
3. Record in `evidence.md` the path and the commit that held each deleted
   test.

When the project declares no sizes or no large tests, this step records
nothing.

### D6: Specification deltas

- `project-integration-check`: modify the declaration, invalid-declaration,
  run and record requirements (limits, `timed-out`, `lockWaitSeconds`), and
  add the requirement "Host-lock waits do not count toward the timeout".
- `test-suite-contract`: modify the contract requirement for the timeout
  floor, and add "Change Complete disposes of unplanned large tests" and "The
  slow-lane record and release rule are conditional".

## Documentation Plan

| Target | Change | Task |
| --- | --- | --- |
| `.openspec-kit/standards/testing-and-evidence.md` | Declaration limits 300/600, the wait file, `timed-out` routing, the #135 floor, disposal, the conditional record and release rule (D3–D5) | 3.1 |
| `.agents/skills/osgk-change-complete/SKILL.md` | Disposal sub-step; `timed-out` next to `fail` | 3.2 |
| `.agents/skills/osgk-change-execute/SKILL.md` | `timed-out` named where a Complete-returned failure is handled | 3.3 |
| `.openspec-kit/docs/pre-integration-check.md` | Limits, `timed-out` row, wait-file section, `## Upgrade notes` (above 600: adopt the wait file and lower the timeout, or hold the Kit version; dagster-etl's 3600 named as an example) | 3.4 |
| `docs/testing.md` | OSGK's numbers: 900 → 600 check timeout; the lock section's "Timeout" bullet now says waits are excluded through the wait file | 3.5 |

## Risks

- **A command that never writes the file** gets wall-clock behaviour, the same
  as today but with a lower ceiling. The upgrade notes say so.
- **Unlimited extension:** a command stuck forever in a lock wait never times
  out. This is accepted by owner decision. The lock holder is itself bounded
  by its own timeout.
- **Windows:** no `flock` means no waits, so the file is never written and
  the behaviour is plain wall-clock time.

## Accepted-owner reconciliation

- `project-integration-check`: delta modifies the declaration, invalid-declaration, run, record and Complete-only requirements, and adds the wait-file and runner requirements. The other requirements (clean tree, `--ref` isolation, none-declared, temporary store, declaration commit, practice reuse) are unchanged and compatible: reuse still requires `pass`.
- `test-suite-contract`: delta modifies the contract requirement (floor) and adds disposal and conditional parts. "Projects that share a host share one test lock" is unchanged and compatible: this change makes its "waits never count" rule true for the integration check. Only-down, numbers-per-project and enforcement requirements are unchanged.
- `default-branch-integration` and `openspec-runtime-integration`: unaffected; they consume only pass/non-pass.
