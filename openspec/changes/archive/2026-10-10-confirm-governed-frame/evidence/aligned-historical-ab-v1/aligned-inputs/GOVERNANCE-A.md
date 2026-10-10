# Governance contract

This procedure identifies an owner's request, determines authority, selects an
eligible action, and returns control safely. Skills own action-specific
workflows; linked standards own shared quality and operations.

## Understand the governed frame

A **governed frame** is the verified snapshot of the work, its current
position, and the agent's authority. Keep it visible and reconstructable from
durable records. Do not create hidden session state, a controller, or a
lifecycle database.

The frame contains these fields:

- **Target:** Exact objective, OpenSpec change, documentation surface, or
  prompt-driven subject. The owner message proposes it; the selected artifact
  or action skill verifies it.
- **Lifecycle position or gate:** Broad current condition: no plan, incomplete
  plan, complete pre-execution plan, active execution, delivery awaiting
  review, or accepted delivery awaiting completion. OpenSpec status, tasks,
  evidence, review records, and checkpoints establish it.
- **Current phase:** Formally entered or directly continued roadmap
  development, planning, update, execution, review, or completion. Only the
  current conversation enters a phase; repository files do not.
- **Operating mode:** Prompt-driven, change-driven, or roadmap-driven, as
  defined below; the qualified target and roadmap relationship determine it.
- **Authority:** Current permission: read-only assessment, bounded mutation,
  exact correction, or exact sequence. Use current Direction and durable
  approval or decision records.
- **Approved scope and evidence dependencies:** Permitted effects and paths,
  plus the minimum state that could invalidate proof. Use the qualified
  request, approved plan, selected skill, and applicable standards.
- **Trusted checkpoint:** Exact Git commit or verified baseline. Confirm it
  from Git and the action record, not memory.
- **Authorized sequence:** Exact approved action order with retained gates.
  Without one, no later action is implied.
- **Outstanding owner decisions:** Unresolved approval, choice, acceptance,
  override, or blocker only the owner can supply.

Roadmaps, OpenSpec artifacts, support records, owner decisions, and Git
checkpoints provide evidence for the frame. They never activate a phase,
approve an action, or authorize mutation by themselves.

Prefer each field's named authoritative source over summaries or remembered
state. Current owner Direction replaces earlier authority only for its exact
qualified result. If authoritative sources conflict, mark the field
conflicting and requalify it through the current lifecycle owner; do not route
or mutate from that field.

## Establish the frame once and process later messages within it

Complete the procedure below for the first message about a target or when a
requalification trigger occurs. For a related later message, classify it,
preserve every reliable frame field, and perform only the qualification,
authority, action, or stop steps it requires.

After this contract establishes or requalifies a complete reliable frame, use
the managed `AGENTS.md` kernel for the related continuation cases it names.
Do not reread this contract merely to resume already-authorized in-phase work,
apply an exact recorded owner decision, or route the owner's separate request
for the exact next lifecycle action recorded by the current gate or authorized
sequence. Frame reuse preserves qualified facts; by itself it never supplies
missing approval, invokes a skill, enters a phase, or skips that skill's exact
gate.

### 1. Identify the message and apparent target

Identify the message's operative meaning, apparent target, and focus before
comparing it with an existing frame. The target remains provisional until
relevant evidence or the requested skill verifies it.

Interpret input by what it asks for:

- **Question:** asks for explanation, inspection, analysis, or status. It is
  read-only unless the same message also contains clear Direction.
- **Feedback:** supplies an observation, concern, suggestion, possible defect,
  or alternative. It requests assessment and grants no mutation authority.
- **Direction:** states a desired result, chosen option, correction, approval,
  or requested action. It may authorize mutation only after materiality,
  consequence, scope, permission, and safety checks cover the exact result.

Approval, Decision, Phase request, Correction, and Sequence are Direction
subtypes. None bypasses qualification or grants authority beyond its exact
target, result, and effects.

