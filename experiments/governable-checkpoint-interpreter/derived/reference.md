# Checkpoint shadow reference

> Derived experimental output. Canonical authority remains in the linked written sources. This reference cannot authorize or perform a checkpoint effect.

- Model: `1.0.0-experimental`
- Model identity: `e09c3261f98af8b3bb3d1e12e16bae582ec1a4df1aac86f491b4600547500d45`
- Source identity: `ad7d11ee83a3bb06b16137762223f72549ef0684e54c8adedf9561297965d70f`
- Generate: `node scripts/checkpoint-model.mjs project --write-generated-reference`
- Temporal limit: observations are point-in-time; non-containment cannot prove historical non-publication or close a post-check race.

## Ordered normal procedure

1. Observe the selected repository using only the declared local read-only Git adapters.
2. Stop for agent judgment on exact ownership, evidence dependencies, and overlap.
3. Stop for exact local-checkpoint authority.
4. Select create versus amend from the qualified run state.
5. For amendment, request fresh canonical publication evidence; shadow mode never fetches.
6. Evaluate dependency and amendment safety. Missing, stale, failed, or conflicting evidence stops.
7. Preview the exact create or amend effect without staging, committing, amending, fetching, or pushing.

## Decision table

| Action | Ownership | Authority | Publication/dependency | Result |
| --- | --- | --- | --- | --- |
| create | confirmed | granted | not applicable | preview first working commit |
| any | unknown/conflicting | any | any | stop for overlap/ownership |
| any | confirmed | missing/conflicting | any | stop for authority |
| amend | confirmed | granted | not-contained and dependency-free | preview amendment |
| amend | confirmed | granted | contained, ambiguous, unavailable, or dependent | preserve and stop |

## State flow

```text
cp.observation.repository -> cp.judgment.ownership
cp.judgment.ownership -> cp.authority.local-commit / cp.stop.overlap / cp.stop.overlap
cp.authority.local-commit -> cp.rule.action / cp.stop.authority / cp.stop.authority
cp.rule.action -> cp.effect.create / cp.observation.publication
cp.observation.publication -> cp.rule.amend-safety / cp.stop.publication / cp.stop.publication / cp.stop.publication
cp.rule.amend-safety -> cp.effect.amend / cp.stop.publication
cp.effect.create -> cp.terminal.previewed
cp.effect.amend -> cp.terminal.previewed
cp.stop.overlap -> blocked
cp.stop.authority -> approval-required
cp.stop.publication -> blocked
cp.terminal.previewed -> effect-previewed
```

## Judgment and authority map

| Stable ID | Owner | Question | Responses |
| --- | --- | --- | --- |
| `cp.judgment.ownership` | agent | Are every changed path and evidence dependency run-owned and safely separable? | confirmed, unknown, conflicting |
| `cp.authority.local-commit` | owner-or-qualified-skill | Does exact local checkpoint authority cover this target, scope, and effect? | granted, missing, conflicting |
| `cp.observation.publication` | canonical-checkpoint-operator | Supply the fresh publication/topology result obtained by the canonical state-changing fetch procedure. | not-contained, contained, ambiguous, unavailable |

## Source traceability and conformance

| Stable ID | Kind | Source | Direct cases |
| --- | --- | --- | --- |
| `cp.observation.repository` | observation | source.operations.checkpoint | all |
| `cp.judgment.ownership` | judgment-port | source.operations.checkpoint | initial, mixed-dirt |
| `cp.authority.local-commit` | authority-port | source.governance | initial |
| `cp.rule.action` | rule | source.operations.checkpoint | initial, safe-amend, unsafe-amend |
| `cp.observation.publication` | authority-port | source.operations.checkpoint | safe-amend, unsafe-amend |
| `cp.rule.amend-safety` | rule | source.operations.checkpoint | safe-amend, unsafe-amend |
| `cp.effect.create` | effect-preview | source.operations.checkpoint | initial |
| `cp.effect.amend` | effect-preview | source.operations.checkpoint | safe-amend |
| `cp.stop.overlap` | stop | source.operations.checkpoint | mixed-dirt |
| `cp.stop.authority` | stop | source.governance | missing-authority |
| `cp.stop.publication` | stop | source.operations.checkpoint | unsafe-amend |
| `cp.terminal.previewed` | terminal | source.operations.checkpoint | initial, safe-amend |

The coverage ledger contains 16 sourced entries. Trace observations labeled inference, conflict, or uncertainty are evidence only and cannot become executable behavior.

## Non-authority and prohibited effects

The interpreter validates packet shape, not truth. Supplied judgments and authority remain visibly conditional. It prohibits: fetch, stage, commit, amend, push, config-write, hook, helper, network, lifecycle-persistence, canonical-source-write, effect-preview-execution.
