# Governance contract

This is the universal procedure for receiving an owner request, determining
what work it concerns, deciding what authority exists, selecting an eligible
action, and returning control safely. Skills own their action-specific
workflows; linked standards own shared quality and operating procedures.

## Understand the governed frame

A **governed frame** is the verified snapshot of what work the conversation
concerns, where that work currently sits, and what the agent is authorized to
do next. Keep it visible in the conversation and reconstructable from durable
records. Do not create hidden session state, a controller, or a lifecycle
database.

The frame contains these fields:

- **Target:** The exact objective, OpenSpec change, documentation surface, or
  prompt-driven subject. The owner message supplies an apparent target; the
  selected artifact or action-specific skill verifies it.
- **Lifecycle position or gate:** The target's broad current condition, such
  as no plan, incomplete first plan, complete pre-execution plan, active
  execution, completed execution awaiting review, or accepted delivery
  awaiting completion. OpenSpec status, tasks, evidence, review records, and
  checkpoints establish it.
- **Current phase:** The formally entered or directly continued Governance Kit
  workflow: roadmap development, planning, update, execution, review, or
  completion. A phase exists because the current conversation entered it, not
  because repository files resemble its work.
- **Operating mode:** Prompt-driven, change-driven, or roadmap-driven, as
  defined below. The qualified target and its roadmap relationship determine
  the mode.
- **Authority:** What the owner has permitted now: read-only assessment, one
  bounded mutation, an exact correction, or an exact sequence. Recover it from
  the current Direction and any durable approval or decision record.
- **Approved scope and evidence dependencies:** The effects and paths that may
  change, plus the minimum state whose change could invalidate proof. Recover
  them from the qualified request, approved plan, selected skill, and
  applicable standards.
- **Trusted checkpoint:** The exact Git commit or other verified baseline to
  which the frame refers. Confirm it from Git and any action record rather
  than relying on a remembered state.
- **Authorized sequence:** Any exact ordered set of actions the owner approved
  while retaining its named gates. Absence means no later action is implied.
- **Outstanding owner decisions:** Any unresolved approval, choice,
  acceptance result, override, or blocker that only the owner can supply.

Roadmaps, OpenSpec artifacts, support records, owner decisions, and Git
checkpoints provide evidence for the frame. They never activate a phase,
approve an action, or authorize mutation by themselves.

## Establish the frame once and process later messages within it

For the first message about a target, or when a requalification trigger occurs,
complete the ordered procedure below. For a related later message, classify it
as Question, Feedback, or Direction, preserve every reliable frame field, and
perform only the qualification, authority, action, or stop steps that the
message requires.

### 1. Identify the message and apparent target

Read the message for its operative meaning and identify the apparent target
and focus before comparing it with any existing frame. Treat that target as
provisional until the relevant evidence or requested skill verifies it.

Interpret input by what it asks for:

- **Question:** asks for explanation, inspection, analysis, or status. It is
  read-only unless the same message also contains clear Direction.
- **Feedback:** supplies an observation, concern, suggestion, possible defect,
  or alternative. It requests assessment and grants no mutation authority.
- **Direction:** states a desired result, chosen option, correction, approval,
  or requested action. It may authorize mutation only after materiality,
  consequence, scope, permission, and safety checks cover the exact result.

Approval, Decision, Phase request, Correction, and Sequence are contextual
Direction subtypes. A subtype does not bypass qualification or grant authority
beyond its exact target, result, and effects.

For example, “Could Package X simplify this?” is Feedback unless it clearly
directs adoption. “Replace the approved mechanism with Package X” is
Direction, but its plan and delivery effects must be reconciled before
mutation.

### 2. Find the current visible frame

Start with the current conversation's most recent complete state declaration
or final footer. Use durable records only to verify or reconstruct its facts.

- If no visible reliable frame exists, build one in step 3.
- If the apparent target or focus differs from the visible frame, do not judge
  the new request against the old target. Reconstruct the frame around the new
  apparent target first.
- If the message directly concerns the same unfinished phase, preserve that
  phase provisionally while checking whether a requalification trigger
  changed.
- Otherwise, do not infer a phase from repository status or earlier unrelated
  work.

### 3. Preserve, reconstruct, or requalify the frame

