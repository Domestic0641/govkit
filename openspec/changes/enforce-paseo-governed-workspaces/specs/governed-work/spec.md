## ADDED Requirements

### Requirement: Governed change work passes one shared workspace admission

When Paseo is the active outer harness, Governance SHALL require the canonical shared Paseo workspace-admission procedure before any change-relative scaffold, protected planning write, implementation, presiding review record, acceptance record, or completion mutation. Admission SHALL verify every required capability. CLI `0.8.0`, daemon `0.8.0`, and iOS `0.8.0` SHALL remain the tested baseline, while different or absent version identities SHALL produce warnings rather than block admission. Admission SHALL assume compatibility when required capabilities pass and no concrete incompatible behavior is known; a failed capability or concrete incompatible evidence SHALL block before mutation with exact diagnostics. Command availability alone SHALL NOT establish compatibility. When Paseo is not the active outer harness, Governance SHALL preserve the supported native Codex or Pi adapter and SHALL NOT require Paseo installation or placement. Operations SHALL own Git identity, branch, checkpoint, worktree, cleanliness, publication, and ambiguity checks. The harness workspace adapter SHALL own Paseo project/workspace identity, compatibility and capability qualification, creation, reuse, provider placement, replacement-agent launch, archive, and restore behavior. Lifecycle consumers SHALL reference those owners and retain only their phase-specific trigger and consequence. When the governance adapter supplies an exact governed workspace and branch identity, harness placement SHALL preserve that identity and SHALL NOT request automatic naming of it as part of OSGK-managed creation. Provider launch and its governed handoff occur only after workspace identity postconditions pass.

While Paseo hosts governed change work, the repository Local checkout SHALL remain on its qualified default branch. Questions, Feedback, read-only qualification, and roadmap work MAY use Local under their existing authority, but Paseo-hosted active-change mutation SHALL use exactly one canonical Paseo-owned workspace on `change/<change-name>`. An internal isolated Stage 1 reviewer SHALL consume the frozen contained packet through the sanctioned harness mechanism without creating another durable branch, worktree, or Paseo workspace. A genuinely cross-machine or owner-operated external reviewer SHALL use an exact verified remote checkpoint when that route requires publication.

Admission SHALL receive one separately qualified comparison ref and SHALL independently verify its Git relationship to the governed tip. The published default ref SHALL be used for an independent change and the qualified prerequisite ref SHALL be used for a dependency-bearing change. A same-named remote topic branch, tracking configuration, `pushRemote`, or earlier published topic checkpoint SHALL NOT become the comparison base. The governed branch and checkpoint MAY remain admitted when Paseo cannot expose or preserve the same comparison base; in that case its Changes/Commits panel SHALL be unverified presentation evidence rather than authoritative governance evidence.

#### Scenario: Current agent is already correctly placed
- **WHEN** Paseo is the active outer harness and workspace admission verifies that the current agent belongs to the one canonical Paseo workspace at the qualified branch and checkpoint
- **THEN** the consumer continues without creating or moving any workspace

#### Scenario: Native provider route remains supported
- **WHEN** Codex or Pi is operating through its supported native harness rather than through Paseo
- **THEN** Governance uses that native adapter and does not require a Paseo project, workspace, replacement agent, or archive operation

#### Scenario: Paseo version differs from the tested baseline
- **WHEN** the installed CLI, daemon/server, or active-client identity is absent or differs from the tested baseline while required capabilities pass and no concrete incompatibility is known
- **THEN** workspace admission reports a compatibility warning and continues

#### Scenario: Paseo behavior is incompatible
- **WHEN** a required capability fails or concrete incompatible behavior is recorded
- **THEN** workspace admission stops before mutation with the observed evidence and recovery route

#### Scenario: Exact workspace exists elsewhere
- **WHEN** the requested governed action is authorized, the current agent is elsewhere, and exactly one clean registered Paseo workspace matches the qualified branch and checkpoint
- **THEN** the harness automatically starts a replacement Codex or Pi agent in that workspace with the exact handoff, the replacement re-verifies admission, and the old agent performs no target work

#### Scenario: Established branch lacks a workspace
- **WHEN** exactly one qualified established local or published change branch exists but its Paseo workspace is absent
- **THEN** the harness creates one workspace with existing-branch checkout semantics, starts the selected provider there, does not create another durable branch, and independently verifies the qualified comparison ref and its Git relationship

#### Scenario: Older remote topic branch exists
- **WHEN** the same-named remote topic branch points to an older published checkpoint and branch tracking or `pushRemote` names that remote
- **THEN** admission preserves that ref only as the publication destination and uses the separately qualified default or prerequisite ref as the comparison base

#### Scenario: Paseo comparison presentation is unverifiable
- **WHEN** the governed branch, checkpoint, workspace, comparison ref, and Git relationship pass but Paseo cannot show that its Changes/Commits panel uses the qualified comparison base
- **THEN** admission remains valid and records the panel as unverified presentation evidence unless a lifecycle decision explicitly relies on it

#### Scenario: Later phase lacks the established lineage
- **WHEN** a post-initiation consumer cannot resolve the qualified branch or an unpublished required checkpoint is unavailable
- **THEN** it stops without recreating the change from the default branch

#### Scenario: Placement is ambiguous or unsafe
- **WHEN** repository, branch, checkpoint, workspace, ownership, dirt, divergence, provider support, or Git operation state is missing, conflicting, or ambiguous
- **THEN** the workflow preserves state and returns only the exact consequential owner decision or concrete blocker instead of guessing, moving refs, deleting state, or asking the owner to perform routine workspace administration

#### Scenario: Read-only question begins outside the change workspace
- **WHEN** a Question or Feedback requires no authoritative change-relative mutation
- **THEN** Governance may answer from Local or another qualified read-only source without launching a replacement agent

#### Scenario: Internal isolated reviewer consumes the frozen packet
- **WHEN** internal isolated Stage 1 is selected and the sanctioned harness mechanism can consume the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable branch, worktree, or Paseo workspace while the presiding agent retains the canonical workspace

#### Scenario: External reviewer requires remote access
- **WHEN** genuinely cross-machine or owner-operated external review is selected and exact publication and access are separately authorized and verified
- **THEN** the reviewer reads the exact remote checkpoint and bounded packet without creating a repository resource controlled by the presiding workflow
