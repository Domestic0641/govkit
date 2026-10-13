## MODIFIED Requirements

### Requirement: Project pin selects one exact shared generation
Native Pi Bash SHALL select from each invocation PWD. Direct runtime
exec/suppliers SHALL use a qualified explicit target when offered, otherwise
intended project cwd; preflight --root SHALL use the qualified inspected
target for runtime and structured probes while independently qualifying caller
placement. Updater package selection SHALL use verified incoming metadata with
isolated target execution context. Unsafe/conflicting identity SHALL refuse.

#### Scenario: Worktrees reuse a generation
- **WHEN** multiple qualified project checkouts and linked worktrees require the same version and descriptor
- **THEN** their supported calls select the same external package without per-worktree extraction

#### Scenario: Invocation changes projects
- **WHEN** the supported command changes cwd into another qualified project
- **THEN** selection uses that project's pin and descriptor rather than the agent's startup project

## ADDED Requirements

### Requirement: Shared-runtime callers resolve one qualified package generation
Supported shared-runtime callers SHALL read the authoritative project or
incoming contract's requiredOpenSpecVersion and a qualified descriptor
identifying its package/dependency generation. They SHALL resolve the same
actual package outside checkouts across matching fresh/reused worktrees,
preserving cwd, exit status, output and cancellation. Numeric version alone
SHALL NOT admit an unqualified dependency generation.

#### Scenario: Worktrees reuse a generation
- **WHEN** multiple qualified project checkouts and linked worktrees require the same version and descriptor
- **THEN** their supported calls select the same external package without per-worktree extraction

#### Scenario: Invocation changes projects
- **WHEN** the supported command changes cwd into another qualified project
- **THEN** selection uses that project's pin and descriptor rather than the agent's startup project
