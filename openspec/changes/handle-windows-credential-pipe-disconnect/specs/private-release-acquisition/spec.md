## ADDED Requirements

### Requirement: Credential-safe private acquisition

Private release acquisition SHALL reuse only the qualified GitHub CLI identity and credential through one transient repository-scoped Git credential responder. The responder SHALL preserve bidirectional response capability when a supported client finishes sending its request, tolerate a client disconnect before or during response without an unhandled process error, erase its in-memory secret reference and owned transport during cleanup, and expose no credential in endpoint, argument, output, diagnostic, evidence, or retained file. It SHALL introduce no persisted helper, alternate authentication source, retry route, or account selection.

#### Scenario: Credential client half-closes after its request

- **WHEN** Git's credential helper finishes sending one valid repository-scoped request before reading the response, including over a Windows named pipe
- **THEN** the transient responder remains able to return the qualified username and credential and acquisition continues through the existing authenticated route

#### Scenario: Credential client disconnects before response completion

- **WHEN** a credential connection closes before or while the responder returns its result
- **THEN** the connection is contained without an unhandled `EPIPE`, stack trace, credential disclosure, persistent helper, or target mutation, and the affected operation returns its existing controlled secret-safe authentication or Git failure

#### Scenario: Credential responder cleanup completes

- **WHEN** the authenticated operation succeeds or fails
- **THEN** the transient server, transport, temporary directory, environment binding, and in-memory credential context are released through the existing idempotent cleanup contract

## MODIFIED Requirements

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
