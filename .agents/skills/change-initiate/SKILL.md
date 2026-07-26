---
name: change-initiate
description: Turn one authorized roadmap item or standalone outcome into a checkpointed apply-ready OpenSpec plan whose unchanged version can be approved by invoking execution.
---

# Initiate a change

Use this primary planning skill to create exactly one bounded, apply-ready
OpenSpec change. It is roadmap-driven for an approved roadmap item or a change
traced to one. It is change-driven only for an explicitly approved standalone
outcome. Do not use it to implement, review, complete, archive, or
automatically begin another item.

## Check the target

Invocation allows read-only checks before formal planning:

1. Read root `AGENTS.md` and `.openspec-kit/GOVERNANCE.md`. Use the
   [change-boundary](../../../.openspec-kit/standards/change-boundaries.md)
   standard to classify the target and the [operations
   standard](../../../.openspec-kit/standards/operations-and-handoffs.md) to
   check its write set.
2. Determine whether the request concerns a new outcome or unfinished planning
   for an existing change. For an existing change, inspect `openspec status`
   and its durable artifacts and approval record.
3. Continue planning only for unfinished initial planning or the exact
   approval it requested. If planning already completed:
   - route a material planning revision to `change-update`;
   - route implementation to `change-execute`; and
   - answer a read-only question as prompt-driven without entering planning.
4. Establish the exact roadmap objective and item or explicit standalone
   permission. A roadmap relationship must be durable; repository status or the
   mere existence of a roadmap is not enough. Resolve ambiguity before entry.
   A Ready or Active target follows normal qualification. A requested Proposed
   target is eligible for bounded recovery only when accepted and archived
   predecessor evidence plus the current roadmap prove it is the sole declared
   successor, every dependency is Done, no owner gate or material conflict
   blocks readiness, and its stale status or next-action pointer is the only
   inconsistency. Reject arbitrary Proposed targets and multiple credible
   successors.
   When an incomplete predecessor is the only readiness gate, early planning
   is eligible only with exact owner approval naming the target, dependency,
   reason, planning-only effect, and later activation condition. Otherwise
   request the missing approval. Route other unmet gates, contradictory
   evidence, material conflicts, and any objective, sequence, dependency,
   boundary, proof, or acceptance strategy change to `roadmap-develop`.
5. Apply the operations standard's starting-state and overlap checks. The
   phase-specific write set may include the change root; an approved mechanical
   roadmap link or status transition; approved support records; and necessary
   project documentation or evidence.
6. If the target is eligible, emit the shared state block from
   `.openspec-kit/GOVERNANCE.md` with `Phase: planning`, the exact
   invocation and approved artifacts, roadmap-driven or change-driven mode, the
   checked target, and the exact allowed paths. Then begin phase work.
7. For normal roadmap-driven planning, mechanically move the selected
   eligible item from Ready to Active immediately after phase entry and include
   that roadmap path in the automatic checkpoint. For a qualified recovery,
   declare the roadmap path, first repair only the selected target to Ready and
   correct its pointer to `change-initiate <selected-change>`, then perform the
   normal Ready-to-Active transition. An already Active item remains Active.
   An exactly approved early-planning exception leaves the item Proposed and
   the normal next-action pointer unchanged; record the approval, unresolved
   dependency, and later activation condition in the proposal. Do not treat
   planning permission as execution or delivery authority.

The owner instruction selects this skill and allows the check; the checked
target and shared state block establish formal planning. Questions,
feedback, research, and read-only analysis inherit the same phase and scope
only while they directly concern this unfinished current planning session.

## Build durable planning context

For a roadmap item, confirm that it is Ready or Active, or that it passed one
of the exact Proposed-target routes above, and inspect, in this order:

1. the canonical roadmap, the selected objective and item, its linked support
   material, intended outcome, real-use scenario, human acceptance,
   dependencies, boundaries, decisions, rejected paths, and revision triggers;
2. completed predecessor changes, their accepted specs, review findings,
   evidence, and lessons;
3. accepted specs, relevant repository behavior and guidance, documentation,
   Git history, and current constraints;
4. active or recent changes for material conflicts in outcomes, write sets,
   decisions, proof, dependencies, or safe delivery; and
5. later roadmap items that this change must enable without pre-implementing.

Verify that the intended change advances the objective, closes the declared
dependencies, preserves applicable decisions, has standalone present value,
and remains bounded from later work. If the objective, selected item, outcome,
sequence, boundary, or proof is materially inaccurate, stop and recommend
`roadmap-develop`; do not silently rewrite roadmap strategy.

Apply the [roadmap standard](../../../.openspec-kit/standards/roadmaps.md),
[architecture](../../../.openspec-kit/standards/architecture-and-design.md),
and [research](../../../.openspec-kit/standards/research-and-decisions.md)
rules while building this context.

