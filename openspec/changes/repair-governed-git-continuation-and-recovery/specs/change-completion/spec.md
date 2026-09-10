## ADDED Requirements

### Requirement: Completion qualifies the archive transition and asks only actionable recovery decisions

Before archiving, Change Complete SHALL inspect exact repository references and executable dependencies that target the active change directory, including incoming links from owning records and tests expected to run after archival. It SHALL either precompute authorized durable destinations or stop before the archive transaction with the unresolved dependency. Post-archive validation SHALL use durable accepted or archived sources and SHALL NOT rely on a path the transaction intentionally retires.

When the reviewed plan identifies existing duplicate accepted scenarios that OpenSpec 1.8 requires a pre-archive `MODIFIED` delta to preserve, Change Complete MAY apply the plan's exact post-synchronization normalization before final validation. The normalization SHALL remove only the identified repeated blocks, preserve every intended requirement and scenario once, and pass strict validation and direct semantic inventory comparison. This exception SHALL NOT authorize an unplanned accepted-spec edit or bypass ordinary delta applicability.

When completion or integration cannot continue, the owner-facing request SHALL lead with the practical failure, the proposed resolution, preserved result, validation and cleanup that will follow, and any material risk or irreversible effect. Exact commits, parent order, refs, and internal checkpoint labels SHALL remain in supporting technical details unless the owner must act on one directly.

#### Scenario: Test depends on the retiring active delta
- **WHEN** a post-archive regression check reads a file under the active change directory that archival will move
- **THEN** Completion stops before archive and routes a correction to a durable accepted or archived contract source

#### Scenario: Archived support record points to the active change
- **WHEN** an owning repository record outside the change links to its active path
- **THEN** Completion qualifies and updates that incoming locator to the archived destination as part of the authorized archive transition

#### Scenario: Existing duplicate scenarios cannot be removed by the archive delta
- **WHEN** the stable reviewed plan identifies exact duplicate accepted scenarios, the current OpenSpec runtime requires their temporary delta preservation, and archive synchronization succeeds
- **THEN** Completion removes only the identified repeated blocks through the authorized normalization and verifies every intended scenario remains exactly once

#### Scenario: Merge conflict needs an owner decision
- **WHEN** integration cannot resolve two completed results without an owner choice
- **THEN** the request explains which results conflict, what combined result is proposed, what checks and cleanup will follow, and the material risk before presenting subordinate commit details
