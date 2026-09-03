## ADDED Requirements

### Requirement: Credential-safe private acquisition

Private release acquisition SHALL reuse only the qualified GitHub CLI identity and credential through one transient repository-scoped Git credential responder. The responder SHALL preserve bidirectional response capability when a supported client finishes sending its request, including native Windows Git, tolerate a client disconnect before or during response without an unhandled process error, erase its in-memory secret reference and owned transport during cleanup, and expose no credential in endpoint, argument, output, diagnostic, evidence, or retained file. It SHALL introduce no persisted helper, alternate authentication source, open-ended retry route, or automatic account selection. When an attended operation proves that the selected credential was rejected, it SHALL offer at most one explicit re-login for the same host and account, requalify the resulting identity once, and stop on decline, unattended execution, identity drift, repeated rejection, or an indeterminate failure.

#### Scenario: Credential client half-closes after its request

- **WHEN** Git's credential helper finishes sending one valid repository-scoped request before reading the response, including over a Windows named pipe
- **THEN** the transient responder remains able to return the qualified username and credential and acquisition continues through the existing authenticated route

#### Scenario: Credential client disconnects before response completion

- **WHEN** a credential connection closes before or while the responder returns its result
- **THEN** the connection is contained without an unhandled `EPIPE`, stack trace, credential disclosure, persistent helper, or target mutation, and the affected operation returns its existing controlled secret-safe authentication or Git failure

#### Scenario: Credential responder cleanup completes

- **WHEN** the authenticated operation succeeds or fails
- **THEN** the transient server, transport, temporary directory, environment binding, and in-memory credential context are released through the existing idempotent cleanup contract

#### Scenario: Native Windows Git consumes the transient credential

- **WHEN** the qualified operation invokes native Windows Git for credential fill or canonical repository access
- **THEN** Git receives the repository-scoped credential through the transient responder and the operation continues without a persisted helper, shell-quoting dependency, or secret-bearing argument or diagnostic

#### Scenario: Selected credential is rejected in an attended operation

- **WHEN** canonical access specifically rejects the selected GitHub CLI credential and the owner is present
- **THEN** the operation identifies the same host and account, asks once whether to sign in again, requalifies the resulting GitHub CLI identity once after approval, and continues only when the same identity has canonical access

#### Scenario: Credential recovery is unavailable or unsuccessful

- **WHEN** the operation is unattended, the owner declines, login fails, identity changes, the credential is rejected again, or the failure cannot be classified as credential rejection
- **THEN** the operation stops with a distinct secret-safe result and performs no publication, target mutation, account switch, alternate authentication, or further retry

## MODIFIED Requirements

### Requirement: Target assessment is bounded and reusable

Before requesting installation or upgrade approval, the launcher SHALL assess the selected target without mutation or network access, SHALL reuse one repository observation within that assessment instead of repeating whole-repository status or tracked-file scans, SHALL identify the active assessment step, and SHALL stop with an operation-specific secret-safe result when a Git subprocess exceeds its finite time bound. A fresh post-approval assessment SHALL obtain a new observation so caching cannot conceal approval-plan drift. Supported-platform behavior and every existing repository safety decision SHALL remain equivalent.

#### Scenario: Clean target is assessed

- **WHEN** a clean supported Git repository is selected for install or upgrade
- **THEN** target assessment completes on a seconds-scale path using one status scan and one tracked-file inventory and presents the existing approval disclosure without prior target mutation

#### Scenario: Target Git operation does not complete

- **WHEN** a target-assessment Git subprocess exceeds its finite bound
- **THEN** assessment stops with the exact operation identified, no secret-bearing diagnostic, no approval, and no target mutation

#### Scenario: Target changes after approval

- **WHEN** the owner approves and the target changes before application
- **THEN** a new bounded assessment observes the changed state and the existing approval-plan-drift protection stops mutation

### Requirement: Bootstrap code is immutable and inspectable before execution

The external Linux, macOS, and Windows bootstrap instructions SHALL obtain or construct only a small inspectable launcher whose immutable identity is bound to the selected release before it executes acquisition logic. They SHALL NOT pipe mutable network content directly to a shell or interpreter. The Windows instructions SHALL use PowerShell-native response parsing that preserves GitHub object-type checks under native argument handling and SHALL permit only a process-scoped execution-policy override after successful launcher content binding, without changing machine or user policy.

#### Scenario: User starts outside a Kit checkout

- **WHEN** a user follows the supported external bootstrap instruction
- **THEN** the user can identify the frozen release and launcher before execution and continue without cloning or retaining the Governance Kit source repository

#### Scenario: Bootstrap identity cannot be established

- **WHEN** the launcher source, selected version, digest, or canonical release binding cannot be verified
- **THEN** bootstrap stops before execution and reports the failed public identity without exposing credentials

#### Scenario: Windows parses release identity and runs verified launcher

- **WHEN** an authenticated owner runs the canonical bootstrap in native Windows PowerShell under a restrictive script execution policy
- **THEN** PowerShell validates annotated tag, commit, tree, and launcher blob identities without fragile native `--jq` quote handling, then launches only the verified temporary file under a process-scoped policy override without changing persistent execution policy
