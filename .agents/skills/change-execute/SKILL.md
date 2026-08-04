---
name: change-execute
description: Implement or resume one approved OpenSpec change through complete delivery, evidence, checkpoint, and automatic Change Review handoff.
---

# Execute a change

## Eligibility

- Use this skill to implement or resume exactly one complete, stable,
  Plan-Reviewed OpenSpec plan.
- An exact owner invocation naming the complete unchanged pending plan supplies
  plan-and-execute approval only after this gate passes. Unchanged approved
  partial execution remains eligible for its remaining scope.
- Send changed planning to Change Update, incomplete planning to Change
  Initiate, strategy to Roadmap Develop, and completed delivery to Change
  Review.
- End execution after creating the provisional episode tip and automatic fresh
  Change Review handoff; never review or certify delivery itself.

## Required inputs

- Read root `AGENTS.md`; inherit a reliable frame or read full Governance when
  required.
- Read change-boundary, architecture, operations, coding, testing/evidence,
  documentation, documentation-map,
  [review-and-response](../../../.openspec-kit/standards/review-and-response.md),
  and applicable project standards.
- Run `openspec status --change <name> --json` and
  `openspec instructions apply --change <name> --json`; use any reported store
  id on follow-up commands.
- Read every schema-reported context file, stable Plan Review checkpoint,
  roadmap trace or standalone status, dependencies, Apply progress, tasks,
  findings, evidence, delivery, and action-owned history.
- Resolve implementation, documentation, cleanup, validation, evidence,
  task-ledger, checkpoint paths, and minimum evidence dependencies.
- Compose installed `openspec-apply-change` for schema context, progress,
  instructions, and the implementation loop.

## Authority gate

- **Entry:** One stable complete plan may enter or resume execution.
- **Pass:** The plan is unchanged, dependency-ready, approved by exact owner
  invocation or durable earlier authority, current progress is trustworthy,
  paths are separable, and overlap and safety checks pass.
- **Return:** Route changed planning, missing dependencies, ambiguous
  ownership, unsafe overlap, or missing authority to its owner.
- **Mutations while unresolved:** None.
- **Stop:** Do not declare execution or write evidence before the gate passes.

When it passes, emit the Governance declaration with `Phase: execution`, exact
authority, mode, change and roadmap item, approved paths, and checkpoint.
Record authority and scope in `evidence.md`.

## Procedure

1. For partial work, compare Apply progress, tasks, evidence, findings,
   delivery, and action-owned history only far enough to establish remaining
   scope. Never trust a checkbox without proof.
2. Follow upstream Apply's context, dynamic instruction, and task loop. Keep
   changes minimal and complete every approved implementation,
   documentation, cleanup, validation, evidence, and ledger action while no
   canonical stop applies.
3. Complete documentation in the same loop using its planned audience,
   owning document, action, references, and proof.
4. For every substantively new or rewritten documentation surface, run the
   documentation standard's fresh-reader check. Select the semantic
   `fresh-reader` profile through the shared configuration; retain the
   documentation-owned packet, rubric, timing, advisory boundary, and comment
   disposition. Record requested and actual settings, fallback, and
   limitations.
5. Record actual behavior, commands, observations, results, paths or commits,
   and limitations under every stable evidence and acceptance label.
6. Mark each task complete immediately after implementation and required proof
   exist. Keep review, acceptance, completion, archive, and roadmap results
   outside `tasks.md`.
7. After complete delivery, create one unpublished `execute:` provisional
   episode tip and freeze its immutable base, current tree, packet, target
   generation, evidence dependencies, and predecessor links. Hand that packet
   to one terminal fresh Change Review invocation.

## Permitted writes

- Write only approved implementation, documentation, cleanup,
  validation-support, task-ledger, `evidence.md`, conditional `findings.md`,
  and checkpoint paths.
- Use `findings.md` only for material owner input or an actionable execution
  finding needing durable assessment and routing.
- Do not create `acceptance.md`; edit accepted specs or roadmap state; change
  generated upstream skills; review or accept; synchronize, archive, push,
  publish, or deploy.

## Review and correction gate

- Apply the shared impact assessment to related input or exceptional delivery
  discoveries. Questions remain read-only and Feedback assessment-only.
- Apply a bounded implementation correction only when it preserves the stable
  plan and exact execution authority covers it. Use Change Update for every
  planning edit and resume only after automatic Plan Review returns a stable
  corrected plan with applicable authority.
- Preserve stable Feedback Item and Review Finding labels. Continue other safe
  in-scope work while one affected surface waits, unless the blocker is
  inseparable.
- Execution validates its mutations but never certifies review or launches an
  independent advisory reviewer. Its automatic handoff starts Change Review
  itself as the isolated lifecycle-review owner; that workflow launches no
  nested reviewer.

## Validation and impact return

- Run the narrowest risk-justified checks first and broader checks when shared
  behavior warrants them. Re-read every action-owned path against the plan and
  applicable standards. Run strict OpenSpec validation and `git diff --check`.
- Record every Automated Evidence observation honestly. Leave independent
  review and Human Acceptance pending for their workflows.
- Return the immutable episode base, current unpublished provisional tree,
  prior execution and review checkpoints, predecessor/successor links, exact
  changed delivery surfaces, directly affected context, invalidated and
  preserved proof and risk claims, limitations, and one justified identity:
  `bounded episode continuation`, `new-session fresh renewal required`, or
  `unbounded - requalification required`.

## Checkpoint

- Apply the operations standard's episode-atomic explicit-path checkpoint.
- Stage and inspect only exact execution-owned paths, confirm unrelated dirt
  is excluded, and create one unpublished `execute:` provisional tip with a
  target-bearing summary.
- Record episode id, delivery generation, session label, immutable base,
  provisional/final tree, message, and predecessor/successor links. Change
  Review may add only review records and safe checkpointing. The presiding
  main-agent context routes and applies any authorized consolidated
  remediation through Change Execute and performs every bounded recheck
  without resuming the isolated review owner.
- Before amendment verify expected `HEAD`, tree and parent, no publication ref
  or dependent commit, exact path scope, reliable base and dependencies,
  focused validation, and `git diff --check`. Preserve the `execute:` message;
  fail closed otherwise.
- Finalize one durable execution episode commit and report it with evidence,
  impact packet, links, limitations, and remaining dirt. Finalize before any
  cross-lifecycle correction or qualified stop; resumed delivery opens a
  linked successor and never amends the predecessor.

## Stop and next action

- After all execution-owned work is in the provisional tip, end execution and
  hand the frozen result and exact impact packet automatically to Change
  Review. First delivery and a new delivery generation use one terminal fresh
  invocation; a reliable bounded continuation returns to the presiding main-
  agent context without dispatching a reviewer.
- Stop earlier only for one named owner decision or a concrete safety, access,
  external-state, or inseparable-overlap blocker.
- Do not perform or certify review, acceptance, completion, archive, roadmap
  transition, successor work, push, or publication. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
