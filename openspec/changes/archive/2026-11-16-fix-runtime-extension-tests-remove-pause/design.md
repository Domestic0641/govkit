# Design: fix-runtime-extension-tests-remove-pause

## Context

See `proposal.md` for why. The files, read at `e44abcbbe`:

- `agent-action-runtime` (2,059 lines, 113 `test(` declarations; 144 s by
  the pause record): one disposable Git fixture, Pi public Bash and
  SessionManager, isolated agent directory and settings, synthetic native
  results and failure injection; imports `execFileSync` and `spawnSync`.
  Some abort and timeout controls and executable-symlink cases are
  Windows-conditional.
- `pi-extension` (677 lines, 22 `test(` declarations; 19 s): native
  dependency aliases and temporary consumer-state roots; imports
  `execFileSync`. Its `docs/testing.md` row says Governance delivery is also
  exercised by the action-runtime suite, so the two files' claims overlap.

Both are listed in `PAUSED_TEST_FILES` and sit in `INTEGRATION_TEST_FILES`.
The pause is wired through `scripts/paused-tests.mjs` (`PAUSED_TEST_FILES`,
`RUN_HEAVY`, `withoutPaused`), used by `osgk-test`,
`scripts/pre-integration-check.mjs` (full-suite file list) and
`checkTestRules`'s `paused` parameter in `scripts/test-rules.mjs`, and
tested in `tests/test-rules.test.mjs`. `BUDGETS.lane` is 300 with
`TIMEOUT_FACTOR` 2; `evaluateTimings` judges every entry point against the
one lane budget. After Item 3b the fast tier ran in 14.1 s with
`session-handoff` (13.4 s alone) and 2.1 s without it; the integration tier
ran in 51.9 s.

## Goals / Non-Goals

**Goals:** every claim in the two files kept or openly deleted; each
returned file meets the default medium limits; about 60 s of summed file
time; no paused files and no pause mechanism; lane budgets of 120 s (change
lane) and 15 s (fast tier).

**Non-Goals:** changing kit behaviour other than fixing a real defect a
rebuild finds; a slow lane or large tests; area-based test selection; running
the Windows-only cases; roadmap writes.

## Decisions

0. **Profile first.** Before any rebuild, run each file once with
   `node --import ./tests/support/git-isolation.mjs --test <file>` and record
   in `evidence/profile.md` each reported test's time and pass or fail, and
   for the slow ones what they spend time on (set-up, spawns, calls under
   test), saying whether the set-up share was measured with temporary timing
   wrappers (never committed) or estimated. Also record one `./osgk-test`
   line and one `./osgk-test --integration` line before any change, as
   baselines. This is the only run of the paused files before their rebuild.
   A baseline failure is classified: a test out of date with behaviour
   accepted after the 2026-11-12 pause is updated to that behaviour and
   recorded in `evidence/claims.md` with the accepting change; a kit
   regression goes to Decision 5.
1. **Levers per file, chosen from the profile** (roadmap Item 3 rules):
   in-process calls for refusal, parsing and validation cases instead of a
   spawned CLI; cheaper Git stand-ins (for example `writeGitStandIn` in
   `tests/support/git-template.mjs`) where a test checks how Git is called;
   real Git set-up only where Git is under test, from `gitFixture(t)` and
   `checkout()` where the shape fits; one shared fixture or result across
   cases that differ only in input; long sequential tests split with each
   former check kept as a named assertion. No `git clone` may appear in
   either file (`RE_CLONE` would fail the static check, and no exemption may
   be added); `pi-extension`'s `clone` identifiers at lines 219-232 are
   variable names, not a clone call, and the static check run in task 3.1
   confirms they do not match. *Baseline compared:* only splitting files.
   Rejected as the default because it does not cut summed file time, and
   the 60 s target needs about a 63 % cut.
2. **Overlapping claims.** The claims inventory lists both files in one
   table, marking claims both files protect (Governance delivery and others
   the reading finds). Each overlapping claim is kept in the file whose
   fixture proves it more cheaply and directly, and marked merged in the
   other with a pointer.
3. **`agent-action-runtime` size.** If after Decisions 1-2 it still misses
   10 s per test or 60 s per file, split it by claim group into smaller
   files (for example action routing and results versus Bash registration
   and trust), each `medium`, in `INTEGRATION_TEST_FILES`, with the
   `git-isolation` first import if it runs Git and a `docs/testing.md` group
   row. Never add a `TEST_LIMITS` entry. If its claims inventory cannot be
   reviewed as one table within this change, stop and return to the planner.
