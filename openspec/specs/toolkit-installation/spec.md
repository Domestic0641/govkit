# toolkit-installation Specification

## Purpose
Define a safe, approval-bound way to install one exact Governance Kit release and its supported OpenSpec integration into a demonstrably clean Git project.
## Requirements
### Requirement: Installation begins with an exact trusted source and read-only target assessment
The kit SHALL provide one documented source-clone prompt and an
`osgk-toolkit-sync` supporting skill. Assessment SHALL require a clean source
checkout whose sanitized canonical repository identity is exactly
`Domestic0641/openspec-governance-kit`, bind its commit and tree, and inspect
one distinct owner-selected target Git repository without writing either Git
repository.

Source and target SHALL use one canonical GitHub identity parser. It SHALL
accept only credential-free HTTPS, GitHub's literal `git@` scp form, or
`ssh://git@github.com/` with literal `git`, default transport, and no password,
query, fragment, alias, or nondefault port. The source role SHALL require the
exact trusted identity. The target role SHALL fail closed on ambiguous remotes
and require owner confirmation of the sanitized identity permitted in installed
state and durable source evidence. Raw transports and local roots SHALL remain
execution-private.

The skill SHALL remain prompt-driven with `Phase: None`. Selection,
assessment, repository state, and invocation SHALL NOT grant global package
installation, target installation, OpenSpec setup, staging, checkpoint,
recovery, upgrade, push, or publication authority. Before assessment uses a
supported-generation canary, it SHALL separately present and obtain exact
Direction for the owned temporary root and creation marker, isolated OpenSpec
and agent homes, selected contract, no-update and telemetry environment,
expected generated paths, validation, cleanup identity, and failure output.
The helper SHALL create that root atomically with an unpredictable name under
an owned temporary parent, record its filesystem identity, avoid link-following
cleanup, and refuse cleanup if the root identity or type changes. That contained
effect SHALL write neither Git repository, remove only the unchanged root it
created, and stop on cleanup uncertainty.

#### Scenario: Trusted source and target are assessed
- **WHEN** an owner invokes installation from the canonical clean source checkout and names one distinct target Git repository
- **THEN** assessment reports the sanitized exact source-bound target plan, writes neither Git repository, and requests no authority broader than the listed later effects

#### Scenario: Canary cleanup identity changes
- **WHEN** the approved temporary root becomes a link, changes filesystem identity or type, or cannot be verified without following a link
- **THEN** cleanup stops without recursive deletion and reports the retained path and uncertainty

#### Scenario: Repository identity is unsafe or ambiguous
- **WHEN** a source or target remote contains sensitive transport data, cannot reduce to one permitted identity, conflicts across selected remotes, or the source resolves to another repository
- **THEN** assessment fails closed without displaying, hashing, or persisting the sensitive transport or local root and without planning target writes

### Requirement: One versioned classifier contract authorizes clean installation
Assessment SHALL consume one repository-owned `governance-fingerprint/v1`
data contract shared unchanged by production and tests. The contract SHALL
define allowlisted paths, stable predicate IDs, exact evidence types and values,
exclusions, direct and correlated rules, conflict precedence, malformed
outcomes, and expected class and reason codes.

Assessment SHALL inspect only allowlisted governance entry points and stable
Git metadata and assign exactly one class: `clean-install`,
`current-installation`, `recognized-legacy`, `damaged-or-partial`, or
`ambiguous`. Unsafe paths or conflicting ownership SHALL become `ambiguous`;
incomplete current or legacy identity SHALL become `damaged-or-partial`; one
valid current identity SHALL become `current-installation`; one direct legacy
rule or complete multi-category correlation SHALL become `recognized-legacy`;
and only a clean Git target with no blocking evidence or collision SHALL become
`clean-install`. Unknown combinations SHALL become `ambiguous`.

