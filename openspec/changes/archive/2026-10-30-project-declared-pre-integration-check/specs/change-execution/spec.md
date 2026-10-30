# Spec Delta

## ADDED Requirements

### Requirement: Execution runs the declared pre-integration check before its checkpoint
Before creating the delivery or correction checkpoint, Change Execute SHALL stage the delivery changes, run `./osgk integration-check run`, and then record the full result record, or the line `pre-integration check: none declared`, in the change's `evidence.md`. The recorded tree id is the staged delivery before that evidence record is added.

#### Scenario: Check passes before checkpoint
- **WHEN** a declared check passes on the staged delivery
- **THEN** Execute records the result with its tree id and then creates the `execute:` checkpoint

#### Scenario: Nothing declared
- **WHEN** the project declares no check
- **THEN** Execute records `pre-integration check: none declared` and continues

### Requirement: Execution does not checkpoint a failing check as complete
A `fail` or `invalid-declaration` result SHALL be corrected within the approved plan, or reported as a blocker, before the checkpoint. Execute SHALL NOT describe a failing check as passing. The result is an early warning and SHALL NOT replace Change Complete's gate.

#### Scenario: Check fails
- **WHEN** the declared check fails on the staged delivery
- **THEN** Execute records the failure, corrects it within the plan or reports a blocker, and creates no checkpoint that claims complete delivery
