# toolkit-installation Specification

## Purpose
Define a safe, approval-bound way to install one exact Governance Kit release and its supported OpenSpec integration into a demonstrably clean Git project.
## Requirements
### Requirement: Installation begins with an exact trusted source and read-only target assessment
The kit SHALL provide one repository-root interactive bootstrap utility and
documented command-first quickstart paths. Assessment SHALL run from either a
qualified direct clean checkout or a complete bounded temporary Git repository
acquired under the private-release-acquisition contract. It SHALL verify the
sanitized canonical identity `Domestic0641/openspec-governance-kit`, bind the
exact incoming commit and tree, require every predecessor object named by the
supported release-evidence graph,
and inspect one distinct owner-selected target Git repository without writing
either Git repository. The utility SHALL reject a dirty, shallow or incomplete,
partial/promisor, wrong-identity, submodule-bearing, callback-unsafe,
source-equals-target, or unsafely nested source before target inspection.
Missing predecessor objects SHALL stop with actionable acquisition guidance and
SHALL NOT weaken recognized-current validation. It SHALL detect
partial/promisor configuration before predecessor or tree traversal, prevent
lazy object acquisition, make no remote contact, and leave the source object
database unchanged.

Invoking the repository-root utility and naming the target SHALL authorize the
read-only Git metadata and allowlisted repository-content inspection necessary
to classify the target and produce the installation assessment/plan. It SHALL
require no second target-read approval and SHALL authorize no target mutation.

Source and target SHALL use one canonical GitHub identity parser. It SHALL
accept only credential-free HTTPS, GitHub's literal `git@` scp form, or
`ssh://git@github.com/` with literal `git`, default transport, and no password,
query, fragment, alias, or nondefault port. The source role SHALL require the
exact trusted identity. The target role SHALL accept either one safe canonical
GitHub identity under that parser or no remote. A local-only target SHALL be
identified publicly by a non-secret local-only marker plus Git object facts;
raw local roots SHALL remain execution-private. Missing target remote state
SHALL NOT be ambiguous by itself. Credentialed, unsupported, multiple, or
conflicting target remotes SHALL fail closed, and safe target identity
disclosure SHALL require owner confirmation. The utility SHALL NOT add,
remove, or change a target remote.

Selection, assessment, repository state, and invocation SHALL NOT grant global
package installation, target installation, OpenSpec setup, staging,
checkpoint, recovery, upgrade, push, publication, or product-work authority.
Before assessment uses a supported-generation canary, the utility SHALL
disclose the owned temporary root class, isolated OpenSpec and agent homes,
selected contract, no-update and telemetry environment, expected generated
paths, validation, cleanup identity, and failure behavior. Invoking the utility
SHALL authorize that bounded temporary canary without a second prompt; it
writes only its owned temporary root and neither source nor target. The engine
SHALL create the root atomically with an unpredictable name, record its
filesystem identity, avoid link-following cleanup, remove only a completely
reverified unchanged owned tree, and refuse cleanup on root or descendant
identity/type/device uncertainty.

#### Scenario: Trusted source and target are assessed
- **WHEN** an owner invokes installation through the repository-root command from a qualified direct or bounded temporary source and names one distinct clean target Git repository with one safe GitHub identity
- **THEN** assessment reports the sanitized exact source-bound target plan, writes neither Git repository, and requests no authority broader than the listed later effects

#### Scenario: Trusted source and local-only target are assessed
- **WHEN** an owner names one distinct clean target Git repository with an initial commit and no remote
- **THEN** assessment uses privacy-safe local-only public identity, keeps its root private, requires no hosted repository, and writes neither repository

#### Scenario: Source clone is incomplete or unsafe
- **WHEN** source qualification finds dirt, a wrong or ambiguous identity, a submodule, unsafe Git callbacks, an unsafe source/target relationship, or a missing required predecessor object
- **THEN** the utility stops before target inspection or mutation, reports a privacy-safe reason and bounded-acquisition remedy when applicable, and does not broaden the accepted source contract

#### Scenario: Canary cleanup identity changes
- **WHEN** the approved temporary root becomes a link, changes filesystem identity or type, or cannot be verified without following a link
- **THEN** cleanup stops without recursive deletion and reports the retained path and uncertainty

#### Scenario: Invocation reaches assessment without setup prompts
- **WHEN** the owner invokes the repository-root utility and identifies one target
- **THEN** direct source qualification and the contained generation canary run under invocation authority, assessment requires no additional approval, and the workflow stops only at unsupported state, failure, cancellation, or the exact target-mutation gate

#### Scenario: Repository identity is unsafe or ambiguous
- **WHEN** a source or target remote contains sensitive transport data, cannot reduce to one permitted identity, conflicts across selected remotes, or the source resolves to another repository
- **THEN** assessment fails closed without displaying, hashing, or persisting the sensitive transport or local root and without planning target writes

