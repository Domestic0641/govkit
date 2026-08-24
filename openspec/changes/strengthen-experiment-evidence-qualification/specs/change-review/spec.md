## MODIFIED Requirements

### Requirement: Change Review states exactly what an experiment proved
For a delivered experiment, Change Review SHALL assess these claims separately
when they apply:

- the chosen evidence could answer the practical question;
- the important components worked against known answers;
- the complete scored route was checked;
- the planned generation ran correctly;
- privacy and containment held; and
- a complete generation supports the stated comparison within its limits.

For every decision-critical derived value, review SHALL compare the value with
its preserved privacy-safe authoritative observation and frozen derivation. It
SHALL verify that the actual validator, optional adapter, measurement
derivation, scorer, and summary-admission path implement the planned response
and comparison contract and passed the applicable independent known answers.

Review SHALL reject a comparison from an incomplete, invalid, safety-failed,
unqualified, or unauthorized generation. It SHALL also reject a comparison
when raw provenance contradicts a derived value, privacy-safe evidence cannot
verify the dependent claim, the executable path omits a planned rule, or a
manual assessment supplies unqualified score authority. It SHALL preserve
useful narrower technical evidence without presenting that evidence as proof
about the tested idea.

When a successor relies on finite recovery, review SHALL verify its failure,
repair, repeated checks, identity, cumulative limits, and unchanged decisions
against the reviewed envelope. Review SHALL NOT repair, rescore, or reinterpret
an immutable historical generation in place.

#### Scenario: Setup proof is presented as an experiment result
- **WHEN** delivery proves that components or the complete route worked but has no valid complete scored generation
- **THEN** Change Review records the bounded technical result and no conclusion about the tested idea

#### Scenario: A successor was not independently checked
- **WHEN** a repaired attempt reuses an earlier generation or skips the checks affected by its repair
- **THEN** Change Review treats its comparison as invalid and blocks acceptance

#### Scenario: A successor exceeded its recovery envelope
- **WHEN** a successor changed an approved decision, responded to a treatment result, exceeded a cumulative limit, or used an undeclared failure or repair
- **THEN** Change Review records that the envelope did not authorize the attempt and blocks its comparison and acceptance

#### Scenario: Archived ledger conflicts with raw provenance
- **WHEN** an experiment result records a decision-critical derived count that conflicts with the authoritative safe observation under the frozen rule
- **THEN** Change Review rejects the comparison while preserving any independently valid narrower evidence

#### Scenario: Privacy-safe evidence cannot support the claim
- **WHEN** the retained privacy-safe record is insufficient to verify a decision-critical derivation and dependent claim
- **THEN** Change Review marks the measure unqualified, rejects its dependent comparison, and preserves only narrower safe evidence

#### Scenario: Manual assessment produces a result the scorer cannot produce
- **WHEN** a terminal result depends on manual regression or break-even rules omitted from the qualified executable scorer
- **THEN** Change Review does not accept that result as the planned experiment comparison

#### Scenario: Complete checked trace supports the result
- **WHEN** safe authoritative observations, derived values, runtime limitations, executable scoring, terminal admission, and independent known answers agree
- **THEN** Change Review may accept the comparison only for the frozen claim, observed conditions, and recorded limits

#### Scenario: Review discovers a historical comparison defect
- **WHEN** review finds that an immutable completed generation's comparison is unqualified
- **THEN** it records and routes the defect through the authorized owning workflow without rewriting or rescoring that generation in place
