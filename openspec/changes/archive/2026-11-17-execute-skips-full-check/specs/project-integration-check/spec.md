## ADDED Requirements

### Requirement: Change Complete is the only lifecycle workflow that runs the declared check
Within the change lifecycle, only Change Complete SHALL run the declared pre-integration check, in its practice archive and at its pre-integration step. Change Execute SHALL NOT run the full declared check, in a first delivery or in any fix round, and Change Review SHALL NOT run it or check a recorded run of it. A change therefore runs the full check once at Change Complete, apart from any rerun Complete's own rules require.

#### Scenario: Change with review fix rounds
- **WHEN** a change goes through a first delivery and two review fix rounds before Change Complete
- **THEN** the full declared check runs only at Change Complete

#### Scenario: Complete returns a failure
- **WHEN** Change Complete's check fails and the change returns to Change Execute
- **THEN** Execute reruns the failing part the record names, not the full check, and Complete runs the full check again when the change returns to it

## MODIFIED Requirements

### Requirement: No declaration leaves integration behaviour unchanged
When the checked tree has no `.osgk/integration-check.yaml`, the helper SHALL report `none-declared`, exit 0 and run nothing, and Change Complete SHALL record the single line `pre-integration check: none declared` and continue as before.

#### Scenario: Project without a declaration
- **WHEN** the checked tree has no `.osgk/integration-check.yaml`
- **THEN** the record has `status: none-declared`, the helper exits 0, and no command runs