#### Scenario: Project adds a remote later
- **WHEN** a local-only project later adds a Git remote outside the setup utility
- **THEN** the next installation or upgrade assessment treats that as fresh target identity and the utility does not rewrite it automatically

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
allowlisted path, evidence type, and effect without reporting product contents.
Only `clean-install` is installation-eligible. `current-installation` SHALL
route, under the same invocation-authorized read-only assessment, to the exact
recognized-current upgrade predicate. `recognized-legacy`,
`damaged-or-partial`, and `ambiguous` SHALL stop as unsupported without broad
inventory, repository-wide search, candidate-content inspection, ownership
inference, disposition planning, or mutation.

#### Scenario: Classifier corpus determines the result
- **WHEN** assessment evaluates a target against `governance-fingerprint/v1`
- **THEN** production and table-driven tests produce the same class and ordered reason codes from the same predicate definitions

#### Scenario: Evidence is unknown, conflicting, malformed, or non-clean
- **WHEN** observed governance cannot satisfy one exact clean rule or presents current, legacy, partial, malformed, or conflicting ownership evidence
- **THEN** assessment returns the defined class, makes no target change, routes only valid current state to recognized-current upgrade, and stops every other non-clean class as unsupported

#### Scenario: Ignored transient content is classified consistently
- **WHEN** ignored content is outside every planned and governance-owned root and cannot affect Git/OpenSpec configuration, callbacks, or installation behavior
- **THEN** assessment does not inspect its contents or treat it as target dirt, while any ignored overlap blocks with a stable reason

#### Scenario: Non-clean target receives a privacy-bounded upgrade handoff
- **WHEN** installation is refused for non-clean governance
- **THEN** invocation-authorized assessment reads only the recognized-current manifest, produces an upgrade plan only for valid current state, and stops all other classes without a second read approval or messy migration

### Requirement: Canonical plans bind execution without committing private identity
Assessment SHALL emit an unhashed execution payload using schema
`toolkit-installation-execution-payload/v2`. It SHALL contain sanitized source
identity and either sanitized GitHub target identity or the local-only target
class; source and target commits and trees; normalized local target root;
target branch and clean status; classifier version and ordered matches; exact
payload and managed-block operations; required OpenSpec version and
compatibility revision; preflight result; approved canary validation summary
and cleanup status; exact clean-source `selectedTools` IDs and qualified
deduplicated repository roots; project-owned OpenSpec setup effects; exact
approved mutation topology; validation; callback-neutral Git inputs; recovery
choices; and one UTC `assessedAt` value fixed before owner approval. The same
`assessedAt` value SHALL be the installed-state timestamp; apply SHALL NOT
create a later time-dependent target byte.

Canonical encoding SHALL use RFC 8785 JSON Canonicalization Scheme UTF-8 bytes.
Set-like arrays SHALL sort by stable ID or NFC-normalized repository-relative
POSIX path; ordered operations SHALL retain execution order. Volatile process
facts, temporary paths, raw remotes, credentials, command output, and digest
fields SHALL be excluded. SHA-256 of those bytes SHALL be `executionPlanId`.

The helper SHALL derive a separate allowlisted
`toolkit-installation-public-payload/v2` directly from the unhashed execution
payload. It SHALL include the same `assessedAt` value and exclude local roots,
raw transports, temporary paths, arbitrary branch or ref names,
execution-only state, global-install command output, and both digest fields. A
local-only target SHALL expose no synthetic hosted identity or local-path
digest. SHA-256 of the public payload's RFC 8785 bytes SHALL be `publicPlanId`.
A `toolkit-installation-plan/v2` envelope SHALL then carry both payloads and
identities; neither identity SHALL feed either digest.

Repository-relative paths SHALL be NFC-normalized UTF-8 POSIX paths. Local
roots SHALL use one documented canonical file-URL form. Unpaired Unicode,
normalization collisions, case-fold collisions on either participating
filesystem, alternate separators, and ambiguous filesystem equivalence SHALL
be rejected. Apply SHALL compare both identities and the exact resolved runtime
mutation root. Normal topology SHALL bind the clean current checkout, exact
private current branch, and unchanged baseline. Optional linked-worktree
topology SHALL be separately selected and bind the primary checkout, every
existing worktree and registration, common Git directory, exact approved
absent worktree root, exact private new ref, and proposed registration/ref
effects. Arbitrary branch and ref names SHALL remain private by default; the
public payload SHALL contain only an allowlisted safe topology marker unless
the owner explicitly approves a particular disclosure. Only the public
payload and `publicPlanId` MAY be committed.

#### Scenario: Equivalent assessment is repeated
- **WHEN** the same source, target identity class, classifier result, operations, mutation topology, runtime contract, selected tools, and validation are serialized again
- **THEN** both canonical plan identities are byte-for-byte reproducible

#### Scenario: Apply occurs after assessment
- **WHEN** approved installation runs later than assessment with every bound input unchanged
- **THEN** target bytes retain the approved `assessedAt` value and no apply-time clock value changes either plan identity or installed-state bytes

