# Design: fix-updater-preflight-handoff-tests

## Context

See `proposal.md` for why. The files, read at `78da07fd4`:

- `osgk-updater` (694 lines, 33 `test(` declarations, one a loop making two tests and one with `t.test` subtests; 32 s): temporary targets,
  bundles, archives and bounded Git projects; many `git` and `openspec`
  spawns; drives the updater CLI.
- `openspec-preflight` (640 lines, 36 tests by the pause record; 24 s): subprocess and
  temporary-project cases, temporary Git worktrees and a fake `paseo`; already
  imports `completePreflight`, `resolveExecutable`, `run` and
  `serializeWindowsCommand` in-process for some cases.
- `session-handoff` (2,776 lines, 135 tests and 13 s by the pause record, before the 2026-11-16 `poll-long-running-isolated-reviews` change added about 15 tests): mostly in-process
  calls with injected commands; a bounded fixture Git repository (primary
  checkout cloned from a local bare remote in `commandFixture`, optional
  worktrees) with a `PASEO_CLI` stub
  drives the real command. It is in `FAST_TEST_FILES`; the others are in
  `INTEGRATION_TEST_FILES`.

The whole-file times are from the 2026-11-12 pause record. Where the time goes
inside each file is not measured yet, so task 0.1 times each file once, per
test. Limits: size `medium` is 10 s per test and 60 s per file
(`scripts/test-rules.mjs`); `TEST_LIMITS` must gain no entry. Module load time
counts only in the lane total.

## Goals / Non-Goals

**Goals:** every claim in the three files kept or openly deleted; each file
meets the default medium limits; about 40 s of summed file time.

**Non-Goals:** changing kit behaviour other than fixing a real defect a
rebuild finds; changing tiers (Item 3c moves `session-handoff` to the
integration tier); removing the pause mechanism; a cross-process cache.

## Decisions

0. **Profile first.** Before any rebuild, run each file once with
   `node --import ./tests/support/git-isolation.mjs --test <file>` and record
   each test's time and, for the slow ones, what it spends time on (set-up
   spawns, calls under test, `openspec` spawns) in `evidence/profile.md`. The
   set-up share is measured with temporary timing wrappers (never committed)
   or estimated from per-test times and counted spawns; the profile says
   which. Also record one `./osgk-test --integration` lane line and one
   `./osgk-test` (fast tier) line before any file is unpaused, as baselines.
   This is the only run of the paused files before their rebuild. Units: the
   profile times each test the runner reports (loop-generated tests and
   subtests separately); the claims table has one row per reported test.
   The profile also records pass or fail for each test. A baseline failure
   is classified: a test out of date with behaviour accepted after the pause
   (for example `run-each-tree-once`, `fix-archive-integration-tests` or
   `poll-long-running-isolated-reviews`) is updated to that behaviour and
   recorded in `evidence/claims.md` with the accepting change; a kit
   regression goes to Decision 4.
1. **Levers per file, chosen from the profile** (roadmap Item 3 rules):
   - refusal, parsing and validation cases call the exported code in-process
     instead of spawning the CLI (for example `completePreflight` and the
     session-handoff library functions; updater library functions in
     `.openspec-kit/lib/` where they exist);
   - a cheaper Git stand-in (shell script, as in `git-template.mjs`) where a
     test checks how Git is called rather than Git's behaviour;
   - no `git clone` anywhere in the three files or `tests/support/`, whatever
     the profile shows: `RE_CLONE` fails `node scripts/test-rules.mjs
     --check` for an unpaused file and no `TEST_LIMITS` exemption may be
     added. The existing clones (`tests/osgk-updater.test.mjs:589` and `:640`,
     `tests/session-handoff.test.mjs:1969` in `commandFixture`) are rebuilt
     with `git init` plus `fetch` or `push`, or the template's `gitFixture`
     and `checkout()`, with worktrees added after any copy;
   - real Git set-up only where Git is the behaviour under test, built from
     `tests/support/git-template.mjs` (`gitFixture(t)`, `checkout()`) when its
     shape fits: bare remote, base commit, working repository. A test that
     needs another shape (for example a bounded updater project or the
     session-handoff primary checkout with worktrees) may build it on a
     template copy, or keep its own fixture if the profile shows set-up is not
     the cost; the profile records which and why;
   - fewer `openspec` and CLI invocations: share one result across cases that
     differ only in input; merge or openly delete duplicate claims;
   - long sequential tests are split, each former check kept as a named
     assertion.
   *Baseline compared:* leaving a file's set-up as is and only splitting.
   Rejected as the default because splitting alone does not reduce summed
   file time, and the 40 s share needs about a 40 % cut.
