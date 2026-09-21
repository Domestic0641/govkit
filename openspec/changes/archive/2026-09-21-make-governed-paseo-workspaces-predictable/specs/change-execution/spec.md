## ADDED Requirements

### Requirement: Change Execute uses the already-open canonical worktree
Change Execute SHALL begin only in the unique registered worktree for the reviewed canonical branch and checkpoint, using generic Git placement plus its independent execution cleanliness, authority, dependency, and checkpoint gates. It SHALL NOT invoke Paseo admission, start a provider, choose a model, transfer a session, or wait for a replacement agent.

#### Scenario: Correct open worktree executes
- **WHEN** the owner-started session is in the reviewed canonical worktree and all execution gates pass
- **THEN** execution proceeds without a Paseo health or inventory check

#### Scenario: Wrong placement refuses
- **WHEN** execution starts from the primary checkout, wrong branch, wrong worktree, or ambiguous same-branch placement
- **THEN** execution refuses and identifies the expected reviewed lineage without launching another agent

## REMOVED Requirements

### Requirement: Change Execute starts the provider in the admitted workspace
**Reason**: Provider selection and launch are explicit owner actions after provisioning, not execution responsibilities or admission effects.
**Migration**: Open the retained workspace in Paseo, manually start Codex or Pi, and use `Change Execute uses the already-open canonical worktree`.