#### Scenario: Sensitive execution identity is present
- **WHEN** the execution plan contains a local target root, private branch/ref, optional worktree root, or another execution-private field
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

When the exact prerequisite is unavailable, the setup utility SHALL report one
official rerunnable command to install exact `@fission-ai/openspec@1.8.0`
globally plus every known path, version, contract, and rerun fact, then return
control without invoking npm, contacting a registry, or changing package,
network, credential/proxy, cache, prefix, executable, or other user-global
state. The owner SHALL establish that prerequisite through separately governed
environment administration. A later repository-root utility invocation SHALL
rerun complete preflight; external package-manager success SHALL NOT substitute
for runtime admission or enter either target plan identity. The installer SHALL
NOT use OpenSpec self-update, add a private launcher or bundled runtime, modify
a product package, rewrite generated commands, or configure a machine-wide
default store.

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
Target mutation SHALL require exact Direction naming the target identity class
and safe disclosure, source commit, both plan identities, every tracked and
untracked target write, exact clean-source `selectedTools` IDs and
destinations, project-owned OpenSpec setup, runtime preflight result, exact
private mutation topology, callback-free Git procedure, validation, durable
target-identity disclosure, recovery boundary, and checkpoint. External
administration of a missing global prerequisite SHALL remain outside Toolkit
Sync and SHALL NOT grant target write authority.

Immediately before writing, apply SHALL recompute the assessment and verify
canonical roots, source and target identity classes, remotes, commits, trees,
clean statuses, classifier contract and result, operations, runtime contract,
selected tools, qualified roots, mutation topology, validation, and both plan
identities. Any drift SHALL invalidate target Direction and require a new
read-only assessment.

Normal apply SHALL mutate the exact clean current target branch after unchanged
baseline replay. Every installation write, exact-path staging command, and
checkpoint command SHALL use the contained Git environment. The governing
skill SHALL create only the approved checkpoint and verify its parent, tree,
path set, and post-commit state. Failure SHALL retain the dirty checkout and
exact ledger without automatic reset, checkout, cleanup, retry, or fabricated
success.

When the owner separately selects linked-worktree isolation, apply SHALL create
only the exact approved absent path and private new ref from the qualified
baseline. An existing path or ref, changed worktree registration, locked or
prunable entry, changed existing checkout, or common-directory mismatch SHALL
refuse before payload writes. Every installation write and checkpoint command
SHALL run in the approved worktree. Every existing checkout SHALL retain its
branch, HEAD, index, status, remotes, configuration, and bytes outside the
named registration/ref effects. Finance's recorded installation worktree and
branch are existing topology to preserve, not defaults for another operation.

Direction SHALL NOT authorize upgrade, legacy replacement, product change,
integration removal, destructive recovery, release, push, publication,
deployment, remote mutation, or an unlisted path.

#### Scenario: Exact approved state remains unchanged
- **WHEN** the owner approves every named target effect and the recomputed plans still match
- **THEN** apply may perform only the approved operations and validations

#### Scenario: Any bound input changes
- **WHEN** a source or target identity class, remote, commit, tree, status, classifier result, operation, runtime contract, selected tool, destination, topology, validation, or plan identity differs
- **THEN** apply refuses before writing and returns a new read-only assessment

#### Scenario: Isolated worktree cannot be created exactly
- **WHEN** optional isolation was approved and its path, private ref, registration, common Git directory, existing checkout state, or baseline differs from the plan
- **THEN** apply refuses before payload writes and leaves every existing checkout unchanged

#### Scenario: Installation runs in the approved worktree
- **WHEN** the owner separately approves optional isolation and its exact absent path and private ref from the unchanged baseline
- **THEN** installation and checkpoint mutation occurs only there while every existing checkout retains state outside approved effects

### Requirement: Installation uses the namespace payload and supported generated integration
The installer SHALL treat `.openspec-kit/distribution.txt` as the exact
human-written payload boundary and derive concrete payload files from tracked
regular files in the clean source commit. It SHALL install only
`.openspec-kit/`, the nine source-canonical `.agents/skills/osgk-*/` workflows
projected into approved qualified roots, the canonical managed `AGENTS.md`
block, minimal installed state, and project-owned OpenSpec setup produced
through the accepted supported integration contract.

The installer SHALL reject source self-installation, links, untracked payload
content, path traversal, case collisions, unsupported path types, and any path
outside a canonical root. It SHALL NOT copy source `openspec/`, roadmaps, root
source documentation, generated source `.agents/skills/openspec-*`, tests,
maintenance records, or product-package content.

