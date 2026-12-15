# Plan ledger: hosted-project-refactor-process

---

entry: 1
kind: approval
record: plan-ledger
plan: hosted-project-refactor-process
action: planning
route: plan written
date: 2026-12-15
session: 21993686-2649-4687-8006-12a5edce100a
authority: Approve
base: baeb80950
summary: Adds a repeatable standards-alignment refactoring process for hosted projects consisting of a read-only CLI command (`govkit hotspots`) and a new on-demand kit 
approved: meaning
checked: 2026-12-15T13:11:46.970Z
recorded: 2026-12-15T13:14:18.891Z


## Approved
The Meaning part of plans/hosted-project-refactor-process/plan.md as checked (fingerprint 74abe2202dce).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the hosted-project refactoring process be packaged as an on-demand kit standard (govkit standard refactoring) paired with a read-only mechanical CLI command (govkit hotspots), or as a standard alone without a CLI command?**

- Recommended: On-demand standard (govkit/standards/refactoring.md) plus read-only CLI command (govkit hotspots, split into pure hotspots-core.mjs and thin hotspots.mjs, supporting both test-times.json and JUnit XML via --test-times).
- Other options, not recommended: Standard-only (leaves mechanical hotspot gathering ad hoc per project) and a new kit action/card (duplicates the existing planning/execute/review lifecycle).
- Why: Follows placement.md row 1 (mechanical measurement in a built command) and row 5 (refactoring criteria in a standard), ships automatically via govkit/install-manifest.txt, works out of the box for non-Node stacks such as Python/Dagster (pytest --junitxml), and keeps govkit/standards/refactoring.md on-demand like live-check.md so no existing card or start-limits.txt byte limits need to rise.

### How it will be built

- Adds a repeatable standards-alignment refactoring process for hosted projects consisting of a read-only CLI command (`govkit hotspots`) and a new on-demand kit standard (`govkit standard refactoring`).
- `govkit hotspots` mechanically gathers language-agnostic hotspot indicators (file line count, git commit frequency, diff churn, and optional test timings from `test-times.json` or JUnit XML such as `pytest --junitxml`) and prints a ranked candidate table pointing to `govkit standard refactoring`.
- `govkit/standards/refactoring.md` encodes the four-step methodology and guardrails learned from this repository's three refactoring changes: baseline ranking, multi-change sequencing as one Phase 1 wanted-item set (pure cores + guards → test replacement → lane/follow-up waves), scoped code-seam inventory and disposition (`EXTRACT-CORE`/`CONSOLIDATE`/`THIN-SHELL`/`KEEP`), callee-first dependency inventory, measured-floor stops, per-test replacement catalogues (`DELETE-REDUNDANT`/`CACHE-STAGE`/`KEEP`), cheap-worker task decomposition (one module or test file per mechanical task), allowlist structural guards, and snapshot-safe proofs.
- Leaves out refactoring govkit's own codebase or test suite, automatic modification of hosted projects without owner approval, and project-defined custom governed workflows (`project-defined-processes`).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Hotspot measurement | `govkit/bin/lib/hotspots-core.mjs`, `hotspots.mjs`, `govkit.mjs` | Read-only `govkit hotspots` verb ranks code files by LOC, commit frequency, and diff churn, and test files by optional `test-times.json` or JUnit XML (`--test-times <path>`) duration, printing a pointer to `govkit standard refactoring`. |
| Refactoring standard | `govkit/standards/refactoring.md` | On-demand standard (like `live-check.md`, not loaded into every card/start) holding criteria and guardrails for triaging, seam/test disposition, cheap-worker task slicing, executing, and verifying behaviour-preserving refactors. |
| Limits & tests | `govkit/text-limits.txt`, `tests/govkit/code-limits.txt`, `hotspots.test.mjs`, `render.test.mjs`, `action-intent.test.mjs` | Register new standard file byte limit, JS line-count limits, and unit/CLI/standard-list tests. |

### Simpler alternatives considered

- **Standard only (`govkit/standards/refactoring.md`), no CLI command**: Cheaper to build with no `govkit.mjs` or `code-limits.txt` changes, but forces every hosted project's agent to write ad-hoc git/LOC/timing scripts from scratch, violating `placement.md` row 1 (mechanical work belongs in a built command) and weakening repeatability.
- **New kit action/card (`govkit start refactor ...`)**: Overbuilt; refactoring already runs cleanly through govkit's existing `planning` → `execute` → `delivery-review` lifecycle, and adding a 6th action/card would expand card/start limits and `framework.mjs` unnecessarily.

### Risks and assumptions

- Assumes: Hosted projects use git repositories where `git log --numstat` is available, and may or may not have a `test-times.json` or JUnit XML timing file (checked: `hotspots` will gracefully omit test-timing columns when no timing file is present).
- Assumes: Keeping `refactoring.md` out of `text-size.mjs`'s `STANDARDS` list (matching `live-check.md`) keeps all existing card and `start-limits.txt` byte counts unchanged (checked: Research `#303` verified `live-check.md` is measured as a file only).
- Risk: `govkit/bin/govkit.mjs` is near its line-count limit in `tests/govkit/code-limits.txt` → Keep CLI wiring in `govkit.mjs` minimal and place all logic in `hotspots-core.mjs` and `hotspots.mjs`.
- Risk: Adding `refactoring` to `govkit/standards/` breaks exact-list assertions in `render.test.mjs` and `action-intent.test.mjs` → Both test files are explicitly included in Parts affected and will be updated in the same change.

### The ratings

- Risk: middle: Adds a new read-only CLI command (`govkit hotspots`) and a new kit standard (`govkit/standards/refactoring.md`) shipped to hosted projects; does not mutate project files or alter the five kit actions.
- Openness: middle: Goal is clear, with a design choice between a standard plus read-only CLI hotspot helper, a standard alone, or a new kit action/card.
- Reach: high: Ships in the release manifest (`govkit/standards/` and `govkit/bin/`) to every hosted project and adds a new limit line to `govkit/text-limits.txt`.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 12790 words now, 13052 words planned (+262 words, +2.0%)
- govkit/standards/refactoring.md: 0 words now, 262 words planned (+262 words, new)

### Actions that need your yes

