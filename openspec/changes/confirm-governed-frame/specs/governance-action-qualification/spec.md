## ADDED Requirements

### Requirement: One fact catalog serves explicit consumers

The capability SHALL maintain one owner-readable definition source for admitted
mechanical facts. Each definition SHALL have a stable identity, value contract,
supplier, source, limitation, freshness rule, failure behavior, and explicit
consumer applicability. Each consumer SHALL select only its admitted definitions
and SHALL NOT imply that the catalog is a closed evidence universe.

#### Scenario: Frame confirmation selects facts
- **WHEN** the frame-confirmation action requests its declared consumer selection
- **THEN** the catalog supplies only its admitted repository, worktree, Git, runtime, session, and committed-frame observations with their provenance and limitations

#### Scenario: Plan Review selects facts
- **WHEN** Plan Review requests its declared consumer selection
- **THEN** it receives its useful read-only structural observations and safe failure results without pretending to invoke frame confirmation

### Requirement: Observation provenance controls reuse

Every observation SHALL identify its definition, supplier, observed value,
target bindings, source, limitations, and applicability dependencies. Immutable
observations MAY be reused only when all declared dependencies match. Volatile
observations SHALL be refreshed at the consequential boundary declared by their
consumer. A timestamp or matching field name alone SHALL NOT make an observation
reusable.

#### Scenario: Observation dependencies still match
- **WHEN** an immutable observation and every declared applicability dependency match the current consumer context
- **THEN** the runtime may preserve that observation with its original provenance and limitation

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
- **WHEN** a selected action observes evidence contradicting a certified target, relationship, routing, authority, or sequence determination
- **THEN** the action returns the affected determination for Governance requalification rather than silently overriding it

### Requirement: Catalog projections remain generated and testable

Machine and human catalog views SHALL be generated deterministically from the
same authoritative definitions. Unknown references, duplicate identities,
unsupported suppliers, unsafe paths, schema drift, or projection drift SHALL
fail closed. The implementation SHALL preserve useful supplier code where its
contract remains applicable.

#### Scenario: Catalog is generated twice
- **WHEN** unchanged definitions and generator inputs are processed twice
- **THEN** the machine and human projections have identical bytes and ordering

#### Scenario: Consumer references an unknown definition
- **WHEN** a consumer selection names a missing or inapplicable fact
- **THEN** validation fails without falling through to another consumer or supplier

## REMOVED Requirements

### Requirement: Qualification begins from an explicit operation request
**Reason**: The fixed `plan-review.preflight` entry contract is replaced by explicit consumer selections in the shared catalog.
**Migration**: Route Plan Review and frame confirmation through their named selections; do not preserve the pilot request envelope as a compatibility API.

### Requirement: Neutral facts compose authoritative structured suppliers
**Reason**: Its Plan Review-only source restrictions prevent the catalog from serving the confirmed-frame action.
**Migration**: Preserve useful neutral suppliers under the new definition contracts and declare their applicability per consumer.

### Requirement: The fact contract is versioned, neutral, and explainable
**Reason**: The fixed v1 report schema and inventory were advisory pilot outputs rather than a lasting public compatibility contract.
**Migration**: Replace the v1 report with versioned consumer result contracts generated from the shared definitions and document the breaking removal.

### Requirement: The first policy checks only Plan Review Preflight structure
**Reason**: A single fixed policy is replaced by bounded consumer selections.
**Migration**: Preserve useful Plan Review structural checks in its selection and keep semantic review with Plan Review.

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
