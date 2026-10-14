# project-runtime-selection Specification

## Purpose
Select one qualified external OpenSpec package generation for each project's accepted pin and reuse it safely across worktrees without ordinary invocation downloads.

## Requirements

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

### Requirement: Incomplete or inconsistent runtime refuses without fallback
Resolution SHALL validate package/CLI, Node compatibility and declared manifest/lock identity at meaningful admission boundaries. Missing, wrong, incomplete, ambiguous or inconsistent state SHALL refuse with concrete recovery guidance without global fallback or downloads. Complete preflight SHALL identify the actual selected package and generation, not only a dispatcher.

#### Scenario: Alternate global package remains available
- **WHEN** the requested shared generation is missing or inconsistent while another global version is executable
- **THEN** the supported invocation refuses and never runs or downloads an alternative

#### Scenario: Empty report has successful exit status
- **WHEN** a preflight subprocess exits zero without a complete successful structured report
- **THEN** its caller rejects admission and preserves the diagnostic limitation

### Requirement: Preparation is explicit staged and generation-scoped
Setup or repair SHALL require separate owner authority, pinned manifests/locks and normal package-manager integrity handling. One writer SHALL prepare a generation in staging and qualify it before eligibility; complete generations SHALL remain readable while another is prepared. Interruption or stale writer ambiguity SHALL refuse unsafe recovery and report an explicit next step. Setup SHALL NOT overwrite or automatically retire a complete used generation.

#### Scenario: Preparation precedes installation into a blank or older target
- **WHEN** a verified incoming bundle requires an unavailable generation before its payload is applied
- **THEN** its executable preparer is available without new target commands, requires separate approval, reads verified incoming metadata, preserves target/global state and is followed by fresh updater admission

#### Scenario: Another generation is prepared or repaired
- **WHEN** one generation is staged under an authorized setup operation
- **THEN** complete other generations remain usable and a second writer for the same generation refuses

#### Scenario: Preparation is interrupted
- **WHEN** setup stops before package qualification and publication
- **THEN** incomplete state is not selectable and explicit recovery preserves known-good generations

### Requirement: Native command selection has a bounded honest support contract
The native OSGK Pi Bash boundary SHALL automatically select the invoking project's package on qualified Linux/Windows routes using unchanged generated bare commands, without a manual prelude. It SHALL preserve Governance context, call identity, output and cancellation and prevent missing-guard/inherited-shadow global fallback. Maintenance callers SHALL use explicit selected-package invocation; arbitrary tools and other shells SHALL NOT be claimed as automatically intercepted.

#### Scenario: Retained non-intercepted Codex commands
- **WHEN** retained Codex generated bare commands run outside the supported Pi Bash boundary for an older-kit consumer whose required version matches the global install
- **THEN** their legacy/global 1.8.0 admission remains supported without claiming shared-generation binding or automatic newer-version safety

#### Scenario: Fresh supported agent uses unchanged commands
- **WHEN** a fresh qualified session loads the intended OSGK extension and invokes generated bare OpenSpec commands
- **THEN** it selects the actual project package without manual environment setup and retains existing Governance semantics

#### Scenario: Command guard is missing or shadowed
- **WHEN** the supported boundary cannot establish its guard or inherited shell lookup would shadow it
- **THEN** it refuses or neutralizes the supported shadow before invocation and never silently runs the global alternative

### Requirement: Older kit consumers remain usable during transition
The user-level extension SHALL distinguish older-kit contracts from the new shared-runtime contract without assuming new fields exist everywhere. Older qualified 1.8.0 consumers SHALL retain their accepted operation. The transition SHALL preserve the existing global installation, avoid global PATH changes and require separate authority for any host extension activation.

#### Scenario: Older kit lacks shared-runtime metadata
- **WHEN** the new extension is used with an otherwise qualified older-kit 1.8.0 consumer
- **THEN** it preserves the legacy supported operation without requiring new runtime fields or modifying the project

#### Scenario: New kit metadata is malformed
- **WHEN** a project declares the new shared-runtime contract but its descriptor is missing or invalid
- **THEN** the extension refuses that runtime route instead of treating the project as legacy or selecting globally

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
