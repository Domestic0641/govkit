# Governed routing

This standard owns working-mode meaning, transition approval and procedural-response continuity. The [frame standard](governed-frame.md) owns state structure and applicability. Receiving workflows own admission and execution; classification grants no permission.

## Invoke confirmation first

Before answering or doing task work for a new user message, run and await `./osgk governance.confirm-frame` as a standalone tool action. Follow its returned procedure before dependent work. The exception for a reconstructable direct answer to a current pending question is defined in [Procedural-response continuity](#procedural-response-continuity). New or mixed requests reconfirm the whole message. Stops and revocations apply immediately.

This is voluntary agent invocation, not automatic newest-message detection or host enforcement. Command failure stops dependent work. A remote-only External Advisory actor follows its exact handoff under the external-advisory standard instead of pretending to run the local command. See the [runtime guide](../docs/agent-action-runtime.md#begin-a-governed-turn).

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

##### Roadmap

 a named strategic objective owned by Roadmap Develop, covering durable strategy, sequence, dependencies, boundaries, or coordinated changes. Existing candidates normally come from `roadmaps/<identity>/` and their canonical roadmap documents.

##### Change

 a named bounded planning/implementation unit owned by the OpenSpec change lifecycle. Existing active candidates normally come from `openspec/changes/<identity>/`, with relevant canonical branch evidence.

##### Improvement

 a named evidence-backed opportunity owned by Improvement Capture. Existing candidates come from active canonical packets under `improvements/`; use the repository's actual packet identity/path convention rather than assuming every packet is a directory. A new opportunity need not already have evidence sufficient for adoption: Capture owns investigating it.

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

The entry records the lifecycle front door the owner authorized, not the current workflow phase. The canonical compatibility table is:

| Target | Non-null owner-authorized entry |
| --- | --- |
| New or existing roadmap | `osgk-roadmap-develop` |
| New change | `osgk-change-initiate` |
| Existing active change | `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-execute`, `osgk-change-review`, `osgk-change-complete` |
| New or existing improvement | `osgk-improvement-capture` |

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

##### Provenance

 retain truthful, sufficient support for the same target/entry. Do not append every answer, question, reviewer choice, or progress event. Change provenance only when material to the actual target/entry determination or to correcting inadequate support. Minimal paraphrase/source attribution is sufficient; routine state must not contain raw user messages or a transcript.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

### Procedural-response continuity

A direct answer to an explicit pending question from an active procedure/action is consumed by that procedure, without a new top-level confirmation, only when the answer remains within that pending question's subject and scope.

This covers bounded approval, rejection, clarification, and option/model selection. The active procedure still performs any reset/establishment that the answer actually requires. For example, “yes, execute” at a pending lifecycle-authority decision changes the entry before execution; choosing a reviewer does not.

The exception ends when that decision is consumed. It does not exempt all later messages in an active workflow. An answer containing a new request, changed target, extra scope, or conflicting restriction must be interpreted as a whole and sent through ordinary confirmation before dependent new effects. Never consume just “yes” while ignoring “but do not write.”

If the pending question or its context cannot be reconstructed, do not invent the exception. Use ordinary entry and resolve the missing meaning. Apply immediate stop/revocation instructions even before that reconciliation.

At every pending question, exact approval continues the named next step, subject to independent permissions and gates. Rejection preserves current stored state and forbids the rejected effect; finish that decision and continue only already-authorized work. An unclear answer preserves state and the pending decision: ask for the missing clarification and stop dependent effects. New or mixed requests use ordinary confirmation for the whole message before dependent effects. Apply holds and revocations immediately. In A, clarification occurs while state remains empty and permits only authorized inspection or clarification until establishment.

An approved departure or changed governed entry resets current state and follows the returned no-state establishment procedure. A rejected transition retains the current mode. Approval of additional scope in the same DIRECT task continues only that approved scope without resetting. Reviewer selection alone does not change entry.

Support one active governance decision per bound session. A new confirmation supersedes the old pending decision: finish or abandon it and never use the replacement observation note for an old answer or queued command. Two overlapping decisions with unchanged accepted generation are unsupported; an older command can consume the newer note. This is a voluntary procedural limit, not mechanical stale-caller enforcement.

## Continue through workflow-owned handoffs

The selected wrapper applies its own admission, scope, evidence, declaration,
work, checkpoint, and stop rules. It consumes the frame without rewriting it
to reflect its phase. Existing authorized automatic review entry remains
available; the receiving review still applies its gate independently.

A same-turn handoff does not require another Governance invocation solely
because the receiving action changes. Continue when the exact predecessor
result, applicable owner directions, and receiving gate permit it. Do not
compare the receiver's name with `authorizedEntry` as a staleness check.
Otherwise stop at the
existing boundary. Plan Review does not grant execution; Change Review does
not grant Human Acceptance or completion.

Reconsider the frame when new human input or consequential evidence changes
its target or authorized entry. Merely learning the workflow's current state
does not change the frame. A missing workflow fact is resolved
with its owner; do not create a lifecycle database in Governance.
