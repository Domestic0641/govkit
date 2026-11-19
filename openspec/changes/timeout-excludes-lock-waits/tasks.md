# Tasks

## 1. The helper excludes lock waits (design D1, D3, D4)

- [ ] 1.1 In `.openspec-kit/lib/integration-check.mjs`, set
  `DEFAULT_TIMEOUT_SECONDS = 300` and `MAXIMUM_TIMEOUT_SECONDS = 600`. Make an
  integer timeout above 600 return the D3 `timeout-above-ceiling: ...` reason.
  Values of 0, negative or non-integer keep `bad-timeout`.
- [ ] 1.2 In `executeDeclaration`:
  - Create a fresh temporary directory with `mkdtempSync` under `tmpdir()`
    and pass `OSGK_LOCK_WAIT_FILE=<dir>/lock-wait` in the child's
    environment.
  - When the timer fires, read the wait value (D1 parsing, 0 on any problem)
    and re-arm the timer while `start + timeout + W` is still ahead.
    Otherwise stop the process tree.
  - Read the file once more after the command closes, for the record.
  - Remove the directory in every path.
  - Do not poll.
- [ ] 1.3 In `finishRecord`:
  - Report a timeout as `status: 'timed-out'`, with reason `timeout:<n>s`,
    plus ` (+<W> s lock wait)` when `W > 0`.
  - Add `lockWaitSeconds` (rounded) to every record of a command that was
    executed.
  - Map `timed-out` to exit code 1 in `statusExitCodes`.
  - Update the header comment, which says "Only exit 0 within the timeout".
- [ ] 1.4 In `.openspec-kit/bin/integration-check.mjs`, print
  `lock wait: N s` in the human output when `N > 0`. Leave the JSON output
  unchanged apart from the new field.
- [ ] 1.5 Confirm that `openspec-archive-rehearsal.mjs` treats `timed-out` as
  not passing, which its existing `status !== 'pass' && status !== 'none-declared'`
  check already does. Do not change its code unless a test shows a gap.

## 2. OSGK reports its waits (design D2, D3)

- [ ] 2.1 In `scripts/host-test-lock.mjs`, after a busy wait that acquires the
  lock, add the unrounded waited seconds to the number in
  `env.OSGK_LOCK_WAIT_FILE` when it is set. Read the file as 0 when it is
  missing or unreadable, and ignore write errors. Nested, uncoordinated and
  not-busy runs write nothing.
- [ ] 2.2 Set `timeout: 600` in `.osgk/integration-check.yaml`.

## 3. Standards, skills and docs (Documentation Plan; design D4, D5)

- [ ] 3.1 In `.openspec-kit/standards/testing-and-evidence.md`:
  - **Declare a test-suite contract:** add the #135 floor wording, a
    large-test disposal bullet, and the conditional slow-lane record and
    release rule, as given in D5.
  - **Share the host test lock:** add one bullet saying that a run under the
    integration check adds its waits to `OSGK_LOCK_WAIT_FILE`.
  - **Run the project's declared pre-integration check:** set the default to
    300 and the maximum to 600 (with the ceiling reason), describe the wait
    file and `lockWaitSeconds`, and replace `fail` with "`fail` or
    `timed-out`" in the run and failure-routing text.
- [ ] 3.2 In `.agents/skills/osgk-change-complete/SKILL.md`:
  - Add the D5 disposal sub-step before the practice archive in step 5.
  - Write "`fail` or `timed-out`" where step 5 (about line 299) and step 11
    (about line 465) route `fail`.
- [ ] 3.3 In `.agents/skills/osgk-change-execute/SKILL.md` (about line 239,
  the handling of a failure returned by Complete), name `timed-out` alongside
  the existing timeout case. Treat it as a meaning-neutral wording change.
- [ ] 3.4 In `.openspec-kit/docs/pre-integration-check.md`:
  - Update the example and the limits to 300 and 600.
  - Add a `timed-out` row to the status table.
  - Add a short section describing the wait file.
  - Add `## Upgrade notes`. A declaration above 600 is now
    `invalid-declaration`. Either adopt the wait file and lower the timeout
    to at most 600, or hold the Kit version. Give dagster-etl's 3600 as the
    example.
- [ ] 3.5 In `docs/testing.md`: change the 900 s references to 600 s. Rewrite
  the lock section's "Timeout" bullet to say that waits are excluded through
  the wait file.

## 4. Tests (Evidence and Acceptance Plan AE-1 to AE-3)

- [ ] 4.1 In `tests/integration-check.test.mjs`, add or update tests for:
  - default 300; 600 valid; 3601 → the ceiling reason; update the existing
    3601 `bad-timeout` and the 900-default assertions;
  - an overrun covered by the wait file → `pass` with `lockWaitSeconds`;
  - no file → `timed-out` with exit code 1;
  - garbage in the file → treated as 0;
  - run time beyond the reported waits → `timed-out`.
  Use second-scale timeouts and keep the file within its medium budget. Do
  not add a limits-list entry.
- [ ] 4.2 In `tests/host-test-lock.test.mjs`, test that:
  - a busy wait adds its seconds to an injected `OSGK_LOCK_WAIT_FILE`,
    including adding to an existing value;
  - with the variable unset, nothing is written;
  - a nested run writes nothing.

## 5. Delivery checks

- [ ] 5.1 Run `openspec validate timeout-excludes-lock-waits --strict`, the two
  focused test files and `./osgk-test`. Record the results in `evidence.md`.
- [ ] 5.2 Run `git diff --check` against `git merge-base HEAD main`. Confirm
  that the diff touches only the paths in the proposal's "What changes" and
  this change folder.
- [ ] 5.3 Record in `evidence.md`:
  - the owner waiver (B) for the disposal live check;
  - "no behaviour change expected" for the `timed-out` wording in the skills.
