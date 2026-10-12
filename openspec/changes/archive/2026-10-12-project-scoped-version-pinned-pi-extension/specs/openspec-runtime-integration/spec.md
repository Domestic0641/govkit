## REMOVED Requirements

### Requirement: Harness discovery facts are current and independent from source-tool selection
**Reason**: Its shared-skill/provider constraints remain below, but mandatory OSGK main/child web qualification is retired. The complete scenario set is explicitly replaced by the corresponding web-independent scenarios below.
**Migration**: Keep qualified shared `.agents/skills` discovery and source selection unchanged; projects independently select optional research tools.

### Requirement: Pi compatibility reports the exact user action
**Reason**: Package-floor, installed-tag ordering and separate install/upgrade recommendations no longer govern ordinary consumers.
**Migration**: Use bundled-source/host readiness diagnostics. Inventory legacy selections before separately authorized cutover; do not downgrade or install a substitute package.

## ADDED Requirements

### Requirement: Project-local Pi discovery remains independent from OpenSpec selection
Current Pi compatibility SHALL admit stable Pi versions at or above 0.84.4 and require compatible integration interfaces and the supported host runtime, authoritative Kit/extension source qualified either through recognized consumer managed-state integrity or the documented exact OSGK source-development route, and a real trusted fresh-session discovery observation. OSGK SHALL use Pi's ordinary project-local resource mechanism and the existing shared `.agents/skills` discovery rather than duplicate `.pi/skills`, change `selectedTools` for symmetry or introduce a provider wrapper. Unsupported project resource loading SHALL remain a reported limitation. OSGK's qualified invocation SHALL explicitly select only `openai-codex`, never infer or substitute a provider, and SHALL NOT disable unrelated user-global providers. Historical evidence SHALL remain limited to its recorded source/version/configuration. Numeric version eligibility SHALL NOT establish API compatibility or observed loading. Required interface/protocol/source/session failures SHALL remain explicit without version-specific adapters or automatic host upgrades.

#### Scenario: A qualified source checkout lacks consumer installation state
- **WHEN** an authorized OSGK source-development checkout selects its tracked source extension without a consumer installed-state manifest
- **THEN** its documented qualification may proceed using exact checkout/worktree, source protocol, intended local entry, dependencies and applicable host/source checks, without claiming immutable installed-release readiness or relaxing ordinary consumer managed-integrity requirements

#### Scenario: Current Pi discovers shared project skills
- **WHEN** a trusted compatible fresh session discovers root/ancestor AGENTS and canonical/generated `.agents/skills`
- **THEN** integration uses that shared root without new skill projection or source-tool selection

#### Scenario: Another provider is available
- **WHEN** Pi exposes or defaults to another provider
- **THEN** OSGK does not qualify or silently select it and governed invocations explicitly request the qualified provider

#### Scenario: Required provider cannot be selected
- **WHEN** selection or observed provider identity is unavailable or mismatched
- **THEN** the relevant qualified invocation fails closed without substitution

#### Scenario: Discovery documentation is stale
- **WHEN** guidance maps current Pi only to duplicated Pi skills despite qualified shared discovery
- **THEN** the owning discovery guidance is corrected without changing OpenSpec source selection

#### Scenario: Shared discovery or project resource loading fails
- **WHEN** an actual supported-host run cannot discover required resources
- **THEN** it records the exact gap and returns for appropriate planning correction without introducing custom loader/provider machinery

### Requirement: Bundled Pi diagnostics separate source preparation from loading
The read-only compatibility preflight SHALL use the installed consumer Kit's recognized managed local entry and extension source as intended identity, distinguish the documented exact OSGK source-development qualification when consumer installation state is absent without a universal integrity bypass, retain the minimum stable Pi version and protocol/profile checks, and distinguish configuration/source integrity from observed loading and session/runtime qualification. It SHALL report missing or drifted managed resources, absent or unsupported Pi, identifiable conflicting legacy global/local/direct-path selections, and unknown or malformed effective configuration without claiming readiness it cannot establish. Correct files alone SHALL NOT establish actual startup, trust or loaded source. Ordinary consumers SHALL require no separate OSGK Git-package release. Diagnostics SHALL NOT install, upgrade, downgrade, remove, authenticate, credential, trust, modify settings or launch a session.

#### Scenario: Files are prepared but startup is unobserved
- **WHEN** managed source and supported version checks pass without live loading evidence
- **THEN** diagnostics report configuration/source preparation and leave actual loading qualification outstanding

#### Scenario: A no-model host observation has limited inventory
- **WHEN** authorized supported Pi/Paseo startup establishes a registered OSGK tool but its public RPC does not expose every loaded extension instance
- **THEN** qualification records observed tool-source provenance separately from complete resource proof, may use a configuration-matched public native Pi loader observation with explicit equivalence conditions and process boundaries, and SHALL NOT infer exact same-process cardinality from tool names or report unavailable inventory as passed; this scenario authorizes no diagnostic effects

