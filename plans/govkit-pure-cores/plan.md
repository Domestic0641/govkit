# Plan: govkit-pure-cores

Items: govkit-pure-cores
Risk: middle: Splits 17 library modules across govkit/bin/lib/ into zero-I/O pure cores and thin I/O shells while preserving exact kit behaviour, mitigated by shell re-exports and existing tests.
Openness: middle: Pure-core module boundaries and the per-file JS line-count ratchet strategy are design choices settled in the Meaning, while kit behaviour stays fixed.
Reach: high: Touches 17 core library modules in govkit/bin/lib/, adds 17 *-core.mjs modules, and adds a structural-contract test and line-count ratchet to the everyday project check lane.

## Executive summary
- Extracts pure decision and text-composition logic out of 16 overgrown mixed modules plus 4 shared-helper modules (`research.mjs`, `finding.mjs`, `target.mjs`, `usage.mjs`) in `govkit/bin/lib/` into 20 dedicated zero-I/O `*-core.mjs` modules.
- Leaves thin git, filesystem, and subprocess shells in the existing module files while preserving exact kit behaviour, outputs, and requirements.
- Adds a fast in-process structural-contract test (`tests/govkit/code-boundaries.test.mjs`) and a separate JS line-count ratchet (`tests/govkit/code-limits.txt`) to the everyday check lane to mechanically enforce zero-I/O pure cores (direct and transitive), ban cross-test imports, and prevent JS file-size regressions.
- Leaves out test-suite speedups (`fast-test-suite-under-2m`), hosted-project refactoring workflows (`hosted-project-refactor-process`), and the pre-existing `git-store.mjs`/`install.mjs` circular import (`git-store-mjs-and-install-mjs-now-import-20261206`).

## Parts affected
- `govkit/bin/lib/`: extract pure decision and text-composition logic from 20 mixed modules (`action.mjs`, `hand.mjs`, `deliver.mjs`, `loop.mjs`, `complete.mjs`, `launch.mjs`, `record-cmd.mjs`, `framework.mjs`, `inputs.mjs`, `models.mjs`, `install.mjs`, `verification-run.mjs`, `follow-up.mjs`, `records.mjs`, `level.mjs`, `text-size.mjs`, `research.mjs`, `finding.mjs`, `target.mjs`, `usage.mjs`) into dedicated zero-I/O `*-core.mjs` modules, and update `start-inputs.mjs` to import `research-core.mjs` · used by: `govkit/bin/govkit.mjs`, all `govkit/bin/*.mjs` entrypoints, and `tests/govkit/*.test.mjs`
- `new: govkit/bin/lib/*-core.mjs`: 20 new zero-I/O pure-core modules (`action-core.mjs`, `hand-core.mjs`, `deliver-core.mjs`, `loop-core.mjs`, `complete-core.mjs`, `launch-core.mjs`, `record-core.mjs`, `framework-core.mjs`, `inputs-core.mjs`, `models-core.mjs`, `install-core.mjs`, `verification-core.mjs`, `follow-up-core.mjs`, `records-core.mjs`, `level-core.mjs`, `text-size-core.mjs`, `research-core.mjs`, `finding-core.mjs`, `target-core.mjs`, `usage-core.mjs`) · used by: their corresponding thin I/O shell modules in `govkit/bin/lib/`
- `new: tests/govkit/code-boundaries.test.mjs`: fast in-process structural-contract test enforcing zero-I/O pure cores (direct and transitive), no cross-test imports, and ratcheted JS file-size limits · used by: everyday project check lane (`govkit.yaml` and `.github/workflows/check.yml`)
- `new: tests/govkit/code-limits.txt`: checked-in per-file line-count ratchet for `govkit/bin/**/*.mjs` (separate from `govkit/text-limits.txt`) · used by: `tests/govkit/code-boundaries.test.mjs`
- Evidence read: research report `#296` (full inventory of all 42 `govkit/bin/lib/*.mjs` modules and 6 `govkit/bin/*.mjs` entrypoints with line counts and I/O imports, cross-test import grep across `tests/`, check-lane config in `govkit.yaml`, `govkit/install-manifest.txt`, and the three taken-up follow-ups).