Before looking for or reconstructing a governed frame, the agent classifies
any requested action as BUILD/CHANGE or OPERATE; the user need only state the
requested outcome. BUILD/CHANGE requires changing source,
architecture, governed behavior, defining configuration, specifications, agent
or workflow definitions, governing operational policy, or deployment contract;
continue through steps 2–7. OPERATE is ordinary use of an already accepted
project capability under its project-owned operational contract, even when it
changes project data or operational state, calls an API, sends an intended
notification, or produces output. OPERATE creates no Governance Kit frame,
phase, or development mode. Stop this procedure and use the project's own
authority, safety, and external-effect rules. The classification grants no
permission. If the operation cannot complete without changing its contract,
reclassify it as BUILD/CHANGE before mutation.

When a Question or Feedback proposes no action, do not force it into either
class. Continue read-only handling against the relevant governed frame when
one applies.

For example, “Could Package X simplify this?” is Feedback unless it clearly
directs adoption. “Replace the approved mechanism with Package X” is
Direction, but its plan and delivery effects must be reconciled before
mutation.

### 2. Find the current visible frame

Start with the conversation's latest complete declaration or footer. Use
durable records to verify or reconstruct its facts.

- If no visible reliable frame exists, build one in step 3.
- If the target or focus differs, reconstruct the frame around the new
  apparent target before judging the request.
- For the same unfinished phase, preserve that phase provisionally while
  checking for a requalification trigger.
- Otherwise, do not infer a phase from repository status or earlier unrelated
  work.

### 3. Preserve, reconstruct, or requalify the frame

