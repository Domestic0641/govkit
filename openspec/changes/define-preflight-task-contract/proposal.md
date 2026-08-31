## Why

Roadmap Item 3 showed that accurate deterministic qualification facts are not
by themselves a safe or useful agent-task interface. Item 4 must now test the
smallest complete alternative: one inspectable `plan-review.preflight` task
candidate that reuses those facts, keeps semantic Preflight judgment with the
agent, and can be qualified synthetically before any genuine Plan Review uses
it.

## What Changes

- Add one shadow v0 task definition containing only identity, objective,
  inputs, owner-readable procedure, and output schema.
- Add candidate-specific preparation that validates a minimum invocation,
  obtains only the declared primary facts and conditionally relevant
  diagnostics from fresh qualification, and renders one agent-readable packet
  whose procedure references each fact where it is used.
- Add candidate-specific completion that rejects identity, schema, integrity,
  and conditional-constraint failures and returns one validated typed result.
- Define the complete bounded Preflight result and structurally sufficient
  Stage 1 handoff without claiming that typed semantic judgments are
  deterministic.
- Add static verification, a comprehension canary, three fixed synthetic
  executions including the mandatory mixed structural/semantic case, and
  independent verification evidence, with task-specific typed validators and
  one checked terminal admission rule.
- Translate the complete authoritative written Preflight into the candidate
  under a bidirectional obligation trace and require explicit human
  supervision and acceptance of that translation before synthetic scoring.
- Correct the reused qualification substrate's reviewer reasoning values so
  the candidate cannot receive a fact that conflicts with the canonical
  isolated-reviewer profile.
- Keep written Plan Review Preflight authoritative and keep genuine
  operational shadow, Stage 1, Stage 2, effects, persistence, orchestration,
  generic runtime machinery, and mechanically resolved rule delivery outside
  this change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governance-action-qualification`: Add the shadow five-field Preflight task
  candidate, its candidate-specific prepare/complete boundary, typed result
  and Stage 1 handoff, and its fixed synthetic qualification contract.

## Impact

The change will affect only the distributable Governance Kit's qualification
configuration and generated projections, candidate-specific library/CLI
surface, focused tests and fixtures, and maintainer documentation. It will
reuse the existing `governance-qualify` supplier path, correcting only its
unsupported reviewer reasoning value, and the current Plan Review procedure.
It adds no external dependency, lifecycle gate, authority inference, durable
runtime state, automatic Plan Review consumption, or operational shadow.

The roadmap item and its reviewed architecture brief remain the strategic
trace. This change becomes the detailed planning owner for Item 4 only; Item 5
and any later activation remain separately governed.
