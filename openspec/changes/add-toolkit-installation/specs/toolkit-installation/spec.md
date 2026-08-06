## ADDED Requirements

### Requirement: Installation begins with a trusted exact source and read-only target plan
The kit SHALL provide one documented source-clone prompt and an
`osgk-toolkit-sync`
supporting skill. Assessment SHALL require a clean incoming checkout whose
sanitized canonical repository identity is exactly
`Domestic0641/openspec-governance-kit`, bind it to its commit and Git tree, and
inspect one distinct owner-selected target Git repository without writing.

Assessment SHALL reject remote URLs containing a password, token, query,
fragment, non-literal SSH userinfo, unsupported host/port, or an identity that
cannot be reduced to the trusted canonical repository. It SHALL display and
record only the canonical repository identity and exact commit, never a raw
credential-bearing transport remote.

Source and target SHALL use one canonical GitHub repository-identity parser.
It SHALL accept only credential-free HTTPS, GitHub's literal `git@` scp form,
or `ssh://git@github.com/` with no password, query, fragment, alias, or
nondefault port. The source role SHALL require the exact trusted identity. The
target role SHALL fail closed on ambiguous remotes and require the owner to
confirm the sanitized canonical identity that may enter installed state and
durable source evidence. Raw target remotes and local paths SHALL remain
execution-private.

The skill SHALL remain prompt-driven with `Phase: None`. Source selection,
assessment, repository state, and invocation SHALL NOT grant installation,
OpenSpec initialization, staging, checkpoint, upgrade, recovery, push, or
publication authority.

#### Scenario: Trusted source and target are assessed
- **WHEN** an owner invokes installation from the canonical clean source checkout and names one distinct target Git repository
- **THEN** assessment reports the sanitized exact source-bound target plan, writes neither repository, and requests no authority broader than the listed later effects

#### Scenario: Source identity is unsafe or untrusted
- **WHEN** the source remote contains sensitive transport data, resolves to another repository, is dirty, or cannot establish one exact commit and tree
- **THEN** assessment fails closed without displaying or persisting the sensitive remote and without planning target writes

#### Scenario: Target identity is sensitive or ambiguous
- **WHEN** the target transport contains credentials, cannot reduce to one owner-confirmed canonical identity, or conflicts across selected remotes
- **THEN** assessment fails closed without displaying, hashing, or persisting raw transport or local identity

### Requirement: Fresh-clone runtime preparation has its own contained approval gate
Before target assessment invokes OpenSpec, the helper SHALL inspect the clean
source's tracked runtime package, lock, ignore rules, exact package integrity,
configured registry origins, supported prerequisites, and planned
source-private and temporary paths without installing dependencies or
contacting the network.

If the pinned runtime is not already valid, the supporting skill SHALL present
one preliminary source-preparation effect and require exact Direction naming
the source commit, package and integrity, configured network origins, ignored
runtime/home/configuration/cache paths, temporary paths, validation, cleanup
identity, and failure reporting. Preparation SHALL recheck those inputs,
sanitize the child environment, write only the approved ignored source-private
and owned temporary paths, and leave the target untouched. Approval of
preparation SHALL NOT approve target assessment writes, installation,
initialization, checkpointing, recovery, or publication.

Target assessment MAY use the validated prepared runtime and an owned
temporary staging projection. It SHALL report and remove only temporary paths
it created, retain exact failure identity when safe cleanup cannot be proved,
and write neither Git repository.

#### Scenario: Fresh clone needs the private runtime
- **WHEN** the trusted source has no valid ignored runtime dependencies
- **THEN** the skill stops on the exact preliminary preparation effect before any npm contact, dependency write, temporary staging, or target assessment

#### Scenario: Prepared runtime is valid
- **WHEN** the approved preparation inputs remain unchanged and validation succeeds
- **THEN** target assessment may stage pinned OpenSpec output in an owned temporary projection without mutating either Git repository or inheriting broader authority

