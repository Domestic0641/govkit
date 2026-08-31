## ADDED Requirements

### Requirement: A qualified Pi adapter remains one narrow kit-owned asset

If Pi qualification proves a custom adapter necessary, the distributable payload SHALL include exactly one kit-owned, versioned Pi extension whose public governed interface accepts only a frozen review packet, one supported model, and one supported reasoning level. The asset SHALL remain subordinate to the `stage-1-reviewer` profile and SHALL NOT expose generic workers, arbitrary agents or tools, arbitrary working directories, multiple tasks, chain, parallel, resume, follow-up, persistent sessions, or cross-harness dispatch. If configuration-only qualification succeeds, no adapter asset SHALL be added.

#### Scenario: Configuration alone passes
- **WHEN** supported Pi configuration satisfies every isolated-review semantic and evidence requirement
- **THEN** the distribution boundary remains unchanged and no Pi adapter is added

#### Scenario: One narrow adapter closes the proven gap
- **WHEN** qualification identifies one concrete semantic gap and a bounded extension closes it without broader architecture
- **THEN** the canonical inventory includes that one versioned asset and excludes generic orchestration surfaces

#### Scenario: Adapter would exceed the boundary
- **WHEN** satisfying Pi requires a generic worker, broker, daemon, persistent session controller, broad CLI framework, or cross-harness facility
- **THEN** no such asset enters distribution and the change stops with the gap evidence
