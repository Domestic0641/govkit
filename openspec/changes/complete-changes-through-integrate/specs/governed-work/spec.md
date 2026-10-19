## MODIFIED Requirements

### Requirement: Shared integration and cleanup have one procedural owner
Operations SHALL own Integrate approved work directly and compose osgk integrate plus branch-cleanup for approved Capture, roadmap publication, installation, upgrade and Change Complete's publishing route. Completion SHALL keep its own local merge only on its local-only route. Consumers SHALL retain their review, acceptance, authority and scope gates rather than duplicate Git procedures.

#### Scenario: Consumer integrates approved work
- **WHEN** its exact workflow gates and approval pass
- **THEN** it invokes the shared route with bound base, tip and approved paths and reports verified integration and cleanup separately

#### Scenario: Completion integrates a change
- **WHEN** Completion has qualified A, C, T and an authorized publishing route
- **THEN** it invokes osgk integrate with its planning base, C, T and every path the command checks and records the command's merge, publication and cleanup results

#### Scenario: Completion stays local
- **WHEN** Completion has qualified A, C, T and only a local-only route
- **THEN** it creates its own local merge and uses local-only branch-cleanup
