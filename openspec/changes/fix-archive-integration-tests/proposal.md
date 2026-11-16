# Proposal: fix-archive-integration-tests

## Why

Four test files that protect archiving, default-branch integration and branch
cleanup have been paused since 2026-11-12 because each took more than 10 s on
its own (see `docs/testing.md`, "Paused heavy tests"). While paused, nothing
checks the operations Change Complete relies on. This is Item 3a of the
`test-suite-standards` roadmap.

## Origin and roadmap trace

- Roadmap: `roadmaps/test-suite-standards/roadmap.md`, Item 3a ("shared Git
  template; archive and integration tests"), with the "Every part" rules of
  Item 3, as corrected after the strategy review (`origin/main`
  `d2d3a5673`). Earlier review state: Item 3 split review stable (commit
  `c566b455f`), base `3cbdd96e6`. Dependency Item 2 is delivered.
- Owner confirmation: "Ok approve" (2026-11-16, planner session
  `d98a183a`) to the protected-meaning preview, with time target option (a)
  about 90 s and Plan Review reviewer Opus 5.5 at medium reasoning.
- Plan correction (2026-11-16): owner "Approve all" to the Fable 5.2
  strategy review decisions (session `4dd1b55d`), then "Approve both" to
  publishing the roadmap correction `d2d3a5673` and updating this plan. The
  correction adds timing first, per-file levers, a narrower template and the
  100 s target. The roadmap text it relies on is on `origin/main`, not on
  this branch's base (`3cbdd96e6`). Quoted here so Execute need not look
  elsewhere:
  - Item 3 "Every part": each part "lists its files' claims by reading them
    first, and may time its own files once inside its change to find where
    the time goes"; it "chooses each file's fix from where its time goes:
    calling code in-process for refusal and parsing cases, cheaper Git
    stand-ins, fewer `openspec` or CLI calls, and real Git set-up only where
    it is the behaviour under test"; its time share is "about 100 s of file
    time for 3a", stated both as summed file time and as lane wall-clock.
  - Boundaries: "Each paused file stays paused, and is not run by hand, until
    the Item 3 part that owns it fixes or deletes it; that part may time it
    inside its change."

- Improvement packet scan: no packet is used by this plan. No packet is
  written or dispositioned.
- Owner context, not in scope: the owner asked why the suite runs about four
  times per change. That is now roadmap Item 3a2 ("run each tree once"), a
  separate change after this one.

## What Changes

- First, each of the four files is timed once, per test, inside this change,
  to find where the time goes.
- New `tests/support/git-template.mjs`: a Git fixture (bare remote, base
  commit, working repository) built once per test file, lazily, and copied for
  each test. Only `default-branch-integration` and `branch-cleanup` use it.
- `tests/branch-cleanup.test.mjs`, `tests/default-branch-integration.test.mjs`,
  `tests/openspec-archive-rehearsal.test.mjs` and
  `tests/openspec-archive-transaction.test.mjs` are rebuilt, each with the
  fix its measured time calls for: in-process calls for refusal and parsing
  cases, a cheaper Git stand-in, fewer `openspec` or CLI calls, and real Git
  set-up only where it is the behaviour under test. Files that still miss a
  limit are split. They are returned to the run: removed from
  `PAUSED_TEST_FILES`, given size `medium` in `TEST_SIZES`, kept in
  `INTEGRATION_TEST_FILES`.
- The rehearsal's AE-7 test is deleted as a duplicate of integration-check
  AE-3, or its missing assertion is moved into
  `tests/integration-check.test.mjs`.
- `docs/testing.md` is updated for the four returned files.

Time target, in both units: about 100 s of summed file time for the four
files (guidance: rehearsal about 40 s, cleanup 20 s, integration 25 s,
transaction 15 s), and about 40 s of lane wall-clock, since files run in
parallel and the slowest sets it. Today they sum to about 260 s (measured
again in task 0.1).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`: `repository-test-limits` already requires every
unpaused file to have a size and meet its limits. This change applies those
requirements to four more files. The pause mechanism stays until Item 3c.

## Impact

- Test code and `tests/support/` only; no kit runtime or distributed payload
  change, unless a rebuild finds a real defect (fixed in scope or captured as
  an improvement).
- `scripts/paused-tests.mjs` and `scripts/test-inventory.mjs` lists.
- `docs/testing.md`.

## Out of scope

The other five paused files (Items 3b and 3c), removing the pause mechanism,
roadmap edits, area-based test selection, and tree-keyed result reuse
(Item 3a2).
