# Spec Delta

## ADDED Requirements

### Requirement: Initiation plans behaviour claims for changes that could influence agent behaviour
When a first plan modifies documentation or instructions that influence or affect agent behaviour, Change Initiate SHALL classify the affected surfaces and record each change or preserve claim with its planned live check, faithful mechanical proof or owner waiver in the Evidence and Acceptance Plan, with the runs in the effect envelope. Meaning-neutral rewording MAY record "no behaviour change expected".

#### Scenario: Plan edits a standard
- **WHEN** a first plan edits a standard that agents follow
- **THEN** its Evidence and Acceptance Plan lists the affected behaviour claims and how each is proved

#### Scenario: Plan changes nothing that influences agent behaviour
- **WHEN** a first plan changes only deterministic code and its tests
- **THEN** no behaviour claim or live check is required