## Actions that need a yes
- none: all edits stay on the change branch within `govkit/bin/lib/` and `tests/govkit/`, with no software installs, external pushes, or cross-project writes.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Pure-core extraction (large mixed modules) | `govkit/bin/lib/{action,hand,deliver,loop,complete,launch,record-cmd}.mjs` → `*-core.mjs` | Move pure decision, routing, packet/report composition, and validation functions into zero-I/O `*-core.mjs`; keep git/fs/process/lock orchestration in the shell |
| Pure-core extraction (medium mixed modules) | `govkit/bin/lib/{framework,inputs,models,install,verification-run,follow-up,records,level,text-size}.mjs` → `*-core.mjs` | Move pure parsing, formatting, rating/level, ledger, and text-size math into zero-I/O `*-core.mjs`; keep file/git/store reads and writes in the shell |
| Shared pure-helper extraction | `govkit/bin/lib/{research,finding,target,usage}.mjs` → `*-core.mjs`, `start-inputs.mjs` | Extract shared pure helpers (`matchCapabilities`, `findingsOf`/`roundsSince`/`touchesOf`/`idOf`/`openLine`, `hv`/`setHeader`/`firstLine`/`collapse`, `costOf`/`costLine`) into zero-I/O cores so `start-inputs.mjs` and all larger `*-core.mjs` modules stay transitively zero-I/O without duplicating helpers |
| Mechanical guards | `new: tests/govkit/code-boundaries.test.mjs`, `new: tests/govkit/code-limits.txt` | Enforce zero-I/O pure-core import closure, ban cross-test imports across `tests/`, and ratchet line counts for `govkit/bin/**/*.mjs` (with a 400-line cap on new unlisted files) |

## Kit text proof
not applicable: no kit text under `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/`, or `govkit/preamble/` is added, changed, or removed.

## Simpler alternatives considered
- Keeping pure functions inside the existing mixed files: rejected because the files remain overgrown and no import-level structural test can mechanically stop I/O from creeping back into pure decision logic.
- Reusing `govkit/text-limits.txt` for JS file-size ratchets: rejected because `govkit/text-limits.txt` governs kit markdown/card byte budgets and has its own `text-size.mjs` contract; a separate `tests/govkit/code-limits.txt` keeps concerns clean.
- Enforcing a single hard 400-line cap across every existing JS file immediately: rejected because `plan.mjs` (1340 lines, already pure) and the largest shells (`action.mjs`, `hand.mjs`, `deliver.mjs`) would require risky multi-way splits in a single pass; per-file ratchets at post-split sizes plus a 400-line cap on new files delivers the guard safely now.

## Decisions

### File-size ratchet strategy
- **Ask:** Should the JS file-size guard use a per-file ratchet at post-split line counts (with a 400-line cap for any new unlisted file), rather than forcing every existing file including `plan.mjs` and the largest shells under a single hard cap now?
- **Choice:** Per-file line-count ratchet in `tests/govkit/code-limits.txt` set to each file's post-split line count (cannot grow, lowers as files shrink), plus a 400-line cap on any newly added `govkit/bin/**/*.mjs` file.
- **Why:** Prevents any future file growth immediately without forcing risky multi-way splits of already-pure `plan.mjs` or the largest shells in one pass.
- **Rejected:** A hard uniform 400-line cap on all existing files, which would expand scope and risk behaviour regressions during this refactor.

### Pure-core naming and allowlist
- **Choice:** Name extracted pure modules `govkit/bin/lib/<subject>-core.mjs` and treat both `*-core.mjs` and the 10 existing pure modules (`foot.mjs`, `paths.mjs`, `plan.mjs`, `profiles.mjs`, `proof-results.mjs`, `refusal.mjs`, `start-inputs.mjs`, `suggest.mjs`, `test-times.mjs`, `yaml.mjs`) as the pure set enforced by transitive import closure.
- **Why:** Matches the three taken-up follow-ups, avoids churn on existing pure module imports, and guarantees zero I/O both directly and transitively.
- **Rejected:** Renaming existing pure modules to `*-core.mjs`, which adds unnecessary import churn across the repo and tests.

### Scope of mixed modules to split
- **Choice:** Split all 16 overgrown mixed modules (>= 280 lines) plus the 4 shared-helper modules (`research.mjs`, `finding.mjs`, `target.mjs`, `usage.mjs`) whose pure helpers are imported by `start-inputs.mjs` and the larger cores, leaving other small (< 280 lines) and I/O-by-design (`git-store.mjs`) modules as thin shells.
- **Why:** Captures all overgrown mixed files and shared pure helpers without duplicating helpers across cores or creating shallow pass-through wrappers for small I/O adapters.
- **Rejected:** Leaving `finding.mjs`, `target.mjs`, and `usage.mjs` unsplit (which would force helper duplication or break transitive zero-I/O), or untangling `git-store.mjs`/`install.mjs` (already tracked in its own follow-up).

