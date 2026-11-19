# Evidence

## Task 1.1: limits

- `DEFAULT_TIMEOUT_SECONDS = 300`, `MAXIMUM_TIMEOUT_SECONDS = 600`; an integer
  above 600 returns the `timeout-above-ceiling: ...` reason; 0, negative and
  non-integer values keep `bad-timeout`. Proof is the tests in task 4.1.

## Task 1.2: wait file in `executeDeclaration`

- Fresh `mkdtempSync` directory; `OSGK_LOCK_WAIT_FILE=<dir>/lock-wait` added to
  the child env; the timer re-arms when `start + timeout + W` is ahead; one
  more read after close; directory removed in `finally`; no polling.
  `readLockWaitSeconds` parses per D1 (garbage or missing → 0). Proof: tests 4.1.

## Task 1.3: record

- `finishRecord` reports `timed-out` (reason `timeout:<n>s`, plus
  ` (+<W> s lock wait)` when W > 0), adds rounded `lockWaitSeconds` to every
  executed record, `statusExitCodes['timed-out'] = 1`, header comment updated.

## Task 1.4: CLI output

- `.openspec-kit/bin/integration-check.mjs` prints `lock wait: N s` when
  `lockWaitSeconds > 0`; JSON output is unchanged apart from the new field.

## Task 1.5: archive-rehearsal reading

- Code reading of `.openspec-kit/bin/openspec-archive-rehearsal.mjs:470-481`:
  the aggregate `status` is `pass` only when every decided run is `pass`;
  otherwise it is the first non-`pass` status (here `timed-out`), and
  `status !== 'pass' && status !== 'none-declared'` yields
  `integration-check-failed`. So `timed-out` is treated as not passing. No code
  or rehearsal test was added, as planned.

## Task 2.1: runner writes the wait file

- `scripts/host-test-lock.mjs`: when `env.OSGK_LOCK_WAIT_FILE` is set and the
  lock is busy it writes `<completed> waiting-since <ms>` before blocking and
  `<completed + unrounded waited>` after acquiring or after a `lockFailure`;
  atomic temp-file-and-rename writes; errors ignored; nested, uncoordinated and
  not-busy runs write nothing. `scripts/test-rules.mjs` unchanged. Proof: 4.2.

## Task 2.2: declaration

- `.osgk/integration-check.yaml` now declares `timeout: 600`.

## Task 3.1: testing standard

- `.openspec-kit/standards/testing-and-evidence.md`: #135 floor, disposal
  exception to "no Kit workflow checks it", disposal, conditional slow-lane
  record and release rule; pre-integration section: 300/600, ceiling reason,
  wait file, `lockWaitSeconds`, `timed-out`, failure routing. "Share the host
  test lock" is unchanged.

## Task 3.2: `osgk-change-complete` skill

- Step 10 gains large-test disposal inside checkpoint **C**, and its
  authorized-effects check names it. Steps 5 and 11 now read "`fail` or
  `timed-out`" (step 11: "`fail`, `timed-out` or `invalid-declaration`").

## Task 3.3: `osgk-change-execute` skill

- Names `timed-out` where a Complete-returned failure is handled (step 2) and
  as a record with no failing part. Meaning-neutral wording; no behaviour
  change expected (owner-approved plan item).

## Task 3.4: `.openspec-kit/docs/pre-integration-check.md`

- Example and limits 300/600, `timed-out` row, "Report lock waits" section,
  `## Upgrade notes` with the three routes (adopt the wait file; hold the Kit
  version; shorten the check or use a slow lane) and dagster-etl's unverified
  3600 as the example.

## Task 3.5: `docs/testing.md`

- The 900 s references are now 600 s; the lock section's "Timeout" bullet says
  waits are excluded through `OSGK_LOCK_WAIT_FILE`.

## Task 4.1: `tests/integration-check.test.mjs` (Automated Evidence 1 and 2)

- Command: `node --test tests/integration-check.test.mjs` → 25 pass, 0 fail.
- Covered: default 300; 600 valid; 601 → ceiling reason; `timed-out` for a
  plain timeout and in the `--ref` run, exit code 1; wait file covering an
  overrun → `pass` with `lockWaitSeconds: 2`; open `waiting-since` marker not
  stopped; no file → `timed-out`; garbage or unparseable marker → 0; run time
  beyond reported waits → `timed-out` with `(+1 s lock wait)`.