After the separate contained canary effect is approved, the engine MAY run
supported OpenSpec setup in the exact owned temporary root solely to validate
the contract-selected roots, generated shape, preservation behavior, and
operation plan. It SHALL use isolated OpenSpec and agent homes, disable update
checks and telemetry, record exact generated paths, write neither Git
repository, copy no canary file into the target, and clean only proved owned
paths. After exact target approval, apply SHALL run supported OpenSpec `init`
or `update` directly in the unchanged target with the accepted custom,
skills-only generation configuration and the exact clean-source
`selectedTools` IDs. It SHALL isolate `XDG_CONFIG_HOME` and every applicable
agent home/configuration root, including `CODEX_HOME`, verify normal user
OpenSpec and agent files remain unchanged, and preserve generated `openspec-*`
workflow commands and permissions without rewriting or forking them.

The selected tools SHALL equal the exact `selectedTools` list in the clean
trusted source compatibility contract—currently Codex—and SHALL be bound in
both plan identities. Every selected tool SHALL already be behaviorally
supported through real repository-local discovery and public fresh-session
trials. Changing the selected subset requires a separately governed source
contract change before source-ready finalization; assessment SHALL NOT choose
from `supportedTools`. Unknown, empty, global-only, or unqualified tools SHALL
fail closed. The installer SHALL project all nine canonical `osgk-*` skills
into each approved repository-local selected-tool root, deduplicate shared
roots, compare every projected hash, and refuse any overwrite of an unrelated
or project-owned path.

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

For direct topology, the proof SHALL bind the exact current checkout and
private branch, pre-write baseline, staged paths, approved result checkpoint,
and retained failure ledger. Recovery SHALL require later exact authority and
SHALL NOT use automatic destructive reset, checkout, cleanup, or retry. For
optional linked-worktree topology, proof SHALL separately bind the primary
checkout, every existing worktree and registration, common Git directory,
private refs, and only the exact approved new path/ref/registration effects.
The installed lifecycle SHALL continue in the selected topology. Installation
SHALL NOT remove, prune, unlock, relocate, or delete a worktree or branch
without later exact authority.

From the first source or target Git invocation through staging and
checkpointing, the helper and governing skill SHALL use one contained Git
environment. It SHALL clear inherited Git override variables; set
`GIT_CONFIG_NOSYSTEM`, owned empty global Git configuration,
`GIT_ATTR_NOSYSTEM`, and owned empty global attributes; reject local includes
and replacement/graft mechanisms; disable hooks, signing, pagers, editors,
automatic maintenance, and filesystem monitors; reject clean/process filters,
text/EOL transforms, `working-tree-encoding`, `ident`, and other
transformations; use bounded plumbing for identity evidence; stage exact
paths; and verify index blobs against planned bytes. The checkpoint SHALL use
the same contained configuration and verify parent, tree, path set, and absence
of post-commit mutation.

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
success result; canonical source identity, commit, and tree; target identity
class, safe canonical GitHub identity when present, target commit, and target
tree; the applied-from baseline; predecessor public identity when applicable;
`publicPlanId`; the exact operation path set; identities for managed kit,
generated-workflow, projected-skill, managed-block, public-plan, and state
surfaces only;
required OpenSpec version, compatibility revision, resolved runtime identity
and preflight summary; payload roots; canonical custom skill names; exact
contract-selected tool IDs and qualification results; deduplicated repository
roots; generated integration result; managed-block identity; validation
summary; safe topology marker; and the plan-bound UTC `assessedAt` timestamp.

Installed state MAY contain the resolved local executable path as informational
preflight evidence. That path SHALL NOT be treated as a portable runtime
identity, replay input, drift condition, or later upgrade gate; every later
operation SHALL run a fresh preflight. Installed state SHALL contain no other
local absolute path, arbitrary branch or ref, synthetic hosted identity, raw
remote, credential, private execution field, global package command output,
product-content hash, product-path ownership inventory, managed identity for a
path outside the exact operation set, compatibility promise beyond the
recorded exact contract, or authority claim. The helper SHALL
report exact checkpoint candidates but SHALL NOT stage, commit, push, or
publish.

The state SHALL be considered successful only when the governing skill has
verified that its exact planned blob is contained in the approved checkpoint
at target `HEAD`. Every later installer, upgrader, and governed consumer SHALL
fail closed on an uncommitted, differently committed, or non-`HEAD` success
state. If checkpoint creation or verification fails after the helper writes the
file, the workflow SHALL report a checkpoint-failure ledger and dirty status;
it SHALL NOT treat the file as success or remove, reset, or rewrite it without
later exact recovery authority.

#### Scenario: Later operation resolves OpenSpec elsewhere
- **WHEN** a later use or upgrade resolves the exact compatible OpenSpec runtime at a different local executable path
- **THEN** fresh preflight decides admission and the earlier informational path does not cause drift or block the operation

#### Scenario: Installation validates successfully
- **WHEN** a GitHub-identified or local-only target passes payload, runtime, setup, projection, preservation, link, plan, and diff validation
- **THEN** successful public provenance records only applicable safe identity and topology facts and is written last without a raw path, arbitrary ref, or invented hosted identity

#### Scenario: Apply fails after writing
- **WHEN** any mutation or validation fails before successful state and checkpoint
- **THEN** the helper reports every known changed path, completed and failed operation, missing successful state, and exact recovery choices without automatic destructive cleanup or fabricated success

