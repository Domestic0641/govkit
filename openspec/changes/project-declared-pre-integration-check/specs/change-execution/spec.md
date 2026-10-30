# Spec Delta

## ADDED Requirements

### Requirement: Execution runs the declared pre-integration check before its checkpoint
Before creating the delivery or correction checkpoint, Change Execute SHALL run `./osgk integration-check run` with the delivery changes staged and SHALL record the full result record, or the line `pre-integration check: none declared`, in `evidence.md`. A `fail` or `invalid-declaration` result SHALL be corrected within the approved plan, or reported as a blocker, before the checkpoint; Execute SHALL NOT describe a failing check as passing or checkpoint it as complete. This early result is advisory and SHALL NOT replace Change Complete's gate.

#### Scenario: Check passes before checkpoint
- **WHEN** a declared check passes on the staged delivery
- **THEN** Execute records the result with its tree id and then creates the `execute:` checkpoint

#### Scenario: Check fails
- **WHEN** the declared check fails on the staged delivery
- **THEN** Execute records the failure, corrects it within the plan or reports a blocker, and creates no checkpoint that claims complete delivery

#### Scenario: Nothing declared
- **WHEN** the project declares no check
- **THEN** Execute records `pre-integration check: none declared` and continues
