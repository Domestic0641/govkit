## ADDED Requirements

### Requirement: Plan Review challenges experiment readiness and recovery
Plan Review SHALL verify that a planned experiment still passes the accepted
decision-value gate and proportionately qualifies its decision-critical
components and exact scored path. Review SHALL challenge privacy and
containment, causal diagnostics, assignment and state exclusivity, summary
admission, immutable-generation recovery, evidence-layer separation, and any
claim that a simplified canary or lower-layer pass proves a treatment result.
It SHALL verify that every materially consequential omitted or inapplicable
exact-path component has a claim-relative rationale.
When a plan proposes a recovery envelope, Plan Review SHALL challenge its
eligible technical failure classes, successor limit, permitted repair and
requalification, cumulative limits, protected invariants, treatment-aware
adjustment barrier, and stop conditions before accepting pre-authorized loops.

#### Scenario: Plan relies on a simplified canary
- **WHEN** a planned canary does not traverse a decision-critical part of the scored evidence path
- **THEN** Plan Review records a blocking plan defect or requires the claim to be narrowed to the path actually qualified

#### Scenario: Recovery would modify scored evidence
- **WHEN** a plan permits repair, replacement, recalculation, or continuation inside a generation after scored dispatch begins
- **THEN** Plan Review requires immutable terminal preservation and a separately reviewed and requalified successor before declaring the plan stable

#### Scenario: Recovery envelope is open-ended
- **WHEN** a proposed envelope lacks a finite successor limit, permits result-driven adjustment, omits cumulative cost or safety stops, or can change protected experiment meaning
- **THEN** Plan Review records a blocking plan defect and does not treat the envelope as successor authority