#### Scenario: Checkpoint fails after state is written
- **WHEN** the planned installed-state blob is not contained in the verified approved checkpoint at target `HEAD`
- **THEN** every consumer treats installation as unsuccessful and the workflow retains exact dirty-state and recovery evidence without destructive action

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

### Requirement: Command-first quickstart routes each target state honestly
The source repository SHALL provide `docs/getting-started.md` as the complete
command-first setup procedure, linked from the source README and source
documentation index. The distributable kit SHALL retain
`.openspec-kit/docs/getting-started.md` as the single concise installed-kit
install and upgrade entry point. It SHALL link to the canonical GitHub
repository root, state that repository instructions own current source
selection and the complete setup procedures, and SHALL NOT repeat clone,
version-selection, pathway, qualification, or recovery instructions. The
distributable kit SHALL NOT include a separate
`.openspec-kit/docs/toolkit-setup.md` page.

The complete root guide SHALL instruct the maintainer to use one copyable
`./osgk /absolute/path/to/project` command, with documented target-selection
behavior, expected result, approval boundary, and next step for three pathways:

1. create a genuine local Git project with an initial commit and no hosted
   remote, then install from the separate trusted source clone;
2. install from that source into an existing clean Git project with no kit or
   OpenSpec state; and
3. assess and upgrade an existing valid recognized-current kit installation
   from that source.

The third pathway SHALL also document repeat invocation against a fully valid
v2 installation of the exact incoming source: it reports `already-current`,
exits successfully, requests no mutation approval, writes nothing, and creates
no checkpoint.

The new-project route SHALL fail if the chosen target exists, avoid
overwriting files, and make the initial commit with command-scoped Git identity
instead of changing global configuration. Commands SHALL keep source and
target distinct, require no package build, tarball, digest transfer, npm
invocation, environment variable, or internal helper argument, use the exact
clean current branch as normal topology, present optional worktree isolation
explicitly, perform assessment under invocation authority, and stop before
every separately required target mutation. They SHALL NOT create or require
GitHub target state. Tests SHALL invoke the actual root command in disposable
repositories and exercise assessment/apply mechanics through the same
coordinator and Toolkit Sync engine.

#### Scenario: Owner starts a local project
- **WHEN** a reader invokes `./osgk` from the qualified clone, selects a genuinely absent local-project path, and accepts the recommended creation/install route
- **THEN** it safely creates a committed local target with no remote, keeps the trusted source separate, and reaches read-only installation assessment without implying write approval

#### Scenario: Owner installs into an existing clean project
- **WHEN** a reader invokes the same root command for an existing clean committed target
- **THEN** it reaches the same read-only clean-install assessment on its exact current branch with optional worktree isolation and an exact later approval stop

#### Scenario: Owner has existing kit state
- **WHEN** the same root command finds a valid recognized-current installation
- **THEN** it reaches read-only upgrade assessment without another read approval and stops before exact mutation approval

#### Scenario: Owner repeats the exact installed release
- **WHEN** the same root command finds a fully valid v2 installation whose source commit and tree equal the qualified clone
- **THEN** the quickstart identifies the successful `already-current` no-op, no mutation prompt, and unchanged target as the expected result

#### Scenario: Owner has unsupported kit state
- **WHEN** the target is legacy, damaged, partial, ambiguous, Roadmap Kit based, locally divergent, or otherwise unsupported
- **THEN** the guide reports that messy migration is outside this release and stops without installation or upgrade mutation

#### Scenario: Installed owner needs setup or upgrade guidance
- **WHEN** an installed-kit reader needs to install elsewhere, upgrade, or diagnose setup but does not have a qualified source checkout
- **THEN** the single local install and upgrade page links to the canonical GitHub repository for current complete instructions without repeating the procedure or offering a second installed setup reference

#### Scenario: Documented commands are tested
- **WHEN** automated documentation evidence invokes the copyable root command in disposable repositories
- **THEN** evidence matches source qualification, target selection, Git state, assessment class, recommendation, topology, approval stop, and result without constructing or consuming a package artifact

### Requirement: One bootstrap utility coordinates source, route, approval, and completion
The Governance Kit SHALL expose one executable incoming root `osgk` entry point
backed by the existing bootstrap coordinator. External bootstrap SHALL require
exactly one explicit target argument, while the installed launcher SHALL bind
only its own containing Git root and pass that target unchanged. It SHALL resolve
the target to one
canonical absolute Git root or one genuinely absent local-project path without
requiring an environment variable. It SHALL reject an ambiguous,
missing-parent, source-equal, nested-source, or unsafe target before repository
mutation.