## Risks and assumptions
- Assumes: `govkit/install-manifest.txt` includes the `bin` folder so new `govkit/bin/lib/*-core.mjs` files are automatically shipped in releases (checked: research report `#296` confirmed `bin` is listed in `govkit/install-manifest.txt`).
- Assumes: No existing test file imports another `*.test.mjs` file (checked: research report `#296` grepped `tests/` and found zero cross-test imports).
- Risk: Moving functions out of a shell module could break callers or tests that import them directly from the shell → shells re-export moved pure functions (or update all callers in the same task) and existing tests verify unchanged behaviour.
- Risk: Subtle `Date.now` or `process.env` reads hidden inside moved functions could leak non-determinism into a pure core → each extraction task passes clock/env values in from the shell and keeps pure cores free of I/O imports.

## How each scenario is shown
not applicable: `govkit-pure-cores` changes no capability requirements and introduces no requirement scenarios; kit behaviour remains unchanged.

## Not included
- Converting the remaining 41 test files or adding template-repo snapshot copying (`fast-test-suite-under-2m`).
- Packaging the refactoring workflow for hosted projects (`hosted-project-refactor-process`).
- Resolving the pre-existing circular import between `git-store.mjs` and `install.mjs` (`git-store-mjs-and-install-mjs-now-import-20261206`).
- Updating the stale `60 s / 180 s` figures in `tests/TESTING.md` (noted in research `#296` as unrelated to this change).

## Research relied on
- `#296`: Inventoried all 42 `govkit/bin/lib/*.mjs` and 6 `govkit/bin/*.mjs` files with line counts and I/O imports, mapped the 16 overgrown mixed modules plus `research.mjs`/`start-inputs.mjs`, confirmed zero cross-test imports and `govkit.yaml` check-lane wiring, and settled the structural guard and ratchet design.

## Tasks

### Tests
- Zero-I/O pure-core import closure (direct and transitive) for all `govkit/bin/lib/*-core.mjs` and the 10 allowlisted pure modules (`foot.mjs`, `paths.mjs`, `plan.mjs`, `profiles.mjs`, `proof-results.mjs`, `refusal.mjs`, `start-inputs.mjs`, `suggest.mjs`, `test-times.mjs`, `yaml.mjs`) · I/O or shell imports could creep back into pure decision modules directly or transitively · Fast in-process static import-graph scan in `tests/govkit/code-boundaries.test.mjs` with no repo or subprocesses · Task 1
- Ban on cross-test imports across `tests/` · A test file importing helpers from another `*.test.mjs` file would couple test files and run unintended tests · Fast in-process static import scan in `tests/govkit/code-boundaries.test.mjs` · Task 1
- Ratcheted JS line-count limits in `tests/govkit/code-limits.txt` for all `govkit/bin/**/*.mjs` files plus a 400-line default cap on any new unlisted `govkit/bin/**/*.mjs` file · Mixed shells or cores could silently regrow into overgrown files · Fast in-process line-count check in `tests/govkit/code-boundaries.test.mjs` · Task 9

### Documentation
- none: internal code-structure refactoring and structural-contract tests; kit behaviour, commands, and user-facing documentation are unchanged.

