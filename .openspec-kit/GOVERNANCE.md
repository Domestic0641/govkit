# Governance contract

This file is the canonical front-door contract for governed state, authority,
action boundaries, continuation, safety, stops, and transitions. Skills define
particular workflows. Linked standards own reusable quality and operational
procedure used by more than one action context.

## Establish governed state and mode

Every response and action is attributable to one governed state. Establish it
from the current request and conversation in this order:

1. **Direct continuation:** continue a current unfinished phase only when the
   request directly concerns it or supplies its identified approval, decision,
   or blocker.
2. **Wrapper qualification:** otherwise, when the request invokes a governed
   wrapper, let that wrapper use read-only inspection to identify its exact
   target, eligibility, approval evidence, roadmap relationship, and allowed
   scope. Enter the phase only after qualification.
3. **Prompt-driven fallback:** otherwise use prompt-driven mode with
   `Phase: None`.

A current session phase is a formally entered phase in the current conversation
that has not completed, been superseded, or been abandoned. Repository status,
an OpenSpec change, roadmap state, approval records, and other durable surfaces
provide evidence only; they never activate or resume a phase. Questions,
feedback, research, read-only analysis, and supporting techniques such as
Explore do not reclassify an unfinished phase they directly concern.

After qualification, select one mode:

- **Prompt-driven:** governed work outside a formally entered or directly
  continued wrapper phase.
- **Change-driven:** a phase targeting one standalone OpenSpec change without
  an approved roadmap relationship.
- **Roadmap-driven:** roadmap development or a phase targeting a change durably
  linked to an approved roadmap item.

A single change may require substantial research or architecture decisions.
That complexity does not make it roadmap-driven. A roadmap serves a tangible
functional objective that needs multiple sequenced OpenSpec changes and durable
strategy across them.

Before any state-changing work, including prompt-driven writes, emit the
canonical state block below. A prompt-driven write requires an exact owner
instruction and remains small, bounded, reversible, and governed by the shared
standards relevant to its surface.

Prompt-driven is not an escape from durable planning. Durable changes to core
project features, architecture, specifications, integrations, public
contracts, migrations, security, or similarly consequential behavior normally
use [change-initiate](../.agents/skills/change-initiate/SKILL.md). Multi-change
direction or strategy normally uses
[roadmap-develop](../.agents/skills/roadmap-develop/SKILL.md). An owner may
explicitly approve a prompt-driven bypass by naming the target and the planning
or evidence protections being waived. Record that override in the state block
and handoff and infer no broader authority.

Current governed entry points:

- [Develop a roadmap](../.agents/skills/roadmap-develop/SKILL.md) for one
  multi-change objective.
- [Initiate a change](../.agents/skills/change-initiate/SKILL.md) for one
  apply-ready roadmap item or standalone outcome.
- [Update a change plan](../.agents/skills/change-update/SKILL.md) for one
  approved material planning correction.

Governed wrappers name the standards they require. For prompt-driven
state-changing work, read only the standards relevant to the affected surface.
Do not load every standard in every session.

## Standards directory

Read a standard when the action needs its rules:

- [Architecture and design](standards/architecture-and-design.md): system
  boundaries, ownership, interfaces, dependencies, data flow, or design
  trade-offs.
- [Change boundaries](standards/change-boundaries.md): initiating, updating,
  sequencing, or reviewing the size and coherence of an OpenSpec change.
- [Coding](standards/coding.md): implementing or reviewing code.
- [Testing and evidence](standards/testing-and-evidence.md): choosing proof,
  adding tests or fixtures, recording evidence, or judging completion.
- [Documentation](standards/documentation.md): changing durable knowledge,
  instructions, contracts, workflows, plans, or decision records.
- [Documentation map](standards/documentation-map.md): choosing the canonical
  kit-owned, project-owned, OpenSpec, or roadmap location and applying an
  optional project-owned documentation overlay.
- [Operations and handoffs](standards/operations-and-handoffs.md): recording
  change-local support material, preparing a Git checkpoint, or handing back a
  governed action.
- [Research and decisions](standards/research-and-decisions.md): exploring a
  problem or resolving consequential facts, ambiguity, risks, or competing
  approaches.

This directory routes work; each linked standard owns its detailed rules.

## Shared state and authority

The canonical state block is:

- **Phase:** the governed phase being entered or handed back.
- **Approval evidence:** the exact owner instruction, approved artifact, or
  recorded approval that authorizes the phase.
