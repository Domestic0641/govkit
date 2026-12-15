# Plan: hosted-project-refactor-process

Items: hosted-project-refactor-process
Risk: middle: Adds a new read-only CLI command (`govkit hotspots`) and a new kit standard (`govkit/standards/refactoring.md`) shipped to hosted projects; does not mutate project files or alter the five kit actions.
Openness: middle: Goal is clear, with a design choice between a standard plus read-only CLI hotspot helper, a standard alone, or a new kit action/card.
Reach: high: Ships in the release manifest (`govkit/standards/` and `govkit/bin/`) to every hosted project, adds a new limit line to `govkit/text-limits.txt`, and raises the three `start planning` lines in `govkit/start-limits.txt`.

## Executive summary
- Adds a repeatable standards-alignment refactoring process for hosted projects consisting of a read-only CLI command (`govkit hotspots`), a new on-demand kit standard (`govkit standard refactoring`), and a planning-start pointer in `govkit start planning` so the process is discoverable when starting a refactor.
- `govkit hotspots` mechanically gathers language-agnostic hotspot indicators (file line count, git commit frequency, diff churn, and optional test timings from `test-times.json` via `readTimes` or JUnit XML such as `pytest --junitxml`) and prints a ranked candidate table pointing to `govkit standard refactoring`.
- `govkit/standards/refactoring.md` encodes the four-step methodology and guardrails learned from this repository's three refactoring changes: baseline ranking, multi-change sequencing as one Phase 1 wanted-item set (pure cores + guards → test replacement → lane/follow-up waves), scoped code-seam inventory and disposition (`EXTRACT-CORE`/`CONSOLIDATE`/`THIN-SHELL`/`KEEP`), callee-first dependency inventory, measured-floor stops, per-test replacement catalogues (`DELETE-REDUNDANT`/`CACHE-STAGE`/`KEEP`), cheap-worker task decomposition (one module or test file per mechanical task), allowlist structural guards (refining `code-design.md` Rule 5), and snapshot-safe proofs.
- Leaves out refactoring govkit's own codebase or test suite, automatic modification of hosted projects without owner approval, and project-defined custom governed workflows (`project-defined-processes`).

