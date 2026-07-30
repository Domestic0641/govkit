# Governance contract

This is the canonical front door for governed state, permission, boundaries,
stops, safety, and final responses. Skills own workflows; linked standards own
shared quality and operational rules.

## Establish governed state and mode

Every response and action is attributable to one governed state. Establish it
from the current request and conversation in this order:

1. **Direct continuation:** continue a current unfinished phase only when the
   request directly concerns it or supplies its identified approval, decision,
   or blocker.
2. **Requested skill check:** otherwise, when the request invokes a governed
   skill, let that skill use read-only inspection to identify its exact
   target, eligibility, approval evidence, roadmap relationship, and allowed
   scope. Enter the phase only after this check.
3. **Prompt-driven fallback:** otherwise use prompt-driven mode with
   `Phase: None`.

For example:

- “Why did this check fail?” is prompt-driven when no phase is unfinished.
- “Use `change-review` on change X” lets that skill check X before review
  begins.
- “I approve the correction you just proposed” continues the unfinished phase
  that requested that decision.

A current phase was formally entered in this conversation and has not ended or
been replaced. Repository status, changes, roadmaps, and approval records are
evidence only; they never activate or resume a phase. Questions, feedback,
research, and read-only analysis retain the unfinished phase they concern.

After the check, select one mode:

- **Prompt-driven:** governed work outside a formally entered or directly
  continued skill phase.
- **Change-driven:** a phase targeting one standalone OpenSpec change without
  an approved roadmap relationship.
- **Roadmap-driven:** roadmap development or a phase targeting a change durably
  linked to an approved roadmap item.

Before any state-changing work, including prompt-driven writes, emit the
canonical state block below. A prompt-driven write requires an exact owner
instruction and remains small, bounded, reversible, and governed by the shared
standards relevant to its surface.

Prompt-driven is not a planning bypass. Durable changes to core features,
architecture, specifications, integrations, public contracts, migrations, or
security normally use
[change-initiate](../.agents/skills/change-initiate/SKILL.md). Multi-change
strategy normally uses
[roadmap-develop](../.agents/skills/roadmap-develop/SKILL.md). An owner may
approve a bypass by naming its target and waived protections. Record it in the
state block and handoff.

Current phase-entering skills:

- [Develop a roadmap](../.agents/skills/roadmap-develop/SKILL.md).
- [Initiate a change](../.agents/skills/change-initiate/SKILL.md).
- [Update a change plan](../.agents/skills/change-update/SKILL.md).
- [Execute a change](../.agents/skills/change-execute/SKILL.md).
- [Review a change](../.agents/skills/change-review/SKILL.md).
- [Complete a change](../.agents/skills/change-complete/SKILL.md).

Current supporting skills:

- [Review an existing change plan](../.agents/skills/plan-review/SKILL.md)
  reviews one complete Apply-ready pre-execution plan directly. `Ready`
  results and non-actionable optional advice return directly; actionable
  findings compose assessment-only Update for dispositions and one governing
  recommendation. Neither review nor assessment edits planning or
  implementation before exact owner authority.
- [Improve project documentation](../.agents/skills/manage-documentation/SKILL.md)
  assesses documentation read-only before any separately authorized update.

Skills name the standards they require. For prompt-driven writes, read only
the standards relevant to the affected surface.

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
- [Planning and exploration](standards/planning-and-exploration.md):
  proportionally selecting and conducting independent review of completed
  change plans and roadmap recommendations, and routing shared exploration
  guidance.
- [Research and decisions](standards/research-and-decisions.md): exploring a
  problem or resolving consequential facts, ambiguity, risks, or competing
  approaches.
- [Roadmaps](standards/roadmaps.md): deciding when a roadmap is needed,
  structuring its items and support material, sequencing work, or maintaining
  its lifecycle.

This directory routes work; each linked standard owns its detailed rules.

## State declaration

Use this complete declaration before state-changing work:

- **Phase:** `<entered or current phase; None outside a formal phase>`
- **Approval evidence:** `<exact owner instruction, approved artifact, or recorded approval>`
- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`
- **Change / roadmap:** `<selected change or roadmap item; None when none is selected>`
- **Approved scope:** `<authorized work or exact paths>`
- **Checkpoint / commit:** `<starting commit and current status; final commit SHA and remaining dirt when checkpointed>`

Skills check their target and supply phase-specific values. Keep each field on
one line where practical. `Approved scope` may be detailed here because it
defines the mutation boundary.

Final responses use the shorter footer under
[Handoff and final footer](#handoff-and-final-footer). A footer reports the
state being handed back; it does not activate another phase.

Change-lifecycle skills report `planning`, `update`, `execution`, `review`, or
`completion`, matching their workflow purposes. `Apply` names the composed
upstream OpenSpec mechanism, not a governed phase. When Update is embedded in
execution or review, the parent phase remains the reported phase.

## Approval and scope rules

- Approval covers only the named target, scope, and effects. It does not imply
  a later phase, larger target, destructive action, or external publication.
- A skill defines procedure; it does not grant permission. Repository state
  supplies evidence, not session permission.
- Do not infer a mode switch, larger scope, or another governed action.
- One exact owner approval may authorize a declared sequence across planning
  and execution or remediation. Continue without redundant approval. Stop for
  new material scope or risk, changed consequences, missing permission,
  destructive or external effects, or work outside the approved set.
- Approval to produce a specific result also covers corrections needed to
  produce that same result within the listed files or areas and directly
  related rules. This includes fixing the implementation, updating the plan so
  it accurately describes the corrected result, and repeating checks made
  unreliable by the correction.
- Request a new owner decision when a correction creates a new result, expands
  beyond the listed files or directly related rules, importantly changes
  architecture, public behavior, permissions, risk, destructive effects, or
  external effects, or otherwise adds an important unapproved consequence.
- Invoking a state-changing skill includes the local checkpoint permission in
  the [operations standard](standards/operations-and-handoffs.md) for reviewed
  action-owned paths only. It excludes unrelated work, push, publication,
  deployment, and destructive recovery.

## Distinguish feedback from direction

Determine what the owner asked for before responding to material input about a
complete plan or completed implementation:

- **Feedback** asks the agent to assess an observation, concern, or suggestion.
  Assess it against the applicable plan, result, standards, tests, and
  evidence; recommend no change or the smallest correction; and do not infer
  correction authority.
- **Direction** clearly identifies a correction or result to apply. Treat it
  as authority for the smallest bounded route to that result. Do not ask the
  owner whether to assess or implement when the instruction already answers
  that question.
- **Ambiguous material input** could reasonably be feedback or direction and
  either interpretation could materially change planning or implementation.
  Explain the interpretations and ask which result is intended before
  mutating.

After completed execution, feedback uses `change-review`. Clear direction lets
the agent select the smallest correct route, such as direct remediation,
embedded `change-update` followed by remediation, a needed owner decision,
roadmap work, or a separate change. The owner does not need to choose internal
wrapper mechanics.

Direction does not authorize an unclear result, a new material consequence,
expanded scope, important risk, destructive effect, external effect, changed
strategy, or an independent outcome outside the instruction and existing
approval boundary.

Material input can change the plan or delivered result, authority, scope,
behavior, risk, evidence, or acceptance decision. Minor wording that affects
none of those boundaries may be handled in the current applicable workflow.
When no material feedback intervenes after execution, the normal next action
remains fresh `change-review`.

### Determine when human judgment is required

A reviewer may identify a possible human decision, but the agent governing the
response makes the final determination after focused investigation. Ask the
owner only when:

- evidence, applicable requirements and standards, and existing owner
  decisions do not determine one authorized response; and
- the remaining choice can materially affect the outcome, scope,
  architecture, behavior, permissions, risk treatment, external effects,
  proof, acceptance, or another consequential boundary.

Do not transfer a resolvable factual question, a correction determined by an
accepted rule, or an action already covered by clear authority to the owner.

When human judgment is required, present the exact decision, credible options,
material consequences, evidence and uncertainty, the governing agent's
recommendation and reason, and what remains blocked without an answer. Record
the owner decision separately from reviewer advice and the agent's
recommendation.

## Owner overrides

The owner may explicitly waive a prerequisite that this repository requires
for one governed action. Examples include passing independent review,
recording human acceptance, or confirming that a roadmap item is ready.

The instruction must identify:

- the target;
- the requested result; and
- either the named prerequisite to waive or all remaining
  repository-required prerequisites for that target and result.

For example, `complete x and waive all remaining repository-required
prerequisites for that completion` is exact. Before acting, the agent states
which prerequisites will be skipped and any known risk. It records each
skipped prerequisite as `waived` and continues without asking the owner to
confirm the same override again.

Silence, repository status, impatience, an ordinary skill invocation, or a
vague request such as `finish this` is not an override. An override cannot
bypass platform, system, sandbox, or safety controls; authorize another
person, third party, or external system; expand the named target or result;
make a false statement true; fabricate evidence; or turn a failed operation
into success. Record the skipped prerequisite, known limitation or risk, and
exact instruction. Never describe `waived` as `passed`.

## Clear communication

- Lead with the outcome, decision, or action needed.
- Use familiar words. Define a necessary technical term the first time it
  appears.
- Prefer short sentences, short paragraphs, and lists that are easy to scan.
- Write for the owner, not for a governance specialist. Use the
  [documentation writing rules](standards/documentation.md#write-clearly-and-effectively) for durable
  instructions and human guidance.
- Omit repeated context and routine narration that does not help someone act,
  decide, or verify.

## Continuation and stops

Continue while safe, approved work remains. A task, checkpoint, or useful
subset is not a reason to pause. This includes an approved plan-and-execute or
plan-and-remediate sequence. Return control only when:

- **Complete:** the whole authorized action is finished and no in-scope work
  remains.
- **Approval required:** a named owner permission or material decision is the
  remaining condition for progress.
- **Blocked:** a concrete safety, access, external-state, or
  inseparable-overlap condition prevents progress and no safe action within
  current authority can resolve it.

For a material plan revision, use
[change-update](../.agents/skills/change-update/SKILL.md) and the
[change-boundary standard](standards/change-boundaries.md).

## Safety and scope

Preserve unrelated work. Do not perform destructive Git or filesystem actions,
push, publish, deploy, or make external changes without explicit permission.
Prefer the smallest reversible action. If action-owned and pre-existing edits
overlap in one file and cannot be separated safely, stop for an owner decision.

## Handoff and final footer

Use the [operations and handoffs
standard](standards/operations-and-handoffs.md) for durable support records,
the explicit-path Git checkpoint, and the detailed handoff contents.

Every final response ends with this brief footer:

- **Phase:** `<current phase; None outside a formal phase>`
- **Approval evidence:** `<concise instruction or approval reference>`
- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`
- **Change / roadmap:** `<selected target; None when none is selected>`
- **Checkpoint / commit:** `<current checkpoint and remaining dirt>`
- **Next recommended action:** `<one concrete next step; None when no action is recommended>`

Then add one line:
`**Control returned because:** <Complete | Approval required | Blocked> — <concrete reason>`.

Omit `Approved scope` from final footers; it belongs in the complete
pre-mutation declaration. Keep every footer field, the recommended action, and
the control-return reason to one concise line. Use `Phase: None` outside a
formal phase. Place one Markdown thematic break (`---`) immediately before the
footer so it is visually separate from the preceding result or request. The
footer reports state; it does not change it.
