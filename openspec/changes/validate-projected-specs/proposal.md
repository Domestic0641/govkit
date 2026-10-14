## Why

OpenSpec 1.14.1 checks requirement length differently for a change and for the accepted specs. Change validation checks length only for ADDED requirements (`validator.js:255–265`). Validation of the accepted specs checks every requirement (`validator.js:723`). A MODIFIED requirement that is too long therefore passes `openspec validate <change> --strict` and the practice archive, then fails `openspec validate --specs --strict` after the real archive. That happened to `allow-proof-neutral-setup-repairs`: after its real archive, strict spec validation reported 20 passed and 3 failed.

The practice archive already exists to catch failures before the real archive. It does not yet validate the specs it produces, and Plan Review never sees the projected specs at all.

## What Changes

- `openspec-archive-rehearsal.mjs` runs `validate --specs --strict --json` with the pinned runtime in its temporary copy, after the practice archive and before the whitespace and merge checks. Any warning or error returns the new status `specs-invalid`. Its `paths` name the failing spec files and its `detail` lists each failing spec with its issues (level, requirement path and message).
- Change Complete treats `specs-invalid` like the other failure statuses: it stops before the real archive, records the result in `evidence.md` and routes the defect to Change Update.
- Plan Review runs the same helper in Preflight on every review round, with the qualified default-branch ref as **T**:
  - `specs-invalid`, `archive-blocked`, `archive-warning` and `whitespace-failed` are plan defects;
  - `merge-conflict` is reported only, because it depends on the timing of other work, not on the plan;
  - `setup-failed` blocks the review until its prerequisite is resolved.
- The helper's `--help` text lists the new status. Fixture tests cover an over-length MODIFIED requirement (fails) and a clean change (passes).

**Not changing:** OpenSpec itself, the `./osgk` command set, Change Initiate, Change Update, Change Execute and Change Review, and the archived change `allow-proof-neutral-setup-repairs`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-completion`: the rehearsal requirement also validates the projected specs strictly and stops on `specs-invalid`.
- `plan-review`: one ADDED requirement. Plan Review rehearses the archive on every round and classifies each result.

## Impact

- `.openspec-kit/bin/openspec-archive-rehearsal.mjs` and `tests/openspec-archive-rehearsal.test.mjs`.
- `.agents/skills/osgk-change-complete/SKILL.md` (step 5) and `.agents/skills/osgk-plan-review/SKILL.md` (Preflight).
- `docs/testing.md`: the `openspec-archive-rehearsal` row's purpose.
- `openspec/specs/change-completion/spec.md` and `openspec/specs/plan-review/spec.md` change through the deltas when this change is completed.
- Cost: one extra strict validation of the accepted specs, about a second in this repository, for each rehearsal.

## Confirmed planning authority

On 2026-10-14 the owner:

- chose "change initiate" for the projected-validation fix;
- replied "proceed." to confirm the protected planning meaning above and the **standalone** route. No roadmap applies.

This planning authority does not authorize implementation.

**Origin:** the strict-validation failure that appeared after the real archive of `allow-proof-neutral-setup-repairs`, and the 1.14.1 validator lines cited under Why. The predecessor design ([recover-interrupted-change-completion](../archive/2026-10-14-recover-interrupted-change-completion/design.md)) rejected a separate `validate --strict` in the copy, because the archive already refuses invalid deltas. That reasoning holds for delta validity but misses the asymmetric length check, which this change corrects.

**Alternatives considered:**

- *Patch OpenSpec to check MODIFIED length.* Excluded: the runtime is pinned and upstream-owned.
- *A new `./osgk` command.* Excluded: the existing helper already projects the specs.
- *Run the check in Initiate, Update, Execute or Change Review as well.* Excluded: Plan Review sees every plan and every correction, and Change Complete is the last gate before the archive.
- *Repair `allow-proof-neutral-setup-repairs`.* Excluded: archived and outside this change.

**Overlap:** only the Change Complete rehearsal surface, owned by the archived `recover-interrupted-change-completion`. No active change edits the helper or either skill step.

## Evidence and Acceptance Plan

### Automated Evidence 1: Projected specs are validated strictly

`tests/openspec-archive-rehearsal.test.mjs` (tasks 2.1–2.2) shows that:

- a MODIFIED requirement longer than 500 characters, which passes `openspec validate <change> --strict` in the fixture, returns `specs-invalid` naming `openspec/specs/canary/spec.md` and the requirement path, and leaves the real repository unchanged;
- the existing clean-change case still returns `passed`.

### Automated Evidence 2: Existing suites and validation

`node --test tests/` passes. `openspec validate validate-projected-specs --strict`, `openspec validate --specs --strict` and `git diff --check` pass.

### Automated Evidence 3: This change's own rehearsal

Running the helper on this change against `main` returns `passed`. That shows the edited deltas are themselves valid once projected.

### Human Acceptance 1

The owner reads the changed Change Complete step and the new Plan Review Preflight step, and confirms that the status classification matches the confirmed meaning.

### Proof Method Gate

The smallest faithful method is a local fixture test against the pinned runtime. No paid agent session or scored experiment is needed.

## Documentation Plan

- **Helper `--help` (executor and maintainer):** add `specs-invalid` to the status list and mention the strict spec validation.
- **`.agents/skills/osgk-change-complete/SKILL.md` step 5 (executor):** add strict spec validation to the description and `specs-invalid` to the stop list.
- **`.agents/skills/osgk-plan-review/SKILL.md` Preflight (reviewer):** add the rehearsal step and its classification as `design.md` Decision 3 states.
- **`docs/testing.md` (maintainer):** extend the `openspec-archive-rehearsal` row's purpose to cover strict validation of the projected specs.
- No other durable documentation changes.