#### Scenario: A newer stable Pi version is installed
- **WHEN** the observed Pi version is at or above the declared minimum
- **THEN** numeric admission proceeds through the retained protocol/source/profile/session checks and diagnostics do not reject it solely for differing from the baseline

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

### Requirement: Web research is optional and independently selected
OSGK SHALL register no web-search or web-reading tools and require no web-access extension as its runtime dependency. Documentation SHALL recommend optional trusted project-selected web access where external research would materially improve work, without mandating or installing a package/provider or overriding project research configuration. Existing evidence and authority obligations SHALL remain binding when research is unavailable.

#### Scenario: No web extension is installed
- **WHEN** a compatible project loads OSGK alone
- **THEN** ordinary Governance remains available without OSGK web tools or a web dependency

#### Scenario: A project chooses research tooling
- **WHEN** the owner independently selects a supported web extension
- **THEN** OSGK leaves that provider, tools and configuration project-owned and does not automatically pass them to the isolated reviewer

#### Scenario: External evidence is required but unavailable
- **WHEN** a workflow needs material current external evidence and has no approved available route
- **THEN** it discloses the gap and follows eligible research/advisory handling rather than fabricating findings

### Requirement: Legacy OSGK selections have one bounded owner-authorized transition
OSGK SHALL document and support an inspectable one-time transition from legacy separately installed OSGK extensions to bundled local loading. The procedure SHALL inventory designated host/configuration/project selections and known dependents before cutover, preserve unrelated settings/packages/trust, disclose exact package/local/session/trust effects and obtain their authority, prevent duplicate activation, and requalify actual source/session state afterward. Unknown dependencies or partial effects SHALL remain explicit limitations. It SHALL NOT silently remove global packages, grant trust, replace running sessions or implement persistent host administration. Recovery SHALL inspect actual state before further effects and require new exact approval before restoring a global selection that could re-expose unrelated projects.

#### Scenario: A filtered local entry loses its global base
- **WHEN** a project has an `autoload:false` entry filtering a legacy global OSGK Git package and approved cutover removes that global package
- **THEN** the local entry is removed or deliberately replaced before trusted project startup so it cannot silently trigger a separate project-local OSGK package installation

#### Scenario: A global selection has unconverted dependents
- **WHEN** known projects still depend on the legacy global extension
- **THEN** no removal occurs until those dependencies are dispositioned and the exact effect is authorized

#### Scenario: One bounded cutover is approved
- **WHEN** the owner approves the exact host/project/package/local/session/trust sequence
- **THEN** routine substeps may proceed within that boundary without new per-command approval while unrelated configuration remains preserved

#### Scenario: An old session is still running
- **WHEN** Kit files or selected extension sources change
- **THEN** transition does not claim automatic replacement or valid prior binding and requires approved session action and fresh qualification

#### Scenario: The host cutover completes
- **WHEN** all designated cutover actions and required loading observations succeed
- **THEN** participating projects have single intended bundled selections, dependent local package deltas are retired before restart, independently selected global OSGK resources have their exact approved ownership/dependency disposition, and actual loaded-source inventory and conflict diagnostics establish no competing legacy instance or OSGK exposure in the designated unrelated repository; effective tool-name inventory alone is insufficient

#### Scenario: Transition is partial or uncertain
- **WHEN** a step fails, is withheld or has unknown effects or dependent scope
- **THEN** the exact residual state and blocked projects remain incomplete without blind retry or silent duplicate activation

#### Scenario: Recovery would restore global exposure
- **WHEN** restoring an old global selection could reactivate OSGK in unrelated projects
- **THEN** specific restoration requires new exact owner approval and dependency/implication verification rather than automatic rollback

## MODIFIED Requirements

### Requirement: Pi isolated-review compatibility is Stage 1 only
The qualified Pi protocol and bundled extension SHALL expose one contained isolated lifecycle Stage 1 role and SHALL keep Fresh Reader absent from configured profiles, input unions, fixed selectors, prompts, output labels, runtime branches and compatibility claims. The bundled-source transition SHALL update protocol revision and extension compatibility metadata together so old/new incompatible combinations fail closed.

The retained route SHALL preserve fixed provider and working directory, owner-selected supported model/reasoning, one fresh in-memory repository-read-only child, runtime identity evidence, output validation, termination, cancellation, timeout, cleanup and manual fallback. It SHALL require no web access and SHALL NOT inherit arbitrary host extensions or widen repository-read tools for networking.

#### Scenario: Compatible Stage 1 child runs
- **WHEN** a qualified Pi installation receives a valid lifecycle Stage 1 packet and supported owner-selected configuration
- **THEN** it runs the contained reviewer with its retained safeguards and truthful runtime evidence without requiring web access

#### Scenario: Old protocol or package is mixed with the new contract
- **WHEN** project protocol, extension revision, profile set or source identity does not match the coordinated contract
- **THEN** compatibility fails closed without substituting a role, model, provider or mechanism
