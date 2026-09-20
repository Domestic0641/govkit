# openspec-runtime-integration Specification

## Purpose
TBD - created by archiving change adopt-openspec-1-8. Update Purpose after archive.
## Requirements
### Requirement: Exact global OpenSpec runtime prerequisite

The Governance Kit SHALL resolve `openspec` from the invoking environment's
`PATH` using the host platform's executable semantics and require the resolved
CLI to report the exact machine-readable version selected by that kit
installation, 1.8.0 for this release, before any governed OpenSpec mutation.
On Windows, resolution SHALL recognize explicit absolute and
separator-containing Windows paths and SHALL apply Windows executable-suffix
lookup, including applicable `PATHEXT` candidates, so a standard npm `.cmd`
launcher can be selected instead of an extensionless POSIX shim. On other
platforms, preflight SHALL preserve the existing direct executable resolution
and invocation behavior.

When the selected Windows command is a supported `.cmd` launcher, preflight
SHALL invoke it by spawning `ComSpec`/`cmd.exe` directly with autorun and
delayed expansion disabled through `/d /s /v:off /c`, quoting the resolved
launcher path, and accepting only fixed flags plus dynamic identifiers matching
`^[a-z][a-z0-9-]*$` required by its OpenSpec probes. It SHALL fail closed before
launch when a command-script path contains a double quote, percent sign, CR, or
LF, or when a dynamic argument falls outside that supported contract; it SHALL NOT attempt
general-purpose shell escaping or pass an argument array with `shell: true`.
It SHALL NOT use PowerShell, change or bypass execution policy, or interpolate
unrestricted input into a shell command. Remote
Desktop and local sessions SHALL use the same Windows behavior; connection
method and PowerShell policy SHALL NOT select alternate preflight contracts.

The preflight's live structured diagnostic SHALL report the canonical resolved
path when present and detected and required versions when available. Durable
repository evidence derived from a Windows run SHALL omit private paths and
configuration while retaining the command basename/type, contract stage,
status or error code, and result class. Preflight SHALL fail closed when the
command is absent, shadowed by an unverifiable executable, cannot be launched
safely, or reports any different version. Process-launch failures SHALL retain
the underlying status, error code, sanitized command identity, and available
output without assuming that `stdout` or `stderr` is a string.

Numeric admission SHALL NOT establish compatibility by itself. The kit SHALL
check required commands and critical structured contracts, preserve the
resolved executable identity throughout each preflight, retain existing
best-effort package identity reporting, require a
fresh successful preflight at every governed OpenSpec mutation admission
point, and stop when the exact runtime lacks a required surface. Failure output
SHALL include every executable-path, detected/required-version,
failed-contract, and remediation or rerun fact known at the failure point. The
retained upstream bare-command contract SHALL be documented as an admission
guarantee rather than a binding of one executable across an entire
multi-command agent run. Behavioral canaries SHALL prove the initial source
adoption and installation without adding durable future-version qualification
state or rerunning state-changing canaries before every ordinary mutation.

The source adoption SHALL preserve upstream's bare `openspec` command contract
and SHALL NOT add a private launcher, bundled runtime, product package
dependency, command remapping, self-update, or machine-wide default-store
configuration. A future isolated runtime requires a separate governed outcome.

The installed preflight utility SHALL support two explicit admission modes:

- existing-change admission, which validates repository Doctor health,
  Status, required artifact Instructions, planning root, schema, templates,
  and structured contracts for the named change; and
- new-change bootstrap admission, which validates the executable, exact
  version, Doctor health, required commands, planning root, selected schema,
  templates, and all contracts that do not require an existing change.

Bootstrap admission SHALL NOT call Status, change-scoped Instructions, or any
other command whose contract requires the target change to exist. It MUST
require an explicit proposed change name and selected schema, use supported
read-only discovery to confirm that the name is not already in use, and emit
structured results that distinguish skipped change-dependent checks from
passed checks. Bootstrap SHALL NOT duplicate OpenSpec's change-name parser;
the upstream scaffold command remains authoritative for name syntax.

After a successful bootstrap admission, the workflow MAY create only the
initial change scaffold. It MUST then run existing-change admission before any
substantive artifact mutation. A version mismatch, failed Doctor result,
missing required command, malformed structured response, root mismatch,
schema mismatch, missing template, failed launch, or failed contract MUST stop
the workflow with an actionable diagnostic.

