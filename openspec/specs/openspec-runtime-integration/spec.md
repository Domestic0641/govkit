# openspec-runtime-integration Specification

## Purpose

Define OSGK's accepted OpenSpec runtime qualification, structured preflight, generated-skill integration and supported agent invocation contracts, including the project-selected shared runtime named by each kit's required OpenSpec version and the retained legacy global route for older kits.

## Requirements

### Requirement: Exact global OpenSpec runtime prerequisite
For the shared-runtime contract, the Governance Kit SHALL resolve the actual
user-scoped package/dependency generation selected by the invoking project's
requiredOpenSpecVersion and qualified runtime descriptor, 1.14.1 for this
kit source. It SHALL use the same resolver for preflight and
supported callers, launch the known JavaScript CLI through explicit Node argv,
and refuse unavailable or inconsistent state without PATH fallback or
invocation-time downloads.

#### Scenario: Existing change passes exact preflight

- **WHEN** the named change exists and every exact-version and structured
  contract check passes
- **THEN** the utility admits the governed mutation and reports the resolved
  executable, version, root, schema, and checked contracts

#### Scenario: Windows npm launcher resolves through PATH

- **WHEN** a retained legacy caller uses Windows `PATH` containing the standard npm launcher set including
  `openspec.cmd` and an extensionless POSIX shim
- **THEN** preflight resolves and safely invokes the applicable Windows
  launcher and preserves its identity through admission

#### Scenario: Explicit Windows executable path is used

- **WHEN** a supported explicit executable request is an absolute or separator-containing
  Windows path, including a path containing spaces
- **THEN** preflight treats it as an explicit path, invokes that exact
  supported target safely, and does not join it to each `PATH` directory

#### Scenario: Windows launch fails before output exists

- **WHEN** process creation fails and no string `stdout` or `stderr` is
  available
- **THEN** preflight fails closed with the underlying launch facts and one
  actionable structured diagnostic rather than replacing them with an output
  formatting error

#### Scenario: Unsupported Windows command token fails closed

- **WHEN** a `.cmd` path or dynamic OpenSpec argument is outside the adapter's
  supported path and identifier-token contract
- **THEN** preflight rejects it before launching `cmd.exe` rather than applying
  general-purpose shell escaping or an unrestricted shell command

#### Scenario: Non-Windows resolution remains isolated

- **WHEN** a retained legacy caller runs preflight on a non-Windows host such as the project VPS
- **THEN** it uses the existing direct resolution and invocation path without
  applying Windows suffix or command-script behavior

#### Scenario: Windows session policy does not change behavior

- **WHEN** preflight runs in local or RDP Windows sessions with restrictive or
  permissive PowerShell execution policy
- **THEN** the same Windows command adapter operates without inspecting,
  changing, or bypassing that policy

#### Scenario: Windows evidence preserves privacy without weakening diagnostics

- **WHEN** a Windows preflight result is preserved as repository evidence
- **THEN** the live diagnostic retains accepted path facts while the durable
  record retains only sanitized command identity, stage, status or error code,
  and result class

#### Scenario: New change receives bootstrap admission

- **WHEN** the proposed change does not exist and the workflow invokes
  bootstrap admission with its name and schema
- **THEN** the utility performs every applicable exact-version and structured
  check without invoking change Status or change-scoped Instructions

#### Scenario: Scaffold is followed by ordinary admission

- **WHEN** bootstrap admission succeeds and the workflow creates the initial
  scaffold
- **THEN** the next governed mutation requires successful existing-change
  admission for that new change

#### Scenario: Wrong OpenSpec version is installed

- **WHEN** the selected runtime does not report the pinned exact
  version
- **THEN** both admission modes fail before governed OpenSpec mutation

#### Scenario: Bootstrap structured contract is malformed

- **WHEN** Doctor, schemas, templates, context, or another bootstrap response
  is missing required structured fields or supplies a required container or
  scalar with the wrong type
- **THEN** bootstrap admission fails with the command and exact contract path
  identified rather than falling through to a generic preflight error

#### Scenario: Existing change is passed to bootstrap mode

- **WHEN** bootstrap admission receives a change name already in use
- **THEN** it stops and directs the caller to existing-change admission

#### Scenario: Upstream rejects an invalid change name

- **WHEN** bootstrap admission passes but the upstream scaffold rejects the
  proposed name's syntax
- **THEN** the workflow reports the upstream diagnostic and creates no
  planning artifact or rewritten-name retry

#### Scenario: Exact global prerequisite is available

- **WHEN** the legacy globally resolved executable reports the pinned exact version for an older-kit contract
  and every applicable structured contract passes
- **THEN** the selected admission mode may succeed without installing or
  replacing OpenSpec

#### Scenario: Global prerequisite is missing or version-mismatched

- **WHEN** the applicable legacy global prerequisite is missing or version-mismatched, or the new contract's selected shared generation is unavailable or inconsistent
- **THEN** preflight stops with detected path/version/generation facts and separately approved setup guidance, without trying the other runtime route

#### Scenario: Exact runtime contract is incompatible

- **WHEN** the exact-version executable lacks a required command or structured
  meaning
- **THEN** preflight stops and identifies the failed contract

#### Scenario: Mutation admission is rechecked

- **WHEN** a later governed OpenSpec mutation begins for an existing change
- **THEN** ordinary existing-change admission runs again rather than relying on
  an earlier bootstrap or cached result

#### Scenario: Source adoption does not install globally

- **WHEN** this repository adopts or validates the runtime contract
- **THEN** it does not install, upgrade, downgrade, or reconfigure global
  OpenSpec as part of admission

### Requirement: Supported prescribed-tool agent integration
The source repository SHALL generate its upstream OpenSpec integration through
supported OpenSpec CLI and configuration surfaces. A small human-editable
compatibility contract SHALL declare the installation's exact required
version, prescribed candidate tool IDs, the separately proved supported IDs
and repository-local discovery facts, and the selected tool subset.

#### Scenario: Required workflow set is generated directly
- **WHEN** the tracked profile and selected tool list are applied directly to the source repository through supported setup
- **THEN** every upstream workflow required by OSGK is discoverable from the verified roots, excluded workflows are absent, and every executable command uses the supported bare command and permission contract after compatibility preflight

#### Scenario: Supported tool selection changes
- **WHEN** the owner changes the selected subset to another proved supported tool such as Pi
- **THEN** the same normalized selection governs OpenSpec setup and later OSGK projection without a private selector or guessed destination

#### Scenario: Candidate tool has not passed real trials
- **WHEN** Codex, Pi, or another prescribed candidate has only generated-file, root, or packet evidence
- **THEN** it remains absent from the supported and selected sets until actual discovery and public fresh-session workflow trials pass

#### Scenario: Selected tools share a root
- **WHEN** two selected supported tools resolve to the same qualified repository-local skill root
- **THEN** integration treats that root once and does not create competing duplicate projections

#### Scenario: Generation canary succeeds
- **WHEN** supported setup is exercised first in an owned isolated repository
- **THEN** evidence records its generated paths and preservation behavior but the real repository is configured by a separate direct supported setup rather than copied canary files

#### Scenario: Generation settings are isolated
- **WHEN** the source or later installer runs supported OpenSpec init or update for the selected integration
- **THEN** only that process reads the kit-owned generation and isolated agent configuration and the user's normal global OpenSpec and agent files remain unchanged

#### Scenario: Generated command shape drifts
- **WHEN** generated output no longer uses the qualified supported OpenSpec command or permission shape
- **THEN** adoption stops for plan correction without rewriting or partially installing the generated workflow set

#### Scenario: Legacy generated integration is retired
- **WHEN** the supported generated integration passes discovery and content checks
- **THEN** the former `.codex/skills/openspec-*` generated tree is removed without deleting custom or unrelated agent skills

#### Scenario: Supported surface cannot produce the integration
- **WHEN** the exact CLI, tracked generation configuration, selected tool, or repository-local target cannot generate the required workflow set without private API access or unsupported global mutation
- **THEN** implementation stops for plan correction rather than adding a version-bound monkeypatch

### Requirement: Project-neutral Governance Kit instruction inputs
Before creating or changing reusable injected guidance, implementation SHALL
stop so the owner can select high thinking effort and explicitly invoke the
guidance-mapping outcome. No mapping inventory, analysis, draft, or delegated
mapping work SHALL begin before that re-entry, and a lower-effort draft SHALL
NOT be reused afterward.

#### Scenario: Planning instructions carry project rules
- **WHEN** an artifact instruction is requested
- **THEN** it includes applicable project-neutral kit context and artifact rules without copying those inputs into the artifact as boilerplate or source-repository identity

#### Scenario: Apply and archive receive operation inputs
- **WHEN** a governed workflow requests supported Apply or Archive instructions
- **THEN** it considers current project context and applicable operation guidance while preserving all controlling governance and CLI inputs

#### Scenario: Injected guidance conflicts with authority
- **WHEN** context or operation guidance conflicts with Governance, explicit owner direction, an approved plan, or CLI-controlled state
- **THEN** the governed workflow preserves the controlling input, reports the conflict, and does not treat guidance as permission or evidence

#### Scenario: Adopting repository has local facts
- **WHEN** a repository needs local identity, architecture, commands, paths, or conventions in OpenSpec instructions
- **THEN** those facts remain an explicitly project-owned configuration layer and are not inferred from or overwritten by the reusable kit guidance