The incoming entry point SHALL resolve its source from its own qualified direct
checkout or bounded temporary Git repository rather than from caller-selected
bytes or target-installed mutation logic. Before target
inspection it SHALL establish the contained Git environment, verify the
source's canonical remote identity, exact committed `HEAD` and tree, clean
tracked and untracked status, distribution boundary, release-evidence graph,
required predecessor commits, and absence of submodules, alternate-object and
replacement/graft mechanisms, configuration includes, URL rewrites,
credentials/prompts, hooks, filters/transforms, and checkout callbacks. It
SHALL reject shallow and partial/promisor configuration before object
traversal, prevent lazy object acquisition, and verify refusal without remote
contact or source object growth. It SHALL never select a different moving
branch, modify source, contact the network after acquisition freeze, execute
target-installed mutation logic, or relax qualification when the declared
object closure is incomplete. Minimal authenticated Git acquisition is the
supported external contract; a direct full clone remains a maintainer-compatible
input but is not required from the user. Package construction, embedded
bundles, npm execution, and registry distribution are not supported setup paths.

After source qualification, the utility SHALL classify the target and display
one recommendation: create-and-install, install, recognized-current upgrade,
already-current, or unsupported. `Already-current` SHALL require a fully valid
recognized v2 installation whose recorded source commit and tree exactly equal
the qualified source. It SHALL be a successful no-op with exit status zero and
SHALL present no mutation disclosure, request no approval, write no target
byte, and create no checkpoint. Matching source fields without complete valid
v2 recognition SHALL remain unsupported.

For an absent target whose parent is safe, the utility SHALL first disclose
and require exact approval for an unpredictable owned sibling staging path,
final directory creation by atomic rename, Git initialization on `main`, one
minimal project `README.md`, and one initial commit made with disclosed
command-scoped identity. It SHALL build and verify the repository in that
identity-bound sibling on the same filesystem, recheck that the target is
absent, and make target appearance the final atomic rename. Failure before
rename SHALL leave the target absent and remove only a completely reverified
owned sibling or retain/report cleanup uncertainty. Only after the verified
initial checkpoint exists at the target SHALL it run ordinary clean-install
assessment and present the exact install plan.

For an existing target, the utility SHALL perform invocation-authorized
source qualification, canary, and assessment without additional prompts. For
a mutation-eligible install or upgrade, it SHALL show one concise plan
containing the recognized route, source and predecessor identity, both plan
IDs, ordered target effects, validation, local checkpoint, failure behavior,
and recovery boundary. It SHALL require an interactive exact confirmation of
each displayed mutation plan before its writes. Already-current SHALL return
without such a plan or confirmation. Cancellation and unsupported results
SHALL leave all not-yet-approved effects unchanged.

Target mutation SHALL require an interactive TTY confirmation bound to the
displayed canonical target and exact creation facts or both helper plan IDs and
ordered effects. The utility SHALL reject `--yes`, piped blanket approval,
stale identities, and all noninteractive mutation. Tests MAY inject the same
interaction adapter directly but SHALL expose no public bypass.

Every creation and helper-plan disclosure SHALL be a canonical versioned
`osgk-disclosure/v1` record. Its terminal renderer SHALL visibly escape ESC and
ANSI sequences, C0/C1 controls, DEL, bidi controls, and embedded newline or tab
characters in paths, branches, refs, and other owner-controlled text, and
SHALL not display raw credentials or remote URLs. The displayed plan identity
SHALL bind the canonical record. The utility SHALL accept only a fresh
interactive `approve` response in that same process, recompute the disclosure
immediately before mutation, and require an exact identity match; the owner
SHALL NOT need to copy an internal plan identifier.

After approved apply, the utility SHALL use the existing Toolkit Sync engine,
stage only its checkpoint candidates under the contained Git contract, create
one local checkpoint, and verify parent, tree, path set, installed-state blob,
clean status, and target `HEAD`. It SHALL report success only after that proof.
If approved helper mutation fails, the public diagnostic SHALL preserve only
the engine's validated allowlisted `completedOperations`, `changedPaths`,
`missingSuccessfulCheckpoint`, `recoveryChoices`, and escaped `retainedPath`
fields alongside the error code and SHALL expose no arbitrary error data,
stack, command, environment, credential, or product content.

#### Scenario: One command recommends the route
- **WHEN** an owner invokes the incoming `osgk` from a qualified source and identifies a new, clean existing, older valid current, exact-source valid v2, or unsupported target
- **THEN** the utility reports respectively create-and-install, install, recognized-current upgrade, already-current, or unsupported without package preparation, environment variables, or helper orchestration

#### Scenario: Exact incoming release is already installed
- **WHEN** the target is a fully valid recognized v2 installation whose recorded source commit and tree equal the qualified incoming release
- **THEN** the utility reports `already-current`, exits successfully without a mutation disclosure or approval prompt, leaves branch, `HEAD`, index, status, refs, remotes, worktrees, and all target bytes unchanged, and creates no checkpoint

#### Scenario: Owner creates a project based on the kit
- **WHEN** the owner selects an absent safe target, approves the exact project-creation disclosure, and then approves the resulting exact clean-install plan
- **THEN** the same utility invocation atomically moves a verified sibling-built local `main` Git project with a minimal initial checkpoint and no remote into place, installs the kit in a second verified checkpoint, and leaves the project ready for ordinary governed work