- Existing assertions for 900, `fail` on timeout and the exit-code list were
  updated. No limits-list entry added.

## Task 4.2: `tests/host-test-lock.test.mjs` (Automated Evidence 3)

- Command: `node --test tests/host-test-lock.test.mjs` (run 3 times) → 8 pass.
- Covered: during a busy wait the injected file holds `3 waiting-since <ms>`;
  afterwards it holds a number ≥ 4.1 (the earlier 3 plus the wait) with no
  marker or leftover temp file; with the variable unset, a nested run, and a
  free lock, no file is written.
- `cleanEnv()` strips `OSGK_LOCK_WAIT_FILE`; the `runTests({hostLock})` case
  passes an explicit cleaned `env`.
- A first draft raced the previous holder's release for the free-lock case; the
  test now uses a fresh lock path for it.

## Task 5.1: validation and tests (Automated Evidence 4)

- `openspec validate timeout-excludes-lock-waits --strict` → valid.
- `node --test tests/integration-check.test.mjs` → 25 pass (about 15 s, the
  slowest test about 2.6 s, within the medium limits of 10 s per test and 60 s
  per file).
- `node --test tests/host-test-lock.test.mjs` → 8 pass, three runs.
- `./osgk-test` (fast tier) → pass, including the link/anchor check
  `documentation-target-review`; lane 2.9 s of 15 s.
- The full declared pre-integration check was not run, as planned; Change
  Complete runs it.
- Limitation: the live `flock`-based tests need `flock`, present on this host.

## Task 5.2: whitespace and scope

- `git diff --cached --check $(git merge-base HEAD main)` → clean (rc 0).
- The diff against the merge base touches only the paths in the proposal's
  "What changes" plus this change folder.

## Task 5.3: waiver and wording notes

- **Owner waiver (B):** no live behaviour check for the Change Complete
  large-test disposal instruction. OSGK has no large tests, so no real run can
  exercise it (owner decision, 2026-11-19).
- **`timed-out` wording in the skills:** no behaviour change expected; it is a
  status name added next to `fail` (`osgk-change-complete` steps 5 and 11,
  `osgk-change-execute` step 2).

## Change Review round 1 corrections (tasks 6.1-6.5)

- **6.1 (RF1/RF2, D5):** `osgk-change-complete` step 5 now holds large-test
  disposal before the practice archive: one `complete: dispose of unplanned
  large tests` commit on top of **A**, removing each deleted file's size and
  limits entries and recording each path with **A**. Step 10 lost the disposal
  paragraph and the "do not depend" claim; it names the step 5 commit among the
  authorized effects. Live check stays waived (owner waiver B, task 5.3).
- **6.2:** the testing standard's disposal bullet says before the practice
  archive, removes size and limits entries, and names
  `Allowed large test: <path>` (exact path).
- **6.3 (RF3):** `executeDeclaration` re-arms with the delay clamped to
  1000..2_147_483_647 ms; `readWait` is injectable through `runCheck`. New test
  "an open marker with little budget left is not re-read in a tight loop":
  bounded reads (<= 6). Mutation check: with the clamp removed the test fails
  (35 reads); restored, it passes.
- **6.4 (RF4):** `docs/testing.md` `integration-check` row mentions `timed-out`,
  the wait-file extension and `lockWaitSeconds`;
  `.openspec-kit/docs/pre-integration-check.md` says the Kit supplies a path in
  a fresh temporary directory and the command creates the file, and that the
  file is read at most once a second.
- **6.5:** `openspec validate timeout-excludes-lock-waits --strict` -> valid;
  `node --test tests/integration-check.test.mjs` -> 26 pass;
  `node --test tests/host-test-lock.test.mjs` -> 8 pass; `./osgk-test` (fast
  tier) -> pass; `git diff --cached --check $(git merge-base HEAD main)` -> clean;
  diff paths remain those in the proposal's "What changes" plus this change
  folder. The full declared pre-integration check was not run, as planned.