### 1. Add zero-I/O and cross-test structural guards and extract shared pure-helper cores
Realizes: govkit-pure-cores
Write: `new: govkit/bin/lib/research-core.mjs`, `govkit/bin/lib/research.mjs`, `govkit/bin/lib/start-inputs.mjs`, `new: govkit/bin/lib/finding-core.mjs`, `govkit/bin/lib/finding.mjs`, `new: govkit/bin/lib/target-core.mjs`, `govkit/bin/lib/target.mjs`, `new: govkit/bin/lib/usage-core.mjs`, `govkit/bin/lib/usage.mjs`, `new: tests/govkit/code-boundaries.test.mjs`
Read: none
Mechanical: ineligible: defines the structural-contract test and extracts shared pure helpers
Actions: none
- 1.1 `new: govkit/bin/lib/research-core.mjs`: extract `matchCapabilities` and its pure token helpers from `research.mjs` with zero I/O imports.
- 1.2 `govkit/bin/lib/research.mjs`: import and re-export `matchCapabilities` from `./research-core.mjs` so existing callers remain unchanged.
- 1.3 `govkit/bin/lib/start-inputs.mjs`: import `matchCapabilities` from `./research-core.mjs` instead of `./research.mjs` so `start-inputs.mjs` is transitively zero-I/O.
- 1.4 `new: govkit/bin/lib/finding-core.mjs`: extract pure finding helpers (`findingsOf`, `roundsSince`, `touchesOf`, `idOf`, `openLine`) from `finding.mjs` with zero I/O imports.
- 1.5 `govkit/bin/lib/finding.mjs`: keep fs/record I/O and re-export moved pure functions from `./finding-core.mjs`.
- 1.6 `new: govkit/bin/lib/target-core.mjs`: extract pure target/header helpers (`hv`, `setHeader`, `firstLine`, `collapse`) from `target.mjs` with zero I/O imports.
- 1.7 `govkit/bin/lib/target.mjs`: keep fs/crypto/git-store I/O and re-export moved pure functions from `./target-core.mjs`.
- 1.8 `new: govkit/bin/lib/usage-core.mjs`: extract pure cost/formatting helpers (`costOf`, `costLine`) from `usage.mjs` with zero I/O imports.
- 1.9 `govkit/bin/lib/usage.mjs`: keep fs/git-store price reading and re-export moved pure functions from `./usage-core.mjs`.
- 1.10 `new: tests/govkit/code-boundaries.test.mjs`: add fast in-process structural-contract tests enforcing (a) pure-core import allowlist (only relative `./` pure/core modules and `node:path`) with transitive closure and bans on bare Node built-ins and dynamic `import(` / `createRequire` for every `govkit/bin/lib/*-core.mjs` and the 10 allowlisted pure modules, and (b) zero imports of any `*.test.mjs` file from any `.mjs` file under `tests/`.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/research.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/usage.test.mjs` passes with 0 failures.
Where: a worker

### 2. Extract `framework-core.mjs`, `records-core.mjs`, and `text-size-core.mjs`
Realizes: govkit-pure-cores
Write: `new: govkit/bin/lib/framework-core.mjs`, `govkit/bin/lib/framework.mjs`, `new: govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/records.mjs`, `new: govkit/bin/lib/text-size-core.mjs`, `govkit/bin/lib/text-size.mjs`
Read: none
Mechanical: ineligible: requires verifying pure vs I/O seams and preserving exports
Actions: none
- 2.1 `new: govkit/bin/lib/framework-core.mjs`: hold pure parsing, serialization, validation, graph helpers, and section-building functions moved from `framework.mjs` with zero I/O imports.
- 2.2 `govkit/bin/lib/framework.mjs`: keep fs loaders (`files`, `assemble`, `load`, `exists`) and re-export moved pure functions from `./framework-core.mjs`.
- 2.3 `new: govkit/bin/lib/records-core.mjs`: hold pure ledger parsing, serialization, validation, entry creation, and due-section logic moved from `records.mjs` (taking template text as input where needed) with zero I/O imports.
- 2.4 `govkit/bin/lib/records.mjs`: keep template file loading and re-export moved pure functions from `./records-core.mjs`.
- 2.5 `new: govkit/bin/lib/text-size-core.mjs`: hold pure word/byte measurement, list parsing/formatting, comparison, lowering, and change-reporting functions moved from `text-size.mjs` with zero I/O imports.
- 2.6 `govkit/bin/lib/text-size.mjs`: keep `readList`, `writeList`, file-reading `measure`, and re-export moved pure functions from `./text-size-core.mjs`.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` passes with 0 failures.
Where: a worker

