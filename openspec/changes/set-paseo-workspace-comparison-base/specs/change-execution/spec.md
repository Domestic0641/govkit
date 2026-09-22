## MODIFIED Requirements

### Requirement: Change Execute uses the already-open canonical worktree
Change Execute SHALL begin only in the unique registered worktree for the reviewed canonical branch and checkpoint, using generic Git placement plus its independent execution cleanliness, authority, dependency, and checkpoint gates. It SHALL NOT impose Paseo daemon-health admission, start a provider, choose a model, automatically transfer a conversation, or wait for a replacement agent. Before any Paseo-bound presiding mutation, the actual session/startup cwd and canonical `PASEO_AGENT_CWD` SHALL identify the exact branch workspace under the shared governed-work placement contract. When that workspace is absent and an eligible creation route exists, the presiding workflow MAY invoke qualified shared provisioning and SHALL return an owner-started destination handoff before mutation. An occupied foreign checkout without a reusable workspace stays native or stops Paseo-bound mutation with the exact limitation; it SHALL NOT be automatically attached. An existing exact workspace SHALL be reused. A command-specific cwd SHALL NOT replace session placement. Native operation remains independent of Paseo; no provider or replacement agent is launched.

#### Scenario: Correct open worktree executes
- **WHEN** the owner-started session is in the reviewed canonical worktree and all execution gates pass
- **THEN** execution proceeds without a Paseo health or inventory check

#### Scenario: Wrong placement refuses
- **WHEN** execution starts from the primary checkout, wrong branch, wrong worktree, or ambiguous same-branch placement
- **THEN** execution refuses and identifies the expected reviewed lineage without launching another agent
