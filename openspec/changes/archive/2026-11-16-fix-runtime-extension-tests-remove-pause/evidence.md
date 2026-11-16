# Evidence: fix-runtime-extension-tests-remove-pause

Execute started at `a73ff9cef` (base `e44abcbbe`). OpenSpec 1.14.1; `openspec doctor --json` healthy.

## Task 0.1 Profile

`evidence/profile.md`: every reported test of both files has a time and a result (128 + 23, all pass).
Baselines: `./osgk-test` 14.8 s; `./osgk-test --integration` 52.5 s. Readiness note: the worktree had no
`node_modules`, so an ignored symlink to the primary checkout's pinned install (same Pi 0.84.4) was
created; nothing was installed.

## Task 1.1 Claims inventory

`evidence/claims.md`: 151 rows (128 action-runtime tests including 22 subtests, 23 `pi-extension`).
One table, reviewable as a whole, so Decision 3's stop does not apply.

## Task 2.1 `tests/pi-extension.test.mjs`

Measured 18.1 s alone, 23/23 pass, slowest test 1.98 s (limits 10 s and 60 s), so the profile calls for
no rebuild; the file is unchanged. Its two Governance-delivery tests overlap the action-runtime suite
in machinery only (`evidence/claims.md`, rows marked `G`), so none is merged.

## Task 2.2 `tests/agent-action-runtime.test.mjs`

Alone it took 84.1 s (over 60 s) with 128/128 passing. Per Decision 3 it was split by claim group, with
every test body moved unchanged. A first three-way split (59/42/27 tests, 26-32 s each) passed alone but
failed in the integration lane: `node --test` runs files in parallel and a medium file's whole wall time
must stay under the 20 s per-test timeout, and 30 s files took 34-37 s under that load. It was split
further into 12 files of 9-13 s alone (about 8-10 s of test time each): `agent-action-runtime`,
`-bash`, `-bash-interruption`, `-bash-settings`, `-bash-turns`, `-compaction`, `-confirmation`,
`-failures`, `-history`, `-overflow`, `-routing` and `-targets`. Each file's slice keeps its original
order. The shared fixture and harness moved to `tests/support/native-fixture.mjs`; the module-level fault
variables became one exported `fsFaults` object and `++serial` became `nextSerial()`. Counts alone:
9, 9, 2, 8, 8, 5, 12, 13, 13, 12, 11, 26 (the file counts include subtests, 128 in all as before).
Per-test mapping: `evidence/claims.md` names the original file; the group each test went to is the
file whose name matches its claim group.

`tests/pi-extension.test.mjs` also exceeded 20 s under lane load (18 s alone, 37 s in the lane), so
it was split too, bodies unchanged, into `pi-extension` (11 tests), `-delivery` (2), `-recovery` (5)
and `-restoration` (5), 23 in all as before. The three new files repeat the shared header; the
`recoveryFixture` helper is repeated in `-recovery` and `-restoration`.

Limitation: the split does not reduce summed file time (about 130 s of node time for the 16 files, from
repeated start-up of about 2 s each, against about 60 s targeted); the cost is 244 real `./osgk` Bash
calls, each a claim step. Reported for Human Acceptance.

## Task 2.3 Defects

None found (`evidence/claims.md`).

## Task 3.2 Lane budgets

`BUDGETS.lane` 120, new `BUDGETS.fastLane` 15, passed as `laneBudget` through `evaluateTimings`,
`runTests` and `osgk-test` (`--integration` uses 120). `session-handoff` moved to the integration tier.
`node --test tests/test-rules.test.mjs`: 25/25 pass, with new cases for 130 s (over budget) and
241 s (over timeout) at 120/240, fast tier 20 s and 31 s at 15/30, the stale-size and stale-limit
missing-file cases and the no-pause scan case.

## Task 3.1 Pause removed

All new files are `medium` in `TEST_SIZES` and in `INTEGRATION_TEST_FILES`; no `TEST_LIMITS` entry.
`scripts/paused-tests.mjs` deleted; `osgk-test`, `scripts/pre-integration-check.mjs` and
`scripts/test-rules.mjs` no longer reference it. `node scripts/test-rules.mjs --check` passes.

## Task 4.1 Documentation

`docs/testing.md`: paused section and `OSGK_RUN_HEAVY` text removed; lane figures read 15/30 and
120/240; group rows cover the split files and the `session-handoff` tier.

## Task 5.2 Full check