### Requirement: One versioned classifier contract authorizes clean installation
Assessment SHALL consume one repository-owned
`governance-fingerprint/v1` data contract shared unchanged by production and
tests. The contract SHALL define allowlisted paths, stable predicate IDs,
exact predicate types and values, exclusions, direct rules, correlated rules,
conflict precedence, malformed outcomes, and expected class and reason codes.

Assessment SHALL inspect only allowlisted governance entry points and stable
Git metadata and assign exactly one class: `clean-install`,
`current-installation`, `recognized-legacy`, `damaged-or-partial`, or
`ambiguous`. Precedence SHALL be: unsafe path or conflicting ownership becomes
`ambiguous`; incomplete current or legacy identity becomes
`damaged-or-partial`; one valid current identity becomes
`current-installation`; one direct legacy rule or one complete correlated
legacy rule becomes `recognized-legacy`; and only a clean Git target with no
blocking evidence or collision becomes `clean-install`. Unknown combinations
SHALL become `ambiguous`.

Scanning SHALL exclude Git internals, dependencies, caches, generated
evidence, product data, nested fixtures, and ignored transient content. Every
match SHALL report its stable predicate ID, allowlisted source path, evidence
type, and classification effect without reporting product contents.

#### Scenario: Classifier corpus determines the result
- **WHEN** assessment evaluates a target against `governance-fingerprint/v1`
- **THEN** the helper and table-driven tests produce the same class and ordered reason codes from the same predicate definitions

#### Scenario: Evidence is unknown, conflicting, or malformed
- **WHEN** observed governance cannot satisfy one exact valid rule or presents conflicting ownership
- **THEN** assessment returns `ambiguous` or `damaged-or-partial` according to the defined precedence and makes no target change

#### Scenario: Target is eligible for installation
- **WHEN** the target Git status is clean, no governed collision exists, and the classifier returns exactly `clean-install`
- **THEN** assessment may produce approval-eligible plans while every other class remains read-only and routes to upgrade or an owner decision

#### Scenario: Valid current installation is eligible only for additive tool configuration
- **WHEN** the classifier returns `current-installation` and the successful installed state, managed block, pinned versions, and all recorded OSGK and upstream integrations validate unchanged
- **THEN** assessment may offer only the additive coding-agent configuration route while kit upgrade, repair, integration removal, and every other current-install write remain refused

#### Scenario: Non-clean installation receives an upgrade handoff
- **WHEN** assessment returns recognized legacy, damaged, partial, ambiguous, or invalid current state
- **THEN** it makes no target change and reports that future upgrade assessment must inventory path/type/status metadata across the full repository, obtain explicit read approval before repository-wide text search or candidate-content inspection, use agent judgment to disposition every plausible candidate, expose uncertainty, and obtain exact owner approval before writing

### Requirement: Canonical plans bind execution without committing sensitive identity
Assessment SHALL emit an execution payload using schema
`toolkit-installation-execution-payload/v1`. It SHALL contain the sanitized source identity,
source commit and tree, target repository identity, normalized local target
root, branch, commit, tree and clean status, classifier version and ordered
matches, prerequisites, every tracked and ignored operation, runtime package
and registry origins, the pinned selector-adapter contract, explicit profile
and delivery mode, normalized selected OpenSpec tool IDs, qualified repository-
local discovery contracts, deduplicated skill roots, upstream initialization
command and outputs, private-command compositions, OSGK projections,
validation, checkpoint paths, and recovery choices.

Canonical encoding SHALL use RFC 8785 JSON Canonicalization Scheme UTF-8 bytes.
Object keys SHALL therefore be lexicographically ordered; arrays whose order is
not behaviorally significant SHALL be sorted by stable ID or repository-
relative POSIX path; path separators SHALL be normalized for plan fields; and
volatile timestamps, process IDs, temporary roots, raw remotes, credentials,
and command output SHALL be excluded. SHA-256 of those bytes SHALL be the
`executionPlanId`.

