# Tasks

## 1. The helper excludes lock waits (design D1, D3, D4)

- [x] 1.1 In `.openspec-kit/lib/integration-check.mjs`, set
  `DEFAULT_TIMEOUT_SECONDS = 300` and `MAXIMUM_TIMEOUT_SECONDS = 600`. Make an
  integer timeout above 600 return the D3 `timeout-above-ceiling: ...` reason.
  Values of 0, negative or non-integer keep `bad-timeout`.
- [x] 1.2 In `executeDeclaration`:
  - Create a fresh temporary directory with `mkdtempSync` under `tmpdir()`
    and pass `OSGK_LOCK_WAIT_FILE=<dir>/lock-wait` in the child's
    environment.
  - When the timer fires, read the wait value `W` using D1's parsing:
    the completed seconds plus `now - since` when a `waiting-since` marker is
    present, and 0 on any problem. Re-arm the timer while
    `start + timeout + W` is still ahead.
    Otherwise stop the process tree.
  - Read the file once more after the command closes, for the record.
  - Remove the directory in every path.
  - Do not poll.
- [x] 1.3 In `finishRecord`:
  - Report a timeout as `status: 'timed-out'`, with reason `timeout:<n>s`,
    plus ` (+<W> s lock wait)` when `W > 0`.
  - Add `lockWaitSeconds` (rounded) to every record of a command that was
    executed.
  - Map `timed-out` to exit code 1 in `statusExitCodes`.
  - Update the header comment, which says "Only exit 0 within the timeout".
- [x] 1.4 In `.openspec-kit/bin/integration-check.mjs`, print
  `lock wait: N s` in the human output when `N > 0`. Leave the JSON output
  unchanged apart from the new field.
- [x] 1.5 Confirm by code reading that `openspec-archive-rehearsal.mjs:470-481`
  treats `timed-out` as not passing (its existing
  `status !== 'pass' && status !== 'none-declared'` check). Record the reading
  in `evidence.md`. Do not change its code, and add no rehearsal test.

## 2. OSGK reports its waits (design D2, D3)

- [x] 2.1 In `scripts/host-test-lock.mjs`, when `env.OSGK_LOCK_WAIT_FILE` is set
  and the lock is busy, follow design D2:
  - Before blocking, write `<completed> waiting-since <Date.now()>`.
  - After acquiring the lock, or after a `lockFailure`, write
    `<completed + unrounded waited seconds>`.
  - Write each time to a sibling temporary file, then rename it over the
    target.
  - Read the existing completed value as 0 when the file is missing or
    unreadable.
  - Ignore write errors.
  Nested, uncoordinated and not-busy runs write nothing. Do not change
  `scripts/test-rules.mjs`.
- [x] 2.2 Set `timeout: 600` in `.osgk/integration-check.yaml`.

## 3. Standards, skills and docs (Documentation Plan; design D4, D5)

- [x] 3.1 In `.openspec-kit/standards/testing-and-evidence.md`:
  - **Declare a test-suite contract:** add the #135 floor wording, a
    large-test disposal bullet, and the conditional slow-lane record and
    release rule, as given in D5.
  - **Declare a test-suite contract:** change the sentence "no Kit workflow
    checks it" so that it names the one exception, Change Complete's
    large-test disposal.
  - **Share the host test lock:** no change. The wait file is described only
    in the pre-integration section.
  - **Run the project's declared pre-integration check:** set the default to
    300 and the maximum to 600 (with the ceiling reason), describe the wait
    file and `lockWaitSeconds`, and replace `fail` with "`fail` or
    `timed-out`" in the run and failure-routing text.
- [x] 3.2 In `.agents/skills/osgk-change-complete/SKILL.md`:
  - Add the D5 disposal to step 10: delete the unplanned large tests that the
    change added, inside checkpoint **C**, and record each path with **A** as
    the commit that held it. Add "large-test disposal" to step 10's
    "only the authorized completion effects" check.
  - Write "`fail` or `timed-out`" where step 5 (about line 299) and step 11
    (about line 465) route `fail`.
- [x] 3.3 In `.agents/skills/osgk-change-execute/SKILL.md` (about line 239,
  the handling of a failure returned by Complete), name `timed-out` alongside
  the existing timeout case. Treat it as a meaning-neutral wording change.