### 3. Extract `inputs-core.mjs`, `models-core.mjs`, `level-core.mjs`, and `follow-up-core.mjs`
Realizes: govkit-pure-cores
Write: `new: govkit/bin/lib/inputs-core.mjs`, `govkit/bin/lib/inputs.mjs`, `new: govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/models.mjs`, `new: govkit/bin/lib/level-core.mjs`, `govkit/bin/lib/level.mjs`, `new: govkit/bin/lib/follow-up-core.mjs`, `govkit/bin/lib/follow-up.mjs`
Read: none
Mechanical: ineligible: requires verifying pure vs I/O seams and preserving exports
Actions: none
- 3.1 `new: govkit/bin/lib/inputs-core.mjs`: hold pure text/block composition, trailer parsing, and capability/hold/item formatting helpers moved from `inputs.mjs` with zero I/O imports.
- 3.2 `govkit/bin/lib/inputs.mjs`: keep git/store/env/clock reads and re-export moved pure functions from `./inputs-core.mjs`.
- 3.3 `new: govkit/bin/lib/models-core.mjs`: hold pure rating/profile resolution, standing/intake/reading-limit text, and choice coverage logic moved from `models.mjs` with zero I/O imports.
- 3.4 `govkit/bin/lib/models.mjs`: keep host/config/store I/O and re-export moved pure functions from `./models-core.mjs`.
- 3.5 `new: govkit/bin/lib/level-core.mjs`: hold pure rating reason, validation, merge, and hold-text helpers moved from `level.mjs` with zero I/O imports.
- 3.6 `govkit/bin/lib/level.mjs`: keep draft/git/worktree I/O and re-export moved pure functions from `./level-core.mjs`.
- 3.7 `new: govkit/bin/lib/follow-up-core.mjs`: hold pure follow-up ID/list/count/similarity/target-check/formatting functions moved from `follow-up.mjs` with zero I/O imports.
- 3.8 `govkit/bin/lib/follow-up.mjs`: keep git/store/fs/launch I/O and re-export moved pure functions from `./follow-up-core.mjs`.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/inputs.test.mjs tests/govkit/models.test.mjs tests/govkit/hold.test.mjs tests/govkit/follow-up.test.mjs` passes with 0 failures.
Where: a worker

### 4. Extract `install-core.mjs`, `verification-core.mjs`, and `launch-core.mjs`
Realizes: govkit-pure-cores
Write: `new: govkit/bin/lib/install-core.mjs`, `govkit/bin/lib/install.mjs`, `new: govkit/bin/lib/verification-core.mjs`, `govkit/bin/lib/verification-run.mjs`, `new: govkit/bin/lib/launch-core.mjs`, `govkit/bin/lib/launch.mjs`
Read: none
Mechanical: ineligible: requires verifying pure vs I/O seams and preserving exports
Actions: none
- 4.1 `new: govkit/bin/lib/install-core.mjs`: hold pure tag comparison/sorting, manifest parsing, managed-block location/replacement, and launcher/settings constants moved from `install.mjs` with zero I/O imports.
- 4.2 `govkit/bin/lib/install.mjs`: keep fs/git/spawn/crypto I/O and re-export moved pure functions from `./install-core.mjs`.
- 4.3 `new: govkit/bin/lib/verification-core.mjs`: hold pure run-key, state-transition, terminal/blocking classification, and run-name helpers moved from `verification-run.mjs` with zero I/O imports.
- 4.4 `govkit/bin/lib/verification-run.mjs`: keep fs/crypto/launch I/O and re-export moved pure functions from `./verification-core.mjs`.
- 4.5 `new: govkit/bin/lib/launch-core.mjs`: hold pure `sessionEnv`, shell quoting/invocation, cron/wake-time math, agent-request payload shaping, and role/state classification helpers moved from `launch.mjs` with zero I/O imports.
- 4.6 `govkit/bin/lib/launch.mjs`: keep subprocess/fs/Paseo I/O and re-export moved pure functions from `./launch-core.mjs`.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/install.test.mjs tests/govkit/launch.test.mjs tests/govkit/delivery-run.test.mjs` passes with 0 failures.
Where: a worker

### 5. Extract `action-core.mjs`
Realizes: govkit-pure-cores
Write: `new: govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`
Read: none
Mechanical: ineligible: largest mixed module requiring careful pure/I/O seam separation before its callers
Actions: none
- 5.1 `new: govkit/bin/lib/action-core.mjs`: hold pure plan/route/next/gate/correction/unchanged/ratings/disposition/draft-hold decisions and text composition moved from `action.mjs` with zero I/O imports.
- 5.2 `govkit/bin/lib/action.mjs`: keep `start`, `route`, `open`, `draftPlan`, `nameCommand`, `loopCommand`, workspace/continuation locks, git commits, and re-export moved pure functions from `./action-core.mjs`.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/check-route.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs` passes with 0 failures.
Where: a worker

### 6. Extract `deliver-core.mjs`
Realizes: govkit-pure-cores
Write: `new: govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`
Read: none
Mechanical: ineligible: large mixed module requiring careful pure/I/O seam separation
Actions: none
- 6.1 `new: govkit/bin/lib/deliver-core.mjs`: hold pure proof selection/coverage, repair-task, declaration/disposition parsing, verdict/freshness/reviewer decisions, mechanical-check document, and draft-evidence text composition moved from `deliver.mjs` with zero I/O imports (importing pure helpers from `./action-core.mjs`, `./finding-core.mjs`, `./target-core.mjs`).
- 6.2 `govkit/bin/lib/deliver.mjs`: keep git/worktree/process/lock/fs I/O and re-export moved pure functions from `./deliver-core.mjs`.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/delivery-gates.test.mjs tests/govkit/delivery-results.test.mjs` passes with 0 failures.
Where: a worker

