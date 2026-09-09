# Change Review findings

## Review Finding CR5C-S1-01: Item 5B acceptance state is stale

- **Source:** Automatic isolated Stage 1, `gpt-5.6-sol` with medium reasoning,
  reviewing delivery checkpoint `c7e5fe0` against plan base `0c61836`.
- **Concern:** Item 5B Human Acceptance 1 was explicitly accepted at
  intervening checkpoint `ea56753`, but Item 5C's evidence and roadmap say both
  Item 5B Human Acceptance decisions remain pending.
- **Evidence:** `openspec/changes/enforce-preapproval-simplicity-challenge/evidence.md`,
  `openspec/changes/enforce-preapproval-simplicity-challenge/findings.md`, Item
  5C `evidence.md`, and the deterministic-governance roadmap.
- **Stage 2 disposition:** Accepted as a blocking implementation/documentation-
  record defect. Correct the Item 5C evidence and roadmap to identify Human
  Acceptance 1 as accepted, Human Acceptance 2 as pending, and `ea56753` as an
  intervening evidence dependency. Preserve that Item 5B is not Done and infer
  no further acceptance.
- **Route:** One consolidated, within-plan Change Execute correction under the
  owner's current execution authority, then bounded Change Review.

## Review Finding CR5C-S1-02: Focused-case and full-suite proof is incomplete

- **Source:** Same isolated Stage 1 packet.
- **Concern:** The new static contract assertion does not exercise the plan's
  enumerated missing, duplicate, misplaced, unreadable, shorthand-label,
  composite-task, integration-parent, and later-lifecycle cases. The evidence
  also calls the inventory-selected 189-test command the complete suite without
  recording its command, while `node --test tests/*.test.mjs` reports 217 tests.
- **Evidence:** Item 5C tasks 5.1–6.3 and 8.4,
  `tests/plan-obligation-contracts.test.mjs`,
  `tests/governance-qualification.test.mjs`, and Item 5C `evidence.md`.
- **Stage 2 disposition:** Accepted as a blocking implementation and evidence
  defect. Add the smallest focused data-driven cases for every enumerated
  boundary, record exact focused and repository-wide commands and results, and
  reconcile the affected evidence claims. Preserve the existing instruction-
  contract architecture; no parser or runtime gate is authorized.
- **Route:** The same consolidated Change Execute correction, then bounded
  Change Review.

## Initial review result

The delivery is not acceptance-ready until both findings are corrected and
bounded recheck passes. Stage 1 otherwise verified the three `MODIFIED`
requirements, archive applicability, canonical ownership, documentation,
minimum sufficiency, strict validation, and the known unrelated managed-kernel
word-count failure.

## Bounded correction recheck

- **CR5C-S1-01:** Resolved. Item 5C evidence and the roadmap now preserve
  intervening checkpoint `ea56753`, Item 5B Human Acceptance 1 as accepted,
  Human Acceptance 2 as pending, and Item 5B as not Done. No acceptance or
  completion was inferred.
- **CR5C-S1-02:** Resolved. `tests/first-plan-readiness.test.mjs` exercises the
  enumerated planning-object, task-unit, and review-order cases;
  `tests/openspec-feature-policy.test.mjs` now includes passing complete-
  modification and supported-rename canaries alongside addition, retirement,
  no-delta, scenario-loss, and nested-progress cases. The exact focused command
  passed 10 of 10, and `node --test tests/*.test.mjs` ran 220 tests with 219
  passing and only the known unrelated managed-kernel word-count failure.
- **Stage 2 result:** The bounded correction preserves the reviewed plan and
  smallest-complete architecture. No material finding remains. Delivery is
  stable and ready for Item 5C's two planned Human Acceptance decisions.
