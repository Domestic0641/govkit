## MODIFIED Requirements

### Requirement: Change Complete retains the Paseo workspace and defers its lifecycle
Ordinary Change Complete SHALL perform its accepted OpenSpec integration/archive and governed Git duties without a Paseo daemon-health gate and SHALL leave the completed Paseo workspace/worktree visible. A qualified Paseo-bound source session outside that workspace SHALL first use the shared governed-work transfer route and SHALL NOT create or adopt a generic Git worktree merely to satisfy mutation placement. When eligible, it SHALL provision or reuse the exact Paseo workspace, return the workspace action and complete receiving-agent continuation together, and stop. The owner-started destination then verifies generic Git placement, actual startup cwd and canonical `PASEO_AGENT_CWD` before completion mutation. An occupied foreign checkout without a reusable workspace remains native or reports the exact Paseo-bound limitation; completion SHALL NOT automatically attach it. A command-specific cwd SHALL NOT replace session placement. Native operation remains independent of Paseo; no provider or replacement agent is launched. Later owner-directed archive SHALL use Paseo's public workspace lifecycle as the primary owner of a Paseo-created worktree's release. No existing foreign checkout gains Paseo archive or deletion authority merely because this change defines workspace provisioning; the general owner-directed archive and release guards remain in force. Only after release may OSGK reconcile remaining eligible local branch residue; remote deletion remains separately qualified.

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
