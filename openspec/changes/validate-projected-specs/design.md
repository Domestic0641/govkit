## Context

The reasons for this change are in `proposal.md` under Why. These facts shape the design:

- **Asymmetric length check.** In OpenSpec 1.14.1, change validation checks requirement length only for ADDED requirements (`validator.js:255–265`). Validation of the accepted specs checks every requirement (`validator.js:723`). The archive does not run the accepted-spec check.
- **Strict output.** A probe on 2026-10-14 ran `validate --specs --strict --json` with the pinned CLI directly in a plain copy of `openspec/specs` and `openspec/config.yaml`. Valid specs gave exit 0. An added spec with a short Purpose and a 1,200-character requirement gave exit 1, and its item had `valid: false` with two `WARNING` issues whose `path` values were `overview` and `requirements[0]`. Under `--strict`, warnings make an item invalid. `summary.totals` reports items, passed and failed.
- **The helper already projects the specs.** `openspec-archive-rehearsal.mjs` copies `openspec/` without other changes, runs the pinned archive in the copy, then runs `checkTree` (whitespace, then merge with **T**). It resolves the runtime with `resolveRuntime` and runs it through `runRuntime` with the copy as the working directory. The project-bound wrapper would refuse the copy.
- **Plan Review is read-only.** The helper writes nothing to the real repository: it uses a temporary directory, index and object directory and removes them afterwards. Running it is a read-only inspection from Plan Review's point of view.

## Goals / Non-Goals

**Goals:**

- Catch any strict accepted-spec validation failure that a change would cause before the real archive, and as early as Plan Review.
- Reuse the existing helper and its single runtime path.

**Non-Goals:**

- Patching OpenSpec or working around its asymmetric check in another way.
- A new `./osgk` command, or running the check in Initiate, Update, Execute or Change Review.
- Repairing the archived `allow-proof-neutral-setup-repairs`.

## Decisions

### 1. Strict validation inside the rehearsal

After a successful practice archive with no warnings, and before the temporary commit is built, run:

`runRuntime(runtime, ['validate', '--specs', '--strict', '--json'], { cwd: copy })`

- If stdout does not parse as JSON, or the run has a spawn error, return `setup-failed` with stdout, stderr and the error.
- If any item has `valid: false`, or the exit status is non-zero, return `specs-invalid`:
  - `paths`: `openspec/specs/<id>/spec.md` for each invalid item. Use the item `id`, which is the spec's path under `openspec/specs/`.
  - `detail`: `{ summary, items }`, where `items` holds only the invalid items with their `id` and `issues`. Each issue keeps its `level`, `path` (for example `requirements[0]`) and `message`.
- Otherwise continue to the temporary commit and `checkTree` as today.

Order: archive, then strict validation, then whitespace, then merge. A spec defect is reported before a merge conflict, so Plan Review and Change Complete see the plan defect first.

The check validates every accepted spec in the copy, not only the specs the change touches. On a default branch whose specs already pass strictly, that difference is harmless. If a spec on the default branch already fails, every rehearsal reports it. That is correct, because the real archive would leave the same failing tree.

### 2. Change Complete

Step 5 of `osgk-change-complete` already lists the failure statuses and stops before the real archive on each one. Add the strict validation to the step's description of what the helper checks, and add `specs-invalid` to the list of stopping statuses. It routes to Change Update as a plan or spec defect. No other step changes.

### 3. Plan Review Preflight

Add a step to Plan Review's Preflight, after the Operations verification and the complete-plan readiness result, and before rigor selection:

`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change <name> --target-ref <default-branch ref> --json`

- **T** is the local default-branch ref that Operations qualifies in Preflight step 1 (for this repository, `main`).
- Run it on every round, including after a correction, on the clean checkpoint being reviewed.
- Record the status, paths and detail in `plan-review.md`.
- Classify the result:
  - `passed`: continue.
  - `specs-invalid`, `archive-blocked`, `archive-warning` or `whitespace-failed`: record a Stage 2 plan defect with the returned paths and detail. It routes through the existing correction route (Change Update for a complete plan), and the plan cannot be stable while it remains.
  - `merge-conflict`: report the paths only. It depends on when other work lands, and Change Complete still stops on it.
  - `setup-failed`: stop before stability, report the prerequisite, and resume once it is resolved. Do not waive the check.

### 4. Tests

Extend `tests/openspec-archive-rehearsal.test.mjs`, reusing its `fixture`, `snapshot` and `modified` helpers:

- A MODIFIED delta that keeps both `canary` scenarios but makes the requirement text longer than 500 characters. The test first asserts that `openspec validate canary-change --strict` passes in the fixture (through the pinned runtime), so the fixture really reproduces the asymmetry. Then it expects `specs-invalid`, `paths` equal to `['openspec/specs/canary/spec.md']`, an issue with `path` `requirements[0]`, and an unchanged real repository.
- The existing clean-change test keeps covering `passed`. The fixture's accepted `canary` Purpose (`Canary purpose.`) is shorter than the 50 characters that strict validation requires, so lengthen that one string in `accepted` to at least 50 characters. Without it, the clean-change and merge-conflict tests would return `specs-invalid`. No other existing test changes.

## Risks / Trade-offs

- **Pre-existing invalid specs block every rehearsal.** That is intended. Today `openspec validate --specs --strict` passes on `main`.
- **Upstream changes the JSON shape.** The helper fails as `setup-failed` or reports the item, never `passed` silently, because it also treats a non-zero exit as invalid. The runtime is pinned, so the shape changes only with a governed upgrade, which runs this test.
- **Cost:** one extra strict validation of about 24 specs, around a second, for each rehearsal.
