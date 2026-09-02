# toolkit-upgrade Specification

## Purpose
Define a safe, approval-bound upgrade from one valid recognized current
Governance Kit installation to one exact incoming source release.
## Requirements
### Requirement: Toolkit Sync invocation authorizes read-only upgrade assessment
Upgrade SHALL run from a qualified direct clean checkout or complete bounded
temporary Git repository whose sanitized identity is exactly
`Domestic0641/openspec-governance-kit`, never from target-installed mutation
logic. The incoming root bootstrap utility SHALL qualify its containing source
directly and bind its exact incoming source commit/tree. It SHALL require every source and predecessor
object named by the supported release-evidence graph plus fresh exact OpenSpec
runtime admission. A shallow, filtered, incomplete, dirty, wrong-identity,
partial/promisor, callback-unsafe, submodule-bearing, or unsafely related source
SHALL stop before target inspection or mutation; the utility SHALL NOT contact the network after acquisition freeze or weaken
recognized-current validation. It SHALL reject
partial/promisor state before predecessor or tree traversal, prevent lazy
object acquisition, make no remote contact, and leave the source object
database unchanged.

When the owner invokes the repository-root utility and identifies one distinct
target Git repository, that invocation SHALL authorize source qualification,
the contained generation canary, and one versioned
`recognized-current-assessment/v1` manifest. The manifest SHALL be derived
mechanically from the supported installed-state fields plus the exact incoming
and recorded predecessor distribution manifests. It SHALL allow
callback-neutral Git metadata for identity, commit/tree/status,
ancestry, worktrees/registrations/refs, remotes, and callback safety; the exact
installed state and linked public predecessor evidence; every
predecessor/incoming distribution path; canonical managed `AGENTS.md` block;
recorded/generated OpenSpec integration paths; recorded canonical `osgk-*`
projections; repository Git/OpenSpec configuration paths that can affect
execution; and exact incoming destination/collision paths.

Every content entry SHALL be an NFC-normalized repository-relative path with
an expected entry type, no-follow rule, maximum byte size, and exact UTF-8 or
binary treatment. The workflow SHALL NOT open unrelated product, data,
documentation, dependency, cache, ignored, or untracked contents. A required
path outside the manifest, unsafe type/link, oversize/undecodable managed text,
or unresolved collision SHALL classify the target unsupported rather than
widening reads. Invocation SHALL require no second content-read approval.
Assessment SHALL write neither source nor target. It SHALL keep raw local
paths, arbitrary refs, credentials, and product contents out of durable public
evidence and unredacted diagnostics.

Invocation SHALL authorize no target mutation, staging, checkpoint, recovery,
remote change, global package installation, unrelated package mutation, push,
publication, or product work.

#### Scenario: Named target is assessed
- **WHEN** the owner invokes the repository-root utility from the trusted source and names a distinct target repository
- **THEN** the workflow performs the necessary read-only assessment and produces a result without another read approval or either repository being changed

#### Scenario: Installed helper differs from incoming source
- **WHEN** the valid target contains an older managed distribution than the incoming source
- **THEN** the exact incoming source engine remains authoritative and target-installed implementation receives no execution trust

#### Scenario: Bootstrap obtains the incoming source
- **WHEN** the owner invokes the repository-root utility from a qualified direct or bounded temporary source
- **THEN** it verifies the exact source commit/tree, required predecessor objects, distribution and release-evidence contracts, and callback-neutral Git state before executing only that incoming engine

#### Scenario: Required source history is unavailable
- **WHEN** the checkout lacks an incoming or predecessor object required by the supported release-evidence graph
- **THEN** assessment stops before reading or writing the target, identifies incomplete clone history, and directs the owner to repeat bounded acquisition or use a qualified direct source without relaxing compatibility

#### Scenario: Unrelated product sentinel exists
- **WHEN** a non-allowlisted product file records whether it was opened during assessment
- **THEN** assessment leaves the sentinel unopened and either completes from the exact manifest or stops unsupported

