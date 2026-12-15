# Plan: codebase-and-test-refactor

Items: untangle-bin-lib-cycles
Risk: middle: Refactors import graphs across 21 library modules (SCC1 and SCC2) and decouples hand/action hooks where ESM initialization or export regressions could affect CLI commands, though behaviour is preserved and covered by focused and full tests.
Openness: low: Clear mechanical target: zero circular imports in govkit/bin/lib/, single lower owners for DRAFT_FILE and read-only plan-state queries, and a structural acyclicity guard.
Reach: middle: Spans 21 existing library modules, 5 new lower state modules, govkit.mjs, code-boundaries.test.mjs, and direct test imports within govkit, with no requirement or external contract changes.

## Executive summary
- Break all circular imports across `govkit/bin/lib/` (14 modules in SCC1 and 7 modules in SCC2) so every library module imports only lower-layer modules.
- Consolidate the duplicated `DRAFT_FILE` regex into `govkit/bin/lib/record-core.mjs` and extract shared read-only plan-state, place/intake-state, and loop-host helpers into single lower-layer owners rather than re-exporting them through `action.mjs` or `complete.mjs`.
- Fix multiline import scanning in `tests/govkit/code-boundaries.test.mjs` and add a mechanical one-way import acyclicity test covering every `govkit/bin/lib/*.mjs` module.
- Existing CLI behaviour, governance rules, and requirements remain unchanged; splitting oversized modules and refactoring test helpers are left out (handled in later items).

## Parts affected
- `govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/items.mjs`: `record-core.mjs` becomes the single owner of `DRAFT_FILE`; `items.mjs` imports it instead of duplicating it · used by: `action.mjs`, `record-cmd.mjs`.
- `govkit/bin/lib/git-store.mjs`, `govkit/bin/lib/session.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/measure.mjs`: break the four SCC1 back-edges (`git-store -> install`, `models -> launch`, `inputs -> finding`, `inputs -> follow-up`) · used by: all higher `govkit/bin/lib/` modules and `govkit/bin/govkit.mjs`.
- `new: govkit/bin/lib/ledger-state.mjs`, `new: govkit/bin/lib/follow-up-state.mjs`: lower non-core read-only owners for `readLedger`/`roundsSince` and `followUpsOf` · used by: `inputs.mjs`, `finding.mjs`, `follow-up.mjs`, `measure.mjs`.
- `new: govkit/bin/lib/plan-state.mjs`, `new: govkit/bin/lib/place-state.mjs`, `new: govkit/bin/lib/loop-host.mjs`: lower non-core owners for shared read-only plan-state queries, place/intake/draft helpers, and loop-host state · used by: `deliver.mjs`, `record-cmd.mjs`, `hand.mjs`, `complete.mjs`, `level.mjs`, `loop.mjs`, `action.mjs`.
- `govkit/bin/lib/action.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/usage.mjs`, `govkit/bin/govkit.mjs`: repoint imports strictly low-to-high and decouple `hand`'s `autoStart`/`timedReviewRecovery` hooks from `action.mjs` · used by: `govkit/bin/govkit.mjs` and `tests/govkit/*.test.mjs`.
- `tests/govkit/`: update `tests/govkit/code-boundaries.test.mjs` (multiline `specifiersOf` + `govkit/bin/lib/` acyclicity guard), update `tests/govkit/code-limits.txt` where moved functions grow ratcheted files (`session.mjs`, `usage.mjs`, `govkit.mjs`), and update direct imports of moved read-only symbols in affected test files and `tests/govkit/fixtures.mjs` · used by: everyday test suite and delivery check.
- Evidence read: `bin/govkit hotspots`, `govkit/docs/standards/code-design.md`, `govkit/docs/standards/refactoring.md`, `govkit/docs/standards/testing.md`, follow-ups `add-a-one-way-import-acyclicity-structur-20261215`, `consolidate-the-draft-file-regex-current-20261215`, `the-draft-file-filename-regex-is-defined-20261215`, and research report `#306` (full static import graph of all 64 `govkit/bin/lib/*.mjs` modules).

