## ADDED Requirements

### Requirement: Each fact owns one reusable presentation

Each selected fact SHALL declare one reusable presentation contract alongside
its definition, including an owner-readable label, decision purpose or
limitation, and a registered finite presenter. Actions MAY select facts; their
Markdown sources MAY place and group them.
Actions SHALL NOT maintain an alternate rendering that
changes, omits, or relabels their declared meaning. Presentation SHALL preserve
meaningful values, provenance, absence/unavailable/conflict/failure
distinctions, multiline content, definition/freshness identity, and Git
porcelain columns. Small scalar, table, and multiline presenters MAY be shared.
Rendering SHALL
actually dispatch the declared presenter in both stages. Unchanged values SHALL
appear once; changed values SHALL show before/after. Exact multiline content
SHALL remain readable rather than hidden inside escaped JSON strings.

#### Scenario: One fact is used by several consumers
- **WHEN** Stage 1, Stage 2, and the disposable alternate action select the same observation
- **THEN** each receives equivalent fact-owned content and limitations while choosing its own placement and grouping

#### Scenario: Successful fact has failure policy metadata
- **WHEN** a fact succeeds but its definition also declares how failure would be handled
- **THEN** the presentation reports the successful value and does not mislabel it as failed

#### Scenario: Declared presenter is changed
- **WHEN** a supported presenter selection changes for a suitable fact
- **THEN** actual rendered output uses that presenter rather than returning identical generic JSON for every selection

#### Scenario: Multiline and Git evidence is rendered
- **WHEN** either stage renders multiline frame evidence or Git porcelain with meaningful leading spaces
- **THEN** complete output preserves readable lines, both status columns, all paths, source meaning, and typed failures

### Requirement: Presentation participates in request identity

Packet-based full requalification SHALL bind decision-bearing presentation
source content or its reproducible exact identity into the issued request.
Replacing a procedure, rule, schema, or fact presentation after issue SHALL
make that packet request stale even when collected values are unchanged. Direct
authority amendment SHALL instead validate the action-owned finite
`contractRevision` against the stored record and the generated guarded record
revision at invocation; the agent SHALL NOT carry `contractRevision` in its
semantic amendment JSON. It SHALL NOT create a full Stage 2 packet merely to
establish source identity.
Healthy retrieval SHALL compare the stored contract revision with the
installed supported revision without hashing complete Governance, procedure,
schema, or presentation sources. Neither path SHALL introduce a generic
dependency graph or every-turn qualification-source digest.

#### Scenario: Fact presentation changes after issue
- **WHEN** a selected fact's decision-bearing presentation changes before submission
- **THEN** the earlier full-requalification packet request is refused without changing accepted state

#### Scenario: Direct amendment uses finite compatibility identity
- **WHEN** an authority amendment uses a stale generated record guard or the stored contract is incompatible with the installed version
- **THEN** it is refused without applying the payload or creating a full-qualification packet

#### Scenario: Private pending pointer preserves one qualification identity
- **WHEN** full requalification issues an integrity-bound packet for the bound session
- **THEN** the runtime records at most one live private pending identity and resolves semantic submission through that identity without requiring the agent to copy a request or hash

#### Scenario: Pending qualification cannot be silently retargeted
- **WHEN** a second requalification requests different meaning while the first packet remains pending
- **THEN** the first identity remains live or is explicitly invalidated before a successor is issued, and no stale packet is accepted as current permission

### Requirement: Make fact declarations enforceable

The fact runtime SHALL implement this contract (ER-05): Use one finite per-fact registry binding collector, selector, projection, validator, provenance, failure and freshness/applicability handlers. Validate declarations against actual implementations and reject unknown or duplicate identities. Generate readable execution traces.

#### Scenario: Declared fact contract disagrees with execution
- **WHEN** a selected declaration has an unknown implementation, invalid value or conflicting source identity
- **THEN** the runtime refuses or returns the declared typed diagnostic without inventing semantic authority

### Requirement: Preserve applicable facts and diagnostics

The fact runtime SHALL implement this contract (ER-06): Disposition all 17 former fields individually against the 14 current facts. Preserve useful collected structure, source failures and typed conflicts; identify exact workflow invocation for retained facts. Preserve Git porcelain leading spaces and distinguish absent snapshot blobs from read failures.

#### Scenario: Declared fact contract disagrees with execution
- **WHEN** a selected declaration has an unknown implementation, invalid value or conflicting source identity
- **THEN** the runtime refuses or returns the declared typed diagnostic without inventing semantic authority

### Requirement: Catalog facts resolve through a validated supplier registry

Every fact definition SHALL name a registered supplier key and declared
applicability selectors. The runtime SHALL reject an unknown or duplicate key,
select facts explicitly for the consumer operation, invoke only the selected suppliers, and validate each result against the fact's value,
provenance, freshness, failure, and limitation contract.

