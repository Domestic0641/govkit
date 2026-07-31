---
name: plan-review
description: Directly request independent review of one complete Apply-ready OpenSpec change plan before execution without first choosing its owning planning workflow.
---

# Review one complete change plan

## Eligibility

- Use this supporting skill only when the owner directly requests independent
  review of one named complete Apply-ready plan before execution. Apply-ready
  means complete, coherent, validated, and ready to implement.
- It creates no lifecycle phase and owns no planning edit, implementation,
  disposition, approval, acceptance, completion, archive, push, or
  publication.
- Return an incomplete plan to Change Initiate, active execution to Change
  Execute, and completed delivery to Change Review.

## Required inputs

- Read root `AGENTS.md`. When its managed kernel permits frame reuse, inherit
  the complete reliable frame without rereading
  [Governance](../../../.openspec-kit/GOVERNANCE.md); otherwise read that
  contract. If an input below contradicts the inherited frame, stop and read
  Governance before requalification or mutation.
- Read the
  [independent-review method](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-result),
  [feedback and correction rules](../../../.openspec-kit/standards/feedback-and-corrections.md),
  and [operations](../../../.openspec-kit/standards/operations-and-handoffs.md).
- Run `openspec status --change <name> --json` and
  `openspec instructions apply --change <name> --json`.
- Read every reported plan artifact, visible `plan-review.md`, `findings.md`,
  `evidence.md`, approval record, checkpoint, and evidence dependency needed
  to confirm completeness and that execution has not begun.
- There is no matching upstream OpenSpec lifecycle workflow; compose the
  shared review method.

## Authority gate

- **Entry:** The owner requests Plan Review for one named plan.
- **Pass:** The complete coherent Apply-ready plan is frozen before execution,
  its checkpoint and packet identity are reliable, and the record path passes
  the overlap check. The packet identity is the fixed plan, evidence, and
  checkpoint bundle supplied to the reviewer.
- **Return:** Route the target to its current lifecycle owner or report the
  missing completeness, checkpoint, packet, or overlap condition.
- **Mutations while unresolved:** None.
- **Stop:** Do not create review state or write `plan-review.md` before the gate
  passes.

When it passes, emit the Governance declaration with `Phase: None`, lifecycle
position `complete pre-execution plan at direct Plan Review`, trigger
`owner-requested`, exact record path, and frozen checkpoint.

## Procedure

1. Record trigger `owner-requested`; do not replace it with `required`,
   `recommended`, or `not needed`.
2. Select one isolated read-only reviewer.
3. Build one bounded packet containing the complete plan, frozen checkpoint,
   applicable evidence, challenge, and output contract.
4. Run automatic review or provide the same packet for manual review in a fresh
   task.
5. Verify the returned target, checkpoint, and supplied material.
6. Receive advisory findings and one verdict. The reviewer never supplies
   Direction, disposition, approval, or mutation authority.

## Permitted writes

- Write only `openspec/changes/<change>/plan-review.md` and its exact
  Plan Review checkpoint.
- Preserve prior feedback, dispositions, decisions, revisions, and validation
  history in that record.
- Never edit planning artifacts, implementation, findings, evidence,
  acceptance, roadmaps, or archived records.

## Review and correction gate

- **Entry:** Verified advisory output is available.
- **Pass:** A `Ready` verdict has no actionable finding, or Optional advice is
  recorded as `not pursued`.
- **Return:** Send Blocking, Should fix, possible Human judgment, or
  owner-selected Optional findings to Change Update as Feedback.
- **Mutations while unresolved:** Plan Review may record the advisory output
  only. It may not disposition or correct the plan.
- **Stop:** Stop after the direct result or Update route. Never launch a second
  reviewer or enter Update automatically.

Change Update verifies and dispositions actionable feedback, forms the
governing recommendation, and mutates only under separately qualified
authority. Supplied Plan Review output never causes Update to launch another
reviewer.

## Validation and evidence

- Record trigger, checkpoint, packet and sources, reviewer configuration,
  limitations, findings, evidence or confidence, suggested remedies, verdict,
  and status.
- Validate record structure, links, target identity, and checkpoint identity.
- Same-context self-review does not satisfy independent review.

## Checkpoint

- If `plan-review.md` changed, apply the operations standard's exact-path
  checkpoint using `plan-review:` followed by a target-bearing summary.
- Report the record, review result, commit SHA, limitations, and remaining
  unrelated dirt.

## Stop and next action

- For `Ready`, the one eligible next action is owner-selected plan approval or
  separately invoked Change Execute.
- For actionable findings, the next action is separately qualified
  `change-update <change>`.
- Report `Phase: None` and end with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