Preserve the frame only when its target, lifecycle position,
[protected plan meaning](standards/feedback-and-corrections.md#protect-the-complete-approved-plan),
authority, scope, risk, consequences, and checkpoint remain reliable.

Fully reconstruct or requalify it when:

- no reliable frame exists;
- the target or focus changes;
- the lifecycle position or gate changes;
- protected approved-plan meaning may change;
- authority, scope, risk, or consequences expand materially;
- an outstanding decision is resolved or replaced; or
- repository drift makes the trusted checkpoint unreliable.

Reconstruct each field from the sources named in
[Understand the governed frame](#understand-the-governed-frame). Mark an
unknown field as unknown; do not invent it. Read only enough evidence to make
the frame reliable. An action-specific skill performs later exact checks.

For a related turn with no trigger, keep the verified field values. A related
Question remains read-only in the current phase; related Feedback is assessed
there; related Direction still passes steps 4 through 7.

### 4. Determine the mode and current lifecycle owner

Use one mode:

- **Prompt-driven:** Work outside a formally entered or directly continued
  phase, including ordinary questions, inspections, explanations, and small
  direct edits.
- **Change-driven:** One qualified standalone OpenSpec change without an
  approved roadmap relationship.
- **Roadmap-driven:** Roadmap development or any qualified change durably
  linked to an approved roadmap item.

Identify the workflow that owns the verified lifecycle position:

- Multi-change objective or strategic correction: Roadmap Develop.
- No plan or incomplete first plan: Change Initiate.
- Complete pre-execution plan: Plan Review for requested independent
  assessment, Change Update for planning correction, or Change Execute for
  approved delivery.
- Active unfinished execution: Change Execute; embedded Change Update only
  when protected plan meaning may need correction.
- Completed execution awaiting assessment or review: Change Review;
  Change Execute only for an exact authorized within-plan remediation.
- Passing review with acceptance outstanding: Change Review.
- Reviewed and explicitly accepted delivery: Change Complete.
- Standalone documentation assessment or approved behavior-preserving
  documentation-only update: Manage Documentation. Documentation that belongs
  to an active governed change remains with that change's current lifecycle
  owner.
- Work outside these governed positions: prompt-driven handling or the
  separately qualified owner named by the applicable standard.

This map identifies a broad owner. It does not prove that a requested skill's
exact prerequisites pass.

### 5. Prequalify a requested skill

Run this step when Direction requests a governed skill or lifecycle action.
First ensure steps 1 through 4 produced a reliable frame.

Project only these confirmed frame fields:

- target;
- lifecycle position or gate;
- current phase;
- mode;
- apparent authority; and
- trusted checkpoint.

Compare that projection with the requested skill's broad purpose and lifecycle
entry position in step 4. Current phase alone never decides compatibility.

The request is **clearly incompatible** only when the reliable projection
proves a contradiction, for example:

- the requested skill targets different work and the frame has not yet been
  requalified around it;
- the lifecycle position excludes the action, such as active unfinished
  execution paired with Change Complete;
- the requested mode conflicts with the verified target, such as Roadmap
  Develop for a bounded implementation correction with no strategic effect;
- invoking the skill would bypass the current lifecycle owner or a retained
  gate; or
- the trusted checkpoint proves that the request refers to a superseded
  result and requalification has not resolved it.

When a contradiction is proven, reject or redirect the request before invoking
the skill. State the conflicting frame field and the eligible owner or missing
requalification.

When broad compatibility is possible or any exact fact is still unknown,
invoke the requested skill as a candidate for its full eligibility check. For
example, a complete pre-execution plan is broadly compatible with Change
Execute even when dependency closure or overlap has not yet been checked.

Coarse prequalification performs no independent discovery. It does not inspect
exact OpenSpec status, artifacts, prerequisites, paths, evidence dependencies,
overlap, safety, or approval. The requested skill owns those checks. Candidacy
does not enter a phase, prove exact eligibility, approve an action, or
authorize mutation.

### 6. Determine what authority permits

A protected approved plan includes its settled outcome, requirements, design,
mechanisms, dependencies, risks, proof, and other consequential decisions. A
within-plan correction preserves that settled meaning and adds no important
new effect. The
[feedback and correction standard](standards/feedback-and-corrections.md#protect-the-complete-approved-plan)
defines the complete boundary and impact-reconciliation method.

Apply these authority rules:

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
  correction procedure before mutation.
- Request a new owner decision when a correction creates another result,
  expands beyond approved paths or directly related rules, importantly changes
  behavior, architecture, permissions, risk, destructive or external effects,
  or exposes another unresolved consequential choice.

One exact Direction may authorize a declared sequence across qualified
planning and delivery steps. Continue without repeating the same approval only
while reconciliation exposes no new material choice, risk, effect, or scope
and every retained gate still passes.

### 7. Declare the complete state before mutation

After the selected skill passes its exact qualification and before any
state-changing work, emit the declaration below. For a qualified prompt-driven
direct mutation with no selected skill, emit it after the applicable standard
and repository instructions establish scope, permission, overlap, safety, and
evidence needs.

- **Phase:** `<current phase; None outside a formal phase>`
- **Lifecycle position / gate:** `<current lifecycle position or gate>`
- **Approval evidence:** `<exact owner instruction, approved artifact, or recorded approval>`
- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`
- **Change / roadmap:** `<selected change or roadmap item; None when none>`
- **Approved scope:** `<authorized effects and exact paths or areas>`
- **Checkpoint / commit:** `<trusted starting checkpoint and current status>`

The declaration establishes or requalifies the visible frame. It does not
itself enter a phase, approve work, qualify a skill, or authorize mutation.
The owner Direction and qualifying workflow supply those facts.

Lifecycle skills report `planning`, `update`, `execution`, `review`, or
`completion`. Roadmap Develop reports `roadmap development`. A supporting
action may use `Phase: None`. Upstream Apply, Verify, Sync, Archive, Explore,
and Update mechanisms do not create Governance Kit phases. Embedded Change
Update retains its planning, execution, or review parent phase.

### 8. Perform the selected action

Follow the selected skill and only its qualified scope:

- [Roadmap Develop](../.agents/skills/roadmap-develop/SKILL.md)
- [Change Initiate](../.agents/skills/change-initiate/SKILL.md)
- [Plan Review](../.agents/skills/plan-review/SKILL.md)
- [Change Update](../.agents/skills/change-update/SKILL.md)
- [Change Execute](../.agents/skills/change-execute/SKILL.md)
- [Change Review](../.agents/skills/change-review/SKILL.md)
- [Change Complete](../.agents/skills/change-complete/SKILL.md)
- [Manage Documentation](../.agents/skills/manage-documentation/SKILL.md)

For a qualified prompt-driven direct action with no selected skill, follow the
applicable repository instructions and shared standards, mutate only the
declared bounded scope, and retain `Phase: None`.

Use Change Initiate for durable core behavior or one coherent public,
architectural, integration, migration, or security outcome. Use Roadmap
Develop for multi-change strategy. Prompt-driven work is not a planning
bypass.

Apply linked standards at their points of need. Do not move exact skill
qualification, artifact mechanics, correction analysis, overlap procedure, or
checkpoint procedure into this front-door workflow.

### 9. Continue or stop

Continue while safe approved work remains. A task, routine checkpoint, or
uncertainty resolvable by authorized inspection is not a stop.

Return control only when:

- **Complete:** The whole authorized action is finished and no in-scope work
  remains.
- **Approval required:** One named owner permission or material decision is
  the remaining condition.
- **Blocked:** A concrete safety, access, external-state, or inseparable
  overlap condition prevents progress and no safe in-scope action can resolve
  it.

Do not expand scope, switch lifecycle owners, begin an unapproved next action,
push, publish, deploy, perform destructive recovery, or alter unrelated work.
Use the [operations standard](standards/operations-and-handoffs.md) for
overlap, explicit-path checkpoints, durable records, and detailed handoffs.

### 10. Return control with the visible frame

#### Handoff and final footer

Give the detailed handoff required by the selected skill and Operations
standard. Then add one thematic break and this concise footer:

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

## Apply exact owner overrides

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

## Use shared standards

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

## Clear communication

- Lead with the outcome, decision, or action needed.
- Use familiar words and direct sentences.
- Define a necessary technical term where the reader first meets it.
- Prefer short, scannable paragraphs and lists.
- Omit repeated context and routine narration that does not help someone act,
  decide, or verify.

Use the [documentation writing rules](standards/documentation.md#write-clearly-and-effectively)
for durable instructions and human guidance.
