# Governance contract

For each new user message, confirmation checks user intent against the current
working mode. In GOVERNED mode it also confirms the target and the owner's
authority to enter a governed workflow. It does not determine lifecycle status
or admit work on behalf of a skill.

## Confirm current intent

Run and await `./osgk governance.confirm-frame` from the repository root before
answering or doing task work. Follow the returned procedure, facts and shared
rules. The command supplies the applicable instructions; do not reconstruct a
parallel confirmation procedure from this document.

Only a direct answer to a reconstructable question from unfinished confirmation
may resume that same procedure under [Procedural-response continuity](standards/governed-routing.md#procedural-response-continuity).
New or mixed requests confirm normally. Apply stops and revocations immediately.
Command failure stops dependent work.

Confirmation is an agent duty, not host enforcement. Stored state is context,
not permission. The [routing standard](standards/governed-routing.md) owns mode
selection, transitions and handoffs; the [frame standard](standards/governed-frame.md)
owns the state contract. The [runtime guide](docs/agent-action-runtime.md) explains
commands, private state and recovery.

## Continue the authorized activity

For GOVERNED work, place Target and Authorized workflow before substantive
content. Follow the command's initial handoff and the receiving skill's gate.
A null entry admits no lifecycle workflow. Later workflow handoffs remain with
their owners and do not themselves change the frame.

Apply the [shared workflow rules](standards/workflow-rules.md) before mutation
and at control return. They own declarations, placement safeguards, overrides,
continuation, clear communication and the final footer. Read other standards
when the activity needs them; keep exact work and checkpoints with their owners.

## Entry routes

This table is the canonical inventory of owner-authorized lifecycle entries.
The [routing standard](standards/governed-routing.md#owner-authorized-lifecycle-entry)
owns target compatibility. Each skill independently checks admission and effects.

| Route | Use when |
| --- | --- |
| [`osgk-roadmap-develop`](../.agents/skills/osgk-roadmap-develop/SKILL.md) | Develop or revise roadmap strategy |
| [`osgk-improvement-capture`](../.agents/skills/osgk-improvement-capture/SKILL.md) | Investigate and record an improvement opportunity |
| [`osgk-change-initiate`](../.agents/skills/osgk-change-initiate/SKILL.md) | Create a first complete change plan |
| [`osgk-plan-review`](../.agents/skills/osgk-plan-review/SKILL.md) | Review a complete plan |
| [`osgk-change-execute`](../.agents/skills/osgk-change-execute/SKILL.md) | Deliver a stable reviewed plan |
| [`osgk-change-review`](../.agents/skills/osgk-change-review/SKILL.md) | Review delivered work |
| [`osgk-change-complete`](../.agents/skills/osgk-change-complete/SKILL.md) | Complete reviewed, accepted work |

## Supporting paths

Qualified DIRECT work follows the [DIRECT rule](standards/governed-routing.md#direct-working-mode)
and shared workflow rules on the qualified actual default branch, subject to
placement and overlap rules. It stores no governed target or scope ledger.
[Manage Documentation](../.agents/skills/osgk-manage-documentation/SKILL.md) owns
standalone documentation assessment and edits. Documentation within a governed
target stays with that target's workflow.

## Shared standards

Use the [shared standards index](standards/workflow-rules.md#use-shared-standards) to find the relevant standard.
Each standard owns its shared rules; skills and entry points state only the
local trigger or consequence.
