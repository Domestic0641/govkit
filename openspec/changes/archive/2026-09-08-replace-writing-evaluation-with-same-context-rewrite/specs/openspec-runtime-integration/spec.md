## MODIFIED Requirements

### Requirement: Harness discovery facts are current and independent from source-tool selection

The compatibility contract and installed documentation SHALL distinguish current harness discovery from OpenSpec source generation selection. A Pi compatibility claim SHALL be based on the exact installed runtime plus a current authoritative package/source version and a real trusted fresh-session discovery check. The qualification SHALL also prove that ordinary governed Pi Explore can directly use plugin-registered bounded `web_search` and result-scoped `web_read` under truthful Pi configuration and access records. Isolated Stage 1 SHALL receive its separately bounded sanctioned web tools explicitly and SHALL NOT gain shell networking or direct URL access. When current Pi discovers root or ancestor `AGENTS.md` and project `.agents/skills` directly, OSGK SHALL use that shared repository-local root and SHALL NOT require `.pi/skills` duplication or add Pi to `selectedTools` merely for symmetry.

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
- **THEN** the main Pi agent directly observes and uses the installed plugin's bounded `web_search` and result-scoped `web_read`, records requested/selected/observed access facts and source provenance, and does not treat main-agent registration as an implicit grant to an isolated child

#### Scenario: Ordinary Pi web research fails
- **WHEN** the main agent's hosted search/read is unavailable, fails, or exceeds its per-run budget
- **THEN** Pi admits no web result, uses no provider fallback, returns a tool error and explicit research limitation, and may continue unrelated governed work without inheriting Stage 1's manual-packet lifecycle

#### Scenario: Discovery documentation is stale
- **WHEN** the compatibility contract or integration guide maps current Pi only to `.pi/skills` despite authoritative and runtime evidence of `.agents/skills` discovery
- **THEN** the owned discovery facts are corrected without changing OpenSpec selection behavior

#### Scenario: Shared discovery fails in a real cold run
- **WHEN** current trusted Pi cannot discover required canonical or generated skills from `.agents/skills`
- **THEN** the change records the exact gap and stops for Change Update and renewed Plan Review without changing `.pi/skills`, `selectedTools`, or generated integration under this plan

### Requirement: Compatible ordinary Pi reports meaningful progress during sustained work

When the installed Governance Kit Pi package runs in a compatible project for
the ordinary main agent, it SHALL add concise behavioral guidance directing
the agent during longer tool work to report meaningful progress and what comes
next. The guidance SHALL distinguish these informational updates from control
return and SHALL direct the agent not to narrate routine tool calls.

The adaptation SHALL remain local to the compatible ordinary Pi main-agent
path. It SHALL NOT alter shared Governance or Codex instructions, require a
project-local Pi prompt file, add elapsed-time or tool-count thresholds, create
progress state or polling infrastructure, or change the fixed isolated Stage
1 prompt.

#### Scenario: Sustained ordinary Pi work includes a useful interim update
- **WHEN** a compatible ordinary Pi main agent performs longer heterogeneous tool work for one request
- **THEN** it provides a concise informational update about meaningful progress and what comes next before its ordinary final control return without narrating each routine tool call

#### Scenario: Short or routine work does not require mechanical narration
- **WHEN** a compatible ordinary Pi main agent performs only short or routine tool work with no meaningful progress insight to report
- **THEN** the progress guidance does not require a timer-driven, tool-count-driven, or per-call update

#### Scenario: Isolated Pi roles keep their fixed prompts
- **WHEN** the package creates an isolated Stage 1 session with extensions and project context discovery disabled
- **THEN** that session receives only its fixed role-specific system prompt and does not inherit the ordinary main-agent progress guidance

#### Scenario: Incompatible project state gains no prompt adaptation
- **WHEN** the installed Pi package cannot validate the compatible project-owned protocol state for the ordinary main-agent turn
- **THEN** it fails closed without adding the Governance Kit progress guidance

## ADDED Requirements

### Requirement: Pi isolated-review compatibility is Stage 1 only
The qualified Pi protocol and package SHALL expose one contained isolated
lifecycle Stage 1 role and SHALL remove Fresh Reader from configured profiles,
input unions, fixed selectors, prompts, output labels, runtime branches, and
compatibility claims. The migration SHALL update protocol revision and package
compatibility metadata together so old and new combinations fail closed.

The retained Stage 1 route SHALL preserve fixed provider and working directory,
owner-selected supported model and reasoning, one fresh in-memory read-only
child, bounded hosted research, runtime identity evidence, output validation,
termination, cancellation, timeout, cleanup, and manual fallback.

#### Scenario: Compatible Stage 1 child runs
- **WHEN** a qualified Pi installation receives a valid lifecycle Stage 1 packet and supported owner-selected configuration
- **THEN** it runs the retained contained reviewer with its existing safeguards and truthful runtime evidence

#### Scenario: Old protocol or package is mixed with the new contract
- **WHEN** project protocol, package revision, profile set, or version does not match the coordinated Stage 1-only contract
- **THEN** compatibility fails closed without substituting a role, model, provider, or mechanism