1. Add a new kit-text limit line file standards/refactoring.md <bytes> in govkit/text-limits.txt (required by capabilities/kit-text.md R2 whenever a kit-text file is added; exact byte count finalized at implementation and confirmed at acceptance).

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- main-session-did-not-use-govkit-planning-20261214 · Main session did not use govkit planning and research hand-over for audit leading to proposed items (open when the Meaning was checked)
- decompose-multi-guard-tasks-into-smalles-20261214 · Decompose multi-guard tasks into smallest independently verifiable units for the mechanical execution loop (open when the Meaning was checked)
- allow-govkit-follow-up-merge-to-merge-a-20261214 · Allow govkit follow-up merge to merge a duplicate into a taken follow-up (open when the Meaning was checked)
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- git-apply-of-a-patch-kept-under-govkit-i-20261213 · `git apply` of a patch kept under `.govkit/` is a manual step a planner could avoid by committing the test-only correction through a worker's own diff (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: hosted-project-refactor-process
action: plan-review
route: findings
date: 2026-12-15
session: 21993686-2649-4687-8006-12a5edce100a
authority: none needed
base: 691dc6988
summary: Challenge review of hosted-project-refactor-process finds four issues: duplicated test-times.json parsing violating code-design rule 1, missing VALUE flag registration in govkit.mjs, unspecified hotspots-core contracts assigned to cheap-executor in Task 1, and no hosted-project planning pointer to govkit hotspots or govkit standard refactoring.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
- Printed packet inputs: purpose `planning`, item `hosted-project-refactor-process`, requirements `capabilities/planning.md` and `capabilities/kit-text.md`, research reports `#303` and `#304`, full plan `plans/hosted-project-refactor-process/plan.md`, rules (`findings`, `follow-ups`, `research`), and standards (`code-design`, `testing`).
- Verified approval record at commit `691dc69889c81add4f06aed13228f38e1614c49c:plans/hosted-project-refactor-process/ledger.md` (entry 1, `authority: Approve`, approved Meaning fingerprint `74abe2202dce`).
- Read beyond the packet in the worktree: `govkit/rules/ratings.md`, `govkit/docs/ratings-policy.md`, `govkit/docs/placement.md`, `govkit/design.md`, `capabilities/distribution.md`, `govkit/standards/code-design.md`, `govkit/standards/live-check.md`, `govkit/text-limits.txt`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/bin/lib/start-inputs.mjs`, `tests/govkit/code-limits.txt`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/action-intent.test.mjs`, and recent plan ratings under `plans/*/plan.md`.

## Do the tasks carry the whole meaning and nothing more?
- Parts affected vs. Tasks mapping is 1:1: every file in `Parts affected` is written by a task (`tests/govkit/hotspots.test.mjs`, `govkit/bin/lib/hotspots-core.mjs`, `govkit/bin/lib/hotspots.mjs`, `govkit/bin/govkit.mjs`, `govkit/standards/refactoring.md`, `govkit/text-limits.txt`, `tests/govkit/code-limits.txt`, `tests/govkit/render.test.mjs`, `tests/govkit/action-intent.test.mjs`), and no task writes outside `Parts affected`.
- `Where: here`: none (all four tasks are `Where: a worker`).
- Proofs: Tasks 2, 3, and 4 use fast, bounded named/focused proofs. Verified `"rule and standard"` in Task 4's proof matches `tests/govkit/action-intent.test.mjs:114`.
- However, three task defects block clean execution (Findings 1–3):
  1. Task 3.2 registers `allowed` (`['commits', 'limit', 'test-times']`) in `govkit/bin/govkit.mjs` but omits adding `'--commits'`, `'--limit'`, and `'--test-times'` to `const VALUE` (`govkit/bin/govkit.mjs:58`), where options are parsed before `allowed` is checked; without `VALUE` entries, all three flags fail with exit 2 (`unknown option`).
  2. Tasks 1.1 and 2.1 plan a new `parseTestTimesJson` in `hotspots-core.mjs` instead of reusing `readTimes` from the existing allowlisted zero-I/O owner `govkit/bin/lib/test-times.mjs` (code-design rule 1 violation).
  3. Task 1.1 assigns `cheap-executor` (`Mechanical: eligible`) to write and commit `tests/govkit/hotspots.test.mjs` pinning five `hotspots-core.mjs` function names and a CLI invocation without specifying parameter signatures, return shapes, ranking formula, JUnit XML attribute mapping (`file` vs. `classname`), or table output contract.

## Are the Tests and Documentation sections sound?
- Documentation section (`none`) is sound: `govkit/standards/refactoring.md` is kit text governed by `Kit text proof` and `govkit standard refactoring`, and `govkit hotspots` is self-documented via `govkit help hotspots`.
- Tests section names `tests/govkit/hotspots.test.mjs` (pure unit tests + one minimal temp-repo CLI smoke test with guaranteed cleanup) and the two exact-list test files (`render.test.mjs`, `action-intent.test.mjs`).
- Against `code-design.md`: Rule 1 ("One owner per boundary, decision and piece of state") is violated by duplicating `test-times.json` parsing (`parseTestTimesJson`) instead of importing `readTimes` from `govkit/bin/lib/test-times.mjs` (which is already in `PURE_MODULES` in `tests/govkit/code-boundaries.test.mjs:11` and handles both reporter and committed shapes). Rule 2 (pure core / thin I/O shell) and Rule 5 (structural guards via `code-boundaries.test.mjs` and `code-limits.txt`) are respected.
- Against `testing.md`: Committing planned tests before code (Task 1) matches "The plan's tests and the executor's", but because planned tests cannot be changed after Task 1 without a plan correction, pinning five internal function names without written contracts in Task 1 creates avoidable churn and violates `planning` R16 / `ratings.md` for `cheap-executor` eligibility (Finding 3). Task 1.1 also specifies only `--test-times` in the CLI smoke test; `--commits`, `--limit`, JUnit XML via CLI, and error/omission paths should be covered either in the contract or explicitly by Task 3's executor tests.

