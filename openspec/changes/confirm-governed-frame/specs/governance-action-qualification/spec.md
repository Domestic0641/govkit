## ADDED Requirements

### Requirement: No-state acquisition receives a compact governed-target catalog

Procedure A/no-state/reset SHALL receive compact kind/identity/path/source/branch evidence and actual coverage for new/existing roadmaps, changes and improvements, with archived/known relevant branch sources inspected narrowly before absence claims. Failed/incomplete sources SHALL be named limitations, not proof of nonexistence. Branch is candidate evidence only; similar names require authentic disambiguation. New/existing SHALL be derived for selected compatibility, never stored. Facts SHALL not include readiness, progress, stable review, delivery or acceptance. The authentic message stays in conversation, not a fact/session payload. Healthy B–E SHALL collect required core/current-state facts internally and display only decision-relevant facts, not a catalog or repeated mechanical identity blocks. Procedure A SHALL point explicitly to Facts → target.catalog; its readable candidate table SHALL preserve paths, source, placement and coverage limitations. Valid same-session branch reassessment uses A-compatible observations but selects the branch qualification action; any internally retained catalog cannot instruct destination classification before guarded reset. Empty-state acquisition follows reset.

#### Scenario: Similar names across kinds
- **WHEN** one reference could identify a roadmap and change
- **THEN** A exposes both and asks without branch-based tie breaking

#### Scenario: Branch differs from owner target
- **WHEN** the owner names roadmap while branch suggests change foo
- **THEN** foo remains candidate evidence and cannot override owner target

#### Scenario: New and existing all target kinds
- **WHEN** qualified inspected sources establish presence or absence of selected roadmap/change/improvement
- **THEN** the agent derives existence for compatible entry and does not persist it

#### Scenario: Branch-only target
- **WHEN** selected identity exists only on a known relevant branch
- **THEN** catalog reports its actual source and does not invent a new target

#### Scenario: Incomplete or archived coverage
- **WHEN** a relevant source is failed/uninspected or archive identity conflicts
- **THEN** absence is not asserted; the limitation is resolved narrowly or acquisition stops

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
actually dispatch the declared presenter in every selected procedure. Unchanged values SHALL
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

### Requirement: Presentation participates in current qualification integrity

The sole private observation SHALL retain opaque sourceIdentity and the existing
bounded compatibility equality check. Relevant binding/schema/observed generation
and selected target evidence SHALL be rechecked under lock before writes; stale
operational context refuses without public hash/generation/request arguments.
Canonical Governance/action rules are stable in supported sessions. Bounded
integrity MAY use declared family/procedure files, mechanical sources and whole
canonical routing/shared-rule files without per-section/transitive invalidation,
hot reload or persistent version service. Source integrity does not imply rule
body delivery. One active sequential decision remains supported; new confirmation
abandons prior pending meaning and unchanged-generation overlap is unsupported.

#### Scenario: Bounded source integrity differs before write
- **WHEN** the retained opaque compatibility identity differs before establishment
- **THEN** establishment refuses without changing accepted state; this supplies no supported live-rule update or per-section dependency system

#### Scenario: Observed generation is stale
- **WHEN** accepted generation changed before reset or establishment
- **THEN** the locked private comparison refuses with no silent rebase

#### Scenario: Current observation is replaced
- **WHEN** a new confirmation starts a new sequential decision
- **THEN** the prior pending decision is abandoned; replacement does not claim per-decision mechanical identity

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
Applicability SHALL NOT imply selection. Frame confirmation, reset,
establishment, and rendering SHALL each declare and honor their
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
  fresh no-state/reset acquisition context, and rechecks only selected B facts and dependencies that can invalidate the submitted B judgment

#### Scenario: Governance does not perform lifecycle admission
- **WHEN** confirmation, reset, establishment, or rendering needs no
  OpenSpec lifecycle readiness result
- **THEN** Preflight, Status, Apply, Archive, templates, and unrelated facts are
  not invoked, while a later selected lifecycle performs its required checks

#### Scenario: Branch changes while HEAD or progress is irrelevant
- **WHEN** the actual branch differs from the stored core baseline
- **THEN** ordinary inheritance is blocked; a HEAD, task-progress, or unrelated-file change alone does not have that automatic effect

#### Scenario: A workflow selects downstream facts
- **WHEN** Change Review requires OpenSpec Status, Apply, or project health
- **THEN** that workflow invokes the necessary qualified source operations at its own boundary while owner-authorized entry remains a separate semantic determination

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