## Actions that need a yes
- none: all edits stay within `change/codebase-and-test-refactor` and no always-ask action (external write, push outside publishing, install, Windows host, or production change) is needed.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Draft regex | `govkit/bin/lib/record-core.mjs`, `items.mjs`, `action.mjs` | Single `DRAFT_FILE` definition in `record-core.mjs`; `items.mjs` and `action.mjs` import it there |
| SCC1 cuts | `git-store.mjs`, `session.mjs`, `launch.mjs`, `models.mjs`, `ledger-state.mjs`, `follow-up-state.mjs`, `finding.mjs`, `follow-up.mjs`, `inputs.mjs`, `measure.mjs` | Cut `git-store -> install`, `models -> launch`, `inputs -> finding`, `inputs -> follow-up` |
| Lower state owners | `plan-state.mjs`, `place-state.mjs`, `loop-host.mjs`, `usage.mjs` | Own shared read-only plan queries, place/intake/draft helpers, loop-host state, and `planCostLine` |
| SCC2 layering | `deliver.mjs`, `record-cmd.mjs`, `hand.mjs`, `complete.mjs`, `level.mjs`, `loop.mjs`, `action.mjs`, `govkit.mjs` | Strict low-to-high imports (`deliver -> record-cmd -> hand -> complete -> level -> loop -> action`); lift/inject `autoStart` and `timedReviewRecovery` hooks |
| Acyclicity guard | `tests/govkit/code-boundaries.test.mjs` | Multiline `specifiersOf` scanner + Tarjan/DFS zero-cycle test over `govkit/bin/lib/*.mjs` |

## Kit text proof
not applicable: no kit text (cards, rules, preamble, templates, or standards) is added or changed.

## Simpler alternatives considered
- Re-exporting moved read-only queries from `action.mjs` to avoid updating test imports: rejected because the item explicitly requires single lower-layer owners instead of re-exports through top-level orchestrators, and keeping re-exports preserves the facade coupling.
- Adding the acyclicity test without fixing `specifiersOf`: rejected because the current line-bounded regex misses multiline `import`/`export ... from` clauses (`records.mjs:8`, `loop.mjs:24`) and would allow false negatives.

## Decisions

### Lower-layer module naming and pure-core boundary
- **Choice:** Name new I/O-bearing lower state modules without the `*-core.mjs` suffix (`ledger-state.mjs`, `follow-up-state.mjs`, `plan-state.mjs`, `place-state.mjs`, `loop-host.mjs`) and keep each under the 400-line cap in `tests/govkit/code-limits.txt`.
- **Why:** `tests/govkit/code-boundaries.test.mjs` automatically enforces zero-I/O closure on every `*-core.mjs` file; these modules read git/files so they belong in the non-core lower layer.
- **Rejected:** Putting them in `*-core.mjs` (would violate the pure-core I/O ban) or adding them to `PURE_MODULES`.

