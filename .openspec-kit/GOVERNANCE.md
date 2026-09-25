# Governance contract

This procedure identifies an owner's request, determines authority, selects an
eligible action, and returns control safely. Skills own action-specific
workflows; linked standards own shared quality and operations.

## Understand the governed frame

The [governed-frame standard](standards/governed-frame.md) owns the exact
three-section semantic model, field assignment, evidence boundary, and
compatibility projections. The [governed-routing standard](standards/governed-routing.md)
owns contextual input interpretation, same-action continuation, successor
entry, and full requalification. The rules below retain Governance entry,
local consequences, stops, and handoffs.

A **governed frame** is the verified snapshot of the work, its current
position, and the agent's authority. Keep it visible and reconstructable from
durable records. Do not create hidden session state, a controller, or a
lifecycle database.

The [frame standard](standards/governed-frame.md) defines the three semantic
sections—target, current action, and authority—and their assignment, evidence,
absence, and continued-applicability rules. Authority alone owns permission
and prospective sequences. Consult that source directly when the confirmation
mechanism is under development.

The live session record separately owns outstanding owner decisions, current
blockers, the recommended next action, and the control-return reason. If one of
those values limits permission, reflect that restriction in authority or its
canonical durable owner.

Lifecycle position or gate, current phase, operating mode, approved scope,
trusted checkpoint, and an Authorized sequence shown to current consumers form
the qualified compatibility projection. The sequence is projected from
authority; these fields are not another writable authority or status source.
OpenSpec status, tasks, evidence, review records, checkpoints, the qualified
target, and roadmap relationships support their qualification. Only the current
conversation enters a phase, and observed HEAD remains distinct from the trusted
checkpoint.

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
requalification trigger occurs. For a related later message, interpret it in context,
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

When work modifies or migrates a governed task, transition, CLI, or this
confirmation path, bypass the affected mechanism and consult the known root or
last-reliable Governance, skill, standard, and workflow records directly. For
an unaffected installed dispatcher, `--safety` may point to an action-declared
qualified Markdown fallback without using candidate frame, result, or renderer
state. The dispatcher validates only containment, ordinary non-link file type,
and readability; it grants no authority. An unavailable or unqualified
fallback returns `safety-fallback-unavailable` and never falls through to the
candidate action. Resume ordinary confirmation only after reviewed delivery,
applicable Human Acceptance, and an explicit scoped owner decision. This rule
adds no persistent mode, restoration configuration, controller, or registry.

On the supported Codex-through-Paseo development path, first interpret the
whole newest input. An ordinary accepted operation or no-action explanation
continues read-only under its own contract without development-frame retrieval
or submission. For BUILD/CHANGE, and only when the full-Governance exception
above does not apply, the agent invokes `osgk governance.confirm-frame
retrieve` at the beginning of the governed response.
Stage 1 presents the exact accepted frame, selected prior/current facts, and
changes, then accepts one opaque request reference with `inherit`, `requalify`,
or `operate`. Stage 2 returns an opaque request reference and private Markdown
path; the agent reads that file completely. Submission resolves the issued
request and verifies its bound stage, action, revision, session, observations,
rules, procedures, presentation, schemas, and body without asking the agent to
retranscribe those mechanics. The agent interprets the newest owner message
already present in the conversation and submits one `retain`, `replace`, or
`unresolved` decision for every frame section. Retention requires a current applicability reason; replacement supplies
the complete section; relevant unresolved meaning stops consequential work. The
agent places the returned text beginning
`Governed Frame` before substantive response content. If permission is
materially ambiguous, ask the owner rather than guessing. If the
agent observes steering, new owner input, or contradictory consequential
evidence during the response, it reconfirms the affected meaning before
relying on it. This duty does not claim automatic host-level newest-message
detection. Missing or unsupported temporary state returns to reconstruction or
an explicit stop. Recover an accepted revision or replay the identical judgment
after an uncertain response; do not apply the judgment twice. Persisted state,
command success, and rendered text never grant authority.

### 1. Identify the message and apparent target

Identify the message's operative meaning, apparent target, and focus before
comparing it with an existing frame. The target remains provisional until
relevant evidence or the requested skill verifies it.