The helper SHALL derive a separate allowlisted public payload using schema
`toolkit-installation-public-payload/v1` directly from the unhashed execution
payload. It SHALL exclude the local target root, raw transports, temporary
paths, execution-only state, and both digest fields. SHA-256 of its RFC 8785
bytes SHALL be `publicPlanId`. A `toolkit-installation-plan/v1` envelope SHALL
then carry the two payloads and their two identities; neither identity is an
input to either digest.

Repository-relative paths SHALL be NFC-normalized UTF-8 POSIX paths. Local
roots SHALL use one documented canonical file-URL form. Unpaired Unicode,
normalization collisions, case-fold collisions on either participating
filesystem, alternate separators, and ambiguous filesystem equivalence SHALL
be rejected rather than normalized silently. Apply SHALL compare both
identities and the exact resolved runtime target root. Only the public payload
and `publicPlanId` MAY be committed in installed state or source evidence.

#### Scenario: Equivalent assessment is repeated
- **WHEN** the same source, target, classifier result, prerequisites, operations, and validation are serialized again
- **THEN** both canonical plan identities are byte-for-byte reproducible

#### Scenario: Sensitive execution identity is present
- **WHEN** the execution plan contains a local absolute root or other execution-private field
- **THEN** approval may display that field to the owner but installed state and durable source evidence contain only the redacted public projection and its `publicPlanId`

#### Scenario: Digest envelope is constructed
- **WHEN** execution and public plan identities are computed
- **THEN** each digest covers only its canonical unhashed payload and the completed envelope cannot feed either identity back into its own input

### Requirement: Apply requires exact approval and unchanged clean state
Installation SHALL require exact Direction naming the target, source commit,
both plan identities, complete tracked and ignored writes, npm registry/network
effect and observation limitation, owner-confirmed durable target identity,
selected OpenSpec tool IDs and destinations, callback-free Git procedure,
validation, recovery boundary, and checkpoint.
Project-owned OpenSpec initialization SHALL be a separately named opt-in effect
in that Direction; approval of kit files alone SHALL NOT authorize it.

Immediately before writing, apply SHALL recompute the complete assessment and
verify the canonical roots, repository identities, commits, trees, clean
statuses, classifier version and results, prerequisites, operations, registry
origins, validation, and both plan identities. Any drift SHALL invalidate the
Direction and require new read-only assessment.

Direction SHALL NOT authorize upgrade, legacy replacement, product changes,
destructive recovery, release, push, publication, deployment, or an unlisted
path.

#### Scenario: Exact approved state remains unchanged
- **WHEN** the owner approves every named effect and the recomputed execution and public plans still match
- **THEN** apply may perform only the approved operations and validations

#### Scenario: Any bound input changes
- **WHEN** a source or target identity, commit, tree, status, classifier match, prerequisite, operation, registry origin, validation, or plan identity differs
- **THEN** apply refuses before writing and returns a new read-only assessment

#### Scenario: OpenSpec initialization was not approved
- **WHEN** kit installation is approved without the separately named project-owned initialization effect
- **THEN** apply installs no `openspec/` state or upstream `openspec-*` skill and reports that the installed lifecycle proof remains blocked

### Requirement: Installation uses only the declared payload and composed upstream output
The installer SHALL treat `.openspec-kit/distribution.txt` as the exact
human-written payload boundary and derive its concrete files from tracked
regular files in the clean source commit. It SHALL install only those files,
the exact canonical managed `AGENTS.md` block, ignored project-private runtime
state, and separately approved upstream OpenSpec initialization output.

The installer SHALL reject source self-installation, links, untracked payload
content, path traversal, case collisions, unsupported path types, and any
resolved source or target path outside its canonical root. It SHALL NOT copy
source `openspec/`, roadmaps, root documentation, `.codex/skills`, maintenance
tests or records, or product-package content.

