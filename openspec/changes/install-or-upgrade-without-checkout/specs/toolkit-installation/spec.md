## MODIFIED Requirements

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

## ADDED Requirements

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
