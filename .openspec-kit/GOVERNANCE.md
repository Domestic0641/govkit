# Governance contract

This is the universal intake, authority, transition, stop, safety, state, and
footer contract for governed work. Skills own their action-specific workflows;
linked standards own shared quality and operating procedures.

## Keep one visible governed frame

Use one governed frame for each coherent work thread. Keep it visible in the
conversation and reconstructable from durable records. Do not create hidden
session state, a controller, or a lifecycle database.

The frame contains:

- the exact target;
- the lifecycle position or current gate;
- the current phase;
- the operating mode;
- current authority;
- approved scope and evidence dependencies;
- the trusted checkpoint;
- any exact authorized sequence; and
- outstanding owner decisions.

Roadmaps, OpenSpec artifacts, support records, owner decisions, and Git
checkpoints provide evidence for the frame. They never activate or resume a
phase by themselves.

## Interpret every owner message

Interpret input by what it asks for:

- **Question:** asks for explanation, inspection, analysis, or status. It is
  read-only unless the same message also contains clear Direction.
- **Feedback:** supplies an observation, concern, suggestion, possible defect,
  or alternative. It requests assessment and grants no mutation authority.
- **Direction:** states a desired result, chosen option, correction, approval,
  or requested action. It may authorize mutation only after qualification,
  materiality, consequence, scope, permission, and safety checks cover the
  exact result.

Approval, Decision, Phase request, Correction, and Sequence are contextual
Direction subtypes. A subtype does not bypass qualification or grant authority
beyond its exact target, result, and effects.

For example, “Could Package X simplify this?” is Feedback unless it clearly
directs adoption. “Replace the approved mechanism with Package X” is
Direction, but its plan and delivery effects must be reconciled before
mutation.

## Determine or preserve the frame

Choose the governing state in this order:

1. **Direct continuation:** preserve the current unfinished phase when the
   message directly concerns the same target and no requalification trigger
   changed.
2. **Requested skill check:** otherwise, when the owner requests a governed
   action, establish a reliable frame and then prequalify that request before
   invoking its skill for the full eligibility check.
3. **Prompt-driven fallback:** otherwise use prompt-driven mode with
   `Phase: None`.

Fully determine or requalify the frame when:

- a new governed thread begins or no reliable frame exists;
- the target or focus changes;
- the lifecycle position or gate changes;
- protected approved-plan meaning may change;
- authority, scope, risk, or consequences expand materially; or
- repository drift makes the trusted checkpoint unreliable.

For a related turn, check only whether those facts changed. Preserve the frame
when the target, lifecycle position, protected plan meaning, authority, scope,
risk, consequences, and checkpoint remain reliable. A related Question remains
read-only in the current phase; related Feedback is assessed there; related
Direction still passes the applicable authority and correction checks.

## Prequalify a requested phase

Determine or requalify the frame before prequalifying a Phase request. Then
compare the requested skill only with the confirmed target, lifecycle
position or gate, phase, mode, apparent authority, and trusted checkpoint.
Current phase alone never decides the result.

Coarse prequalification has two outcomes:

- If the reliable frame clearly proves that the requested skill is
  incompatible,
  reject or redirect the request before invoking it.
- Otherwise, invoke the requested skill as a candidate for exact
  qualification.

Coarse prequalification performs no independent discovery. It does not inspect
exact OpenSpec status, artifacts, prerequisites, paths, evidence dependencies,
overlap, safety, or approval. The requested skill owns that full eligibility
check. Preliminary routing rejects only an obvious mismatch; candidacy does
not enter a phase, prove exact eligibility, approve an action, or authorize
mutation.

For example, a frame that clearly shows active unfinished execution redirects
a request to complete the change. When the frame only shows a complete plan
whose exact execution prerequisites are unknown, invoke Change Execute to
qualify them rather than deciding from the phase label.

## Select the mode and lifecycle owner

- **Prompt-driven:** work outside a formally entered or directly continued
  phase, including ordinary questions, inspections, explanations, and small
  direct edits.
- **Change-driven:** one qualified standalone OpenSpec change without an
  approved roadmap relationship.
- **Roadmap-driven:** roadmap development or any qualified change durably
  linked to an approved roadmap item.

Current phase-entering actions are:

- [Roadmap Develop](../.agents/skills/roadmap-develop/SKILL.md)
- [Change Initiate](../.agents/skills/change-initiate/SKILL.md)
- [Change Update](../.agents/skills/change-update/SKILL.md)
- [Change Execute](../.agents/skills/change-execute/SKILL.md)
- [Change Review](../.agents/skills/change-review/SKILL.md)
- [Change Complete](../.agents/skills/change-complete/SKILL.md)

Supporting actions are:

- [Plan Review](../.agents/skills/plan-review/SKILL.md), a phase-free,
  read-only independent review of one complete pre-execution plan.
- [Manage Documentation](../.agents/skills/manage-documentation/SKILL.md), a
  read-only-first assessment with a separate approval boundary for bounded
  prompt-driven documentation edits.

Use `change-initiate` for durable core behavior or one coherent public,
architectural, integration, migration, or security outcome. Use
`roadmap-develop` for multi-change strategy. Prompt-driven work is not a
planning bypass.

## Apply approval and correction authority