#### Scenario: A target-dependent fact applies
- **WHEN** the selected target matches a fact's declared applicability
- **THEN** the runtime invokes its registered supplier and includes the validated result and catalog identity in the packet

#### Scenario: Supplier is unavailable
- **WHEN** an applicable supplier cannot establish its declared value
- **THEN** the runtime represents the value as unknown under the declared failure contract and does not infer authority, route, or readiness

### Requirement: One YAML fact catalog supplies applicable Governance facts

The capability SHALL maintain one owner-readable YAML definition source for admitted
mechanical facts. Each definition SHALL have a stable identity, value contract,
supplier, source, limitation, freshness rule, failure behavior, and explicit
applicability. Catalog validation SHALL enforce supported value contracts,
freshness classes, failure classes, suppliers, and agreement with actual
supplier behavior. The catalog SHALL NOT imply that it is a closed evidence
universe.

#### Scenario: Frame confirmation selects facts
- **WHEN** the frame-confirmation action requests its declared consumer selection
- **THEN** the catalog supplies only the cheap repository, actual worktree, branch, and genuine session-binding core selected for healthy retrieval; other catalog facts remain on demand with their provenance and limitations

#### Scenario: Target-dependent fact does not apply
- **WHEN** an admitted OpenSpec or other target-dependent fact is unnecessary for the current frame judgment or its applicability dependencies do not match
- **THEN** the action does not invoke that supplier or include its value merely because the definition exists in the shared catalog

#### Scenario: Applicable target-dependent value is unavailable
- **WHEN** an applicable target-dependent supplier cannot determine its value
- **THEN** the observation remains unknown or follows its declared bounded failure behavior and the action does not infer lifecycle state, readiness, or authority

#### Scenario: Former Plan Review fact is assessed
- **WHEN** migration considers a fact from the retired Plan Review pilot
- **THEN** it records whether the fact is supplied when applicable to governed-frame judgment, retained with its existing canonical workflow owner, or retired with a reason, and it creates no separate Plan Review consumer

#### Scenario: Catalog contract is misspelled or unsupported
- **WHEN** a definition names an unsupported value contract, freshness class, failure class, supplier, or applicability
- **THEN** validation fails with the affected definition and field rather than accepting descriptive text that runtime behavior does not implement

### Requirement: Observation provenance controls reuse

Every selected observation SHALL identify its exact fact definition and carry a
value or typed failure plus the dependencies its consumer needs to judge reuse.
Healthy retrieval SHALL NOT construct a broad observation baseline.
Supplier description, source role, limitations, freshness and failure policy
SHALL remain in the matching catalog definition rather than being repeated in
each observation. Immutable observations MAY be reused only while the exact
definition and every declared dependency still match. If an older definition
cannot be resolved, its value SHALL be marked unqualified and recollected; new
metadata SHALL NOT be attached to old values. Volatile observations SHALL be
refreshed at their consumer's consequential boundary. A timestamp or matching
field name alone SHALL NOT make an observation reusable.

#### Scenario: Observation dependencies still match
- **WHEN** an immutable observation and every declared applicability dependency match the current consumer context
- **THEN** the runtime may preserve that observation with its exact definition and original value/failure identity

#### Scenario: Supplier or dependency is unavailable
- **WHEN** a required supplier fails or applicability cannot be established
- **THEN** the result is unknown, conflicting, or a bounded mechanical blocker as defined by that consumer and no fact is fabricated

### Requirement: Facts never establish semantic authority

The catalog and every consumer result SHALL contain observations and allowed
mechanical consequences only. They SHALL NOT establish current action,
authorized sequence, authority, lifecycle position, readiness, routing,
protected meaning, plan quality, review, or acceptance. Certified agent
determinations SHALL remain distinct and retain their canonical procedure and
evidence references.

#### Scenario: Semantic value is configured as a fact
- **WHEN** a definition attempts to represent a semantic judgment as a mechanical fact
- **THEN** validation rejects it and preserves that judgment with its semantic owner

#### Scenario: Action evidence contradicts the frame
- **WHEN** a selected action observes evidence contradicting a qualified target or authority determination
- **THEN** the action returns the affected target or authority meaning for Governance reconsideration rather than silently overriding it; a route or workflow fact goes to its canonical owner

### Requirement: Catalog projections remain generated and testable

Machine and human catalog views SHALL be generated deterministically from the
same authoritative YAML definitions. Unknown references, duplicate identities,
unsupported suppliers, unsafe paths, schema drift, or projection drift SHALL
fail closed. The implementation SHALL preserve useful supplier code where its
contract remains applicable.

#### Scenario: Catalog is generated twice
- **WHEN** unchanged definitions and generator inputs are processed twice
- **THEN** the machine and human projections have identical bytes and ordering

#### Scenario: Consumer references an unknown definition
- **WHEN** a consumer selection names a missing or inapplicable fact
- **THEN** validation fails without falling through to another consumer or supplier

