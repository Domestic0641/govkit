---
name: change-initiate
description: Turn one authorized roadmap item or standalone outcome into a checkpointed apply-ready OpenSpec plan whose unchanged version can be approved by invoking execution.
---

# Initiate a change

Use this primary planning skill to create the first complete, Apply-ready plan
for exactly one bounded OpenSpec change. It is roadmap-driven for an approved
roadmap item and change-driven only for an explicitly authorized standalone
outcome. It never implements, reviews delivery, completes, archives, or starts
another item.

The installed OpenSpec planning skills own exploration and schema artifact
mechanics. This wrapper adds target and roadmap qualification, planning
authority, project standards, proportional independent review, validation,
checkpoint, and handoff.

## Check the target

Before entering planning:

- Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, and the
  [change-boundary](../../../.openspec-kit/standards/change-boundaries.md),
  [roadmap](../../../.openspec-kit/standards/roadmaps.md), and
  [operations](../../../.openspec-kit/standards/operations-and-handoffs.md)
  standards.
- Determine whether the request concerns a new outcome or unfinished creation
  of the first complete plan. For an existing change, inspect
  `openspec status --change <name> --json`, its artifacts, records, and
  checkpoints.
- If a complete Apply-ready plan already exists, route every planning-artifact
  edit to `change-update`, implementation to `change-execute`, and read-only
  questions to prompt-driven work. Conversation continuity does not reopen
  Initiation.
- Establish one durable roadmap relationship or exact standalone permission.
  Apply the roadmap standard to Ready, Active, missed-status, approved
  early-planning, dependency, sequence, and strategy cases. Route unresolved
  strategy to `roadmap-develop`.
- Resolve the exact change-root, approved roadmap paths when applicable,
  documentation, support-record, validation, and checkpoint paths. Apply the
  operations overlap check.
- When eligible, emit the governance state declaration with
  `Phase: planning`, exact approval evidence, mode, target, roadmap item,
  allowed paths, and starting checkpoint.

For a normally starting roadmap item, make only the roadmap status and
next-action changes authorized by the roadmap standard. Early planning leaves
the item Proposed. Planning permission never implies execution permission.

## Build the first complete plan

Inspect only the context needed to plan the outcome:

- the selected roadmap item and support material, or standalone intent;
- accepted specifications and current repository behavior;
- applicable project guidance and durable documentation;
- predecessor evidence and findings;
- active work that can affect outcome, files, decisions, proof, or safe
  delivery; and
- later boundaries the change must enable without pre-implementing.

Confirm one coherent outcome, present value, dependency closure, independent
proof, safe delivery, and compatibility with the authorized strategy.

Select and explicitly follow installed upstream skills:

- use `openspec-explore` only when unresolved alternatives, unfamiliar facts,
  or consequential architecture, security, data, API, migration, external, or
  owner choices can change the plan;
- use `openspec-propose` by default for a clear new change;
- use `openspec-new-change` plus `openspec-continue-change` when an artifact
  decision can materially change later artifacts; or
- use `openspec-ff-change` when every remaining Apply-required artifact is
  already clear.

Use `openspec status` and the applicable `openspec instructions` output.
Follow upstream artifact order, templates, dependencies, and generated paths
instead of copying those mechanics into this wrapper. Upstream Explore remains
read-only; the selected creation workflow owns the first schema artifacts.

Initial owner input received before the first complete plan exists is ordinary
planning input. Reconcile it through the selected upstream creation workflow.
Once every required artifact is complete, any later planning-artifact edit,
including feedback in the same session, uses Governance Kit
`change-update` and upstream `openspec-update-change`.

## Plan documentation and evidence

Apply the shared
[documentation](../../../.openspec-kit/standards/documentation.md),
[documentation map](../../../.openspec-kit/standards/documentation-map.md),
[architecture](../../../.openspec-kit/standards/architecture-and-design.md),
and
[testing and evidence](../../../.openspec-kit/standards/testing-and-evidence.md)
standards.

For each durable knowledge change, record its audience and need, owning
document and location, action, references, and proof in `design.md` or the
schema's existing planning artifact. Put every implementation,
documentation, cleanup, validation, and evidence action in `tasks.md`. Keep
review, acceptance, completion, archive, and roadmap transition out of the
delivery ledger.

Include the proposal's stable **Evidence and Acceptance Plan** labels from the
kit template. Name the exact implementation write set and minimum evidence
dependencies.

## Complete the Apply-readiness gate

Before independent review or owner handoff, confirm:

- every schema-required artifact is complete and coherent;
- requirements and scenarios cover the authorized outcome;
- the design is the simplest credible approach and records important
  boundaries, dependencies, risks, rollback, and proof;
- implementation and documentation tasks close every planned obligation;
- stable automated-evidence and human-acceptance claims are complete;
- roadmap trace or standalone status is explicit;
- links, affected capability set, and evidence dependencies are accurate; and
- strict OpenSpec validation passes.

Do not begin implementation.

## Run at most one internal independent review

Apply the shared
[independent-review method](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-result)
after the first complete plan passes its quality gate.

Initiation owns autonomous classification, the review record, governing
dispositions, owner decisions, authorized reconciliation, validation,
readiness, and checkpoint. It may run at most one internal independent-review
round. Reviewer findings never trigger another reviewer.

Use the shared
[feedback and correction rules](../../../.openspec-kit/standards/feedback-and-corrections.md)
to assess the advisory output. Resolve factual or rule-determined items,
request owner judgment only when the shared test is met, and apply only
authorized corrections. If reconciliation edits complete planning artifacts,
compose `change-update`; Initiation retains the planning phase and
Apply-readiness boundary.

When required isolation is unavailable, checkpoint the coherent plan and
pending `plan-review.md`, then provide the same packet for manual independent
review in a fresh task. Resume after verifying the returned packet. Only an
exact governance override can waive required review.

A separately invoked `plan-review` is a direct supporting workflow. It does
not reopen Initiation.

## Checkpoint and stop before execution

Present the complete plan and exact checkpoint for owner inspection. Create
the operations standard's explicit-path local checkpoint using `initiate:`
followed by a target-bearing summary.

The normal next action is `change-execute <change>`. Invoking it approves the
current unchanged plan and execution scope. If the owner explicitly requests
plan-only approval, record and checkpoint that decision and stop.

Report the plan, roadmap trace or standalone status, review result and
limitations, validation, commit SHA, and remaining dirt. Use the canonical
footer. Never invoke execution, review, completion, archive, or successor work
automatically.
