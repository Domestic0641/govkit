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

- **Contents:** one non-negative decimal number, the total seconds of
  *completed* host-lock waits, optionally followed by whitespace and
  `waiting-since <epoch-ms>` while a wait is in progress. For example,
  `12.4 waiting-since 1763520000000`. Surrounding whitespace is allowed.
  Anything else, a missing file or a read error counts as `0`. A marker that
  cannot be parsed makes the whole content count as `0`.
- **Wait value `W`:** the completed seconds, plus `now - since` when a marker
  is present (never negative).
- **Deadline:** when the timer fires, the Kit reads `W` and computes
  `deadline = start + timeout + W`. If `deadline` is still in the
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

In `scripts/host-test-lock.mjs`, when `env.OSGK_LOCK_WAIT_FILE` is set and
the lock is busy, `acquireHostTestLock` writes the file twice:

1. Immediately before the blocking wait, it writes
   `<completed> waiting-since <Date.now()>`.
2. After the lock is acquired, it writes `<completed + waited>` with no marker.

`<completed>` is the number already in the file, read as 0 when the file is
missing or unreadable, so a check that runs several groups accumulates
correctly. If the wait fails (`lockFailure`), the runner writes the completed
total plus the elapsed wait without a marker.

Every write is atomic: the runner writes a sibling temporary file and renames
it over the target, so the Kit never reads half a file. Write errors are
ignored, because the file is advisory. Nested, uncoordinated and not-busy runs
write nothing. The unrounded wait is measured from the same `waitStart` the
runner already uses.

The function gains no new parameters. It already receives `env`, and tests
inject a temporary path through that `env`.

### D3: Limits and the ceiling migration reason

- `DEFAULT_TIMEOUT_SECONDS = 300` and `MAXIMUM_TIMEOUT_SECONDS = 600`.
- A timeout that is an integer above 600 gets the reason
  `timeout-above-ceiling: 600 s maximum; lower timeout and report host-lock waits through OSGK_LOCK_WAIT_FILE (see .openspec-kit/docs/pre-integration-check.md#upgrade-notes)`.
- Zero, negative or non-integer values keep `bad-timeout`.
- `.osgk/integration-check.yaml` declares `timeout: 600`. OSGK's change lane
  has a 240 s lane timeout, and archived evidence shows full runs of about
  130–210 s, so 600 s excluding waits leaves room.

### D4: The `timed-out` status

`finishRecord` reports `status: 'timed-out'` with reason `timeout:<n>s` (and
the wait added, for example `timeout:600s (+35 s lock wait)`).
`statusExitCodes` maps `timed-out` to `1`. Practice-pass reuse already
requires `pass`, so no change is needed there. The archive-rehearsal helper
already treats any status other than `pass` or `none-declared` as a failure
(`.openspec-kit/bin/openspec-archive-rehearsal.mjs` around line 481). The
Task 1.5 records a code reading of that check as the proof; no code or test
changes there.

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

`osgk-change-complete` performs disposal as a named completion effect in step
5, **before the practice archive**, so that the pre-archive check and its
step-11 reuse both see the tree without the disposed tests (Change Review
round 1, RF1):

1. Using the project's size declaration, list the large test files the change
   added: files present in **A** but absent from the merge base with the
   default branch.
2. Delete each one whose path the plan does not name as its allowed large
   test. Also remove the deleted file's own entries in the project's size
   declaration and limits list. Change no other reference. If something else
   still refers to the file, the pre-archive check fails while the change is
   still active, and that failure routes to Change Execute like any `fail`.
3. Commit the deletions as one `complete: dispose of unplanned large tests`
   commit on top of **A**, and record each deleted path in `evidence.md`
   with **A** as the commit that held it.
4. Run the practice archive on that commit.

**Naming an allowed large test.** A plan names its one allowed large test with
one line in the proposal's Evidence and Acceptance Plan:
`Allowed large test: <path>`. Complete keeps only an exact path match, and the
testing standard's disposal bullet states the format. "Route" means this
change's lifecycle route, so there is at most one such line per change.

Step 10's list of authorized effects in **A..C** gains the disposal commit.
When the project declares no sizes or no large tests, step 5 deletes,
commits and records nothing.