Upstream initialization SHALL be generated first through the pinned private
OpenSpec runtime's interactive `init` selector in an isolated staging
projection. A version-bound adapter SHALL invoke the actual exported 1.8.0
`InitCommand`, capture the interactive selection method's exact returned IDs
in memory, and bind its reviewed export/method shape, pinned tool metadata,
explicit `core` profile, explicit `both` delivery mode, shared-root
reconciliation, markers, and generated paths. Any adapter-contract change
SHALL fail closed.

Assessment SHALL reject an empty or unreturned ID, global-only destination,
unapproved user-configuration effect, or tool without a proved repository-
local discovery and private-runtime routing contract. It SHALL compose every
recognized executable bare `openspec` token in generated UTF-8 skills and
commands to `node .openspec-kit/bin/openspec.mjs`, bind exact before/after
hashes, reject ambiguous or remaining bare invocations, project the nine
source-canonical `osgk-*` skills into each qualified repository skill root,
and bind the exact deduplicated output.

Immediately before approval-bound target writes, apply SHALL rebuild the owned
pre-initialization governance projection, replay
`init --tools <comma-separated IDs> --profile core --no-animation` there under
the contained `delivery=both` configuration, apply the identical command
composition, and compare every byte and operation with the approved plan. The
upstream process SHALL never receive the real target path or target-write
authority. Only the contained helper SHALL copy approved regular bytes. It
SHALL compare all nine `osgk-*` hashes and reject any overwrite, removal,
unsupported selection, selection drift, target drift, or unexpected output
before the first target write.

#### Scenario: Source payload and upstream output are safe
- **WHEN** the exact source tree contains the declared regular-file payload and staged upstream initialization produces only enumerated compatible output
- **THEN** the plan lists every approved destination and distinguishes kit-owned custom files, OSGK-composed upstream-derived integration, and project-owned initialization files

#### Scenario: A path or upstream output is unsafe
- **WHEN** a source path escapes, collides, is untracked or linked, or upstream initialization would change a custom skill or unlisted path
- **THEN** assessment or apply refuses without copying or overwriting that path

#### Scenario: Interactive selection is replayed exactly
- **WHEN** the owner selects supported coding agents through the pinned OpenSpec installer and approves the resulting plan
- **THEN** the adapter records the exact returned IDs and apply reproduces the approved composed bytes in a new owned projection, writes one verified `osgk-*` copy per deduplicated qualified skill root through the helper, and refuses any divergence before target mutation

#### Scenario: Selected tool would escape project containment
- **WHEN** the visual selector returns a global-only tool, a tool requiring unapproved user configuration, or a tool whose repository discovery or private routing is unproved
- **THEN** assessment explains the unsupported contained-install selection and requests a new selection without producing an approval-eligible plan

### Requirement: A valid installation can add coding-agent integrations
`osgk-toolkit-sync` SHALL let an owner reopen the pinned OpenSpec interactive
tool selector for a valid `current-installation`. Assessment SHALL validate the
successful installed state, managed block, source and OpenSpec versions,
recorded tool IDs, and all existing OSGK and upstream integrations before
creating an owned temporary projection. It SHALL also require a clean target
worktree and index and an exact clean trusted source checkout at the canonical
source identity and commit recorded by installed state. OSGK bytes SHALL be
derived only from that checkout.

The proposed selection SHALL be the union of recorded and newly selected tool
IDs. Omission SHALL NOT remove a prior integration. Assessment SHALL permit
only previously absent, collision-free, qualified repository-local
destinations; deduplicate shared roots; preserve every existing integration;
bind the expanded selected set and exact operations in both plan identities;
and require exact owner approval. Apply SHALL rebuild and verify the projection
and write only the approved new integration and installed-state paths.

This route SHALL NOT refresh an existing integration, change the kit or
OpenSpec version, remove an integration, repair drift, migrate legacy state,
modify product files, or bypass upgrade. Missing or mismatched trusted source,
target dirt, destination collision, or any other invalid state SHALL write
nothing and route to upgrade assessment.

