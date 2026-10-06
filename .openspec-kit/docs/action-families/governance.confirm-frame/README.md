<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Command and action management

[All families](../README.md)

The command reads mechanical observations and selects an action. The action supplies its procedure, requested facts and canonical rules. The immediate result describes what was served or validated. Pi separately reports any session-history write.

## Read in this order

1. [Agent journey](agent-journey.review.md): when instructions arrive and what the agent receives.
2. [Command](command.review.md): operations, observations, routes, checks, failures and possible writes.
3. The action pages below: instructions, facts, rules and editable sources.
4. [Available facts](../facts.review.md) and [write effects](../effects.review.md).

Invocation → observations/checks → route → Command result → Selected action → Agent instructions (procedure + requested facts + rules). Pi updates recording status in Command result.

## Action pages

| Action | Selected when |
| --- | --- |
| [establish-frame](establish-frame.review.md) | Establishment requested without a submitted state. No reusable current determination; establish fresh. |
| [after-validation-governed](after-validation-governed.review.md) | Submitted GOVERNED determination passed current checks. |
| [after-validation-operate](after-validation-operate.review.md) | Submitted OPERATE determination passed current checks. |
| [after-validation-direct](after-validation-direct.review.md) | Submitted DIRECT determination passed current checks. |
| [after-validation-read-only](after-validation-read-only.review.md) | Submitted READ-ONLY determination passed current checks. |
| [continue-governed](continue-governed.review.md) | Reusable GOVERNED determination is available as context. |
| [continue-operate](continue-operate.review.md) | Reusable OPERATE determination is available as context. |
| [continue-direct](continue-direct.review.md) | Reusable DIRECT determination is available as context. |
| [continue-read-only](continue-read-only.review.md) | Reusable READ-ONLY determination is available as context. |

## Management and evidence

These Markdown pages are current-source projections in the dedicated family documentation folder, with formatted instruction previews. They contain no observed live-agent outcomes. The HTML [source view](../../generated/governance-actions.html) offers expandable detail. Change-local captured views remain evidence for their exact candidate, not the reusable management home. The machine catalog is read from current sources using `./osgk actions catalog --json`; `--action <id>` selects one action.

To change instructions edit the linked procedure, to change action facts/rules edit its YAML, and to change routing edit [command.mjs](../../../config/agent-actions/governance/command.mjs). Then run `node .openspec-kit/bin/generate-agent-action-catalog.mjs`; `--check` detects stale projections. Generation is explicit, not a background watcher.

The command’s finite route destinations define family membership. The loader validates each action ID and fixed declaration path; file presence alone does not enroll an action. No separate family index is maintained.

## Advanced machine contracts

| Contract | Scope |
| --- | --- |
| [Working-state input](../../../config/agent-actions/schemas/working-state-input.schema.json) | Agent submission: mode and, for GOVERNED, a frame. |
| [Governed frame](../../../config/agent-actions/schemas/governed-frame.schema.json) | Target and authority evidence inside GOVERNED state. |
| [Working state](../../../config/agent-actions/schemas/working-state.schema.json) | Validated input with version identifiers added. |
| [Working-confirmation result](../../../config/agent-actions/schemas/working-confirmation-result.schema.json) | Immediate governance semantic result and recording information. |
| [Action invocation](../../../config/agent-actions/schemas/action-invocation.schema.json) | Shared call record, with current governance/effect-specific checks. |
| [Invocation result](../../../config/agent-actions/schemas/action-invocation-result.schema.json) | Generic instructions, typed failure or governance result. |
| [History context](../../../config/agent-actions/schemas/action-history-context.schema.json) | Current governance determination/preparation selected from Pi history. |

Schemas describe shape; runtime code also checks field relationships, identities and bounds. History and records grant no authority.
