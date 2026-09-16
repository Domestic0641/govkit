## MODIFIED Requirements

### Requirement: Change Review keeps review and acceptance on the governed branch

Presiding Change Review SHALL pass shared workspace admission and verify the same bound branch, canonical Paseo workspace, trusted base, and delivered tip. Each reviewed delivery checkpoint and accepted result SHALL remain immutable. Remediation SHALL create one coherent successor on the same branch and repeat only invalidated checks or Human Acceptance observations. Review SHALL NOT create a reviewer branch or silently move the change to another workspace. An isolated Stage 1 reviewer SHALL inspect the exact verified published checkpoint and frozen packet remotely without creating a local checkout; the presiding agent SHALL retain Stage 2, records, acceptance, and routing in the canonical workspace.

#### Scenario: Delivered tip enters review
- **WHEN** Execute hands off completed delivery on the governed branch
- **THEN** Change Review preserves that tip as its exact review baseline and records later successors without replacing it

#### Scenario: Independent delivery review is isolated
- **WHEN** Preflight selects isolated Stage 1 and the exact delivery checkpoint and packet are published and verified
- **THEN** the reviewer reads remotely, writes nothing, and creates no local branch, worktree, or Paseo workspace

#### Scenario: Correction preserves unaffected acceptance
- **WHEN** a successor remediation leaves one prior acceptance claim, behavior, risk, and evidence basis unchanged
- **THEN** Change Review preserves that acceptance result and repeats only the invalidated review or acceptance obligations

#### Scenario: Acceptance depends on a later change's demonstration
- **WHEN** Change A's stable plan records a bounded deferred observation that a later suitable change must demonstrate
- **THEN** Change Review keeps Change A unaccepted until exact composition evidence passes that criterion and does not require a reciprocal dependency or treat the result as acceptance of the later change

#### Scenario: Dependent candidate receives a successor
- **WHEN** a correction creates a successor to either exact checkpoint used by required composition evidence
- **THEN** Change Review invalidates and repeats the affected composition and acceptance checks while preserving unrelated review results and the earlier checkpoint identities
