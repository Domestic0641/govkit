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

### Requirement: Compatible ordinary Pi reports meaningful progress during sustained work
When the installed Governance Kit Pi package runs in a compatible project for
the ordinary main agent, it SHALL add concise behavioral guidance directing
the agent during longer tool work to report meaningful progress and what comes
next. The guidance SHALL distinguish these informational updates from control
return and SHALL direct the agent not to narrate routine tool calls.

#### Scenario: Sustained ordinary Pi work includes a useful interim update
- **WHEN** a compatible ordinary Pi main agent performs longer heterogeneous tool work for one request
- **THEN** it provides a concise informational update about meaningful progress and what comes next before its ordinary final control return without narrating each routine tool call

#### Scenario: Short or routine work does not require mechanical narration
- **WHEN** a compatible ordinary Pi main agent performs only short or routine tool work with no meaningful progress insight to report
- **THEN** the progress guidance does not require a timer-driven, tool-count-driven, or per-call update

#### Scenario: Isolated Pi roles keep their fixed prompts
- **WHEN** a contained `pi-reviewer` session starts with extension discovery and context files disabled and only the verified Claude bridge explicitly loaded
- **THEN** it receives no OSGK progress guidance or Governance context

#### Scenario: Incompatible project state gains no prompt adaptation
- **WHEN** the installed Pi package cannot verify that it loaded the project's own bundled source on a supported Pi version for the ordinary main-agent turn
- **THEN** it fails closed without adding the Governance Kit progress guidance

### Requirement: Pi progress guidance stays local to the ordinary main agent
The adaptation SHALL remain local to the compatible ordinary Pi main-agent
path. It SHALL NOT alter shared Governance or Codex instructions, require a
project-local Pi prompt file, add elapsed-time or tool-count thresholds,
or create progress state or polling infrastructure.

#### Scenario: Isolated Pi roles keep their fixed prompts
- **WHEN** a contained `pi-reviewer` session starts with extension discovery and context files disabled and only the verified Claude bridge explicitly loaded
- **THEN** it receives no OSGK progress guidance or Governance context

#### Scenario: Short or routine work does not require mechanical narration
- **WHEN** a compatible ordinary Pi main agent performs only short or routine tool work with no meaningful progress insight to report
- **THEN** the progress guidance does not require a timer-driven, tool-count-driven, or per-call update

#### Scenario: Incompatible project state gains no prompt adaptation
- **WHEN** the installed Pi package cannot verify that it loaded the project's own bundled source on a supported Pi version for the ordinary main-agent turn
- **THEN** it fails closed without adding the Governance Kit progress guidance

### Requirement: Bundled Pi diagnostics separate source preparation from loading
The read-only compatibility preflight SHALL use the installed consumer Kit's
recognized managed local entry and extension source as intended identity,
distinguish the documented exact OSGK source-development qualification when
consumer installation state is absent without a universal integrity bypass,
retain the minimum stable Pi version and bundled-source identity checks, and
distinguish configuration/source integrity from observed loading and
session/runtime qualification.

#### Scenario: Files are prepared but startup is unobserved
- **WHEN** managed source and supported version checks pass without live loading evidence
- **THEN** diagnostics report configuration/source preparation and leave actual loading qualification outstanding

#### Scenario: A no-model host observation has limited inventory
- **WHEN** authorized supported Pi/Paseo startup establishes a registered OSGK tool but its public RPC does not expose every loaded extension instance
- **THEN** qualification records observed tool-source provenance separately from complete resource proof, may use a configuration-matched public native Pi loader observation with explicit equivalence conditions and process boundaries, and SHALL NOT infer exact same-process cardinality from tool names or report unavailable inventory as passed; this scenario authorizes no diagnostic effects

#### Scenario: A newer stable Pi version is installed
- **WHEN** the observed Pi version is at or above the declared minimum
- **THEN** numeric admission proceeds through the retained source/session checks and diagnostics do not reject it solely for differing from the baseline

#### Scenario: Pi is older, malformed or prerelease
- **WHEN** Pi is below the minimum or its observed version cannot be qualified as a stable numeric version
- **THEN** compatibility fails closed with the actual observed version and declared minimum

#### Scenario: Managed source is missing or drifted
- **WHEN** the intended entry or extension differs from qualified managed identity
- **THEN** diagnostics refuse a positive source readiness claim and identify the limitation

