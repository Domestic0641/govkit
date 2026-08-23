## ADDED Requirements

### Requirement: Protected planning artifacts are owner-readable

Substantial protected planning artifacts SHALL make their practical meaning
understandable to the intended decision owner without requiring prior knowledge
of Governance Kit internal vocabulary. They SHALL:

- introduce the practical problem and intended result before internal
  machinery when that order helps understanding;
- define unavoidable specialist terms before relying on them;
- use a concrete example when abstraction would otherwise hide an important
  decision, boundary, failure, or consequence;
- distinguish decisions the owner must assess from implementation detail; and
- keep a detailed safeguard with its canonical owner while giving each
  consumer only the local context needed to act safely.

The requirement SHALL be applied proportionately. It SHALL NOT require a
universal template or vocabulary, reject necessary technical language merely
because it is technical, or use a readability score as proof of comprehension.

#### Scenario: Abstract machinery hides the proposed result
- **WHEN** a proposal or design introduces internal mechanisms and specialist terms before an owner can identify the practical problem, intended result, and decision
- **THEN** the artifact is corrected with practical framing, definitions, or a useful example before it is treated as owner-readable

#### Scenario: Technical language is necessary and explained
- **WHEN** a plan uses precise technical language that is defined, connected to the owner's decision, and supported by a concrete example where needed
- **THEN** the language satisfies this requirement without being replaced merely to reduce technical vocabulary

#### Scenario: Minor edit needs no expanded explanation
- **WHEN** a small planning edit is already clear in context and adds no unfamiliar concept, consequential decision, or hidden boundary
- **THEN** the author applies the smallest useful clarity check without adding ceremonial explanation

#### Scenario: Safeguard has one complete owner
- **WHEN** several planning artifacts need the same safeguard
- **THEN** one artifact owns the complete rule and the others state only their local action and link or refer to that owner when useful
