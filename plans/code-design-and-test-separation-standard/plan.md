# Plan: code-design-and-test-separation-standard

Items: code-design-and-test-separation-standard
Risk: middle: Adds a new shipped standard, splits testing.md into test design vs test-operations, edits plan-ledger.md and testing-guide.md, extends standardsFor() and text-size.mjs, and updates exact kit-text limits.
Openness: high: Designed a minimum-viable standard, just-in-time delivery mechanism, and testing-standard split from comprehensive literature, agentic-framework, and dagster-etl research with explicit architectural trade-offs.
Reach: high: Touches shipped standards, review templates, capability review.md, standard delivery plumbing, and governs govkit and every hosted project.

## Executive summary
- Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project enforce single-owner boundaries, pure decisions with thin I/O shells, deep narrow interfaces, conditional seam extraction before growing mixed modules, and project-native structural tests.
- Split `govkit/standards/testing.md` into two focused standards: `testing.md` (~4 KB, test design & separation, forbidding cross-module prose/layout pinning, internal/private-symbol mocking, test-only production hooks, cross-test-module imports, monolithic test files, and truncated project test-runner output) and `govkit/standards/test-operations.md` (~3.5 KB, suite operations, lanes, budgets, broad runs, and `Start`/`Growing`/`Large` tiering), moving the pure-decision sentence to `code-design.md` (`kit-text` R1).
- Deliver `code-design.md` just in time via `standardsFor()` whenever a plan changes code or tests, `testing.md` when `Tests` is not `none`, and `test-operations.md` only when a plan touches test lanes, budgets, broad runs, or testing levels (cutting ordinary worker/review packet size below `main`), add concise review triggers in `govkit/records/plan-ledger.md`, and verify the review trigger with a live check (1 setup run + 3 counted runs, $1.00 cost cap).
- Leaves out refactoring govkit's existing modules/slow tests (`kit-logic-testable-in-memory`) and built-in mechanical enforcement tooling (recorded as open follow-up `language-agnostic-mechanical-enforcement-20261214` to plan separately while keeping govkit language-agnostic).

## Parts affected
- `new: govkit/standards/code-design.md`: adds the concise shipped code-design standard (5 core rules + 4 "Who does what" rules across planning, plan review, execution, and delivery review) · used by: `govkit standard`, `standardsFor()`, plan/delivery reviews, task workers, and hosted project releases via `govkit/install-manifest.txt` (`standards` folder).
- `govkit/standards/testing.md`: focuses strictly on test design and separation — removes the pure-decision sentence (moved to `code-design.md`) and the 9 suite-operations/tiering paragraphs (moved to `test-operations.md`), adds the opening cross-reference and `**Binding at review.**` line, and adds the paragraph lead-in plus five sentences tightening cross-module prose/layout non-pinning, source/AST test scope, owned-boundary-only faking/mocking, no cross-test imports, test-file cohesion, and project test-runner failure visibility · used by: planning, task workers, plan review, delivery review, and hosted projects.
- `new: govkit/standards/test-operations.md`: holds the 9 suite-operations, lane, budget, broad-run, and `Start`/`Growing`/`Large` tiering paragraphs moved from `testing.md` · used by: `govkit standard test-operations`, `standardsFor()` on suite/lane/tiering plans, and `govkit/records/testing-guide.md`.
- `govkit/records/testing-guide.md`: updates line 1 comment to reference `govkit/standards/test-operations.md` alongside `govkit/standards/testing.md` · used by: projects creating a testing guide.
- `govkit/records/plan-ledger.md`: adds one concise review-trigger sentence in the `plan-review` template and one in the `delivery-review` template pointing to the code-design and testing standards · used by: `govkit start plan-review`, `govkit start delivery-review`, and worker review packets.
- `capabilities/review.md`: adds requirement R11 (*Code and tests follow the code-design and test-separation standard*) with its two approved scenarios (integrated by govkit at completion) · used by: governance capability checks, plan review, and delivery review.
- `govkit/bin/lib/inputs.mjs`: extends `standardsFor(text)` to include `'code-design'` whenever a plan has non-`none` `Tests` or names any code path/folder in `Parts affected`, task `Write:`, or pre-`atomic-1` `t.steps[].file`, and `'test-operations'` only when the plan touches `govkit.yaml`/`testing-guide.md`/`TESTING.md` or mentions suite/lane/tiering terms in `Tests` · used by: `action.mjs`, `hand.mjs`, and `level.mjs`.
- `govkit/bin/lib/start-inputs.mjs`: updates the planning `## Standards` block to name `code-design`, `testing`, `test-operations` (for test lanes/levels/budgets), and `documentation` · used by: `govkit start planning`.
- `govkit/bin/lib/text-size.mjs`: adds `'code-design'` and `'test-operations'` to `STANDARDS` so card, worker, and start byte limits measure all shipped standards · used by: `govkit/bin/text-limits.mjs` and `tests/govkit/text-limits.test.mjs`.
- `govkit/text-limits.txt` and `govkit/start-limits.txt`: adds `file standards/code-design.md` and `file standards/test-operations.md`, lowers `file standards/testing.md`, and updates the exact raised file/card/start byte limits (both files' old/new sizes presented for the owner's explicit yes at completion under `kit-text` R2) · used by: `node govkit/bin/text-limits.mjs` and the project check.
- `tests/govkit/render.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/start-inputs.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, and `new: tests/govkit/inputs.test.mjs`: updates pinned standard-name and full/bounded packet assertions and adds pure unit tests for `standardsFor()` selecting or omitting `'code-design'` and `'test-operations'` · used by: project check.
- Evidence read: research reports `#288`–`#292` (full repository surface map and exact byte limits at `cc76b9247`; primary engineering/agentic literature including Parnas, Ousterhout, Bernhardt, Beck *Tidy First?*, Freeman & Pryce *GOOS*, Cockburn, Khorikov, Fowler/Böckeler, Anthropic, OpenAI Codex, IFScale/AgentIF; static and archived-review investigation of `/home/ubuntu/Dev/dagster-etl` including the `release/guided/` vs `managed_runtime.py`/`release_test_evidence.py`/`test_managed_runtime_core.py` natural experiment); `records:follow-ups/a-code-design-standard-ownership-of-stat-20261207.md`, `record-refactoring-and-code-design-princ-20261214.md`, and `code-test-separation-principles-and-temp-20261214.md`.

