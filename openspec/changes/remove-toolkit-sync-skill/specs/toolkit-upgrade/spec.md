## MODIFIED Requirements

### Requirement: Repository-root invocation authorizes read-only upgrade assessment
Upgrade SHALL run from a full, clean, committed canonical source checkout whose
sanitized identity is exactly `Domestic0641/openspec-governance-kit`, never
from target-installed implementation. The public repository-root bootstrap
utility SHALL qualify its containing checkout directly and bind its exact
incoming source commit/tree. It SHALL require every source and predecessor
object named by the supported release-evidence graph plus fresh exact OpenSpec
runtime admission. A shallow, filtered, incomplete, dirty, wrong-identity,
partial/promisor, callback-unsafe, submodule-bearing, or unsafely related source
SHALL stop before target inspection or mutation; the utility SHALL NOT fetch
automatically or weaken recognized-current validation. It SHALL reject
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

#### Scenario: Target contains an older installed distribution
- **WHEN** the valid target contains an older managed distribution than the incoming source
- **THEN** the exact incoming source engine remains authoritative and target-installed implementation receives no execution trust

#### Scenario: Bootstrap obtains the incoming source
- **WHEN** the owner invokes the repository-root utility from a full clean canonical clone
- **THEN** it verifies the exact source commit/tree, required predecessor objects, distribution and release-evidence contracts, and callback-neutral Git state before executing only that incoming engine

#### Scenario: Required source history is unavailable
- **WHEN** the checkout lacks an incoming or predecessor object required by the supported release-evidence graph
- **THEN** assessment stops before reading or writing the target, identifies incomplete clone history, and directs the owner to use a full clone without fetching or relaxing compatibility automatically

#### Scenario: Unrelated product sentinel exists
- **WHEN** a non-allowlisted product file records whether it was opened during assessment
- **THEN** assessment leaves the sentinel unopened and either completes from the exact manifest or stops unsupported