#### Scenario: Guidance mapping has not been entered at high effort
- **WHEN** execution reaches the point before guidance inventory or analysis
- **THEN** it returns control without beginning or delegating mapping so the owner can explicitly select high thinking effort and re-enter the outcome

#### Scenario: Complete guidance recommendation is ready
- **WHEN** the high-effort mapping classifies every live reusable semantic rule group
- **THEN** the owner receives the complete provisional destination, retention, removal, benefit, proof, and rollback recommendation before any injection or existing guidance changes

#### Scenario: Session audit scope is frozen
- **WHEN** implementation is ready to inspect recent session outputs for guidance gaps
- **THEN** it first freezes the complete locally available exact-root window, pre/post-generation strata, metadata-only provisional eligibility, controlled-test status, and family classification with ambiguous non-test sessions included, deterministic family-and-era selection, output-only exclusions, rubric, balance checks, sample limit, evidence fields, and channel-routing rules without reading another repository, including deliberate Codex/Pi test output, or treating historical outputs as current-runtime proof or proof of improvement

#### Scenario: Final mapping decision awaits session evidence
- **WHEN** the owner has supplied initial feedback on the provisional recommendation but the bounded session audit is incomplete
- **THEN** no candidate receives final disposition and no configuration, guidance, removal, or evaluation-harness work begins

#### Scenario: Mapping candidates are approved
- **WHEN** the owner dispositions the audited high-effort mapping recommendation
- **THEN** candidate implementation remains blocked until exact scope and proof rules pass Change Update and stable Plan Review

#### Scenario: Two mapping candidates advance
- **WHEN** the owner accepts C01 and C02 for controlled evaluation
- **THEN** C01 is evaluated first as common context, C02 follows only after C01's owner stop, all other candidates remain out of scope, and neither live configuration nor existing guidance changes during evaluation

#### Scenario: Writing guidance matches the output type
- **WHEN** C01 is visible while an agent writes an OpenSpec artifact or another substantive human- or agent-facing output
- **THEN** required OpenSpec structure applies only to the OpenSpec artifact, other writing follows its applicable purpose- and audience-specific guidance, and C01 adds no universal fresh-reader purpose, audience, or instruction

#### Scenario: Evaluation harness is uncalibrated
- **WHEN** the harness cannot distinguish a known compliant fixture from an incomplete, authority-violating, forbidden, or unnecessarily repetitive fixture
- **THEN** instruction evaluation stops and no candidate may be reported as improved

#### Scenario: Owner previews one instruction migration
- **WHEN** implementation is ready to add one context, rule, or operation-guidance item
- **THEN** the owner receives its exact injected text, proposed removals, retained responsibilities, visibility command, behavior rubric, and rollback before either layer changes

#### Scenario: Agent-visible instructions are observed
- **WHEN** an approved instruction item is applied in an owned test projection
- **THEN** evidence preserves the exact compatible OpenSpec JSON fields and combined instructions that the agent receives for every affected command, including Verify's receipt of the Apply packet while distinguishing packet visibility from its explicit `contextFiles` consumption

#### Scenario: Streamlined behavior is not proved better
- **WHEN** the final candidate has a critical regression, loses required behavior, or provides no measurable compliance, efficiency, or maintainability improvement
- **THEN** the item is failed or inconclusive, existing guidance is retained, and implementation stops before the next migration item

#### Scenario: One instruction item is confirmed
- **WHEN** three-condition evidence classifies an item as proved and the owner confirms it
- **THEN** only that item's approved duplicate text is retired, the final candidate is rerun, and implementation stops again before preparing the next item

#### Scenario: Every evaluated instruction item is rejected
- **WHEN** controlled evaluation classifies every approved candidate as failed or inconclusive and the owner confirms that none will be injected
- **THEN** all existing guidance is retained, no duplicate text is retired, no live guidance is injected, and no distributable configuration template is created

### Requirement: Owner-reviewed discrete adoption outcomes
Runtime compatibility, source generation and tool compatibility, custom-skill
namespace and distribution, evaluation-harness calibration, full guidance
mapping, each approved instruction migration, diagnostics, feature policy,
transactional archive, and documentation SHALL be delivered as discrete
outcomes.

#### Scenario: One adoption outcome is implemented
- **WHEN** implementation and focused proof for one discrete outcome finish
- **THEN** the agent explains the result and returns control before mutating the next outcome

#### Scenario: Current outcome does not improve the result
- **WHEN** evidence does not establish the outcome's required behavior or planned improvement
- **THEN** implementation retains or restores prior functionality and stops for correction or owner direction

### Requirement: Qualified use of OpenSpec 1.8 lifecycle features
The Governance Kit SHALL use schema-reported concrete paths, action context,
`isPlanningComplete`, nested capability paths, and CLI-reported nested task
progress as the canonical OpenSpec mechanics for the selected root. It SHALL
allow `skip_specs: true` only for a reviewed change that preserves every
accepted behavior contract and `retire_capabilities: true` only for an
explicitly planned and authorized capability retirement.

#### Scenario: Nested capability remains stable
- **WHEN** a change uses `specs/<area>/<capability>/spec.md`
- **THEN** planning, validation, execution, review, and completion preserve the full schema-reported capability path

#### Scenario: Nested subtask remains incomplete
- **WHEN** any CLI-reported nested task checkbox is incomplete
- **THEN** governed completion treats the change as incomplete unless the exact prerequisite is validly waived

#### Scenario: Behavior-preserving change skips deltas
- **WHEN** initiation and Plan Review establish that a change alters no accepted behavior contract
- **THEN** valid `skip_specs: true` metadata satisfies the specs artifact without creating delta files

#### Scenario: Plan correction changes spec impact
- **WHEN** Change Update establishes that a previously spec-optional plan now changes an accepted behavior contract
- **THEN** it removes `skip_specs`, restores specification planning, and returns the corrected complete plan to Plan Review before execution resumes

#### Scenario: Delivery contradicts spec skipping
- **WHEN** Change Execute or Change Review finds actual behavior impact in a change marked `skip_specs: true`
- **THEN** governed delivery stops and routes the contradiction through plan correction rather than completing or archiving it as spec-optional

#### Scenario: Capability retirement is deliberate
- **WHEN** an approved change removes a capability's last requirement and declares `retire_capabilities: true`
- **THEN** completion permits the upstream retirement only after verifying scope, migration or deletion intent, recovery, evidence, and owner authority

#### Scenario: Archive would lose information
- **WHEN** strict validation reports scenario loss or archive reports a requirement-note loss warning
- **THEN** the workflow stops for correction or exact disposition before accepting archive success

#### Scenario: Doctor reports an unhealthy root
- **WHEN** compatibility-preflighted OpenSpec Doctor returns an explicit unhealthy or error result before governed mutation
- **THEN** the workflow reports the structured condition and stops without replacing it with a local health interpretation

#### Scenario: Root selection is ambiguous
- **WHEN** status does not establish one reliable root, store, or member relationship
- **THEN** the workflow uses OpenSpec Context to clarify and report that relationship and stops for a decision if ambiguity remains

#### Scenario: Version surfaces are requalified
- **WHEN** implementation requalifies the resolved OpenSpec version or generated integration
- **THEN** it records the schema inventory and resolved package or project template paths from Schemas and Templates

#### Scenario: Structured deltas do not establish governance meaning
- **WHEN** Show supplies the changed requirements and scenarios but does not establish notes, migration intent, applicability, or authority
- **THEN** the workflow uses the structured inventory without treating it as proof of those remaining governance facts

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
- **WHEN** the package creates an isolated Stage 1 session with extensions and project context discovery disabled
- **THEN** that session receives only its fixed role-specific system prompt and does not inherit the ordinary main-agent progress guidance

#### Scenario: Incompatible project state gains no prompt adaptation
- **WHEN** the installed Pi package cannot validate the compatible project-owned protocol state for the ordinary main-agent turn
- **THEN** it fails closed without adding the Governance Kit progress guidance

### Requirement: Pi isolated-review compatibility is Stage 1 only
The qualified Pi protocol and bundled extension SHALL expose one contained
isolated lifecycle Stage 1 role and SHALL keep Fresh Reader absent from
configured profiles, input unions, fixed selectors, prompts, output labels,
runtime branches and compatibility claims. The bundled-source transition SHALL
update protocol revision and extension compatibility metadata together so
old/new incompatible combinations fail closed.

#### Scenario: Compatible Stage 1 child runs
- **WHEN** a qualified Pi installation receives a valid lifecycle Stage 1 packet and supported owner-selected configuration
- **THEN** it runs the contained reviewer with its retained safeguards and truthful runtime evidence without requiring web access

#### Scenario: Old protocol or package is mixed with the new contract
- **WHEN** project protocol, extension revision, profile set or source identity does not match the coordinated contract
- **THEN** compatibility fails closed without substituting a role, model, provider or mechanism

### Requirement: OpenSpec preflight uses generic Git placement
Ordinary and bootstrap preflight SHALL preserve exact required OpenSpec runtime,
repository-root, schema, name, Status, Instructions, and ordering checks while
qualifying change-relative mutation through generic Git placement. Bootstrap
SHALL NOT run change Status or emit change-relative Status before a scaffold
exists. Root comparisons and `repositoryIdentity` SHALL use each root's
resolved real folder; an unresolvable root SHALL fail closed with
`root_unresolvable`.