If the upstream scaffold rejects the proposed name, the workflow SHALL stop
without planning-artifact mutation and report that diagnostic; it SHALL NOT
retry under a rewritten name without owner authority.

#### Scenario: Existing change passes exact preflight

- **WHEN** the named change exists and every exact-version and structured
  contract check passes
- **THEN** the utility admits the governed mutation and reports the resolved
  executable, version, root, schema, and checked contracts

#### Scenario: Windows npm launcher resolves through PATH

- **WHEN** Windows `PATH` contains the standard npm launcher set including
  `openspec.cmd` and an extensionless POSIX shim
- **THEN** preflight resolves and safely invokes the applicable Windows
  launcher and preserves its identity through admission

#### Scenario: Explicit Windows executable path is used

- **WHEN** the requested executable is an absolute or separator-containing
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

- **WHEN** preflight runs on a non-Windows host such as the project VPS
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

- **WHEN** the globally resolved executable does not report the pinned exact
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

- **WHEN** the globally resolved executable reports the pinned exact version
  and every applicable structured contract passes
- **THEN** the selected admission mode may succeed without installing or
  replacing OpenSpec

#### Scenario: Global prerequisite is missing or version-mismatched

- **WHEN** no global executable resolves or its version differs from the pin
- **THEN** preflight stops with the detected path/version facts and rerunnable
  remediation guidance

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
compatibility contract SHALL declare the installation's exact required version, prescribed
candidate tool IDs, the separately proved supported IDs and repository-local
discovery facts, and the selected tool subset. Codex and Pi SHALL begin as
candidates; each SHALL enter the supported set only after its real
qualification against 1.8.0, and Codex SHALL enter the source selection only
after it passes. The selected list SHALL
drive both supported OpenSpec setup and the later installer's OSGK projection,
with shared roots deduplicated and unknown, empty, global-only, or unqualified
selections refused.

A tool SHALL NOT be classified behaviorally supported from generated-file
inspection or packet simulation alone. Each supported tool SHALL pass actual
repository-local discovery and public fresh-session workflow trials. If the Pi
harness or another prescribed harness cannot run those trials, implementation
SHALL stop for plan correction rather than weaken the support claim.

Initial qualification SHALL run candidate generation, discovery, and
fresh-session trials in owned canaries. Direct source `init` or `update` SHALL
occur only after Codex is proved and selected; the direct result SHALL recheck
the exact runtime, generated shape, and selected tools and stop on drift.

The source SHALL use skills-only delivery and one tracked custom workflow
selection containing every upstream action composed by the Governance Kit. It
SHALL run supported `init` or `update` directly in the repository with the
selected tool list, verify actual generated roots against the compatibility
contract, and remove the superseded `.codex/skills/openspec-*` tree only after
output parity and discovery are proved.

Because OpenSpec 1.8 stores profile, workflow selection, and delivery in global
configuration and may clean legacy agent files, generation SHALL point
`XDG_CONFIG_HOME` and every applicable agent home/configuration variable,
including `CODEX_HOME`, to isolated owned roots while running supported `init`
or `update`. The tracked OpenSpec configuration SHALL select the exact custom
workflow set and skills-only delivery. Ordinary status, instructions,
validation, apply, verify, and archive execution SHALL use the globally
resolved CLI without those generation overrides. Generation SHALL NOT read,
modify, or depend on the user's normal OpenSpec profile or agent files.

Because the generated skills declare and invoke bare `openspec`, the source
repository SHALL preserve that supported command and permission contract and
rely on the compatibility preflight before governed mutation. It SHALL verify
the generated workflows still use the qualified supported shape rather than
rewriting or forking them.

The integration SHALL NOT use a private or unexported initializer API,
monkeypatch upstream methods, hand-edit or copy stale generated text between
versions, rewrite generated command tokens or permissions, or select the
insufficient built-in `core` profile. An isolated repository MAY be used to
observe generation and preservation safely, but it SHALL remain a disposable
canary and SHALL NOT supply files copied into the actual repository or target.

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