Scanning SHALL exclude Git internals, dependencies, caches, generated evidence,
product data, nested fixtures, and ordinary ignored transient content. Ignored
content SHALL block only when its path overlaps a planned or governance-owned
root or can affect Git/OpenSpec configuration, callbacks, or installation
behavior; otherwise assessment SHALL neither inspect its contents nor treat it
as target dirt. Every blocking match SHALL report its stable predicate ID,
allowlisted path, evidence type, and effect without reporting product contents. Only `clean-install` is installation-
eligible; every other class SHALL remain read-only and route to upgrade or an
owner decision.

#### Scenario: Classifier corpus determines the result
- **WHEN** assessment evaluates a target against `governance-fingerprint/v1`
- **THEN** production and table-driven tests produce the same class and ordered reason codes from the same predicate definitions

#### Scenario: Evidence is unknown, conflicting, malformed, or non-clean
- **WHEN** observed governance cannot satisfy one exact clean rule or presents current, legacy, partial, malformed, or conflicting ownership evidence
- **THEN** assessment returns the defined non-clean class, makes no target change, and reports the separately governed upgrade handoff

#### Scenario: Ignored transient content is classified consistently
- **WHEN** ignored content is outside every planned and governance-owned root and cannot affect Git/OpenSpec configuration, callbacks, or installation behavior
- **THEN** assessment does not inspect its contents or treat it as target dirt, while any ignored overlap blocks with a stable reason

#### Scenario: Non-clean target receives a privacy-bounded upgrade handoff
- **WHEN** installation is refused for non-clean governance
- **THEN** the handoff requires content-free repository metadata inventory first, explicit read approval before repository-wide text search or candidate-content inspection, agent judgment for every plausible candidate, and exact owner approval before any upgrade write

### Requirement: Canonical plans bind execution without committing private identity
Assessment SHALL emit an unhashed execution payload using schema
`toolkit-installation-execution-payload/v1`. It SHALL contain sanitized source
and target repository identities and commits, source and target trees, the
normalized local target root, target branch and clean status, classifier
version and ordered matches, exact payload and managed-block operations,
required OpenSpec version and compatibility revision, preflight result, the
approved canary validation summary and cleanup status, exact clean-source
`selectedTools` IDs and qualified deduplicated repository roots, project-owned
OpenSpec setup effects, validation, callback-neutral Git inputs, recovery
choices, and one UTC `assessedAt` value fixed before owner approval. The same
`assessedAt` value SHALL be the installed-state timestamp; apply SHALL NOT
create a later time-dependent target byte.

Canonical encoding SHALL use RFC 8785 JSON Canonicalization Scheme UTF-8 bytes.
Set-like arrays SHALL sort by stable ID or NFC-normalized repository-relative
POSIX path; ordered operations SHALL retain execution order. Volatile process
facts, temporary paths, raw remotes, credentials, command output, and digest
fields SHALL be excluded. SHA-256 of those bytes SHALL be `executionPlanId`.

The helper SHALL derive a separate allowlisted
`toolkit-installation-public-payload/v1` directly from the unhashed execution
payload. It SHALL include the same `assessedAt` value and exclude local roots,
raw transports, temporary paths, execution-only state, global-install command
output, and both digest fields.
SHA-256 of its RFC 8785 bytes SHALL be `publicPlanId`. A
`toolkit-installation-plan/v1` envelope SHALL then carry both payloads and
identities; neither identity SHALL feed either digest.

Repository-relative paths SHALL be NFC-normalized UTF-8 POSIX paths. Local
roots SHALL use one documented canonical file-URL form. Unpaired Unicode,
normalization collisions, case-fold collisions on either participating
filesystem, alternate separators, and ambiguous filesystem equivalence SHALL
be rejected. Apply SHALL compare both identities and the exact resolved runtime
target worktree root. The execution payload SHALL bind the unchanged primary
checkout root, dedicated worktree root, common Git directory, exact new branch
`codex/toolkit-installation`, and worktree-registration operation. Only the
public payload and `publicPlanId` MAY be committed.

