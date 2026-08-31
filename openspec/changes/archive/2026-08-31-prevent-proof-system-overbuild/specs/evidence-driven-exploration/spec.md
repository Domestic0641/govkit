## ADDED Requirements

### Requirement: Evidence method is selected by parent decision value
Governed exploration SHALL use the least elaborate safe and faithful evidence
capable of resolving the parent decision, in this preference order when each
method can answer the claim: accepted evidence or current-state inspection; a
focused deterministic or static check; a bounded real-use or operator smoke
observation; an affected integration check; a synthetic fixture or harness;
and a controlled scored experiment.

The order SHALL NOT permit omission of prerequisite safety, permission,
privacy, correctness, recovery, or integration checks. A controlled scored
experiment SHALL be selected only when the practical decision requires
comparison or causal attribution that cheaper methods cannot answer.
Uncertainty, agent involvement, reproducibility, available apparatus, or the
ability to write a scorer SHALL NOT independently activate that method.

#### Scenario: Path-only launcher question uses direct observation
- **WHEN** the unresolved practical decision is only whether an existing launcher starts
- **THEN** the evidence plan selects an ordinary launched, did-not-launch, or inconclusive observation instead of extending experiment, scorer, or generation apparatus

#### Scenario: Integrated risk still receives integrated proof
- **WHEN** a change affects a shared runtime, release contract, destructive recovery path, migration, security, or permission boundary
- **THEN** the evidence plan retains the broader proof needed by that named risk even if a cheaper check exists for a narrower claim

### Requirement: Proof methodology resets when it stops advancing the decision
Before further hardening, the owning workflow SHALL reassess parent-relative
proportionality when material evidence shows that proof work is becoming a
workstream without producing new decision-bearing evidence. Warning evidence
includes setup-only corrections, repeated failure before the decision-bearing
action, material proof-specific code or fixtures, durable support surfaces
added mainly for proof, broad reruns without a newly exposed shared risk,
review findings that keep enlarging the mechanism, substantial effort without
new evidence, or owner feedback that proof has displaced the outcome.

The reassessment SHALL identify the unresolved parent decision, evidence
actually gained, whether the next correction directly approaches the
decision-bearing action, whether a cheaper direct, sequential, diagnostic, or
integration observation is now more faithful, and whether to continue,
simplify, stop, split, or seek explicit promotion. Warning signals SHALL be
semantic evidence rather than numeric quotas.

#### Scenario: Successive apparatus repairs add no decision evidence
- **WHEN** repeated corrections improve setup, validation, or recovery but still do not reach the decision-bearing action
- **THEN** the workflow reassesses and may simplify or stop instead of treating another apparatus correction as automatically required
