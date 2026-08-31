## ADDED Requirements

### Requirement: Toolkit Sync projects only an accepted Pi adapter and does not manage Pi globally

If and only if pre-admission qualification selects the kit-owned Pi adapter, existing Toolkit Sync install and recognized-current upgrade SHALL project and hash-verify `.openspec-kit/pi/extensions/osgk-isolated-review.ts` as `.pi/extensions/osgk-isolated-review.ts` alongside the existing payload operations. The source/projection pair SHALL use one declared managed identity; assessment, approval, scoped diff, collision, recognized-current upgrade, removal, rollback, recovery, cleanup, and checkpoint rules SHALL remain unchanged. Toolkit Sync SHALL NOT redesign tool selection, add Pi to `selectedTools`, or install, upgrade, authenticate, configure, credential, or globally trust Pi.

#### Scenario: Pi adapter is unnecessary
- **WHEN** configuration-only Pi qualification succeeds or Pi isolated Stage 1 remains unsupported
- **THEN** Toolkit Sync adds no adapter projection operation and retains current selected tools

#### Scenario: Qualified adapter is installed
- **WHEN** the accepted narrow adapter is present in the canonical distribution and a target installation is approved
- **THEN** Toolkit Sync projects it to the declared repository-local Pi extension path, verifies its identity and scoped diff, and records the operation without changing global Pi state

#### Scenario: Existing target has a collision or drift
- **WHEN** the adapter destination is unrelated, project-owned, linked, malformed, or differs from a verified managed projection
- **THEN** Toolkit Sync fails closed under its existing collision, preservation, recovery, and approval rules
