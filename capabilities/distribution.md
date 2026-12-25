# distribution

## Requirements

### Requirement: One command cuts a release tag (R1)
`govkit release` runs the project check, verifies a clean tree, and cuts a version tag for downstream projects.

#### Scenario: Cutting a release
- WHEN the owner runs `govkit release`
- THEN it verifies the project check passes and creates the release tag

(plan `phase-b-reset`)

### Requirement: One command installs or updates projects (R2)
`govkit install`, `govkit update`, and `govkit update-all` install and upgrade the kit in hosted projects cleanly.

#### Scenario: Installing or updating a hosted project
- WHEN a project installs or updates to a release tag
- THEN the kit's managed files and static rules block in `AGENTS.md` are updated without overwriting the project's own rules or files; an update of a project that has a check stops with nothing changed until its settings say which kinds of rule that check covers

#### Scenario: Updating every project on the host
- WHEN the owner runs `govkit update-all`
- THEN every registered project on the host is updated to the target release, and one whose update stops is named with the reason while the others go on

(plan `projects-say-what-their-check-covers`)

### Requirement: Kit files and project files stay apart (R3)
Managed kit files live strictly under `govkit/` and the marked static block of `AGENTS.md`, never colliding with project source or rules.

#### Scenario: Project rules preserved on update
- WHEN `govkit update` regenerates the static rules block in `AGENTS.md`
- THEN all project-specific rules outside the marked block remain untouched

(plan `phase-b-reset`)
