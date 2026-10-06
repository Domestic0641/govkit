<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Command and action management

The command reads mechanical observations and selects an action. The action supplies its procedure, requested facts and canonical rules. The immediate result describes what was served or validated. Pi separately reports any session-history write.

## Read in this order

1. [Agent journey](governance/agent-journey.review.md): when instructions arrive and what the agent receives.
2. [Command](governance/command.review.md): operations, observations, routes, checks, failures and possible writes.
3. The action pages below: instructions, facts, rules and editable sources.
4. [Available facts](facts.review.md) and [write effects](effects.review.md).

Command → selected action → procedure + requested facts + rules → immediate result → separately reported write outcome.

## Action pages

| Action | Selected when |
| --- | --- |
| [establish-frame](governance/establish-frame.review.md) | Establishment requested without a submitted state. No reusable current determination; establish fresh. |
| [continue-governed](governance/continue-governed.review.md) | Reusable GOVERNED determination is available as context. |
| [continue-operate](governance/continue-operate.review.md) | Reusable OPERATE determination is available as context. |
| [continue-direct](governance/continue-direct.review.md) | Reusable DIRECT determination is available as context. |
| [continue-read-only](governance/continue-read-only.review.md) | Reusable READ-ONLY determination is available as context. |
| [after-validation-governed](governance/after-validation-governed.review.md) | Submitted GOVERNED determination passed current checks. |
| [after-validation-operate](governance/after-validation-operate.review.md) | Submitted OPERATE determination passed current checks. |
| [after-validation-direct](governance/after-validation-direct.review.md) | Submitted DIRECT determination passed current checks. |
| [after-validation-read-only](governance/after-validation-read-only.review.md) | Submitted READ-ONLY determination passed current checks. |

## Management and evidence

These Markdown pages are current-source projections beside the definitions, with formatted instruction previews. They contain no observed live-agent outcomes. The HTML [source view](../../docs/generated/governance-actions.html) offers expandable detail. Change-local captured views remain evidence for their exact candidate, not the reusable management home. The machine catalog is read from current sources using `./osgk actions catalog --json`; `--action <id>` selects one action.

To change instructions edit the linked procedure, to change action facts/rules edit its YAML, and to change routing edit [command.mjs](governance/command.mjs). Then run `node .openspec-kit/bin/generate-agent-action-catalog.mjs`; `--check` detects stale projections. Generation is explicit, not a background watcher.

The [family index](governance.confirm-frame.yaml) is an explicit membership list; it does not route or collect facts. File presence alone does not enroll an action.

## Advanced machine contracts

| Contract | Scope |
| --- | --- |
| [Working-state input](schemas/working-state-input.schema.json) | Agent submission: mode and, for GOVERNED, a frame. |
| [Governed frame](schemas/governed-frame.schema.json) | Target and authority evidence inside GOVERNED state. |
| [Working state](schemas/working-state.schema.json) | Validated input with version identifiers added. |
| [Working-confirmation result](schemas/working-confirmation-result.schema.json) | Immediate governance semantic result and recording information. |
| [Action invocation](schemas/action-invocation.schema.json) | Shared call record, with current governance/effect-specific checks. |
| [Invocation result](schemas/action-invocation-result.schema.json) | Generic instructions, typed failure or governance result. |
| [History context](schemas/action-history-context.schema.json) | Current governance determination/preparation selected from Pi history. |

Schemas describe shape; runtime code also checks field relationships, identities and bounds. History and records grant no authority.