### Requirement: Selected target facts invoke only required source operations

The fact runtime SHALL honor each explicit consumer selection and map selected target fact identities to their required
finite raw source operations, invoke only those operations, invoke each
required operation at most once, and share one raw result among selected facts
that require it. Each fact SHALL retain its own projection, validation,
provenance, freshness, applicability, and typed failure contract. The mapping
SHALL NOT introduce a dependency DSL, executable YAML, dynamic imports, a
generic cache, or a dataflow engine.
Applicability SHALL NOT imply selection. Frame entry, amendment,
requalification, submission, and rendering SHALL each declare and honor their
own exact selection before suppliers run. Governance SHALL NOT select full
OpenSpec lifecycle Preflight, template verification, Apply/Archive admission,
or workflow readiness. The receiving lifecycle SHALL retain those checks.

#### Scenario: Unneeded target source is not invoked
- **WHEN** selected facts require OpenSpec Status but require neither Preflight nor Apply
- **THEN** Status runs at most once and Preflight and Apply are not invoked

#### Scenario: Several facts share one source
- **WHEN** several selected facts require the same raw source operation
- **THEN** that operation runs once and each fact independently projects and validates its observation

#### Scenario: Healthy frame retrieval selects the cheap core
- **WHEN** a compatible bound record is retrieved for ordinary continuation
- **THEN** repository identity, actual canonical worktree, actual branch, and genuine required session binding are checked without OpenSpec, daemon, network, recursive worktree inventory, full Git status, snapshot lookup, or source-wide hashing

#### Scenario: Intended target differs from the candidate
- **WHEN** the newest request concerns target B while the bound candidate and
  stored target-specific observations concern target A
- **THEN** the runtime selects no A-specific fact for B, issues or validates a
  fresh B-bound request, and rechecks only dependencies that can invalidate it

#### Scenario: Governance does not perform lifecycle admission
- **WHEN** entry, amendment, requalification, submission, or rendering needs no
  OpenSpec lifecycle readiness result
- **THEN** Preflight, Status, Apply, Archive, templates, and unrelated facts are
  not invoked, while a later selected lifecycle performs its required checks

#### Scenario: Branch changes while HEAD or progress is irrelevant
- **WHEN** the actual branch differs from the stored core baseline
- **THEN** ordinary inheritance is blocked; a HEAD, task-progress, or unrelated-file change alone does not have that automatic effect

#### Scenario: A workflow selects downstream facts
- **WHEN** Change Review requires OpenSpec Status, Apply, or project health
- **THEN** that workflow invokes the necessary qualified source operations at its own boundary while the grant remains a separate semantic determination

## REMOVED Requirements

### Requirement: Qualification begins from an explicit operation request
**Reason**: The fixed `plan-review.preflight` entry contract is replaced by explicit consumer selections in the shared catalog.
**Migration**: Remove the separate Plan Review command and consumer; route frame confirmation through the shared catalog and keep Plan Review's structural discovery with its existing workflow owners.

### Requirement: Neutral facts compose authoritative structured suppliers
**Reason**: Its Plan Review-only source restrictions prevent the catalog from serving the confirmed-frame action.
**Migration**: Preserve useful neutral suppliers under the new definition contracts and declare their applicability per consumer.

### Requirement: The fact contract is versioned, neutral, and explainable
**Reason**: The fixed v1 report schema and inventory were advisory pilot outputs rather than a lasting public compatibility contract.
**Migration**: Replace the v1 report with versioned consumer result contracts generated from the shared definitions and document the breaking removal.

### Requirement: The first policy checks only Plan Review Preflight structure
**Reason**: A single fixed policy is replaced by bounded consumer selections.
**Migration**: Audit each former structural fact, migrate applicable mechanically determinable evidence to the shared catalog, retain workflow-owned evidence with that owner, and record retirement reasons; keep semantic review with Plan Review.

### Requirement: One manifest owns the deterministic fact definitions
**Reason**: Its intent is retained but its fixed Plan Review schema prevents the required shared catalog.
**Migration**: Replace the pilot manifest with the new authoritative definition source and consumer applicability metadata.

### Requirement: Generated machine and human fact projections cannot drift
**Reason**: The existing projection formats belong to the retired v1 contract.
**Migration**: Generate the replacement consumer and human views from the new shared definition source with equivalent drift checks.

### Requirement: Qualification is read-only and fail-closed
**Reason**: The behavior is carried into the new catalog and consumer requirements rather than retained as a pilot-report requirement.
**Migration**: Preserve read-only suppliers and explicit unknown, conflict, and blocker results in each consumer contract.

### Requirement: Later shadow qualification has a bounded evidence contract
**Reason**: Shadow evaluation of the advisory Plan Review pilot is outside the confirmed-frame outcome and the pilot is being retired.
**Migration**: Remove pilot shadow-evaluation commitments; use the real governed sequence and focused consumer checks defined by this change.
