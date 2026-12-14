# Plan: code-design-and-test-separation-standard

Items: code-design-and-test-separation-standard
Risk: middle: Adds a new shipped standard, edits testing.md and plan-ledger.md, extends standardsFor() and text-size.mjs, and raises exact kit-text limits.
Openness: high: Designed a minimum-viable standard and just-in-time delivery mechanism from comprehensive literature, agentic-framework, and dagster-etl research with explicit architectural trade-offs.
Reach: high: Touches shipped standards, review templates, capability review.md, standard delivery plumbing, and governs govkit and every hosted project.

## Executive summary
- Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project enforce single-owner boundaries, pure decisions with thin I/O shells, deep narrow interfaces, conditional seam extraction before growing mixed modules, and project-native structural tests.
- Tighten `govkit/standards/testing.md` to forbid cross-module prose/layout pinning, internal/private-symbol mocking, test-only production hooks, cross-test-module imports, monolithic test files, and truncated project test-runner output, while moving the pure-decision/I/O-edge sentence to `code-design.md` so it lives in one place (`kit-text` R1).
- Deliver `code-design.md` just in time via `standardsFor()` to planning, plan review, task workers, and delivery review whenever a plan changes code or tests (zero always-on context bloat), add concise review triggers in `govkit/records/plan-ledger.md` backed by a new `review` capability requirement, and verify the review trigger with a live check (1 setup run + 3 counted runs, $1.00 cost cap).
- Leaves out refactoring govkit's existing modules/slow tests (`kit-logic-testable-in-memory`) and built-in mechanical enforcement tooling (recorded as open follow-up `language-agnostic-mechanical-enforcement-20261214` to plan separately while keeping govkit language-agnostic).

## Parts affected
- `new: govkit/standards/code-design.md`: adds the concise shipped code-design standard (5 core rules + 4 "Who does what" rules across planning, plan review, execution, and delivery review) · used by: `govkit standard`, `standardsFor()`, plan/delivery reviews, task workers, and hosted project releases via `govkit/install-manifest.txt` (`standards` folder).
- `govkit/standards/testing.md`: removes the pure-decision sentence moved to `code-design.md` (single source per `kit-text` R1) and adds the paragraph heading plus five sentences tightening cross-module prose/layout non-pinning, source/AST test scope, owned-boundary-only faking/mocking, no cross-test imports, test-file cohesion, and project test-runner failure visibility · used by: planning, task workers, plan review, delivery review, and hosted projects.
- `govkit/records/plan-ledger.md`: adds one concise review-trigger sentence in the `plan-review` template and one in the `delivery-review` template pointing to the code-design and testing standards · used by: `govkit start plan-review`, `govkit start delivery-review`, and worker review packets.
- `capabilities/review.md`: adds requirement R11 (*Code and tests follow the code-design and test-separation standard*) with its two approved scenarios (integrated by govkit at completion) · used by: governance capability checks, plan review, and delivery review.
- `govkit/bin/lib/inputs.mjs`: extends `standardsFor(text)` to include `'code-design'` whenever a plan has non-`none` `Tests` or names any code path/folder in `Parts affected`, task `Write:`, or pre-`atomic-1` `t.steps[].file` · used by: `action.mjs`, `hand.mjs`, and `level.mjs`.
- `govkit/bin/lib/start-inputs.mjs`: adds `Before changing code or tests, read \`govkit standard code-design\`.` to the planning `## Standards` block · used by: `govkit start planning`.
- `govkit/bin/lib/text-size.mjs`: adds `'code-design'` to `STANDARDS` so card, worker, and start byte limits measure the new standard · used by: `govkit/bin/text-limits.mjs` and `tests/govkit/text-limits.test.mjs`.
- `govkit/text-limits.txt` and `govkit/start-limits.txt`: adds `file standards/code-design.md` and updates the raised file/card/start byte limits (both files' old/new sizes presented for the owner's explicit yes at completion under `kit-text` R2) · used by: `node govkit/bin/text-limits.mjs` and the project check.
- `tests/govkit/render.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/start-inputs.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, and `new: tests/govkit/inputs.test.mjs`: updates pinned standard-name and full/bounded packet assertions and adds pure unit tests for `standardsFor()` selecting or omitting `'code-design'` · used by: project check.
- Evidence read: research reports `#288`–`#292` (full repository surface map and exact byte limits at `cc76b9247`; primary engineering/agentic literature including Parnas, Ousterhout, Bernhardt, Beck *Tidy First?*, Freeman & Pryce *GOOS*, Cockburn, Khorikov, Fowler/Böckeler, Anthropic, OpenAI Codex, IFScale/AgentIF; static and archived-review investigation of `/home/ubuntu/Dev/dagster-etl` including the `release/guided/` vs `managed_runtime.py`/`release_test_evidence.py`/`test_managed_runtime_core.py` natural experiment); `records:follow-ups/a-code-design-standard-ownership-of-stat-20261207.md`, `record-refactoring-and-code-design-princ-20261214.md`, and `code-test-separation-principles-and-temp-20261214.md`.