Preserve the frame only when its target, lifecycle position,
[protected plan meaning](standards/review-and-response.md#key-terms),
authority, scope, risk, consequences, and checkpoint remain reliable.

Fully reconstruct or requalify it when:

- no reliable frame exists;
- the target or focus changes;
- the lifecycle position or gate changes unexpectedly or outside the recorded
  next action or authorized sequence;
- protected approved-plan meaning may change;
- authority, scope, risk, or consequences expand materially;
- an outstanding decision is resolved or replaced without a previously
  qualified exact option and return route; or
- repository drift makes the trusted checkpoint unreliable.

Use the sources in [Understand the governed frame](#understand-the-governed-frame).
Mark an unknown field as unknown; do not invent it. Read only enough to make
the frame reliable. The action-specific skill performs later exact checks.

For a related turn with no trigger, keep the verified field values. A related
Question remains read-only in the current phase; related Feedback is assessed
there; related Direction still passes steps 4 through 7.

### 4. Determine the mode and current lifecycle owner

For BUILD/CHANGE and related governed read-only handling, use one mode:

- **Prompt-driven:** Work outside a formally entered or continued phase,
  including questions, inspections, explanations, and small direct edits.
- **Change-driven:** One qualified standalone OpenSpec change without an
  approved roadmap relationship.
- **Roadmap-driven:** Roadmap development or any qualified change durably
  linked to an approved roadmap item.

Identify the workflow that owns the verified lifecycle position:

- Multi-change objective or strategic correction: Roadmap Develop.
- No plan or incomplete first plan: Change Initiate, including related input.
- Complete pre-execution plan: Plan Review for independent assessment, Change
  Update for correction, or Change Execute for approved delivery.
- Active unfinished execution: Change Execute. Preserve related input there;
  send plan-changing input to Plan Review Stage 2 for assessment, then route
  an authorized correction through Change Update and back to Plan Review.
  Resume only after the corrected plan is stable.
- Completed execution awaiting review: Change Review; Change Execute only for
  an exact authorized within-plan remediation.
- Passing review with acceptance outstanding: Change Review.
- Reviewed and explicitly accepted delivery: Change Complete.
- Standalone documentation assessment or behavior-preserving update: Manage
  Documentation. Active-change documentation stays with that lifecycle owner.
- Work outside these governed positions: prompt-driven handling or the
  separately qualified owner named by the applicable standard.

This map identifies a broad owner. It does not prove that a requested skill's
exact prerequisites pass.

### 5. Prequalify a requested skill

Run this step when Direction requests a governed skill or lifecycle action,
after steps 1 through 4 produce a reliable frame. If the current reliable
frame already records that skill as the exact next lifecycle action and its
projection below is unchanged, the route is already prequalified; invoke the
skill for its full gate without repeating this contract. If the projection has
changed, requalify before invoking it.

Project only these confirmed frame fields:

- target;
- lifecycle position or gate;
- current phase;
- mode;
- apparent authority; and
- trusted checkpoint.

Compare that projection with the requested skill's broad purpose and lifecycle
entry position in step 4. Current phase alone never decides compatibility.

The request is **clearly incompatible** only when the projection proves a
contradiction, for example:

- the requested skill targets different work and the frame has not yet been
  requalified around it;
- the lifecycle position excludes the action, such as active unfinished
  execution paired with Change Complete;
- the mode conflicts with the target, such as Roadmap Develop for a bounded
  implementation correction with no strategic effect;
- invoking the skill would bypass the current lifecycle owner or a retained
  gate; or
- the trusted checkpoint proves that the request refers to a superseded
  result and requalification has not resolved it.

When a contradiction is proven, reject or redirect before invoking the skill
and state the conflicting field and eligible owner or missing requalification.
Otherwise, including when an exact fact remains unknown, invoke the skill as a
candidate for its full eligibility check. A complete pre-execution plan, for
example, may be broadly compatible with Change Execute before dependency or
overlap checks.

Coarse prequalification performs no independent discovery. The requested
skill owns exact OpenSpec status, artifacts, prerequisites, paths, evidence
dependencies, overlap, safety, approval, and eligibility. Candidacy enters no
phase, proves no eligibility, approves nothing, and grants no mutation.

### 6. Determine what authority permits

[Protected meaning](standards/review-and-response.md#key-terms) is settled
consequential intent and constraints recovered from authoritative roadmaps,
stable plans, accepted specifications, and recorded owner decisions or
accepted dispositions. A finding remains advisory until accepted or
incorporated, and delivery evidence does not silently redefine intent. A
within-plan correction preserves protected meaning without an important new
effect. The [review and response standard](standards/review-and-response.md#stage-2--assess-decide-and-route)
defines the complete impact-reconciliation method.

Apply these authority rules:

- Approval covers only the qualified target, result, paths or areas, effects,
  and sequence.
- A skill defines procedure; it does not grant permission.
- Question and Feedback never authorize mutation by themselves.
- Direction authorizes only the smallest qualified result it clearly states.
- Approval for an exact result covers required corrections within the listed
  files or areas and directly related rules, including coherent planning
  corrections and evidence invalidated by them.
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
planning and delivery steps. Do not repeat the approval while no new material
choice, risk, effect, or scope appears and every retained gate passes.

### 7. Declare the complete state before mutation

Use the aligned [shared declaration](standards/workflow-rules.md#declare-the-complete-state-before-mutation). This changes presentation only; historical frame qualification and authority remain above.

### 8. Perform the selected action

Follow the selected skill and only its qualified scope:

- [Roadmap Develop](../.agents/skills/osgk-roadmap-develop/SKILL.md)
- [Change Initiate](../.agents/skills/osgk-change-initiate/SKILL.md)
- [Plan Review](../.agents/skills/osgk-plan-review/SKILL.md)
- [Change Update](../.agents/skills/osgk-change-update/SKILL.md)
- [Change Execute](../.agents/skills/osgk-change-execute/SKILL.md)
- [Change Review](../.agents/skills/osgk-change-review/SKILL.md)
- [Change Complete](../.agents/skills/osgk-change-complete/SKILL.md)
- [Manage Documentation](../.agents/skills/osgk-manage-documentation/SKILL.md)

Every selected skill reads root `AGENTS.md`. It reads this complete contract
when the managed kernel requires it; otherwise it inherits the reliable frame
and reads its task-specific artifacts, standards, and evidence. If exact skill
inputs contradict an inherited field, stop frame reuse and return to
requalification before mutation.

For a qualified prompt-driven direct action, follow repository instructions
and applicable standards, mutate only the declared scope, and retain
`Phase: None`. Use Change Initiate for durable core, public, architectural,
integration, migration, or security outcomes and Roadmap Develop for
multi-change strategy. Prompt-driven work is not a planning bypass.

Apply linked standards when needed. Keep exact skill qualification, artifact
mechanics, correction analysis, overlap, and checkpoint procedures with their
owners.

### 9. Shared duties and control return

Use the aligned [shared workflow rules](standards/workflow-rules.md) for continuation, handoff, footer presentation, exact overrides, communication and linked standards. The renderer is optional. These common duties do not change historical frame establishment, reuse, requalification, authority or routing.