#### Scenario: Owner adds another coding agent
- **WHEN** a valid current installation selects one or more additional supported coding agents and the owner approves the unchanged additive plan
- **THEN** the new agent locations receive the pinned upstream and `osgk-*` skills, shared roots are written once, prior integrations remain unchanged, and installed state records the expanded tool set last

#### Scenario: Owner omits a previously configured agent
- **WHEN** the interactive selection does not include a recorded tool ID
- **THEN** the additive plan retains that prior tool ID and performs no removal

#### Scenario: Current installation is invalid
- **WHEN** trusted source, target cleanliness, installed state, a managed file, pinned version, destination, or recorded integration has drifted or cannot be proved current
- **THEN** tool configuration refuses without writing and routes to the judgment-led upgrade assessment

### Requirement: Runtime and OpenSpec effects remain project-private
The payload SHALL contain an exact `@fission-ai/openspec` 1.8.0 dependency and
lock under `.openspec-kit/runtime/`. Installation SHALL require Node.js
20.19.0 or newer, npm, and Git. It SHALL run npm with the approved lock,
registry origins, integrity data, lifecycle scripts disabled, audit and funding
requests disabled, and project-private ignored home, cache, and configuration
paths.

The private launcher SHALL set `OPENSPEC_TELEMETRY=0`,
`OPENSPEC_NO_UPDATE_CHECK=1`, and `DO_NOT_TRACK=1`, and redirect HOME,
USERPROFILE, XDG, npm configuration, and npm cache effects into ignored paths
below `.openspec-kit/runtime/` before invoking the pinned package entry point.
It SHALL NOT inherit credential-bearing npm configuration into approval output
or installed provenance.

Installation SHALL NOT bundle Node, modify product packages, install OpenSpec
globally, write the user's normal home/configuration, send telemetry, perform
an update check, or configure or request an origin not listed in the approved
effect. The helper SHALL reject non-HTTPS lock URLs and declared resolved URLs
outside the allowlist before invoking npm. Where the active platform cannot
enforce or observe process-level egress, evidence SHALL say so and SHALL NOT
claim that configured-origin controls prove every actual connection
destination.

Every npm and OpenSpec child SHALL start from a documented environment
allowlist. The helper SHALL remove inherited npm, token, authentication,
credential-helper, certificate, and proxy settings; use explicit empty
user/global npm configuration; set private prefix, cache, HOME, USERPROFILE,
XDG, TMPDIR, TMP, and TEMP paths; and reject any required proxy or credential
instead of using it silently. Source preparation and target runtime installation
SHALL be separate approved effects even when they name the same lock origins.

The managed root instruction block SHALL document the private launcher and
ownership boundary but SHALL NOT be treated as a command interceptor. Custom
`osgk-*` skills SHALL invoke that launcher explicitly. Every copied upstream-
derived skill or command SHALL contain only the reviewed deterministic
composition of pinned generated bytes whose executable bare `openspec` tokens
were replaced by `node .openspec-kit/bin/openspec.mjs` with the remaining
arguments unchanged. The installer SHALL reject ambiguous or remaining bare
invocations and record those files as OSGK-composed upstream-derived
integration rather than pristine upstream-owned content.

#### Scenario: Private runtime is installed and invoked
- **WHEN** the supported prerequisites and approved registry artifacts are available
- **THEN** the private launcher reports OpenSpec 1.8.0 and all runtime state remains within the approved tracked or ignored kit paths

#### Scenario: Runtime containment or network validation fails
- **WHEN** a prerequisite, integrity check, registry origin, environment containment check, or private invocation fails
- **THEN** installation records no successful state or checkpoint and reports the exact completed, failed, and remaining operations

#### Scenario: Actual egress cannot be fully enforced
- **WHEN** the platform can constrain configured and lock-declared origins but cannot prove every process-level connection or redirect destination
- **THEN** the plan discloses that limitation before approval and evidence reports only the boundary actually observed

