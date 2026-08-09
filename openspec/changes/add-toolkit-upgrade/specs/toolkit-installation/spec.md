## MODIFIED Requirements

### Requirement: Installation begins with an exact trusted source and read-only target assessment
The kit SHALL provide documented command-first quickstart paths and an
`osgk-toolkit-sync` supporting skill. Assessment SHALL require a clean source
checkout whose sanitized canonical repository identity is exactly
`Domestic0641/openspec-governance-kit`, bind its commit and tree, and inspect
one distinct owner-selected target Git repository without writing either Git
repository.

Invoking Toolkit Sync and naming the target SHALL authorize the read-only Git
metadata and allowlisted repository-content inspection necessary to classify
the target and produce the installation assessment/plan. It SHALL require no
second target-read approval and SHALL authorize no target mutation.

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
disclosure SHALL require owner confirmation. Toolkit Sync SHALL NOT add,
remove, or change a target remote.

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
cleanup, and refuse cleanup if the root identity or type changes. That
contained effect SHALL write neither Git repository, remove only the unchanged
root it created, and stop on cleanup uncertainty.

#### Scenario: Trusted source and target are assessed
- **WHEN** an owner invokes installation from the canonical clean source checkout and names one distinct clean target Git repository with one safe GitHub identity
- **THEN** assessment reports the sanitized exact source-bound target plan, writes neither Git repository, and requests no authority broader than the listed later effects

#### Scenario: Trusted source and local-only target are assessed
- **WHEN** an owner names one distinct clean target Git repository with an initial commit and no remote
- **THEN** assessment uses privacy-safe local-only public identity, keeps its root private, requires no hosted repository, and writes neither repository

#### Scenario: Canary cleanup identity changes
- **WHEN** the approved temporary root becomes a link, changes filesystem identity or type, or cannot be verified without following a link
- **THEN** cleanup stops without recursive deletion and reports the retained path and uncertainty

#### Scenario: Repository identity is unsafe or ambiguous
- **WHEN** a source or target remote contains sensitive transport data, cannot reduce to one permitted identity, conflicts across selected remotes, or the source resolves to another repository
- **THEN** assessment fails closed without displaying, hashing, or persisting the sensitive transport or local root and without planning target writes

#### Scenario: Project adds a remote later
- **WHEN** a local-only project later adds a Git remote outside Toolkit Sync
- **THEN** the next installation or upgrade assessment treats that as fresh target identity and Toolkit Sync does not rewrite it automatically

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
success result; canonical source identity and commit; target identity class,
safe canonical GitHub identity when present, and target commit; `publicPlanId`;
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
product-content hash, per-file ownership inventory, compatibility promise
beyond the recorded exact contract, or authority claim. The helper SHALL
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

## ADDED Requirements

### Requirement: Command-first quickstart routes each target state honestly
The distributable kit SHALL provide `.openspec-kit/docs/getting-started.md`,
linked from the source README, kit README, source documentation index,
installation guide, and complete `.openspec-kit/docs/toolkit-upgrade.md` guide.
It SHALL give exact copyable commands, working directories, placeholders,
expected result, approval boundary, and next step for three pathways:

1. create a genuine local Git project with an initial commit and no hosted
   remote, then install from a separate trusted source clone;
2. install from that source into an existing clean Git project with no kit or
   OpenSpec state; and
3. assess and upgrade an existing valid recognized current kit installation
   from the trusted incoming source.

The new-project commands SHALL fail if the chosen target exists, avoid
overwriting files, and make the initial commit with command-scoped Git identity
instead of changing global configuration. Commands SHALL keep source/target
distinct, use the exact clean current branch as normal topology, present
optional worktree isolation explicitly, perform assessment under invocation
authority, and stop before every separately required target mutation. They
SHALL NOT create or require GitHub state.
Tests SHALL execute shell setup blocks directly and exercise assessment/apply
mechanics separately through disposable helper integrations; fresh-reader and
Human Acceptance evidence SHALL cover prompts, gates, and comprehension.

#### Scenario: Owner starts a local project
- **WHEN** a reader follows the first command block on a machine with Git and the exact OpenSpec prerequisite
- **THEN** it safely creates a committed local target with no remote, keeps the trusted source separate, and reaches read-only installation assessment without implying write approval

#### Scenario: Owner installs into an existing clean project
- **WHEN** a reader follows the second command block with a clean committed target
- **THEN** it reaches the same read-only clean-install assessment on its exact current branch with optional worktree isolation and an exact later approval stop

#### Scenario: Owner has existing kit state
- **WHEN** the target has a valid recognized current installation
- **THEN** the third command block reaches read-only upgrade assessment without another read approval and stops before exact mutation approval

#### Scenario: Owner has unsupported kit state
- **WHEN** the target is legacy, damaged, partial, ambiguous, Roadmap Kit based, locally divergent, or otherwise unsupported
- **THEN** the guide reports that messy migration is outside this release and stops without installation or upgrade mutation

#### Scenario: Documented commands are tested
- **WHEN** automated documentation evidence extracts and runs the copyable command sequences in disposable repositories
- **THEN** shell setup and helper integration evidence separately match the documented layout, Git state, assessment class, topology, and stops
