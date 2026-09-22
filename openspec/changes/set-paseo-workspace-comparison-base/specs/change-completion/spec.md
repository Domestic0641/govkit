## MODIFIED Requirements

### Requirement: Change Complete retains the Paseo workspace and defers its lifecycle
Ordinary Change Complete SHALL perform its accepted OpenSpec integration/archive and governed Git duties without a Paseo daemon-health gate and SHALL leave the completed Paseo workspace/worktree visible. Before any Paseo-bound presiding mutation, the actual session/startup cwd and canonical `PASEO_AGENT_CWD` SHALL identify the exact branch workspace under the shared governed-work placement contract. When that workspace is absent, the presiding workflow MAY invoke qualified shared provisioning and SHALL return an owner-started destination handoff before mutation. An existing exact workspace SHALL be reused. A command-specific cwd SHALL NOT replace session placement. Native operation remains independent of Paseo; no provider or replacement agent is launched. Later owner-directed archive SHALL use Paseo's public workspace lifecycle as the primary owner of a Paseo-created worktree's release. A workspace attached to an existing checkout SHALL retain that checkout's original ownership; attachment SHALL NOT authorize deleting it, and later archive/release checks SHALL distinguish that route. Only after release may OSGK reconcile remaining eligible local branch residue; remote deletion remains separately qualified.

#### Scenario: Ordinary completion retains workspace
- **WHEN** a reviewed and accepted change completes successfully
- **THEN** its Paseo workspace remains visible and OSGK does not archive it automatically

#### Scenario: Owner archives later through Paseo
- **WHEN** the owner later archives the named completed workspace through Paseo
- **THEN** Paseo owns workspace/worktree teardown and OSGK may only reconcile separately eligible residual Git state afterward

#### Scenario: Archive or cleanup is uncertain
- **WHEN** workspace release, branch identity, expected tip, recovery state, or cleanup eligibility is ambiguous
- **THEN** the state is retained with a reason and ordinary unrelated work remains unblocked

#### Scenario: Archived workspace history remains available
- **WHEN** the owner later opens an archived completed workspace under a supported installed Paseo version
- **THEN** Paseo restores or presents retained workspace and session history without making that view an active governed branch or current lifecycle authority
