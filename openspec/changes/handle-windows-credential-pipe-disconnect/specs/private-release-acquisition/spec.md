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
