## MODIFIED Requirements

### Requirement: Pi through Paseo is the sole initial qualification target

The supported target harness SHALL be stable Pi version 0.84.4 or later with compatible required public interfaces, initially through the owner's actual Paseo route. Minimum-version eligibility SHALL NOT establish API compatibility or qualify an unsupported route. Native session/call/active-branch identity SHALL be supplied and verified through the compatible public interface, distinguished from orchestration/process and runtime invocation identities. Restart alone SHALL NOT invent a session or prove resume. Unverified native identity SHALL visibly disable same-session reuse/correlation and require fresh context. Only inability to establish a fact required for current confirmation SHALL stop it; no unsupported route is thereby qualified. Semantic contracts SHALL remain harness-neutral; private adapter data MAY name Pi. No Codex parity, standalone-Pi or platform matrix is introduced; maintenance under old qualified rules is not Pi proof.

#### Scenario: Orchestrator or provider-process replacement
- **WHEN** Paseo replaces the Pi process
- **THEN** actual orchestrator/process identity is recorded separately and replacement itself supplies no semantic-session conclusion; the adapter separately verifies native session and active-branch continuity
- **AND** when continuity is verified, matching same-session history may be considered normally
- **AND** when continuity is unavailable, conflicting or ambiguous, confirmation establishes fresh without fabricating continuity or cross-session authority

#### Scenario: Unsupported identity
- **WHEN** a direct call has only fabricated or unverified harness/environment identity
- **THEN** history reuse is visibly unavailable and fresh current confirmation is permitted only with sufficient required facts; it cannot fabricate Pi IDs or claim qualified resume/support

#### Scenario: Native tree changes
- **WHEN** the public native interface exposes fork or tree navigation
- **THEN** the receiver establishes fresh context and does not use an off-branch determination


#### Scenario: A newer stable Pi supplies compatible native context
- **WHEN** the actual Pi version meets the minimum and the required envelope, source, worktree, session and history checks pass
- **THEN** the runtime SHALL admit that compatible context without exact baseline equality and SHALL retain the actual Pi version in evidence

#### Scenario: Version eligibility does not establish native identity
- **WHEN** Pi meets the minimum but its native identity or required interface cannot be verified
- **THEN** the runtime SHALL preserve fresh-context and confirmation safeguards, disable unverified reuse and correlation, and SHALL NOT claim qualified support from the version number alone