### Requirement: Upgrade accepts only a valid recognized current installation
Assessment SHALL require one valid supported installed-state schema and an
exact bounded predecessor evidence graph.

For v1, the graph SHALL bind the state's recorded installation baseline commit,
source commit/tree, public plan ID, exact unchanged state blob, and the
authoritative source-side installation evidence that names the result
checkpoint, its parent/tree/path set, and public plan ID. The named checkpoint
SHALL be an ancestor of current target `HEAD`; its parent SHALL equal the state
baseline; its committed state blob and managed paths SHALL match the recorded
source commit and v1 distribution contract. All later commits on the ancestry
path MAY change project-owned paths, including content outside the one marked
Governance Kit block in root `AGENTS.md`, but SHALL leave the exact state blob,
canonical managed block, and every other managed, generated, or projected
surface unchanged.

For v2, installed state and its public plan SHALL record the applied-from
baseline, predecessor public identity, source commit/tree, operation path set,
and planned checkpoint identities. Assessment SHALL locate exactly one ancestor
checkpoint of current target `HEAD` whose parent is the applied-from baseline,
whose path set and exact state blob match that public plan, and whose checkpoint
identities match the recorded result. Later project-only commits are permitted
under the same unchanged-managed-surface rule. An `AGENTS.md` checkpoint
identity SHALL prove the exact installed result but SHALL NOT make surrounding
project-owned content a managed surface after that checkpoint. Assessment SHALL
extract and validate exactly one bounded managed block in both the checkpoint
and current `AGENTS.md`, require the checkpoint block to match its recorded
source, and require the current block to remain byte-identical to that
checkpoint block.

Ancestry and exact managed-path, block, and blob comparison SHALL use bounded
Git object inspection only; it SHALL NOT search unrelated history or product
contents. The complete current `AGENTS.md` MAY be read only as the allowlisted
managed-block container and SHALL remain bound to assessment and apply replay
through the exact target commit/tree and assessment manifest. If the
authoritative v1 source evidence, required source objects, unique v2 checkpoint,
public plan, ancestry, exact state blob, managed identities, or canonical
managed block is missing, malformed, ambiguous, conflicting, modified, or
unavailable, assessment SHALL fail closed.

This change SHALL consume a valid v1 installed state as the supported
predecessor and emit v2 state after success. Valid v2 state SHALL use v2 rules.
A fully valid recognized v2 installation whose recorded source commit and tree
equal the exact incoming verified release SHALL return `already-current` as a
successful no-op before plan disclosure or mutation approval. It SHALL make no
target write or checkpoint. Source equality SHALL NOT bypass any v2 state,
checkpoint, public-plan, ancestry, managed-block, or other managed-surface
validation. Malformed v1/v2, unsupported future versions, missing or
uncheckpointed state, recognized legacy, damaged, partial, ambiguous, Roadmap
Kit, modified managed block, or locally divergent wrapper state SHALL fail
closed without an upgrade plan or mutation and SHALL point to unsupported-state
guidance. The workflow SHALL NOT attempt repository archaeology, ownership
inference, preserve/replace/remove/merge dispositions, arbitrary repair, or
generic migration.

#### Scenario: Valid current predecessor is recognized
- **WHEN** installed state, checkpoint, provenance, payload, integration, managed block, and skill inventory satisfy the supported current contract
- **THEN** assessment may produce an exact recognized-current upgrade plan

#### Scenario: Valid v2 target already contains the incoming release
- **WHEN** complete v2 recognition succeeds and the recorded installed source commit and tree equal the incoming release commit and tree
- **THEN** assessment reports `already-current` without constructing a mutation plan, requesting approval, writing the target, or creating a checkpoint

#### Scenario: Project commits follow installation
- **WHEN** the recognized result checkpoint is an ancestor of current `HEAD` and later commits change only project-owned paths
- **THEN** the target remains recognized current when the state blob and every managed surface retain their exact recorded identities

