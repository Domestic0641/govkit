---
name: change-execute
description: Implement or resume one approved OpenSpec change through its complete execution scope, evidence, and local checkpoint, then stop before independent review.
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
evidence, exceptional-discovery routing, checkpoint, and stop behavior.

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
   findings and `evidence.md`, the proposal's stable evidence and acceptance
   IDs, and starting Git branch, commit, index, worktree, untracked paths, and
   action-owned history.
4. Resolve every schema-reported context path and the exact implementation,
   documentation, validation, evidence, task-ledger, and checkpoint roots.
   Apply the operations standard's overlap check.
5. Classify the target:
   - a complete unchanged pending plan is eligible; this invocation supplies
     plan-and-execute approval;
   - unchanged approved partial execution is eligible to resume its remaining
     scope without reapproval;
   - completed execution belongs in `change-review`;
   - changed planning belongs in `change-update`;
   - missing artifacts or dependencies return before entry; and
   - unsafe, ambiguous, or inseparably overlapping state returns with the
     applicable canonical stop.
6. For an eligible target, emit the governance state block with
   `Phase: execution`, exact approval evidence, mode, change and roadmap
   item, allowed paths, and starting checkpoint, then preserve that approval
   and scope in the change's `evidence.md`.

Repository state is evidence, not authority. Do not declare execution before
the target, changed files, and evidence dependencies pass these checks.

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
work as far as safely possible while no canonical stop applies. A task group,
routine checkpoint, or uncertainty resolvable through authorized inspection
is not a stop. If a concrete blocker affects only part of the scope, complete
every other safe in-scope action before returning control. Mark each task
complete only when its implementation and required proof exist.

Record the behavior exercised, command or observation, result, relevant path,
commit when relevant, and limitation in `evidence.md`, keyed to the proposal's
stable IDs. Create the file when execution begins. Keep planned review, human
acceptance, completion, archive, and roadmap results distinct from completed
execution evidence; do not create `acceptance.md` or add that later work to
`tasks.md`. Execution observations may support later acceptance but cannot
record formal acceptance before fresh review.

## Complete documentation tasks in the normal task loop

Initiation has already put every planned documentation action and its proof in
the task ledger. Complete those tasks alongside implementation, validation,
and cleanup; do not wait for a separate documentation pass.

For each documentation task, read its matching plan entry to confirm the
intended reader, document containing the complete explanation, references to
update, and proof. Apply the
shared [documentation
standard](../../../.openspec-kit/standards/documentation.md), [default
map](../../../.openspec-kit/standards/documentation-map.md), and local project
index or map when one exists. Check the plan against the actual implementation,
update affected indexes, links, summaries, or copies, remove contradictory
guidance, and record the result in `evidence.md`.

For every substantively new or rewritten documentation surface, complete the
standard's
[fresh-reader check](../../../.openspec-kit/standards/documentation.md#check-the-writing-as-a-new-reader)
after writing and before validation. Use one context-isolated read-only
subagent when available; otherwise use the standard's labeled simulated-reader
fallback and record its limitation. Apply every useful comment that remains
within the approved result. Repeat the reader check if the correction
substantively rewrites the surface. Route a comment that would expand
behavior, permissions, architecture, workflow, or another approved boundary
through the correction rules below instead of applying it as an editorial
change. The governing agent, not the reader, remains responsible for approved
intent and requirements. Record the observation and disposition in
`evidence.md`. A small
mechanical change such as an unambiguous link or typo correction does not
require a reader observation. The reader check does not replace the later
independent review.

Documentation discoveries use the same correction rules as every other task in
the next section. For example, improving wording in the planned document is an
execution detail; discovering that another document should own the instruction
is a false plan assumption and requires the applicable Update route.

## Handle exceptional execution discoveries

Upstream Apply does not produce a governed finding set. Record ordinary task
progress, implementation observations, and proof as execution evidence.
Correction routing applies only when implementation exposes an exceptional
discovery: a defect, false plan assumption, unforeseen barrier, new
consequence, or genuine blocker.

Apply the shared
[feedback and correction rules](../../../.openspec-kit/standards/feedback-and-corrections.md)
when owner input or a finding concerns executing or executed work. Feedback
received during active execution remains with the execution parent: assess it
read-only against the plan and current delivery, and embed read-only
`change-update` qualification only when planning may need to change. After
execution completes, feedback that asks for assessment belongs to
`change-review`. Clear direction supplies bounded correction authority, and
ambiguous material input is clarified before mutation.

Preserve every durable `Feedback Item <number>` or `Review Finding <number>`
label through findings, tasks, and evidence. A genuine blocker leaves the
affected surface unchanged until resolved.

Before choosing a route, classify each exceptional discovery:

- send an implementation-only correction within existing intent directly
  through execution when it aligns delivery to an adequate unchanged plan;
- use embedded `change-update` for every required planning-artifact edit,
  retain execution as the parent phase, and resume only when authority covers
  the corrected plan and remaining delivery;
- use `change-update` before execution when a substantive change of intent is
  authorized, then align delivery to the revised result;
- use `change-update` read-only qualification and exact proposal generation
  when a consequential within-intent approach change or substantive intent
  change exceeds existing authority;
- route roadmap strategy to `roadmap-develop`;
- keep an independent outcome in a separate change; and
- leave optional improvements outside this execution.

A later independently invoked `change-review` verifies remediated delivery as
a separate lifecycle action. It is not recursive plan review, and execution
does not launch another independent plan reviewer.

Adding, removing, or materially changing a claim in the proposal's Evidence
and Acceptance Plan requires explicit plan reconciliation while preserving
stable IDs for unchanged claims.

When new authority is needed under the change-boundary standard, present one
consolidated exact plan-only, implementation-only, plan-and-execute, or
plan-and-remediate proposal. Do not
silently stretch the task or require the owner to invoke each internal
proposal step manually.

## Validate, checkpoint, and stop

Run the narrowest risk-justified checks first and the plan's broader checks
where shared behavior warrants them. Re-read every action-owned path, run
strict OpenSpec validation and `git diff --check`, then use the operations
standard to stage and commit only the exact reviewed execution-owned set.
New execution checkpoints use `execute:` followed by a target-bearing summary.
Report the commit SHA and remaining unrelated dirt.

Add execution approval, completed work, evidence, limitations, acceptance
status, and the stop-before-review result to the handoff. Continue until all
execution-owned work is complete, a named owner decision is required, or a
genuine safety, access, external-state, or inseparable-work blocker prevents
further safe in-scope progress. Do not stop arbitrarily. The only normal next
action after completed execution is a separately invoked fresh
`change-review <change>`.

Use the canonical governance footer. Do not invoke review, completion,
archive, roadmap transition, successor work, push, or publication.