#### Scenario: Upstream skill invokes OpenSpec
- **WHEN** an installed upstream `openspec-*` skill directs a bare `openspec` command
- **THEN** the copied composed workflow invokes the pinned project-private launcher directly without depending on agent interpretation of root instructions

### Requirement: Preservation proof is exact, bounded, and privacy-safe
The real installation target SHALL be clean before assessment and before
apply. Preservation proof SHALL use the target commit and Git tree, clean
status, exact operation allowlist, before/after Git object identity for tracked
files outside approved operations, scoped diff, and exact staging inspection.
It SHALL NOT read or hash finance data or other product contents merely to
claim preservation.

Before staging or checkpointing, the plan SHALL bind applicable repository
attributes and local Git configuration and select a callback-free Git
procedure. It SHALL set `GIT_CONFIG_NOSYSTEM`, an owned empty global Git
configuration, `GIT_ATTR_NOSYSTEM`, and an owned empty global attributes file;
reject local include directives and inspect repository and `.git/info`
attributes applicable to planned paths; disable hooks through an owned empty
hooks path, signing, pagers, editors, automatic maintenance and filesystem
monitors; reject any clean/process filter, text/EOL transform,
`working-tree-encoding`, `ident`, or other attribute that can transform a
planned path; stage only exact paths; and verify index blob identities against
planned bytes without filters. The checkpoint SHALL use that unchanged
contained configuration and SHALL verify its parent, tree, paths, and absence
of unexpected post-commit mutation. Global Git configuration and credential
helpers SHALL neither authorize nor participate in a network operation.

For an allowlisted existing project-owned instruction file, assessment MAY
read that governance surface and bind its Git blob ID plus the exact generated
post-append hash. Any dirty target, untracked target content, delivered-skill
collision, current/legacy marker, or unprovable ownership SHALL block this
clean-install route.

#### Scenario: Clean target receives the exact plan
- **WHEN** apply and validation finish successfully
- **THEN** every tracked path outside approved operations retains its original Git object identity, the scoped diff contains only approved paths, and only those paths are staged

#### Scenario: Privacy-safe proof cannot establish preservation
- **WHEN** target dirt, untracked content, collision, or an unexpected diff prevents bounded Git proof
- **THEN** installation stops without scanning product contents or weakening the preservation claim

#### Scenario: Git callback or transformation can affect the checkpoint
- **WHEN** a hook, signing rule, filter, attribute, filesystem monitor, maintenance action, or other callback cannot be disabled or proved irrelevant to every planned path
- **THEN** staging and checkpointing stop before invoking the callback and the plan reports its stable key and reason without sensitive configuration values or finance product-content reads

### Requirement: Successful state is public, minimal, and written last
After every approved operation and validation passes, the helper SHALL write
`.openspec-kit/install-state.json` last. It SHALL contain only a schema and
success result; canonical source and target repository identities and commits;
`publicPlanId`; OpenSpec package and version; selector-adapter identity; profile
and delivery mode; payload roots; custom and upstream-derived skill sets;
normalized selected OpenSpec tool IDs and qualification results; deduplicated
repository skill roots; managed-block identity; project-owned OpenSpec
initialization result; approved configured registry origins and egress-
observation limitation; validation summary; and timestamp.

Installed state SHALL contain no local absolute path, raw remote, credential,
private execution field, product-content hash, per-file ownership inventory,
compatibility promise, or authority claim. The helper SHALL then report exact
checkpoint candidates but SHALL NOT stage, commit, push, or publish.

#### Scenario: Installation validates successfully
- **WHEN** the payload, runtime, upstream composition, preservation, links, plan identities, and diff scope all pass
- **THEN** successful public provenance is written last and the governing skill may stage and checkpoint only the exact approved target paths

