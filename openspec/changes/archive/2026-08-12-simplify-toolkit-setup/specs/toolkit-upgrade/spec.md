## MODIFIED Requirements

### Requirement: Toolkit Sync invocation authorizes read-only upgrade assessment
Upgrade SHALL run from a full, clean, committed canonical source checkout whose
sanitized identity is exactly `Domestic0641/openspec-governance-kit`, never
from the target's installed helper. The public repository-root bootstrap
utility SHALL qualify its containing checkout directly and bind its exact
incoming source commit/tree. It SHALL require every source and predecessor
object named by the supported release-evidence graph plus fresh exact OpenSpec
runtime admission. A shallow, filtered, incomplete, dirty, wrong-identity,
partial/promisor, callback-unsafe, submodule-bearing, or unsafely related source SHALL stop before
target inspection or mutation; the utility SHALL NOT fetch automatically or
weaken recognized-current validation. It SHALL reject partial/promisor state
before predecessor or tree traversal, prevent lazy object acquisition, make no
remote contact, and leave the source object database unchanged.

When the owner invokes the bootstrap utility or Toolkit Sync and identifies
one distinct target Git repository, that invocation SHALL authorize source
qualification, the contained generation canary, and one versioned
`recognized-current-assessment/v1` manifest. The manifest SHALL be derived
mechanically from the supported installed-state fields plus the exact incoming
and recorded predecessor distribution manifests. It SHALL allow
callback-neutral Git metadata for identity, commit/tree/status, ancestry,
worktrees/registrations/refs, remotes, and callback safety; the exact installed
state and linked public predecessor evidence; every predecessor/incoming
distribution path; canonical managed `AGENTS.md` block; recorded/generated
OpenSpec integration paths; recorded canonical `osgk-*` projections;
repository Git/OpenSpec configuration paths that can affect execution; and
exact incoming destination/collision paths.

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
- **WHEN** the owner invokes Toolkit Sync from the trusted source and names a distinct target repository
- **THEN** the workflow performs the necessary read-only assessment and produces a result without another read approval or either repository being changed

#### Scenario: Installed helper differs from incoming source
- **WHEN** the valid target contains an older Toolkit Sync helper than the incoming source
- **THEN** the exact incoming source helper remains authoritative and the installed copy receives no execution trust

#### Scenario: Bootstrap obtains the incoming source
- **WHEN** the owner invokes the repository-root utility from a full clean canonical clone
- **THEN** it verifies the exact source commit/tree, required predecessor objects, distribution and release-evidence contracts, and callback-neutral Git state before executing only that incoming helper

#### Scenario: Required source history is unavailable
- **WHEN** the checkout lacks an incoming or predecessor object required by the supported release-evidence graph
- **THEN** assessment stops before reading or writing the target, identifies incomplete clone history, and directs the owner to use a full clone without fetching or relaxing compatibility automatically

#### Scenario: Unrelated product sentinel exists
- **WHEN** a non-allowlisted product file records whether it was opened during assessment
- **THEN** assessment leaves the sentinel unopened and either completes from the exact manifest or stops unsupported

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
