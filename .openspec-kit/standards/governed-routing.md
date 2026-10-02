# Governance rules

Use these rules to interpret the user's request during frame confirmation.
The CLI supplies the applicable procedure and rule sections. The agent decides
intent; stored state and tool observations do not grant permission.

## Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A bounded planning and implementation unit owned by the OpenSpec change lifecycle. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Use this compatibility table:

| Target | Non-null owner-authorized entry |
| --- | --- |
| New or existing roadmap | `osgk-roadmap-develop` |
| New change | `osgk-change-initiate` |
| Existing active change | `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-execute`, `osgk-change-review`, `osgk-change-complete` |
| New or existing improvement | `osgk-improvement-capture` |

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

##### Entry routes

These are the supported entries, their skill locations and purposes. The
selected skill checks its own prerequisites and permitted work.

| Route | Use when |
| --- | --- |
| [`osgk-roadmap-develop`](../../.agents/skills/osgk-roadmap-develop/SKILL.md) | Develop or revise roadmap strategy |
| [`osgk-improvement-capture`](../../.agents/skills/osgk-improvement-capture/SKILL.md) | Investigate and record an improvement opportunity |
| [`osgk-change-initiate`](../../.agents/skills/osgk-change-initiate/SKILL.md) | Create a first complete change plan |
| [`osgk-plan-review`](../../.agents/skills/osgk-plan-review/SKILL.md) | Review a complete plan |
| [`osgk-change-execute`](../../.agents/skills/osgk-change-execute/SKILL.md) | Deliver a stable reviewed plan |
| [`osgk-change-review`](../../.agents/skills/osgk-change-review/SKILL.md) | Review delivered work |
| [`osgk-change-complete`](../../.agents/skills/osgk-change-complete/SKILL.md) | Complete reviewed, accepted work |

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

## Workflow progression

Workflow progression does not itself replace the frame. Each receiving workflow
checks its own prerequisites and permissions using the current user direction
and the predecessor's result. It may narrow or refuse work, never enlarge the
user's permission. A same-turn handoff needs no new confirmation solely because
the receiving workflow differs from the authorized entry.

Planning approval does not authorize execution; delivery review does not grant
acceptance or completion. A restriction for a later workflow boundary travels
in that workflow's existing record or handoff until applied or discharged.

Apply the [shared workflow rules](workflow-rules.md) for declarations, mutation
safeguards, communication and control return. Resolve missing lifecycle facts
with the owning workflow; do not store lifecycle status in the frame.