Use the [contextual routing rule](standards/governed-routing.md) to interpret
the request, lifecycle context, and permission effects together. Do not require
a Question/Feedback/Direction label or a second classification pass. A message
may combine an explanation request, feedback, direction, and restrictions.
Questions and feedback grant no new mutation authority; exact prior authority
may remain applicable after the owning review dispositions a correction.
Direction authorizes only its qualified result and bypasses no retained gate.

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

A simple explanation can remain read-only in its current context. Eligible
feedback or direction about a reviewed plan or completed delivery enters the
owning Review Stage 2 for disposition. Preserve its source and exact authority;
do not turn feedback into approval or require another approval for an already
qualified correction. When no action is proposed, do not force a BUILD/CHANGE
or OPERATE choice.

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

Use the linked frame and routing standards plus the sources in
[Understand the governed frame](#understand-the-governed-frame).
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

Before change-relative mutation, verify the canonical branch, checkpoint, and
registered worktree through Operations' generic Git placement rule. Refuse the
primary checkout and any missing, wrong, or ambiguous placement. Paseo may
provision the exact workspace through the
[harness adapter](standards/harness-workspaces.md#paseo-workspace-provisioning),
but daemon, provider, model, and client state do not govern mutation. When the
current agent is Paseo-bound, its actual startup cwd and `PASEO_AGENT_CWD` must
also identify that workspace; a command-specific cwd is not session placement.
Provision or reuse the exact workspace and return an owner-started handoff when
that check fails. Native operation remains independent of Paseo.

After exact skill qualification and before state-changing work, emit this
declaration. For a prompt-driven direct mutation, emit it after repository
instructions and applicable standards establish scope, permission, overlap,
safety, and evidence needs. Render it as the point-form list below, with every
field on its own line; do not collapse the fields into a prose paragraph.

- **Phase:** `<current phase; None outside a formal phase>`
- **Lifecycle position / gate:** `<current lifecycle position or gate>`
- **Approval evidence:** `<exact owner instruction, approved artifact, or recorded approval>`
- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`
- **Change / roadmap:** `<selected change or roadmap item; None when none>`
- **Approved scope:** `<authorized effects and exact paths or areas>`
- **Checkpoint / commit:** `<trusted starting checkpoint and current status>`

This is the complete required declaration surface; preserve the frame's other
values in the conversation and durable records. The declaration establishes or
requalifies the visible frame but does not enter a phase, approve work, qualify
a skill, or authorize mutation. Owner Direction and the qualifying workflow
supply those facts.

Use exactly this point-form Markdown presentation: one bullet per field, bold
labels, the listed order, and one lifecycle-specific value per line. Do not
replace it with prose or a comma-separated summary. A declaration includes
`Approved scope`; the final footer omits `Approved scope`, adds `Next
recommended action`, and keeps `Control returned because` as a separate line.

Lifecycle phases are `planning`, `update`, `execution`, `review`, and
`completion`; Roadmap Develop reports `roadmap development`. Supporting
actions may use `Phase: None`. Upstream Apply, Verify, Sync, Archive, Explore,
and Update create no Governance Kit phase; embedded Change Update retains its
parent phase.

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

### 9. Continue or stop

Continue while safe approved work remains. A task, routine checkpoint, or
uncertainty resolvable by authorized inspection is not a stop.

An automatic mutation-to-review handoff is not a control-return point. After
the mutation owner creates its working commit and frozen scope packet, its
mutation phase ends and the presiding agent immediately enters the owning
review's Preflight in the same turn. No additional owner invocation or prompt
is required. The mutation workflow does not select Stage 1 mode, launch a
reviewer, perform review, or certify the result; the owning review does that
only after its own gate passes.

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
- **Branch:** `<exact current branch name | none (detached HEAD at <commit>) | not applicable outside Git>`
- **Checkpoint / commit:** `<trusted checkpoint and remaining dirt>`
- **Next recommended action:** `<one eligible next action; None when none>`

Then add:

`**Control returned because:** <Complete | Approval required | Blocked> — <concrete reason>.`

Two qualified whole-response handoffs omit the ordinary footer:

- a governed-agent-first owner-operated external-agent handoff under the
  External Advisory standard, after Operations publishes and verifies any
  required outbound checkpoint; and
- a terminal Paseo-hosted `Governed Change Initiate Continuation` after the
  exact source workspace transition has reached its required owner handoff.

Each final response contains only its prescribed envelope. Transient progress
updates may precede it only when higher-priority runtime instructions require
them. The final response contains no ordinary Governance footer, owner-only
commentary, trailing prose, or instruction to extract part of the response.
This changes presentation only; it omits no qualification, transfers no
authority, and does not waive the receiving workflow's own admission checks.

On the supported Codex-through-Paseo path, obtain fresh workspace observations,
supply the qualified frame and control-return disposition to the deterministic
renderer, and place its exact footer in the assistant response. CLI or TUI
display is not response-placement proof.

The footer omits `Approved scope`. Re-read the branch at control return and
report location only; it supplies neither authority nor checkpoint trust. Keep
each value and the control-return reason to one concise line. The footer
activates no phase, qualifies no skill, approves nothing, and grants no mutation.

## Apply exact owner overrides

The owner may waive a repository-required prerequisite for one named target
and result. The instruction must name:

- the target;
- the requested result; and
- the specific prerequisite to waive, or all remaining
  repository-required prerequisites for that target and result.

Before acting, state each skipped prerequisite and risk. Record `waived`,
never `passed`, and do not request the same confirmation again.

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
- [Review and response](standards/review-and-response.md)
- [Isolated-agent profiles](standards/isolated-agent-profiles.md)
- [Operations and handoffs](standards/operations-and-handoffs.md)
- [External advisory work](standards/external-advisory.md)
- [Planning and exploration](standards/planning-and-exploration.md)
- [Research and decisions](standards/research-and-decisions.md)
- [Roadmaps](standards/roadmaps.md)

The linked standard owns its complete shared procedure. Skills and entry
points state only their local trigger, value, or consequence.

## Clear communication

- Write responses and authored prose in plain, direct language, including brief
  messages. Prefer concrete actions and familiar words, and explain necessary
  technical terms. This general duty does not expand the trigger for the formal
  same-context rewrite below.
- Before presenting substantial or consequential communication—including
  reasoning, reviews, recommendations, plans, handoffs, or Explore results,
  invoke the [same-context rewrite](../.agents/skills/osgk-same-context-rewrite/SKILL.md)
  over the specific passages the reader needs to understand the decision,
  requested action, consequences, or explanation. It must make an actual rewrite
  attempt in the producing conversation, then return the rewritten text and a
  reconciliation of every target. Routine acknowledgements, progress updates,
  tool narration, and tentative brainstorming are outside this trigger.
- Remove background or repeated reasoning the reader does not need. Check every
  specialist, technical, domain, project-specific, or internal governance
  term: is it necessary, and will this audience understand it? If not, state
  the concrete action, condition, consequence, or decision instead.
- Do not simplify away important conditions, distinctions, responsibilities,
  consequences, permissions, uncertainty, safety rules, authority boundaries,
  or stops. If a rewrite might change any of them, do not apply it until the
  normal confirmation or correction process allows the change.
- Lead every consequential recommendation, decision, approval request, or
  handoff with the practical result: what the owner can decide or do, what
  would change, and the important consequence or boundary. Explain necessary
  internal terms in ordinary language before relying on them.
- Put required declarations, authorization summaries, evidence labels, and
  lifecycle footers after the material explanation they support. Complete
  metadata never substitutes for an understandable account of the decision.
- Use familiar words, direct sentences, and short, scannable paragraphs or
  lists. Omit context and routine narration that does not help someone act,
  decide, or verify.

Compare a rewrite with its source before using it. Reject added jargon or
abstraction that makes the result harder to understand without necessary
precision. When an actual attempt produces no clearer faithful alternative,
preserve clear owner-approved wording and state that reason in the separate
reconciliation. Change for its own sake is not an improvement. Preserve
necessary meaning, technical precision, and required metadata.

Even when the communication appears clear and complete, make the bounded
rewrite attempt and return its reconciliation. Do not create a worksheet,
score, log, hidden draft, controlled vocabulary, or fixed response format; the
rewritten communication is the result.

Use the [documentation writing rules](standards/documentation.md#documentation-requirements)
for durable instructions and human guidance.