#### Scenario: Project commits change surrounding root instructions
- **WHEN** those later project commits change content outside the one valid marked `AGENTS.md` block and every actual managed surface remains unchanged
- **THEN** the target remains recognized current and assessment does not classify the complete `AGENTS.md` file as a managed surface

#### Scenario: Managed block changes after installation
- **WHEN** later commits remove, duplicate, damage, ambiguously bound, or change the installed managed block
- **THEN** assessment reports the exact managed-block mismatch and stops before proposing or performing upgrade

#### Scenario: Another managed surface changes after installation
- **WHEN** later commits change installed state, public-plan evidence, kit payload, generated integration, projected skills, or another managed surface
- **THEN** assessment reports the applicable managed-state or managed-surface mismatch and stops before proposing or performing upgrade

#### Scenario: Target is unsupported or non-current
- **WHEN** state is missing, malformed, unsupported, legacy, damaged, partial, ambiguous, Roadmap Kit based, locally divergent, or not contained in its recorded checkpoint
- **THEN** assessment reports the exact supported-current mismatch and stops without proposing or performing migration

### Requirement: Canonical upgrade plans bind recognized predecessor and replay
Assessment SHALL produce distinct canonical private execution and allowlisted
public payloads and SHA-256 identities over RFC 8785 UTF-8 bytes. The execution
payload SHALL bind sanitized source and target identity class; source/target
commits, trees, clean status, and private roots/refs; valid predecessor state
and public identity; exact payload, managed-block, OpenSpec, generated-workflow,
and tool-projection operations; runtime admission; mutation topology;
callback-neutral Git inputs; validation; checkpoint; failure/recovery; and one
fixed UTC assessment time.

The public payload SHALL contain only portable safe source/target facts,
predecessor public identity, operation inventory, runtime contract, safe
topology marker, validation/checkpoint intent, and assessment time. It SHALL
exclude raw remotes, local roots, arbitrary refs, credentials, product content
or hashes, command output, temporary paths, and execution-only fields. Neither
digest SHALL feed its own input.

Apply SHALL recompute every observable source, target, predecessor, runtime,
payload, operation, topology, validation, checkpoint, and recovery input plus
both identities. Any drift SHALL refuse before writes and require a new
assessment and mutation approval.

#### Scenario: Delayed unchanged plan is replayed
- **WHEN** apply runs later and every bound input is unchanged
- **THEN** both plan identities match and apply may perform only the approved operations

#### Scenario: Any plan input drifts
- **WHEN** source, target, predecessor, Git state, runtime, payload, operation, topology, validation, checkpoint, recovery, or plan identity differs
- **THEN** apply refuses before writes and returns a new read-only assessment

#### Scenario: Public evidence is recorded
- **WHEN** source or target evidence records the upgrade
- **THEN** it uses only the allowlisted portable public plan and identity without private roots, refs, credentials, or product contents

### Requirement: Apply requires exact mutation approval and approved topology
Target mutation SHALL require exact Direction naming the safe target
disclosure, immutable source, both plan identities, predecessor, every ordered
write, runtime, selected tools/roots, exact private topology, validation,
checkpoint, failure report, and recovery boundary. Invocation and assessment
SHALL NOT grant apply authority.
The bootstrap utility SHALL present those facts in one plain-language
interactive disclosure and bind the owner's exact confirmation to both plan
identities. It SHALL not require the owner to copy plan IDs, construct JSON,
or invoke assessment/apply helper modes manually.

Normal apply SHALL mutate the exact clean current target branch after unchanged
replay, use the contained Git environment, stage exact approved paths, and
create and verify only the approved checkpoint. Optional linked-worktree
isolation SHALL be separately selected and approved and SHALL bind the common
Git directory, every existing checkout/worktree/registration/ref, exact absent
path/private new ref, and sole proposed topology effects. Every existing
checkout SHALL retain its HEAD, branch, index, status, remotes, configuration,
and bytes outside approved effects.

