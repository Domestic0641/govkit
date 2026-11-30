## MODIFIED Requirements

### Requirement: No declaration leaves integration behaviour unchanged
When the checked tree has no `.osgk/integration-check.yaml`, the helper SHALL report `none-declared`, exit 0 and run nothing, and the completion step (`change.complete`) SHALL record that no check is declared and continue as before.

#### Scenario: Project without a declaration
- **WHEN** the checked tree has no `.osgk/integration-check.yaml`
- **THEN** the record has `status: none-declared`, the helper exits 0, and no command runs

## ADDED Requirements

### Requirement: The completion step is the only lifecycle step that runs the declared check
Within the change lifecycle, only the completion step (`change.complete`) SHALL run the declared pre-integration check, in its practice archive and before integration. The execute step (`change.execute`) SHALL NOT run the full declared check in any round, and a review SHALL NOT run it or check a recorded run of it. A `timed-out` result SHALL be routed in the same way as `fail`.

#### Scenario: Change with review fix rounds
- **WHEN** a change goes through a first delivery and two review fix rounds before the completion step
- **THEN** the full declared check runs only at the completion step

#### Scenario: Complete returns a failure
- **WHEN** the completion step's check fails and the change returns to the execute step
- **THEN** the execute step reruns the failing part the record names, not the full check, and the completion step runs the full check again when the change returns to it

#### Scenario: Complete returns a timeout
- **WHEN** the completion step's check reports `timed-out`
- **THEN** the change returns to the execute step exactly as for `fail`

## REMOVED Requirements

### Requirement: Change Complete is the only lifecycle workflow that runs the declared check
**Reason**: Renamed to "The completion step is the only lifecycle step that runs the declared check" because the v1 workflow it named is removed by change governed-cutover.
**Migration**: See the ADDED requirement "The completion step is the only lifecycle step that runs the declared check".
