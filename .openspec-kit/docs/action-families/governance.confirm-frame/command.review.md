<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Command: governance.confirm-frame

Select confirmation instructions from current observations and optional native context.

[Overview](README.md) · [Agent journey](agent-journey.review.md) · [Executable definition](../../../config/agent-actions/governance/command.mjs)

## Operations

| Form | What happens |
| --- | --- |
| `./osgk governance.confirm-frame` | Default retrieve: serve establishment or a continuation action from current mechanical context. |
| `./osgk governance.confirm-frame establish` | Prepare establishment instructions and current target candidates. |
| `./osgk governance.confirm-frame establish --state -` | Read the agent's proposed determination from stdin; validate it and serve the matching after-validation action. |

The command does not interpret the user's message. The agent does that using the selected instructions. In particular, a continuation action tells the agent to notice changed direction or revocation and establish again when required.

## Command observations — before action selection

- `repository.identity`
- `worktree.identity`
- `git.branch`

These are command-level observations, not an action's internal fact list. Repository/worktree identity protect location and history consistency; branch supplies current placement evidence. A GOVERNED submission also needs target catalog/evidence. Selected actions can request additional facts, collected only when missing from this invocation.

## Pi session context

The host supplies session and tool-call identity, conversation branch/ancestry and selected prior action records with visible tool results. The command validates these before reusing a prior determination. The records live in Pi session history; there is no separate governance ledger. Native conversation branch is distinct from Git branch.

New/fork/tree/unverified contexts establish fresh. Matching resume/reload permits history validation, rather than guaranteeing reuse. Source/session/worktree mismatch, missing terminal results or uncertain history prevents reuse. History supplies context, never permission.

## Routes — same entries used by execution

| Route ID | Condition | Selected action |
| --- | --- | --- |
| `prepared` | Establishment requested without a submitted state. | [establish-frame](establish-frame.review.md) |
| `validated-governed` | Submitted GOVERNED determination passed current checks. | [after-validation-governed](after-validation-governed.review.md) |
| `validated-operate` | Submitted OPERATE determination passed current checks. | [after-validation-operate](after-validation-operate.review.md) |
| `validated-direct` | Submitted DIRECT determination passed current checks. | [after-validation-direct](after-validation-direct.review.md) |
| `validated-read-only` | Submitted READ-ONLY determination passed current checks. | [after-validation-read-only](after-validation-read-only.review.md) |
| `fresh` | No reusable current determination; establish fresh. | [establish-frame](establish-frame.review.md) |
| `continue-governed` | Reusable GOVERNED determination is available as context. | [continue-governed](continue-governed.review.md) |
| `continue-operate` | Reusable OPERATE determination is available as context. | [continue-operate](continue-operate.review.md) |
| `continue-direct` | Reusable DIRECT determination is available as context. | [continue-direct](continue-direct.review.md) |
| `continue-read-only` | Reusable READ-ONLY determination is available as context. | [continue-read-only](continue-read-only.review.md) |

## Mechanical checks

- **sources:** Safe current family, procedure, rule, schema and command sources are required.
- **binding:** Verified native session/worktree/ancestry and visible terminal results are required only for history reuse.
- **input:** Submission requires strict complete mode and non-null compatible GOVERNED entry.
- **current:** Known preparation, source identity, selected target and consequential current-fact checks must agree.

Before accepting a submitted determination, the command checks repository/worktree/branch again and compares selected-target evidence for GOVERNED. A recheck records its reason and before/after digests/times. A relevant change refuses validation; it does not silently replace the original observation. This is a deliberate submission check, distinct from ordinary fact reuse.

## Failures

A failed command returns a code, diagnostic, known outcome, fix and effect information. It selects no recovery action.

| Code | Next step |
| --- | --- |
| `working-source-context-changed` | Run ./osgk governance.confirm-frame establish again before submitting changed sources. |
| `preparation-facts-changed` | Run ./osgk governance.confirm-frame establish again using current facts. |
| `current-facts-changed` | Stop dependent work; retrieve current confirmation before a new submission. |
| `selected-target-source-changed` | Retrieve current target evidence before submitting again. |
| `target-entry-incompatible` | Resolve the compatible target and authorized workflow with the owner. |
| `required-fact-unavailable` | Resolve the reported repository/worktree/branch observation before dependent work. |
| `establishment-schema-invalid` | Submit only the complete semantic mode/frame fields shown by establishment instructions, with a non-null governed entry. |
| `obsolete-confirm-frame-operation` | Use retrieve or establish; old operations and compatibility are retired. |
| `unsupported-agent-action-operation` | Use ./osgk governance.confirm-frame --help; inspection is ./osgk actions catalog --json and formatting is ./osgk presentation render-footer. |

## Possible write

- `native-action-entry-append` — see [effect meaning and actual outcome](../effects.review.md).

Source/fact/history reads are observations. Catalog/projection inspection writes no session history. Successful validation does not prove that recording succeeded or that the agent completed its work.