Proof SHALL compare tracked objects, planned bytes, index blobs, scoped diff,
untracked/ignored effects, refs/registrations, and checkout state. Failure
SHALL retain exact changed state and ledger and require later recovery
Direction; no destructive reset, cleanup, retry, push, or publication occurs
automatically.

#### Scenario: Exact direct-branch approval remains valid
- **WHEN** the clean current-branch baseline and approved plan still match
- **THEN** apply performs only the approved writes, validation, staging, and checkpoint there

#### Scenario: Optional worktree approval remains valid
- **WHEN** optional isolation and every common-Git, checkout, registration, ref, path, and plan fact still match
- **THEN** apply creates only the approved optional topology and preserves every existing checkout outside named effects

#### Scenario: Apply fails after writes
- **WHEN** an operation, validation, staging, checkpoint, or verification step fails
- **THEN** the workflow reports exact effects and retains state for inspection or later approved recovery without fabricated success

### Requirement: Upgrade reuses the exact incoming kit and records checkpoint-bound success
Upgrade SHALL derive regular tracked payload from
`.openspec-kit/distribution.txt`, compose only the canonical managed
`AGENTS.md` block, run supported OpenSpec update with isolated configuration,
preserve upstream-generated `openspec-*` ownership, project every canonical
incoming `osgk-*` skill, and recheck the incoming exact runtime contract. It
SHALL reject links, untracked payload, escape, collision, unsupported types,
or unexpected generated/projection shape.

The helper SHALL write v2 installed state last with only privacy-safe
source/target facts, valid predecessor public identity, public plan, runtime,
payload/workflow inventories, generated integration, managed block,
validation, safe topology, and fixed assessment time. It SHALL be valid success
only when its exact planned blob is contained in the verified approved
checkpoint at target `HEAD`; every later consumer SHALL fail closed otherwise.

#### Scenario: Current installation upgrades successfully
- **WHEN** a valid recognized predecessor is upgraded under the unchanged approved plan
- **THEN** the incoming payload and integrations validate and exact installed state is contained in the verified checkpoint at target `HEAD`

#### Scenario: Runtime, payload, or checkpoint contract fails
- **WHEN** runtime, payload, integration, projection, validation, or checkpoint differs from the approved contract
- **THEN** upgrade reports no success and retains exact non-destructive failure/recovery evidence

### Requirement: Finance proves the recognized-current production loop
Change Execute SHALL finalize an immutable clean source checkpoint before
Finance assessment and invoke the repository-root utility from that exact
checkpoint. The utility MAY qualify the source, run its temporary canary, and
perform the read-only Finance assessment without another read approval. It
SHALL require exact mutation Direction before apply, preserve the original
checkout and every existing worktree/common-Git fact, upgrade only from
Finance's valid recorded installation predecessor, checkpoint the exact
result, and link privacy-safe public evidence into a source successor.

Runtime/workflow discovery and one legitimate governed Finance action SHALL be
verified afterward; the governed product action requires separate authority.
Planning and source execution SHALL grant no target mutation or product work.
The proof SHALL use no package build, tarball digest, embedded bundle, npm
execution, or reconstructed temporary source clone.

#### Scenario: Finance recognized-current upgrade succeeds
- **WHEN** the root utility from the immutable clean source checkpoint recognizes Finance's valid predecessor and the owner approves the unchanged mutation plan
- **THEN** it records exact incoming provenance at verified `HEAD`, preserves project and Git state, and remains stopped before unapproved product work

#### Scenario: Finance is not a valid current predecessor
- **WHEN** fresh assessment cannot validate the supported recognized-current contract
- **THEN** Finance remains unchanged and the real-use evidence is incomplete rather than invoking messy migration

### Requirement: Supported tagged checkpoints compose with recognized-current upgrade

A later supported Governance Kit release SHALL use its documented annotated
tag to select one exact incoming source commit and tree. Recognized-current
upgrade SHALL continue to compare that exact incoming identity with the
installed source commit/tree and SHALL accept only a supported predecessor
whose committed evidence and required predecessor object closure satisfy the
existing contract. The tag name SHALL NOT replace, broaden, or infer those
identity and compatibility facts.