#### Scenario: Apply fails after writing
- **WHEN** any mutation or validation fails before successful state and checkpoint
- **THEN** the helper reports every known changed and ignored generated path, completed and failed operation, missing successful state, and exact recovery options without automatic destructive cleanup or fabricated success

### Requirement: Source and target checkpoints form one recoverable linked proof
Change Execute SHALL finish and finalize an immutable source implementation
checkpoint before target assessment depends on it. Target assessment and apply
SHALL name that source checkpoint. After approved installation, the target
repository SHALL receive an explicit-path local checkpoint, and the resumed
source Execute run SHALL record the source checkpoint, target baseline, target
checkpoint, public plan identity, and observed result in a linked successor
evidence checkpoint before automatic Change Review.

If pre-acceptance source review exposes a defect that invalidates the target,
the correction SHALL use a new immutable source checkpoint. Reuse of the
installed target SHALL require separate exact Direction to revert the known
installation checkpoint and remove only verified ignored runtime paths, prove
return to the original clean target baseline, reassess, and reinstall. It SHALL
NOT use the general upgrade route implicitly or amend a source commit on which
the target depends.

#### Scenario: Target depends on finalized source
- **WHEN** the target installation begins
- **THEN** its plan and checkpoint name an immutable finalized source checkpoint and the later source evidence names the linked target result

#### Scenario: Source correction invalidates installed proof
- **WHEN** review finds a source defect whose claim or behavior affects the installed target
- **THEN** execution stops for exact target recovery authority and either proves a clean reinstall from a new source checkpoint or records the target evidence as invalid without destructive action

### Requirement: Real finance installation proves the complete installed lifecycle
Execution SHALL use the owner-selected private `Domestic0641/finance`
repository at qualified clean `main` commit
`45a7cca9c465b22f9cb423b652f9b215d9759edf`. It SHALL preserve its project
tree outside approved operations, install the nine `osgk-*` skills and private
runtime, create the approved managed block and project-owned OpenSpec
integration for the owner-selected qualified coding agents, prove discovery
and private invocation across distinct selected integration modes, and use one
selected agent to perform one small genuine governed change through automatic
Plan Review, Execute, and Change Review.

After installation, the supporting workflow SHALL stop until the owner selects
and authorizes one legitimate finance outcome as a separate target lifecycle.
Installed Change Initiate SHALL qualify that outcome and its planning scope;
installed Change Execute SHALL later require its own stable plan and exact
implementation authority. Source installation Direction SHALL NOT authorize
the example outcome, target planning, product mutation, or lifecycle
checkpoint. If no suitable outcome is authorized, installation remains
observable but the required lifecycle evidence remains incomplete and is
reported as a stop or limitation.

Evidence SHALL report that CI, root agent instructions, OpenSpec state, and
package metadata were absent at qualification and SHALL NOT claim preservation
of those absent surfaces. The lifecycle proof SHALL not infer human acceptance,
completion, push, or publication. Temporary tests and historical canaries MAY
prove deterministic failure behavior but SHALL NOT replace the real target.

#### Scenario: Finance installation and lifecycle succeed
- **WHEN** the owner approves the unchanged target plan and every installation and lifecycle validation passes
- **THEN** exact target paths are checkpointed, both `osgk-*` and upstream-derived skills are discovered and invoke the private runtime across the selected integration modes, and the governed example records the complete automatic review route without changing finance work outside its authorized scope

#### Scenario: Acceptance limitations are reported
- **WHEN** evidence summarizes preservation and usability
- **THEN** it distinguishes present tracked-tree proof from absent-surface limitations, automated lifecycle evidence from later human acceptance, and the real target from deterministic fixtures or canaries

#### Scenario: Finance outcome is not independently authorized
- **WHEN** installation succeeds but the owner has not selected and authorized one target outcome through the installed lifecycle
- **THEN** execution performs no example planning or implementation and reports Automated Evidence 4 and source delivery as incomplete without fabricating authority
