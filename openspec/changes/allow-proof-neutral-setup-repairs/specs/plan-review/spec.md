## MODIFIED Requirements

### Requirement: Finite recovery plans are challenged in full and may authorize no recovery
Plan Review SHALL check recovery terms for live, effectful or long-running runs against the
shared proportionate recovery rule and SHALL block terms that freeze more than
a run holds fixed, leave no reasonable recovery without a named risk, or lack a
finite budget or a no-progress stop. For an experiment, Plan Review SHALL also
identify every path that can repair, correct, rerun, repeat, replace, continue,
redrive, or create a successor after failure or invalidity, regardless of its
label, and SHALL challenge maximum successors, successor identity, repeated
checks, cumulative limits, unchanged decisions and invariants, result-chasing
barrier, authority end, and stop rules. A plan may authorize no recovery.

#### Scenario: Recovery uses another name
- **WHEN** a correction, rerun, replacement, continuation, redrive, or successor can repeat decision-bearing work after failure
- **THEN** Plan Review applies the complete finite-recovery checks regardless of whether the plan calls it a retry

#### Scenario: A recovery envelope is open-ended
- **WHEN** an envelope lacks a finite successor limit, permits result-driven changes, omits cumulative cost or safety limits, or can change an approved decision
- **THEN** Plan Review blocks the envelope from granting successor authority

#### Scenario: No recovery is authorized
- **WHEN** a named failure is terminal and the plan permits no repair, repetition, continuation, or successor
- **THEN** Plan Review verifies the terminal stop without requiring recovery machinery

#### Scenario: Recovery terms are over-restrictive
- **WHEN** recovery terms freeze setup the run does not test, or allow no retry without a named risk
- **THEN** Plan Review blocks stability and requires terms under the shared proportionate recovery rule

## REMOVED Requirements

### Requirement: Every recovery path is prohibited or bounded by the finite-recovery envelope
**Reason**: Merged into "Finite recovery plans are challenged in full and may authorize no recovery", which now carries its every-path rule and both of its scenarios.
**Migration**: None; the merged requirement keeps the same checks.
