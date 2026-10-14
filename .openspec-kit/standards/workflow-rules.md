# Shared workflow rules

Apply these rules throughout confirmation and the authorized work that follows.
The receiving skill owns admission, scope, work, evidence and handoffs. Confirmation does not establish lifecycle
readiness or permission for an effect.

## Declare the complete state before mutation

Before change-relative mutation, verify the canonical branch, checkpoint, and
registered worktree through Operations' generic Git placement rule. Refuse the
primary checkout and any missing, wrong, or ambiguous placement. Paseo may
provision the exact workspace through the
[harness adapter](harness-workspaces.md#paseo-workspace-provisioning),
but daemon, provider, model, and client state do not govern mutation. When the
current agent is Paseo-bound, its actual startup cwd and `PASEO_AGENT_CWD` must
also identify that workspace; a command-specific cwd is not session placement.
Provision or reuse the exact workspace and return an owner-started handoff when
that check fails. Native operation remains independent of Paseo.

After the receiving workflow qualifies the action, declare the state before
mutation. For DIRECT or OPERATE, first establish the action's scope, permission
and applicable safeguards. Use the fields below in this order, one bullet per
field. Omit conditional fields when they do not apply.

- **Working mode:** `<GOVERNED | OPERATE | DIRECT | READ-ONLY>`
- **Target:** `<kind / identity; GOVERNED only>`
- **Authorized entry:** `<owner-authorized lifecycle entry; GOVERNED only>`
- **Authority evidence:** `<concise frame provenance and applicable action approval; user permission outside GOVERNED>`
- **Current workflow / gate:** `<current workflow and gate, when applicable>`
- **Approved scope:** `<authorized effects and exact paths or areas>`
- **Branch:** `<actual branch, when applicable>`
- **Checkpoint / commit:** `<trusted starting checkpoint and relevant worktree state, when applicable>`

Use the confirmed working mode. Target, authorized entry and provenance describe
the governed frame; the receiving workflow supplies its current gate and action
scope. An entry can differ from the current workflow after a permitted handoff.
Do not store workflow progress in the frame or invent a governed frame for other
modes. This declaration reports qualified authority; it grants none. READ-ONLY
permits no mutation. A change in action scope still needs the applicable approval.

This presentation does not change lifecycle ownership. Planning, update,
execution, review, completion and roadmap development remain workflow phases.
Supporting actions may have no phase. Upstream Apply, Verify, Sync, Archive,
Explore and Update create no Governance Kit phase; embedded Change Update
retains its parent phase.

## Continuation reminder

Continue the authorized work, including required handoffs, until complete.
Do not stop merely at a checkpoint or completed subtask. Honor user stops
immediately. Otherwise, stop only for missing authority, an unmet prerequisite
or a blocker that cannot be resolved within scope. Follow the
[shared continuation and handoff rules](workflow-rules.md#continue-or-stop).

## Continue or stop

Once the user authorizes a workflow, continue its authorized work, including
required handoffs, until the work is complete or a boundary requires additional
authority. Do not return control while useful work can proceed safely under
existing authority. A routine checkpoint, completed subtask, unexpected condition
or uncertainty resolvable through authorized inspection is not a stopping point.

Apply an explicit user stop immediately. Otherwise, stop only when a required
decision or permission is missing, an unmet prerequisite or genuine blocker
cannot be resolved within existing authority, or [proportionate
recovery](#recover-proportionately) requires escalation. Explain the concrete boundary and
what is needed to proceed. Entry authority does not waive admission requirements.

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
  the remaining condition, or the user explicitly stopped the work and further
  progress requires renewed direction.
- **Blocked:** A concrete safety, access, external-state, or inseparable
  overlap condition prevents progress and no safe in-scope action can resolve
  it.

Do not expand scope, switch lifecycle owners outside permitted handoffs, begin an
unapproved next action, push, publish, deploy, perform destructive recovery, or
alter unrelated work.
Use the [operations standard](operations-and-handoffs.md) for
overlap, explicit-path checkpoints, durable records, and detailed handoffs.

## Recover proportionately

Apply this rule to every obstacle met during authorized work: a failing test
or fixture, a live or external run, a build, tool or environment error, or any
other attempt that did not work. Keep correcting while correction is working,
and escalate as soon as it is not.

### Correct when the result is unchanged

A correction may proceed only within the receiving workflow's existing scope
and permissions. It must preserve the approved result or claim, required
behavior, success and failure conditions, effect targets and limits, and
material risk.

During implementation, this permits fixing implementation, tests or fixtures to
achieve the approved result. During a run that deliberately holds a subject or
condition fixed, preserve those fixed items, including applicable prompts or
inputs, code or skills under test, models, tools and comparisons. Do not change
a fixed subject or condition to improve an observed result.

Establish the cause before making a correction. Safe authorized inspection may
continue to identify it; an unknown cause does not justify another attempted
run. Setup the work does not test is correctable only when the correction
preserves these boundaries and its effects are already authorized.

Make the permitted correction, repeat affected checks, record the change and
reason, and preserve the failed run unchanged. This rule grants no mutation or
effect permission and does not override a workflow-specific stop or retry
prohibition.

### Give each retry a new reason

Before trying again, state the cause you now believe, what you changed, and why
the result should now differ. Do not repeat a correction already tried. An
intermittent failure counts as a cause only when it is named and checked, such
as a service outage confirmed to have ended.

### Prefer fast loops

Use the fastest faithful check available, such as a focused test, dry run, or
local or smaller-scope run. When such a check can exercise the correction,
confirm it before repeating a slow, expensive or risky run.

If no smaller check can faithfully confirm the correction, record why,
establish the known cause and expected difference from available evidence, and
use only an already-authorized bounded run for confirmation. Do not repeat a
slow run merely to search for a cause.

Consider a faster check when reaching the first failure is costly. Build one
only when it is faithful, proportionate and within scope; otherwise use the
existing escalation route if no permitted confirmation remains.

### Stop when correction stops working

Stop the affected work and escalate when:

- the same failure returns after a correction aimed at it; or
- two consecutive corrections leave the failure at the same point.

A failure that moves further, such as setup passing and a later step failing,
is recovery progress. A numeric allowance never postpones an earlier stop.
Sunk effort is never a reason to continue.

### Limit retries where cost, time or effects are real

For a live, paid, external, shared-system or long-running run, the default
recovery allowance is at most 2 additional attempts after the original attempt.
Count every retry, replacement, continuation, redrive or successor in that same
recovery sequence. A new run or generation identity does not reset the
allowance.

The sequence stays within approved cumulative run, spend, effect and
wall-clock limits. State the wall-clock deadline or duration and its starting
point; it covers the original attempt and its recovery, not a fresh duration
for each successor. Stop before another attempt when any limit is exhausted.

A plan may set a lower allowance, including zero, for a named risk, such as a
high cost or long duration per run, an irreversible effect, a shared
production system, or privacy or safety exposure. It may set a higher
allowance only when justified and approved by the owner. The default allowance
never authorizes effects or resources beyond an existing grant. Cheap, fast
local loops need no numeric allowance; the other recovery rules still apply.

### Escalate anything else

Stop before another attempt and ask the owner when a correction would change
anything a correction must preserve, including a fixed subject or condition,
responds to an unwelcome result rather than a cause, has an unknown cause, or
needs effects beyond current approval, or when privacy, permission, safety or
containment fails. Continue other independent authorized work.

When escalating, report what failed, each correction tried and its result, the
best current explanation, the options, and a recommendation.

### Plan recovery permissively

When a plan proposes live, effectful or long-running work, its recovery terms
name what each run holds fixed, its recovery allowance and its time limit,
and freeze nothing else. Where practical, plan a fast check that can catch
setup problems before the slow run. Set limits from real risk. Do not write
terms that leave a reasonable attempt no way to recover from an ordinary setup
slip. Specialist methods, such as controlled experiments, may add integrity
rules but do not replace this rule.

## Handoff and final footer

Give the detailed handoff required by the selected skill and Operations
standard. Then add one thematic break and this concise footer:

- **Working mode:** `<GOVERNED | OPERATE | DIRECT | READ-ONLY>`
- **Target:** `<kind / identity; GOVERNED only>`
- **Authorized entry:** `<owner-authorized lifecycle entry; GOVERNED only>`
- **Authority evidence:** `<concise provenance and applicable approval reference>`
- **Current workflow / gate:** `<current workflow and gate, when applicable>`
- **Branch:** `<actual branch, when applicable>`
- **Checkpoint / commit:** `<trusted checkpoint and remaining dirt, when applicable>`
- **Next recommended action:** `<one eligible next action; None when none>`

Then add:

`**Control returned because:** <Complete | Approval required | Blocked> — <concrete reason>.`

When a Governance decision remains unresolved, ask the missing question in ordinary language and return control with the applicable footer and an Approval required disposition. No special question marker, terminal-line format or native question-consumption exception is required.

The owner’s subsequent message is assessed as ordinary new human input in the context of that question. Do not repeat a resolved decision. Question formatting does not establish owner authority, native state validity or permission for effects.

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

The pure footer renderer is an optional formatting helper, including on the
qualified Pi-through-Paseo path. Calling it is not required. Whether authored
directly or rendered, place the footer in the assistant response using the
presentation above and qualified values, including the freshly observed branch.
CLI or TUI display is not response-placement proof.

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

## Clear communication

- Write responses and authored prose in plain, direct language, including brief
  messages. Prefer concrete actions and familiar words, and explain necessary
  technical terms. This general duty does not expand the trigger for the formal
  same-context rewrite below.
- Before presenting substantial or consequential communication—including
  reasoning, reviews, recommendations, plans, handoffs, or Explore results,
  invoke the [same-context rewrite](../../.agents/skills/osgk-same-context-rewrite/SKILL.md)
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

Use the [documentation writing rules](documentation.md#documentation-requirements)
for durable instructions and human guidance.

## Use shared standards

Read a standard when the action needs its rules:

- [Architecture and design](architecture-and-design.md)
- [Change boundaries](change-boundaries.md)
- [Coding](coding.md)
- [Testing and evidence](testing-and-evidence.md)
- [Documentation](documentation.md)
- [Documentation map](documentation-map.md)
- [Review and response](review-and-response.md)
- [Isolated-agent profiles](isolated-agent-profiles.md)
- [Operations and handoffs](operations-and-handoffs.md)
- [External advisory work](external-advisory.md)
- [Planning and exploration](planning-and-exploration.md)
- [Research and decisions](research-and-decisions.md)
- [Roadmaps](roadmaps.md)

The linked standard owns its complete shared procedure. Skills and entry
points state only their local trigger, value, or consequence.
