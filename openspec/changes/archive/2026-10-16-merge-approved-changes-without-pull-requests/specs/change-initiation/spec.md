## MODIFIED Requirements

### Requirement: Change Initiate presents publication choices as owner outcomes
When no valid repository publication policy is recorded, Change Initiate SHALL
explain `manual`, `balanced`, and `always` in plain language, recommend
`balanced`, ask which policy applies to the current change, and ask separately
whether the selection should be remembered for the repository.

#### Scenario: Repository policy is absent
- **WHEN** a qualified repository has no durable publication policy
- **THEN** Initiate explains the three practical outcomes including OSGK-issued eligible remote-topic deletion under `balanced` and `always`, explains that non-direct-eligible repositories stop without a PR fallback, recommends `balanced`, asks which applies to the change, and separately asks whether to remember that selection

#### Scenario: Standing policy already exists
- **WHEN** the project-owned root instructions contain a valid `manual`, `balanced`, or `always` repository publication policy
- **THEN** Initiate applies that policy without asking the owner to select it again or decode remote tracking configuration

#### Scenario: Standing legacy policy exists
- **WHEN** the project-owned root instructions contain `local-only`, `publish-on-reliance`, or `pull-request`
- **THEN** Initiate explains that migration changes default-branch publication and eligible remote-topic deletion authority and obtains an explicit new selection before treating the declaration as publication authority

#### Scenario: Owner declines repository persistence
- **WHEN** the owner selects a new policy for the current change but declines to record it in root `AGENTS.md`
- **THEN** Initiate keeps the selection scoped to that change and asks again on a later initiation while no valid declaration exists
### Requirement: Initiate explains each publication policy outcome
Change Initiate SHALL explain that `manual` asks before every OSGK-issued
remote action; `balanced` keeps speculative work local, publishes required
remote checkpoints, keeps the default branch current after successful
completion, and may delete an eligible integrated remote topic branch after
verification; and `always` also publishes durable checkpoints routinely and
uses the same safe completion cleanup.

#### Scenario: Repository policy is absent
- **WHEN** a qualified repository has no durable publication policy
- **THEN** Initiate explains the three practical outcomes including OSGK-issued eligible remote-topic deletion under `balanced` and `always`, explains that non-direct-eligible repositories stop without a PR fallback, recommends `balanced`, asks which applies to the change, and separately asks whether to remember that selection
### Requirement: Legacy policy values need migration and standing policies are reused
The legacy values `local-only`, `publish-on-reliance`, and `pull-request`
SHALL require explicit migration and SHALL NOT authorize the new completion
push or remote deletion effects. Once a valid standing policy exists, Initiate
SHALL reuse it without asking again, leave routine destination resolution to
Operations, and treat a required pull request as a direct-integration stop, not a publication-policy value or supported fallback.

#### Scenario: Standing policy already exists
- **WHEN** the project-owned root instructions contain a valid `manual`, `balanced`, or `always` repository publication policy
- **THEN** Initiate applies that policy without asking the owner to select it again or decode remote tracking configuration

#### Scenario: Standing legacy policy exists
- **WHEN** the project-owned root instructions contain `local-only`, `publish-on-reliance`, or `pull-request`
- **THEN** Initiate explains that migration changes default-branch publication and eligible remote-topic deletion authority and obtains an explicit new selection before treating the declaration as publication authority

#### Scenario: Owner declines repository persistence
- **WHEN** the owner selects a new policy for the current change but declines to record it in root `AGENTS.md`
- **THEN** Initiate keeps the selection scoped to that change and asks again on a later initiation while no valid declaration exists