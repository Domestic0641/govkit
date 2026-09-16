## MODIFIED Requirements

### Requirement: Change Review keeps review and acceptance on the governed branch

When Paseo is the active outer harness, presiding Change Review SHALL pass shared workspace admission and verify the same bound branch, canonical Paseo workspace, qualified comparison ref, trusted base, and delivered tip. Otherwise it SHALL preserve the supported native harness adapter. For every review or acceptance boundary, Review SHALL compute one merge-base SHA from the qualified comparison ref and governed tip, then derive both the cumulative file diff and complete cumulative commit list from that same SHA. A Paseo Changes/Commits panel SHALL be governance evidence only when its effective comparison base is shown to agree; otherwise it SHALL be recorded as unverified presentation evidence without failing an otherwise correct workspace admission. Each reviewed delivery checkpoint and accepted result SHALL remain immutable. Remediation SHALL create one coherent successor on the same branch and repeat only invalidated checks or Human Acceptance observations. Review SHALL NOT create a reviewer branch or silently move the change to another workspace. An internal isolated Stage 1 reviewer SHALL consume the exact frozen contained packet through the sanctioned harness mechanism without creating a durable local checkout. A genuinely cross-machine or owner-operated external reviewer SHALL inspect the exact verified published checkpoint when that route requires remote access. The presiding agent SHALL retain Stage 2, records, acceptance, and routing in its admitted workspace.

#### Scenario: Delivered tip enters review
- **WHEN** Execute hands off completed delivery on the governed branch
- **THEN** Change Review preserves that tip as its exact review baseline, records the qualified comparison ref and computed merge-base SHA, and records later successors without replacing it

#### Scenario: Cumulative evidence is reconstructed
- **WHEN** Change Review establishes the complete governed change contents for review or acceptance
- **THEN** its cumulative file result and complete commit list both use the same merge-base SHA computed from the qualified comparison ref and governed tip

#### Scenario: Independent delivery review is isolated
- **WHEN** Preflight selects internal isolated Stage 1 and the sanctioned harness mechanism consumes the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable local branch, worktree, or Paseo workspace

#### Scenario: External delivery review requires remote access
- **WHEN** genuinely cross-machine or owner-operated external review is selected and exact publication and access are separately authorized and verified
- **THEN** the reviewer reads the exact remote delivery checkpoint and bounded packet without creating a repository resource controlled by the presiding workflow

#### Scenario: Correction preserves unaffected acceptance
- **WHEN** a successor remediation leaves one prior acceptance claim, behavior, risk, and evidence basis unchanged
- **THEN** Change Review preserves that acceptance result and repeats only the invalidated review or acceptance obligations

#### Scenario: Acceptance depends on a later change's demonstration
- **WHEN** Change A's stable plan records a bounded deferred observation that a later suitable change must demonstrate
- **THEN** Change Review keeps Change A unaccepted until exact composition evidence passes that criterion and does not require a reciprocal dependency or treat the result as acceptance of the later change

#### Scenario: Dependent candidate receives a successor
- **WHEN** a correction creates a successor to either exact checkpoint used by required composition evidence
- **THEN** Change Review invalidates and repeats the affected composition and acceptance checks while preserving unrelated review results and the earlier checkpoint identities