#### Scenario: Equivalent assessment is repeated
- **WHEN** the same source, target, classifier result, operations, runtime contract, selected tools, and validation are serialized again
- **THEN** both canonical plan identities are byte-for-byte reproducible

#### Scenario: Apply occurs after assessment
- **WHEN** approved installation runs later than assessment with every bound input unchanged
- **THEN** target bytes retain the approved `assessedAt` value and no apply-time clock value changes either plan identity or installed-state bytes

#### Scenario: Sensitive execution identity is present
- **WHEN** the execution plan contains a local root or another execution-private field
- **THEN** approval may display it to the owner but installed state and durable source evidence contain only the allowlisted public projection and `publicPlanId`

#### Scenario: Digest envelope is constructed
- **WHEN** execution and public identities are computed
- **THEN** each digest covers only its canonical unhashed payload and the completed envelope cannot feed either identity back into its own input

### Requirement: Runtime admission uses the accepted exact global prerequisite
Before any governed OpenSpec mutation, installation SHALL invoke
`.openspec-kit/bin/openspec-preflight.mjs` and require the globally resolved
CLI to report exact version 1.8.0 and pass the accepted command and structured-
output contracts. Missing, shadowed, unverifiable, older, newer, or contract-
incompatible runtime state SHALL stop before governed OpenSpec mutation and
report all known executable, detected-version, required-version, failed-
contract, and rerun facts.

When the exact prerequisite is unavailable, the supporting workflow SHALL
report one official rerunnable command to install exact
`@fission-ai/openspec@1.8.0` globally plus every known path, version, contract,
and rerun fact, then return control without invoking npm, contacting a registry,
or changing package, network, credential/proxy, cache, prefix, executable, or
other user-global state. The owner SHALL establish that prerequisite through
separately governed environment administration. A later Toolkit Sync invocation
SHALL rerun complete preflight; external package-manager success SHALL NOT
substitute for runtime admission or enter either target plan identity. The
installer SHALL NOT use OpenSpec self-update, add a private launcher or bundled
runtime, modify a product package, rewrite generated commands, or configure a
machine-wide default store.

#### Scenario: Exact global prerequisite is already available
- **WHEN** the resolved OpenSpec CLI is exact and every required contract passes
- **THEN** installation records the accepted preflight result and continues through its remaining authority and safety gates without package mutation

#### Scenario: Global prerequisite needs external administration
- **WHEN** preflight reports a missing or incompatible runtime
- **THEN** the workflow reports the official exact-version command and known facts and returns control without package, network, or user-global mutation

#### Scenario: External package installation does not prove admission
- **WHEN** the owner later retries after separately administering the global prerequisite
- **THEN** the workflow runs a fresh preflight and continues only if path, version, Doctor health, schema, templates, and required contracts pass

### Requirement: Apply requires exact approval and unchanged clean state
Target mutation SHALL require exact Direction naming the target, source commit,
both plan identities, every tracked and untracked target write, exact clean-
source `selectedTools` IDs and destinations, project-owned OpenSpec setup,
runtime preflight result,
callback-free Git procedure, validation, durable target-identity disclosure,
recovery boundary, and checkpoint. External administration of a missing global
prerequisite SHALL remain outside Toolkit Sync and SHALL NOT grant target write
authority.

Immediately before writing, apply SHALL recompute the assessment and verify
canonical roots, repository identities, commits, trees, clean statuses,
classifier contract and result, operations, runtime contract, selected tools,
qualified roots, validation, and both plan identities. Any drift SHALL
invalidate target Direction and require a new read-only assessment.

Apply SHALL create `/home/ubuntu/Dev/finance-codex-toolkit-installation` as one
linked Git worktree on new branch `codex/toolkit-installation` from the exact
qualified baseline. An existing path, branch, worktree registration, locked or
prunable entry, changed primary checkout, or common-directory mismatch SHALL
refuse before payload writes. Every installation write and checkpoint command
SHALL run in that worktree. The primary checkout SHALL retain its branch, HEAD,
index, status, and bytes.