#### Scenario: Pi is absent or unsupported
- **WHEN** the host executable is unavailable or its version does not satisfy the supported contract
- **THEN** diagnostics report that limitation without installing Pi or recommending a substitute OSGK package

#### Scenario: Legacy selections compete
- **WHEN** identifiable global packages, project-local pins, direct paths or inherited selections can compete with the bundled extension
- **THEN** diagnostics identify the conflict and transition route without silently removing or selecting a copy

#### Scenario: Effective configuration cannot be established
- **WHEN** settings, source identity or launch-time selections are malformed, ambiguous or unavailable
- **THEN** diagnostics report indeterminate scope and do not infer a conflict-free loaded environment

#### Scenario: A fresh session loads the correct source
- **WHEN** separately authorized startup establishes the intended bundled source, trust and applicable runtime/session evidence
- **THEN** qualification may report only the observed supported conditions rather than generalize from files or another host

### Requirement: Pi version eligibility and history stay bounded and failures stay explicit
Historical evidence SHALL remain limited to its recorded
source/version/configuration. Numeric version eligibility SHALL NOT establish
API compatibility or observed loading. Required
interface/source/session failures SHALL remain explicit without
version-specific adapters or automatic host upgrades.

#### Scenario: Shared discovery or project resource loading fails
- **WHEN** an actual supported-host run cannot discover required resources
- **THEN** it records the exact gap and returns for appropriate planning correction without introducing custom loader/provider machinery

### Requirement: Project-local Pi discovery remains independent from OpenSpec selection
Current Pi compatibility SHALL admit stable Pi versions at or above 0.84.4 and
require compatible integration interfaces and the supported host runtime,
authoritative Kit/extension source qualified either through recognized
consumer managed-state integrity or the documented exact OSGK
source-development route, and a real trusted fresh-session discovery
observation.

#### Scenario: A qualified source checkout lacks consumer installation state
- **WHEN** an authorized OSGK source-development checkout selects its tracked source extension without a consumer installed-state manifest
- **THEN** its documented qualification may proceed using exact checkout/worktree, bundled source identity, intended local entry, dependencies and applicable host/source checks, without claiming immutable installed-release readiness or relaxing ordinary consumer managed-integrity requirements

#### Scenario: Current Pi discovers shared project skills
- **WHEN** a trusted compatible fresh session discovers root/ancestor AGENTS and canonical/generated `.agents/skills`
- **THEN** integration uses that shared root without new skill projection or source-tool selection

#### Scenario: Another provider is available
- **WHEN** Pi exposes or defaults to another provider
- **THEN** OSGK does not qualify or select it; governed launches and the local reviewer use only the owner-chosen provider and model

#### Scenario: Required provider cannot be selected
- **WHEN** selection or observed provider identity is unavailable or mismatched
- **THEN** the launch or local review fails closed without substitution and returns the manual handoff or the external-reviewer route

#### Scenario: Discovery documentation is stale
- **WHEN** guidance maps current Pi only to duplicated Pi skills despite qualified shared discovery
- **THEN** the owning discovery guidance is corrected without changing OpenSpec source selection

#### Scenario: Shared discovery or project resource loading fails
- **WHEN** an actual supported-host run cannot discover required resources
- **THEN** it records the exact gap and returns for appropriate planning correction without introducing custom loader/provider machinery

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

## ADDED Requirements

### Requirement: The bundled Pi extension checks compatibility without a protocol file
The bundled Pi extension SHALL verify, at load and before each agent start, that it was loaded from the project's own bundled extension source and that the running Pi version meets the minimum declared in `.openspec-kit/lib/pi-version.mjs`. OSGK SHALL ship no Pi protocol file; the compatibility preflight and release bundle SHALL use the same source-identity and minimum-version checks.

#### Scenario: An extension copy from another release is loaded
- **WHEN** the loaded extension file is not the project's own bundled source
- **THEN** compatibility fails closed without Governance delivery and without substituting a role, model, provider or mechanism

#### Scenario: Consumer upgrade from a protocol-file release
- **WHEN** a consumer upgrades from a release that shipped `pi-isolated-review-protocol.json`
- **THEN** the updater removes that managed file and the extension loads without it