## Actions that need a yes
- none: all edits stay on `change/code-design-and-test-separation-standard` in this repository, with no deletions outside the branch, no external-project writes, no pushes outside the kit's merge flow, no software installs, and no production/Windows actions. (New/raised lines in both `govkit/text-limits.txt` and `govkit/start-limits.txt` will be presented for the owner's explicit yes at completion per `kit-text` R2.)

## What changes where

| Part | Where | What changes |
|---|---|---|
| Shipped standard | `new: govkit/standards/code-design.md` | New ~2 KB standard with 5 core rules and 4 "Who does what" duties |
| Testing standard | `govkit/standards/testing.md` | Removes duplicated pure-decision sentence (moved to `code-design.md`); adds 1 paragraph heading + 5 sentences covering cross-module prose/layout pins, AST tests, boundary-only fakes, cross-test imports, test-file cohesion, and project runner failure visibility |
| Review triggers | `govkit/records/plan-ledger.md` | 1 concise trigger sentence added to `plan-review` template; 1 concise trigger sentence added to `delivery-review` template |
| Capability spec | `capabilities/review.md` | Add R11 *Code and tests follow the code-design and test-separation standard* and its 2 scenarios (integrated at completion) |
| Just-in-time delivery | `govkit/bin/lib/inputs.mjs`, `start-inputs.mjs` | `standardsFor()` selects `code-design` for code/test plans; planning `## Standards` names `govkit standard code-design` |
| Size tracking | `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt` | Include `'code-design'` in `STANDARDS` and record exact new/raised byte limits |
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
| `govkit/standards/testing.md` | remove | A decision (what to route, refuse or write) is a plain function of its inputs, with file, git and clock work kept at the edge, so its test needs no repository. | standard (row 5) | Moved to `code-design.md` rule 2 so pure-decision / I/O-edge guidance lives in one place (`kit-text` R1). |
| `govkit/standards/testing.md` | add | `An integration or cross-module test asserts only its own workflow contract and never another module's prose, blank lines or incidental layout.` | standard (row 5) | Directly implements the approved scenario (*Integration test pins another module's prose or layout*) from `templates-trimmed` evidence; judgment belongs in `testing.md`. |
| `govkit/standards/testing.md` | add | `Do not assert source text or AST structure unless the test is a named structural-contract check.` | standard (row 5) | Prevents brittle structural tests (`dagster-etl`'s 96 source/AST test files) while explicitly permitting intentional layer/boundary guards. |
| `govkit/standards/testing.md` | add | `**Isolation, fakes and test files.**` | standard (row 5) | Paragraph lead-in matching `testing.md`'s bold-lead-in style for the three test-separation rules below. |
| `govkit/standards/testing.md` | add | `Fake or stub only at an owned external boundary (clock, filesystem, git, network or third-party adapter); never mock internal collaborators, import private symbols from production code, or add test-only hooks to shipped code.` | standard (row 5) | Applies *GOOS* / Ports & Adapters to prevent `dagster-etl`'s 1,598 `monkeypatch.setattr` calls, 928 private-symbol refs, and `_qualify_test_*` hooks. |
| `govkit/standards/testing.md` | add | `Test files never import helpers from another test file; shared test helpers live in test support and do not duplicate production policy logic.` | standard (row 5) | Prevents `dagster-etl`'s 57 cross-test imports and parallel production logic in `tests/support/`. |
| `govkit/standards/testing.md` | add | `Keep one clear claim area per test file rather than growing a monolithic test file, and keep project test-runner failure output visible without hiding root causes behind tail truncation.` | standard (row 5) | Prevents `dagster-etl`'s 14,760-line monolithic test file and captures full failure visibility for project-owned test runners/harnesses (`code-test-separation-principles-and-temp-20261214`). |
| `govkit/records/plan-ledger.md` | add | `When code or tests change, check planned boundaries and tests against the code-design and testing standards.` | record template (row 2) | Concise review-template prompt pointing plan review to the standards without duplicating their criteria (`kit-text` R1). |
| `govkit/records/plan-ledger.md` | add | `When code or tests changed, check the diff against the code-design and testing standards.` | record template (row 2) | Concise review-template prompt pointing delivery review to the standards without duplicating `code-design.md` rule 9 (`kit-text` R1). |

## Simpler alternatives considered
- Put all code-design rules inside `govkit/standards/testing.md` instead of adding `govkit/standards/code-design.md`: rejected because `testing.md` is already 6,770 bytes and only loads when `Tests` is not `none`, whereas code-design criteria apply to any code change (including refactors or projects without tests yet) and belong in their own ~2 KB standard alongside `testing.md` and `documentation.md`.
- Add new dedicated steps to `cards/planning.md`, `cards/plan-review.md`, and `cards/delivery-review.md`: rejected because `govkit/docs/placement.md` row 2 puts reviewer judgments in `records/plan-ledger.md` and row 5 puts work-specific criteria in `standards/code-design.md`; keeping cards untouched avoids card-size bloat across every action stage.
- Build a static dependency-graph or complexity-linter tool into govkit now: rejected as out of scope for this item and because govkit is language/platform agnostic; recorded as follow-up `language-agnostic-mechanical-enforcement-20261214` to plan language-agnostic ratchets and project check hooks separately.

## Decisions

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
- Risk: Adding a standard without a live check could leave agent compliance unverified → Task 5 runs a bounded live check (1 setup + 3 counted runs, $1.00 cap) per `standards/live-check.md` to verify the fresh delivery reviewer catches both scenarios.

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
- `#291`: Confirmed conditional *Tidy First?* seam extraction (Beck), boundary-only owned fakes/mocks (*GOOS*, Cockburn), and LLM instruction-following decay (IFScale/AgentIF, Böckeler Context & Harness Engineering, Aider, Kiro, OpenHands, SWE-agent) supporting a ~1.5–2 KB just-in-time standard.
- `#292`: Verified `dagster-etl` causal evidence from archived plans/reviews and the `release/guided/` natural experiment (explicit layer/size rules + small AST test kept `guided/` 1–712 lines with 0 private test imports, while unguarded `managed_runtime.py` and `release_test_evidence.py` grew by 800–1,400 lines per change across 37 review rounds with zero design triggers).

## Tasks

### Tests
- `tests/govkit/inputs.test.mjs`: `standardsFor(text)` returns `'code-design'` whenever a plan has non-`none` `Tests` or names a code path/folder (matching `PATH`) in `Parts affected`, task `Write:`, or pre-`atomic-1` `t.steps[].file` (including extensionless scripts like `bin/govkit` and code folders like `src/foo/`), and omits `'code-design'` for `null` or pure `.md`/`.txt` plans (even with backticked single-word identifiers like `` `standards` `` or `` `STANDARDS` ``) with `Tests: none` · risk: code or test plans silently miss `code-design.md`, or doc-only plans with backticked identifiers falsely load it · cheapest faithful test: pure in-memory unit tests of `standardsFor()` with no repository or disk I/O · task 2.
- `tests/govkit/render.test.mjs`: `standardNames(kit)` and standard card/whole rendering include `code-design` alongside `documentation`, `live-check`, and `testing` · risk: `govkit standard` or card rendering drops or misorders the new standard · cheapest faithful test: existing in-process unit test file · task 3.
- `tests/govkit/start-inputs.test.mjs`: planning `## Standards` block names `govkit standard code-design` alongside `testing` and `documentation` · risk: planners are not told about the new standard at planning start · cheapest faithful test: existing pure `renderInputs()` test file · task 3.
- `tests/govkit/action-intent.test.mjs`: `govkit standard <unknown>` refusal lists `code-design, documentation, live-check, testing` · risk: refusal message test fails or omits the new standard · cheapest faithful test: existing command test narrowed with `--test-name-pattern` · task 4.
- `tests/govkit/hand-rereview.test.mjs`: full worker review/execution packets include `# Code design standard` when the plan changes code or tests, and bounded re-review packets omit its body while listing `` `govkit standard code-design` `` under `Standards (not included)` · risk: task workers or reviewers fail to receive the standard text or bounded packets bloat · cheapest faithful test: existing packet test narrowed with `--test-name-pattern` · task 4.

### Documentation
- `govkit/standards/code-design.md` · planner, task worker, plan reviewer, and delivery reviewer across govkit and all hosted projects · policy and context that constrains code and tests · defines the 5 core code-design rules and 4 "Who does what" duties so code and tests stay modular and separated · task 1.
- `govkit/standards/testing.md` · planner, task worker, plan reviewer, and delivery reviewer across govkit and all hosted projects · policy and context that constrains tests · removes the duplicated pure-decision sentence (moved to `code-design.md`) and adds explicit rules forbidding cross-module prose/layout pinning, source/AST tests outside named structural contracts, internal/private-symbol mocking, test-only production hooks, cross-test imports, monolithic test files, and truncated project test-runner output · task 1.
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
- 5.1 (no file): run 1 setup trial (at most 2 setup fixes) then 3 counted realistic delivery-review trials ($1.00 total cost cap, no hint that it is a test) against a disposable temp-dir fixture diff containing (a) a duplicated boundary owner / decision logic mixed into I/O and (b) an integration test asserting another module's prose and blank lines; clean up temp dirs after each run and report the n-of-3 result and observed findings in evidence.
Proof: Observed live-check record in evidence reports 3 of 3 counted runs raising both defects as open findings citing `code-design.md` / `testing.md` within the $1.00 cost cap, with all temp fixtures removed.
Where: a worker
Profile: strong-architect: executes and judges the live-check trials against `standards/live-check.md`