#### Scenario: Correct destination runs ordinary preflight
- **WHEN** a scaffold exists in the unique canonical worktree at the required checkpoint
- **THEN** ordinary preflight resolves the canonical repository root and evaluates the change there without Paseo health facts

#### Scenario: Local or wrong placement refuses protected mutation
- **WHEN** preflight is asked to authorize change-relative mutation from the primary/default checkout or another wrong or ambiguous worktree
- **THEN** it refuses before mutation with the observed Git placement and expected canonical branch/worktree

#### Scenario: Context follows placement
- **WHEN** a new change is being scaffolded
- **THEN** bootstrap validates only bootstrap-safe facts, destination placement is verified, the supported scaffold is created, and only then may ordinary Status and artifact Instructions run

#### Scenario: Pre-scaffold Status is prohibited
- **WHEN** the proposed change does not yet exist
- **THEN** bootstrap does not call Status or another change-dependent command for that name

#### Scenario: Root canonicalization survives linked worktrees
- **WHEN** preflight runs inside a registered linked worktree
- **THEN** it resolves the intended repository/OpenSpec root without substituting the primary checkout path

#### Scenario: Aliased paths to one checkout agree
- **WHEN** preflight reaches the same checkout through a direct path and through a symbolic-link or other alias path
- **THEN** every root comparison passes and both runs report the same real `repositoryIdentity`

#### Scenario: Different repositories are still rejected
- **WHEN** a Doctor, Status or Context root resolves to a real folder different from the canonical project root
- **THEN** preflight fails with the existing root-mismatch or Context-unresolved failure

#### Scenario: Unresolvable root fails closed
- **WHEN** a required root cannot be resolved to a real folder
- **THEN** preflight fails with `root_unresolvable`, the root role and the unresolved path, and does not compare paths as text or report success

### Requirement: Project-local Pi discovery remains independent from OpenSpec selection
Current Pi compatibility SHALL admit stable Pi versions at or above 0.84.4 and
require compatible integration interfaces and the supported host runtime,
authoritative Kit/extension source qualified either through recognized
consumer managed-state integrity or the documented exact OSGK
source-development route, and a real trusted fresh-session discovery
observation.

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
The read-only compatibility preflight SHALL use the installed consumer Kit's
recognized managed local entry and extension source as intended identity,
distinguish the documented exact OSGK source-development qualification when
consumer installation state is absent without a universal integrity bypass,
retain the minimum stable Pi version and protocol/profile checks, and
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
OSGK SHALL document and support an inspectable one-time transition from legacy
separately installed OSGK extensions to bundled local loading. The procedure
SHALL inventory designated host/configuration/project selections and known
dependents before cutover, preserve unrelated settings/packages/trust,
disclose exact package/local/session/trust effects and obtain their authority,
prevent duplicate activation, and requalify actual source/session state
afterward.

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

### Requirement: OSGK Bash preserves supported Pi shell configuration
For qualified ordinary Pi-through-Paseo sessions whose Bash configuration is
represented by persisted global and trusted-project settings, the OSGK Bash
wrapper SHALL resolve shellPath through Pi's public settings API and forward
it to native Bash. The selected source SHALL match the qualified session's
actual agent directory and project-trust context.

#### Scenario: Explicit configured Bash is outside executable search paths
- **WHEN** a qualified Pi session has a valid configured Bash path from its qualified matching persisted settings source outside its inherited executable search path
- **THEN** OSGK's Bash tool executes through that configured Bash and preserves Governance correlation and project-selected OpenSpec routing

#### Scenario: Trusted project overrides the global shell path
- **WHEN** global and project Bash paths differ and the actual current project is trusted by Pi
- **THEN** OSGK uses Pi's effective project setting without a separate settings-precedence algorithm

#### Scenario: Untrusted project cannot choose a shell
- **WHEN** a project supplies a Bash path but Pi does not trust that project
- **THEN** OSGK excludes that project setting and retains the applicable global setting or native default discovery without granting trust

#### Scenario: No explicit shell is configured
- **WHEN** applicable settings are readable and Pi has no configured Bash path
- **THEN** OSGK delegates default discovery and its failure behavior to Pi unchanged

#### Scenario: Explicit path is invalid despite an available default
- **WHEN** an effective configured Bash path is invalid and another Bash could be discovered
- **THEN** OSGK preserves native refusal and does not run the command through the alternative

#### Scenario: Current execution context changes
- **WHEN** the Bash tool executes after the project cwd, persisted settings or actual project trust changes on the qualified persisted-settings route
- **THEN** it resolves configuration for that current context instead of reusing a previous project's shell selection, without claiming equivalence with an unreloaded parent cache

#### Scenario: Configured selection cannot be read reliably
- **WHEN** an applicable persisted settings source has a read or parse error
- **THEN** OSGK refuses the requested command with a bounded diagnostic, does not discover an alternate shell, cleans temporary transport and releases per-call overlap state

### Requirement: Bootstrap success is separate from remote duplicate clearance
New-change bootstrap SHALL continue to qualify only runtime, root, schema, templates and locally unused name. Its success SHALL NOT establish remote identity absence or authorize creation. Before a creating workflow provisions a branch/worktree or scaffold, it SHALL separately consume governed-work's New governed target creation requires fresh GitHub duplicate evidence. Ordinary existing-change preflight SHALL NOT acquire a standing GitHub dependency.

#### Scenario: Local name is unused but remote duplicate exists
- **WHEN** bootstrap passes and the owning workflow observes a remote exact identity collision
- **THEN** creation remains blocked despite successful bootstrap

#### Scenario: Existing change is admitted offline
- **WHEN** qualified local existing-change preflight runs without GitHub availability
- **THEN** its independent runtime/root/placement checks remain usable without creation scan

### Requirement: Legacy global installations remain for older kits and explicit executables must agree
Legacy globally resolved installations remain available to older kits; retained global scenario names under “Exact global OpenSpec runtime prerequisite” describe that legacy path. Explicit executable requests under the new contract MUST agree with the selected package identity.

#### Scenario: Exact global prerequisite is available
- **WHEN** the legacy globally resolved executable reports the pinned exact version for an older-kit contract
  and every applicable structured contract passes
- **THEN** the selected admission mode may succeed without installing or
  replacing OpenSpec

#### Scenario: Global prerequisite is missing or version-mismatched
- **WHEN** the applicable legacy global prerequisite is missing or version-mismatched, or the new contract's selected shared generation is unavailable or inconsistent
- **THEN** preflight stops with detected path/version/generation facts and separately approved setup guidance, without trying the other runtime route

### Requirement: Windows resolution recognizes explicit paths and executable suffixes
On Windows, resolution SHALL recognize explicit absolute and
separator-containing Windows paths and SHALL apply Windows executable-suffix
lookup, including applicable `PATHEXT` candidates, for retained legacy command
callers. The selected shared JavaScript package SHALL use explicit Node argv
on both hosts; the existing restricted adapter remains unchanged for callers
that actually require a command script.

#### Scenario: Windows npm launcher resolves through PATH
- **WHEN** a retained legacy caller uses Windows `PATH` containing the standard npm launcher set including
  `openspec.cmd` and an extensionless POSIX shim
- **THEN** preflight resolves and safely invokes the applicable Windows
  launcher and preserves its identity through admission

#### Scenario: Explicit Windows executable path is used
- **WHEN** a supported explicit executable request is an absolute or separator-containing
  Windows path, including a path containing spaces
- **THEN** preflight treats it as an explicit path, invokes that exact
  supported target safely, and does not join it to each `PATH` directory

#### Scenario: Non-Windows resolution remains isolated
- **WHEN** a retained legacy caller runs preflight on a non-Windows host such as the project VPS
- **THEN** it uses the existing direct resolution and invocation path without
  applying Windows suffix or command-script behavior

### Requirement: Windows command launchers use a restricted cmd.exe invocation
When the selected Windows command is a supported `.cmd` launcher, preflight
SHALL invoke it by spawning `ComSpec`/`cmd.exe` directly with autorun and
delayed expansion disabled through `/d /s /v:off /c`, quoting the resolved
launcher path, and accepting only fixed flags plus dynamic identifiers
matching `^[a-z][a-z0-9-]*$` required by its OpenSpec probes.

#### Scenario: Windows npm launcher resolves through PATH
- **WHEN** a retained legacy caller uses Windows `PATH` containing the standard npm launcher set including
  `openspec.cmd` and an extensionless POSIX shim
- **THEN** preflight resolves and safely invokes the applicable Windows
  launcher and preserves its identity through admission

### Requirement: Unsupported Windows launch input fails closed without shell escaping
Preflight SHALL fail closed before launch when a command-script path contains
a double quote, percent sign, CR, or LF, or when a dynamic argument falls
outside that supported contract; it SHALL NOT attempt general-purpose shell
escaping or pass an argument array with `shell: true`. It SHALL NOT launch
OpenSpec through PowerShell, change or bypass execution policy, or interpolate
unrestricted input into a shell command.

#### Scenario: Unsupported Windows command token fails closed
- **WHEN** a `.cmd` path or dynamic OpenSpec argument is outside the adapter's
  supported path and identifier-token contract
