## ADDED Requirements

### Requirement: Prospective documentation is understandable to its intended reader

Every new or materially revised durable document SHALL let its intended reader
understand the practical purpose, relevant result, important boundaries, and
next action or decision without requiring undisclosed author context. This
contract SHALL apply to project and Kit documentation, agent instructions,
OpenSpec records, roadmaps, findings, and evidence records.

The contract SHALL be applied proportionately. Necessary technical language
SHALL remain permitted when it is defined and connected to the reader's task or
decision. The contract SHALL NOT require an automatic audit or rewrite of
unaffected existing documentation, a fixed template or vocabulary, a
readability score, a banned-word list, automatic prose rewriting, or a
mandatory isolated reader.

#### Scenario: A durable document is added or materially revised
- **WHEN** governed or documentation work creates a durable document or materially revises its meaning, organization, or reader guidance
- **THEN** the owning workflow checks that the intended reader can understand its purpose, material meaning, boundaries, and next action or decision before treating the document as complete

#### Scenario: Existing documentation is outside the changed neighborhood
- **WHEN** an existing document is not created, materially revised, or directly affected by the current work and no observed defect makes it part of the required result
- **THEN** the prospective contract does not require that document to be audited or rewritten

#### Scenario: Agent instructions are technically executable but opaque
- **WHEN** a new or materially revised agent instruction contains every operational field and route but hides its purpose, decision, or practical consequence behind unexplained internal language
- **THEN** the instruction is not complete until it becomes understandable to its intended human maintainer and agent reader while preserving the operational contract

#### Scenario: Technical precision is necessary
- **WHEN** a document uses necessary technical terms that are defined where needed and connected to the reader's task or decision
- **THEN** it satisfies the contract without replacing those terms merely to simplify vocabulary