- [x] 3.4 In `.openspec-kit/docs/pre-integration-check.md`:
  - Update the example and the limits to 300 and 600.
  - Add a `timed-out` row to the status table.
  - Add a short section describing the wait file.
  - Add `## Upgrade notes`. A declaration above 600 is now
    `invalid-declaration`. The options are:
    - adopt the wait file and lower the timeout to at most 600;
    - hold the Kit version;
    - if the run exceeds 600 s even without waits, shorten the check or move
      large tests to a slow lane.
    Give dagster-etl's 3600 as the example, and say that whether its run
    without waits fits in 600 s is unverified.
- [x] 3.5 In `docs/testing.md`: change the 900 s references to 600 s. Rewrite
  the lock section's "Timeout" bullet to say that waits are excluded through
  the wait file.

## 4. Tests (Evidence and Acceptance Plan AE-1 to AE-3)

- [x] 4.1 In `tests/integration-check.test.mjs`, add or update tests for:
  - default 300; 600 valid; 601 → the ceiling reason (replace the existing
    3601 `bad-timeout` case in the invalid-declaration table);
  - update the existing assertions:
    - the 900 default at lines 47 and 51;
    - timeout status `fail` → `timed-out` at about lines 110 and 199;
    - the `exitCodeForStatus` list at lines 135-138 (add `timed-out`: 1);
  - an overrun covered by the wait file → `pass` with `lockWaitSeconds`;
  - an open `waiting-since` marker when the timer fires → not stopped;
  - no file → `timed-out` with exit code 1;
  - garbage in the file → treated as 0;
  - run time beyond the reported waits → `timed-out`.
  Use second-scale timeouts and keep the file within its medium budget. Do
  not add a limits-list entry.
- [x] 4.2 In `tests/host-test-lock.test.mjs`:
  - Make `cleanEnv()` also delete `OSGK_LOCK_WAIT_FILE`.
  - Pass an explicit cleaned `env` in the `runTests({hostLock: ...})` case,
    so simulated waits never reach a real check's file.
  - Test that:
    - during a busy wait, an injected file holds a `waiting-since` marker;
    - afterwards the waited seconds are added to an existing value and the
      marker is gone;
    - with the variable unset, nothing is written;
    - a nested run writes nothing.

## 5. Delivery checks

- [x] 5.1 Run `openspec validate timeout-excludes-lock-waits --strict`, the two
  focused test files and `./osgk-test`. Record the results in `evidence.md`.
- [x] 5.2 Run `git diff --check` against `git merge-base HEAD main`. Confirm
  that the diff touches only the paths in the proposal's "What changes" and
  this change folder.
- [x] 5.3 Record in `evidence.md`:
  - the owner waiver (B) for the disposal live check;
  - "no behaviour change expected" for the `timed-out` wording in the skills.

## 6. Change Review round 1 corrections

- [ ] 6.1 Move disposal to step 5 in `.agents/skills/osgk-change-complete/SKILL.md`
  (Change Review round 1, RF1/RF2; design D5):
  - Move the disposal from step 10 into step 5, before the practice archive.
  - Make it one `complete: dispose of unplanned large tests` commit on **A**.
    It also removes the deleted file's size and limits entries, and records
    each path with **A** in `evidence.md`.
  - Change step 10's authorized-effects list to name that commit.
  - Remove the claim that the checks "do not depend" on when the deletion
    happens.
- [ ] 6.2 In `.openspec-kit/standards/testing-and-evidence.md`'s disposal bullet,
  say that disposal happens before the practice archive, that it removes the
  file's size and limits entries, and that a plan names its allowed large test
  with the proposal line `Allowed large test: <path>` (exact path).
- [ ] 6.3 In `executeDeclaration`'s re-arm in `.openspec-kit/lib/integration-check.mjs`,
  clamp the delay to at least 1000 ms and at most 2_147_483_647 ms, so the
  helper never re-reads more often than once a second and never overflows
  `setTimeout` (RF3). Add one test: an open `waiting-since` marker that
  starts with less than 1 s of budget left is not re-read in a tight loop.
  For example, count the reads through an injectable reader, or assert that
  the run finishes with a bounded number of reads.
- [ ] 6.4 Wording fixes (RF4):
  - In `docs/testing.md`, the `integration-check` group row (about line 330)
    should mention `timed-out`, the wait-file extension and
    `lockWaitSeconds`.
  - In `.openspec-kit/docs/pre-integration-check.md`, say that the Kit
    supplies a path in a fresh temporary directory and the command creates
    the file.
- [ ] 6.5 Rerun the validation and focused tests from 5.1, and the check
  from 5.2. Record the results in `evidence.md`.
