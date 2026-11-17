## Why

Change Execute runs the project's full declared pre-integration check at every
delivery, including each review fix round, and Change Complete runs it again in
its practice archive. On 2026-11-17 a Fable 5.2 advisory found that the number
of full runs per change, not the lane's length, is now the main test cost.
Execute's run was added (change `project-declared-pre-integration-check`,
2026-10-30) only as an early warning, not as a gate. Change Complete's gate
already decides the result and routes a failure back to Execute.

## Origin

- **Roadmap trace:** `roadmaps/test-suite-standards/roadmap.md`, Item 3g "One
  full run per change" (Proposed; dependencies none), at checkpoint
  `80f09d0f3`. The item's form was chosen by the owner on 2026-11-17: no hook,
  no new declaration key, no new helper mode.
- **Owner confirmation:** the owner replied "Ok approve the design as u
  recommend" to the protected meaning summarized below. The approval covers
  writing and committing this plan, Plan Review, and Change Execute of the
  stable reviewed plan. Integration happens only at Change Complete.
- **Live behaviour check:** waived by the owner. Record it as waived, not
  passed. This change's own Change Execute applies the new rule by plan
  direction (task 3.3 overrides the loaded skill's step 11 for that run) and
  records it as plan compliance, not as observed behaviour under the new
  text.
- **Packet scan:** `improvements/features/area-based-test-selection` is related
  (general test selection) but is not used by this change and stays unchanged.
  All other active packets were judged unrelated.
- **Publication policy:** `balanced`, recorded in root `AGENTS.md`.

## What Changes

- **Change Execute** no longer runs the full declared check, in its first
  delivery or in a fix round. Before its checkpoint it runs the tests that
  cover what it changed and records the commands and results in
  `evidence.md`. A failing targeted test is a delivery defect; Execute never
  checkpoints it as complete delivery.
- **A failure returned by Change Complete** (active change, or an archived
  change with a `pre-integration-check` stop): Execute corrects it and reruns
  the failing part the record names (tests or step), not the full check, and
  records the result. When the record names no failing part, Execute runs
  targeted tests for the correction and records that limitation.
- **Change Review** no longer checks an Execute run record against the
  delivery tree, and no longer flags edits to `.osgk/integration-check.yaml`
  as a separate finding. It stays read-only and runs no tests, apart from the
  existing targeted rerun for a named affected shared risk. In
  archived-correction review it checks that Execute recorded a passing rerun
  of the failing part (or the stated limitation) instead of a full-check tree
  match.
- **Testing standard**, "Which workflow runs it": Change Complete only. The
  "No declaration" line names Complete only.
- **Adoption page** `.openspec-kit/docs/pre-integration-check.md`: "When the
  Kit runs it", recovery and "No declaration" updated to match.
- **Specifications:** deltas to `project-integration-check`,
  `change-execution` and `change-review`.

Result: a change runs the full check once, at Change Complete, whatever its
number of fix rounds.

## Non-goals

- Changing the helper (`./osgk integration-check`, including the exported
  `matchesCheckpoint`), the declaration format, or
  `scripts/pre-integration-check.mjs`.
- Changing Change Complete's practice archive, its pre-integration step, or
  Item 3a2's practice-pass reuse.
- Using or editing the `area-based-test-selection` improvement.
- Rejected alternatives: keeping Execute's run on first delivery only; having
  Change Review run the full check.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `project-integration-check`: Change Complete is the only lifecycle workflow
  that runs the declared check; only Complete records `none declared`.
- `change-execution`: Execute runs targeted tests instead of the declared
  check, and reruns the failing tests after a Complete-returned failure.
- `change-review`: Review drops the run-record match and declaration-edit
  finding; archived-correction review checks the failing-test rerun.

## Impact

- Kit payload: `.agents/skills/osgk-change-execute/SKILL.md`,
  `.agents/skills/osgk-change-review/SKILL.md`,
  `.openspec-kit/standards/testing-and-evidence.md`,
  `.openspec-kit/docs/pre-integration-check.md`. Hosted projects get the rule
  at their next Kit upgrade and need no project work.
- No code, helper or test-file change is planned.
- Accepted risk (roadmap): a break outside what Execute tested is found at
  Change Complete instead of at Execute, costing one more Execute and Review
  round when it happens.