Re-entry SHALL record both the owner-requested and harness/session-reported
actual model and reasoning configuration. Mapping SHALL fail closed if the
requested high-effort configuration cannot be established truthfully.

The mapping SHALL inventory every semantic rule group in live reusable
Governance, managed agent instructions, standards, custom skills, kit
documentation, templates, OpenSpec configuration, and behavioral tests. For
each group it SHALL identify the protected behavior, upstream duplication,
enforceability, project neutrality, invocation timing, testability, retained
owner, proposed injection/reference/retention/consolidation/deletion, expected
benefit, evidence, risk, and rollback. It SHALL present the complete
recommendation to the owner before adding a configuration template, changing
injected guidance, or removing existing text.

The mapping recommendation SHALL remain provisional until implementation
completes a bounded read-only audit of up to 30 locally available Codex and Pi
session outputs associated exactly with this repository. The frozen time
window SHALL begin with the earliest locally available exact-root session and
end at the recorded audit freeze. The source OpenSpec 1.8 generation checkpoint
SHALL remain a pre/post-generation analysis stratum so earlier outputs can
expose durable writing and artifact gaps without being treated as current 1.8
workflow evidence. Before reading those outputs, the audit SHALL freeze its
root, time window, eligible workflow and output families, deterministic
family-and-era sampling, maximum sample, exclusions, writing and artifact-
completeness rubric, technical-design and implementation-task balance checks,
evidence fields, and gap-to-channel routing rules. It SHALL exclude other
repositories, unrelated conversation, hidden reasoning, credentials, and non-
output content. It SHALL also exclude deliberate Codex and Pi canary,
qualification, harness, fixture, calibration, and evaluation sessions so
controlled test outputs do not stand in for ordinary work. Ordinary governed
authoring, execution, lifecycle review, and documentation fresh-reader outputs
remain eligible. Provisional eligibility, test-session status, and output
family SHALL use metadata, tool/action names, and existing durable records
only; an ambiguous exact-root session SHALL remain included rather than being
opened merely to decide sample membership unless durable evidence already
identifies it as a controlled test.

The audit SHALL code observable gaps before consulting provisional injection
wording, preserve only the minimum non-sensitive evidence needed to reproduce
its findings, and distinguish repeated gaps, single high-consequence failures,
and unavailable coverage. It SHALL treat historical session evidence as
diagnostic input for candidate selection, never controlled proof that an
injection improves behavior. Final candidate disposition SHALL remain an owner
decision after the audit and its fresh-reader check are presented.

The finally dispositioned mapping SHALL return through Change Update and stable
Plan Review. The complete plan SHALL name every selected candidate, exact injected
text, source/destination path, removal, retained owner, fixture, metric,
threshold, and order before harness construction or candidate mutation begins.

The accepted evaluation set SHALL contain only C01 common responsibility,
precedence, and applicable-writing-guidance context followed by C02 Proposal
governance-quality rules. Each SHALL be evaluated independently in baseline,
injection-only, and final-candidate projections derived from the same frozen
source configuration. No existing guidance SHALL be removed in an evaluation
projection without a later exact proved-item presentation and separate owner
confirmation. The live source configuration and distributable template SHALL
remain unchanged until the individually proved and confirmed sequence is
complete.

C01 SHALL require OpenSpec structure only when the produced writing is an
OpenSpec artifact. Other substantive human- or agent-facing writing SHALL
follow the applicable guidance for its actual purpose and audience. C01 SHALL
NOT turn a fresh-reader check into a universal writing purpose, audience, or
instruction; any such check remains separately governed by the applicable
documentation procedure.

After final post-audit mapping approval, the distributable Governance Kit SHALL
provide a canonical configuration template only when controlled evaluation
proves and the owner confirms at least one concise project-neutral context,
applicable artifact-specific quality rule under `rules`, or applicable
additive Apply or Archive item under matching `operations` guidance. When no
item is proved and confirmed, the template SHALL NOT be created and the live
source configuration SHALL remain unchanged. Repository-specific identity,
architecture, commands, paths, and conventions SHALL remain project-owned and
SHALL NOT be presented as reusable kit defaults.

Context and operation guidance SHALL NOT grant authority, change a resolved
path or CLI state, satisfy an artifact or task, replace built-in instructions,
or override Governance, the owner, or an approved plan. The project SHALL NOT
copy complete Governance procedures into OpenSpec configuration.