2. **`session-handoff` size.** It already meets the per-file limit by its
   2026-11-12 time (13 s), so its work is: confirm every test is under 10 s,
   apply only the levers its profile calls for, and keep its tier. If its
   claims inventory cannot be reviewed as one table within this change, stop
   and return to the planner (roadmap allows a separate part).
3. **Fallback.** A file that cannot meet 60 s may be split into two files
   under default limits, or duplicate claims deleted openly. Never add a
   `TEST_LIMITS` entry. A new file gets a `TEST_SIZES` entry, the same tier
   list as its source file, the `git-isolation` first import if it runs Git,
   and a `docs/testing.md` group row.
4. **Defects.** A real defect found in a rebuild is fixed in scope if it lies
   inside the updater, preflight or session-handoff code and does not change
   an accepted behaviour contract; otherwise it is captured as an improvement
   proposal (Execute stops for owner approval of the packet write) or returned
   to planning when a fix would change an accepted requirement.

## Evidence and Acceptance Plan

- Profile: `evidence/profile.md` (task 0.1), with the levers chosen per file.
- Claims inventory: `evidence/claims.md`, one row per `test(` in the three
  files at `78da07fd4`: claim, file/test, kept, merged or deleted, reason.
- Order: every `evidence/` file (`profile.md`, `claims.md`, `timings.md`) is
  final before the declared integration check runs; Change Review allows only
  `evidence.md` to differ from the checked tree. The integration-check record
  goes in `evidence.md`.
- Mechanical: each returned file alone with `node --import
  ./tests/support/git-isolation.mjs --test <file>` passes; `./osgk-test` and
  `./osgk-test --integration` pass and print no over-budget line naming these
  files (a run fails only above 2x the budget, so passing alone is not the
  limit proof); `node scripts/test-rules.mjs --check` passes with
  `TEST_LIMITS` unchanged; `openspec validate fix-updater-preflight-handoff-tests
  --strict` passes; `node scripts/pre-integration-check.mjs` passes.
- Time target: summed file time for the three files against about 40 s,
  recorded in `evidence/timings.md` beside the task 0.1 baselines. Lane
  wall-clock is reported for `./osgk-test` and `./osgk-test --integration`
  separately, with no target, because the files span both tiers (Item 3c
  sets the new lane limits). A miss is reported at Human Acceptance and
  does not stop delivery.
- Retention: these are retained repository-shaped fixtures protecting
  install/upgrade, preflight and handoff behaviour; group purposes stay as in
  `docs/testing.md` unless a row's claims change.
- Agent-behaviour surfaces: none changed. `docs/testing.md` edits are
  descriptive (no behaviour change expected).
- Human Acceptance: the owner accepts the deleted-claim table and sees the
  time result.

## Documentation Plan

`docs/testing.md`: remove the three rows from the paused table (two remain);
update the "Paused heavy tests" introduction ("Four of the nine ... five stay
paused") to name this change and say two stay paused; update the Measurements
paragraph's "times for the five still paused" to the remaining two;
narrow the coverage-gap paragraph to the agent action runtime and Pi
extension; update the "Measurements" pointer for paused-file times to the
remaining two and this change's `evidence/profile.md`; update the
`session-handoff`, `openspec-preflight` and `osgk-updater` group rows where
their fixtures or claims change (for example template use), stating that
the fixtures use no clone; add any template
user to "Git fixtures"; add a group row for any split file.

## Risks / Trade-offs

- [In-process calls skip CLI argument handling] → keep at least one CLI-level
  test per command path whose parsing is under test.
- [Template shape does not fit updater or handoff fixtures] → Decision 1
  allows a template copy plus extra set-up, or the file's own fixture when set
  up is not the cost.
- [Claims list for `session-handoff` too long] → Decision 2 stop.
- [A real defect is found] → Decision 4.