## Are the stated risks true, and what was left out?
- Assumption on git repositories and optional timing files: true; `govkit.mjs:131` already refuses non-checkout folders for non-`reads` verbs, and omitting timing columns when no `--test-times` file is given is clean.
- Assumption on keeping `refactoring.md` out of `text-size.mjs`'s `STANDARDS` list: verified in `govkit/bin/lib/text-size.mjs:32` (`STANDARDS` omits `live-check.md`, so `refactoring.md` will only add `file standards/refactoring.md <bytes>` to `govkit/text-limits.txt` with no card or `start-limits.txt` raises).
- Risk on `govkit/bin/govkit.mjs` line count: the plan says it is "near" its limit, whereas `govkit/bin/govkit.mjs` is currently 213 lines against an exact ratcheted limit of `213` in `tests/govkit/code-limits.txt:2`, so Task 3.3's limit update is guaranteed to be needed (still well under the 400-line cap).
- Risk on `render.test.mjs` and `action-intent.test.mjs`: verified exact-list pins at `render.test.mjs:132` and `action-intent.test.mjs:124-125`; both are in `Parts affected` and Task 4.
- Left out:
  1. **Discoverability in hosted projects (Finding 4):** Nothing shown to a hosted project's planning session (`start-inputs.mjs:173` `## Standards`, `inputs-core.mjs` `standardsFor`, `AGENTS.md`, or `code-design.md`) mentions `govkit hotspots` or `govkit standard refactoring`.
  2. **Input edge cases in `git log --numstat` and JUnit XML:** Binary files (`-\t-\tpath`), git rename paths (`a/{old => new}`), and JUnit XML `<testcase>` `file` vs. dotted `classname` attributes / nested `<testsuites>` are unaddressed in the plan and tasks.

## Can the tasks deliver the meaning and serve the purposes?
- The tasks deliver the approved Meaning's artifacts (`govkit hotspots` and `govkit/standards/refactoring.md`) once Findings 1–3 are corrected.
- However, against the item `hosted-project-refactor-process` ("WHEN the owner starts a standards-alignment refactor through govkit THEN the process gathers mechanical hotspot indicators... and guides a behaviour-preserving refactor plan") and the `planning` purpose, omitting any pointer to `govkit hotspots` or `govkit standard refactoring` from hosted-project planning surfaces leaves the process invisible unless the owner already knows the command name (Finding 4).
- Untouched requirements of `planning` (R1–R15) stay true; `planning` R16 is currently breached by marking Task 1 `Mechanical: eligible` / `cheap-executor` without specifying the function contracts (Finding 3).
- `kit-text` R1–R5: `Kit text proof` covers all 10 sentences of `govkit/standards/refactoring.md`, and `Actions that need a yes` properly flags the new `file standards/refactoring.md <bytes>` limit line under R2. Note: Row 9 of `Kit text proof` ("Lock boundaries mechanically: add allowlist zero-I/O import checks, cross-test import bans, line-count ratchets, and one-way import checks in the project's own check lane.") closely duplicates `govkit/standards/code-design.md` Rule 5, adding only the "allowlist" nuance; referencing `code-design.md` Rule 5 and keeping only the allowlist refinement would better honor `kit-text` R1.
- `distribution` R1–R6 stay true: `govkit/install-manifest.txt` already includes `bin` and `standards`, so both files ship automatically on the next release.

## Is the research enough to judge the approach?
- Internal repository coverage in `#303` and `#304` is thorough for placement rules, byte limits, distribution surfaces, capability boundaries (`planning` vs. `project-processes`), and lessons from the three prior refactoring changes.
- Two gaps remain:
  1. `#303` did not note that `govkit/bin/lib/test-times.mjs` (`readTimes`) already owns the `test-times.json` parsing boundary as an allowlisted pure module, leading Tasks 1–2 to duplicate it (Finding 1).
  2. Under `rules/research.md`, the lower of Risk (`middle`) and Openness (`middle`) is `middle`, which calls for a brief outside look at established practice. Both `#303` and `#304` recorded `External sources: none needed`, leaving cross-language JUnit XML conventions (such as `pytest --junitxml` `classname` vs. `file` attributes and `<testsuite>`/`<testsuites>` shapes) unverified in research (addressed via contract specification in Finding 3).

## Is there a better way the plan did not list?
- The chosen architecture—read-only `govkit hotspots` CLI command + on-demand `govkit/standards/refactoring.md` standard—is better than the two rejected alternatives (standard-only leaves mechanical baseline gathering ad hoc; a 6th card duplicates `planning`/`execute`/`delivery-review`).
- One concrete improvement the plan did not list: making `govkit hotspots` / `govkit standard refactoring` discoverable from a surface planning already reads—either by adding a short pointer in `govkit/standards/code-design.md` Rule 4 ("Tidy before growing a mixed or overgrown module", which planning already reads before changing code or tests) or adding one clause to `start-inputs.mjs` `## Standards` (paid for by trimming or approved in `start-limits.txt`). Without that, the approach fails in practice in hosted projects because agents starting a refactor through `govkit start planning` are never told the command or standard exists (Finding 4).
- A second failure mode: if `hotspots-core.mjs` re-implements `test-times.json` parsing or guesses an incompatible JUnit XML attribute layout, hosted projects using govkit's own `test-times.json` or `pytest --junitxml` will get empty or wrong test-timing rankings (Findings 1 and 3).

## Is the plan's level right?
- **Risk: middle** — Agree. Reverting undoes all changes, automated tests catch CLI and standard-list breakage, no existing check or guard is weakened, and nothing writes to other projects or live data (distribution occurs only when the owner later cuts a release). However, a wrong hotspot ranking or misleading refactoring standard would silently misguide refactoring plans in hosted projects, so `low` is too low and `middle` is right (consistent with precedent in `small-tests-by-default` and `starts-show-only-what-is-needed`).
- **Openness: middle** — Agree. The problem as brought by the owner allowed a few workable designs (standard + CLI command, standard alone, new card/action; JUnit XML vs. JSON-only; on-demand vs. card-loaded).
- **Reach: high** — Agree. Ships in `govkit/install-manifest.txt` (`bin/` and `standards/`) to every hosted project, touches `govkit/bin/govkit.mjs`, `govkit/text-limits.txt`, `tests/govkit/code-limits.txt`, and standard-list test pins.
- **Route and review level:** Risk `middle`, Openness `middle`, Reach `high` → beyond simple, ask-first (design choice), `challenge` review level. Ratings and level are right.

## What could be improved
- Add a structural test in `tests/govkit/` (or consolidate option metadata in `govkit/bin/govkit.mjs`) verifying that every option named in `allowed` and `FOLLOW` is registered in `VALUE` or `SWITCH`, so new CLI flags cannot silently fail with `unknown option` when added to `allowed` alone.

