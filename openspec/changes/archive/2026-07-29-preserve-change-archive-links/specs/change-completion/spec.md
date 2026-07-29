## ADDED Requirements

### Requirement: Change archive preserves repository-local link targets
Before archiving a change, completion SHALL inspect every inline and
reference-style Markdown link and image destination in the selected change
tree. It SHALL classify each destination as a repository-local relative path,
fragment-only reference, external or protocol-relative URL, root-relative
destination, or unsupported or ambiguous syntax. For each repository-local
relative path it SHALL record the source, literal destination, resolved target,
expected archived source and target, and any post-archive rewrite.

A destination to a target inside the change tree SHALL resolve to that
target's corresponding archived location. A destination to a repository-local
target outside the change tree SHALL resolve to the same target after archive.
URL-encoded path segments SHALL retain their path meaning, and query and
fragment suffixes, optional angle-bracket wrapping, link titles, and link text
SHALL be preserved.

Completion SHALL leave external URLs, protocol-relative URLs, and
fragment-only references unchanged. Root-relative destinations and inline HTML
attributes SHALL remain outside the rewrite contract. Completion SHALL NOT
guess an unresolved or ambiguous repository-local destination or unsupported
syntax whose validity the move could affect. An unresolved or ambiguous
target, archive-path collision, unapproved rewrite, or overlap that cannot be
separated safely under the operations standard SHALL stop the archive before
mutation and name the exact correction or authority required.

After every pre-archive guard passes, completion SHALL invoke or follow the
installed upstream OpenSpec Archive workflow for the move. It SHALL apply only
the precomputed post-archive link rewrites, verify the complete inventory from
the archived locations, record the results in the archived evidence, and
include the exact link paths in the completion-owned checkpoint. It SHALL NOT
duplicate upstream artifact, task, synchronization, destination, or move
mechanics.

If Archive succeeds and a later rewrite or link validation fails, completion
SHALL preserve the archived partial state, report each successful and failed
effect and the bounded recovery needed, and SHALL NOT move the change back
destructively or claim completion.

#### Scenario: Outbound relative link needs another parent segment
- **WHEN** an active change record links to a repository-local file outside the
  change tree and the archive destination adds one directory level
- **THEN** completion rewrites the archived destination so it resolves to the
  same repository-local target and verifies that target identity

#### Scenario: Change-local source and target move together
- **WHEN** a relative link connects two files inside the selected change tree
- **THEN** completion maps both files to their archived locations and preserves
  the existing destination when it still resolves to the relocated target

#### Scenario: Link does not name a repository-local path
- **WHEN** a change record contains an external URL, protocol-relative URL, or
  fragment-only reference
- **THEN** completion leaves the destination unchanged and excludes it from
  repository-local path rewriting

#### Scenario: Unsupported syntax may be affected by the move
- **WHEN** a root-relative destination or repository path embedded only in
  inline HTML cannot be proved valid and unchanged across archive
- **THEN** completion stops before mutation and reports the source and syntax
  rather than guessing or rewriting it

#### Scenario: Pre-archive destination is unresolved
- **WHEN** a repository-local relative destination does not resolve
  unambiguously before archive and no exact approved correction applies
- **THEN** completion performs no synchronization, archive, roadmap, or link
  mutation and reports the source and unresolved destination

#### Scenario: Upstream Archive succeeds before link validation fails
- **WHEN** the upstream move succeeds but a planned archived rewrite or final
  link-target check fails
- **THEN** completion preserves the archived location, records the exact
  partial state and recovery need, and does not fabricate success or perform
  destructive rollback

#### Scenario: Exact historical link repair is authorized
- **WHEN** an accepted completion plan names exact archived lifecycle files,
  broken destinations, intended existing targets, and no other historical
  mutation
- **THEN** completion may repair only those link destinations, verify the
  intended targets, preserve all other historical content, and include the
  exact paths and diff in its completion evidence and checkpoint
