## MODIFIED Requirements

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

### Requirement: Candidate tools enter supported selections only after qualification and drive setup
Codex and Pi SHALL begin as candidates; each SHALL enter the supported set
only after its real qualification against the source's required
OpenSpec version (1.14.1), and Codex SHALL enter the
source selection only after it passes. When the required version differs from
the host's global OpenSpec install, Codex qualification SHALL consist of
supported generation into its repository-local root and actual fresh-session
discovery of the generated skills; Codex execution of generated bare commands
in such a project is not part of the support claim. The selected list SHALL
drive both supported OpenSpec setup and the later installer's OSGK projection,
with shared roots deduplicated and unknown, empty, global-only, or unqualified
selections refused.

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

### Requirement: OpenSpec preflight uses generic Git placement
Ordinary and bootstrap preflight SHALL preserve exact required OpenSpec runtime,
repository-root, schema, name, Status, Instructions, and ordering checks while
qualifying change-relative mutation through generic Git placement. Bootstrap
SHALL NOT run change Status or emit change-relative Status before a scaffold
exists.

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

### Requirement: Behavioral tool support requires actual discovery and fresh-session trials
A tool SHALL NOT be classified behaviorally supported from generated-file
inspection or packet simulation alone. Each supported tool SHALL pass actual
repository-local discovery and public fresh-session workflow trials for every
route it is claimed to support; a route excluded from the support claim, such as
Codex generated bare commands under a differing pin, needs no workflow trial
and SHALL NOT be described as supported. If the Pi
harness or another prescribed harness cannot run those trials, implementation
SHALL stop for plan correction rather than weaken the support claim.

#### Scenario: Candidate tool has not passed real trials
- **WHEN** Codex, Pi, or another prescribed candidate has only generated-file, root, or packet evidence
- **THEN** it remains absent from the supported and selected sets until actual discovery and public fresh-session workflow trials pass