## Findings
- [corrected] Tasks 1.1 and 2.1 plan a new `parseTestTimesJson` in `govkit/bin/lib/hotspots-core.mjs` instead of reusing `readTimes` from the existing allowlisted zero-I/O owner `govkit/bin/lib/test-times.mjs`, violating `code-design.md` Rule 1 · evidence: `govkit/bin/lib/test-times.mjs:25-39` (`readTimes`) and `tests/govkit/code-boundaries.test.mjs:11` (`PURE_MODULES` includes `'test-times.mjs'`) vs. plan Tasks 1.1 and 2.1 · touches: tasks · why: Tasks 1.1 and 2.1 now reuse readTimes from govkit/bin/lib/test-times.mjs instead of duplicating JSON parsing.
- [corrected] Task 3.2 omits registering `--commits`, `--limit`, and `--test-times` in `const VALUE` in `govkit/bin/govkit.mjs` (and validating positive-integer `--commits`/`--limit`), so those flags will fail with exit 2 (`unknown option`) before `allowed` is checked · evidence: `govkit/bin/govkit.mjs:58,94-101` (none of the three flags are in `VALUE`) vs. plan Task 3.2 · touches: tasks · why: Task 3.2 now registers --commits, --limit, and --test-times in const VALUE and validates positive-integer --commits/--limit.
- [corrected] Task 1.1 is marked `Mechanical: eligible` / `Profile: cheap-executor` to commit planned tests pinning five `hotspots-core.mjs` functions and a CLI invocation before implementation, without specifying parameter signatures, return shapes, ranking formula, JUnit XML attribute mapping (`file` vs. `classname`), `git log --numstat` edge cases (binary/renames), or output format—requiring design judgment under `planning` R16 and `ratings.md` · evidence: plan Task 1.1 (`Proof: node --check`), `capabilities/planning.md` R16, `govkit/rules/ratings.md:47`, and `govkit/standards/testing.md` (planned tests committed before code cannot be altered without a plan correction) · touches: tasks · why: Task 1.1 now specifies exact function signatures, return shapes, ranking formula, JUnit XML/numstat edge cases, and output format, and runs on executor as Mechanical: ineligible.
- [corrected] No hosted-project planning surface points to `govkit hotspots` or `govkit standard refactoring`, leaving the process invisible when an owner starts a standards-alignment refactor through `govkit start planning` · evidence: `govkit/bin/lib/start-inputs.mjs:173` (`## Standards` lists only `code-design`, `testing`, `test-operations`, `documentation`), `govkit/standards/code-design.md`, and `govkit/audit/open-follow-ups-20261208-part-1.md:18` (same discoverability gap on `live-check.md`) vs. item scenario ("WHEN the owner starts a standards-alignment refactor through govkit") · touches: meaning · why: Added a one-sentence pointer in govkit/bin/lib/start-inputs.mjs (## Standards) naming govkit hotspots and govkit standard refactoring, with the 3 start-planning limit raises listed in Actions that need a yes.
- [note] `Kit text proof` Row 9 ("Lock boundaries mechanically: add allowlist zero-I/O import checks, cross-test import bans, line-count ratchets, and one-way import checks in the project's own check lane.") largely duplicates `govkit/standards/code-design.md` Rule 5; referencing `code-design.md` Rule 5 and keeping only the allowlist refinement would avoid repeating guidance (`kit-text` R1) and trim bytes in `govkit/standards/refactoring.md`.
- [note] `Risks and assumptions` describes `govkit/bin/govkit.mjs` as "near its line-count limit", whereas it is at its exact ratchet (`213` lines vs. `213` in `tests/govkit/code-limits.txt:2`), making Task 3.3's limit update required rather than conditional.

---

entry: 3
kind: approval
record: plan-ledger
plan: hosted-project-refactor-process
action: planning
route: plan written
date: 2026-12-15
session: 21993686-2649-4687-8006-12a5edce100a
authority: Yes
base: b2d98e1da
summary: Adds a repeatable standards-alignment refactoring process for hosted projects consisting of a read-only CLI command (`govkit hotspots`), a new on-demand kit sta
approved: revised meaning
re-check: in context: answers plan-review finding 2.4 (planning-start discoverability pointer in start-inputs.mjs and start-limits.txt raises) and notes 2.5–2.6
checked: 2026-12-15T13:19:27.614Z
recorded: 2026-12-15T13:21:27.154Z


## Approved
The Meaning part of plans/hosted-project-refactor-process/plan.md as checked (fingerprint afa706d73240).
## Shown to the owner
#### Executive summary

- Adds a repeatable standards-alignment refactoring process for hosted projects consisting of a read-only CLI command (`govkit hotspots`), a new on-demand kit standard (`govkit standard refactoring`), and a planning-start pointer in `govkit start planning` so the process is discoverable when starting a refactor.
- `govkit hotspots` mechanically gathers language-agnostic hotspot indicators (file line count, git commit frequency, diff churn, and optional test timings from `test-times.json` via `readTimes` or JUnit XML such as `pytest --junitxml`) and prints a ranked candidate table pointing to `govkit standard refactoring`.
- `govkit/standards/refactoring.md` encodes the four-step methodology and guardrails learned from this repository's three refactoring changes: baseline ranking, multi-change sequencing as one Phase 1 wanted-item set (pure cores + guards → test replacement → lane/follow-up waves), scoped code-seam inventory and disposition (`EXTRACT-CORE`/`CONSOLIDATE`/`THIN-SHELL`/`KEEP`), callee-first dependency inventory, measured-floor stops, per-test replacement catalogues (`DELETE-REDUNDANT`/`CACHE-STAGE`/`KEEP`), cheap-worker task decomposition (one module or test file per mechanical task), allowlist structural guards (refining `code-design.md` Rule 5), and snapshot-safe proofs.
- Leaves out refactoring govkit's own codebase or test suite, automatic modification of hosted projects without owner approval, and project-defined custom governed workflows (`project-defined-processes`).

#### What changes where

| Part | Where | What changes |
|---|---|---|
| Hotspot measurement | `govkit/bin/lib/hotspots-core.mjs`, `hotspots.mjs`, `govkit.mjs` | Read-only `govkit hotspots` verb ranks code files by LOC, commit frequency, and diff churn, and test files by optional `test-times.json` (via `readTimes`) or JUnit XML (`--test-times <path>`) duration, printing a pointer to `govkit standard refactoring`. |
| Refactoring standard & discoverability | `govkit/standards/refactoring.md`, `govkit/bin/lib/start-inputs.mjs` | On-demand standard (like `live-check.md`) holding criteria and guardrails for triaging, multi-change sequencing, seam/test disposition, cheap-worker task slicing, executing, and verifying behaviour-preserving refactors; surfaced by a one-line pointer in `start-inputs.mjs` `## Standards`. |
| Limits & tests | `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit/code-limits.txt`, `hotspots.test.mjs`, `render.test.mjs`, `action-intent.test.mjs`, `start-inputs.test.mjs` | Register new standard file byte limit, 3 planning start-limit raises, JS line-count limits, and unit/CLI/standard-list/start-inputs tests. |

#### Actions that need a yes

- Add a new kit-text limit line `file standards/refactoring.md <bytes>` in `govkit/text-limits.txt` (required by `capabilities/kit-text.md` R2 whenever a kit-text file is added; exact byte count finalized at implementation and confirmed at acceptance).
- Raise the three `start planning` limit lines (`start planning intent`, `start planning meaning`, `start planning open`) in `govkit/start-limits.txt` by ~112 bytes each for the `## Standards` pointer to `govkit hotspots` and `govkit standard refactoring` (required by `capabilities/kit-text.md` R2; exact byte counts finalized at implementation and confirmed at acceptance).

#### Risks and assumptions

- Assumes: Hosted projects use git repositories where `git log --numstat` is available, and may or may not have a `test-times.json` or JUnit XML timing file (checked: `hotspots` will gracefully omit test-timing columns when no timing file is present).
- Assumes: Keeping `refactoring.md` out of `text-size.mjs`'s `STANDARDS` list (matching `live-check.md`) keeps all existing card byte counts unchanged, while `start-inputs.mjs`'s `## Standards` pointer raises only the 3 `start planning` entries in `govkit/start-limits.txt` (checked: Research `#303` verified `live-check.md` is measured as a file only and `## Standards` is rendered only in planning starts).
- Risk: `govkit/bin/govkit.mjs` is at its exact `213`-line ratchet in `tests/govkit/code-limits.txt` → Keep CLI wiring in `govkit.mjs` minimal, place all logic in `hotspots-core.mjs` and `hotspots.mjs`, and update `govkit/bin/govkit.mjs` in `tests/govkit/code-limits.txt`.
- Risk: Adding `refactoring` to `govkit/standards/` breaks exact-list assertions in `render.test.mjs` and `action-intent.test.mjs`, and updating `start-inputs.mjs` affects `start-inputs.test.mjs` → All three test files are explicitly included in Parts affected and updated in the same change.

#### How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| hosted-project-refactor-process | Repeatable standards-alignment refactoring process | Hosted project triages refactoring candidates | When starting a refactor in a hosted project, planning points to `govkit hotspots` and `govkit standard refactoring`; running `govkit hotspots` prints a ranked table of code and test hotspots (by file size, commit frequency, diff churn, and recorded test timing from JSON or JUnit XML when present) and points to the refactoring standard, which guides a behaviour-preserving refactor plan aligned with the kit's standards. | proof |

### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the hosted-project refactoring process be packaged as an on-demand kit standard (govkit standard refactoring) paired with a read-only mechanical CLI command (govkit hotspots) and a one-line planning-start pointer, or as a standard alone without a CLI command?**

- Recommended: On-demand standard (govkit/standards/refactoring.md), read-only CLI command (govkit hotspots, split into pure hotspots-core.mjs reusing readTimes and thin hotspots.mjs, supporting both test-times.json and JUnit XML via --test-times), and a one-sentence pointer in govkit/bin/lib/start-inputs.mjs (## Standards paragraph, printed only at planning starts).
- Other options, not recommended: Standard-only (leaves mechanical hotspot gathering ad hoc per project), omitting the start-inputs.mjs pointer (leaves the process invisible at govkit start planning), and a new kit action/card (duplicates the existing planning/execute/review lifecycle).
- Why: Follows placement.md row 1 (mechanical measurement in a built command) and row 5 (refactoring criteria in a standard), ships automatically via govkit/install-manifest.txt, works out of the box for non-Node stacks such as Python/Dagster (pytest --junitxml), ensures discoverability when starting a refactor via govkit start planning, and keeps govkit/standards/refactoring.md out of card standard sets so no existing card limits rise (only the 3 start planning entries in govkit/start-limits.txt rise by ~112 bytes each).

### Decisions for you

- Removed: Process shape: on-demand standard plus read-only `govkit hotspots` command

### What this does to the size of kit text

- All kit text: 12790 words now, 13049 words planned (+259 words, +2.0%)
- govkit/standards/refactoring.md: 0 words now, 259 words planned (+259 words, new)

Unchanged protected sections: Items, Simpler alternatives considered, Not included.
## What changed
- Added a one-sentence pointer in `govkit/bin/lib/start-inputs.mjs` (`## Standards`) naming `govkit hotspots` and `govkit standard refactoring` so the process is discoverable when starting a refactor, plus the 3 `start planning` raises in `govkit/start-limits.txt` and `tests/govkit/start-inputs.test.mjs` (finding 2.4).
- Trimmed `Kit text proof` Row 9 to reference `code-design.md` Rule 5 with the allowlist refinement (note 2.5) and updated `Risks and assumptions` to note `govkit/bin/govkit.mjs` is at its exact `213`-line ratchet (note 2.6).
- Settled task-only findings 2.1–2.3 (reuse `readTimes` from `test-times.mjs`, register `--commits`/`--limit`/`--test-times` in `const VALUE`, specify exact Task 1.1/2.1 contracts and move Task 1 to `executor`).

## Follow-ups read
- main-session-did-not-use-govkit-planning-20261214 · Main session did not use govkit planning and research hand-over for audit leading to proposed items (open when the Meaning was checked)
- decompose-multi-guard-tasks-into-smalles-20261214 · Decompose multi-guard tasks into smallest independently verifiable units for the mechanical execution loop (open when the Meaning was checked)
- allow-govkit-follow-up-merge-to-merge-a-20261214 · Allow govkit follow-up merge to merge a duplicate into a taken follow-up (open when the Meaning was checked)
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- git-apply-of-a-patch-kept-under-govkit-i-20261213 · `git apply` of a patch kept under `.govkit/` is a manual step a planner could avoid by committing the test-only correction through a worker's own diff (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: hosted-project-refactor-process
action: plan-review
route: passed
date: 2026-12-15
session: 21993686-2649-4687-8006-12a5edce100a
authority: none needed
base: 0a5f6f48f
summary: In-context re-check passed: all four findings (2.1–2.4) and both notes (2.5–2.6) from the fresh challenge review are settled cleanly.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## Read
Commit 0a5f6f48f: plans/hosted-project-refactor-process/plan.md; items hosted-project-refactor-process; purposes planning; the inputs printed by the start; `govkit/bin/lib/test-times.mjs` and `govkit/bin/lib/start-inputs.mjs`.

## Do the tasks carry the whole meaning and nothing more?
Yes. Every part in `Parts affected` maps 1:1 to Tasks 1–4. Finding 2.1 is settled: Tasks 1.1 and 2.1 reuse `readTimes` from `govkit/bin/lib/test-times.mjs` instead of duplicating JSON parsing. Finding 2.2 is settled: Task 3.2 registers `--commits`, `--limit`, and `--test-times` in `const VALUE` in `govkit/bin/govkit.mjs` and validates positive-integer values. Finding 2.3 is settled: Task 1.1 specifies exact function signatures, return shapes, ranking formula, JUnit XML/numstat edge cases, and output format, and runs on `executor` as `Mechanical: ineligible`. Finding 2.4 is settled: Task 4.2/4.4/4.7 add the `## Standards` pointer in `start-inputs.mjs`, update `govkit/start-limits.txt`, and assert it in `tests/govkit/start-inputs.test.mjs`. Every task proof is a short, bounded command.

## Are the Tests and Documentation sections sound?
Yes. `Tests` covers `tests/govkit/hotspots.test.mjs` (pure in-memory unit tests + minimal temp-repo CLI smoke test with guaranteed `rmSync` cleanup) and updates to `render.test.mjs`, `action-intent.test.mjs`, and `start-inputs.test.mjs`, committed before code in Task 1 per `testing.md`. `Documentation` is `none` with a valid reason (`refactoring.md` is a kit-text standard and `hotspots` is self-documented via `govkit help hotspots`).

## Are the stated risks true, and what was left out?
Yes. Note 2.6 is addressed: `govkit/bin/govkit.mjs` is accurately stated to be at its exact `213`-line ratchet in `tests/govkit/code-limits.txt`, and Task 3.3 updates it. All pinning tests (`render.test.mjs`, `action-intent.test.mjs`, `start-inputs.test.mjs`, `text-limits.test.mjs`, `code-boundaries.test.mjs`) are covered.

## Can the tasks deliver the meaning and serve the purposes?
Yes. Tasks 1–4 deliver the read-only `govkit hotspots` command (reusing `readTimes` and supporting JUnit XML), the on-demand `govkit/standards/refactoring.md` standard (with Note 2.5's deduplication against `code-design.md` Rule 5), and the planning-start discoverability pointer in `start-inputs.mjs`, satisfying the item's scenario and `planning` / `kit-text` requirements.

## Is the research enough to judge the approach?
Yes. Reports `#303` and `#304` cover all affected repository surfaces, kit-text limits, test pins, and lessons from the three prior refactoring changes.

## Is there a better way the plan did not list?
No. The fresh challenge review raised no better unlisted alternative; adding the one-line `start-inputs.mjs` pointer closes the discoverability gap without loading `refactoring.md` into card standard sets.

## Is the plan's level right?
Yes. Risk `middle`, Openness `middle`, and Reach `high` match `ratings.md` for a new shipped CLI verb, kit standard, and `text-limits.txt` / `start-limits.txt` updates.

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: hosted-project-refactor-process
action: execute
route: delivered
date: 2026-12-15
session: 21993686-2649-4687-8006-12a5edce100a
authority: none needed
base: 7bf158fde
summary: Wrote tests/govkit/hotspots.test.mjs with in-memory hotspots-core contract tests and one temp-repo CLI test; node --check passed.
task: 1
outcome: done
worker: tasks-20261215132215 · deepseek/deepseek-flash

## Done
Wrote `tests/govkit/hotspots.test.mjs`: four `hotspots-core:` pure in-memory tests pinning `parseNumstat` (per-commit file counting, churn sum, binary rows, rename normalization), `parseJunitXml` (`file`/`classname` keys, relative paths, 0.1 s rounding, null on no testcase), `rankHotspots` (score formula, sorting, tie-breaks, slicing, empty tests), and `formatHotspots` (headings, tables, omitted empty tests, exact standard pointer); plus one temp-repo CLI test running `govkit hotspots --commits 10 --limit 5 --test-times <junit.xml>` and checking non-positive `--commits`/`--limit` exit 2, with `rmSync` in `finally`.

## Proof observed
`node --check tests/govkit/hotspots.test.mjs` — passed (no output).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: hosted-project-refactor-process
action: execute
route: delivered
date: 2026-12-15
session: 21993686-2649-4687-8006-12a5edce100a
authority: none needed
base: 7bf158fde
summary: Added the zero-I/O pure hotspot core with the four pinned functions and its line-count ratchet entry.
task: 2
outcome: done
worker: tasks-20261215132323 · deepseek/deepseek-flash

## Done
Added `govkit/bin/lib/hotspots-core.mjs` implementing `parseNumstat`, `parseJunitXml`, `rankHotspots`, and `formatHotspots` against the contracts in `tests/govkit/hotspots.test.mjs`, re-exporting `readTimes` from `./test-times.mjs` with no I/O imports. Added the exact line-count entry (`govkit/bin/lib/hotspots-core.mjs 98`) to `tests/govkit/code-limits.txt`.

## Proof observed
- Command: node --test --test-name-pattern="hotspots-core" tests/govkit/hotspots.test.mjs
- Expected: (all hotspots-core pure unit tests pass).

Return these two lines as pinned; a different, missing or repeated one is refused.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: hosted-project-refactor-process
action: execute
route: delivered
date: 2026-12-15
session: 21993686-2649-4687-8006-12a5edce100a
authority: none needed
base: 7bf158fde
summary: Implemented the hotspots I/O shell, wired the read-only `govkit hotspots` verb, and updated code-limits.
task: 3
outcome: done
worker: tasks-20261215132406 · deepseek/deepseek-flash

## Done
- Added `govkit/bin/lib/hotspots.mjs`: collects tracked files and line counts via `git ls-files`, reads commit churn via `git log --format=__COMMIT__ --numstat -n <commits>`, reads optional test times from JSON (`readTimes`) or JUnit XML (`parseJunitXml`), and formats the ranked tables through `hotspots-core.mjs`.
- Updated `govkit/bin/govkit.mjs`: added `hotspots` to `USAGE`, `EXAMPLE`, `VERBS`, `VALUE` (`--commits`, `--limit`, `--test-times`), `allowed`, `need`, positive-integer validation for `--commits`/`--limit` (exit 2 on invalid), and dispatch to `hotspots`.
- Updated `tests/govkit/code-limits.txt`: added `govkit/bin/lib/hotspots.mjs 30` and raised `govkit/bin/govkit.mjs` from `213` to `217`.

## Proof observed
- Command: node --test tests/govkit/hotspots.test.mjs tests/govkit/code-boundaries.test.mjs
- Expected: (all hotspots unit + CLI tests and structural boundary guards pass).
- Result: 8 tests passed, 0 failed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: hosted-project-refactor-process
action: execute
route: delivered
date: 2026-12-15
session: 21993686-2649-4687-8006-12a5edce100a
authority: none needed
base: 7bf158fde
summary: Added govkit/standards/refactoring.md, planning-start pointer in start-inputs.mjs, kit-text and start limits, and updated standard/start-inputs tests
task: 4
outcome: done
worker: tasks-20261215132454 · gemini-4-neon

## Done
- `govkit/standards/refactoring.md` (new): added the on-demand refactoring standard containing the 10 exact sentences proven in `Kit text proof` (heading, applicability line, and 8 numbered rules covering mechanical baseline, Phase 1 wanted-item sequencing, seam/dependency inventory, cheap-execution decomposition, goal vs. measured floor, slow-test replacement, allowlist structural guards refining `code-design.md` Rule 5, and snapshot-safe verification). Reader: hosted-project planners, executors, and reviewers running `govkit standard refactoring`; point: repeatable standards-alignment refactoring criteria.
- `govkit/bin/lib/start-inputs.mjs`: appended `Before auditing or refactoring existing code or tests, run \`govkit hotspots\` and read \`govkit standard refactoring\`.` to the planning `## Standards` paragraph.
- `govkit/text-limits.txt`: added `file standards/refactoring.md 1864` (verified via `node govkit/bin/text-limits.mjs` that no other file or card limit changed).
- `govkit/start-limits.txt`: updated `start planning intent` (9051 → 9168), `start planning meaning` (8802 → 8919), and `start planning open` (7463 → 7580), +117 bytes each.
- `tests/govkit/render.test.mjs`: added `'refactoring'` to the `standardNames(kit)` assertion.
- `tests/govkit/action-intent.test.mjs`: added `refactoring` to both `no-such-standard` refusal regexes.
- `tests/govkit/start-inputs.test.mjs`: asserted that the planning `## Standards` section mentions `govkit hotspots` and `govkit standard refactoring` (in both intent and meaning tests).

## Proof observed
`node --test tests/govkit/text-limits.test.mjs tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs && node --test --test-name-pattern="rule and standard" tests/govkit/action-intent.test.mjs` — 49/49 tests passed (text-limits, render, start-inputs) and 1/1 test passed (`rule and standard` in `action-intent.test.mjs`); passed.

## Differs from the task
no

## Actions that needed a yes
- Add a new kit-text limit line `file standards/refactoring.md 1864` · where: `govkit/text-limits.txt`
- Raise the three `start planning` limit lines (`start planning intent`: 9051 → 9168, `start planning meaning`: 8802 → 8919, `start planning open`: 7463 → 7580; +117 bytes each) for the `## Standards` pointer to `govkit hotspots` and `govkit standard refactoring` · where: `govkit/start-limits.txt`

## What could be improved
none

## Findings
none

---

entry: 9
kind: delivery-review
record: plan-ledger
plan: hosted-project-refactor-process
action: delivery-review
route: passed
date: 2026-12-15
session: 21993686-2649-4687-8006-12a5edce100a
authority: none needed
base: 84d71d465
summary: Delivery review passed: all four tasks, kit-text proofs, limit updates, and tests match the approved plan with no findings.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --check tests/govkit/hotspots.test.mjs` · exit 0 · 0 s
    (no output)
- task 2 · `node --test --test-name-pattern="hotspots-core" tests/govkit/hotspots.test.mjs` · exit 0 · 0.2 s
    # Subtest: hotspots-core: formatHotspots prints the code table, omits an empty test table and ends with the standard pointer
    ok 4 - hotspots-core: formatHotspots prints the code table, omits an empty test table and ends with the standard pointer
      ---
      duration_ms: 0.663364
      type: 'test'
      ...
    1..4
    # tests 4
    # suites 0
    # pass 4
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 169.701197
- task 3 · `node --test tests/govkit/hotspots.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 0 · 0.9 s
    # Subtest: hotspots CLI ranks a temp repository with JUnit test times and refuses non-positive flags
    ok 8 - hotspots CLI ranks a temp repository with JUnit test times and refuses non-positive flags
      ---
      duration_ms: 643.565069
      type: 'test'
      ...
    1..8
    # tests 8
    # suites 0
    # pass 8
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 817.413369
- task 4 · `node --test tests/govkit/text-limits.test.mjs tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs && node --test --test-name-pattern="rule and standard" tests/govkit/action-intent.test.mjs` · exit 0 · 2.3 s
    # Subtest: rule and standard print one text whole every time and note it for the session; an unknown name is refused with the names
    ok 1 - rule and standard print one text whole every time and note it for the session; an unknown name is refused with the names
      ---
      duration_ms: 707.876752
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 880.106322

## Mechanical check
- Size: 12 files changed, +298 -14 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 262.6 s
    Time: 262.6 s in the run, against 360 s at growing; 1146 tests
    Test files over 150 s: none
- Proof lines: task 1 33fa8b19a9d4; task 2 b74b2cc2c982; task 3 82a3cfeb2167; task 4 ce270d1f72ff
- Inputs: version 1 · project 9918e583fdd6d33bcb0229337a08ae787fb978dcfea43e0a2f551337003b5820 · proof 1 312df08f941b4a105349701b813c09d004e5331940f53885c81a7f7f6520e640 · proof 2 3417f8bd6f50b5123e413606940f52c8942d27f71d26986b21a6137de1d91d27 · proof 3 3777532a4a935e0af58b218554eed916978fe78a1ed8acd0e159550a28b24fa6 · proof 4 e2363bb364f9c09b4d14b59130575756d6a43d17e9e6a605e63bf0bffd16f075
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed
- Checked on: code 3dc374796c2df7ce0883576a9d046be59feb10e3 · default branch baeb809501ca6f902744ed4c0cf13cd86496c819 · project check passed
flags: none

## What was read and what the check flagged?
Read the mechanical check, the approved plan (`plans/hosted-project-refactor-process/plan.md`), ledger entries 1–8 (`plans/hosted-project-refactor-process/ledger.md`), research reports `#303` and `#304`, and the full diff across all 12 changed code/kit/test files (`7bf158fde..84d71d465`). The mechanical check flagged nothing (`flags: none`): all 4 task proofs exited 0, the full project check passed (1146 tests in 262.6 s against the 360 s growing limit, no file over 150 s), and no files were changed outside task write scopes or left unchanged.

## Is each task delivered as planned?
- Task 1 (`tests/govkit/hotspots.test.mjs`): delivered as planned. Pins `parseNumstat`, `parseJunitXml`, `rankHotspots`, and `formatHotspots` under the `hotspots-core:` prefix plus one temp-repo CLI smoke test with `rmSync` cleanup in `finally`; mechanical check proof (`node --check`) exited 0.
- Task 2 (`govkit/bin/lib/hotspots-core.mjs`, `tests/govkit/code-limits.txt`): delivered as planned. Zero-I/O pure core implements all four functions, reuses and re-exports `readTimes` from `./test-times.mjs`, and adds its exact 98-line ratchet entry; mechanical check proof passed (4/4 tests in 0.2 s).
- Task 3 (`govkit/bin/lib/hotspots.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/code-limits.txt`): delivered as planned. Thin 30-line I/O shell gathers tracked files, git numstat, and optional JSON/JUnit test times; `govkit.mjs` wires the read-only `hotspots` verb with `--commits`, `--limit`, and `--test-times` and positive-integer exit-2 validation; `code-limits.txt` adds `hotspots.mjs 30` and updates `govkit.mjs` from `213` to `217`; mechanical check proof passed (8/8 tests including `code-boundaries.test.mjs` in 0.9 s).
- Task 4 (`govkit/standards/refactoring.md`, `govkit/bin/lib/start-inputs.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit/render.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/start-inputs.test.mjs`): delivered as planned. `refactoring.md` contains the exact 10 sentences proven in `Kit text proof` (1864 bytes); `start-inputs.mjs` appends the planned pointer to `## Standards`; `text-limits.txt` adds `file standards/refactoring.md 1864` with no other limit changes; `start-limits.txt` raises the three `start planning` entries by 117 bytes each; all three test files are updated; mechanical check proof passed in 2.3 s.

## Did anything unplanned change?
No. All 12 changed code, kit-text, and test files are named in their respective tasks' `Write:` lists, and the only other file in the range is `plans/hosted-project-refactor-process/ledger.md` for the recorded execution evidence.

## Was every action taken covered by an approval?
Yes. Compared evidence entries 5–8 (`Actions that needed a yes`: `none` for Tasks 1–3; new `file standards/refactoring.md 1864` in `govkit/text-limits.txt` and +117-byte raises to `start planning intent`, `start planning meaning`, and `start planning open` in `govkit/start-limits.txt` for Task 4) against Task 4's `Actions:` line, the plan's `Actions that need a yes` section, and ledger entry 3 (`authority: Yes` on the revised meaning, noting exact byte counts are confirmed at acceptance per `capabilities/kit-text.md` R2). Every action taken is covered.

## Were the planned tests and documents made?
Yes. All planned tests (`tests/govkit/hotspots.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/action-intent.test.mjs`, and `tests/govkit/start-inputs.test.mjs`) were written or updated and passed in both task proofs and the full project check. No separate documentation file was planned; `govkit/standards/refactoring.md` matches every row of `Kit text proof` and `kit-text` R1 (criteria for one kind of work, no duplication of `code-design.md` Rule 5). The diff conforms to `code-design.md` and `testing.md`: pure core with zero I/O, thin 30-line I/O shell, reused `readTimes`/`relativeTo` boundary, structural guards passing, small in-process unit tests, and one minimal temp-repo CLI test with `finally` cleanup.

## Is each scenario shown by evidence?
Yes. `Hosted project triages refactoring candidates` (confirmed by `proof`) is shown by `tests/govkit/start-inputs.test.mjs` (planning `## Standards` points to `govkit hotspots` and `govkit standard refactoring`), `tests/govkit/hotspots.test.mjs` (pure core and CLI test ranking code by LOC, commits, and churn and tests by JUnit XML duration, ending with the `govkit standard refactoring` pointer), and `tests/govkit/render.test.mjs` + `tests/govkit/action-intent.test.mjs` (`refactoring` registered and loadable via `govkit standard refactoring`).

## What could be improved
none

## Findings
none

---

entry: 10
kind: completion
record: plan-ledger
plan: hosted-project-refactor-process
action: completion
route: accepted
date: 2026-12-15
session: 21993686-2649-4687-8006-12a5edce100a
authority: Accept
base: c2fa32f1e
summary: accepted: Adds a repeatable standards-alignment refactoring process for hosted projects consisting of a read-only CLI command (`govkit hotspots`), a new on-dema
outcome: accepted


## Scenarios
- hosted-project-refactor-process · Repeatable standards-alignment refactoring process · Hosted project triages refactoring candidates: confirmed by proof · accepted on the proof: mechanical delivery check (`run 0001-d3c6efd3`, full project check including `tests/govkit/hotspots.test.mjs`, `render.test.mjs`, `action-intent.test.mjs`, `start-inputs.test.mjs`, `text-limits.test.mjs`, and `code-boundaries.test.mjs`) and independent delivery review passed with no findings.

## Waived
none

## Follow-ups raised
- `add-a-structural-test-in-tests-govkit-or-20261215` · for new · open (kept on owner's "Accept")

## Not accepted
none

## Integrated
- Merged: c2fa32f1e (change/hosted-project-refactor-process) into main
- planning: added R17 · Repeatable standards-alignment refactoring process
- Items delivered: hosted-project-refactor-process
- Kit text limit: added file standards/refactoring.md at 1864 bytes, on the owner's words: "Accept"
