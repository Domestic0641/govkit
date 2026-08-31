## Why

Roadmap Item 3 showed that an accurate generic qualification report is not by
itself a safe or useful agent-task interface. Item 4 must test the smallest
complete alternative: one inspectable, shadow `plan-review.preflight` task
that selects only its needed deterministic inputs, keeps semantic judgment
with the agent, and is qualified synthetically before genuine Plan Review use.

## What Changes

- Add one candidate-specific v0 task definition containing only identity,
  objective, inputs, owner-readable procedure, and output schema.
- Add preparation that accepts only change identity and review-entry
  provenance, reuses `governance-qualify` internally, and projects four small
  Preflight-specific inputs plus conditionally necessary diagnostics.
- Add agent execution under the linked authoritative written Preflight and one
  canonical typed result whose `reviewPacket` is itself the Stage 1 structural
  handoff.
- Add completion that validates the prepared packet and result structure and
  integrity without reimplementing semantic review-routing policy.
- Add a human-supervised translation trace, static verification, one
  comprehension canary, three fixed synthetic cases including the mandatory
  mixed case and fresh written-procedure Stage 1, and independent verification
  through one small candidate-specific qualification checker.
- Correct the existing qualification substrate's unsupported reviewer
  reasoning value `max`, regenerate its existing projections, and strengthen
  the smallest exact-set regression check.
- Keep written Plan Review Preflight authoritative and keep operational
  shadow, activation, Stage 1, Stage 2, effects, persistence, orchestration,
  generic runtime machinery, and mechanically resolved rule delivery outside
  this change.

## Capabilities

### New Capabilities

- `plan-review-preflight-task`: Owns only the shadow five-field Preflight task,
  its candidate-specific prepare/agent/complete behavior, canonical typed
  result and structural Stage 1 handoff, and Item 4 synthetic qualification.

### Modified Capabilities

None. The reviewer-value correction makes the existing implementation conform
to the already accepted `governance-action-qualification` contract; it does not
change that capability's behavior contract.

## Impact

The change affects the distributable kit's qualification manifest and
generated projections, one candidate-specific task definition/library/command,
focused fixtures/tests, and maintainer documentation. It adds no external
dependency, lifecycle gate, authority inference, persisted state, automatic
Plan Review consumption, or operational shadow.

The roadmap remains canonical for Item 4 identity, sequence, boundaries, and
the later Item 5 relationship. This change owns only the detailed candidate
plan. Passing Item 4 can support an owner decision about Item 5; it cannot
activate the task or authorize genuine shadow use.
