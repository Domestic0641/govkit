## MODIFIED Requirements

### Requirement: Installation begins with an exact trusted source and read-only target assessment
The kit SHALL provide documented command-first quickstart paths and an
`osgk-toolkit-sync` supporting skill. Assessment SHALL require a clean source
checkout whose sanitized canonical repository identity is exactly
`Domestic0641/openspec-governance-kit`, bind its commit and tree, and inspect
one distinct owner-selected target Git repository without writing either Git
repository.

The source role SHALL require one credential-free canonical GitHub remote using
HTTPS, GitHub's literal `git@` scp form, or
`ssh://git@github.com/` with literal `git`, default transport, and no password,
query, fragment, alias, or nondefault port. The target role SHALL accept either
one safe canonical GitHub identity under the same parser or no remote. A
local-only target SHALL be identified publicly by a non-secret local-only
marker plus Git object facts; raw local roots SHALL remain execution-private.
Missing target remote state SHALL NOT be ambiguous by itself. Credentialed,
unsupported, multiple, or conflicting target remotes SHALL fail closed and
safe target identity disclosure SHALL require owner confirmation. Toolkit Sync
SHALL NOT add, remove, or change a target remote.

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
owner-selected target worktree path and new branch; validation;
callback-neutral Git inputs; recovery choices; and one UTC `assessedAt` value
fixed before owner approval. The same `assessedAt` value SHALL be the
installed-state timestamp; apply SHALL NOT create a later time-dependent
target byte.

Canonical encoding SHALL use RFC 8785 JSON Canonicalization Scheme UTF-8 bytes.
Set-like arrays SHALL sort by stable ID or NFC-normalized repository-relative
POSIX path; ordered operations SHALL retain execution order. Volatile process
facts, temporary paths, raw remotes, credentials, command output, and digest
fields SHALL be excluded. SHA-256 of those bytes SHALL be `executionPlanId`.

The helper SHALL derive a separate allowlisted
`toolkit-installation-public-payload/v2` directly from the unhashed execution
payload. It SHALL include the same `assessedAt` value and exclude local roots,
raw transports, temporary paths, execution-only state, global-install command
output, and both digest fields. A local-only target SHALL expose no synthetic
hosted identity or local-path digest. SHA-256 of the public payload's RFC 8785
bytes SHALL be `publicPlanId`. A `toolkit-installation-plan/v2` envelope SHALL
then carry both payloads and identities; neither identity SHALL feed either
digest.

Repository-relative paths SHALL be NFC-normalized UTF-8 POSIX paths. Local
roots SHALL use one documented canonical file-URL form. Unpaired Unicode,
normalization collisions, case-fold collisions on either participating
filesystem, alternate separators, and ambiguous filesystem equivalence SHALL
be rejected. Apply SHALL compare both identities and the exact resolved runtime
target worktree root. The execution payload SHALL bind the unchanged primary
checkout root, exact approved dedicated worktree root, common Git directory,
exact approved absent branch, and worktree-registration operation. Only the
public payload and `publicPlanId` MAY be committed.

#### Scenario: Equivalent assessment is repeated
- **WHEN** the same source, target identity class, classifier result, operations, worktree choice, runtime contract, selected tools, and validation are serialized again
- **THEN** both canonical plan identities are byte-for-byte reproducible

#### Scenario: Apply occurs after assessment
- **WHEN** approved installation runs later than assessment with every bound input unchanged
- **THEN** target bytes retain the approved `assessedAt` value and no apply-time clock value changes either plan identity or installed-state bytes

#### Scenario: Sensitive execution identity is present
- **WHEN** the execution plan contains a local target root, worktree root, or another execution-private field
- **THEN** approval may display it to the owner but installed state and durable source evidence contain only the allowlisted public projection and `publicPlanId`

#### Scenario: Digest envelope is constructed
- **WHEN** execution and public identities are computed
- **THEN** each digest covers only its canonical unhashed payload and the completed envelope cannot feed either identity back into its own input

### Requirement: Apply requires exact approval and unchanged clean state
Target mutation SHALL require exact Direction naming the target identity class
and safe disclosure, source commit, both plan identities, every tracked and
untracked target write, exact clean-source `selectedTools` IDs and
destinations, project-owned OpenSpec setup, runtime preflight result, exact
absent target worktree path and new branch, callback-free Git procedure,
validation, recovery boundary, and checkpoint. External administration of a
missing global prerequisite SHALL remain outside Toolkit Sync and SHALL NOT
grant target write authority.

Immediately before writing, apply SHALL recompute the assessment and verify
canonical roots, source and target identity classes, remotes, commits, trees,
clean statuses, classifier contract and result, operations, runtime contract,
selected tools, qualified roots, worktree choice, validation, and both plan
identities. Any drift SHALL invalidate target Direction and require a new
read-only assessment.

Apply SHALL create the exact approved linked Git worktree on the exact approved
new branch from the qualified target baseline. An existing path, branch,
worktree registration, locked or prunable entry, changed primary checkout, or
common-directory mismatch SHALL refuse before payload writes. Every
installation write and checkpoint command SHALL run in that worktree. The
primary checkout SHALL retain its branch, HEAD, index, status, remotes,
configuration, and bytes. The real Finance acceptance path SHALL retain its
recorded `/home/ubuntu/Dev/finance-codex-toolkit-installation` worktree and
`codex/toolkit-installation` branch; those values SHALL NOT be defaults for
another target.