When no corresponding roadmap item exists, explain the missing strategic
relationship. Recommend `roadmap-develop` first if the work advances or may
alter an existing objective. Proceed as `Roadmap: None — change-driven` only
with explicit owner permission, grounded in project instructions, accepted
specs, repository behavior, documentation, relevant history, active changes,
and other applicable repository evidence. Do not invent or edit a roadmap for
a standalone change.

## Select the upstream planning route

Use the installed current OpenSpec CLI and official primary documentation only
when their behavior can affect this action. Query `openspec status` and the
relevant `openspec instructions` command; follow their resolved artifact
dependencies and instructions rather than copying version-sensitive mechanics.
Apply the architecture standard's upstream-composition rule and preserve a
responsibility map for any governed workflow this plan wraps.

Make two independent decisions:

1. Use upstream Explore only when material uncertainty can change the plan:
   multiple credible architectures, expensive-to-reverse security, data, API,
   or migration choices, unfamiliar external behavior, or consequential owner
   preferences. Explore creates no planning artifact. Once it resolves the
   uncertainty, reassess the generation route.
2. For a clear new change, use upstream Propose by default. Use New plus
   Continue only when reviewing an artifact can materially change downstream
   artifacts, such as a capability boundary, security, migration, data,
   public-API, or custom-schema decision. Use Fast-forward for a scaffold or
   partial plan when every remaining apply-required artifact is clear.

Every route reads completed dependencies, creates every artifact required for
Apply, and ends with the same full-plan review. Continue within this one
authorized action; do not return control merely because one artifact is ready.
Reconcile owner feedback directly across all affected initial artifacts and
repeat the quality gate. Do not invoke `change-update` for initial planning
feedback.

## Complete and assess the plan

Review every completed artifact in dependency-aware order. A roadmap-driven
proposal must link the canonical roadmap and support material and preserve the
objective, item, intended outcome, primary real-use scenario, human acceptance,
dependencies and past context, future integration boundary, and non-goals. A
standalone proposal must state `Roadmap: None — change-driven`.

Before presenting the pending plan, verify that it:

- matches the roadmap item or standalone intent and produces one feasible,
  coherent, independently valuable outcome with dependency closure and safe
  delivery;
- has scenario-backed requirements, the simplest credible design, mapped
  implementation and documentation tasks, risk-driven validation, and an
  honest real-use scenario with facts for human acceptance;
- accounts for predecessor, current, and future context and fits one governed
  execution phase composed with upstream Apply; and
- has no contradictions, missing artifacts, stale links, unauthorized future
  scope, or uncovered acceptance, documentation, or proof obligation.

For a normally activated roadmap item, update the canonical roadmap next-action
pointer to `change-execute <selected-change>` when the plan becomes
apply-ready, in the same planning checkpoint. A recovery must therefore leave
only the selected item Active and the apply-ready execution pointer. An
early-planning exception keeps the item Proposed, preserves the ordinary
pointer, and records the unresolved dependency as an execution qualification
gate.

Run strict OpenSpec validation and report the evidence and its limitations.
Apply the [testing and evidence
standard](../../../.openspec-kit/standards/testing-and-evidence.md) and route
durable knowledge through the [documentation
standard](../../../.openspec-kit/standards/documentation.md) and
[map](../../../.openspec-kit/standards/documentation-map.md).

## Feedback, execution approval, checkpoint, and stop

Present the complete plan and exact checkpoint paths for owner review. The owner
may continue giving feedback within unfinished planning; reconcile every
affected initial artifact and repeat the quality gate. At each safe
state-changing handoff, create the automatic local checkpoint required by the
operations standard so the latest coherent pending plan is durable.

The normal next action for a satisfactory plan is
`change-execute <change>`. Its explicit invocation constitutes
plan-and-execute approval of the current complete, unchanged pending plan; no
separate `approved` response is required. The execution skill must identify
the checkpointed plan, record approval durably, perform any separately
authorized mechanical planning or roadmap transition, create that planning
checkpoint, and continue through Apply without another routine approval.

If the owner instead explicitly requests plan-only approval, record the
decision durably, create the automatic planning checkpoint, and stop before
Apply. Do not reshape roadmap strategy, activate a later item, or begin
implementation. After plan-only approval or entry into execution, planning is
terminal for this selected change.

At handoff, add the plan, roadmap trace, approval status, and stop-before-Apply
result to the operations standard's checkpoint and report.

End with either pending feedback, a separately requested plan-only approval, or
a recommendation to invoke `change-execute <change>`. Never invoke execution,
review, completion, archive, or successor planning automatically. Use the
canonical governance footer. A redirect made during the target check reports
`Phase: None` because planning was not entered.