- **THEN** preflight rejects it before launching `cmd.exe` rather than applying
  general-purpose shell escaping or an unrestricted shell command

### Requirement: Windows shared-store privacy may use fixed ACL operations only
Windows shared-store privacy MAY use fixed Windows PowerShell/.NET ACL
operations with no profiles or execution-policy bypass: admission may inspect
ownership/access, and separately approved preparation may initialize only a
newly created owned store. Paths SHALL be supplied as data rather than
interpolated script text. Missing/unusable PowerShell or unsafe ACLs SHALL
refuse; existing store permissions SHALL NOT be repaired implicitly.

#### Scenario: Windows store privacy is checked
- **WHEN** Windows shared-store privacy needs ownership or access inspection or initialization of a newly created owned store
- **THEN** only fixed Windows PowerShell or .NET ACL operations run without profiles or execution-policy bypass, paths are passed as data, and missing PowerShell or unsafe ACLs refuse without implicit repair

### Requirement: Windows exceptions keep the launch contract and session-independent behavior
The Windows ACL exception does not change OpenSpec's Node argv or restricted
CMD launch contract. Remote Desktop and local sessions SHALL use the same
Windows behavior; connection method and PowerShell policy SHALL NOT select
alternate preflight contracts.

#### Scenario: Windows session policy does not change behavior
- **WHEN** preflight runs in local or RDP Windows sessions with restrictive or
  permissive PowerShell execution policy
- **THEN** the same Windows command adapter operates without inspecting,
  changing, or bypassing that policy

### Requirement: Windows diagnostics keep live detail while durable evidence stays private
The preflight's live structured diagnostic SHALL report the canonical resolved
path when present and detected and required versions when available. Durable
repository evidence derived from a Windows run SHALL omit private paths and
configuration while retaining the command basename/type, contract stage,
status or error code, and result class.

#### Scenario: Windows evidence preserves privacy without weakening diagnostics
- **WHEN** a Windows preflight result is preserved as repository evidence
- **THEN** the live diagnostic retains accepted path facts while the durable
  record retains only sanitized command identity, stage, status or error code,
  and result class

### Requirement: Preflight fails closed on unverifiable commands and preserves launch facts
Preflight SHALL fail closed when the command is absent, shadowed by an
unverifiable executable, cannot be launched safely, or reports any different
version. Process-launch failures SHALL retain the underlying status, error
code, sanitized command identity, and available output without assuming that
`stdout` or `stderr` is a string.

#### Scenario: Windows launch fails before output exists
- **WHEN** process creation fails and no string `stdout` or `stderr` is
  available
- **THEN** preflight fails closed with the underlying launch facts and one
  actionable structured diagnostic rather than replacing them with an output
  formatting error

#### Scenario: Wrong OpenSpec version is installed
- **WHEN** the selected runtime does not report the pinned exact
  version
- **THEN** both admission modes fail before governed OpenSpec mutation

### Requirement: Admission checks contracts and requires fresh preflight at every governed mutation
The kit SHALL check required commands and critical structured contracts,
preserve the resolved executable identity throughout each preflight, require
actual package, Node and manifest/lock generation identity reporting plus a
complete structured success result, rejecting exit-zero empty reports, require
a fresh successful preflight at every governed OpenSpec mutation admission
point, and stop when the exact runtime lacks a required surface.

#### Scenario: Exact runtime contract is incompatible
- **WHEN** the exact-version executable lacks a required command or structured
  meaning
- **THEN** preflight stops and identifies the failed contract

#### Scenario: Mutation admission is rechecked
- **WHEN** a later governed OpenSpec mutation begins for an existing change
- **THEN** ordinary existing-change admission runs again rather than relying on
  an earlier bootstrap or cached result

### Requirement: Only the first-root exception precedes admission and failures report every known fact
Numeric admission SHALL NOT establish compatibility by itself. Only the
installation requirement's separately authorized, isolated first-root
prerequisite may precede complete admission; it does not waive Doctor health
or any check in either ordinary admission mode. Failure output SHALL include
every executable-path, detected/required-version, failed-contract, and
remediation or rerun fact known at the failure point.

#### Scenario: Global prerequisite is missing or version-mismatched
- **WHEN** the applicable legacy global prerequisite is missing or version-mismatched, or the new contract's selected shared generation is unavailable or inconsistent
- **THEN** preflight stops with detected path/version/generation facts and separately approved setup guidance, without trying the other runtime route

#### Scenario: Exact runtime contract is incompatible
- **WHEN** the exact-version executable lacks a required command or structured
  meaning
- **THEN** preflight stops and identifies the failed contract

### Requirement: Bare-command admission and explicit package invocation are documented truthfully
The retained upstream bare-command contract SHALL be documented as an
admission guarantee rather than a binding of one executable across an entire
multi-command agent run. Outside the supported native Bash boundary,
documented explicit selected-package invocation SHALL provide the same package
identity without claiming universal shell interception.

#### Scenario: Mutation admission is rechecked
- **WHEN** a later governed OpenSpec mutation begins for an existing change
- **THEN** ordinary existing-change admission runs again rather than relying on
  an earlier bootstrap or cached result

### Requirement: Behavioral canaries prove adoption without durable qualification state
Behavioral canaries SHALL prove the initial source adoption and installation
without adding durable future-version qualification state or rerunning
state-changing canaries before every ordinary mutation.

#### Scenario: Source adoption does not install globally
- **WHEN** this repository adopts or validates the runtime contract
- **THEN** it does not install, upgrade, downgrade, or reconfigure global
  OpenSpec as part of admission

### Requirement: Generated bare commands stay unchanged behind a narrow guard
The integration SHALL preserve generated upstream bare `openspec` commands
unchanged. A narrow shared-runtime guard at the supported native Bash boundary
is permitted; installed runtime trees remain user-scoped outside the payload.
It SHALL NOT add a product dependency, generated-command rewrite, OpenSpec
self-update, general execution engine or machine-wide default-store
configuration.

#### Scenario: Integration generates upstream workflows
- **WHEN** the integration generates upstream OpenSpec workflows
- **THEN** bare `openspec` commands remain unchanged, any guard sits only at the supported native Bash boundary, and no product dependency, command rewrite, self-update, general execution engine, or machine-wide default store is added

### Requirement: Preflight supports existing-change and bootstrap admission modes
The installed preflight utility SHALL support two explicit admission modes:
- existing-change admission, which validates repository Doctor health,
  Status, required artifact Instructions, planning root, schema, templates,
  and structured contracts for the named change; and
- new-change bootstrap admission, which validates the executable, exact
  version, Doctor health, required commands, planning root, selected schema,
  templates, and all contracts that do not require an existing change.

#### Scenario: Existing change passes exact preflight
- **WHEN** the named change exists and every exact-version and structured
  contract check passes
- **THEN** the utility admits the governed mutation and reports the resolved
  executable, version, root, schema, and checked contracts

#### Scenario: New change receives bootstrap admission
- **WHEN** the proposed change does not exist and the workflow invokes
  bootstrap admission with its name and schema
- **THEN** the utility performs every applicable exact-version and structured
  check without invoking change Status or change-scoped Instructions

### Requirement: Bootstrap admission avoids change-dependent commands and requires an unused name
Bootstrap admission SHALL NOT call Status, change-scoped Instructions, or any
other command whose contract requires the target change to exist. It MUST
require an explicit proposed change name and selected schema, use supported
read-only discovery to confirm that the name is not already in use, and emit
structured results that distinguish skipped change-dependent checks from
passed checks.

#### Scenario: New change receives bootstrap admission
- **WHEN** the proposed change does not exist and the workflow invokes
  bootstrap admission with its name and schema
- **THEN** the utility performs every applicable exact-version and structured
  check without invoking change Status or change-scoped Instructions

#### Scenario: Existing change is passed to bootstrap mode
- **WHEN** bootstrap admission receives a change name already in use
- **THEN** it stops and directs the caller to existing-change admission

### Requirement: Bootstrap defers name syntax to the upstream scaffold and never renames silently
Bootstrap SHALL NOT duplicate OpenSpec's change-name parser; the upstream
scaffold command remains authoritative for name syntax. If the upstream
scaffold rejects the proposed name, the workflow SHALL stop without
planning-artifact mutation and report that diagnostic; it SHALL NOT retry
under a rewritten name without owner authority.

#### Scenario: Upstream rejects an invalid change name
- **WHEN** bootstrap admission passes but the upstream scaffold rejects the
  proposed name's syntax
- **THEN** the workflow reports the upstream diagnostic and creates no
  planning artifact or rewritten-name retry

### Requirement: Bootstrap allows only the scaffold before existing-change admission
After a successful bootstrap admission, the workflow MAY create only the
initial change scaffold. It MUST then run existing-change admission before any
substantive artifact mutation. A version mismatch, failed Doctor result,
missing required command, malformed structured response, root mismatch, schema
mismatch, missing template, failed launch, or failed contract MUST stop the
workflow with an actionable diagnostic.

#### Scenario: Scaffold is followed by ordinary admission
- **WHEN** bootstrap admission succeeds and the workflow creates the initial
  scaffold
- **THEN** the next governed mutation requires successful existing-change
  admission for that new change

#### Scenario: Wrong OpenSpec version is installed
- **WHEN** the selected runtime does not report the pinned exact
  version
