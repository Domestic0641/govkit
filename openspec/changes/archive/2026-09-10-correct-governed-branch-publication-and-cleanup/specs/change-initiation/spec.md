## MODIFIED Requirements

### Requirement: Change Initiate presents publication choices as owner outcomes

When no valid repository publication policy is recorded, Change Initiate SHALL explain `manual`, `balanced`, and `always` in plain language, recommend `balanced`, ask which policy applies to the current change, and ask separately whether the selection should be remembered for the repository. It SHALL explain that `manual` asks before every remote action; `balanced` keeps speculative work local, publishes for remote reliance, and after successful completion publishes the integrated default branch and deletes an eligible integrated remote topic branch; and `always` publishes every durable checkpoint and performs the same completion publication and deletion. It SHALL explain that completion durably records and publishes the actual remote result. It SHALL keep remote names, ref mappings, credentials, and branch-tracking mechanics in supporting technical detail unless one unresolved fact changes the owner's decision.

The legacy values `local-only`, `publish-on-reliance`, and `pull-request` SHALL require explicit migration and SHALL NOT authorize the new completion push or remote deletion effects. Once a valid standing policy exists, Initiate SHALL reuse it without asking again, leave routine destination resolution to Operations, and treat a separately required pull request as collaboration behavior rather than a publication-policy value.

#### Scenario: Repository policy is absent
- **WHEN** a qualified repository has no durable publication policy
- **THEN** Initiate explains the three practical outcomes including automatic eligible remote-topic deletion under `balanced` and `always`, recommends `balanced`, asks which applies to the change, and separately asks whether to remember that selection

#### Scenario: Standing policy already exists
- **WHEN** the project-owned root instructions contain a valid `manual`, `balanced`, or `always` repository publication policy
- **THEN** Initiate applies that policy without asking the owner to select it again or decode remote tracking configuration

#### Scenario: Standing legacy policy exists
- **WHEN** the project-owned root instructions contain `local-only`, `publish-on-reliance`, or `pull-request`
- **THEN** Initiate explains that migration changes default-branch publication and eligible remote-topic deletion authority and obtains an explicit new selection before treating the declaration as publication authority

#### Scenario: Owner declines repository persistence
- **WHEN** the owner selects a new policy for the current change but declines to record it in root `AGENTS.md`
- **THEN** Initiate keeps the selection scoped to that change and asks again on a later initiation while no valid declaration exists