Direction SHALL NOT authorize upgrade, legacy replacement, product change,
integration removal, destructive recovery, release, push, publication,
deployment, remote mutation, or an unlisted path.

#### Scenario: Exact approved state remains unchanged
- **WHEN** the owner approves every named target effect and the recomputed plans still match
- **THEN** apply may perform only the approved operations and validations

#### Scenario: Any bound input changes
- **WHEN** a source or target identity class, remote, commit, tree, status, classifier result, operation, runtime contract, selected tool, destination, worktree choice, validation, or plan identity differs
- **THEN** apply refuses before writing and returns a new read-only assessment

#### Scenario: Isolated worktree cannot be created exactly
- **WHEN** the approved worktree path, branch, registration, common Git directory, primary checkout state, or baseline differs from the plan
- **THEN** apply refuses before payload writes and leaves the primary checkout unchanged

#### Scenario: Installation runs in the approved worktree
- **WHEN** the exact owner-selected absent path and branch are created from the unchanged qualified baseline
- **THEN** all installation and checkpoint mutations occur only in the linked worktree while the primary checkout retains its branch, HEAD, index, status, remotes, configuration, and bytes

### Requirement: Successful installed state is public, minimal, and written last
After every approved operation and validation passes, the helper SHALL write
`.openspec-kit/install-state.json` last. It SHALL contain only schema and
success result; canonical source identity and commit; target identity class,
safe canonical GitHub identity when present, and target commit; `publicPlanId`;
required OpenSpec version, compatibility revision, resolved runtime identity
and preflight summary; payload roots; canonical custom skill names; exact
contract-selected tool IDs and qualification results; deduplicated repository
roots; generated integration result; managed-block identity; validation
summary; and the plan-bound UTC `assessedAt` timestamp.

Installed state MAY contain the resolved local executable path as
informational preflight evidence. That path SHALL NOT be treated as a portable
runtime identity, replay input, drift condition, or later upgrade gate; every
later operation SHALL run a fresh preflight. Installed state SHALL contain no
other local absolute path, synthetic hosted identity, raw remote, credential,
private execution field, global package command output, product-content hash,
per-file ownership inventory, compatibility promise beyond the recorded exact
contract, or authority claim. The helper SHALL report exact checkpoint
candidates but SHALL NOT stage, commit, push, or publish.

#### Scenario: Later operation resolves OpenSpec elsewhere
- **WHEN** a later use or upgrade resolves the exact compatible OpenSpec runtime at a different local executable path
- **THEN** fresh preflight decides admission and the earlier informational path does not cause drift or block the operation

#### Scenario: Installation validates successfully
- **WHEN** a GitHub-identified or local-only target passes payload, runtime, setup, projection, preservation, link, plan, and diff validation
- **THEN** successful public provenance records only the applicable safe target identity class and is written last without a raw path or invented hosted identity

#### Scenario: Apply fails after writing
- **WHEN** any mutation or validation fails before successful state and checkpoint
- **THEN** the helper reports every known changed path, completed and failed operation, missing successful state, and exact recovery choices without automatic destructive cleanup or fabricated success

## ADDED Requirements

### Requirement: Command-first quickstart routes each target state honestly
The distributable kit SHALL provide one getting-started guide linked from the
source README, kit README, source documentation index, and detailed
installation guide. It SHALL give copyable terminal commands, required working
directory, placeholders, expected result, approval boundary, and next step for
exactly three pathways:

1. create a genuine local Git project with an initial commit and no required
   hosted remote, then use a separate trusted kit clone for clean installation;
2. use a separate trusted kit clone to assess and install into an existing
   clean Git project with no Governance Kit or OpenSpec state; and
3. use the incoming trusted source to assess and upgrade an existing current,
   recognized legacy, damaged, or partial kit-enabled project.

The commands SHALL keep source and target distinct, require an explicit target
worktree path and branch, and separate read-only assessment from later exact
approval. The new-project path SHALL NOT create or require GitHub state. A
repository created or padded only to prove installer acceptance SHALL NOT count
as real-use evidence. Advanced provenance, canary, recovery, and classifier
details MAY remain in linked focused guides, but prerequisites, permissions,
safety stops, and unavailable routes SHALL appear before the reader acts.

#### Scenario: Owner starts a local project
- **WHEN** a reader follows the first command block on a machine with Git and the exact OpenSpec prerequisite
- **THEN** it creates a committed local target with no remote, keeps the trusted source separate, and reaches read-only installation assessment without implying write approval

#### Scenario: Owner installs into an existing clean project
- **WHEN** a reader follows the second command block with a clean committed target
- **THEN** it reaches the same read-only clean-install assessment with an explicit worktree choice and exact later approval stop

#### Scenario: Owner has existing kit state
- **WHEN** the target is current, recognized legacy, damaged, or partial
- **THEN** the third command block routes to staged upgrade assessment rather than attempting clean installation or overwriting governance

#### Scenario: Documented commands are tested
- **WHEN** automated documentation evidence extracts and runs the copyable command sequences in disposable repositories
- **THEN** their observed source/target layout, Git state, assessment class, prompts, and stops match the guide