A protected approved plan includes its settled outcome, requirements, design,
mechanisms, dependencies, risks, proof, and other consequential decisions. A
within-plan correction preserves that settled meaning and adds no important
new effect. The
[feedback and correction standard](standards/feedback-and-corrections.md#protect-the-complete-approved-plan)
defines the complete boundary.

- Approval covers only the qualified target, result, paths or areas, effects,
  and sequence.
- A skill defines procedure; it does not grant permission.
- Question and Feedback never authorize mutation by themselves.
- Direction authorizes only the smallest qualified result it clearly states.
- Approval to produce an exact result also covers corrections required to
  produce that same result within the listed files or areas and directly
  related rules, including coherent planning corrections and repeated evidence
  made unreliable by the correction.
- Direct mutation is allowed only when the result is clear, it is a
  within-plan correction, it adds no material consequence, the current
  qualified phase owns the affected surface, current approval covers the exact
  path and effect, and ordinary overlap and safety checks pass.
- A possible change to settled consequential plan meaning triggers the shared
  [feedback and correction procedure](standards/feedback-and-corrections.md)
  before mutation.
- Request a new owner decision when a correction creates another result,
  expands beyond the approved paths or directly related rules, importantly
  changes behavior, architecture, permissions, risk, destructive or external
  effects, or exposes another unresolved consequential choice.

One exact Direction may authorize a declared sequence across qualified
planning and delivery steps. Continue without repeating the same approval only
while reconciliation exposes no new material choice, risk, effect, or scope
and every retained gate still passes.

## State declaration

Before any state-changing work, emit this complete point-form declaration:

- **Phase:** `<current phase; None outside a formal phase>`
- **Lifecycle position / gate:** `<current lifecycle position or gate>`
- **Approval evidence:** `<exact owner instruction, approved artifact, or recorded approval>`
- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`
- **Change / roadmap:** `<selected change or roadmap item; None when none>`
- **Approved scope:** `<authorized effects and exact paths or areas>`
- **Checkpoint / commit:** `<trusted starting checkpoint and current status>`

The declaration establishes or requalifies the visible frame. It does not
itself enter a phase, approve work, qualify a skill, or authorize mutation.
The qualifying request and applicable workflow supply those facts.

Lifecycle skills report `planning`, `update`, `execution`, `review`, or
`completion`. Roadmap Develop reports `roadmap development`. A supporting
action may use `Phase: None`. Upstream Apply, Verify, Sync, Archive, Explore,
and Update mechanisms do not create Governance Kit phases. Embedded Change
Update retains its planning, execution, or review parent phase.

## Owner overrides

The owner may waive a repository-required prerequisite for one named target
and result. The instruction must name:

- the target;
- the requested result; and
- the specific prerequisite to waive, or all remaining
  repository-required prerequisites for that target and result.

Before acting, state each skipped prerequisite and known risk. Record it as
`waived`, never `passed`, and do not ask for the same confirmation again.

An override cannot bypass platform, system, sandbox, or safety controls;
authorize another person or external system; expand the named target or
result; make a false statement true; fabricate evidence; or make a failed
operation successful. Silence, status files, urgency, an ordinary skill
invocation, or “finish this” is not an override.

## Shared standards

Read a standard when the action needs its rules:

- [Architecture and design](standards/architecture-and-design.md)
- [Change boundaries](standards/change-boundaries.md)
- [Coding](standards/coding.md)
- [Testing and evidence](standards/testing-and-evidence.md)
- [Documentation](standards/documentation.md)
- [Documentation map](standards/documentation-map.md)
- [Feedback and corrections](standards/feedback-and-corrections.md)
- [Operations and handoffs](standards/operations-and-handoffs.md)
- [Planning and exploration](standards/planning-and-exploration.md)
- [Research and decisions](standards/research-and-decisions.md)
- [Roadmaps](standards/roadmaps.md)

The linked standard owns its complete shared procedure. Skills and entry
points state only their local trigger, value, or consequence.

## Communicate clearly

- Lead with the outcome, decision, or action needed.
- Use familiar words and direct sentences.
- Define a necessary technical term where the reader first meets it.
- Prefer short, scannable paragraphs and lists.
- Omit repeated context and routine narration that does not help someone act,
  decide, or verify.

Use the [documentation writing rules](standards/documentation.md#write-clearly-and-effectively)
for durable instructions and human guidance.

## Continue or stop

Continue while safe approved work remains. A task, routine checkpoint, or
uncertainty resolvable by authorized inspection is not a stop.

Return control only when:

- **Complete:** the whole authorized action is finished and no in-scope work
  remains.
- **Approval required:** one named owner permission or material decision is
  the remaining condition.
- **Blocked:** a concrete safety, access, external-state, or inseparable
  overlap condition prevents progress and no safe in-scope action can resolve
  it.

Do not expand scope, switch lifecycle owners, begin an unapproved next action,
push, publish, deploy, perform destructive recovery, or alter unrelated work.
Use the [operations standard](standards/operations-and-handoffs.md) for
overlap, explicit-path checkpoints, durable records, and detailed handoffs.

## Handoff and final footer

Every final response ends with one thematic break and this concise point-form
footer:

- **Phase:** `<current phase; None outside a formal phase>`
- **Lifecycle position / gate:** `<current lifecycle position or gate>`
- **Approval evidence:** `<concise instruction or approval reference>`
- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`
- **Change / roadmap:** `<selected target; None when none>`
- **Checkpoint / commit:** `<trusted checkpoint and remaining dirt>`
- **Next recommended action:** `<one eligible next action; None when none>`

Then add:

`**Control returned because:** <Complete | Approval required | Blocked> — <concrete reason>.`

The footer omits `Approved scope`. Keep every value and the control-return
reason to one concise line. It reports the current frame; it does not activate
a phase, qualify a skill, approve the recommendation, or authorize mutation.