## Actions that need a yes
- none: all edits stay on `change/code-design-and-test-separation-standard` in this repository, with no deletions outside the branch, no external-project writes, no pushes outside the kit's merge flow, no software installs, and no production/Windows actions. (New/raised lines in both `govkit/text-limits.txt` and `govkit/start-limits.txt` will be presented for the owner's explicit yes at completion per `kit-text` R2.)

## What changes where

| Part | Where | What changes |
|---|---|---|
| Code-design standard | `new: govkit/standards/code-design.md` | New ~2 KB standard with 5 core rules and 4 "Who does what" duties |
| Testing standard (design) | `govkit/standards/testing.md` | Shrinks to ~4 KB of pure test design & separation; removes pure-decision sentence (to `code-design.md`) and 9 suite-operations/tiering paragraphs (to `test-operations.md`); adds 5 test-separation sentences |
| Test operations standard | `new: govkit/standards/test-operations.md` | New ~3.5 KB standard holding the 9 suite-operations, lane, budget, broad-run, and `Start`/`Growing`/`Large` tiering paragraphs moved from `testing.md` |
| Testing guide template | `govkit/records/testing-guide.md` | Points line 1 comment to `test-operations.md` alongside `testing.md` |
| Review triggers | `govkit/records/plan-ledger.md` | 1 concise trigger sentence added to `plan-review` template; 1 concise trigger sentence added to `delivery-review` template |
| Capability spec | `capabilities/review.md` | Add R11 *Code and tests follow the code-design and test-separation standard* and its 2 scenarios (integrated at completion) |
| Just-in-time delivery | `govkit/bin/lib/inputs.mjs`, `start-inputs.mjs` | `standardsFor()` selects `code-design` for code/test plans and `test-operations` only for suite/lane/tiering plans; planning `## Standards` names all four |
| Size tracking | `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt` | Include `'code-design'` and `'test-operations'` in `STANDARDS` and record exact new/lowered/raised byte limits |
| Tests & live check | `tests/govkit/*.test.mjs` and live check task | Update pinned standard-name/packet assertions; add pure unit tests for `standardsFor()`; run 1 setup + 3 counted live-check runs ($1.00 cap) |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/standards/code-design.md` | add | `# Code design standard` | standard (row 5) | Title of the new shipped standard for work that changes code or tests; no command or record holds design criteria. |
| `govkit/standards/code-design.md` | add | `Use for work that changes code or tests.` | standard (row 5) | Opening applicability line used by `render.mjs` `standardLine` so cards show when the standard applies. |
| `govkit/standards/code-design.md` | add | `## Core rules` | standard (row 5) | Section heading mirroring `documentation.md` separating core criteria from per-stage duties. |
| `govkit/standards/code-design.md` | add | `1. **One owner per boundary, decision and piece of state.** Each design decision likely to change, format contract and mutable state lives in one module; duplicating a boundary or bypassing its owner is a finding.` | standard (row 5) | Core semantic design criterion (Parnas, Ousterhout, `draftPlanRun` bypassing `newEntry`, `dagster-etl` monoliths); cannot be checked mechanically. |
| `govkit/standards/code-design.md` | add | `2. **Pure decisions, thin I/O shell.** Keep routing, policy and business decisions as plain functions of their inputs, with filesystem, git, network, subprocess and clock work isolated in thin edge adapters so decision tests need no repository.` | standard (row 5) | Single authoritative home for Functional Core / Imperative Shell and Ports & Adapters (moved from `testing.md:9` to satisfy `kit-text` R1); judgment belongs in the standard. |
| `govkit/standards/code-design.md` | add | `3. **Deep modules, narrow contracts.** Hide internal decisions behind a small explicit interface; avoid shallow pass-through wrappers and leaked internal representations.` | standard (row 5) | Semantic modularity criterion (Ousterhout); no command can judge interface depth or pass-throughs. |
| `govkit/standards/code-design.md` | add | `4. **Tidy before growing a mixed or overgrown module.** When adding behaviour to a module that already mixes concerns or is overgrown, extract the seam first as a separate behaviour-preserving task when it makes the coming change clearer or cheaper; otherwise record why the growth is accepted.` | standard (row 5) | Conditional *Tidy First?* criterion preventing `dagster-etl`-style in-place monolith accumulation without mandating blanket refactors; requires planner/reviewer judgment. |
| `govkit/standards/code-design.md` | add | `5. **Enforce hard boundaries mechanically in the project.** Enforce language-specific structural invariants (one-way imports, pure-core I/O bans, no cross-test imports, ratcheted file-size limits) with fast structural tests in the project's own check lane rather than relying on prose alone.` | standard (row 5) | Directs hosted projects to pair this language-agnostic standard with native structural tests (proven by `dagster-etl` `guided/` AST guard); no govkit command builds language-specific checks. |
| `govkit/standards/code-design.md` | add | `## Who does what` | standard (row 5) | Section heading mirroring `documentation.md` for stage responsibilities. |
| `govkit/standards/code-design.md` | add | `6. **Planning** names the boundary owner in the plan whenever a change creates or moves a boundary, owns state or grows a mixed module, and splits any seam extraction into its own behaviour-preserving task.` | standard (row 5) | Mirrors `documentation.md` "Who does what" for planning without bloating `cards/planning.md`. |
| `govkit/standards/code-design.md` | add | `7. **Plan review** checks planned boundaries, state ownership and planned tests against this standard and \`testing.md\` before code is written.` | standard (row 5) | Mirrors `documentation.md` "Who does what" for plan review so design errors are caught before execution. |
| `govkit/standards/code-design.md` | add | `8. **Execution** writes code and executor-side tests to this standard; hard-to-write tests or heavy mocking are design feedback to fix the boundary, not to add test-only hooks in production code.` | standard (row 5) | Applies *GOOS* "listen to the tests" directly in worker packets, preventing `dagster-etl`'s test-only production hooks. |
| `govkit/standards/code-design.md` | add | `9. **Delivery review** checks the diff against this standard and \`testing.md\`, raising duplicated boundaries, mixed pure/I/O concerns, test-only production hooks, private/cross-test imports or cross-module prose/layout test pins as findings.` | standard (row 5) | Mirrors `documentation.md` "Who does what" for delivery review and defines the binding finding triggers once (not repeated in `plan-ledger.md`). |
| `govkit/standards/testing.md` | remove | **Who runs what, and when.** … every change waits for it. | standard (row 5) | Moved verbatim to `govkit/standards/test-operations.md` so ordinary test-design packets stay focused and concise. |
| `govkit/standards/testing.md` | remove | **What the owner decides.** … change the project's level. | standard (row 5) | Moved verbatim to `govkit/standards/test-operations.md` (suite governance/tiering concern). |
| `govkit/standards/testing.md` | remove | A decision (what to route, refuse or write) is a plain function of its inputs, with file, git and clock work kept at the edge, so its test needs no repository. | standard (row 5) | Moved to `code-design.md` rule 2 so pure-decision / I/O-edge guidance lives in one place (`kit-text` R1). |
| `govkit/standards/testing.md` | remove | **Large tests.** … a change adds no other. | standard (row 5) | Moved verbatim to `govkit/standards/test-operations.md` (lane/envelope operations concern). |
| `govkit/standards/testing.md` | remove | **Slow and flaky tests.** … rerun until it passes. | standard (row 5) | Moved verbatim to `govkit/standards/test-operations.md` (suite operations concern). |
| `govkit/standards/testing.md` | remove | **The testing guide.** … `govkit/records/testing-guide.md`. | standard (row 5) | Moved verbatim to `govkit/standards/test-operations.md` (budgets/limits operations concern). |
| `govkit/standards/testing.md` | remove | **Broad runs.** … and record why. | standard (row 5) | Moved verbatim to `govkit/standards/test-operations.md` (broad verification operations concern). |
| `govkit/standards/testing.md` | remove | **Start: every project with tests.** … in case it is needed. | standard (row 5) | Tiering rules moved verbatim to `govkit/standards/test-operations.md`; binding-at-review sentence retained in `testing.md`. |
| `govkit/standards/testing.md` | remove | **Growing.** … watched as a trend. | standard (row 5) | Moved verbatim to `govkit/standards/test-operations.md` (suite tiering concern). |
| `govkit/standards/testing.md` | remove | **Large.** … under way a grace period. | standard (row 5) | Moved verbatim to `govkit/standards/test-operations.md` (suite tiering concern). |
| `govkit/standards/testing.md` | add | `Use for work that adds or changes tests. For suite levels, lanes, budgets and broad runs, see \`govkit standard test-operations\`.` | standard (row 5) | Opening applicability line (used by `render.mjs` `standardLine`) and single pointer to the split operations standard. |
| `govkit/standards/testing.md` | add | `An integration or cross-module test asserts only its own workflow contract and never another module's prose, blank lines or incidental layout.` | standard (row 5) | Directly implements the approved scenario (*Integration test pins another module's prose or layout*) from `templates-trimmed` evidence; judgment belongs in `testing.md`. |
| `govkit/standards/testing.md` | add | `Do not assert source text or AST structure unless the test is a named structural-contract check.` | standard (row 5) | Prevents brittle structural tests (`dagster-etl`'s 96 source/AST test files) while explicitly permitting intentional layer/boundary guards. |
| `govkit/standards/testing.md` | add | `**Isolation, fakes and test files.**` | standard (row 5) | Paragraph lead-in matching `testing.md`'s bold-lead-in style for the three test-separation rules below. |
| `govkit/standards/testing.md` | add | `Fake or stub only at an owned external boundary (clock, filesystem, git, network or third-party adapter); never mock internal collaborators, import private symbols from production code, or add test-only hooks to shipped code.` | standard (row 5) | Applies *GOOS* / Ports & Adapters to prevent `dagster-etl`'s 1,598 `monkeypatch.setattr` calls, 928 private-symbol refs, and `_qualify_test_*` hooks. |
| `govkit/standards/testing.md` | add | `Test files never import helpers from another test file; shared test helpers live in test support and do not duplicate production policy logic.` | standard (row 5) | Prevents `dagster-etl`'s 57 cross-test imports and parallel production logic in `tests/support/`. |
| `govkit/standards/testing.md` | add | `Keep one clear claim area per test file rather than growing a monolithic test file, and keep project test-runner failure output visible without hiding root causes behind tail truncation.` | standard (row 5) | Prevents `dagster-etl`'s 14,760-line monolithic test file and captures full failure visibility for project-owned test runners/harnesses (`code-test-separation-principles-and-temp-20261214`). |
| `govkit/standards/testing.md` | add | `**Binding at review.** Every paragraph above binds at every level: a planned, new or changed test that breaks one is a finding of the review that reads it.` | standard (row 5) | Preserves `review` R10 binding-at-review contract in `testing.md` after moving the `Start`/`Growing`/`Large` tiering paragraphs to `test-operations.md`. |
| `govkit/standards/test-operations.md` | add | `# Test operations standard` | standard (row 5) | Title of the split standard for test-suite operations, lanes, budgets, and tiering. |
| `govkit/standards/test-operations.md` | add | `Use for work that changes test suites, lanes, budgets, broad runs or the project's testing level.` | standard (row 5) | Opening applicability line used by `render.mjs` `standardLine` so cards show when `test-operations` applies. |
| `govkit/standards/test-operations.md` | add | `**Who runs what, and when.** Reviewers judge proof size by reading; the mechanical check is the proof of record. The planner runs no tests except when doing a task itself, then follows the worker's proof rule. Record a reason for any other run. Keep the project's check short: every change waits for it.` | standard (row 5) | Moved verbatim from `testing.md` (suite operations concern). |
| `govkit/standards/test-operations.md` | add | `**What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level.` | standard (row 5) | Moved verbatim from `testing.md` (suite governance concern). |
| `govkit/standards/test-operations.md` | add | `**Large tests.** A large test crosses into the network, real services or a whole system. It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. The plan names each large test, and a change adds no other.` | standard (row 5) | Moved verbatim from `testing.md` (slow-lane operations concern). |
| `govkit/standards/test-operations.md` | add | `**Slow and flaky tests.** A slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes.` | standard (row 5) | Moved verbatim from `testing.md` (suite operations concern). |
| `govkit/standards/test-operations.md` | add | `**The testing guide.** Where the project has no testing guide or time target yet, say so in the plan's Tests section and go on with this standard alone. Otherwise read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. To create a guide, copy \`govkit/records/testing-guide.md\`.` | standard (row 5) | Moved verbatim from `testing.md` (budgets/guide operations concern). |
| `govkit/standards/test-operations.md` | add | `**Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.` | standard (row 5) | Moved verbatim from `testing.md` (broad verification operations concern). |
| `govkit/standards/test-operations.md` | add | `**Start: every project with tests.** Every paragraph above binds at every level, and a level's own paragraph once \`check.level\` names it or a higher one: a planned, new or changed test that breaks one is a finding of the review that reads it. The project keeps a time target for its everyday run. A project is at Start until \`check.level\` names another. While its everyday run stays under the Start figure (\`check.start_limit\`, 60 s by default), its tests' time is not managed. The change recommends moving up when the run is over its level's figure in three recorded changes in a row. It moves up only when the next level's entry condition holds and has been measured, never in case it is needed.` | standard (row 5) | Moved verbatim from `testing.md` (Start level and move-up tiering rules). |
| `govkit/standards/test-operations.md` | add | `**Growing.** A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. Limits only go down, and tests moved between lanes meet every limit of their new lane. Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.` | standard (row 5) | Moved verbatim from `testing.md` (Growing level tiering rules). |
| `govkit/standards/test-operations.md` | add | `**Large.** A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged only on the project's named reference machine. A test check that tightens states its effect and gives changes already under way a grace period.` | standard (row 5) | Moved verbatim from `testing.md` (Large level tiering rules). |
| `govkit/records/testing-guide.md` | remove | terms and level rules are in `govkit/standards/testing.md`. | record template (row 2) | Replaced by pointer to both `test-operations.md` and `testing.md` after splitting level/tiering rules into `test-operations.md`. |
| `govkit/records/testing-guide.md` | add | `terms and level rules are in \`govkit/standards/test-operations.md\` and \`govkit/standards/testing.md\`.` | record template (row 2) | Points projects creating a testing guide to the new home of level/tiering rules alongside `testing.md`. |
| `govkit/records/plan-ledger.md` | add | `When code or tests change, check planned boundaries and tests against the code-design and testing standards.` | record template (row 2) | Concise review-template prompt pointing plan review to the standards without duplicating their criteria (`kit-text` R1). |
| `govkit/records/plan-ledger.md` | add | `When code or tests changed, check the diff against the code-design and testing standards.` | record template (row 2) | Concise review-template prompt pointing delivery review to the standards without duplicating `code-design.md` rule 9 (`kit-text` R1). |

## Simpler alternatives considered
- Keep all test-design and test-suite-tiering rules in one 7.4 KB `govkit/standards/testing.md`: rejected at owner direction because ordinary task workers writing unit tests do not need `Growing`/`Large` tiering or lane-migration rules; splitting into `testing.md` (~4 KB) and `test-operations.md` (~3.5 KB) cuts ordinary worker/review packet context roughly in half and gives each standard one coherent concern.
- Add new dedicated steps to `cards/planning.md`, `cards/plan-review.md`, and `cards/delivery-review.md`: rejected because `govkit/docs/placement.md` row 2 puts reviewer judgments in `records/plan-ledger.md` and row 5 puts work-specific criteria in standards; keeping cards untouched avoids card-size bloat across every action stage.
- Build a static dependency-graph or complexity-linter tool into govkit now: rejected as out of scope for this item and because govkit is language/platform agnostic; recorded as follow-up `language-agnostic-mechanical-enforcement-20261214` to plan language-agnostic ratchets and project check hooks separately.

## Decisions

### Split `testing.md` into test design (`testing.md`) vs suite operations/tiering (`test-operations.md`)
- **Choice:** Keep `govkit/standards/testing.md` focused on test design and separation (~4 KB), move the 9 suite-operations/lane/budget/tiering paragraphs verbatim into `new: govkit/standards/test-operations.md` (~3.5 KB), and load `test-operations` via `standardsFor()` only when a plan touches `govkit.yaml`/`testing-guide.md`/`TESTING.md` or mentions suite/lane/tiering terms (`large test`, `slow lane`, `broad run`, `quarantine`, `check.level`, `testing guide`, `Growing`, `Large`) in `Tests`.
- **Why:** Applies single-owner separation to govkit's own standards and cuts ordinary code/test worker packets by ~3.5 KB (making `code-design.md` + `testing.md` together smaller than `main`'s `testing.md` alone), reducing rule dilution (IFScale/AgentIF) while preserving every `review` R10 rule intact.
- **Rejected:** Keeping a single 7.4 KB `testing.md` loaded on every test change (bloats every worker/review packet with unused `Growing`/`Large` tiering rules).

### Just-in-time delivery trigger for `code-design`
- **Choice:** `standardsFor(text)` in `govkit/bin/lib/inputs.mjs` includes `'code-design'` whenever the plan's `Tests` section is not `none` OR any path matching `PATH` (in `Parts affected`, task `Write:`, or pre-`atomic-1` `t.steps[].file`, after stripping `new:`) is either a non-doc folder or a file not ending in `.md` or `.txt` (including extensionless scripts such as `bin/govkit`).
- **Why:** Delivers `code-design.md` automatically to `plan-review`, `execute`, task workers (`hand.mjs:625`), and `delivery-review` for every code or test change in any programming language, avoids false triggers on single-word backticked identifiers in pure-doc plans, and keeps zero token overhead on pure documentation/markdown/kit-text-only changes.
- **Rejected:** Loading `code-design.md` in `rules/always.md` (violates progressive disclosure and degrades instruction-following per IFScale/AgentIF) or requiring a new `## Code design` section in every `plan.md` (adds ceremony to small plans).

### Conditional *Tidy First?* instead of a universal line-count gate
- **Choice:** `code-design.md` requires conditional seam extraction (extract first as a separate behaviour-preserving task when it makes the coming change clearer or cheaper; otherwise record why growth is accepted) and directs projects to enforce any numeric size or import limits mechanically in their own check lane.
- **Why:** Matches Beck's *Tidy First?* and keeps govkit language-agnostic while still preventing `dagster-etl`-style unexamined monolith growth (where `local-retention-policy` and `coverage-selection` added 800–1,400 lines to 4k-line files with zero review triggers).
- **Rejected:** Hard-coding a universal 500-line file limit in the standard (arbitrary across languages and file types, and unenforceable without a mechanical ratchet).

### Keep `decompose-multi-guard-tasks-into-smalles-20261214` and mechanical enforcement as separate follow-ups
- **Choice:** Keep `decompose-multi-guard-tasks-into-smalles-20261214` (`planning`) and `language-agnostic-mechanical-enforcement-20261214` (`review`) as separate open follow-ups, while aligning `code-design.md` with both (seam extraction as its own behaviour-preserving task; project-native structural tests for hard invariants).
- **Why:** Keeps this change focused on its approved `review` requirement and minimum-viable standard without pulling in mechanical-loop task-slicing or cross-language linter tooling; directly reflects the owner's direction to plan mechanical enforcement as a follow-up item.
- **Rejected:** Bundling mechanical checks or `planning` loop-slicing requirements into this change.

### Live-check verification of the review trigger (`standards/live-check.md`)
- **Choice:** Include Task 5 as a realistic live check (1 setup run + 3 counted runs, $1.00 total cost cap, at most 2 setup fixes) testing a real delivery-review agent on a small fixture diff containing both a duplicated boundary/mixed-I/O decision and an integration test pinning another module's prose/blank lines, with no hint that it is a test; pass criterion is raising both as findings in 3 of 3 counted runs.
- **Why:** `govkit/docs/placement.md` and `govkit/standards/live-check.md` require a live check inside the plan (approved once with its run count and cost cap) when kit text changes what an agent does.
- **Rejected:** Shipping the new standard and review triggers without verifying empirically that a fresh reviewer catches both scenarios.

## Risks and assumptions
- Assumes: `govkit/install-manifest.txt` line 7 (`standards`) and `render.mjs` `standardNames()` automatically ship and expose any new `govkit/standards/*.md` file without manifest or command changes (checked: research `#288` inspected `install-manifest.txt:7`, `install.mjs:87-100`, `release.mjs:48-50`, `render.mjs:43-44`).
- Assumes: `hand.mjs:625` and `action.mjs:787` already pass `standardsFor(planText)` into `plan-review`, `execute`, task workers, and `delivery-review` (checked: read `hand.mjs:625-653` and research `#288`).
- Risk: Raising `text-limits.txt` and `start-limits.txt` lines could conflict with concurrent changes (such as `research-completeness`) at merge, and `changesBetween()` currently reports only `text-limits.txt` → `govkit/docs/placement.md` gives the merge resolution procedure, and at completion both `text-limits.txt` and `start-limits.txt` old/new sizes will be presented for the owner's explicit yes under `kit-text` R2.
- Risk: Adding `'code-design'` to `standardsFor()` could include `code-design.md` in a non-code change that only edits a `.json` or `.yaml` config file → acceptable minor overhead (~2 KB) compared to the risk of missing a code file in an unfamiliar language extension; pure `.md`/`.txt` doc/kit-text plans remain excluded.
- Risk: Adding a standard without a live check could leave agent compliance unverified → Task 5 runs a bounded live check (1 setup + 3 counted runs, $1.00 cap) per `standards/live-check.md` to verify the fresh delivery reviewer catches both scenarios against the final split standards.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| code-design-and-test-separation-standard | Code and tests follow the code-design and test-separation standard | Duplicated boundary or mixed concerns | Planning, task workers, and plan/delivery reviews receive the shipped code-design standard on code/test changes, and a plan or delivery that duplicates a boundary owner or mixes new decision logic into I/O without a stated reason is raised as a review finding before merge (verified in the Task 5 live check). | owner |
| code-design-and-test-separation-standard | Code and tests follow the code-design and test-separation standard | Integration test pins another module's prose or layout | The testing standard explicitly forbids integration tests from pinning another module's prose, blank lines, or incidental layout, and plan/delivery reviews raise such assertions as a finding so they are narrowed to the test's own contract (verified in the Task 5 live check). | owner |

## Not included
- Refactoring govkit's own existing modules and slow tests (`kit-logic-testable-in-memory`, which depends on this item).
- Built-in static dependency-graph, AST, or ratcheted file-size tooling in govkit (recorded as open follow-up `language-agnostic-mechanical-enforcement-20261214` to plan next while keeping govkit language-agnostic).
- Changing `planning` task-slicing rules for the mechanical execution loop (`decompose-multi-guard-tasks-into-smalles-20261214`, kept as an open `planning` follow-up).
- The general refactoring-path workflow (`a-refactoring-path-measure-existing-test-20261207`, left open).
- Mandatory universal TDD, whole-project coverage targets, test-kind ratios, or hard universal line-count gates.

## Research relied on
- `#288`: Mapped every affected repository surface (`standards/`, `cards/`, `records/`, `capabilities/review.md`, `capabilities/kit-text.md`, `inputs.mjs`, `start-inputs.mjs`, `text-size.mjs`, `text-limits.txt`, `start-limits.txt`, pinned tests, and the three taken-up follow-ups); confirmed zero headroom in all 48 text limits and automatic shipping via `standards` folder.
- `#289`: Synthesized core design and test-separation invariants (Parnas, Ousterhout, Bernhardt, Khorikov, Fowler, Beck) and lightweight agentic alignment patterns (Anthropic, OpenAI Codex, Spec Kit, Cursor progressive disclosure).
- `#290`: Documented 6 concrete code-design and test-separation failure patterns in `/home/ubuntu/Dev/dagster-etl` (4.5k–5.7k line monoliths, 1,598 `monkeypatch.setattr` calls, 928 private-name refs, 96 source/AST tests, 57 cross-test imports, 14,760-line test file) showing passive rules without review triggers fail.
- `#291`: Confirmed conditional *Tidy First?* seam extraction (Beck), boundary-only owned fakes/mocks (*GOOS*, Cockburn), and LLM instruction-following decay (IFScale/AgentIF, Böckeler Context & Harness Engineering, Aider, Kiro, OpenHands, SWE-agent) supporting a ~1.5–2 KB just-in-time standard and shorter focused standards.
- `#292`: Verified `dagster-etl` causal evidence from archived plans/reviews and the `release/guided/` natural experiment (explicit layer/size rules + small AST test kept `guided/` 1–712 lines with 0 private test imports, while unguarded `managed_runtime.py` and `release_test_evidence.py` grew by 800–1,400 lines per change across 37 review rounds with zero design triggers).

## Tasks

### Tests
- `tests/govkit/inputs.test.mjs`: `standardsFor(text)` returns `'code-design'` whenever a plan has non-`none` `Tests` or names a code path/folder (matching `PATH`) in `Parts affected`, task `Write:`, or pre-`atomic-1` `t.steps[].file` (including extensionless scripts like `bin/govkit` and code folders like `src/foo/`), omits `'code-design'` for `null` or pure `.md`/`.txt` plans with `Tests: none`, and returns `'test-operations'` only when the plan touches `govkit.yaml`/`testing-guide.md`/`TESTING.md` or mentions suite/lane/tiering terms in `Tests` · risk: code or test plans miss `code-design.md`, or ordinary test plans load `test-operations.md` unnecessarily · cheapest faithful test: pure in-memory unit tests of `standardsFor()` with no repository or disk I/O · tasks 2, 7.
- `tests/govkit/render.test.mjs`: `standardNames(kit)` and standard card/whole rendering include `code-design` and `test-operations` alongside `documentation`, `live-check`, and `testing` · risk: `govkit standard` or card rendering drops or misorders a shipped standard · cheapest faithful test: existing in-process unit test file · tasks 3, 7.
- `tests/govkit/start-inputs.test.mjs`: planning `## Standards` block names `code-design`, `testing`, `test-operations`, and `documentation` · risk: planners are not told about the split standards at planning start · cheapest faithful test: existing pure `renderInputs()` test file · tasks 3, 7.
- `tests/govkit/action-intent.test.mjs`: `govkit standard <unknown>` refusal lists `code-design, documentation, live-check, test-operations, testing` · risk: refusal message test fails or omits a standard · cheapest faithful test: existing command test narrowed with `--test-name-pattern` · tasks 4, 7.
- `tests/govkit/hand-rereview.test.mjs`: full worker review/execution packets include `# Code design standard` and `# Testing standard` without `# Test operations standard` on ordinary code/test plans, and bounded re-review packets omit standard bodies while listing their `govkit standard <name>` pointers · risk: task workers or reviewers fail to receive the right standards or carry unused tiering text · cheapest faithful test: existing packet test narrowed with `--test-name-pattern` · tasks 4, 7.

### Documentation
- `govkit/standards/code-design.md` · planner, task worker, plan reviewer, and delivery reviewer across govkit and all hosted projects · policy and context that constrains code and tests · defines the 5 core code-design rules and 4 "Who does what" duties so code and tests stay modular and separated · task 1.
- `govkit/standards/testing.md` · planner, task worker, plan reviewer, and delivery reviewer across govkit and all hosted projects · policy and context that constrains test design · focuses on test design and separation (~4 KB) with explicit rules forbidding cross-module prose/layout pinning, source/AST tests outside named structural contracts, internal/private-symbol mocking, test-only production hooks, cross-test imports, monolithic test files, and truncated project test-runner output · tasks 1, 6.
- `govkit/standards/test-operations.md` · planner, reviewer, and maintainer changing test suites, lanes, budgets, or testing levels · policy and context that constrains test-suite operations and tiering · holds the 9 suite-operations, lane, budget, broad-run, and `Start`/`Growing`/`Large` tiering paragraphs moved from `testing.md` · task 6.
- `govkit/records/testing-guide.md` · projects creating a testing guide · template pointer · updates line 1 comment to reference `test-operations.md` alongside `testing.md` · task 6.
- `govkit/records/plan-ledger.md` · plan reviewer and delivery reviewer · policy/judgment prompt in review templates · adds one concise review-trigger sentence each in `plan-review` and `delivery-review` pointing to the code-design and testing standards · task 1.

### 1. Author the code-design standard, testing standard edits, and review triggers
Realizes: Code and tests follow the code-design and test-separation standard
Write: `new: govkit/standards/code-design.md`, `govkit/standards/testing.md`, `govkit/records/plan-ledger.md`
Read: `govkit/standards/documentation.md`, `govkit/docs/placement.md`
Mechanical: ineligible: writes final wording for shipped standards and review templates
Actions: none
- 1.1 `new: govkit/standards/code-design.md`: created with the exact title, applicability line, `## Core rules` and `## Who does what` headings, and rules 1–9 listed in `## Kit text proof` (no unproved text).
- 1.2 `govkit/standards/testing.md`: removes the pure-decision sentence in line 9 listed in `## Kit text proof` and adds the exact sentences and `**Isolation, fakes and test files.**` lead-in listed in `## Kit text proof` while keeping `**Left out.**` intact.
- 1.3 `govkit/records/plan-ledger.md`: adds the two exact trigger sentences listed in `## Kit text proof` — one under `plan-review`'s `## Are the Tests and Documentation sections sound?` and one under `delivery-review`'s `## Were the planned tests and documents made?`.
Proof: `node govkit/bin/govkit.mjs standard code-design && node govkit/bin/govkit.mjs standard testing && node --test tests/govkit/records.test.mjs` exits 0, printing `# Code design standard` (rules 1–9), the updated `# Testing standard`, and passing `records.test.mjs`.
Where: a worker
Profile: strong-architect: writes final wording for shipped standards and review triggers

### 2. Deliver code-design just in time in standardsFor() and planning start inputs with unit tests
Realizes: Code and tests follow the code-design and test-separation standard
Write: `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/start-inputs.mjs`, `new: tests/govkit/inputs.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`
Mechanical: ineligible: implements code-path detection in standardsFor() and authors new pure unit tests
Actions: none
- 2.1 `govkit/bin/lib/inputs.mjs`: extends `standardsFor(text)` to include `'code-design'` whenever `p.tests.text.trim() && !p.tests.none` OR any path matching `PATH` (`plan.mjs:537`, after stripping `new:`) in `Parts affected`, task `Write:`, or pre-`atomic-1` `t.steps[].file` is either a non-doc folder (folder ending in `/` other than `docs/`, `capabilities/`, `govkit/standards/`, `govkit/cards/`, `govkit/rules/`, `govkit/records/`) or a file not ending in `.md` or `.txt` (including extensionless scripts like `bin/govkit`), keeping deterministic order and no duplicates.
- 2.2 `govkit/bin/lib/start-inputs.mjs`: updates the `## Standards` line in planning start output to read `Before changing code or tests, read \`govkit standard code-design\`. Before writing a Tests section that is not "none", read \`govkit standard testing\`. Before a Documentation section that is not "none", read \`govkit standard documentation\`.`.
- 2.3 `new: tests/govkit/inputs.test.mjs`: adds pure in-memory unit tests for `standardsFor()` covering (a) non-`none` `Tests`, (b) `Tests: none` with code files (`.mjs`, `.py`, `.ts`, `new: src/mod.js`, extensionless `bin/govkit`), (c) pre-`atomic-1` `t.steps[].file` fallback, (d) code folder `src/foo/`, (e) `null`, and (f) pure `.md`/`.txt` doc or kit-text plans containing backticked single-word identifiers (`standards`, `plan-review`, `STANDARDS`) with `Tests: none`.
Proof: `node --test tests/govkit/inputs.test.mjs` exits 0 with all tests passing.
Where: a worker

### 3. Update text-size tracking, exact text limits, and fast standard-rendering tests
Realizes: Code and tests follow the code-design and test-separation standard
Write: `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit/render.test.mjs`, `tests/govkit/start-inputs.test.mjs`
Read: `govkit/bin/text-limits.mjs`, `govkit/docs/placement.md`
Mechanical: ineligible: updates exact kit-text limit lines and standard-rendering test assertions
Actions: none
- 3.1 `govkit/bin/lib/text-size.mjs`: adds `'code-design'` to `STANDARDS` so card, worker, and start byte limits measure the new standard.
- 3.2 `govkit/text-limits.txt`: adds `file standards/code-design.md <bytes>` and updates the exact raised file/card limit lines printed by `node govkit/bin/text-limits.mjs` (never raising any untouched limit).
- 3.3 `govkit/start-limits.txt`: updates the exact raised start limit lines printed by `node govkit/bin/text-limits.mjs` (never raising any untouched limit).
- 3.4 `tests/govkit/render.test.mjs`: updates pinned `standardNames(kit)` and card/whole rendering assertions to include `code-design`.
- 3.5 `tests/govkit/start-inputs.test.mjs`: updates planning `## Standards` assertions to include `govkit standard code-design`.
Proof: `node govkit/bin/text-limits.mjs && node --test tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs` exits 0 with all checks and tests passing.
Where: a worker

### 4. Update standard-refusal and full/bounded packet assertions in slow test files
Realizes: Code and tests follow the code-design and test-separation standard
Write: `tests/govkit/action-intent.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/inputs.mjs`
Mechanical: ineligible: updates standard refusal and full/bounded packet assertions in existing tests
Actions: none
- 4.1 `tests/govkit/action-intent.test.mjs`: updates the `govkit standard <unknown>` refusal assertion to list `code-design, documentation, live-check, testing`.
- 4.2 `tests/govkit/hand-rereview.test.mjs`: updates full-packet assertions to expect `# Code design standard` when the plan changes code or tests, and verifies bounded re-review packets omit its body while listing `` `govkit standard code-design` `` under `Standards (not included)`.
Proof: `node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs` exits 0 with all matching tests passing.
Where: a worker

### 5. Live check the code-design and test-separation review trigger
Realizes: Code and tests follow the code-design and test-separation standard
Write: none
Read: `govkit/standards/live-check.md`, `govkit/standards/code-design.md`, `govkit/standards/testing.md`, `govkit/records/plan-ledger.md`
Mechanical: ineligible: runs realistic agent live-check trials and judges agent output against pass criteria
Actions: none
- 5.1 (no file): after Tasks 6 and 7 land, run 1 setup trial (at most 2 setup fixes) then 3 counted realistic delivery-review trials ($1.00 total cost cap, no hint that it is a test) against a disposable temp-dir fixture diff containing (a) a duplicated boundary owner / decision logic mixed into I/O and (b) an integration test asserting another module's prose and blank lines; clean up temp dirs after each run and report the n-of-3 result and observed findings in evidence.
Proof: Observed live-check record in evidence reports 3 of 3 counted runs raising both defects as open findings citing `code-design.md` / `testing.md` within the $1.00 cost cap, with all temp fixtures removed.
Where: a worker
Profile: strong-architect: executes and judges the live-check trials against `standards/live-check.md`

### 6. Split testing.md into test design and test-operations.md and update testing-guide.md
Realizes: Code and tests follow the code-design and test-separation standard
Write: `govkit/standards/testing.md`, `new: govkit/standards/test-operations.md`, `govkit/records/testing-guide.md`
Read: `govkit/standards/code-design.md`, `govkit/docs/placement.md`
Mechanical: ineligible: splits shipped standard text cleanly per Kit text proof
Actions: none
- 6.1 `govkit/standards/testing.md`: removes the 9 suite-operations/tiering paragraphs moved to `test-operations.md`, adds the exact opening applicability/pointer line and `**Binding at review.**` paragraph from `## Kit text proof`, keeping all test-design and test-separation paragraphs and `**Left out.**` intact.
- 6.2 `new: govkit/standards/test-operations.md`: created with the exact title, opening applicability line, and 9 suite-operations/tiering paragraphs listed in `## Kit text proof`.
- 6.3 `govkit/records/testing-guide.md`: updates line 1 comment to reference `govkit/standards/test-operations.md` and `govkit/standards/testing.md`.
Proof: `node govkit/bin/govkit.mjs standard testing && node govkit/bin/govkit.mjs standard test-operations` exits 0 and prints the split standards with no duplicated paragraphs.
Where: a worker
Profile: strong-architect: splits shipped testing standard cleanly with zero unproved text

### 7. Wire test-operations into standardsFor(), start-inputs, text limits, and tests
Realizes: Code and tests follow the code-design and test-separation standard
Write: `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/start-inputs.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit/inputs.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/start-inputs.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Read: `govkit/bin/text-limits.mjs`, `govkit/docs/placement.md`
Mechanical: ineligible: adds conditional test-operations selection, updates exact limits, and updates unit/pinned tests
Actions: none
- 7.1 `govkit/bin/lib/inputs.mjs`: extends `standardsFor(text)` to include `'test-operations'` only when the plan touches `govkit.yaml`, `testing-guide.md`, or `TESTING.md` OR when `p.tests.text` matches `/\b(large tests?|slow lane|broad runs?|quarantined?|check\.level|testing guide)\b/i` or `/\b(Growing|Large)\b/`.
- 7.2 `govkit/bin/lib/start-inputs.mjs`: updates planning `## Standards` line to also mention `govkit standard test-operations` when changing test lanes, budgets, broad runs, or testing level.
- 7.3 `govkit/bin/lib/text-size.mjs`: adds `'test-operations'` to `STANDARDS`.
- 7.4 `govkit/text-limits.txt`: adds `file standards/test-operations.md <bytes>`, lowers `file standards/testing.md` via `node govkit/bin/text-limits.mjs --lower`, and updates the exact raised file/card limit lines.
- 7.5 `govkit/start-limits.txt`: updates the exact raised start limit lines printed by `node govkit/bin/text-limits.mjs`.
- 7.6 `tests/govkit/inputs.test.mjs`: adds unit tests verifying `standardsFor()` omits `'test-operations'` on ordinary unit-test plans and includes `'test-operations'` when touching `govkit.yaml`/`testing-guide.md` or naming slow-lane/large-test/level terms.
- 7.7 `tests/govkit/render.test.mjs`: updates pinned `standardNames(kit)` and standard rendering assertions to include `test-operations`.
- 7.8 `tests/govkit/start-inputs.test.mjs`: updates planning `## Standards` assertions to include `govkit standard test-operations`.
- 7.9 `tests/govkit/action-intent.test.mjs`: updates the `govkit standard <unknown>` refusal assertion to list `code-design, documentation, live-check, test-operations, testing`.
- 7.10 `tests/govkit/hand-rereview.test.mjs`: verifies ordinary code/test packets include `# Code design standard` and `# Testing standard` without `# Test operations standard`.
Proof: `node govkit/bin/text-limits.mjs && node --test tests/govkit/inputs.test.mjs tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs && node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs` exits 0 with all checks and tests passing.
Where: a worker