Direction SHALL NOT authorize upgrade, legacy replacement, product change,
integration removal, destructive recovery, release, push, publication,
deployment, or an unlisted path.

#### Scenario: Exact approved state remains unchanged
- **WHEN** the owner approves every named target effect and the recomputed plans still match
- **THEN** apply may perform only the approved operations and validations

#### Scenario: Any bound input changes
- **WHEN** a source or target identity, commit, tree, status, classifier result, operation, runtime contract, selected tool, destination, validation, or plan identity differs
- **THEN** apply refuses before writing and returns a new read-only assessment

#### Scenario: Isolated worktree cannot be created exactly
- **WHEN** the approved worktree path, branch, registration, common Git directory, primary checkout state, or baseline differs from the plan
- **THEN** apply refuses before payload writes and leaves the primary checkout unchanged

#### Scenario: Installation runs in the approved worktree
- **WHEN** the exact absent path and branch are created from the unchanged qualified baseline
- **THEN** all installation and checkpoint mutations occur only in the linked worktree while the primary checkout retains its branch, HEAD, index, status, and bytes

### Requirement: Installation uses the namespace payload and supported generated integration
The installer SHALL treat `.openspec-kit/distribution.txt` as the exact
human-written payload boundary and derive concrete payload files from tracked
regular files in the clean source commit. It SHALL install only `.openspec-kit/`,
the nine source-canonical `.agents/skills/osgk-*/` workflows projected into
approved qualified roots, the canonical managed `AGENTS.md` block, minimal
installed state, and project-owned OpenSpec setup produced through the accepted
supported integration contract.

The installer SHALL reject source self-installation, links, untracked payload
content, path traversal, case collisions, unsupported path types, and any path
outside a canonical root. It SHALL NOT copy source `openspec/`, roadmaps, root
source documentation, generated source `.agents/skills/openspec-*`, tests,
maintenance records, or product-package content.

After the separate contained canary effect is approved, the helper MAY run
supported OpenSpec setup in the exact owned temporary root solely to validate
the contract-selected roots, generated shape, preservation behavior, and
operation plan. It SHALL use isolated OpenSpec and agent homes, disable update
checks and telemetry, record exact generated paths, write neither Git
repository, copy no canary file into the target, and clean only proved owned
paths. After exact target approval, apply SHALL run supported OpenSpec
`init` or `update` directly in the unchanged target with the accepted custom,
skills-only generation configuration and the exact clean-source
`selectedTools` IDs. It SHALL
isolate `XDG_CONFIG_HOME` and every applicable agent home/configuration root,
including `CODEX_HOME`, verify normal user OpenSpec and agent files remain
unchanged, and preserve generated `openspec-*` workflow commands and
permissions without rewriting or forking them.

The selected tools SHALL equal the exact `selectedTools` list in the clean
trusted source compatibility contract—currently Codex—and SHALL be bound in
both plan identities. Every selected tool SHALL already be behaviorally
supported through real repository-local discovery and public fresh-session
trials. Changing the selected subset requires a separately governed source
contract change before source-ready finalization; assessment SHALL NOT choose
from `supportedTools`. Unknown, empty, global-only, or unqualified tools SHALL
fail closed. The installer SHALL project all nine canonical `osgk-*`
skills into each approved repository-local selected-tool root, deduplicate
shared roots, compare every projected hash, and refuse any overwrite of an
unrelated or project-owned path.

#### Scenario: Source payload and generated integration are safe
- **WHEN** the exact source payload is regular and supported target setup produces only the approved selected-tool paths
- **THEN** target state contains unchanged generated `openspec-*` workflows and one verified projection of every `osgk-*` skill per deduplicated qualified root

#### Scenario: Generated setup or a path is unsafe
- **WHEN** setup needs a global-only or unqualified tool, generated shape drifts, user-global state changes, a source path escapes or links, or a destination collides
- **THEN** installation stops, records exact completed and remaining effects, and does not report success or weaken the approved boundary