Implementation SHALL calibrate an evaluation harness with known compliant,
incomplete, authority-violating, forbidden-action, and unnecessarily repetitive
fixtures before evaluating a real candidate. For each owner-approved candidate,
the harness SHALL create frozen baseline, injection-only, and final-candidate
projections; hold runtime, repository, harness, model, reasoning setting,
permissions, prompt, evidence, and rubric constant; capture actual instruction
output; and run matched normal, omission-prone, conflicting-authority, and
irrelevant-command fresh-agent scenarios for every prescribed supported
harness.

Before evaluation, the harness SHALL preregister three trials per scenario,
condition, and actually supported harness; require zero critical failures and
no required-behavior regression; treat ties as no improvement; and require
either deterministic removal of a duplicate maintenance surface or at least
10% median improvement in one named efficiency metric with no other named
efficiency metric worsening by more than 10%. Only one complete-matrix rerun
MAY follow a recorded infrastructure failure; selective resampling SHALL NOT
be allowed. Packet fallback MAY prove visibility and deterministic structure
only, not behavioral compatibility or equal-or-better behavior.

Evaluation SHALL preserve raw outputs and measure critical compliance,
required content, first-pass success, correction cycles, tool calls,
instruction volume, duplicated sources, and maintenance surfaces. A fresh
condition-neutral evaluator SHALL score behavioral outputs where practical.
The candidate SHALL be classified `proved`, `inconclusive`, or `failed`.
`proved` requires no critical regression, equal-or-better required behavior,
and a measurable compliance, efficiency, or maintainability improvement.
Visibility alone SHALL NOT prove improvement. Existing text SHALL remain for an
inconclusive or failed candidate.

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
outcomes. After each outcome, implementation SHALL present prior and new
behavior, exact changed paths, actual commands and observations, measured
improvement, regressions or limitations, and rollback, then stop for owner
review. Completion of one outcome SHALL NOT authorize the next.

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

After compatibility resolution and before governed OpenSpec mutation, the kit
SHALL consume `doctor --json` and stop on an explicit unhealthy or error
result. It SHALL preserve unfamiliar warnings for disposition rather than
implement a competing health classifier. It SHALL use `context --json` only
when root, store, or member selection is absent, ambiguous, or inconsistent
with status. During version requalification it SHALL use `schemas --json` and
`templates --json` to verify schema identity and template provenance. For
archive applicability it SHALL use `show --json --deltas-only` as the canonical
structured requirement/scenario inventory while retaining governance judgment
for notes, migration meaning, authority, and other facts not established by
that output.

The kit SHALL treat strict scenario-loss failures and archive note-loss
warnings as blocking until corrected or exactly dispositioned. It SHALL NOT
reorganize accepted specs merely to exercise nested paths or infer completion,
spec skipping, retirement, or archive success from filenames or local parsers.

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

### Requirement: Pi compatibility reports the exact user action

The Pi compatibility preflight SHALL distinguish the installed extension's
compatibility from whether a newer recommended extension is available. The
project protocol's Pi plugin tag SHALL identify the minimum supported extension
release for the current compatibility generation. The plugin install
specification SHALL identify the extension release currently recommended by that
Kit.

A canonical installed extension at or above the compatibility floor and not
newer than the recommended release SHALL be considered compatible by version
classification. If it is older than the recommended release, the preflight
SHALL report the project ready while recommending the exact user-run upgrade
command. An extension below the floor SHALL be action-required. An extension
newer than the Kit's known recommendation SHALL be reported as indeterminate
without inferring compatibility or recommending a downgrade; the extension's own
runtime guard remains authoritative when Pi loads it.

The preflight SHALL classify the installed user-level Pi package as `install`,
`upgrade`, `none`, or `indeterminate` for its recommendation, with a separate
readiness result. Its normal CLI output SHALL be concise human-readable
guidance; explicit structured output SHALL represent the same result. It SHALL
include the exact user-run command only for `install` or `upgrade`. It SHALL
remain read-only and SHALL NOT install, upgrade, downgrade, remove, configure,
credential, authenticate, or trust a Pi package.

