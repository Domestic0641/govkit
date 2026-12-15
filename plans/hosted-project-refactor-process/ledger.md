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