#### Scenario: Supported predecessor upgrades to a later release
- **WHEN** an owner selects a later supported tag and invokes `./osgk` for a valid recognized-current installation from a supported predecessor retained in the incoming source object closure
- **THEN** upgrade binds the plan and result to the exact incoming and predecessor commit/tree facts and may produce the existing recognized-current upgrade route

#### Scenario: Exact supported release is already installed
- **WHEN** the installed valid current source commit and tree equal the exact commit and tree selected by the incoming supported tag
- **THEN** the existing `already-current` result remains a successful no-op without relying on tag-name equality

#### Scenario: Tag exists without supported predecessor proof
- **WHEN** an incoming tag resolves successfully but installed evidence, predecessor support, or required object closure does not satisfy the existing recognized-current contract
- **THEN** upgrade remains unsupported and the tag grants no compatibility or mutation authority

### Requirement: Installed repositories expose a target-bound upgrade entry point
A Governance Kit installation SHALL expose one small launcher that resolves
and freezes only the Git root containing the launcher through structural path
checks and starts the same private-release-acquisition path used by external
bootstrap. The installed launcher SHALL only discover that candidate target,
acquire and verify the incoming release, invoke its installer, and clean up
owned temporary material. It SHALL NOT decide whether installed state is
recognized, current, damaged, or unsupported and SHALL NOT mutate with older
installed implementation authority.

#### Scenario: Owner upgrades from the installed repository
- **WHEN** an owner invokes the installed upgrade entry point from a repository containing the launcher
- **THEN** the launcher binds that exact repository root, acquires one verified newer stable release, and lets only the incoming installer assess and offer the recognized-current upgrade

#### Scenario: Exact current release is installed
- **WHEN** the same entry point acquires the release already recorded by a completely valid current installation
- **THEN** the incoming installer returns the accepted `already-current` successful no-op without mutation approval, target writes, or a checkpoint

#### Scenario: Invocation is not inside a recognized installation
- **WHEN** structural path checks cannot bind exactly one containing Git root
- **THEN** the launcher stops without interpreting installed state or guessing a repository and directs the user to external bootstrap

### Requirement: Minimally acquired predecessor evidence supports recognition
Incoming upgrade assessment SHALL accept a bounded, fully present,
non-promisor Git object graph acquired under the private-release-acquisition
contract when it contains the selected incoming identity and every exact
supported predecessor object and source-side evidence required by the existing
v1 and v2 recognition rules. It SHALL NOT require unrelated repository history
or relax any installed-state, checkpoint, ancestry, managed-surface, plan, or
compatibility validation.

#### Scenario: Required predecessor closure is present
- **WHEN** bounded acquisition provides the exact incoming release and the declared predecessor evidence required for the target's installed identity
- **THEN** assessment applies the existing recognized-current checks and may produce the same upgrade or `already-current` result as a qualified full clone

#### Scenario: Required predecessor closure is absent
- **WHEN** any predecessor object or authoritative source-side evidence needed by recognition is missing or ambiguous
- **THEN** assessment stops unsupported before target mutation and neither fetches unrelated history nor infers compatibility from tag names

### Requirement: Source-free upgrade retains existing mutation consent
Acquisition and installed-launcher invocation SHALL authorize only read-only
release and target assessment. Upgrade mutation SHALL still require the
incoming installer's fresh interactive confirmation bound to the unchanged
source, target, predecessor, plan, ordered effects, validation, checkpoint,
failure, and recovery facts.

#### Scenario: Owner approves an unchanged upgrade plan
- **WHEN** incoming assessment recognizes the target and the owner confirms the exact displayed plan in the same interactive process
- **THEN** only the incoming installer performs and verifies the accepted upgrade operations and local checkpoint

#### Scenario: Approval is absent or stale
- **WHEN** the owner declines, invocation is noninteractive, or any bound acquisition or target fact drifts
- **THEN** upgrade performs no unapproved target mutation and requires a fresh assessment
