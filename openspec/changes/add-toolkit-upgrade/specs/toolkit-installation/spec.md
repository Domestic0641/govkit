## MODIFIED Requirements

### Requirement: Installation begins with an exact trusted source and read-only target assessment
The kit SHALL provide documented command-first quickstart paths and an
`osgk-toolkit-sync` supporting skill. Assessment SHALL require a clean source
checkout whose sanitized canonical identity is exactly
`Domestic0641/openspec-governance-kit`, bind its commit and tree, and inspect
one distinct owner-selected target Git repository without writing either Git
repository.

The source SHALL require one credential-free canonical GitHub remote under the
accepted parser. The target SHALL accept either one safe canonical GitHub
identity or no remote. A local-only target SHALL be identified publicly by a
non-secret marker plus Git object facts; raw local roots remain private.
Missing target remote state SHALL NOT be ambiguous. Unsafe, credentialed,
multiple, or conflicting target remotes SHALL fail closed. Toolkit Sync SHALL
NOT add, remove, or change a target remote.

The skill SHALL remain prompt-driven with `Phase: None`. Selection,
assessment, state, and invocation SHALL NOT grant package installation, target
installation, OpenSpec setup, staging, checkpoint, recovery, upgrade, push, or
publication authority. The accepted separately approved supported-generation
canary, identity-bound temporary root, isolated homes, cleanup, and failure
contracts remain required and SHALL write neither Git repository.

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

### Requirement: Canonical plans bind execution without committing private identity
Assessment SHALL emit canonical v2 execution and allowlisted public payloads
with separate SHA-256 identities over RFC 8785 UTF-8 bytes. The execution
payload SHALL bind sanitized source and target identity class; commits, trees,
private target root, clean current checkout and branch; classifier evidence;
exact payload/managed-block/OpenSpec/tool operations; runtime and canary result;
validation, callback-neutral Git, recovery, fixed `assessedAt`; and exact
approved mutation topology.

Normal topology SHALL bind the clean current branch and checkout. Optional
linked-worktree topology SHALL be separately selected and bind the primary
checkout, all existing worktrees and registrations, common Git directory,
exact absent worktree path, private new ref, and proposed ref/registration
effects. Arbitrary branch and ref names SHALL remain private by default; the
public payload and installed state SHALL contain only an allowlisted safe
topology marker unless the owner explicitly approves a particular disclosure.

The public payload SHALL contain only the safe target class/identity and
portable allowlisted facts, excluding local roots, raw transports, arbitrary
refs, credentials, temporary paths, command output, execution-only state, and
digest fields. A local-only target SHALL expose no synthetic hosted identity or
local-path digest. Canonical path normalization, collision rejection, digest
envelopes, and apply-time identity comparison SHALL retain the accepted v1
security properties. Only the public payload and `publicPlanId` MAY be
committed.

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
Target mutation SHALL require exact Direction naming safe target disclosure,
source commit, both plan identities, every target write, selected tools and
destinations, OpenSpec setup, runtime result, exact private topology,
callback-neutral Git, validation, recovery, and checkpoint. External package
administration remains outside Toolkit Sync and grants no target authority.

Immediately before writing, apply SHALL recompute source/target identity,
remotes, commits, trees, clean statuses, classifier, operations, runtime,
selected roots/tools, topology, validation, and both identities. Any drift
SHALL refuse before writes.

Normal apply SHALL mutate the exact clean current target branch after unchanged
baseline replay, stage only exact paths, and create only the approved
checkpoint. Failure SHALL retain exact evidence without automatic destructive
reset, checkout, or cleanup. When the owner separately selects worktree
isolation, apply SHALL create only the approved absent path and private ref and
preserve every existing checkout/registration/ref outside named effects.
Finance's recorded installation worktree is existing topology to preserve, not
a default for any operation.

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
use target commit/tree/status, exact operation allowlist, before/after Git
object identity for tracked files outside approved operations, scoped diff,
and exact staging inspection. It SHALL NOT read or hash product contents merely
to claim preservation.

Direct topology SHALL bind the current checkout/branch, pre-write baseline,
staged paths, result commit, and retained failure ledger. Recovery SHALL require
later exact authority and SHALL NOT use automatic destructive reset, checkout,
or cleanup. Optional worktree topology SHALL bind every existing checkout,
worktree/registration/ref, common Git directory, and only the approved new
path/ref/registration effects. No worktree or branch may be removed, pruned,
unlocked, relocated, or deleted without later authority.

The accepted contained Git environment SHALL continue from the first source or
target Git invocation through checkpoint: inherited overrides cleared; system
and global configuration/attributes isolated; includes, replacement/graft
mechanisms, callbacks, signing, filters, transforms, editors, pagers,
maintenance, and monitors disabled or rejected; exact paths staged; index blobs
verified; and checkpoint parent/tree/path set rechecked. An allowlisted project
instruction file MAY be bound by Git blob plus generated result hash. Dirt,
untracked content, collision, kit markers, or unprovable ownership SHALL block
clean installation.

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
`.openspec-kit/install-state.json` last. It SHALL contain only schema/success;
safe source/target identities and commits; `publicPlanId`; exact runtime and
compatibility; payload roots and canonical skill/tool/repository inventories;
generated integration; managed-block identity; validation; safe topology
marker; and plan-bound `assessedAt`.

The resolved OpenSpec executable MAY remain informational and SHALL not become
portable identity or drift input. Installed state SHALL contain no other local
path, arbitrary branch/ref, synthetic hosted identity, raw remote, credential,
private execution field, package output, product hash, ownership inventory,
unearned compatibility promise, or authority. The helper reports checkpoint
candidates but SHALL NOT stage, commit, push, or publish.

#### Scenario: Later operation resolves OpenSpec elsewhere
- **WHEN** a later use or upgrade resolves the exact compatible OpenSpec runtime at a different local executable path
- **THEN** fresh preflight decides admission and the earlier informational path does not cause drift or block the operation

#### Scenario: Installation validates successfully
- **WHEN** a GitHub-identified or local-only target passes payload, runtime, setup, projection, preservation, link, plan, and diff validation
- **THEN** successful public provenance records only applicable safe identity and topology facts and is written last without a raw path, arbitrary ref, or invented hosted identity

#### Scenario: Apply fails after writing
- **WHEN** any mutation or validation fails before successful state and checkpoint
- **THEN** the helper reports every known changed path, completed and failed operation, missing successful state, and exact recovery choices without automatic destructive cleanup or fabricated success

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
3. assess and upgrade an existing current, older, damaged, partial, or varied
   kit-enabled project from the trusted incoming source.

The new-project commands SHALL fail if the chosen target exists, avoid
overwriting files, and make the initial commit with command-scoped Git identity
instead of changing global configuration. Commands SHALL keep source/target
distinct, use the exact clean current branch as normal topology, present
optional worktree isolation explicitly, and stop before every separately
required read or write approval. They SHALL NOT create or require GitHub state.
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
- **WHEN** the target is current, older, damaged, partial, or otherwise varied
- **THEN** the third command block routes to staged upgrade assessment rather than attempting clean installation or overwriting governance

#### Scenario: Documented commands are tested
- **WHEN** automated documentation evidence extracts and runs the copyable command sequences in disposable repositories
- **THEN** shell setup and helper integration evidence separately match the documented layout, Git state, assessment class, topology, and stops
