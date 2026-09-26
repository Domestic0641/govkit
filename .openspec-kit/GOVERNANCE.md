# Governance contract

Governance interprets the owner's request, confirms target and authority,
and selects an entry route. Skills own exact admission, permitted work,
workflow state, checkpointing, and handoffs. Standards own shared safeguards.

## Understand the governed frame

The [frame standard](standards/governed-frame.md) defines the exact target and
authority model. The [routing standard](standards/governed-routing.md) defines
current-input interpretation, transient routing, and workflow-owned handoffs.
Neither stored bytes nor a rendered declaration grants permission.

## Establish the frame once and process later messages within it

1. Read the newest human message. Interpret its actual request and authority
   effects without requiring Question/Feedback/Direction labels. Ordinary
   accepted operations and explanations follow their existing contracts.
   Mixed restrictions and contract changes must still be handled.
2. On the supported governed path, run the confirmation command in the
   [runtime guide](docs/agent-action-runtime.md#begin-a-governed-turn) before
   other task operations. Follow its returned stage and exact
   submission instructions. Normal continuation requires no change argument.
   Do not run Stage 2 merely because an instruction describes it.
3. Use the complete prior frame as a candidate, never as automatic authority.
   Preserve target and authority when applicable; qualify changed meaning
   against the current human request and the necessary authoritative evidence.
4. Select the entry route from those meanings and current workflow evidence
   using [Entry routes](#entry-routes). The table does not perform the selected
   skill's gate.
5. Enter the returned owner. It verifies exact artifacts, checkpoint, overlap,
   prerequisites, authority, evidence, and permitted effects. Reuse settled
   frame meaning; do not duplicate qualification. A concrete contradiction
   returns only the affected meaning for reconsideration.
6. Follow the admitted workflow's continuation and stops. Its normal handoffs
   do not rewrite the frame or require an extra approval when the canonical
   automatic route already applies. A new consequential outcome, expanded
   permission, or missing owner decision still requires the existing gate.

On successful confirmation, place the short returned frame header before the
substantive governed response, then address the human's actual request.
Keep technical verification out of that header. At control return, report
workflow-qualified state through the existing footer rules; those fields are
not additions to the stored frame.

When the confirmation mechanism or its governing sources are under change or
untrusted, read the known reliable source version directly. Do not assume
working-tree `GOVERNANCE.md` is that version. Preserve the exact source
checkpoint and relevant linked sources in the current workflow record.
Candidate diagnostics do not restore normal reliance. Restoration requires the
applicable reviewed delivery, acceptance, and scoped owner decision.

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

This declaration reports the action's qualified lifecycle state, authority evidence, and exact mutation scope. It neither replaces the target/authority frame nor grants permission. The admitted workflow supplies these values from its own gate and current evidence.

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

#### Entry routes

A route names where work enters. The confirmation command accepts only these
routes; the receiving skill applies its own gate.

| Route | Use when |
| --- | --- |
| [`osgk-roadmap-develop`](../.agents/skills/osgk-roadmap-develop/SKILL.md) | Develop or revise roadmap strategy |
| [`osgk-improvement-capture`](../.agents/skills/osgk-improvement-capture/SKILL.md) | Investigate and record an improvement opportunity |
| [`osgk-change-initiate`](../.agents/skills/osgk-change-initiate/SKILL.md) | Create a first complete change plan |
| [`osgk-change-update`](../.agents/skills/osgk-change-update/SKILL.md) | Correct an existing complete plan |
| [`osgk-plan-review`](../.agents/skills/osgk-plan-review/SKILL.md) | Review a complete plan |
| [`osgk-change-execute`](../.agents/skills/osgk-change-execute/SKILL.md) | Deliver a stable reviewed plan |
| [`osgk-change-review`](../.agents/skills/osgk-change-review/SKILL.md) | Review delivered work |
| [`osgk-change-complete`](../.agents/skills/osgk-change-complete/SKILL.md) | Complete reviewed, accepted work |
| [`osgk-manage-documentation`](../.agents/skills/osgk-manage-documentation/SKILL.md) | Improve project documentation outside a change |
| `direct-work` | Perform qualified prompt-driven direct work |

Follow the selected skill and only its qualified scope:

- [Roadmap Develop](../.agents/skills/osgk-roadmap-develop/SKILL.md)
- [Change Initiate](../.agents/skills/osgk-change-initiate/SKILL.md)
- [Plan Review](../.agents/skills/osgk-plan-review/SKILL.md)
- [Change Update](../.agents/skills/osgk-change-update/SKILL.md)
- [Change Execute](../.agents/skills/osgk-change-execute/SKILL.md)
- [Change Review](../.agents/skills/osgk-change-review/SKILL.md)
- [Change Complete](../.agents/skills/osgk-change-complete/SKILL.md)
- [Manage Documentation](../.agents/skills/osgk-manage-documentation/SKILL.md)

Every selected skill reads root `AGENTS.md`, uses the current target and authority, and checks its own prerequisites. If exact skill inputs contradict either frame section, return the affected meaning for reconsideration before mutation.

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