### 7. Extract `hand-core.mjs`
Realizes: govkit-pure-cores
Write: `new: govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/hand.mjs`
Read: none
Mechanical: ineligible: large mixed module requiring careful pure/I/O seam separation
Actions: none
- 7.1 `new: govkit/bin/lib/hand-core.mjs`: hold pure result normalization, packet splitting/sizing, research/tasks/loop packet and diff composition, meaning re-review, retry/finding/close decisions, expected-time text, and planner-brief composition moved from `hand.mjs` with zero I/O imports (importing pure helpers from `./action-core.mjs`, `./deliver-core.mjs`, `./finding-core.mjs`, `./target-core.mjs`, `./usage-core.mjs`).
- 7.2 `govkit/bin/lib/hand.mjs`: keep fs/git/launch/lock I/O and re-export moved pure functions from `./hand-core.mjs`.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-return.test.mjs` passes with 0 failures.
Where: a worker

### 8. Extract `loop-core.mjs`, `complete-core.mjs`, and `record-core.mjs`
Realizes: govkit-pure-cores
Write: `new: govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `new: govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/complete.mjs`, `new: govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/record-cmd.mjs`
Read: none
Mechanical: ineligible: requires verifying pure vs I/O seams and preserving exports
Actions: none
- 8.1 `new: govkit/bin/lib/loop-core.mjs`: hold pure loop state, engine, failure-signature, attempt-decision, validation, write-boundary, policy, and queue/task selection logic moved from `loop.mjs` with zero I/O imports.
- 8.2 `govkit/bin/lib/loop.mjs`: keep fileStore/process/host I/O and re-export moved pure functions from `./loop-core.mjs`.
- 8.3 `new: govkit/bin/lib/complete-core.mjs`: hold pure cost/tests/scenario/rating/simple-report/completion-block/delivered-text/requirement-change composition moved from `complete.mjs` with zero I/O imports (importing pure helpers from `./action-core.mjs`, `./deliver-core.mjs`, `./hand-core.mjs`, `./usage-core.mjs`, `./finding-core.mjs`).
- 8.4 `govkit/bin/lib/complete.mjs`: keep git/merge/cleanup/launch I/O and re-export moved pure functions from `./complete-core.mjs`.
- 8.5 `new: govkit/bin/lib/record-core.mjs`: hold pure file-kind, submit/row/recheck/reviewer formatting, ledger validation, and gate-decision helpers moved from `record-cmd.mjs` with zero I/O imports.
- 8.6 `govkit/bin/lib/record-cmd.mjs`: keep draft/record fs/git I/O and re-export moved pure functions from `./record-core.mjs`.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/loop.test.mjs tests/govkit/complete-times.test.mjs tests/govkit/record.test.mjs` passes with 0 failures.
Where: a worker

### 9. Add ratcheted JS file-size limits to `tests/govkit/code-boundaries.test.mjs`
Realizes: govkit-pure-cores
Write: `new: tests/govkit/code-limits.txt`, `new: tests/govkit/code-boundaries.test.mjs`
Read: none
Mechanical: ineligible: sets the checked-in ratchet baseline and enforces the default cap
Actions: none
- 9.1 `new: tests/govkit/code-limits.txt`: record the exact post-split line count of every `govkit/bin/**/*.mjs` file as its ratcheted maximum.
- 9.2 `new: tests/govkit/code-boundaries.test.mjs`: add a fast in-process structural-contract test verifying that every `govkit/bin/**/*.mjs` file is at or below its ratcheted line count in `tests/govkit/code-limits.txt` (and any newly added unlisted `govkit/bin/**/*.mjs` file is at or below 400 lines), and that every entry in `tests/govkit/code-limits.txt` corresponds to an existing file.
Proof: `node --test tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
Where: a worker