### Breaking `hand -> action` orchestration hooks
- **Choice:** Break `hand.mjs -> action.mjs` for `autoStart` and `timedReviewRecovery` by passing `autoStart` / `timedReviewRecovery` as explicit optional hooks (or lifting `handCheck`'s timed-review recovery wrapper into `action.mjs`) wired from `action.mjs` and `govkit/bin/govkit.mjs`, updating direct test callers where needed.
- **Why:** `autoStart` calls `action.mjs`'s `start` and `timedReviewRecovery` calls `startReviewer`/`retryCleanup`; explicit hook injection or top-level wrapping breaks the cycle without duplicating orchestration or introducing hidden global state.
- **Rejected:** Module-level mutable callback registration (violates explicit contracts in `code-design.md`) or pulling `start` below `hand`.

## Risks and assumptions
- Assumes: Static `import` and `export ... from` statements capture all internal `govkit/bin/lib/` edges, with no dynamic `import()` cycles (checked: research report `#305` inspected all 64 `govkit/bin/lib/*.mjs` files).
- Risk: Moving functions between modules could break a test or CLI caller that imports a moved symbol from `action.mjs`, `complete.mjs`, or `finding.mjs` → mitigated by updating every mapped consumer from research `#305` and running the focused tests for each touched area plus the full suite at delivery check.
- Risk: New lower modules could exceed the 400-line default cap in `tests/govkit/code-limits.txt` → mitigated by keeping each extracted module focused and running `tests/govkit/code-boundaries.test.mjs` on every task.

## How each scenario is shown
not applicable: `untangle-bin-lib-cycles` changes no requirement and has no requirement scenarios; its proof is the new acyclicity guard in `tests/govkit/code-boundaries.test.mjs` and the full govkit test suite.

## Not included
- Splitting large single-file orchestrators into smaller modules (handled in `split-oversized-bin-modules`).
- Deduplicating or splitting test files (handled in `deduplicate-test-helpers` and `split-oversized-test-files`).

## Research relied on
- `#306`: Enumerated all 64 `govkit/bin/lib/*.mjs` modules, confirmed exactly two SCCs (14 modules in SCC1, 7 in SCC2), located the two duplicate `DRAFT_FILE` definitions, mapped all external/test consumers, and found the multiline `specifiersOf` gap in `tests/govkit/code-boundaries.test.mjs`.

## Tasks

### Tests
- `tests/govkit/code-boundaries.test.mjs` (acyclicity guard + multiline `specifiersOf` fix) · protects the one-way import invariant across all `govkit/bin/lib/*.mjs` modules · credible risk of future edits reintroducing circular imports or hiding them behind multiline import statements · cheapest faithful test: in-process static import-graph DFS/Tarjan check taking milliseconds with no repository or subprocess · written in Task 4.

### Documentation
- none: internal library refactoring and structural test guard with no user-facing CLI, requirement, or workflow documentation changes.

### 1. Consolidate DRAFT_FILE and break SCC1 import cycles
Realizes: untangle-bin-lib-cycles
Write: `govkit/bin/lib/items.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/git-store.mjs`, `govkit/bin/lib/session.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/models.mjs`, `new: govkit/bin/lib/ledger-state.mjs`, `new: govkit/bin/lib/follow-up-state.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/measure.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/code-limits.txt`
Read: `govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/install-core.mjs`, `govkit/bin/lib/follow-up-core.mjs`, `tests/govkit/code-boundaries.test.mjs`
Mechanical: ineligible: spans multiple modules and extracts two new lower-layer state modules
Actions: none
- 1.1 `govkit/bin/lib/items.mjs`: remove the duplicate `DRAFT_FILE` regex and import `DRAFT_FILE` from `./record-core.mjs`.
- 1.2 `govkit/bin/lib/action.mjs`: import `DRAFT_FILE` from `./record-core.mjs` instead of `./items.mjs`.
- 1.3 `govkit/bin/lib/git-store.mjs`: import `locateBlock` from `./install-core.mjs` instead of `./install.mjs`.
- 1.4 `govkit/bin/lib/session.mjs`: move `sessionNow` here from `launch.mjs`.
- 1.5 `govkit/bin/lib/launch.mjs`: import `sessionNow` from `./session.mjs` instead of defining it locally.
- 1.6 `govkit/bin/lib/models.mjs`: import `sessionNow` from `./session.mjs` instead of `./launch.mjs`.
- 1.7 `new: govkit/bin/lib/ledger-state.mjs`: own `readLedger` and `roundsSince` moved down from `finding.mjs` (under 400 lines).
- 1.8 `govkit/bin/lib/finding.mjs`: import `readLedger` and `roundsSince` from `./ledger-state.mjs`.
- 1.9 `govkit/bin/lib/inputs.mjs`: import `readLedger` and `roundsSince` from `./ledger-state.mjs`, `followUpsOf` from `./follow-up-state.mjs`, and `countsLine` from `./follow-up-core.mjs`.
- 1.10 `govkit/bin/lib/measure.mjs`: import `readLedger` from `./ledger-state.mjs` instead of `./finding.mjs`.
- 1.11 `tests/govkit/action-intent.test.mjs`: import `readLedger` from `../../govkit/bin/lib/ledger-state.mjs`.
- 1.12 `tests/govkit/action-corrections.test.mjs`: import `roundsSince` from `../../govkit/bin/lib/ledger-state.mjs`.
- 1.13 `new: govkit/bin/lib/follow-up-state.mjs`: own `followUpsOf` moved down from `follow-up.mjs` (under 400 lines).
- 1.14 `govkit/bin/lib/follow-up.mjs`: import `followUpsOf` from `./follow-up-state.mjs`.
- 1.15 `tests/govkit/code-limits.txt`: update the ratcheted line cap for `govkit/bin/lib/session.mjs` (and any trimmed files) so `code-boundaries.test.mjs` passes.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/inputs.test.mjs tests/govkit/models.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/install.test.mjs` passes with 0 failures.
Where: a worker

### 2. Extract lower-layer plan-state, place-state, and loop-host owners
Realizes: untangle-bin-lib-cycles
Write: `new: govkit/bin/lib/plan-state.mjs`, `new: govkit/bin/lib/place-state.mjs`, `new: govkit/bin/lib/loop-host.mjs`, `govkit/bin/lib/usage.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/command-reminders.test.mjs`, `tests/govkit/deliver-times.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/delivery-results.test.mjs`, `tests/govkit/delivery-run.test.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/git-store.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/models.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/code-limits.txt`
Read: `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/target-core.mjs`, `govkit/bin/lib/level-core.mjs`, `govkit/bin/lib/refusal.mjs`
Mechanical: ineligible: extracts shared state boundaries across orchestrators and updates test imports
Actions: none
- 2.1 `new: govkit/bin/lib/plan-state.mjs`: own shared read-only plan-state queries and approval/review helpers (`trailersWhere`, `trailersOf`, `reviewedPlan`, `writtenPlan`, `simpleOnBranch`, `planFormatOf`, `checkDiverged`, `unchangedReasons`, `planUnapproved`, `onlyItemYes`, `holdsOfDraft`, `kitProofOf`, `nextOf`, `holdOf`, `freshPlanDecision`, `itemsMoved`, `itemsDropped`, `checkReviewedPlan`, `scenarioRows`, `acceptedCompletionOf`, `hasAcceptedCompletion`, `fillApproval`, `inPlaceApproval`), importing only lower-layer modules and staying under 400 lines.
- 2.2 `new: govkit/bin/lib/place-state.mjs`: own `makePlace`, `workspaceLine`, `removePlace`, `folderTaken`, `ensurePlaceToken`, `bindContinuation`, `releaseContinuation`, `draftPlan`, `readyToPlan`, `checkIntakeCaller`, `ownershipFor`, and `currentPlannerHands`, importing only lower-layer modules and staying under 400 lines.
- 2.3 `new: govkit/bin/lib/loop-host.mjs`: own `fileStore`, `loopHostState`, and `stopLoopHost` moved down from `loop.mjs`, staying under 400 lines.
- 2.4 `govkit/bin/lib/usage.mjs`: own `planCostLine` moved down from `complete.mjs`.
- 2.5 `govkit/bin/lib/action.mjs`: import moved symbols from `plan-state.mjs` and `place-state.mjs` without re-exporting moved read-only queries (keeping CLI entry points exported for `govkit.mjs`).
- 2.6 `govkit/bin/lib/complete.mjs`: import moved symbols from `plan-state.mjs` and `usage.mjs`.
- 2.7 `govkit/bin/lib/level.mjs`: import `holdOf` from `plan-state.mjs`.
- 2.8 `govkit/bin/lib/loop.mjs`: import `fileStore`, `loopHostState`, and `stopLoopHost` from `loop-host.mjs`.
- 2.9 `tests/govkit/fixtures.mjs`: update direct imports of moved symbols (`scenarioRows`, `draftPlan`, etc.) to point at their single lower owners.
- 2.10 (no file): update direct imports of moved symbols and `action-core.mjs` re-exports (`leadingWorkerTasks`, `routeDue`, `cheaperPlannerPrompt`) across the remaining `Write`-listed test files in `tests/govkit/` to point at their single lower owners.
- 2.11 `tests/govkit/code-limits.txt`: update the ratcheted line cap for `govkit/bin/lib/usage.mjs` (and any trimmed files) so `code-boundaries.test.mjs` passes.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/open.test.mjs tests/govkit/git-store.test.mjs tests/govkit/models.test.mjs tests/govkit/render.test.mjs` passes with 0 failures.
Where: a worker

### 3. Break remaining SCC2 back-edges and decouple hand orchestration hooks
Realizes: untangle-bin-lib-cycles
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/code-limits.txt`
Read: `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/loop-host.mjs`, `govkit/bin/lib/usage.mjs`, `govkit/bin/lib/level-core.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/target-core.mjs`, `govkit/bin/lib/refusal.mjs`
Mechanical: ineligible: requires clean decoupling of `autoStart` and `timedReviewRecovery` hooks between `hand.mjs` and `action.mjs`
Actions: none
- 3.1 `govkit/bin/lib/deliver.mjs`: repoint all `action.mjs` imports to `plan-state.mjs`.
- 3.2 `govkit/bin/lib/record-cmd.mjs`: repoint `action.mjs` and `complete.mjs` imports to `plan-state.mjs` and `place-state.mjs`.
- 3.3 `govkit/bin/lib/complete.mjs`: repoint `action.mjs` imports to `refusal.mjs`, `target-core.mjs`, `action-core.mjs`, `plan-state.mjs`, and `place-state.mjs`.
- 3.4 `govkit/bin/lib/hand.mjs`: repoint all imports off `action.mjs`, `complete.mjs`, `level.mjs`, and `loop.mjs` to lower owners (`refusal.mjs`, `target.mjs`, `target-core.mjs`, `action-core.mjs`, `level-core.mjs`, `plan-state.mjs`, `place-state.mjs`, `loop-host.mjs`, `usage.mjs`), and accept explicit optional hooks for `autoStart` and `timedReviewRecovery` so `hand.mjs` has zero imports from `action.mjs`.
- 3.5 `govkit/bin/lib/action.mjs`: wire `autoStart` and `timedReviewRecovery` into `hand`/`handCheck` (or export wrapped entry points) so CLI and internal callers preserve existing behaviour.
- 3.6 `govkit/bin/govkit.mjs`: pass or call the wired `hand`/`handCheck` entry points with `autoStart` and `timedReviewRecovery`.
- 3.7 `tests/govkit/hand-packets.test.mjs`: pass the `autoStart` hook or call the wired entry point where needed.
- 3.8 `tests/govkit/hand-return.test.mjs`: pass the `timedReviewRecovery` hook or call the wired entry point where needed.
- 3.9 `tests/govkit/loop-integration.test.mjs`: pass the `timedReviewRecovery` hook or call the wired entry point where needed.
- 3.10 `tests/govkit/code-limits.txt`: update the ratcheted line cap for `govkit/bin/govkit.mjs` (and any trimmed files) so `code-boundaries.test.mjs` passes.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-return.test.mjs tests/govkit/deliver.test.mjs tests/govkit/loop.test.mjs` passes with 0 failures.
Where: a worker

### 4. Fix multiline import scanning and add the library acyclicity guard
Realizes: untangle-bin-lib-cycles
Write: `tests/govkit/code-boundaries.test.mjs`
Read: `govkit/bin/lib/records.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/code-limits.txt`
Mechanical: eligible
Actions: none
- 4.1 `tests/govkit/code-boundaries.test.mjs`: update `specifiersOf` to scan multiline `import` and `export ... from` statements so no relative import edges (such as `records.mjs:8` or `loop.mjs:24`) are missed.
- 4.2 `tests/govkit/code-boundaries.test.mjs`: add a structural test that builds the directed import graph across all `govkit/bin/lib/*.mjs` modules and fails with the cycle path on any self-loop or strongly connected component of size > 1.
Proof: `node --test tests/govkit/code-boundaries.test.mjs` passes with 0 failures and includes the new library acyclicity test.
Where: a worker
Profile: cheap-executor: small mechanical edit in one test file with a fast command-run proof