#### Scenario: Shared selected-tool root is deduplicated
- **WHEN** more than one contract-selected tool resolves to the same qualified repository-local skill root
- **THEN** the installer writes and verifies one OSGK projection at that root

### Requirement: Preservation proof is exact, bounded, and privacy-safe
The target SHALL be clean before assessment and apply. Preservation proof SHALL
use target commit and tree, clean status, exact operation allowlist,
before/after Git object identity for tracked files outside approved operations,
scoped diff, and exact staging inspection. It SHALL NOT read or hash Finance
data or other product contents merely to claim preservation.

The proof SHALL separately bind the primary checkout and linked worktree. It
SHALL record the approved worktree/branch registration in the common Git
directory, prove the primary checkout remains unchanged, and treat only the
dedicated worktree as the installation worktree. The installed lifecycle SHALL
continue there. Installation SHALL NOT remove, prune, unlock, relocate, or
delete the worktree or branch without later exact authority.

From the first source or target Git invocation through staging and
checkpointing, the helper SHALL use one contained Git environment. It SHALL
clear inherited Git override variables; set `GIT_CONFIG_NOSYSTEM`, owned empty
global Git configuration, `GIT_ATTR_NOSYSTEM`, and owned empty global
attributes; reject local includes and replacement/graft mechanisms; disable
hooks, signing, pagers, editors, automatic maintenance, and filesystem
monitors; reject clean/process filters, text/EOL transforms,
`working-tree-encoding`, `ident`, and other transformations; use bounded
plumbing for identity evidence; stage exact paths; and verify index blobs
against planned bytes. The checkpoint SHALL use the same
contained configuration and verify parent, tree, path set, and absence of
post-commit mutation.

An allowlisted existing project instruction file MAY be read and bound by Git
blob plus generated post-append hash. Target dirt, untracked content,
collisions, current/legacy markers, or unprovable ownership SHALL block the
clean-install route.

#### Scenario: Assessment encounters callback-capable Git configuration
- **WHEN** source or target Git configuration could invoke a filesystem monitor, hook, replacement object, include, filter, pager, editor, or other callback or evidence transformation
- **THEN** the contained environment disables or rejects it before the first affected Git command and no callback runs

#### Scenario: Clean target receives the exact plan
- **WHEN** apply and validation finish successfully
- **THEN** every tracked path outside approved operations retains its original Git object identity, the scoped diff contains only approved paths, and only those paths are staged

#### Scenario: Privacy-safe proof cannot establish preservation
- **WHEN** target dirt, untracked content, collision, transformation, or unexpected diff prevents bounded proof
- **THEN** installation stops without scanning product contents or weakening the preservation claim

### Requirement: Successful installed state is public, minimal, and written last
After every approved operation and validation passes, the helper SHALL write
`.openspec-kit/install-state.json` last. It SHALL contain only schema and
success result; canonical source and target identities and commits;
`publicPlanId`; required OpenSpec version, compatibility revision, resolved
runtime identity and preflight summary; payload roots; nine custom skill names;
exact contract-selected tool IDs and qualification results; deduplicated repository
roots; generated integration result; managed-block identity; validation
summary; and the plan-bound UTC `assessedAt` timestamp.

Installed state MAY contain the resolved local executable path as informational
preflight evidence. That path SHALL NOT be treated as a portable runtime
identity, replay input, drift condition, or later upgrade gate; every later
operation SHALL run a fresh preflight. Installed state SHALL contain no other
local absolute path, raw remote, credential, private execution field, global
package command output, product-content hash, per-file ownership inventory,
compatibility promise beyond the recorded exact contract, or authority claim. The helper SHALL report exact checkpoint
candidates but SHALL NOT stage, commit, push, or publish.

#### Scenario: Later operation resolves OpenSpec elsewhere
- **WHEN** a later use or upgrade resolves the exact compatible OpenSpec runtime at a different local executable path
- **THEN** fresh preflight decides admission and the earlier informational path does not cause drift or block the operation