`node scripts/pre-integration-check.mjs` (mode=full, base e44abcbbe): rc 0, all pass.
`test-rules: lane: 130.9 s of 120 s budget, 240 s timeout (over budget)` (the full suite adds the
fast tier to the integration files). Over budget only, within the 240 s timeout. Reported for Human
Acceptance. `openspec validate fix-runtime-extension-tests-remove-pause --strict`: valid.
`roadmaps/test-suite-standards/{roadmap,review}.md` still link `docs/testing.md#paused-heavy-tests`,
a section this change removed; that strategy reconciliation belongs to Completion.

## Correction round 1 (Change Review round 1; owner decision (a), 2026-11-16)

Implementation-only, under the existing execution authority; plan, specifications and tasks unchanged
(all tasks stay complete). Findings: `findings.md`.

- **F1** (levers): each of the 15 call-heavy tests assessed one by one; the `confirm-frame` call that only
  built unclaimed state is now set up once through `sharedPrelude` (`tests/support/native-fixture.mjs`),
  per design Decision 1. 15 tests: 45.2 s before, 35.8 s after. Per-test change or reason each kept call is
  a claim step: `evidence/profile.md`, "Correction round 1". No claim, assertion or `TEST_LIMITS` entry was
  removed or added; no kit runtime change.
- **F2**: the repeated `pi-extension` header, harness and `recoveryFixture` moved to
  `tests/support/pi-extension-fixture.mjs`; the Pi SDK and the extension load on first use. Four files pass
  alone with the same tests (`pi-extension` 2.4 s, `-delivery` 5.3 s, `-recovery` 6.4 s, `-restoration` 8.0 s).
- **F6**: the blank line at EOF in `tests/pi-extension-recovery.test.mjs` is gone (the file was rewritten from
  the shared fixture); `git diff --check $(git merge-base HEAD main)` is clean.
- `docs/testing.md`: the two group rows name the shared prelude and the `pi-extension` fixture module and the
  action-runtime per-file time reads about 7-10 s.
- Re-measure (`evidence/timings.md`): fast `lane: 2.1 s of 15 s budget, 30 s timeout`; integration
  `lane: 118.1 s of 120 s budget, 240 s timeout` (no over-budget line; first delivery 120.2 s); summed file
  time about 123 s alone and 129.5 s in the lane against the about 60 s target (first delivery about 130 s and
  165 s); lane share about 51.5 s for the two original files and their splits after `session-handoff`'s
  14.1 s is shown separately (65.6 s in all against the 52.5 s baseline).
- **Remaining miss, for Human Acceptance:** summed file time stays about twice the 60 s target. Per-test reason:
  each remaining `./osgk` call in the 15 tests is a claim step (`evidence/profile.md`), and start-up of the
  12 Pi-fixture files (about 2.1 s each, Pi SDK import about 1.2 s) accounts for about 25 s of the sum. Neither
  can fall further without a faster `confirm-frame` or fewer, larger files (both out of scope; the whole-file
  20 s timeout under lane load requires the split).
- Limitation: in the shared-prelude cases after the first of each group the "retained" adapter is reopened
  from the session file, not kept from the establish (`evidence/profile.md`).

## Pre-integration check record (Execute step 11, after correction round 1)

```
pre-integration check: pass
tree: 56e54043a07b1be532f4e496a3bac27f17485eba
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 120741ms
lane: 120.5 s of 120 s budget, 240 s timeout (over budget)
```

The recorded tree is the staged correction before this record was added. The full-suite lane is 115.5-120.5 s
over two runs of this check (machine load dependent); the 120.5 s run is 0.5 s over budget and well within the
240 s timeout, so it is reported, not failed. Strict validation:
`openspec validate fix-runtime-extension-tests-remove-pause --strict` valid; `git diff --check` against the
merge base clean; `node scripts/test-rules.mjs --check` passes.

Earlier record (first delivery, tree `0fee9104e`: pass, lane 122.6 s) is superseded by this one.

## Completion: practice archive (Change Complete step 5)

- Authority: owner "accept and complete" (2026-11-16); A = `31ebd33f2755ae1002bb54412abeb55104ce031a`;
  T = `e44abcbbe887543be51f69f78455a5fda61130f1` (local `main` and `origin/main` agree).
- Origin item: `roadmaps/test-suite-standards/roadmap.md`, Item 3c. Preparation-entry file bytes equal T's
  (clean `git diff main`). Edit unit: the single `- **Status:** Proposed.` line, replaced by
  `- **Status:** Done; [fix-runtime-extension-tests-remove-pause](../../openspec/changes/archive/2026-11-16-fix-runtime-extension-tests-remove-pause/).`