## Parts affected
- `new: govkit/standards/refactoring.md`: New on-demand kit standard for standards-alignment refactoring · used by: `govkit standard refactoring` and hosted-project planners/reviewers.
- `new: govkit/bin/lib/hotspots-core.mjs`: Zero-I/O pure core for parsing git churn (`--numstat`), JUnit XML timings, and ranking/formatting hotspot tables (reusing `readTimes` from `govkit/bin/lib/test-times.mjs` for `test-times.json`) · used by: `govkit/bin/lib/hotspots.mjs` and unit tests.
- `new: govkit/bin/lib/hotspots.mjs`: Thin I/O shell collecting repo files, git log numstat, and optional `--test-times` JSON/JUnit XML file and printing the ranked output · used by: `govkit/bin/govkit.mjs`.
- `govkit/bin/govkit.mjs`: Register read-only `hotspots` verb in `USAGE`, `EXAMPLE`, `VERBS`, `VALUE` (`--commits`, `--limit`, `--test-times`), `allowed`, `need`, and dispatch · used by: hosted projects and CLI tests.
- `govkit/bin/lib/start-inputs.mjs`: Add one sentence to the planning `## Standards` paragraph pointing to `govkit hotspots` and `govkit standard refactoring` · used by: `govkit start planning` and `tests/govkit/start-inputs.test.mjs`.
- `govkit/text-limits.txt`: Add new `file standards/refactoring.md <bytes>` limit line (requires owner's yes; no existing card limits rise) · used by: `govkit/bin/text-limits.mjs` and `tests/govkit/text-limits.test.mjs`.
- `govkit/start-limits.txt`: Raise the three `start planning` lines (`intent`, `meaning`, `open`) for the added `## Standards` pointer sentence (requires owner's yes) · used by: `govkit/bin/text-limits.mjs` and `tests/govkit/text-limits.test.mjs`.
- `tests/govkit/code-limits.txt`: Add line-count limits for new JS modules (`hotspots-core.mjs`, `hotspots.mjs`) and update `govkit/bin/govkit.mjs` (currently at its exact `213`-line ratchet) · used by: `tests/govkit/code-boundaries.test.mjs`.
- `new: tests/govkit/hotspots.test.mjs`: Pure unit tests for `hotspots-core.mjs` ranking/formatting (including `readTimes` JSON and JUnit XML parsing) plus a focused CLI shell test · used by: project check.
- `tests/govkit/render.test.mjs`: Update expected `standardNames` list to include `refactoring` · used by: project check.
- `tests/govkit/action-intent.test.mjs`: Update expected standard list in `no-such-standard` refusal test to include `refactoring` · used by: project check.
- `tests/govkit/start-inputs.test.mjs`: Verify the planning `## Standards` paragraph includes `govkit hotspots` and `govkit standard refactoring` · used by: project check.
- Evidence read: `plans/kit-logic-testable-in-memory/plan.md` & `ledger.md`, `plans/govkit-pure-cores/plan.md` & `ledger.md`, `plans/fast-test-suite-under-2m/plan.md` & `ledger.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `govkit/install-manifest.txt`, `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/start-inputs.mjs`, and `records:follow-ups/file-the-hosted-project-follow-up-alread-20261214.md` (via research reports `#303` and `#304`).

## Actions that need a yes
- Add a new kit-text limit line `file standards/refactoring.md <bytes>` in `govkit/text-limits.txt` (required by `capabilities/kit-text.md` R2 whenever a kit-text file is added; exact byte count finalized at implementation and confirmed at acceptance).
- Raise the three `start planning` limit lines (`start planning intent`, `start planning meaning`, `start planning open`) in `govkit/start-limits.txt` by ~112 bytes each for the `## Standards` pointer to `govkit hotspots` and `govkit standard refactoring` (required by `capabilities/kit-text.md` R2; exact byte counts finalized at implementation and confirmed at acceptance).

## What changes where

| Part | Where | What changes |
|---|---|---|
| Hotspot measurement | `govkit/bin/lib/hotspots-core.mjs`, `hotspots.mjs`, `govkit.mjs` | Read-only `govkit hotspots` verb ranks code files by LOC, commit frequency, and diff churn, and test files by optional `test-times.json` (via `readTimes`) or JUnit XML (`--test-times <path>`) duration, printing a pointer to `govkit standard refactoring`. |
| Refactoring standard & discoverability | `govkit/standards/refactoring.md`, `govkit/bin/lib/start-inputs.mjs` | On-demand standard (like `live-check.md`) holding criteria and guardrails for triaging, multi-change sequencing, seam/test disposition, cheap-worker task slicing, executing, and verifying behaviour-preserving refactors; surfaced by a one-line pointer in `start-inputs.mjs` `## Standards`. |
| Limits & tests | `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit/code-limits.txt`, `hotspots.test.mjs`, `render.test.mjs`, `action-intent.test.mjs`, `start-inputs.test.mjs` | Register new standard file byte limit, 3 planning start-limit raises, JS line-count limits, and unit/CLI/standard-list/start-inputs tests. |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/standards/refactoring.md` | add | `# Refactoring standard` | standard (`govkit/standards/`) | Heading for on-demand criteria on one kind of work (`placement.md` row 5); no command or record holds refactoring judgment criteria. |
| `govkit/standards/refactoring.md` | add | `Applies when auditing existing code or tests for standards alignment and planning behaviour-preserving refactors.` | standard (`govkit/standards/`) | Scope statement for on-demand standard; no command or record holds applicability criteria. |
| `govkit/standards/refactoring.md` | add | `Baseline mechanically first: run \`govkit hotspots\` to rank code files by size, commit frequency, and diff churn, and test files by recorded duration (JSON or JUnit XML), before choosing targets.` | standard (`govkit/standards/`) | Directs the agent to use the built command before planning; no command enforces planning order across sessions. |
| `govkit/standards/refactoring.md` | add | `Sequence large refactors as one Phase 1 wanted-item set: from one baseline, propose bounded items linked by dependencies—pure-core extraction and structural guards first (by subsystem, callee-first), then test replacement and caching, then lane or remaining-hotspot follow-ups.` | standard (`govkit/standards/`) | Multi-change sequencing criterion (`planning` R6); ensures large codebases are managed collectively across sessions rather than ad hoc. |
| `govkit/standards/refactoring.md` | add | `Inventory seams and dependencies before slicing: for each ranked hotspot module and any I/O shell it imports, catalogue exported functions, shared pure helpers, and duplicated constants as extract-core, consolidate, thin-shell, or keep, and map internal import cycles.` | standard (`govkit/standards/`) | Scoped code-seam disposition from `govkit-pure-cores` lessons; prevents missed helpers and duplicated constants without auditing untouched files. |
| `govkit/standards/refactoring.md` | add | `Decompose for cheap execution: produce the seam and test disposition tables in planning or research before delegating, then slice callee-first with one module or one test file per mechanical task and exact write boundaries.` | standard (`govkit/standards/`) | Task-slicing criterion from `govkit-pure-cores` and `fast-test-suite-under-2m` so cheap executors succeed on the first pass. |
| `govkit/standards/refactoring.md` | add | `Separate goal from measured floor: state the baseline and expected saving per mechanism, and offer the owner an accept-floor and follow-up choice at the first measured miss.` | standard (`govkit/standards/`) | Owner-decision guardrail from `fast-test-suite-under-2m` and `kit-logic-testable-in-memory`; judgment cannot be enforced by a command. |
| `govkit/standards/refactoring.md` | add | `Replace slow tests rather than adding beside them: catalogue each candidate test as delete-redundant (with pure-core proof), cache-stage, or keep before delegating, and verify fixture contracts against the core.` | standard (`govkit/standards/`) | Test-refactoring criterion from `fast-test-suite-under-2m`; requires human/agent judgment on equivalence. |
| `govkit/standards/refactoring.md` | add | `Lock boundaries with allowlist guards: enforce \`code-design.md\` Rule 5 using an allowlist for zero-I/O pure-core imports rather than a blocklist.` | standard (`govkit/standards/`) | Refines `code-design.md` Rule 5 without repeating its list (`kit-text` R1); allowlist vs. blocklist is a refactoring-specific lesson from `govkit-pure-cores`. |
| `govkit/standards/refactoring.md` | add | `Verify safely: keep task proofs snapshot-safe with no \`.git\` dependency, verify name patterns match at least one test, cover affected consumers' exports, and leave full-suite timing to delivery check.` | standard (`govkit/standards/`) | Verification guardrail from all three repo refactors; applies to task-proof authoring judgment. |

## Simpler alternatives considered
- **Standard only (`govkit/standards/refactoring.md`), no CLI command**: Cheaper to build with no `govkit.mjs` or `code-limits.txt` changes, but forces every hosted project's agent to write ad-hoc git/LOC/timing scripts from scratch, violating `placement.md` row 1 (mechanical work belongs in a built command) and weakening repeatability.
- **New kit action/card (`govkit start refactor ...`)**: Overbuilt; refactoring already runs cleanly through govkit's existing `planning` → `execute` → `delivery-review` lifecycle, and adding a 6th action/card would expand card/start limits and `framework.mjs` unnecessarily.

## Decisions

### Process shape: on-demand standard plus read-only `govkit hotspots` command and planning-start pointer
- **Ask:** Should the hosted-project refactoring process be packaged as an on-demand kit standard (`govkit standard refactoring`) paired with a read-only mechanical CLI command (`govkit hotspots`) and a one-line planning-start pointer, or as a standard alone without a CLI command?
- **Choice:** On-demand standard (`govkit/standards/refactoring.md`), read-only CLI command (`govkit hotspots`, split into pure `hotspots-core.mjs` reusing `readTimes` and thin `hotspots.mjs`, supporting both `test-times.json` and JUnit XML via `--test-times`), and a one-sentence pointer in `govkit/bin/lib/start-inputs.mjs` (`## Standards` paragraph, printed only at `planning` starts).
- **Why:** Follows `placement.md` row 1 (mechanical measurement in a built command) and row 5 (refactoring criteria in a standard), ships automatically via `govkit/install-manifest.txt`, works out of the box for non-Node stacks such as Python/Dagster (`pytest --junitxml`), ensures discoverability when starting a refactor via `govkit start planning`, and keeps `govkit/standards/refactoring.md` out of card standard sets so no existing card limits rise (only the 3 `start planning` entries in `govkit/start-limits.txt` rise by ~112 bytes each).
- **Rejected:** Standard-only (leaves mechanical hotspot gathering ad hoc per project), omitting the `start-inputs.mjs` pointer (leaves the process invisible at `govkit start planning`), and a new kit action/card (duplicates the existing planning/execute/review lifecycle).

### Guardrails and cheap-worker decomposition encoded from this repository's refactoring history
- **Choice:** Encode concrete guardrails from `kit-logic-testable-in-memory`, `govkit-pure-cores`, and `fast-test-suite-under-2m`: mechanical baseline first, multi-change sequencing as one Phase 1 wanted-item set with `Depends on:` waves (pure cores + guards → test replacement → lane/follow-up waves), scoped code-seam inventory/disposition (`EXTRACT-CORE`/`CONSOLIDATE`/`THIN-SHELL`/`KEEP`), per-test replacement catalogues (`DELETE-REDUNDANT`/`CACHE-STAGE`/`KEEP`), cheap-worker task decomposition (disposition tables before delegation; one module or test file per mechanical task, callee-first), goal vs. measured-floor decision stop, allowlist structural guards (refining `code-design.md` Rule 5), and snapshot-safe >0-match consumer proofs with delivery-check timing ownership.
- **Why:** Research `#304` showed that without scoped seam/test dispositions and single-module/single-file mechanical slicing, refactors hit missed shared helpers, duplicated constants, net test growth without speedups, and repeated rework rounds.
- **Rejected:** Packaging only the high-level four-step outline from `kit-logic-testable-in-memory`, which would let hosted projects repeat the exact failure modes observed in `fast-test-suite-under-2m` and `govkit-pure-cores`.

## Risks and assumptions
- Assumes: Hosted projects use git repositories where `git log --numstat` is available, and may or may not have a `test-times.json` or JUnit XML timing file (checked: `hotspots` will gracefully omit test-timing columns when no timing file is present).
- Assumes: Keeping `refactoring.md` out of `text-size.mjs`'s `STANDARDS` list (matching `live-check.md`) keeps all existing card byte counts unchanged, while `start-inputs.mjs`'s `## Standards` pointer raises only the 3 `start planning` entries in `govkit/start-limits.txt` (checked: Research `#303` verified `live-check.md` is measured as a file only and `## Standards` is rendered only in planning starts).
- Risk: `govkit/bin/govkit.mjs` is at its exact `213`-line ratchet in `tests/govkit/code-limits.txt` → Keep CLI wiring in `govkit.mjs` minimal, place all logic in `hotspots-core.mjs` and `hotspots.mjs`, and update `govkit/bin/govkit.mjs` in `tests/govkit/code-limits.txt`.
- Risk: Adding `refactoring` to `govkit/standards/` breaks exact-list assertions in `render.test.mjs` and `action-intent.test.mjs`, and updating `start-inputs.mjs` affects `start-inputs.test.mjs` → All three test files are explicitly included in Parts affected and updated in the same change.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| hosted-project-refactor-process | Repeatable standards-alignment refactoring process | Hosted project triages refactoring candidates | When starting a refactor in a hosted project, planning points to `govkit hotspots` and `govkit standard refactoring`; running `govkit hotspots` prints a ranked table of code and test hotspots (by file size, commit frequency, diff churn, and recorded test timing from JSON or JUnit XML when present) and points to the refactoring standard, which guides a behaviour-preserving refactor plan aligned with the kit's standards. | proof |

## Not included
- Refactoring govkit's own codebase (`govkit-pure-cores`) or test suite (`fast-test-suite-under-2m`).
- Automatically modifying any hosted project's code or tests without owner approval.
- Project-defined custom governed workflows (`project-defined-processes` under `project-processes`).
- Language-specific AST parsers or automatic I/O-import detection for non-JS languages (I/O mixing is judged using the standard alongside language-agnostic mechanical metrics).

## Research relied on
- `#303`: Mapped placement rules (`placement.md`, `capabilities/kit-text.md`), existing standards, CLI/distribution packaging (`install-manifest.txt`), exact `text-limits.txt` / `start-limits.txt` byte limits, capability boundaries (`planning` vs. `project-processes`), and pinning tests.
- `#304`: Extracted what worked, what failed, and required guardrails from `kit-logic-testable-in-memory`, `govkit-pure-cores`, and `fast-test-suite-under-2m` (including review findings, owner feedback, added tasks, and filed follow-ups).

## Tasks

### Tests
- `tests/govkit/hotspots.test.mjs` · protects `hotspots-core.mjs` mechanical ranking (LOC, git commit frequency, diff churn, `readTimes` JSON and JUnit XML `--test-times` parsing, graceful omission when absent, and `govkit standard refactoring` pointer) and `govkit hotspots` CLI wiring (`--commits`, `--limit`, `--test-times`, invalid positive-integer refusal) · risk: wrong churn/duration parsing, broken JUnit XML support for non-Node projects, or broken CLI flag/dispatch wiring · cheapest faithful test: pure in-memory unit tests for all parsing/ranking/formatting plus one minimal temp-repo CLI smoke test with guaranteed cleanup · Task 1.
- `tests/govkit/render.test.mjs`, `tests/govkit/action-intent.test.mjs`, and `tests/govkit/start-inputs.test.mjs` · protects `standardNames(kit)`, `no-such-standard` refusal list, and planning `## Standards` pointer including `refactoring` / `govkit hotspots` · risk: stale exact-list assertions breaking after adding `govkit/standards/refactoring.md` or missing planning discoverability · cheapest faithful test: existing in-process unit tests · Task 4.

### Documentation
- none: `govkit/standards/refactoring.md` is a kit-text standard (covered by `Kit text proof` and `govkit standard refactoring`), and `govkit hotspots` usage is self-documented via `govkit help hotspots`; no separate guide document is added.

### 1. Write planned tests for hotspot ranking and CLI wiring
Realizes: Repeatable standards-alignment refactoring process
Write: `new: tests/govkit/hotspots.test.mjs`
Read: `tests/govkit/fixtures.mjs`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/test-times.mjs`
Mechanical: ineligible: pins planned contracts before implementation; planned tests cannot be bent to code without plan correction
Actions: none
- 1.1 `new: tests/govkit/hotspots.test.mjs`: Add pure in-memory tests under a `hotspots-core` name prefix pinning the exact contracts of `govkit/bin/lib/hotspots-core.mjs`:
  - `parseNumstat(text)`: parses `git log --format=__COMMIT__ --numstat` text into `{[path]: {commits, churn}}` (counting each commit once per file, summing added+deleted lines, treating binary `-` rows as 0 churn while still counting the commit, and normalizing git rename syntax `a/{old => new}/b` or `old => new` to the destination path).
  - `parseJunitXml(text, top)`: parses JUnit XML `<testcase ... time="...">` elements into `{files: {[key]: {seconds, tests}}}` (using `file` attribute normalized relative to `top` when present, falling back to `classname`, summing `time` rounded to 0.1 s and counting tests per key; returns `null` when no `<testcase` is present).
  - `rankHotspots({locByFile, churnByFile, testTimes, limit = 15})`: returns `{code: [{path, loc, commits, churn, score}], tests: [{path, seconds, tests}]}` where `code` is sorted descending by `score = loc * (commits + 1) + churn` (tie-break by `path` ascending) and sliced to `limit`, and `tests` is sorted descending by `seconds` (tie-break by `path` ascending) and sliced to `limit` (empty array when `testTimes` is null/empty).
  - `formatHotspots({code, tests, commitsWindow})`: returns a plain-text report with `## Code hotspots (last <commitsWindow> commits)` table, `## Test hotspots` table when `tests.length > 0` (omitted when empty), and a final pointer line `Next: run \`govkit standard refactoring\` for triage and planning criteria.`.
  - Plus one minimal temp-repo CLI test invoking `govkit hotspots --commits 10 --limit 5 --test-times <junit.xml>` (and verifying non-positive `--commits`/`--limit` exits 2) with guaranteed `rmSync` cleanup in `finally`.
Proof: `node --check tests/govkit/hotspots.test.mjs` (syntax valid before implementation).
Where: a worker
Profile: executor: authors planned contract tests before implementation

### 2. Implement zero-I/O hotspots pure core
Realizes: Repeatable standards-alignment refactoring process
Write: `new: govkit/bin/lib/hotspots-core.mjs`, `tests/govkit/code-limits.txt`
Read: `tests/govkit/hotspots.test.mjs`, `govkit/bin/lib/test-times.mjs`, `tests/govkit/code-boundaries.test.mjs`
Mechanical: eligible
Actions: none
- 2.1 `new: govkit/bin/lib/hotspots-core.mjs`: Implement zero-I/O pure functions `parseNumstat`, `parseJunitXml`, `rankHotspots`, and `formatHotspots` matching the exact contracts pinned in `tests/govkit/hotspots.test.mjs`, and re-export/reuse `readTimes` from `./test-times.mjs` for `test-times.json` (no `node:fs`, `node:child_process`, or other I/O imports).
- 2.2 `tests/govkit/code-limits.txt`: Add the exact line-count entry for `govkit/bin/lib/hotspots-core.mjs`.
Proof: `node --test --test-name-pattern="hotspots-core" tests/govkit/hotspots.test.mjs` (all hotspots-core pure unit tests pass).
Where: a worker
Profile: cheap-executor: small mechanical pure-core implementation against pinned tests with one short proof

### 3. Implement hotspots I/O shell and wire `govkit hotspots` verb
Realizes: Repeatable standards-alignment refactoring process
Write: `new: govkit/bin/lib/hotspots.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/code-limits.txt`
Read: `govkit/bin/lib/hotspots-core.mjs`, `govkit/bin/lib/test-times.mjs`, `tests/govkit/hotspots.test.mjs`
Mechanical: eligible
Actions: none
- 3.1 `new: govkit/bin/lib/hotspots.mjs`: Implement thin I/O shell collecting tracked repo files (`git ls-files`) and line counts, running `git log --format=__COMMIT__ --numstat -n <commits>`, reading optional `--test-times <path>` (parsing JSON via `readTimes` or JUnit XML via `parseJunitXml`), and returning formatted output via `hotspots-core.mjs`.
- 3.2 `govkit/bin/govkit.mjs`: Register read-only `hotspots` verb in `USAGE`, `EXAMPLE`, `VERBS`, `VALUE` (`commits`, `limit`, `test-times`), `allowed` (`['commits', 'limit', 'test-times']`), `need` (`[0, 0]`), validate positive-integer `--commits`/`--limit` (exit 2 on invalid), and dispatch to `hotspots`.
- 3.3 `tests/govkit/code-limits.txt`: Add `govkit/bin/lib/hotspots.mjs` and update `govkit/bin/govkit.mjs` line-count limit (from `213`).
Proof: `node --test tests/govkit/hotspots.test.mjs tests/govkit/code-boundaries.test.mjs` (all hotspots unit + CLI tests and structural boundary guards pass).
Where: a worker
Profile: cheap-executor: small mechanical I/O shell and CLI wiring with one short proof

### 4. Add refactoring standard, planning-start pointer, limits, and update tests
Realizes: Repeatable standards-alignment refactoring process
Write: `new: govkit/standards/refactoring.md`, `govkit/bin/lib/start-inputs.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit/render.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/start-inputs.test.mjs`
Read: `govkit/bin/text-limits.mjs`, `govkit/standards/live-check.md`
Mechanical: ineligible: writes kit-text standard wording and updates `govkit/text-limits.txt` and `govkit/start-limits.txt`
Actions: Add a new kit-text limit line file standards/refactoring.md <bytes> in govkit/text-limits.txt (required by capabilities/kit-text.md R2 whenever a kit-text file is added; exact byte count finalized at implementation and confirmed at acceptance).; Raise the three start planning limit lines (start planning intent, start planning meaning, start planning open) in govkit/start-limits.txt by ~112 bytes each for the ## Standards pointer to govkit hotspots and govkit standard refactoring (required by capabilities/kit-text.md R2; exact byte counts finalized at implementation and confirmed at acceptance).
- 4.1 `new: govkit/standards/refactoring.md`: Write the on-demand refactoring standard containing the exact sentences proven in `Kit text proof`.
- 4.2 `govkit/bin/lib/start-inputs.mjs`: Append `Before auditing or refactoring existing code or tests, run \`govkit hotspots\` and read \`govkit standard refactoring\`.` to the planning `## Standards` paragraph.
- 4.3 `govkit/text-limits.txt`: Add `file standards/refactoring.md <bytes>` with the exact byte count (verify no other limit changes).
- 4.4 `govkit/start-limits.txt`: Update the three `start planning` byte limits for the added `## Standards` sentence.
- 4.5 `tests/govkit/render.test.mjs`: Update `standardNames(kit)` assertion to include `'refactoring'`.
- 4.6 `tests/govkit/action-intent.test.mjs`: Update `no-such-standard` refusal regex to include `refactoring`.
- 4.7 `tests/govkit/start-inputs.test.mjs`: Assert the planning `## Standards` output mentions `govkit hotspots` and `govkit standard refactoring`.
Proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs && node --test --test-name-pattern="rule and standard" tests/govkit/action-intent.test.mjs` (text-limits, render, start-inputs, and standard refusal tests pass).
Where: a worker
Profile: strong-architect: writes final kit-text wording in `govkit/standards/refactoring.md` and `start-inputs.mjs`