#### Scenario: Temporary source would be inside the target
- **WHEN** canonical containment or link-safe resolution cannot prove that the direct source and target are distinct and not nested in either direction
- **THEN** the utility stops before target inspection or mutation and creates no temporary, ignored, or unignored source copy

#### Scenario: Owner approves the recommended plan
- **WHEN** the owner confirms the exact displayed plan and recomputation finds no source or target drift
- **THEN** the utility completes only that route through the existing engine and creates and verifies one local checkpoint

#### Scenario: Owner cancels or cleanup becomes unsafe
- **WHEN** the owner declines mutation or the temporary canary or creation sibling changes identity, type, descendants, device, or mount state
- **THEN** cancellation leaves the target unchanged and removes every safely owned temporary root, while cleanup uncertainty retains only the uncertain owned root and reports it without recursive deletion

#### Scenario: Approved mutation fails after target writes
- **WHEN** the helper returns a bounded failure ledger after one or more approved writes
- **THEN** the public utility reports the allowlisted completed operations, changed paths, missing checkpoint, recovery choices, and any safely escaped retained path without dropping the ledger or exposing arbitrary error data

#### Scenario: Noninteractive mutation is attempted
- **WHEN** invocation lacks an interactive TTY or supplies blanket, piped, stale, or unbound approval
- **THEN** the utility performs no target mutation and reports that exact interactive confirmation is required

#### Scenario: Packed input or terminal text is hostile
- **WHEN** a caller attempts the retired packed-input route, the acquired or direct source fails qualification, or owner-controlled text contains terminal controls
- **THEN** the utility rejects unsupported packaged execution, fails closed before target mutation, or renders a visibly escaped canonical disclosure whose fresh approval remains bound to the recomputed plan

#### Scenario: Every terminal outcome is covered
- **WHEN** bootstrap acceptance evidence is completed
- **THEN** automated tests exercise successful create-and-install, install, and upgrade; already-current; unsupported; source refusal; cancellation at project-creation and helper-mutation gates; one preflight failure; and one post-approval failure, while owner observation covers the primary source-free entry routes plus representative cancellation and safe failure behavior

### Requirement: Command-first setup selects a supported source release
The ordinary command-first setup path SHALL provide one external bootstrap
entry point that authenticates with read intent, freezes the highest supported
stable annotated release, verifies minimally acquired release material under
the private-release-acquisition contract, and invokes the verified incoming
root `osgk` command for an absent target or existing clean Git project. The
user SHALL NOT need to prepare or retain a Governance Kit source checkout.
Selection SHALL NOT weaken existing source identity, target, approval, replay,
staging, checkpoint, failure, or cleanup checks.

#### Scenario: Owner installs from the supported private release
- **WHEN** an authenticated owner invokes external bootstrap for an absent path or existing clean Git project
- **THEN** setup freezes and verifies one stable release, invokes only its incoming installer, and completes the existing create-and-install or install journey without a retained source checkout

#### Scenario: Owner installs from the supported release
- **WHEN** an owner uses the documented external bootstrap and authenticates to the private canonical repository
- **THEN** bootstrap selects the documented supported tag and independently qualifies its exact commit, tree, bounded object closure, and payload before recommending a target operation

#### Scenario: Moving development source is not a release
- **WHEN** current development `main` differs from the highest supported stable tag
- **THEN** bootstrap selects the immutable supported release and does not represent or execute arbitrary moving development content as the released product

#### Scenario: Owner remains on moving development
- **WHEN** an owner inspects current `main` without invoking the supported stable bootstrap
- **THEN** documentation does not represent that arbitrary development state as the supported released product

#### Scenario: Detached tagged checkout is qualified
- **WHEN** the bounded temporary repository materializes the selected annotated tag at its exact commit with every declared object present
- **THEN** qualification accepts its detached clean tree under the same identity and callback safeguards without requiring unrelated history

#### Scenario: Acquisition fails before installer handoff
- **WHEN** authentication, release discovery, bounded object acquisition, identity verification, or temporary containment fails
- **THEN** setup stops before target inspection or mutation with an actionable secret-safe result

### Requirement: Clean installation accepts one qualified tracked root instruction file

For clean installation, an absent root `AGENTS.md` SHALL be created with the
canonical managed block. A tracked regular root `AGENTS.md` without an existing
OSGK managed block SHALL be an allowed project-owned input to the declared
managed-block operation and SHALL NOT be treated as a collision merely because
it is tracked. Assessment SHALL bind its original Git blob and the exact
planned post-merge hash. Apply SHALL preserve all project-owned bytes and add
exactly one canonical managed block before verifying the result and checkpoint.