- **THEN** both admission modes fail before governed OpenSpec mutation

#### Scenario: Bootstrap structured contract is malformed
- **WHEN** Doctor, schemas, templates, context, or another bootstrap response
  is missing required structured fields or supplies a required container or
  scalar with the wrong type
- **THEN** bootstrap admission fails with the command and exact contract path
  identified rather than falling through to a generic preflight error

### Requirement: Candidate tools enter supported selections only after qualification and drive setup
Codex and Pi SHALL begin as candidates and enter supported selections only after real qualification against the source's required OpenSpec version (1.14.1). Under a differing global pin, Codex qualification SHALL cover supported repository-local generation and fresh-session skill discovery, not bare-command execution. The selected list SHALL drive OpenSpec setup and installer OSGK projection, deduplicate shared roots and refuse unknown, empty, global-only or unqualified selections.

#### Scenario: Candidate tool has not passed real trials
- **WHEN** Codex, Pi, or another prescribed candidate has only generated-file, root, or packet evidence
- **THEN** it remains absent from the supported and selected sets until actual discovery and public fresh-session workflow trials pass

#### Scenario: Supported tool selection changes
- **WHEN** the owner changes the selected subset to another proved supported tool such as Pi
- **THEN** the same normalized selection governs OpenSpec setup and later OSGK projection without a private selector or guessed destination

#### Scenario: Selected tools share a root
- **WHEN** two selected supported tools resolve to the same qualified repository-local skill root
- **THEN** integration treats that root once and does not create competing duplicate projections

#### Scenario: Codex is qualified under a differing pin
- **WHEN** the source requires 1.14.1 while the host's global OpenSpec is 1.8.0
- **THEN** Codex remains selected only after supported 1.14.1 generation produces the exact tracked skill inventory in `.agents/skills` and a fresh Codex session discovers it, and no Codex bare-command workflow support is claimed for that project

### Requirement: Behavioral tool support requires actual discovery and fresh-session trials
A tool SHALL NOT be classified behaviorally supported from generated files or packet simulation alone. Each supported tool SHALL pass actual repository-local discovery and public fresh-session workflow trials for every claimed route. Excluded routes, including Codex bare commands under a differing pin, SHALL NOT be described as supported and need no workflow trial. If Pi or another prescribed harness cannot run required trials, implementation SHALL stop for plan correction, not weaken support.

#### Scenario: Candidate tool has not passed real trials
- **WHEN** Codex, Pi, or another prescribed candidate has only generated-file, root, or packet evidence
- **THEN** it remains absent from the supported and selected sets until actual discovery and public fresh-session workflow trials pass

### Requirement: Generation is qualified in canaries before direct source setup
Initial qualification SHALL run candidate generation, discovery, and
fresh-session trials in owned canaries. Direct source `init` or `update` SHALL
occur only after Codex is proved and selected; the direct result SHALL recheck
the exact runtime, generated shape, and selected tools and stop on drift.

#### Scenario: Generation canary succeeds
- **WHEN** supported setup is exercised first in an owned isolated repository
- **THEN** evidence records its generated paths and preservation behavior but the real repository is configured by a separate direct supported setup rather than copied canary files

#### Scenario: Generated command shape drifts
- **WHEN** generated output no longer uses the qualified supported OpenSpec command or permission shape
- **THEN** adoption stops for plan correction without rewriting or partially installing the generated workflow set

### Requirement: Source setup uses skills-only delivery and retires the legacy tree after parity
The source SHALL use skills-only delivery and one tracked custom workflow
selection containing every upstream action composed by the Governance Kit. It
SHALL run supported `init` or `update` directly in the repository with the
selected tool list, verify actual generated roots against the compatibility
contract, and remove the superseded `.codex/skills/openspec-*` tree only after
output parity and discovery are proved.

#### Scenario: Required workflow set is generated directly
- **WHEN** the tracked profile and selected tool list are applied directly to the source repository through supported setup
- **THEN** every upstream workflow required by OSGK is discoverable from the verified roots, excluded workflows are absent, and every executable command uses the supported bare command and permission contract after compatibility preflight

#### Scenario: Legacy generated integration is retired
- **WHEN** the supported generated integration passes discovery and content checks
- **THEN** the former `.codex/skills/openspec-*` generated tree is removed without deleting custom or unrelated agent skills

### Requirement: Generation runs with isolated configuration roots
Because OpenSpec 1.8 stores profile, workflow selection, and delivery in
global configuration and may clean legacy agent files, generation SHALL point
`XDG_CONFIG_HOME` and every applicable agent home/configuration variable,
including `CODEX_HOME`, to isolated owned roots while running supported `init`
or `update`. Generation SHALL NOT read, modify, or depend on the user's normal
OpenSpec profile or agent files.

#### Scenario: Generation settings are isolated
- **WHEN** the source or later installer runs supported OpenSpec init or update for the selected integration
- **THEN** only that process reads the kit-owned generation and isolated agent configuration and the user's normal global OpenSpec and agent files remain unchanged

### Requirement: Tracked configuration and lifecycle execution use the selected workflows and package
The tracked OpenSpec configuration SHALL select the exact custom workflow set
and skills-only delivery. Ordinary status, instructions, validation, apply,
verify and archive execution through selected-package callers and the
supported native Pi Bash boundary SHALL use the project-selected package
without generation overrides under the new shared-runtime contract.

#### Scenario: Required workflow set is generated directly
- **WHEN** the tracked profile and selected tool list are applied directly to the source repository through supported setup
- **THEN** every upstream workflow required by OSGK is discoverable from the verified roots, excluded workflows are absent, and every executable command uses the supported bare command and permission contract after compatibility preflight

#### Scenario: Lifecycle command runs through a selected-package caller
- **WHEN** status, instructions, validation, apply, verify, or archive runs through a selected-package caller or the supported native Pi Bash boundary
- **THEN** it uses the project-selected package without generation overrides

### Requirement: Retained Codex bare commands keep legacy global admission
Retained Codex generated bare commands SHALL retain their legacy/global 1.8.0
admission only for older-kit consumers whose required version matches that
global install, without a shared-generation or automatic cross-version
guarantee. In a shared-contract project whose required version differs from
the global install, bare commands outside the Pi Bash boundary SHALL NOT be
claimed as supported; explicit runtime exec provides package-bound operation.

#### Scenario: Retained Codex bare command runs
- **WHEN** a retained Codex generated bare `openspec` command runs for an older-kit consumer
- **THEN** it keeps the legacy global 1.8.0 admission without a shared-generation or automatic cross-version guarantee

#### Scenario: Required version differs from the global install
- **WHEN** a shared-contract project requires 1.14.1 and a bare command outside the Pi Bash boundary would resolve global 1.8.0
- **THEN** documentation directs the caller to `./osgk runtime exec` and does not claim the bare route as supported

### Requirement: Generated bare-command workflows are preserved and verified
Because the generated skills declare and invoke bare `openspec`, the source
repository SHALL preserve that supported command and permission contract and
compose the supported command guard and rely on compatibility preflight before
governed mutation, without claiming interception of unsupported tools. It
SHALL verify the generated workflows still use the qualified supported shape
rather than rewriting or forking them.

#### Scenario: Generated command shape drifts
- **WHEN** generated output no longer uses the qualified supported OpenSpec command or permission shape
- **THEN** adoption stops for plan correction without rewriting or partially installing the generated workflow set

### Requirement: Integration uses only supported generation surfaces and disposable canaries
The integration SHALL NOT use a private or unexported initializer API,
monkeypatch upstream methods, hand-edit or copy stale generated text between
versions, rewrite generated command tokens or permissions, or select the
insufficient built-in `core` profile. An isolated repository MAY be used to
observe generation and preservation safely, but it SHALL remain a disposable
canary and SHALL NOT supply files copied into the actual repository or target.

#### Scenario: Supported surface cannot produce the integration
- **WHEN** the exact CLI, tracked generation configuration, selected tool, or repository-local target cannot generate the required workflow set without private API access or unsupported global mutation
- **THEN** implementation stops for plan correction rather than adding a version-bound monkeypatch

#### Scenario: Generation canary succeeds
- **WHEN** supported setup is exercised first in an owned isolated repository
- **THEN** evidence records its generated paths and preservation behavior but the real repository is configured by a separate direct supported setup rather than copied canary files

### Requirement: Mapping re-entry records the actual configuration and fails closed
Re-entry SHALL record both the owner-requested and harness/session-reported
actual model and reasoning configuration. Mapping SHALL fail closed if the
requested high-effort configuration cannot be established truthfully.

#### Scenario: Guidance mapping has not been entered at high effort
- **WHEN** execution reaches the point before guidance inventory or analysis
- **THEN** it returns control without beginning or delegating mapping so the owner can explicitly select high thinking effort and re-enter the outcome

### Requirement: The mapping inventories every rule group with its proposed disposition
The mapping SHALL inventory every semantic rule group in live reusable
Governance, managed agent instructions, standards, custom skills, kit
documentation, templates, OpenSpec configuration, and behavioral tests. For
each group it SHALL identify the protected behavior, upstream duplication,
enforceability, project neutrality, invocation timing, testability, retained
owner, proposed injection/reference/retention/consolidation/deletion, expected
benefit, evidence, risk, and rollback.

