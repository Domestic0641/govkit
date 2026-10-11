## MODIFIED Requirements

### Requirement: Exact global OpenSpec runtime prerequisite

For the shared-runtime contract, the Governance Kit SHALL resolve the actual user-scoped package/dependency generation selected by the invoking project's requiredOpenSpecVersion and qualified runtime descriptor, 1.8.0 for real projects in this release. It SHALL use the same resolver for preflight and supported callers, launch the known JavaScript CLI through explicit Node argv, and refuse unavailable or inconsistent state without PATH fallback or invocation-time downloads. Legacy globally resolved installations remain available to older kits; retained global scenario names below describe that legacy path. Explicit executable requests under the new contract MUST agree with the selected package identity.
On Windows, resolution SHALL recognize explicit absolute and
separator-containing Windows paths and SHALL apply Windows executable-suffix
lookup, including applicable `PATHEXT` candidates, for retained legacy command callers. The selected shared JavaScript package SHALL use explicit Node argv on both hosts; the existing restricted adapter remains unchanged for callers that actually require a command script.

When the selected Windows command is a supported `.cmd` launcher, preflight
SHALL invoke it by spawning `ComSpec`/`cmd.exe` directly with autorun and
delayed expansion disabled through `/d /s /v:off /c`, quoting the resolved
launcher path, and accepting only fixed flags plus dynamic identifiers matching
`^[a-z][a-z0-9-]*$` required by its OpenSpec probes. It SHALL fail closed before
launch when a command-script path contains a double quote, percent sign, CR, or
LF, or when a dynamic argument falls outside that supported contract; it SHALL NOT attempt
general-purpose shell escaping or pass an argument array with `shell: true`.
It SHALL NOT launch OpenSpec through PowerShell, change or bypass execution policy, or interpolate
unrestricted input into a shell command. Windows shared-store privacy MAY use fixed Windows PowerShell/.NET ACL operations with no profiles or execution-policy bypass: admission may inspect ownership/access, and separately approved preparation may initialize only a newly created owned store. Paths SHALL be supplied as data rather than interpolated script text. Missing/unusable PowerShell or unsafe ACLs SHALL refuse; existing store permissions SHALL NOT be repaired implicitly. This exception does not change OpenSpec's Node argv or restricted CMD launch contract. Remote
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
resolved executable identity throughout each preflight, require actual package, Node and manifest/lock generation identity reporting plus a complete structured success result, rejecting exit-zero empty reports, require a
fresh successful preflight at every governed OpenSpec mutation admission
point, and stop when the exact runtime lacks a required surface. Only the installation requirement's separately authorized, isolated first-root prerequisite may precede complete admission; it does not waive Doctor health or any check in either ordinary admission mode. Failure output
SHALL include every executable-path, detected/required-version,
failed-contract, and remediation or rerun fact known at the failure point. The
retained upstream bare-command contract SHALL be documented as an admission
guarantee rather than a binding of one executable across an entire
multi-command agent run. Behavioral canaries SHALL prove the initial source
adoption and installation without adding durable future-version qualification
state or rerunning state-changing canaries before every ordinary mutation.

The integration SHALL preserve generated upstream bare `openspec` commands unchanged. A narrow shared-runtime guard at the supported native Bash boundary is permitted; installed runtime trees remain user-scoped outside the payload. It SHALL NOT add a product dependency, generated-command rewrite, OpenSpec self-update, general execution engine or machine-wide default-store configuration. Outside that boundary, documented explicit selected-package invocation SHALL provide the same package identity without claiming universal shell interception.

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
workflow set and skills-only delivery. Ordinary status, instructions, validation, apply, verify and archive execution through selected-package callers and the supported native Pi Bash boundary SHALL use the project-selected package without generation overrides under the new shared-runtime contract. Retained Codex generated bare commands SHALL retain their legacy/global 1.8.0 admission, without a shared-generation or automatic cross-version guarantee; explicit runtime exec provides package-bound maintenance outside Pi Bash. Older kits retain their accepted global path. Generation SHALL NOT read,
modify, or depend on the user's normal OpenSpec profile or agent files.

Because the generated skills declare and invoke bare `openspec`, the source
repository SHALL preserve that supported command and permission contract and
compose the supported command guard and rely on compatibility preflight before governed mutation, without claiming interception of unsupported tools. It SHALL verify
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
