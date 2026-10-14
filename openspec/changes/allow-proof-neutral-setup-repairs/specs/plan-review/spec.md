## MODIFIED Requirements

### Requirement: Finite recovery plans are challenged in full and may authorize no recovery
Plan Review SHALL check recovery terms for runs that touch real systems, cost
money or take a long time against the shared recovery standard, and SHALL block
terms that are over-restrictive or lack a finite retry allowance or a stop for
when correction stops working. For an experiment, Plan Review SHALL find every
path that can try again after failure or invalidity, regardless of its label,
and each SHALL be prohibited or satisfy the experiment recovery rule. A plan may
authorize no recovery.

#### Scenario: Recovery uses another name
- **WHEN** a correction, rerun, replacement, continuation, redrive, or successor can repeat decision-bearing work after failure
- **THEN** Plan Review applies the complete finite-recovery checks regardless of whether the plan calls it a retry

#### Scenario: Recovery terms have no finite limit or stop
- **WHEN** recovery terms lack a finite retry allowance or a stop for when correction stops working
- **THEN** Plan Review blocks stability and requires terms under the shared recovery standard

#### Scenario: Experiment recovery terms are challenged in full
- **WHEN** an experiment plan has a path that can repair, correct, rerun, repeat, replace, continue, redrive, or create a successor after failure or invalidity
- **THEN** Plan Review challenges its maximum successors, successor identity, repeated checks, cumulative limits, unchanged decisions and invariants, result-chasing barrier, authority end, and stop rules

#### Scenario: A recovery envelope is open-ended
- **WHEN** an envelope lacks a finite successor limit, permits result-driven changes, omits cumulative cost or safety limits, or can change an approved decision
- **THEN** Plan Review blocks the envelope from granting successor authority

#### Scenario: No recovery is authorized
- **WHEN** a named failure is terminal and the plan permits no repair, repetition, continuation, or successor
- **THEN** Plan Review verifies the terminal stop without requiring recovery machinery

#### Scenario: Recovery terms are over-restrictive
- **WHEN** recovery terms lock down setup the run does not test, so that fixing an ordinary setup slip would need new approval, or allow no retry without a named risk
- **THEN** Plan Review blocks stability and requires terms under the shared recovery standard

## REMOVED Requirements

### Requirement: Every recovery path is prohibited or bounded by the finite-recovery envelope
**Reason**: Merged into "Finite recovery plans are challenged in full and may authorize no recovery", which now carries its every-path rule and both of its scenarios.
**Migration**: None; the merged requirement keeps the same checks.
