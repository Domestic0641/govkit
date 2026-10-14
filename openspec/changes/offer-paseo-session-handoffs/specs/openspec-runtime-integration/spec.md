## MODIFIED Requirements

### Requirement: Web research is optional and independently selected
OSGK SHALL register no web-search or web-reading tools and require no web-access extension as its runtime dependency. Documentation SHALL recommend optional trusted project-selected web access where external research would materially improve work, without mandating or installing a package/provider or overriding project research configuration. Existing evidence and authority obligations SHALL remain binding when research is unavailable.

#### Scenario: No web extension is installed
- **WHEN** a compatible project loads OSGK alone
- **THEN** ordinary Governance remains available without OSGK web tools or a web dependency

#### Scenario: A project chooses research tooling
- **WHEN** the owner independently selects a supported web extension
- **THEN** OSGK leaves that provider, tools and configuration project-owned, and the contained `pi-reviewer` profile does not load them

#### Scenario: External evidence is required but unavailable
- **WHEN** a workflow needs material current external evidence and has no approved available route
- **THEN** it discloses the gap and follows eligible research/advisory handling rather than fabricating findings

## REMOVED Requirements

### Requirement: Pi isolated-review compatibility is Stage 1 only
**Reason**: The bundled Pi extension no longer exposes an isolated-review role; the `osgk_isolated_review` tool and its protocol file are removed.
**Migration**: Local isolated review uses the contained `pi-reviewer` Paseo session defined in `governed-review`. Fresh Reader stays absent under *Future harnesses extend the one interface and Fresh Reader stays absent*.

### Requirement: Qualified invocation selects only the qualified provider
**Reason**: The only qualified invocation with a fixed `openai-codex` provider was the removed Pi adapter.
**Migration**: The local reviewer uses the owner-selected model from the `pi-reviewer` provider without substitution.

### Requirement: The retained Stage 1 route preserves its safeguards without web access
**Reason**: The retained in-process Stage 1 route is removed.
**Migration**: Its safeguards (fresh context, read-only tools, no web, output validation, timeout, cleanup, fallback) are carried by the `governed-review` local-reviewer requirements.
