## ADDED Requirements

### Requirement: A qualified Pi adapter remains one narrow kit-owned asset

If pre-admission Pi qualification proves a custom adapter necessary, the distributable payload SHALL include exactly one kit-owned, versioned Pi extension at `.openspec-kit/pi/extensions/osgk-isolated-review.ts`, projected only to `.pi/extensions/osgk-isolated-review.ts`. Its public governed interface SHALL accept only a frozen role packet, one supported model, and one supported reasoning level. The asset SHALL remain subordinate to the `stage-1-reviewer` and `fresh-reader` profiles and SHALL NOT expose generic workers, arbitrary agents or tools, arbitrary working directories, multiple tasks, chain, parallel, resume, follow-up, persistent sessions, or cross-harness dispatch. Pi SHALL load the project-local projection only after explicit ordinary project trust. If configuration-only qualification succeeds, no adapter asset SHALL be added.

The existing two-entry `.openspec-kit/distribution.txt` SHALL remain unchanged because its `.openspec-kit/` namespace already contains the conditional canonical asset. The source and projection SHALL have one managed identity and hash relationship; collision, drift, upgrade, removal, cleanup, and recovery SHALL reuse Toolkit Sync's existing ownership rules.

#### Scenario: Configuration alone passes
- **WHEN** supported Pi configuration satisfies every isolated-review semantic and evidence requirement
- **THEN** the distribution boundary remains unchanged and no Pi adapter is added

#### Scenario: One narrow adapter closes the proven gap
- **WHEN** qualification identifies one concrete semantic gap and a bounded extension closes it without broader architecture
- **THEN** the existing `.openspec-kit/` inventory includes that one versioned source asset, Toolkit Sync manages its one project-local projection, and `distribution.txt` remains unchanged

#### Scenario: Pi project trust is absent
- **WHEN** a target has not explicitly trusted its project-local Pi extension resources
- **THEN** the extension does not load and the applicable isolated role uses its existing unavailable/manual limitation without changing global trust

#### Scenario: Adapter would exceed the boundary
- **WHEN** satisfying Pi requires a generic worker, broker, daemon, persistent session controller, broad CLI framework, or cross-harness facility
- **THEN** no such asset enters distribution and the change stops with the gap evidence