4. **Remove the pause and set the lane budgets.**
   - Delete `scripts/paused-tests.mjs`. Remove its import and
     `withoutPaused` from `osgk-test` and `scripts/pre-integration-check.mjs`
     (both then select every file of the tier or suite).
   - In `scripts/test-rules.mjs`, drop `checkTestRules`'s `paused` parameter
     and every `paused` filter; `stale-size` and `stale-limit` then mean a
     missing file only. Update the header comments there and the
     `TEST_SIZES` comment in `scripts/test-inventory.mjs` ("every unpaused
     file", "A paused file has no size and is never run").
   - `BUDGETS.lane` becomes 120; add a fast-tier lane budget of 15 s (for
     example `BUDGETS.fastLane`). `evaluateTimings` and `runTests` take the
     lane budget to judge against (default: the change lane); `osgk-test`
     passes the fast budget when run without arguments. The lane line keeps
     its form with the new figures: `lane: N s of 15 s budget, 30 s timeout`
     or `of 120 s budget, 240 s timeout`. The pre-integration run, including
     its skip mode, uses the change-lane budget.
   - Move `tests/session-handoff.test.mjs` from `FAST_TEST_FILES` to
     `INTEGRATION_TEST_FILES`. If the fast tier still runs over 15 s on a
     quiet host, move its slowest files to the integration tier until it
     fits, and record each move in `evidence/timings.md`.
   - Update `tests/test-rules.test.mjs`: remove the paused-file cases (lines
     16-30, 92-95, 178 at `e44abcbbe`) or rewrite them for missing files,
     and update the budget and lane-line assertions to 120/240 and add the
     fast-tier 15/30 cases matching the spec scenarios.
   *Baseline compared:* a per-file 15 s fast-tier limit (owner option (b)),
   rejected by the owner in favour of a whole-run limit.
5. **Defects.** A real defect found in a rebuild is fixed in scope if it
   lies inside the action runtime or Pi extension code and does not change
   an accepted behaviour contract; otherwise it is captured as an
   improvement proposal (Execute stops for owner approval of the packet
   write) or returned to planning when a fix would change an accepted
   requirement.

## Evidence and Acceptance Plan

- Profile: `evidence/profile.md` (task 0.1), with the levers chosen per
  file.
- Claims inventory: `evidence/claims.md`, one row per test the runner
  reports for both files at `e44abcbbe`: claim, file/test, overlap marker,
  kept, merged or deleted, reason.
- Order: every `evidence/` file (`profile.md`, `claims.md`, `timings.md`) is
  final before the declared integration check runs; Change Review allows
  only `evidence.md` to differ from the checked tree. The integration-check
  record goes in `evidence.md`.
- Mechanical: each returned file alone passes; `./osgk-test` and
  `./osgk-test --integration` pass, print no over-budget line for the
  returned files, and print lane lines with the new figures;
  `node scripts/test-rules.mjs --check` passes with `TEST_LIMITS` unchanged;
  `tests/test-rules.test.mjs` covers the spec scenarios for both lane
  budgets and stale entries; `grep -rn "paused-tests\|OSGK_RUN_HEAVY\|withoutPaused\|PAUSED_TEST_FILES" scripts osgk-test tests docs .openspec-kit README.md`
  finds nothing (`openspec/specs/repository-test-limits/spec.md` is
  rewritten by archive sync at Change Complete; this change's own artifacts,
  the archive and `roadmaps/` keep their historical text);
  `openspec validate fix-runtime-extension-tests-remove-pause --strict`
  passes; `node scripts/pre-integration-check.mjs` passes (full suite).
- Time: the roadmap Item 3 share for this part is stated both ways and
  recorded in `evidence/timings.md` beside the task 0.1 baselines: summed
  file time for the two files (and any split files) against about 60 s, and
  their lane wall-clock share, taken as the `./osgk-test --integration` lane
  after the change minus the task 0.1 integration baseline, with
  `session-handoff`'s move (and any other tier move) shown as a separate
  line. Also recorded: the fast lane against 15 s, and the integration lane
  and full pre-integration lane against 120 s. As in Items 3a and 3b, whose
  owner-approved plans and acceptances treated their shares as targets, and
  as the owner's confirmation here ("target about 60 s"), a share miss is
  reported at Human Acceptance and does not stop delivery; only a timeout
  fails.
- Retention: these remain repository-shaped fixtures protecting the action
  runtime and Pi extension; group purposes stay as in `docs/testing.md`
  unless a row's claims change.
- Agent-behaviour surfaces: none changed. `docs/testing.md` edits are
  descriptive figures and the removal of the paused section (no behaviour
  change expected); the rules themselves are proven mechanically by
  `tests/test-rules.test.mjs`.
- Human Acceptance: the owner accepts the deleted and merged claim table and
  sees the time result.

## Documentation Plan

`docs/testing.md`:
- "Sizes" and "Budget and timeout": lane budget 120 s, timeout 240 s; fast
  tier 15 s, timeout 30 s; both lane-line forms; "Each unpaused" becomes
  "Each".
- Static-check rule list: `stale-size` and `stale-limit` name a missing file
  only.
- "How the entry points run": drop the paused/`OSGK_RUN_HEAVY` sentence.
- "Measurements, 2026-11": replace the pointer to the paused section with
  this change's `evidence/profile.md` for the last two files.
- Delete "Paused heavy tests" and its coverage-gap paragraph, and fix any
  link to `#paused-heavy-tests`.
- Group rows: `agent-action-runtime` and `pi-extension` where fixtures or
  claims change (including the overlap note), any split file, and the tier
  of `session-handoff` and any other moved file where rows or tier lists are
  described.

## Risks / Trade-offs

- [`agent-action-runtime` needs a large cut (144 s to its share)] →
  Decisions 1 and 3; split rather than exempt.
- [Overlapping claims deleted by mistake] → Decision 2 keeps each in one
  named place with a pointer.
- [Full pre-integration lane over 120 s once both files return] → reported,
  not failed, below 240 s; recorded at Human Acceptance.
- [Fast-tier timing is noisy at 15 s] → the 30 s timeout is the only fail
  point; measured on a quiet host.
- [Windows-only cases cannot be run here] → left unchanged; stated as a
  limitation.
- [A real defect is found] → Decision 5.