#### Scenario: Complete guidance recommendation is ready
- **WHEN** the high-effort mapping classifies every live reusable semantic rule group
- **THEN** the owner receives the complete provisional destination, retention, removal, benefit, proof, and rollback recommendation before any injection or existing guidance changes

### Requirement: The complete mapping recommendation precedes any guidance change
The mapping SHALL present the complete recommendation to the owner before
adding a configuration template, changing injected guidance, or removing
existing text.

#### Scenario: Complete guidance recommendation is ready
- **WHEN** the high-effort mapping classifies every live reusable semantic rule group
- **THEN** the owner receives the complete provisional destination, retention, removal, benefit, proof, and rollback recommendation before any injection or existing guidance changes

### Requirement: Mapping recommendations stay provisional until a bounded session audit
The mapping recommendation SHALL remain provisional until implementation
completes a bounded read-only audit of up to 30 locally available Codex and Pi
session outputs associated exactly with this repository. The frozen time
window SHALL begin with the earliest locally available exact-root session and
end at the recorded audit freeze.

#### Scenario: Final mapping decision awaits session evidence
- **WHEN** the owner has supplied initial feedback on the provisional recommendation but the bounded session audit is incomplete
- **THEN** no candidate receives final disposition and no configuration, guidance, removal, or evaluation-harness work begins

### Requirement: The session audit keeps a pre and post generation stratum
The source OpenSpec 1.8 generation checkpoint SHALL remain a
pre/post-generation analysis stratum so earlier outputs can expose durable
writing and artifact gaps without being treated as current 1.8 workflow
evidence.

#### Scenario: Session audit scope is frozen
- **WHEN** implementation is ready to inspect recent session outputs for guidance gaps
- **THEN** it first freezes the complete locally available exact-root window, pre/post-generation strata, metadata-only provisional eligibility, controlled-test status, and family classification with ambiguous non-test sessions included, deterministic family-and-era selection, output-only exclusions, rubric, balance checks, sample limit, evidence fields, and channel-routing rules without reading another repository, including deliberate Codex/Pi test output, or treating historical outputs as current-runtime proof or proof of improvement

### Requirement: The session audit freezes its method before reading outputs
Before reading eligible exact-root ordinary governed session outputs, the audit SHALL freeze its root, time window, eligible workflow and output families, deterministic family-and-era sampling, maximum sample, exclusions, writing and artifact-completeness rubric, technical-design and implementation-task balance checks, evidence fields, and gap-to-channel routing rules.

#### Scenario: Session audit scope is frozen
- **WHEN** implementation is ready to inspect recent session outputs for guidance gaps
- **THEN** it first freezes the complete locally available exact-root window, pre/post-generation strata, metadata-only provisional eligibility, controlled-test status, and family classification with ambiguous non-test sessions included, deterministic family-and-era selection, output-only exclusions, rubric, balance checks, sample limit, evidence fields, and channel-routing rules without reading another repository, including deliberate Codex/Pi test output, or treating historical outputs as current-runtime proof or proof of improvement

### Requirement: The session audit excludes unrelated content and controlled test sessions
The session audit SHALL exclude other repositories, unrelated conversation,
hidden reasoning, credentials, and non-output content. It SHALL also exclude
deliberate Codex and Pi canary, qualification, harness, fixture, calibration,
and evaluation sessions so controlled test outputs do not stand in for
ordinary work. Ordinary governed authoring, execution, lifecycle review, and
documentation fresh-reader outputs remain eligible.

#### Scenario: Session audit scope is frozen
- **WHEN** implementation is ready to inspect recent session outputs for guidance gaps
- **THEN** it first freezes the complete locally available exact-root window, pre/post-generation strata, metadata-only provisional eligibility, controlled-test status, and family classification with ambiguous non-test sessions included, deterministic family-and-era selection, output-only exclusions, rubric, balance checks, sample limit, evidence fields, and channel-routing rules without reading another repository, including deliberate Codex/Pi test output, or treating historical outputs as current-runtime proof or proof of improvement

### Requirement: Audit eligibility uses metadata without opening ambiguous sessions
Provisional eligibility, test-session status, and output family SHALL use
metadata, tool/action names, and existing durable records only; an ambiguous
exact-root session SHALL remain included rather than being opened merely to
decide sample membership unless durable evidence already identifies it as a
controlled test.

#### Scenario: Session audit scope is frozen
- **WHEN** implementation is ready to inspect recent session outputs for guidance gaps
- **THEN** it first freezes the complete locally available exact-root window, pre/post-generation strata, metadata-only provisional eligibility, controlled-test status, and family classification with ambiguous non-test sessions included, deterministic family-and-era selection, output-only exclusions, rubric, balance checks, sample limit, evidence fields, and channel-routing rules without reading another repository, including deliberate Codex/Pi test output, or treating historical outputs as current-runtime proof or proof of improvement

### Requirement: The audit codes gaps before wording and treats history as diagnostic
The audit SHALL code observable gaps before consulting provisional injection
wording, preserve only the minimum non-sensitive evidence needed to reproduce
its findings, and distinguish repeated gaps, single high-consequence failures,
and unavailable coverage. It SHALL treat historical session evidence as
diagnostic input for candidate selection, never controlled proof that an
injection improves behavior.

#### Scenario: Final mapping decision awaits session evidence
- **WHEN** the owner has supplied initial feedback on the provisional recommendation but the bounded session audit is incomplete
- **THEN** no candidate receives final disposition and no configuration, guidance, removal, or evaluation-harness work begins

### Requirement: Final mapping disposition returns through Update with a complete named plan
Final candidate disposition SHALL remain an owner decision after the audit and
its fresh-reader check are presented. The finally dispositioned mapping SHALL
return through Change Update and stable Plan Review. The complete plan SHALL
name every selected candidate, exact injected text, source/destination path,
removal, retained owner, fixture, metric, threshold, and order before harness
construction or candidate mutation begins.

#### Scenario: Final mapping decision awaits session evidence
- **WHEN** the owner has supplied initial feedback on the provisional recommendation but the bounded session audit is incomplete
- **THEN** no candidate receives final disposition and no configuration, guidance, removal, or evaluation-harness work begins

#### Scenario: Mapping candidates are approved
- **WHEN** the owner dispositions the audited high-effort mapping recommendation
- **THEN** candidate implementation remains blocked until exact scope and proof rules pass Change Update and stable Plan Review

### Requirement: Only C01 then C02 are evaluated in three projections
The accepted evaluation set SHALL contain only C01 common responsibility,
precedence, and applicable-writing-guidance context followed by C02 Proposal
governance-quality rules. Each SHALL be evaluated independently in baseline,
injection-only, and final-candidate projections derived from the same frozen
source configuration.

#### Scenario: Two mapping candidates advance
- **WHEN** the owner accepts C01 and C02 for controlled evaluation
- **THEN** C01 is evaluated first as common context, C02 follows only after C01's owner stop, all other candidates remain out of scope, and neither live configuration nor existing guidance changes during evaluation

### Requirement: Evaluation projections remove nothing and live configuration stays unchanged
No existing guidance SHALL be removed in an evaluation projection without a
later exact proved-item presentation and separate owner confirmation. The live
source configuration and distributable template SHALL remain unchanged until
the individually proved and confirmed sequence is complete.

#### Scenario: Two mapping candidates advance
- **WHEN** the owner accepts C01 and C02 for controlled evaluation
- **THEN** C01 is evaluated first as common context, C02 follows only after C01's owner stop, all other candidates remain out of scope, and neither live configuration nor existing guidance changes during evaluation

#### Scenario: One instruction item is confirmed
- **WHEN** three-condition evidence classifies an item as proved and the owner confirms it
- **THEN** only that item's approved duplicate text is retired, the final candidate is rerun, and implementation stops again before preparing the next item

### Requirement: C01 applies OpenSpec structure only to OpenSpec artifacts
C01 SHALL require OpenSpec structure only when the produced writing is an
OpenSpec artifact. Other substantive human- or agent-facing writing SHALL
follow the applicable guidance for its actual purpose and audience. C01 SHALL
NOT turn a fresh-reader check into a universal writing purpose, audience, or
instruction; any such check remains separately governed by the applicable
documentation procedure.

#### Scenario: Writing guidance matches the output type
- **WHEN** C01 is visible while an agent writes an OpenSpec artifact or another substantive human- or agent-facing output
- **THEN** required OpenSpec structure applies only to the OpenSpec artifact, other writing follows its applicable purpose- and audience-specific guidance, and C01 adds no universal fresh-reader purpose, audience, or instruction

### Requirement: A configuration template ships only after proved and confirmed items
After final post-audit mapping approval, the distributable Governance Kit
SHALL provide a canonical configuration template only when controlled
evaluation proves and the owner confirms at least one concise project-neutral
context, applicable artifact-specific quality rule under `rules`, or
applicable additive Apply or Archive item under matching `operations`
guidance. When no item is proved and confirmed, the template SHALL NOT be
created and the live source configuration SHALL remain unchanged.

#### Scenario: Every evaluated instruction item is rejected
- **WHEN** controlled evaluation classifies every approved candidate as failed or inconclusive and the owner confirms that none will be injected
- **THEN** all existing guidance is retained, no duplicate text is retired, no live guidance is injected, and no distributable configuration template is created

