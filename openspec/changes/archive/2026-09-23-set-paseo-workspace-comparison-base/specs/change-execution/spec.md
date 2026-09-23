## MODIFIED Requirements

### Requirement: Change Execute uses the already-open canonical worktree
Change Execute SHALL mutate only in the unique registered worktree for the reviewed canonical branch and checkpoint, using generic Git placement plus its independent execution cleanliness, authority, dependency, and checkpoint gates. A qualified Paseo-bound source session outside that workspace SHALL first use the shared governed-work transfer route; it SHALL NOT create or adopt a generic Git worktree merely to satisfy mutation placement. When an eligible route exists, it SHALL provision or reuse the exact Paseo workspace, return the workspace action and complete receiving-agent continuation together, and stop. The owner-started destination session then applies generic Git placement and verifies actual startup cwd plus canonical `PASEO_AGENT_CWD` before mutation. An occupied foreign checkout without a reusable workspace stays native or stops Paseo-bound mutation with the exact limitation; it SHALL NOT be automatically attached. A command-specific cwd SHALL NOT replace session placement. Native operation remains independent of Paseo. Change Execute SHALL NOT impose Paseo daemon-health admission, start a provider, choose a model, automatically transfer a conversation, or wait for a replacement agent.

#### Scenario: Correct open worktree executes
- **WHEN** the owner-started session is in the reviewed canonical worktree and all execution gates pass
- **THEN** execution proceeds without a Paseo health or inventory check

#### Scenario: Wrong placement refuses
- **WHEN** execution starts from the primary checkout, wrong branch, wrong worktree, or ambiguous same-branch placement
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement refuses and identifies the expected reviewed lineage without launching another agent
