---
name: change-initiate
description: Turn one authorized roadmap item or standalone outcome into a checkpointed first complete OpenSpec plan, then hand it automatically to fresh Plan Review.
---

# Initiate a change

## Eligibility

- Use this skill to create the first complete Apply-ready plan for exactly one
  bounded roadmap item or authorized standalone outcome.
- Continue only while first-plan creation is unfinished. Send every edit to an
  existing complete plan to Change Update, implementation to Change Execute,
  and strategy to Roadmap Develop.
- End after checkpoint and automatic handoff to Plan Review; do not review,
  reopen authorship, invite execution, or implement.

## Required inputs

- Read root `AGENTS.md`; inherit a reliable frame or read full
  [Governance](../../../.openspec-kit/GOVERNANCE.md) when required.
- Read the change-boundary, roadmap, operations, architecture, documentation,
  documentation-map, testing/evidence,
  [review-and-response](../../../.openspec-kit/standards/review-and-response.md),
  and applicable project standards.
- For an existing target, run `openspec status --change <name> --json` and read
  its artifacts, records, and checkpoints.
- Read the roadmap item and support material or exact standalone Direction,
  accepted specs and current behavior, dependencies, predecessor evidence,
  active overlap, documentation entry points, and later boundaries.
- Resolve exact change-root, planning, documentation, validation,
  evidence-dependency, mechanical-roadmap, and checkpoint paths.

## Authority gate

- **Entry:** One new outcome or unfinished first plan is named.
- **Pass:** Exact planning authority, roadmap relationship or standalone
  status, sufficient boundary, dependency state, paths, overlap, and safety
  are qualified.
- **Return:** Send a complete plan to Change Update or Plan Review, strategy to
  Roadmap Develop, and missing authority or dependency to the owner.
- **Mutations while unresolved:** None.
- **Stop:** Do not enter planning before the gate passes.

When it passes, emit the Governance declaration with `Phase: planning`, exact
authority, mode, target and roadmap item, approved paths, and checkpoint.
Planning permission never implies execution permission.

## Procedure

1. Confirm one coherent outcome, present value, dependency closure,
   independent proof, safe delivery, roadmap fit, and compatible later
   boundaries.
2. Select and follow the installed upstream OpenSpec creation workflow using
   current status and instructions. Upstream owns artifact mechanics.
3. Keep Questions read-only. Treat Feedback before first completeness as
   planning input and apply the shared impact assessment when settled meaning
   may change.
4. Record requirements, scenarios, simplest design, boundaries, dependencies,
   risks, rollback, roadmap trace or standalone status, documentation plan,
   exact implementation writes, and evidence dependencies.
5. Put implementation, documentation, cleanup, validation, and evidence work
   in `tasks.md`; keep review, acceptance, completion, archive, and roadmap
   transition out.
6. Add stable Automated Evidence and Human Acceptance labels from the kit
   template. Leave observed results for execution evidence.
7. Complete every Apply-required artifact, validate, freeze the first complete
   plan and packet dependencies, create one unpublished `initiate:`
   provisional episode tip, and hand its immutable base and current tree
   automatically to fresh Plan Review.

## Permitted writes

- Write only first planning artifacts, approved support records, authorized
  mechanical selected-item roadmap fields, and exact initiation checkpoint
  paths.
- Once the first complete plan exists, Initiation is terminal; every later
  planning edit uses Change Update.
- Do not create execution evidence, edit implementation, review or disposition
  the plan, accept, complete, archive, push, or publish.

## Review and correction gate

- **Entry:** Every Apply-required artifact is complete and coherent.
- **Pass:** The plan, roadmap trace, documentation, proof, dependencies, risks,
  links, and affected capabilities are complete and strict-valid; no owner
  decision remains.
- **Return:** Correct incomplete first-plan material through the selected
  upstream workflow. After first completeness route all edits to Change
  Update; route strategy to Roadmap Develop.
- **Mutations while unresolved:** First-plan paths only under planning
  authority.
- **Stop:** Stop for missing artifacts, authority, unsafe overlap, unresolved
  judgment, or a strategically invalid plan.

Initiation does not select a reviewer, choose review rigor, disposition
findings, or mutate plan meaning after handoff. Fresh Plan Review is one
terminal isolated invocation that owns both stages and its record without a
nested reviewer. The presiding main-agent context performs any authorized
same-owner bounded correction and recheck. A correction that requires Change
Update first finalizes the Initiation episode and opens a linked `update:`
successor.

## Validation and evidence

- Run strict OpenSpec validation and focused architecture, documentation,
  evidence, link, roadmap-trace, and overlap checks.
- Confirm the plan identifies every affected planning, implementation,
  documentation, validation, evidence, acceptance, dependency, and risk
  surface.
- Record the frozen checkpoint and packet dependencies for Plan Review.

## Checkpoint

- Apply the operations standard's episode-atomic explicit-path checkpoint.
- Stage only initiation-owned paths, inspect the staged diff, and create the
  unpublished `initiate:` tip with a target-bearing summary.
- Record episode id, first-plan generation, session label, immutable base,
  current and final tree, message, and predecessor/successor links. Permit
  amendment only while the tip remains unpublished, dependency-free,
  scope-clean `HEAD` with reliable base and passing validation.
- Finalize one durable Initiation episode commit containing the first plan,
  Plan Review record, and any permitted same-owner correction. Report the
  plan, validation, roadmap trace, final commit, links, and unrelated dirt. A
  correction requiring Change Update finalizes this episode and opens the
  linked `update:` successor.

## Stop and next action

- After checkpoint, end Initiation and hand the frozen first plan
  automatically to fresh Plan Review.
- Plan Review returns a stable plan or exact correction/decision boundary; it
  does not authorize execution.
- Never invoke execution, delivery review, completion, archive, successor
  work, push, or publication. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
