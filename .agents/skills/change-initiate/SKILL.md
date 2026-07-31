---
name: change-initiate
description: Turn one authorized roadmap item or standalone outcome into a checkpointed apply-ready OpenSpec plan whose unchanged version can be approved by invoking execution.
---

# Initiate a change

## Eligibility

- Use this skill to create the first complete Apply-ready plan—complete,
  coherent, validated, and ready to implement—for exactly one bounded OpenSpec
  change.
- Use roadmap-driven mode for an approved roadmap item and change-driven mode
  only for an explicitly authorized standalone outcome.
- Continue only unfinished first-plan creation. Send an existing complete-plan
  edit to Change Update, implementation to Change Execute, and strategy to
  Roadmap Develop.
- End before implementation, delivery review, completion, archive, or another
  roadmap item.

## Required inputs

- Read root `AGENTS.md`. When its managed kernel permits frame reuse, inherit
  the complete reliable frame without rereading
  [Governance](../../../.openspec-kit/GOVERNANCE.md); otherwise read that
  contract. If an input below contradicts the inherited frame, stop and read
  Governance before requalification or mutation.
- Read the [change-boundary](../../../.openspec-kit/standards/change-boundaries.md),
  [roadmap](../../../.openspec-kit/standards/roadmaps.md),
  [operations](../../../.openspec-kit/standards/operations-and-handoffs.md),
  architecture, documentation, documentation-map, and testing/evidence
  standards.
- For an existing target, run `openspec status --change <name> --json` and read
  its artifacts, visible records, and checkpoints.
- Read the selected roadmap item and support material or exact standalone
  Direction; accepted specs and current behavior; project guidance; predecessor
  evidence; material active work; documentation entry points; and later
  boundaries the plan must enable without implementing.
- Resolve exact change-root, planning, documentation, support-record,
  validation, evidence-dependency, mechanical roadmap, and checkpoint paths.

## Authority gate

- **Entry:** One new outcome or unfinished first plan is named.
- **Pass:** The target has exact owner authority, one durable roadmap
  relationship or explicit standalone status, a sufficient change boundary,
  eligible roadmap state or exact early-planning authority, and separable
  allowed paths.
- **Return:** Route a complete plan to Change Update or Change Execute; route
  unresolved strategy to Roadmap Develop; request the exact missing standalone,
  early-planning, dependency, path, or owner authority.
- **Mutations while unresolved:** Read-only qualification only. Do not create
  or edit planning artifacts or roadmap state.
- **Stop:** Do not enter planning until the gate passes.

When it passes, emit the Governance state declaration with `Phase: planning`,
the lifecycle position or gate, exact approval, mode, target and roadmap item,
allowed paths, and trusted checkpoint. Apply only the roadmap standard's
authorized mechanical status and next-action changes. Planning permission
never implies execution permission.

## Procedure

1. Confirm one coherent outcome, present value, dependency closure,
   independent proof, safe delivery, roadmap fit, and compatibility with later
   boundaries.
2. Select and follow the installed upstream OpenSpec workflow using current
   `openspec status` and applicable `openspec instructions` output: Explore for
   unresolved consequential alternatives, Propose for a clear new change, New
   plus Continue when an artifact decision can change later artifacts, or
   Fast-forward when every remaining required artifact is clear. Follow
   upstream artifact order, templates, dependencies, and generated paths.
3. Keep related Questions read-only in the planning frame and treat Feedback
   received before the first complete plan as planning input. Reconcile
   possible settled consequential changes through the shared
   [feedback and correction method](../../../.openspec-kit/standards/feedback-and-corrections.md)
   across every affected plan surface.
4. Record requirements, scenarios, simplest design, boundaries, dependencies,
   risks, rollback, proof, roadmap trace or standalone status, and exact
   implementation write and evidence-dependency sets.
5. For each durable knowledge change, record audience and need, owning
   document, action, references, and proof. Put implementation,
   documentation, cleanup, validation, and evidence actions in `tasks.md`;
   keep review, acceptance, completion, archive, and roadmap transition out.
6. Add the proposal's stable Evidence and Acceptance Plan labels from the kit
   template. A stable label keeps the same numbered name through every later
   record. Leave observed results for `evidence.md` after execution begins.
7. Complete every Apply-required artifact and the readiness gate below.

## Permitted writes

- Write only the selected change's first planning artifacts, approved support
  record, approved mechanical selected-item roadmap fields, and exact
  initiation checkpoint paths.
- The selected upstream creation workflow owns first-artifact mechanics.
- After the first complete plan exists, every planning edit uses Change Update;
  Initiation does not reopen direct authorship.
- Do not edit implementation, create `evidence.md`, review delivery, accept,
  complete, archive, or begin another item.

## Review and correction gate

- **Entry:** Every Apply-required artifact is complete and coherent.
- **Pass:** Requirements, design, tasks, documentation plan, evidence and
  acceptance claims, roadmap trace, links, affected capabilities, dependencies,
  and risks are complete; strict validation passes; autonomous review is
  classified and its required or accepted round is resolved; no owner decision
  remains.
- **Return:** Correct an incomplete first plan through the selected upstream
  creation workflow. After first completeness, compose Change Update for every
  planning edit. Route strategy to Roadmap Develop and consequential unresolved
  choices to the owner.
- **Mutations while unresolved:** Planning paths only under current authority;
  an isolated reviewer remains read-only.
- **Stop:** Stop at missing required review, unresolved owner judgment,
  incomplete artifacts, unsafe overlap, or a strategically invalid plan.

Apply the shared
[independent-review method](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-result)
at most once for the first complete plan. Initiation owns classification,
review record, dispositions, authorized reconciliation, validation, readiness,
and checkpoint. Reviewer findings never trigger a second reviewer. A direct
Plan Review is a separate supporting request and does not reopen Initiation.

## Validation and evidence

- Run strict OpenSpec validation and focused architecture, documentation,
  evidence, link, roadmap-trace, and overlap checks.
- Confirm the plan protects settled consequential meaning and identifies every
  affected planning, implementation, documentation, validation, evidence,
  acceptance, dependency, and risk surface.
- Record the review classification, result, limitations, owner decisions, and
  current Apply-ready status in the approved planning record.

## Checkpoint

- Apply the operations standard's exact-path checkpoint.
- Use `initiate:` followed by a target-bearing summary.
- Present the complete plan, validation, review result, roadmap trace or
  standalone status, commit SHA, and remaining unrelated dirt.

## Stop and next action

- Stop at the Apply-ready checkpoint before implementation.
- The normal next action is separately invoked
  `change-execute <change>`. That invocation approves the current unchanged
  plan and execution scope.
- If the owner requests plan-only approval, record and checkpoint it and stop.
- Never invoke execution, review, completion, archive, successor work, push, or
  publication. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
