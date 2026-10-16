## ADDED Requirements

### Requirement: Checkout mismatch is diagnosed by name
When a governance command runs with a verified-shape native context whose
session checkout differs from the command's repository root, the runtime SHALL
still refuse, and SHALL report a distinct checkout-mismatch reason that names
both checkouts and instructs re-running governance commands from the session's
checkout. The confirmation-transport refusal SHALL carry that reason and fix
rather than discarding it. The binding between a session and its checkout
SHALL NOT be loosened.

#### Scenario: Governance command runs from a linked worktree
- **WHEN** a session bound to checkout A runs `./osgk governance.confirm-frame` from worktree B
- **THEN** the command refuses with `osgk-confirmation-transport-unqualified`, its diagnostic names A and B as a checkout mismatch, and its fix says to re-run from A while keeping worktree work in B by command working directory
- **AND** no confirmation attempt is written

#### Scenario: Other identity failures keep their reasons
- **WHEN** the native context is malformed, oversized or fails a non-directory identity check
- **THEN** the refusal reports that existing reason, not a checkout mismatch
