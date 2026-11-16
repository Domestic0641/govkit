# Change review record

## Round 1 (delivery checkpoint `6b6e6a60c`)

- **Preflight:** automatic entry from Change Execute (return to planner);
  coverage `new` (first complete delivery: `scripts/host-test-lock.mjs`,
  `scripts/test-rules.mjs`, `scripts/test-inventory.mjs`,
  `tests/host-test-lock.test.mjs`, `docs/testing.md`, change evidence);
  rigor Focused (process lifetime, lock release, runner wiring); isolated
  read-only Stage 1 on the owner-named `claude-bridge/claude-opus-5-5`, high.
- **Executor disclosures:** `npm install` of the declared devDependency run
  once in the worktree (README setup); integration lane 110–120 s recorded as
  a roadmap follow-up only.

### Round 1 Stage 1 (isolated, session `4f04120c-a690-467c-938b-2226143c14d0`)

Requested and observed `claude-bridge/claude-opus-5-5`, high; baseline
`66ad496c7`; post-check completed. Four findings, all usable. Process
lifetime, runner wiring, tasks, spec delta and docs plan otherwise confirmed.

### Round 1 Stage 2

- **RF1 `flock`-dependent tests fail where `flock` is missing:** accepted,
  implementation correction. Give the busy-wait and parent-death cases a
  visible skip with a reason when `flock --version` fails; keep the marker
  and missing-`flock` cases unconditional.
- **RF2 holder line shows a temp worktree and `HEAD` for `--ref` runs:**
  accepted as a documentation limitation (task 4.1 scope): the
  `docs/testing.md` section states it. Changing the note's contents would
  change the design and is not done; it may be raised later as a follow-up.
- **RF3 "never overlap" overclaims:** accepted, implementation correction.
  Limit the claim to runs from checkouts that include this runner, and note
  that other projects and older checkouts are not coordinated.
- **RF4 failure path unproved; wrong evidence reference:** accepted,
  implementation correction. Add one case to `tests/host-test-lock.test.mjs`
  for the "could not be taken" path (lock path in a missing directory; expect
  `uncoordinated` and the warning line). Design step 2 already specifies this
  behaviour and the outcome is unchanged, so it is proof of planned behaviour,
  not a plan change. Fix the evidence.md §5.1 reference to point at
  `evidence/lane-remeasure.md`.

Route: new Change Execute session for RF1–RF4; its delivery returns here for
a bounded round 2.

## Round 2 (bounded, context-integrated; checkpoint `6a7bbf0af`)

- **Coverage:** RF1–RF4 corrections only (`tests/host-test-lock.test.mjs`,
  `docs/testing.md`, `evidence.md`); rigor Verification.
- **Checks:** the busy-wait, parent-death and new could-not-be-taken cases
  skip with a reason when `flock --version` fails; the marker and
  missing-`flock` cases stay unconditional; the new case expects
  `uncoordinated`, the exact warning and no marker. The docs limit the
  no-overlap claim to checkouts with this runner and state the `--ref`
  holder-line limit (`--ref` is how the integration-check helper runs the
  pre-integration command in a temporary worktree). The §5.1 reference is fixed.
  Rerun here: `node --test tests/host-test-lock.test.mjs` 5 pass, 0 fail.
  Executor evidence: `./osgk-test` and `--integration` exit 0 (lane 113.4 s),
  strict validation valid.
- **Result:** no findings. The delivery is ready for acceptance. Open
  follow-ups, not part of this change: the integration lane is 110–120 s, not
  below about 100 s (roadmap item); the note could name the originating change
  for `--ref` runs (RF2).