#### Scenario: Compatible older extension
- **WHEN** the installed canonical extension is at or above the compatibility floor but older than the recommended extension
- **THEN** the preflight reports the project ready, recommends upgrade, prints the exact recommended user-run command, and performs no package mutation

#### Scenario: Extension below compatibility floor
- **WHEN** the installed canonical extension is older than the compatibility floor
- **THEN** the preflight reports action required, recommends the current supported extension, prints the exact recommended user-run command, and makes no package change

#### Scenario: Extension newer than known recommendation
- **WHEN** the installed canonical extension is newer than the project's recommended extension
- **THEN** the preflight does not infer compatibility or recommend a downgrade solely from version ordering and instead reports compatibility as indeterminate

#### Scenario: Another package tag is installed
- **WHEN** Pi reports the canonical OSGK Pi package at a tag other than the recommended tag
- **THEN** the preflight classifies the installed tag by compatibility generation: below the floor it reports action required with an upgrade recommendation, at or above the floor but below the recommendation it reports ready with an upgrade recommendation, and above the recommendation it reports indeterminate without inferring compatibility or recommending a downgrade; it prints the exact user-run command only in the action-required and ready-with-upgrade cases

#### Scenario: Exact package is installed
- **WHEN** the installed canonical extension equals the recommended extension
- **THEN** the preflight reports ready with no package action required and emits no installation instruction

#### Scenario: Compatible package is absent
- **WHEN** Pi is available but the canonical OSGK Pi package is not installed
- **THEN** the normal output reports action required, recommends installation in human-readable text, and prints the exact pinned installation command

#### Scenario: Compatibility cannot be established
- **WHEN** Pi state cannot be inspected or interpreted safely, or the installed package state is malformed, duplicated, or ambiguous
- **THEN** the preflight reports `indeterminate`, claims no readiness, and performs no package mutation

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

### Requirement: Ordinary preflight gates Paseo change mutation on an admitted placement

Ordinary existing-change preflight SHALL evaluate the fail-safe Paseo applicability probe and report its outcome in its structured result. When the probe reports Paseo evidence present, preflight SHALL require the admitted placement for the exact change, branch, checkpoint, and workspace: the run's current workspace is the one Paseo-owned workspace holding `change/<change-name>` at the qualified checkpoint, established through the shared admission placement comparison. The authoritative identity is the qualified change lineage rather than the state being validated: the change name comes from the preflight invocation, the branch is `change/<change-name>`, and the required checkpoint is that branch's qualified local or verified published tip. Preflight SHALL stop before the governed OpenSpec mutation when the admitted placement does not hold, including when the current workspace is the repository Local checkout holding the change branch, when the branch or checkpoint differs from the qualified identity, or when the qualified branch or checkpoint is unavailable. The gate proves the admitted placement; it does not prove that the canonical admission command executed, and no stored admission result is required. When the probe reports `not-paseo`, preflight SHALL report that outcome and continue without requiring a Paseo placement, leaving native Codex and Pi operation unchanged. To evaluate the placement and name an exact correction, the gate consumes read-only Paseo workspace facts; it SHALL introduce no registry, marker file, session store, or persisted admission record, SHALL add no required caller-supplied placement argument, and SHALL NOT invoke a Paseo mutating operation. Workspace admission itself SHALL NOT run change-relative OpenSpec status from repository Local before creating or recovering the destination workspace. It SHALL first qualify the branch and checkpoint from Git and publication facts, perform and verify placement, and only then run change-relative OpenSpec inspection from the destination. For an exact qualified published branch, reconstruction MAY establish the same-named local ref at that verified checkpoint and SHALL never derive it from the default branch. Admission SHALL NOT use aggregate `paseo status --json` as its daemon or provider evidence source. It SHALL invoke public `paseo --host <qualified-target> ls --json` through the validated launcher to establish a usable structured RPC with the intended daemon endpoint and SHALL separately invoke `paseo --host <qualified-target> provider ls --json` through the same launcher and explicit target to establish provider availability. The selected provider SHALL be present, enabled, and available. These results SHALL NOT replace workspace, declared-capability, Git, or placement evidence. CLI version SHALL be observed separately; absent daemon-version identity SHALL retain the accepted compatibility-warning treatment. A failed or malformed command, implicit or conflicting target, inconsistent endpoint evidence, missing provider, or disabled, error, or unavailable provider SHALL block with exact diagnostics. Environment variables, active-agent presence, and aggregate status fallback providers SHALL NOT substitute for either public result. Bootstrap admission, which runs before the OpenSpec change exists, SHALL report the probe outcome and, when Paseo evidence is present, SHALL apply the same admitted-placement requirement to the proposed `change/<change-name>` branch and its qualified checkpoint before any scaffold is created; the repository Local checkout never satisfies it. A `not-paseo` bootstrap result reports the probe outcome and continues unchanged.