#### Scenario: Installation validates successfully
- **WHEN** payload, runtime preflight, supported setup, projections, preservation, links, plan identities, and diff scope pass
- **THEN** successful public provenance is written last and the governing skill may stage and checkpoint only exact approved target paths

#### Scenario: Apply fails after writing
- **WHEN** any mutation or validation fails before successful state and checkpoint
- **THEN** the helper reports every known changed path, completed and failed operation, missing successful state, and exact recovery choices without automatic destructive cleanup or fabricated success

### Requirement: Source and target checkpoints form one recoverable linked proof
Change Execute SHALL finalize an immutable source implementation checkpoint
before target assessment depends on it. Target assessment and apply SHALL name
that source checkpoint. After approved installation, the target SHALL receive
an explicit-path local checkpoint, and resumed source Execute SHALL record the
source checkpoint, target baseline, target checkpoint, public plan identity,
and observed result in a linked successor before automatic Change Review.

If pre-acceptance source review exposes a defect that invalidates the target,
correction SHALL use a new immutable source checkpoint. Reuse of the target
SHALL require separate exact Direction to revert the known installation
checkpoint and remove only verified installer-created untracked state, prove
return to the original clean baseline, reassess, and reinstall. It SHALL NOT
amend a source commit on which the target depends or invoke upgrade implicitly.

#### Scenario: Target depends on finalized source
- **WHEN** target installation begins
- **THEN** its plan and checkpoint name an immutable finalized source checkpoint and later source evidence names the linked target result

#### Scenario: Source correction invalidates installed proof
- **WHEN** review finds a source defect affecting the installed target
- **THEN** execution stops for exact target recovery authority and either proves a clean reinstall from a new source checkpoint or records the target evidence as invalid without destructive action

### Requirement: Real Finance installation proves the installed governance flow
Execution SHALL use private `Domestic0641/finance` at qualified clean `main`
commit `45a7cca9c465b22f9cb423b652f9b215d9759edf`. It SHALL preserve the project
tree outside approved operations and leave the primary checkout unchanged. It
SHALL create and use only the approved isolated Codex worktree and branch,
install the namespace payload and managed
block, complete supported project-owned OpenSpec setup for the exact contract-
selected tools, prove exact global runtime admission and discovery of generated
`openspec-*` plus projected `osgk-*` skills, and use one selected agent to
perform one small genuine governed change through automatic Plan Review,
Execute, and Change Review.

After installation, the supporting workflow SHALL stop until the owner selects
and authorizes one legitimate Finance outcome as a separate target lifecycle.
Installed Change Initiate SHALL qualify planning scope; installed Change
Execute SHALL later require stable Plan Review and exact implementation
Direction. Installation authority SHALL NOT authorize the example outcome,
product mutation, acceptance, completion, push, or publication. Without that
independent authority, installation remains observable but the required
lifecycle evidence and source delivery remain incomplete.

Evidence SHALL report that CI, root instructions, OpenSpec state, and package
metadata were absent at qualification and SHALL NOT claim preservation of
absent surfaces. Fixtures and historical canaries SHALL NOT replace the real
target.

#### Scenario: Finance installation and lifecycle succeed
- **WHEN** the owner approves the unchanged installation plan and later independently authorizes one qualified Finance lifecycle
- **THEN** exact installation paths are checkpointed, the accepted global runtime and both workflow namespaces are usable, and the genuine change records the automatic review route without changing Finance work outside its authorization

#### Scenario: Finance outcome is not independently authorized
- **WHEN** installation succeeds but no separate target outcome and implementation authority exist
- **THEN** execution performs no example planning or implementation and reports the lifecycle evidence and source delivery as incomplete

#### Scenario: Acceptance limitations are reported
- **WHEN** evidence summarizes preservation and usability
- **THEN** it distinguishes present tracked-tree proof from absent-surface limitations, automated lifecycle evidence from later human acceptance, and the real target from deterministic fixtures or canaries
