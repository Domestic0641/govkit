---
name: change-execute
description: Implement or resume one approved OpenSpec change through its complete Apply scope, evidence, and local checkpoint, then stop before independent review.
---

# Execute a change

Use this skill to start or resume implementation of exactly one complete
OpenSpec plan. It is roadmap-driven when the proposal durably traces an
approved roadmap item and change-driven only for an approved standalone
change. It ends after the execution checkpoint and never performs independent
review, acceptance, synchronization, archive, roadmap completion, push, or
publication.

The installed `openspec-apply-change` skill owns schema context discovery,
task progress, and the implementation loop. This skill adds only governed
qualification, approval, proportionate resume reconciliation, standards,
evidence, finding routing, checkpoint, and stop behavior.

## Check the target

Invocation permits read-only qualification before formal execution entry:

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, the
   [change-boundary](../../../.openspec-kit/standards/change-boundaries.md),
   [architecture](../../../.openspec-kit/standards/architecture-and-design.md),
   and [operations](../../../.openspec-kit/standards/operations-and-handoffs.md)
   standards.
2. Name exactly one change. Run `openspec status --change <name> --json` and
   `openspec instructions apply --change <name> --json`. Use any reported
   store id on follow-up commands.
3. Inspect the complete approved plan and checkpoint, proposal-owned roadmap
   relationship or standalone status, dependencies, Apply progress, visible
   findings and evidence, and starting Git branch, commit, index, worktree,
   untracked paths, and action-owned history.
4. Resolve every schema-reported context path and the exact implementation,
   documentation, validation, evidence, task-ledger, and checkpoint roots.
   Apply the operations standard's overlap check.
5. Classify the target:
   - a complete unchanged pending plan is eligible; this invocation supplies
     plan-and-execute approval;
   - an unchanged approved partial Apply is eligible to resume its remaining
     scope without reapproval;
   - complete Apply belongs in `change-review`;
   - changed planning belongs in `change-update`;
   - missing artifacts or dependencies return before entry; and
   - unsafe, ambiguous, or inseparably overlapping state returns with the
     applicable canonical stop.
6. For an eligible target, preserve execution approval in a visible
   change-local record, then emit the governance state block with
   `Phase: change execution`, exact approval evidence, mode, change and roadmap
   item, allowed paths, and starting checkpoint.

Repository state is evidence, not authority. Do not declare execution before
the target and write set pass these checks.

## Reconstruct only what is needed

For a fresh session over partial work, compare:

- the approved plan and approval checkpoint;
- upstream Apply progress and task ledger;
- relevant implementation and documentation;
- findings, evidence, and recorded limitations; and
- action-owned Git diffs and commits.

When they agree, resume remaining work directly. Do not run a full independent
review. When checked tasks conflict with implementation or evidence, ownership
is unclear, or material risk warrants stronger proof, use focused inspection
or the installed `openspec-verify-change` skill only far enough to establish a
trustworthy remaining scope. Correct a checkbox only from evidence.

## Compose upstream Apply

Invoke or follow the installed `openspec-apply-change` skill for the selected
change. Use its status result, schema-reported `contextFiles`, task progress,
dynamic instruction, and task loop; do not copy or replace them here. Read
every reported context file.

Apply the shared coding, architecture, testing/evidence, documentation, and
project-owned rules at their points of need. Complete all approved
implementation, documentation, cleanup, validation, evidence, and task-ledger
work while no canonical stop applies. Mark each task complete only when its
implementation and required proof exist.

Record the behavior exercised, command or observation, result, relevant path,
and limitation. Execution observations may support later acceptance but cannot
record formal acceptance before fresh review.

## Classify findings

Before choosing a route, classify each finding:

- fix an implementation defect against an adequate plan when the correction
  is already within the approved Apply scope;
- use `change-update` read-only qualification and exact proposal generation
  for a material plan defect;
- route roadmap strategy to `roadmap-develop`;
- keep an independent outcome in a separate change; and
- leave optional improvements outside this execution.

When new authority is needed, present one consolidated exact plan-only,
implementation-only, plan-and-execute, or plan-and-remediate proposal. Do not
silently stretch the task or require the owner to invoke each internal
proposal step manually.

## Validate, checkpoint, and stop

Run the narrowest risk-justified checks first and the plan's broader checks
where shared behavior warrants them. Re-read every action-owned path, run
strict OpenSpec validation and `git diff --check`, then use the operations
standard to stage and commit only the exact reviewed execution-owned set.
Report the commit SHA and remaining unrelated dirt.

Add execution approval, completed work, evidence, limitations, acceptance
status, and the stop-before-review result to the handoff. Continue until all
execution-owned work is complete or a canonical stop applies. The only normal
next action is a separately invoked fresh `change-review <change>`.

Use the canonical governance footer. Do not invoke review, completion,
archive, roadmap transition, successor work, push, or publication.