The testing standard's sentence "no Kit workflow checks it" (under "Declare a
test-suite contract") now names this one exception.

### D6: Specification deltas

- `project-integration-check`: modify the declaration, invalid-declaration,
  run and record requirements (limits, `timed-out`, `lockWaitSeconds`), and
  add the requirement "Host-lock waits do not count toward the timeout".
- `test-suite-contract`:
  - modify the contract requirement for the timeout floor;
  - modify "The contract is guidance that the project enforces" to name the
    disposal exception;
  - add "Change Complete disposes of unplanned large tests" and "The
    slow-lane record and release rule are conditional".
- `change-completion`:
  - modify "Completion performs only authorized operations…" to name
    large-test disposal;
  - modify "A failing check stops integration" and "A failing pre-archive
    check…" to add `timed-out`.
- `repository-test-limits`: add "The runner reports lock waits to the
  integration check". This
  requirement was moved out of `project-integration-check`, which describes
  Kit behaviour for every project.

## Documentation Plan

| Target | Change | Task |
| --- | --- | --- |
| `.openspec-kit/standards/testing-and-evidence.md` | Declaration limits 300/600, the wait file (pre-integration section only), `timed-out` routing, the #135 floor, disposal and the "no Kit workflow checks it" exception, the conditional record and release rule (D3–D5) | 3.1 |
| `.agents/skills/osgk-change-complete/SKILL.md` | Disposal in step 10 and its list of authorized effects; `timed-out` next to `fail` | 3.2 |
| `.agents/skills/osgk-change-execute/SKILL.md` | `timed-out` named where a Complete-returned failure is handled | 3.3 |
| `.openspec-kit/docs/pre-integration-check.md` | Limits, `timed-out` row, wait-file section, `## Upgrade notes` (above 600: adopt the wait file and lower the timeout, or hold the Kit version; dagster-etl's 3600 named as an example; a third route, shortening the check or moving large tests to a slow lane, for a run that exceeds 600 s even without waits) | 3.4 |
| `docs/testing.md` | OSGK's numbers: 900 → 600 check timeout; the lock section's "Timeout" bullet now says waits are excluded through the wait file | 3.5 |

## Risks

- **A command that never writes the file** gets wall-clock behaviour, the same
  as today but with a lower ceiling. The upgrade notes say so.
- **Unlimited extension:** a command whose wait marker stays open (stuck in a
  lock wait) never times out. This is accepted by owner decision, because the
  lock holder is itself bounded by its own timeout.
- **Wait-measurement leakage from tests:** OSGK's lock tests run inside the
  real integration check. Their simulated waits must not reach the real file,
  so the test helpers strip `OSGK_LOCK_WAIT_FILE` (task 4.2).
- **Windows:** no `flock` means no waits, so the file is never written and
  the behaviour is plain wall-clock time.

## Accepted-owner reconciliation

- **`project-integration-check`:** the delta modifies the declaration,
  invalid-declaration, run, record and Complete-only requirements, and adds
  the wait-file requirement. The other requirements are unchanged and
  compatible: clean tree, `--ref` isolation, none-declared, temporary store,
  declaration commit, and practice reuse (which still requires `pass`).
- **`test-suite-contract`:** the delta modifies the contract requirement (the
  floor) and the enforcement requirement (the disposal exception), and adds
  the disposal and conditional-part requirements. The rest is unchanged and
  compatible:
  - "Projects that share a host share one test lock" keeps its listed
    details. The wait file belongs to the pre-integration check, not the lock
    contract.
  - The only-down and numbers-per-project requirements are unchanged.
- **`change-completion`:** the delta modifies the authorized-operations
  requirement (disposal) and both failing-check requirements (`timed-out`).
  The other completion requirements are unchanged.
- **`repository-test-limits`:** the delta adds the wait-reporting
  requirement. "Test runs on one host do not overlap" is unchanged and
  compatible.
- **Unaffected:**
  - `default-branch-integration` and `openspec-runtime-integration` only read
    pass versus non-pass.
  - The archive-rehearsal helper treats any status other than `pass` or
  `none-declared` as failing (`openspec-archive-rehearsal.mjs:470-481`), so
  `timed-out` needs no code change there.
