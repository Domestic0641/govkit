## ADDED Requirements

### Requirement: Covered coherence correction
Update SHALL distinguish a material planning decision from a mechanically
necessary coherence correction already authorized by the approved outcome and
boundary. An embedded Update SHALL reconcile the latter without creating a new
approval gate and SHALL return directly to its parent execution or remediation
sequence.

A correction that changes outcome, boundary, architecture, public behavior,
permissions, material risk, destructive effects, or external effects SHALL
remain subject to an exact new owner decision or the workflow that owns the
changed consequence.

#### Scenario: Existing approval covers reconciliation
- **WHEN** remediation within the approved outcome makes one or more planning artifacts mechanically stale but introduces no material consequence
- **THEN** embedded Update reconciles and validates the affected artifact set and returns to the approved sequence without another confirmation

#### Scenario: Reconciliation exposes a new decision
- **WHEN** coherent planning requires a materially different consequence from the approved one
- **THEN** Update leaves that consequence unapplied and requests or routes the new decision
