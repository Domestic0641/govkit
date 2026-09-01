## ADDED Requirements

### Requirement: Harness discovery facts are current and independent from source-tool selection

The compatibility contract and installed documentation SHALL distinguish current harness discovery from OpenSpec source generation selection. A Pi compatibility claim SHALL be based on the exact installed runtime plus a current authoritative package/source version and a real trusted fresh-session discovery check. The qualification SHALL also prove that ordinary governed Pi Explore can directly use plugin-registered bounded `web_search` and result-scoped `web_read` under truthful Pi configuration and access records. Isolated Stage 1 SHALL receive its separately bounded sanctioned web tools explicitly, while Fresh Reader SHALL receive none; neither route gains shell networking or direct URL access. When current Pi discovers root or ancestor `AGENTS.md` and project `.agents/skills` directly, OSGK SHALL use that shared repository-local root and SHALL NOT require `.pi/skills` duplication or add Pi to `selectedTools` merely for symmetry.

`selectedTools` SHALL change only if real generation or installation evidence proves that the Pi compatibility outcome requires Pi-specific OpenSpec generation. Historical Pi 0.84.1 qualification SHALL remain evidence only for its recorded version, provider, model, configuration, and workflow matrix.

OSGK's Pi support contract SHALL qualify and invoke only the explicitly selected `openai-codex` provider. It SHALL NOT infer a provider from Pi defaults or model names, silently substitute another provider, or claim support for another Pi provider. This restriction SHALL NOT require OSGK to remove or disable providers in user-global Pi configuration.

#### Scenario: Another Pi provider is available
- **WHEN** Pi exposes or defaults to a provider other than `openai-codex`
- **THEN** OSGK does not select or qualify it and every governed Pi invocation explicitly selects `openai-codex`

#### Scenario: Codex provider is unavailable or mismatched
- **WHEN** `openai-codex` cannot be selected or observable provider evidence contradicts the request
- **THEN** Pi qualification or the governed invocation fails closed without provider substitution

#### Scenario: Current Pi discovers shared project skills
- **WHEN** a trusted fresh current Pi session loads root `AGENTS.md`, canonical `.agents/skills/osgk-*`, and generated `.agents/skills/openspec-*`
- **THEN** ordinary Pi compatibility uses the shared root and leaves `.pi/skills` projection and `selectedTools` unchanged

#### Scenario: Governed Pi Explore needs current web evidence
- **WHEN** an eligible governed Explore question requires current external research in Pi
- **THEN** the main Pi agent directly observes and uses the installed plugin's bounded `web_search` and result-scoped `web_read`, records requested/selected/observed access facts and source provenance, and does not treat main-agent registration as an implicit grant to Fresh Reader or another child

#### Scenario: Ordinary Pi web research fails
- **WHEN** the main agent's hosted search/read is unavailable, fails, or exceeds its per-run budget
- **THEN** Pi admits no web result, uses no provider fallback, returns a tool error and explicit research limitation, and may continue unrelated governed work without inheriting Stage 1's manual-packet lifecycle

#### Scenario: Discovery documentation is stale
- **WHEN** the compatibility contract or integration guide maps current Pi only to `.pi/skills` despite authoritative and runtime evidence of `.agents/skills` discovery
- **THEN** the owned discovery facts are corrected without changing OpenSpec selection behavior

#### Scenario: Shared discovery fails in a real cold run
- **WHEN** current trusted Pi cannot discover required canonical or generated skills from `.agents/skills`
- **THEN** the change records the exact gap and stops for Change Update and renewed Plan Review without changing `.pi/skills`, `selectedTools`, or generated integration under this plan