- Rewrite reconciliation: the reflowed passages in the Complete skill, the
  testing standard and `pre-integration-check.md` keep identifiers, paths and
  routing words; no target is unresolved.

## Documentation rewrite reconciliation

Targets: `.openspec-kit/standards/testing-and-evidence.md`,
`.openspec-kit/docs/pre-integration-check.md`, `docs/testing.md`, and the two
skill edits. Each new passage was written in the producing conversation and
compared with a plainer alternative; the plainer short forms were already used.
Substantially retained: identifiers (`OSGK_LOCK_WAIT_FILE`, `timed-out`,
`timeout-above-ceiling`, `waiting-since`), numbers and exact routing words,
because they are machine-consumed or protected meaning. Reflowed paragraphs
keep their meaning. No target is unresolved.

## Remaining for later workflows

- Human Acceptance 1 (upgrade notes are actionable) is pending.
- Independent review is pending; the full declared pre-integration check runs at
  Change Complete.

## Change Complete: practice archive stopped (pre-archive)

- **Accepted A:** `b53e5542`. **Target T:** `13a1a5a3` (`main`, unchanged since the
  merge base).
- **Large-test disposal:** no test file was added by the change, so nothing was
  deleted or recorded.
- **Origin item:** Item 4b Status prepared as Done, rehearsed with
  `--roadmap-file`, then restored to the preparation-entry bytes (clean tree).
- **Result:** `openspec-archive-rehearsal.mjs --target-ref 13a1a5a3
  --run-integration-check --json` returned `integration-check-failed`.
  - Run from T's declaration (`.osgk/integration-check.yaml`, `timeout: 900`):
    `invalid-declaration`, reason `timeout-above-ceiling: 600 s maximum`.
    Checked tree `901a470547dbfafed2ddc539396d57a6151a79ef`.
  - Run from the change branch's declaration (digest `a614c071…`): `pass`,
    exit 0, 145962 ms, same tree.
- **Cause:** this change introduces the 600 s ceiling and also lowers the
  declaration's timeout. T still holds the old 900 s value, so the new helper
  rejects T's declaration. The merge would replace it with the change's value.
- **State:** nothing archived, linked, synchronized or integrated; the change
  stays active. Complete cannot continue without an exact owner waiver of the
  pre-integration check failure.

## Change Complete: owner waiver and passing practice archive

- **Owner waiver:** "Waive" (2026-11-19), granted for this change, the
  `integration-check-failed` / `invalid-declaration` result on T's declaration
  (`timeout: 900`, `timeout-above-ceiling`), checked tree
  `901a470547dbfafed2ddc539396d57a6151a79ef`, and the known risk that T's old
  declaration is rejected by the new helper while the change's declaration
  passed. Recorded as `pre-integration check: waived`, not passed.
- **Practice archive** (`--target-ref 13a1a5a3 --roadmap-file
  roadmaps/test-suite-standards/roadmap.md`, integration check omitted under
  the waiver): `passed`, source `c7e7a04f`, merged tree
  `2e8f4980b805438ef084f2dd583075b2fcf7dfdc`. Saved outside the repository at
  `/tmp/osgk-complete/rehearsal.json`.
- **Origin item:** Item 4b Status edit prepared (Done, link to the archived
  change); entry state was the unmodified file at T.

## Change Complete: archive result

- **Archive:** `openspec-native.mjs archive --json --yes` succeeded once:
  archived as `2026-11-19-timeout-excludes-lock-waits`; specs updated
  (4 added, 10 modified, 0 removed, 0 renamed); no warnings.
- **Comparison:** `--compare-synced /tmp/osgk-complete/rehearsal.json`: `passed`;
  the active change no longer exists.
- **Links:** no repository-relative links to rewrite; no incoming links to the
  retired active path.
- **Validation:** `openspec validate --specs --strict`: 29 passed, 0 failed;
  `git diff --check`: clean.
- **Roadmap:** Item 4b Status set to Done with the archive link (only roadmap
  write). Item "Proposed; no design yet" remains, so no strategy follow-up.
- **Pre-integration check:** waived by the owner (see above); never described as
  passed.
- **Issues #134/#135:** not closed; Completion has no authority to do so.
- **Workspace:** retained.
