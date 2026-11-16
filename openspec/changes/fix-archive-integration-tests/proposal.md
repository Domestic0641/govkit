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
  Item 3. Review state: Item 3 split review stable (commit `c566b455f`). Base
  `origin/main` `3cbdd96e6`. Dependency Item 2 is delivered.
- Owner confirmation: "Ok approve" (2026-11-16, planner session
  `d98a183a`) to the protected-meaning preview, with time target option (a)
  about 90 s and Plan Review reviewer Opus 5.5 at medium reasoning.
- Improvement packet scan: no packet is used by this plan. No packet is
  written or dispositioned.
- Owner context, not in scope: the owner asked why the suite runs about four
  times per change. Reusing results by tree id (the roadmap's Deferred
  "tree-keyed reuse") is a separate Change Complete change, to be queued later
  through a roadmap correction.

## What Changes

- New `tests/support/git-template.mjs`: a Git fixture (bare remote, base
  commit, working repository) built once per test file, lazily, and copied for
  each test.
- `tests/branch-cleanup.test.mjs`, `tests/default-branch-integration.test.mjs`,
  `tests/openspec-archive-rehearsal.test.mjs` and
  `tests/openspec-archive-transaction.test.mjs` are rebuilt (the two Git
  files on the template, the rehearsal on a once-per-file fixture, the
  transaction file only where a test exceeds 10 s), with long tests or files
  split, and returned to the run: removed from
  `PAUSED_TEST_FILES`, given size `medium` in `TEST_SIZES`, kept in
  `INTEGRATION_TEST_FILES`.
- The rehearsal's AE-7 test is deleted as a duplicate of integration-check
  AE-3, or its missing assertion is moved into
  `tests/integration-check.test.mjs`.
- `docs/testing.md` is updated for the four returned files.

Time target: the four files together use about 90 s of the 300 s change lane
(today about 260 s alone).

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
roadmap edits, area-based test selection, and tree-keyed result reuse.