### Requirement: Repository-specific facts stay project-owned
Repository-specific identity, architecture, commands, paths, and conventions
SHALL remain project-owned and SHALL NOT be presented as reusable kit
defaults.

#### Scenario: Adopting repository has local facts
- **WHEN** a repository needs local identity, architecture, commands, paths, or conventions in OpenSpec instructions
- **THEN** those facts remain an explicitly project-owned configuration layer and are not inferred from or overwritten by the reusable kit guidance

### Requirement: Guidance grants no authority and does not copy Governance procedures
Context and operation guidance SHALL NOT grant authority, change a resolved
path or CLI state, satisfy an artifact or task, replace built-in instructions,
or override Governance, the owner, or an approved plan. The project SHALL NOT
copy complete Governance procedures into OpenSpec configuration.

#### Scenario: Injected guidance conflicts with authority
- **WHEN** context or operation guidance conflicts with Governance, explicit owner direction, an approved plan, or CLI-controlled state
- **THEN** the governed workflow preserves the controlling input, reports the conflict, and does not treat guidance as permission or evidence

#### Scenario: Apply and archive receive operation inputs
- **WHEN** a governed workflow requests supported Apply or Archive instructions
- **THEN** it considers current project context and applicable operation guidance while preserving all controlling governance and CLI inputs

#### Scenario: Planning instructions carry project rules
- **WHEN** an artifact instruction is requested
- **THEN** it includes applicable project-neutral kit context and artifact rules without copying those inputs into the artifact as boilerplate or source-repository identity

### Requirement: The evaluation harness is calibrated before real candidates
Implementation SHALL calibrate an evaluation harness with known compliant,
incomplete, authority-violating, forbidden-action, and unnecessarily
repetitive fixtures before evaluating a real candidate.

#### Scenario: Evaluation harness is uncalibrated
- **WHEN** the harness cannot distinguish a known compliant fixture from an incomplete, authority-violating, forbidden, or unnecessarily repetitive fixture
- **THEN** instruction evaluation stops and no candidate may be reported as improved

### Requirement: The harness holds conditions constant across projections and scenarios
For each owner-approved candidate, the harness SHALL create frozen baseline,
injection-only, and final-candidate projections; hold runtime, repository,
harness, model, reasoning setting, permissions, prompt, evidence, and rubric
constant; capture actual instruction output; and run matched normal,
omission-prone, conflicting-authority, and irrelevant-command fresh-agent
scenarios for every prescribed supported harness.

#### Scenario: Agent-visible instructions are observed
- **WHEN** an approved instruction item is applied in an owned test projection
- **THEN** evidence preserves the exact compatible OpenSpec JSON fields and combined instructions that the agent receives for every affected command, including Verify's receipt of the Apply packet while distinguishing packet visibility from its explicit `contextFiles` consumption

#### Scenario: Owner previews one instruction migration
- **WHEN** implementation is ready to add one context, rule, or operation-guidance item
- **THEN** the owner receives its exact injected text, proposed removals, retained responsibilities, visibility command, behavior rubric, and rollback before either layer changes

### Requirement: Evaluation trials and thresholds are preregistered
Before evaluation, the harness SHALL preregister three trials per scenario,
condition, and actually supported harness; require zero critical failures and
no required-behavior regression; treat ties as no improvement; and require
either deterministic removal of a duplicate maintenance surface or at least
10% median improvement in one named efficiency metric with no other named
efficiency metric worsening by more than 10%.

#### Scenario: Streamlined behavior is not proved better
- **WHEN** the final candidate has a critical regression, loses required behavior, or provides no measurable compliance, efficiency, or maintainability improvement
- **THEN** the item is failed or inconclusive, existing guidance is retained, and implementation stops before the next migration item

### Requirement: Evaluation reruns and packet fallback are limited
Only one complete-matrix rerun MAY follow a recorded infrastructure failure;
selective resampling SHALL NOT be allowed. Packet fallback MAY prove
visibility and deterministic structure only, not behavioral compatibility or
equal-or-better behavior.

#### Scenario: Evaluation infrastructure fails or is limited
- **WHEN** an infrastructure failure or harness limitation affects instruction evaluation
- **THEN** at most one recorded complete-matrix rerun occurs without selective resampling, and packet fallback proves only visibility and deterministic structure

### Requirement: Evaluation preserves raw outputs and uses condition-neutral scoring
Evaluation SHALL preserve raw outputs and measure critical compliance, required content, first-pass success, correction cycles, tool calls, instruction volume, duplicated sources, and maintenance surfaces. A fresh condition-neutral evaluator SHALL score behavioral outputs where practical.

#### Scenario: Evaluation preserves raw outputs and uses condition-neutral scoring has a relevant witness
- **WHEN** candidate behavioral outputs are scored during evaluation
- **THEN** raw outputs and the required compliance/content/success/correction/tool/instruction/duplication/maintenance measures are preserved, with a fresh condition-neutral evaluator where practical

### Requirement: Candidates are classified and existing text stays unless proved
The candidate SHALL be classified `proved`, `inconclusive`, or `failed`.
`proved` requires no critical regression, equal-or-better required behavior,
and a measurable compliance, efficiency, or maintainability improvement.
Visibility alone SHALL NOT prove improvement. Existing text SHALL remain for
an inconclusive or failed candidate.

#### Scenario: Streamlined behavior is not proved better
- **WHEN** the final candidate has a critical regression, loses required behavior, or provides no measurable compliance, efficiency, or maintainability improvement
- **THEN** the item is failed or inconclusive, existing guidance is retained, and implementation stops before the next migration item

#### Scenario: One instruction item is confirmed
- **WHEN** three-condition evidence classifies an item as proved and the owner confirms it
- **THEN** only that item's approved duplicate text is retired, the final candidate is rerun, and implementation stops again before preparing the next item

### Requirement: Each adoption outcome is presented and stops for owner review
After each outcome, implementation SHALL present prior and new behavior, exact
changed paths, actual commands and observations, measured improvement,
regressions or limitations, and rollback, then stop for owner review.
Completion of one outcome SHALL NOT authorize the next.

#### Scenario: One adoption outcome is implemented
- **WHEN** implementation and focused proof for one discrete outcome finish
- **THEN** the agent explains the result and returns control before mutating the next outcome

#### Scenario: Current outcome does not improve the result
- **WHEN** evidence does not establish the outcome's required behavior or planned improvement
- **THEN** implementation retains or restores prior functionality and stops for correction or owner direction

### Requirement: Doctor and context results are consumed without competing classifiers
After compatibility resolution and before governed OpenSpec mutation, the kit
SHALL consume `doctor --json` and stop on an explicit unhealthy or error
result. It SHALL preserve unfamiliar warnings for disposition rather than
implement a competing health classifier. It SHALL use `context --json` only
when root, store, or member selection is absent, ambiguous, or inconsistent
with status.

#### Scenario: Doctor reports an unhealthy root
- **WHEN** compatibility-preflighted OpenSpec Doctor returns an explicit unhealthy or error result before governed mutation
- **THEN** the workflow reports the structured condition and stops without replacing it with a local health interpretation

#### Scenario: Root selection is ambiguous
- **WHEN** status does not establish one reliable root, store, or member relationship
- **THEN** the workflow uses OpenSpec Context to clarify and report that relationship and stops for a decision if ambiguity remains

### Requirement: Requalification and archive applicability use structured surfaces
During version requalification it SHALL use `schemas --json` and `templates
--json` to verify schema identity and template provenance. For archive
applicability it SHALL use `show --json --deltas-only` as the canonical
structured requirement/scenario inventory while retaining governance judgment
for notes, migration meaning, authority, and other facts not established by
that output.

#### Scenario: Version surfaces are requalified
- **WHEN** implementation requalifies the resolved OpenSpec version or generated integration
- **THEN** it records the schema inventory and resolved package or project template paths from Schemas and Templates

#### Scenario: Structured deltas do not establish governance meaning
- **WHEN** Show supplies the changed requirements and scenarios but does not establish notes, migration intent, applicability, or authority
- **THEN** the workflow uses the structured inventory without treating it as proof of those remaining governance facts

### Requirement: Scenario and note loss block and accepted specs are not reorganized artificially
The kit SHALL treat strict scenario-loss failures and archive note-loss
warnings as blocking until corrected or exactly dispositioned. It SHALL NOT
reorganize accepted specs merely to exercise nested paths or infer completion,
spec skipping, retirement, or archive success from filenames or local parsers.

#### Scenario: Archive would lose information
- **WHEN** strict validation reports scenario loss or archive reports a requirement-note loss warning
- **THEN** the workflow stops for correction or exact disposition before accepting archive success

#### Scenario: Nested capability remains stable
- **WHEN** a change uses `specs/<area>/<capability>/spec.md`
- **THEN** planning, validation, execution, review, and completion preserve the full schema-reported capability path

### Requirement: Pi progress guidance stays local to the ordinary main agent
The adaptation SHALL remain local to the compatible ordinary Pi main-agent
path. It SHALL NOT alter shared Governance or Codex instructions, require a
project-local Pi prompt file, add elapsed-time or tool-count thresholds,
create progress state or polling infrastructure, or change the fixed isolated
Stage 1 prompt.

