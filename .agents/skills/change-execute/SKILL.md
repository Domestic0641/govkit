---
name: change-execute
description: Implement or resume one approved OpenSpec change through its complete execution scope, evidence, and local checkpoint, then stop before independent review.
---

# Execute a change

## Eligibility

- Use this skill to implement or resume exactly one complete OpenSpec plan.
- An exact owner invocation naming a complete unchanged pending plan supplies
  plan-and-execute approval only after this skill's gate passes.
- Unchanged approved partial execution is eligible for its remaining scope
  without reapproval.
- Repository status or a pending plan alone never activates execution.
- Send changed planning to Change Update, completed delivery to Change Review,
  missing first-plan artifacts to Change Initiate, and strategy to Roadmap
  Develop.
- End before independent review, acceptance, synchronization, archive, roadmap
  completion, push, or publication.

## Required inputs

- Read root `AGENTS.md`. When its managed kernel permits frame reuse, inherit
  the complete reliable frame without rereading
  [Governance](../../../.openspec-kit/GOVERNANCE.md); otherwise read that
  contract. If an input below contradicts the inherited frame, stop and read
  Governance before requalification or mutation.
- Read the [change-boundary](../../../.openspec-kit/standards/change-boundaries.md),
  [architecture](../../../.openspec-kit/standards/architecture-and-design.md),
  [operations](../../../.openspec-kit/standards/operations-and-handoffs.md),
  coding, testing/evidence, documentation, documentation-map, and applicable
  project standards.
- Run `openspec status --change <name> --json` and
  `openspec instructions apply --change <name> --json`. Use any reported store
  id on follow-up commands.
- Read every schema-reported context file, the approved checkpoint and roadmap
  trace or standalone status, dependencies, Apply progress, tasks, findings,
  `evidence.md`, stable evidence and acceptance labels, relevant delivery, and
  action-owned Git history.
- Resolve exact implementation, documentation, cleanup, validation, evidence,
  task-ledger, and checkpoint paths plus minimum evidence dependencies.
- Compose the installed `openspec-apply-change` skill for schema context,
  progress, dynamic instructions, and the implementation loop.

## Authority gate

- **Entry:** One complete plan may enter or resume execution.
- **Pass:** The plan is unchanged, dependency-ready, approved by this
  exact owner invocation or a durable earlier execution approval, current
  progress is trustworthy, exact paths are separable, and overlap and safety
  checks pass.
- **Return:** Route changed planning, completed delivery, missing dependencies,
  ambiguous ownership, unsafe overlap, or missing authority to its named owner.
- **Mutations while unresolved:** None. Qualification and proportionate resume
  reconciliation remain read-only.
- **Stop:** Do not declare execution or write `evidence.md` until the gate
  passes.

When it passes, emit the Governance declaration with `Phase: execution`,
`Lifecycle position / gate: active execution`, exact approval, mode, change and
roadmap item, approved paths, and trusted checkpoint. Record that authority
and scope in `evidence.md`.

## Procedure

1. For partial work, compare the approved checkpoint, Apply progress, task
   ledger, relevant delivery and documentation, findings, evidence, and
   action-owned Git history only far enough to establish remaining scope. Use
   focused inspection or upstream Verify when they conflict; never trust or
   change a checkbox without evidence.
2. Follow upstream Apply's status, context paths, dynamic instruction, and task
   loop. Keep changes minimal and focused.
3. Complete every approved implementation, documentation, cleanup, validation,
   evidence, and task-ledger action while no canonical stop applies. A task
   group or routine checkpoint is not a stop.
4. Complete documentation in the same loop. Use each plan entry's audience,
   owning document, action, references, and proof; reconcile links, summaries,
   copies, and contradictions.
5. For every substantively new or rewritten documentation surface, run the
   documentation standard's
   [fresh-reader check](../../../.openspec-kit/standards/documentation.md#check-the-writing-as-a-new-reader)
   before validation. Use one context-isolated read-only subagent when
   available; otherwise record the labeled simulated-reader limitation.
6. Record actual behavior, commands or observations, results, relevant paths
   or commits, and limitations in `evidence.md` under the proposal's stable
   labels.
7. Mark each delivery task complete immediately after its implementation and
   required proof exist. Keep review, acceptance, completion, archive, and
   roadmap results outside `tasks.md`.

## Permitted writes

- Write only the approved implementation, documentation, cleanup,
  validation-support, task-ledger, `evidence.md`, conditional `findings.md`,
  and checkpoint paths.
- Use `findings.md` only for a material owner Feedback Item or actionable
  execution finding that needs durable assessment and routing.
- Do not create `acceptance.md`; edit accepted specifications or roadmap state;
  change generated upstream skills; perform independent review or acceptance;
  synchronize, archive, push, publish, or deploy.

## Review and correction gate

- **Entry:** Related owner input or an exceptional discovery may require a
  correction during unfinished execution.
- **Pass:** A clear correction aligns delivery to unchanged protected plan
  meaning, adds no material consequence, and current execution scope,
  authority, overlap, and safety cover it.
- **Return:** Keep Questions read-only and Feedback assessment-only in the
  execution frame. Reconcile a possible material plan change read-only and
  embed Change Update for every planning edit. Route strategy, independent
  outcomes, and unresolved owner choices to their owners.
- **Mutations while unresolved:** Continue every other safe in-scope execution
  action; leave affected surfaces unchanged. A qualified embedded Update may
  edit only its exact planning and record paths.
- **Stop:** Stop affected mutation until a coherent correction checkpoint and
  affected-surface set return and applicable authority covers the corrected
  plan and remaining delivery.

Apply the shared
[feedback and correction rules](../../../.openspec-kit/standards/feedback-and-corrections.md).
Preserve every stable Feedback Item or Review Finding label. Ordinary Apply
progress is evidence, not a governed finding. After completed execution,
assessment-only Feedback belongs to Change Review. A later separately invoked
Change Review verifies remediation; execution never certifies itself or
launches an independent reviewer.

## Validation and evidence

- Run the narrowest risk-justified checks first and the plan's broader checks
  when shared behavior warrants them.
- Re-read every action-owned path and compare the complete result with the
  proposal, delta requirements, design, tasks, documentation plan, roadmap
  trace, and applicable standards.
- Record automated observations honestly. Leave planned independent review and
  Human Acceptance labels pending until their later workflows.
- Run strict OpenSpec validation and `git diff --check`.

## Checkpoint

- Apply the operations standard's explicit-path checkpoint.
- Stage and inspect only the exact reviewed execution-owned set.
- Use `execute:` followed by a target-bearing summary.
- Record and report the commit SHA, evidence, limitations, and remaining
  unrelated dirt.

## Stop and next action

- Stop only when all execution-owned work is checkpointed, one named owner
  decision remains, or a concrete safety, access, external-state, or
  inseparable-overlap blocker prevents further safe in-scope progress.
- The one normal next action after completed execution is separately invoked
  `change-review <change>`.
- Do not invoke review, completion, archive, roadmap transition, successor
  work, push, or publication. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
