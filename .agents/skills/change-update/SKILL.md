---
name: change-update
description: Assess feedback about one complete OpenSpec plan or apply one authorized plan correction without editing implementation or authorizing delivery.
---

# Update a complete change plan

## Eligibility

- Use this skill for assessment or authorized correction of one existing
  complete OpenSpec plan before or after execution begins.
- Use Change Initiate while required first-plan artifacts are incomplete.
- Update may be standalone or embedded in planning, execution, or review. An
  embedded Update retains its parent phase and authority.
- Update edits no implementation and grants no delivery authority.

For example, an execution discovery may require a planning edit. Execution
remains the lifecycle owner while embedded Update corrects only the plan;
Update cannot authorize the remaining delivery.

## Required inputs

- Read root `AGENTS.md`. When its managed kernel permits frame reuse, inherit
  the complete reliable frame without rereading
  [Governance](../../../.openspec-kit/GOVERNANCE.md); otherwise read that
  contract. If an input below contradicts the inherited frame, stop and read
  Governance before requalification or mutation.
- Read the [change-boundary](../../../.openspec-kit/standards/change-boundaries.md),
  [feedback and corrections](../../../.openspec-kit/standards/feedback-and-corrections.md),
  [operations](../../../.openspec-kit/standards/operations-and-handoffs.md),
  and applicable architecture, documentation, evidence, and project standards.
- Run `openspec status --change <name> --json`; read the complete plan, roadmap
  trace, relevant implementation, support records, evidence, and checkpoints.
- Determine whether execution has begun. Use `plan-review.md` before execution
  and `findings.md` plus `evidence.md` afterward.
- Resolve exact existing planning, record, validation, evidence-dependency, and
  checkpoint paths.
- Compose the installed `openspec-update-change` skill for schema status,
  artifact discovery, instructions, dependencies, and coherent revision of
  existing planning artifacts.

## Authority gate

- **Entry:** Input concerns one complete plan and may need assessment or
  correction.
- **Pass:** The target, lifecycle parent, protected plan meaning, correction
  class, roadmap fit, exact affected-surface set, paths, overlap, and authority
  are qualified.
- **Return:** Send incomplete planning to Change Initiate, strategy to Roadmap
  Develop, an independent outcome to a separate change, Feedback without
  correction authority to recommendation, and unresolved consequential choice
  to the owner.
- **Mutations while unresolved:** Read-only impact reconciliation and exact
  recommendation only.
- **Stop:** Do not enter or embed mutation until authority covers the exact
  reconciled planning result.

Standalone mutation reports `Phase: update`; embedded mutation reports its
parent phase and subordinate Update activity in the Governance declaration.

## Procedure

1. Apply the shared Feedback, Direction, protected-plan, impact, human
   judgment, record, and routing procedure.
2. Classify no change, within-plan correction, material plan change, strategic
   change, or independent outcome. Separately state whether intended result
   changes.
3. Verify only material claims needed to assess supplied independent-review
   output; do not repeat its open-ended critique.
4. Record the governing disposition separately from reviewer advice and form
   one exact recommendation with the complete affected-surface set.
5. For authorized correction, follow upstream OpenSpec Update: use its reported
   existing artifact paths and instructions, then revise every affected
   proposal, specification, design, task, documentation, evidence,
   acceptance, dependency, risk, record, and roadmap-trace surface coherently.
6. Preserve stable labels and unaffected decisions. Reconcile any added,
   removed, or materially changed Evidence and Acceptance claim explicitly.
7. If reconciliation exposes another material choice, effect, risk, outcome,
   path, or strategy decision outside authority, leave it unapplied and return
   for the exact route or owner decision.

## Permitted writes

- Edit only existing planning artifacts and the lifecycle-appropriate
  `plan-review.md`, `findings.md`, and `evidence.md` records named by the
  qualified affected-surface set.
- Upstream Update owns artifact mechanics; this wrapper owns authority,
  lifecycle identity, standards, records, validation, checkpoint, and return.
- Do not create missing schema artifacts, edit implementation, mutate roadmap
  strategy, authorize delivery, review or certify the correction, accept,
  complete, archive, push, or publish.

## Review and correction gate

- **Entry:** Assessment or authorized planning mutation has an exact affected-
  surface set.
- **Pass:** The plan is coherent, strict-valid, within the selected change and
  strategy, and current authority covers its return route.
- **Return:** No-change Feedback returns its recommendation; unresolved
  judgment returns to the owner; strategy and independent outcomes return to
  their owners; corrected work returns to the current planning, execution, or
  review parent.
- **Mutations while unresolved:** Only qualified planning and record paths.
- **Stop:** Stop before implementation or self-certification.

Update may run one independent-review round only when human Feedback initiated
the Update, the shared method warrants it, and no independent-review output was
supplied. Plan Review or Change Review findings never trigger another
reviewer.

## Validation and evidence

- Re-read the affected plan for outcome, protected meaning, roadmap fit,
  requirements, dependencies, documentation, validation, evidence, acceptance,
  delivery consequences, and risk.
- Run strict OpenSpec validation and focused checks over the exact affected-
  surface set.
- Record input source, disposition, authority, affected surfaces, revisions,
  validation, result, limitations, and return condition in the
  lifecycle-appropriate records.

## Checkpoint

- Apply the operations standard's exact-path checkpoint.
- Use `update:` followed by a target-bearing summary for a new Update
  checkpoint.
- Return the correction checkpoint and exact affected-surface set; report the
  commit SHA and remaining unrelated dirt.

## Stop and next action

- A complete pre-execution plan returns to its approval or execution-readiness
  gate.
- An embedded Update returns only to its current parent when applicable
  authority covers the corrected plan and remaining work.
- A plan-only Update stops at its validated checkpoint.
- Never perform delivery, review, acceptance, completion, archive, roadmap
  mutation, push, or publication. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