This exception SHALL apply only to the exact tracked root `AGENTS.md` path and
only to the managed-block operation. Existing, duplicate, malformed, or
ambiguous managed markers; links or non-regular files; untracked input; Git
transform attributes; and every other tracked, untracked, exact, prefix,
payload, generated-workflow, projected-skill, configuration, public-plan, or
state collision SHALL continue to fail closed before target mutation.

#### Scenario: Existing project instructions are eligible for managed-block merge

- **WHEN** an otherwise clean-install target tracks one regular root `AGENTS.md` with project-owned content and no OSGK managed block
- **THEN** assessment binds the original blob, preserves collision checks for every other planned path, and produces the exact managed-block installation plan without writing the target

#### Scenario: Existing project instructions receive one managed block

- **WHEN** approved apply runs against the unchanged assessed target with a qualified tracked root `AGENTS.md`
- **THEN** the installer preserves all project-owned content byte-for-byte, adds exactly one canonical managed block, verifies the planned result, and checkpoints `AGENTS.md` only as the declared managed-block operation

#### Scenario: Existing managed markers remain non-clean

- **WHEN** root `AGENTS.md` already contains an OSGK marker, duplicate marker, or malformed managed-block boundary without valid recognized-current state
- **THEN** classification or managed-block validation fails closed and the tracked-file exception does not convert the target to clean-install

#### Scenario: Another planned path collides

- **WHEN** any planned path other than the qualified tracked root `AGENTS.md` input is already tracked, untracked, prefix-colliding, or project-owned
- **THEN** installation stops before mutation with the exact collision and does not generalize the managed-block exception

### Requirement: Toolkit Sync detects but never manages the global Pi plugin

Toolkit Sync SHALL NOT silently install, update, remove, configure, credential, authenticate, or trust a global Pi package. Pi compatibility MAY require one explicitly user-installed pinned/versioned OSGK Pi package. A separate read-only Pi compatibility preflight MAY use `pi list` and the plugin handshake to detect the exact canonical OSGK Git source/tag and compatible `.openspec-kit/config/pi-isolated-review-protocol.json` state, report only allowlisted package/protocol/Pi/cwd readiness facts, provide the exact pinned Git installation/update/removal instruction, return control, and revalidate later. Bootstrap target assessment SHALL NOT inspect this global state, and no raw settings, package home, unrelated package, credential, or command output enters a durable plan.

Toolkit Sync SHALL project the protocol marker as an ordinary `.openspec-kit/` payload asset and retain only project-owned protocol/profile assets required by OSGK. It SHALL remove the executable adapter projection operation when the installed plugin makes it duplicative, while preserving existing collision, drift, recovery, approval, scoped-diff, and checkpoint rules for remaining assets. It SHALL NOT redesign selected tools or add Pi to `selectedTools`.

#### Scenario: Plugin prerequisite is missing
- **WHEN** assessment cannot find the exact compatible installed OSGK Pi package
- **THEN** it reports the required version and exact user-run installation instruction, performs no global effect, and returns control

#### Scenario: User installs the prerequisite
- **WHEN** the user later performs the installation or update
- **THEN** a new assessment revalidates package identity and the project protocol relationship before automatic review is claimed

#### Scenario: Executable projection is obsolete
- **WHEN** the installed plugin provides the selected runtime implementation and no separate project-local executable purpose exists
- **THEN** Toolkit Sync no longer projects `.pi/extensions/osgk-isolated-review.ts` and preserves only required project-owned protocol/profile material

### Requirement: Source-free setup preserves incoming-installer authority
The external bootstrap SHALL limit acquisition code to authentication,
immutable release selection, verified temporary materialization, exact target
handoff, and safe cleanup. Only the incoming release's existing installer SHALL
classify the target, disclose effects, obtain interactive approval, mutate,
validate, checkpoint, and report failure or recovery.

#### Scenario: Target is eligible for installation
- **WHEN** verified acquisition hands an absent path or clean existing repository to the incoming installer
- **THEN** the installer performs the accepted assessment and approval flow and acquisition code makes no independent target decision or write

#### Scenario: Target is unsupported
- **WHEN** the incoming installer classifies the target as damaged, partial, ambiguous, divergent, legacy, or otherwise unsupported
- **THEN** setup returns that safe-stop result without guessing a repair, selecting another target, or granting the older launcher mutation authority

### Requirement: Source-free bootstrap preserves exact target disclosure
External bootstrap SHALL require one explicit target, resolve it to one
canonical absolute Git root or one genuinely absent safe path, and pass that
same frozen target to the incoming installer. It SHALL reject unsafe,
source-equal, nested-source, missing-parent, or ambiguous targets before target
mutation.

#### Scenario: Explicit target remains stable
- **WHEN** acquisition and incoming assessment resolve the same safe target
- **THEN** the user receives the existing exact mutation disclosure and approval gate for that target

#### Scenario: Target identity drifts
- **WHEN** the supplied target resolves differently between bootstrap, assessment, or apply
- **THEN** setup stops before writes and requires a fresh invocation rather than guessing or replaying approval