- **Mode:** the selected operating mode.
- **Change / roadmap:** the selected standalone change, roadmap objective and
  item, or `None` for prompt-driven work.
- **Approved scope:** the authorized work or exact paths.

Render each field on its own Markdown line with the label and trailing colon in
bold. Skills qualify their target and determine phase-specific values before
emitting this block for formal entry. The same block reports the current state
at handoff. Add other fields only when they clarify the boundary; do not
collapse the required fields into one paragraph.

Owner approval for one action does not authorize another phase, a larger
target, external side effects, destructive operations, or publication. Do not
switch modes, expand scope, or begin a later governed action automatically.
The owner instruction selects a candidate workflow and authorizes its
qualification; the qualified target and shared state block make formal entry
and authority visible. A wrapper supplies procedure, not extra authority.
Durable repository state confirms facts but does not activate a phase.

Invocation of a governed state-changing wrapper includes authority for its
automatic local explicit-path checkpoint under the operations and handoffs
standard. That authority covers only the wrapper's reviewed action-owned paths
at a safe handoff. It never includes unrelated dirt, push, publication,
deployment, or destructive recovery.

Planning-correction and execution authority are distinct, but the owner may
grant them together through one exact declared sequence:

- **Plan only:** reconcile and validate the listed planning and support
  records, then return control before implementation.
- **Plan and execute:** reconcile and validate the listed planning records,
  then continue without another routine approval into the retained execution
  phase or an explicitly authorized bounded remediation or Apply transition.

The proposal names its disposition, every affected surface, the execution or
remediation consequence, validation, and return behavior. Approval applies to
that declared sequence; repository state and an unfinished phase never imply
it. A delivery wrapper may define invocation of `change-execute <change>` as
explicit plan-and-execute approval of the current complete, unchanged pending
plan. It must identify that plan, record the decision durably, perform any
authorized mechanical planning transition, create the planning checkpoint,
and then continue without another routine approval. For unfinished execution,
state whether existing authority already covers the delta or combined approval
amends that exact scope.

After plan-and-execute approval, successful planning reconciliation is an
internal checkpoint, not an approval stop. Continue through the declared
sequence unless a canonical stop arises. Newly material scope, risk, failed
planning validation that changes the approved consequence, permissions,
destructive or external effects, or work outside the set requires another
owner decision.

Review may propose one exact plan-and-remediate sequence. Combined approval can
authorize planning reconciliation, bounded remediation, validation, and return
for independent re-review without another approval between those steps. Review
does not directly edit implementation, and remediation is not independent
review evidence.

More than one roadmap item or OpenSpec change may be active when there is no
genuine conflict or dependency across their outcomes, write sets, decisions,
proof, or safe delivery. Each governed action still targets one change.
Sequence, combine, or obtain owner resolution for dependent, overlapping, or
safety-coupled work before proceeding in parallel.

## Continuation and stops

Continue through the complete approved action while safe, in-scope work
remains. Completing a task, checkpoint, or useful subset is not a reason to
pause. This includes transition through an explicitly approved
plan-and-execute or plan-and-remediate sequence. Return control only for one of
these reasons:

- **Complete:** the whole authorized action is finished and no in-scope work
  remains.
- **Approval required:** further progress needs specific owner authority or a
  material decision.
- **Blocked:** safety, permissions, external state, or a required but
  not-yet-approved material planning revision prevents progress.

When an approved plan requires material revision, the governing phase records
the finding, why revision is required, and one exact revision set before
editing. Apply the change-boundary standard, obtain owner approval, and use the
appropriate update workflow. Newly discovered material revisions need new
approval.

## Safety and scope

Preserve unrelated work. Do not perform destructive Git or filesystem actions,
push, publish, deploy, or make external changes without explicit authority.
Prefer the smallest reversible action. If action-owned and pre-existing edits
overlap in one file and cannot be separated safely, stop for an owner decision.

## Handoff and final footer

Use the [operations and handoffs
standard](standards/operations-and-handoffs.md) for durable support records,
the explicit-path Git checkpoint, and the detailed handoff contents.

Every final response ends with the current shared state block followed by
`**Control returned because:** <Complete | Approval required | Blocked> —
<concrete reason>`. This includes questions, explanations, read-only results,
unchanged follow-ups, approval requests, blockers, and completed work. Use
`Phase: None` when no governed phase is current. The footer reports state; it
does not activate or continue a phase. Do not invoke the next action unless it
is already explicitly authorized and the governing workflow permits the
transition.