- Rehearsal 1 (`--run-integration-check --roadmap-file`): `integration-check-failed`, tree
  `69a87ef6817909f72fa0fb66319f8c7e9768602d`, exit 1, lane `139.5 s of 120 s budget, 240 s timeout (over budget)`,
  output tail ends `pre-integration check: the test suite failed`. The record keeps only the output tail, so the
  failing test was not identified. The prepared roadmap edit was restored to T's bytes (clean status) and the
  result saved at `~/.cache/osgk-complete-fix-runtime/rehearsal-1-fail.json`. The same check run directly in
  this worktree passed (exit 0, lane 139.3 s, a loaded machine).
- Rehearsal 2 (identical arguments and identical checked tree id `69a87ef…`): `passed`; `specCombination` passed
  (`repository-test-limits/spec.md` merged = expected `442ec860a2c2…`); whitespace checks clean;
  `integrationCheck` status `pass`, declaration `8064a6c3b1e4…` from T, exit 0, 127.4 s, lane
  `122.8 s of 120 s budget, 240 s timeout (over budget)` (report-only, within timeout).
  Saved passing JSON: `~/.cache/osgk-complete-fix-runtime/rehearsal-2-pass.json`.
- Limitation: rehearsal 1 failed and rehearsal 2 passed on the same tree; the failure is unexplained and treated
  as transient under machine load (the lane has shown 115-140 s depending on load). It is disclosed, not
  claimed to be absent. pre-integration check: pass (rehearsal 2, tree `69a87ef…`).

## Completion: archive result (Change Complete steps 6-9)

- Real archive: `node .openspec-kit/bin/openspec-native.mjs archive fix-runtime-extension-tests-remove-pause --json --yes`
  exit 0, no warnings. Archived as `openspec/changes/archive/2026-11-16-fix-runtime-extension-tests-remove-pause/`;
  the active path no longer exists. `specsUpdated: true`; totals added 0, modified 4, removed 0, renamed 0
  (all in `openspec/specs/repository-test-limits/spec.md`: no paused-file clauses; lane budget 120 s / 240 s; new
  fast-tier 15 s / 30 s budget with two scenarios).
- Comparison with the saved passing rehearsal (`--compare-synced`, rehearsal 2): `passed`, no divergence, no
  spec-output correction needed.
- `openspec validate --specs --strict`: 28 passed, 0 failed.
- Link inventory: the change holds no Markdown link or image destination (the one Status line shown above is
  inside a code span); incoming references to the change name in `docs/testing.md` are plain text. No link
  rewrite applied.
- Roadmap effect: only Item 3c's Status line in `roadmaps/test-suite-standards/roadmap.md` (Proposed -> Done with
  the archive link). Strategy reconciliation: the Item 3c outcome (pause removed, 120 s lane, 15 s fast tier,
  `session-handoff` moved) is delivered as planned; the owner accepted the summed-file-time miss (about 123 s
  against about 60 s) with no follow-up; Item 4 now has its dependency Done, and the Deferred note on
  `area-based-test-selection` ("decided after Item 3c, from its measurements") is now due. These are
  consequences for the planner, recorded as input; no other roadmap field is written here.
- Paseo workspace and worktree: retained (default for completion).

## Completion: pre-integration check before integration (Change Complete step 11)

- X (practice-checked tree, rehearsal 2): `69a87ef6817909f72fa0fb66319f8c7e9768602d`; pre-integration check: pass.
- I (integrated tree; T is an ancestor of C, so C's tree `eac5539795cd93f16bbdfc6a78968abec45df2d7` at
  completion commit `e998fc599`); throwaway ref `8e0e1d73c7b8f46d4f2e16104e2181ff5e178fe4` (parents T, C; no ref kept).
- T = `e44abcbbe887543be51f69f78455a5fda61130f1` (unchanged; local and `origin/main` agree); declaration digest
  `8064a6c3b1e4…` identical on T and the change branch.
- Result: pre-integration check: reused from 69a87ef6817909f72fa0fb66319f8c7e9768602d (reason
  `only-evidence-differs`; I differs from X only in this change's archived `evidence.md`). Reused, not re-run, and
  not described as a pass of I. Rehearsal 1's unexplained transient failure on X is recorded above.
- The Paseo workspace and worktree are retained.