#### Scenario: Isolated Pi roles keep their fixed prompts
- **WHEN** the package creates an isolated Stage 1 session with extensions and project context discovery disabled
- **THEN** that session receives only its fixed role-specific system prompt and does not inherit the ordinary main-agent progress guidance

#### Scenario: Short or routine work does not require mechanical narration
- **WHEN** a compatible ordinary Pi main agent performs only short or routine tool work with no meaningful progress insight to report
- **THEN** the progress guidance does not require a timer-driven, tool-count-driven, or per-call update

#### Scenario: Incompatible project state gains no prompt adaptation
- **WHEN** the installed Pi package cannot validate the compatible project-owned protocol state for the ordinary main-agent turn
- **THEN** it fails closed without adding the Governance Kit progress guidance

### Requirement: The retained Stage 1 route preserves its safeguards without web access
The retained route SHALL preserve fixed provider and working directory,
owner-selected supported model/reasoning, one fresh in-memory
repository-read-only child, runtime identity evidence, output validation,
termination, cancellation, timeout, cleanup and manual fallback. It SHALL
require no web access and SHALL NOT inherit arbitrary host extensions or widen
repository-read tools for networking.

#### Scenario: Compatible Stage 1 child runs
- **WHEN** a qualified Pi installation receives a valid lifecycle Stage 1 packet and supported owner-selected configuration
- **THEN** it runs the contained reviewer with its retained safeguards and truthful runtime evidence without requiring web access

#### Scenario: Old protocol or package is mixed with the new contract
- **WHEN** project protocol, extension revision, profile set or source identity does not match the coordinated contract
- **THEN** compatibility fails closed without substituting a role, model, provider or mechanism

### Requirement: New-change placement precedes scaffolding and preflight ignores Paseo admission
For a new change, branch and destination placement SHALL be established before
scaffolding; ordinary existing-change preflight SHALL run immediately
afterward from the verified destination. Ordinary authorized dirt SHALL be
neutral unless the lifecycle independently requires cleanliness. Preflight
SHALL NOT invoke or depend on the retired Paseo admission/probe executable or
its result tokens.

#### Scenario: Context follows placement
- **WHEN** a new change is being scaffolded
- **THEN** bootstrap validates only bootstrap-safe facts, destination placement is verified, the supported scaffold is created, and only then may ordinary Status and artifact Instructions run

#### Scenario: Pre-scaffold Status is prohibited
- **WHEN** the proposed change does not yet exist
- **THEN** bootstrap does not call Status or another change-dependent command for that name

#### Scenario: Local or wrong placement refuses protected mutation
- **WHEN** preflight is asked to authorize change-relative mutation from the primary/default checkout or another wrong or ambiguous worktree
- **THEN** it refuses before mutation with the observed Git placement and expected canonical branch/worktree

### Requirement: OSGK uses shared project discovery without new projections
OSGK SHALL use Pi's ordinary project-local resource mechanism and the existing
shared `.agents/skills` discovery rather than duplicate `.pi/skills`, change
`selectedTools` for symmetry or introduce a provider wrapper. Unsupported
project resource loading SHALL remain a reported limitation.

#### Scenario: Current Pi discovers shared project skills
- **WHEN** a trusted compatible fresh session discovers root/ancestor AGENTS and canonical/generated `.agents/skills`
- **THEN** integration uses that shared root without new skill projection or source-tool selection

#### Scenario: Shared discovery or project resource loading fails
- **WHEN** an actual supported-host run cannot discover required resources
- **THEN** it records the exact gap and returns for appropriate planning correction without introducing custom loader/provider machinery

#### Scenario: Discovery documentation is stale
- **WHEN** guidance maps current Pi only to duplicated Pi skills despite qualified shared discovery
- **THEN** the owning discovery guidance is corrected without changing OpenSpec source selection

### Requirement: Qualified invocation selects only the qualified provider
OSGK's qualified invocation SHALL explicitly select only `openai-codex`, never
infer or substitute a provider, and SHALL NOT disable unrelated user-global
providers.

#### Scenario: Another provider is available
- **WHEN** Pi exposes or defaults to another provider
- **THEN** OSGK does not qualify or silently select it and governed invocations explicitly request the qualified provider

#### Scenario: Required provider cannot be selected
- **WHEN** selection or observed provider identity is unavailable or mismatched
- **THEN** the relevant qualified invocation fails closed without substitution

### Requirement: Pi version eligibility and history stay bounded and failures stay explicit
Historical evidence SHALL remain limited to its recorded
source/version/configuration. Numeric version eligibility SHALL NOT establish
API compatibility or observed loading. Required
interface/protocol/source/session failures SHALL remain explicit without
version-specific adapters or automatic host upgrades.

#### Scenario: Shared discovery or project resource loading fails
- **WHEN** an actual supported-host run cannot discover required resources
- **THEN** it records the exact gap and returns for appropriate planning correction without introducing custom loader/provider machinery

### Requirement: Pi diagnostics report limitations without claiming readiness
The compatibility preflight SHALL report missing or drifted managed resources,
absent or unsupported Pi, identifiable conflicting legacy
global/local/direct-path selections, and unknown or malformed effective
configuration without claiming readiness it cannot establish. Correct files
alone SHALL NOT establish actual startup, trust or loaded source.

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

#### Scenario: Files are prepared but startup is unobserved
- **WHEN** managed source and supported version checks pass without live loading evidence
- **THEN** diagnostics report configuration/source preparation and leave actual loading qualification outstanding

### Requirement: Pi diagnostics need no separate package release and take no host action
Ordinary consumers SHALL require no separate OSGK Git-package release.
Diagnostics SHALL NOT install, upgrade, downgrade, remove, authenticate,
credential, trust, modify settings or launch a session.

#### Scenario: Pi is absent or unsupported
- **WHEN** the host executable is unavailable or its version does not satisfy the supported contract
- **THEN** diagnostics report that limitation without installing Pi or recommending a substitute OSGK package

### Requirement: Legacy transition limitations stay explicit and recovery needs new approval
Unknown dependencies or partial effects SHALL remain explicit limitations. The
transition SHALL NOT silently remove global packages, grant trust, replace
running sessions or implement persistent host administration. Recovery SHALL
inspect actual state before further effects and require new exact approval
before restoring a global selection that could re-expose unrelated projects.

#### Scenario: Transition is partial or uncertain
- **WHEN** a step fails, is withheld or has unknown effects or dependent scope
- **THEN** the exact residual state and blocked projects remain incomplete without blind retry or silent duplicate activation

#### Scenario: Recovery would restore global exposure
- **WHEN** restoring an old global selection could reactivate OSGK in unrelated projects
- **THEN** specific restoration requires new exact owner approval and dependency/implication verification rather than automatic rollback

#### Scenario: An old session is still running
- **WHEN** Kit files or selected extension sources change
- **THEN** transition does not claim automatic replacement or valid prior binding and requires approved session action and fresh qualification

### Requirement: OSGK Bash honors only trusted settings and native discovery behavior
OSGK SHALL NOT apply untrusted project settings, grant trust, write settings,
hard-code host paths, implement independent precedence or introduce
alternative shell discovery. Genuinely absent configured paths SHALL retain
native discovery and its failure behavior; invalid explicit paths SHALL retain
native refusal without fallback.

#### Scenario: Untrusted project cannot choose a shell
- **WHEN** a project supplies a Bash path but Pi does not trust that project
- **THEN** OSGK excludes that project setting and retains the applicable global setting or native default discovery without granting trust

#### Scenario: No explicit shell is configured
- **WHEN** applicable settings are readable and Pi has no configured Bash path
- **THEN** OSGK delegates default discovery and its failure behavior to Pi unchanged

#### Scenario: Explicit path is invalid despite an available default
- **WHEN** an effective configured Bash path is invalid and another Bash could be discovered
- **THEN** OSGK preserves native refusal and does not run the command through the alternative

### Requirement: Shell settings errors refuse and configured execution preserves correlation
Applicable settings read/parse errors SHALL cause bounded refusal before
command execution, without raw settings contents or unnecessary private paths.
Configured execution SHALL preserve output, cancellation, temporary transport
cleanup, Governance session/source/tool-call correlation and project-pinned
OpenSpec routing.

#### Scenario: Configured selection cannot be read reliably
- **WHEN** an applicable persisted settings source has a read or parse error
- **THEN** OSGK refuses the requested command with a bounded diagnostic, does not discover an alternate shell, cleans temporary transport and releases per-call overlap state

#### Scenario: Explicit configured Bash is outside executable search paths
- **WHEN** a qualified Pi session has a valid configured Bash path from its qualified matching persisted settings source outside its inherited executable search path
- **THEN** OSGK's Bash tool executes through that configured Bash and preserves Governance correlation and project-selected OpenSpec routing

### Requirement: Shell parity and support claims stay bounded
Fresh file-backed resolution SHALL NOT establish parity with arbitrary SDK
parent managers, parent-only overrides or independently selected directories
without supported-interface qualification. The OSGK Bash shell-configuration
contract SHALL NOT imply PowerShell or universal shell interception support.

#### Scenario: Current execution context changes
- **WHEN** the Bash tool executes after the project cwd, persisted settings or actual project trust changes on the qualified persisted-settings route
- **THEN** it resolves configuration for that current context instead of reusing a previous project's shell selection, without claiming equivalence with an unreloaded parent cache
