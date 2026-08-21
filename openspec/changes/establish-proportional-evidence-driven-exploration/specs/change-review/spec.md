## ADDED Requirements

### Requirement: Change Review assesses delivered evidence against frozen claims
Change Review SHALL compare delivered observations with the plan's frozen
claims, conditions, evidence meanings, decision criteria, and limitations. It
SHALL distinguish implementation correctness from outcome or value evidence,
report support only within observed conditions, and preserve contradicted,
inconclusive, or superseded results as useful evidence without promoting a new
hypothesis or next action automatically.

#### Scenario: Delivery satisfies requirements but value evidence is absent
- **WHEN** implementation and contract checks pass but the predicted practical outcome was not observed
- **THEN** Change Review may verify delivery while leaving the value claim unresolved and preventing unsupported acceptance language

#### Scenario: Experiment result is technically invalid
- **WHEN** qualification, containment, execution, scoring, or evidence-path failure invalidates an experimental generation
- **THEN** Change Review records the invalid limitation and does not infer a treatment conclusion from component or apparatus proof

#### Scenario: Evidence supports the claim only in tested conditions
- **WHEN** qualified observations support the frozen claim for the tested cases but do not establish broader generality
- **THEN** Change Review records `supported within tested conditions` and preserves the untested boundary
