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
   check its changed files and evidence dependencies.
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
   Apply the [roadmap
   standard](../../../.openspec-kit/standards/roadmaps.md#when-a-roadmap-item-may-start-and-what-happens-to-the-next-item)
   to decide whether the item may start normally, needs one obviously missed
   Ready-status update, or has exact approval for early planning. Route every
   ineligible or strategic case to `roadmap-develop`.

   Use this summary to apply that linked rule:

   - **When the item is `Ready` or `Active`:**
     - **Action:** Enter normal planning after the other target checks pass.
     - **Keep unchanged:** The existing objective, sequence, and dependencies.
   - **When a `Proposed` item has one obviously missed status update:**
     - **Action:** Make only the evidenced status update to `Ready` and the
       correction to the roadmap's recorded next action, then apply the normal
       checks.
     - **Keep unchanged:** The item outcome, sequence, dependencies, and
       the way its result will be proved.
   - **When a `Proposed` item has exact early-planning approval:**
     - **Action:** Plan only under that approval.
     - **Keep unchanged:** The `Proposed` status, the roadmap's recorded next
       action, and the requirement that dependencies be complete.
   - **When there is no roadmap relationship:**
     - **Action:** Proceed only with explicit standalone-change permission.
     - **Keep unchanged:** No roadmap is created.
   - **When strategy or eligibility is unresolved:**
     - **Action:** Return to `roadmap-develop`.
     - **Keep unchanged:** Planning does not begin.
5. Apply the operations standard's starting-state and overlap checks. The
   phase-specific changed files may include the change root; an approved
   mechanical roadmap link or status transition; approved support records; and
   necessary project documentation or evidence.
6. If the target is eligible, emit the shared state block from
   `.openspec-kit/GOVERNANCE.md` with `Phase: planning`, the exact
   invocation and approved artifacts, roadmap-driven or change-driven mode, the
   checked target, and the exact allowed paths. Then begin phase work.
7. Apply the selected roadmap case. A Ready item becomes Active; an Active item
   stays Active. If only an obviously missed Ready status or pointer needs
   correction, make that narrow edit before activation. Approved early
   planning leaves the item Proposed and the normal pointer unchanged and
   records its approval, unresolved dependency, and activation condition in
   the proposal. Include any roadmap edit in the checkpoint. Do not treat
   planning permission as execution or delivery authority.

The owner instruction selects this skill and allows the check; the checked
target and shared state block establish formal planning. Questions,
feedback, research, and read-only analysis inherit the same phase and scope
only while they directly concern this unfinished current planning session.

## Build durable planning context

For a roadmap item, confirm that it is Ready or Active, or that it passed one
of the roadmap standard's exact Proposed-target routes, and inspect, in this
order:

1. the canonical roadmap, the selected objective and item, its linked support
   material, intended outcome, real-use scenario, human acceptance,
   dependencies, boundaries, decisions, rejected paths, and revision triggers;
2. completed predecessor changes, their accepted specs, review findings,
   evidence, and lessons;
3. accepted specs, relevant repository behavior and guidance, documentation,
   Git history, and current constraints;
4. active or recent changes for material conflicts in outcomes, files they may change,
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

Follow the selected upstream schema's artifact instructions unchanged. Add the
governance-owned proposal fragment from
`.openspec-kit/templates/evidence-and-acceptance-plan.md`; do not fork the
upstream `spec-driven` schema solely to supply that section.

## Plan durable documentation

Apply the shared [documentation
standard](../../../.openspec-kit/standards/documentation.md) and
[default map](../../../.openspec-kit/standards/documentation-map.md). Begin
with the changed behavior and the people or agents who will need to understand
it. Read the project's documentation index or local map when one exists,
current entry points, likely primary documents, related guides and references,
and direct links or intentional summaries. Search more broadly only when
placement or affected relationships are unclear. Apply
[Assess documentation through three lenses](../../../.openspec-kit/standards/documentation.md#assess-documentation-through-three-lenses)
directly; do not invoke the standalone `manage-documentation` workflow inside
planning.

Put one complete documentation plan in `design.md` for a `spec-driven` change.
If another schema has no design artifact, use one existing planning artifact.
Use one linked support file inside the change only when the complete plan would
make that artifact hard to use.

Give every scope element an action or reasoned `NONE`. Put every non-`NONE`
action, its proof, and any necessary human acceptance in the apply-ready plan.
Create delivery tasks for the action and proof. The plan records the audience,
document containing the complete explanation, references, and intended result;
the task ledger is the sequence execution will follow.

Do not prewrite documentation, create an inventory, or add a local project map
when the default map is sufficient. Include a curated index update when the
change adds, moves, renames, or removes an important durable document. In a
project using the kit, plan changes to project-owned documentation and skills
while leaving installed kit-owned content unchanged as required by the
standard.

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
- contains the **Evidence and Acceptance Plan** from
  `.openspec-kit/templates/evidence-and-acceptance-plan.md`, with full stable
  `Automated Evidence <number>` and `Human Acceptance <number>` labels in
  readable sections for every obligation; a change with
  no useful hands-on action still names the human satisfaction decision;
- keeps `tasks.md` to implementation, required documentation, cleanup,
  validation, and evidence work, leaving review, acceptance, completion,
  archive, and roadmap transitions to their owning workflows;
- lists both the files or state implementation may change and the minimum
  evidence dependencies that concurrent work could invalidate, with safe
  sequencing and the affected checks to repeat;
- accounts for predecessor, current, and future context and fits one governed
  execution phase composed with upstream Apply; and
- has no contradictions, missing artifacts, stale links, unauthorized future
  scope, or uncovered acceptance, documentation, or proof obligation.

For a normally activated roadmap item, update the canonical roadmap next-action
pointer to `change-execute <selected-change>` when the plan becomes
apply-ready, in the same planning checkpoint. Apply the roadmap standard's
case-specific result for a missed Ready update or early planning.

Run strict OpenSpec validation and report the evidence and its limitations.
Apply the [testing and evidence
standard](../../../.openspec-kit/standards/testing-and-evidence.md) and route
durable knowledge through the shared documentation contract above.

## Independently challenge the completed plan

After incorporating initial owner feedback and completing the normal quality
gate, apply the shared [independent planning-review
method](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-plan).
Classify the current complete plan as `required`, `recommended`, or
`not needed` from its consequences, reversibility, uncertainty, architecture,
boundaries, decision cost, complexity, risk, and proof. Counts alone never
determine the result.

For `not needed`, record the reasons concisely in `design.md` or another
existing planning artifact and continue. For required review, or recommended
review when an isolated reviewer is available, construct the complete change
packet: proposal, design, delta specifications, tasks, accepted requirements
and standards, owner decisions, implementation and documentation write set,
evidence dependencies, relevant repository manifest, checkpoint, and explicit
non-goals. Select one context-isolated read-only reviewer and the proportional
advanced-model configuration from the shared standard.

The reviewer may perform only the packet's directly relevant read-only
investigation and targeted current primary-source research. It reports
evidenced findings and a verdict without editing. Initiation owns every
disposition, planning edit, validation, and readiness decision. Write
`plan-review.md` when review runs, is owner-requested, remains pending, is
declined, or is waived. Reconcile every accepted finding across all affected
artifacts, leave unresolved material findings blocking, then repeat strict
validation and the complete quality gate.

Owner feedback received before first review belongs in the initial packet.
After review, preserve the baseline for nonmaterial or exact correction-only
changes; the prior reviewer may verify only that exact correction. Use a newly
isolated focused review for consequential changed surfaces and full fresh
review for a fundamental reframe or interacting invalidations.

An explicit owner request to independently review a pending existing change
may invoke `change-initiate <change>` in a fresh task even when an earlier
classification was `not needed`. Inspect the checkpoint and perform the
read-only review under planning ownership. If initial planning is otherwise
terminal, route assessment-only review of the approved plan to
`change-update`.

If required review cannot obtain an isolated reviewer, checkpoint the
coherent plan with a pending `plan-review.md` and return the exact copyable
fresh-task prompt required by the shared standard. If recommended review is
unavailable, present the fresh-task route or proceeding without review and
record the owner's choice truthfully as completed review or declined
recommendation. Same-context self-review is never independent, and only the
governance override rule can waive required review.

## Feedback, execution approval, checkpoint, and stop

Present the complete plan and exact checkpoint paths for owner review. The owner
may continue giving feedback within unfinished planning; reconcile every
affected initial artifact and repeat the quality gate. At each safe
state-changing handoff, create the automatic local checkpoint required by the
operations standard so the latest coherent pending plan is durable. New
planning checkpoints use `initiate:` followed by a target-bearing summary.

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