#### Scenario: Paseo evidence is present and the run holds the matching admitted placement

- **WHEN** the probe reports Paseo evidence present and the current workspace is the one Paseo-owned workspace for the named change at the qualified branch and checkpoint
- **THEN** preflight continues, reports the probe outcome, and reports the admitted placement it matched

#### Scenario: Paseo-hosted change mutation in the Local checkout is stopped

- **WHEN** the probe reports Paseo evidence present and the current workspace is the repository Local checkout holding the change branch
- **THEN** preflight stops before the governed mutation and reports the Local placement, the probe evidence, and the missing admitted placement

#### Scenario: An absent or mismatched admitted placement is stopped

- **WHEN** the probe reports Paseo evidence present and no admitted placement matches the exact change, branch, checkpoint, and workspace, including a different branch, a different checkpoint, or an unavailable qualified branch or checkpoint
- **THEN** preflight stops with the observed identity facts instead of admitting the mutation

#### Scenario: The exact placement correction is reported

- **WHEN** the probe reports Paseo evidence present, the current run is not in the admitted workspace, and exactly one qualified Paseo-owned workspace exists for the same branch and checkpoint
- **THEN** preflight stops and reports that exact workspace as the correction rather than asking the owner to reconstruct placement

#### Scenario: The gate proves placement and requires no admission record

- **WHEN** the probe reports Paseo evidence present and the run is in the admitted placement
- **THEN** preflight continues without requiring or persisting a record that the canonical admission command executed

#### Scenario: Native routes are unchanged

- **WHEN** the probe returns `not-paseo`
- **THEN** preflight reports that outcome and continues without requiring a Paseo placement or a Paseo placement change

#### Scenario: Paseo-hosted scaffold in the Local checkout is stopped

- **WHEN** bootstrap admission runs with Paseo evidence present and the current workspace is the repository Local checkout
- **THEN** preflight stops before the scaffold and reports the missing admitted placement for the proposed change branch

#### Scenario: Bootstrap continues from the qualified Paseo workspace

- **WHEN** bootstrap admission runs with Paseo evidence present and the current workspace is the one qualified Paseo-owned workspace holding the proposed `change/<change-name>` branch at its qualified checkpoint
- **THEN** preflight continues and permits the scaffold

#### Scenario: The gate adds no persistent state

- **WHEN** the gate runs in any outcome state
- **THEN** it invokes no Paseo mutating operation and creates no registry, marker file, session store, or persisted admission record

#### Scenario: Workspace reconstruction precedes change inspection

- **WHEN** the named change exists on the qualified branch but not in repository Local and its destination workspace is absent
- **THEN** admission qualifies and reconstructs the workspace before invoking change-relative OpenSpec status from that destination

#### Scenario: Published branch reconstruction preserves lineage

- **WHEN** the exact same-named published change branch and checkpoint are qualified but no local branch ref or workspace exists
- **THEN** reconstruction may establish that local ref at the verified published checkpoint and create the workspace without deriving any commit from the default branch

#### Scenario: Public commands establish daemon and provider evidence

- **WHEN** `ls --json` and `provider ls --json` succeed through the same validated launcher and explicit qualified daemon target, and the selected provider is present, enabled, and available
- **THEN** admission uses the first result only for usable daemon RPC evidence, the second only for provider availability, and continues only when every other required admission fact is available

#### Scenario: Public daemon or provider evidence is unreliable

- **WHEN** either public command fails or is malformed, the target is implicit, conflicting, or inconsistent, or the selected provider is missing, disabled, error, or unavailable
- **THEN** admission blocks with the exact diagnostic and does not consult aggregate status fallback providers, environment variables, or active-agent presence as substitutes
