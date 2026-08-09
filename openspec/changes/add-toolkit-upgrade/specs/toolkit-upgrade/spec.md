## Purpose

Define a privacy-gated, approval-bound method that assesses varied Governance
Kit states from one trusted incoming source and produces either a complete
target-specific migration plan or an explicit no-safe-plan result while
preserving project-owned work and recoverable evidence.

## ADDED Requirements

### Requirement: Upgrade begins with the incoming trusted source and fresh admission
Upgrade SHALL run from a clean canonical source checkout whose sanitized
identity is exactly `Domestic0641/openspec-governance-kit`, never from the
target's installed helper. It SHALL bind the incoming source commit and tree,
require fresh exact OpenSpec runtime admission, and name one distinct clean
target Git repository at an exact commit, tree, current branch, status, and
approved mutation topology.

The target MAY have one safe canonical GitHub identity or no remote. Public
local-only identity SHALL contain only its class and non-secret Git object
facts, never its raw or hashed local path. Unsafe, credential-bearing,
multiple, or conflicting remotes SHALL fail closed. Remote drift invalidates
assessment; Toolkit Sync SHALL NOT change remote configuration.

Invocation and admission SHALL authorize no target content read, worktree or
ref creation, write, package mutation, staging, checkpoint, recovery, push, or
publication.

#### Scenario: Incoming source assesses a local-only target
- **WHEN** the owner selects the trusted source and a distinct clean target Git repository with no remote
- **THEN** upgrade may bind private execution location and public local-only Git facts without requiring GitHub or writing either repository

#### Scenario: Installed helper differs from incoming source
- **WHEN** the target contains an older, missing, or damaged Toolkit Sync helper
- **THEN** the exact incoming source helper remains authoritative for assessment and the target copy receives no execution trust

#### Scenario: Target remote state changes
- **WHEN** a remote is added, removed, changed, conflicting, credential-bearing, or unsupported after assessment
- **THEN** apply refuses before writes and requires fresh assessment without modifying remote configuration

### Requirement: Inventory and inspection establish a structurally complete candidate record
Initial assessment SHALL enumerate metadata for every non-Git repository entry:
repository-relative path, entry type, size when applicable, safety-relevant
mode, and tracked/ignored/untracked status. It SHALL not follow links or read
file bytes, excerpts, or content hashes. A dependency, cache, product-data, or
other subtree MAY be represented by one explicit collapsed-root entry only
when the proposed inspection explains the exclusion; uncertain kit relevance
SHALL block apply.

Before content inspection, the workflow SHALL present and obtain exact read
Direction for roots, traversal and no-follow behavior, search patterns,
case/locale semantics, supported encodings, binary handling, exclusions,
candidate-content selection, output treatment, and stop behavior. Approved
search SHALL produce a complete indexed result record. Every inventory entry
SHALL receive exactly one candidate, collapsed-root, or explicit exclusion
record, and every search result SHALL link to one of those records. Exclusions
SHALL state their observed basis and uncertainty; they SHALL NOT rely on an
unbound “governance-adjacent” filter.

A candidate is a file or rule that appears kit-created, kit-managed, generated
by OpenSpec, copied from an earlier wrapper, or in conflict with incoming kit
behavior. Its record SHALL state observed evidence, likely owner, affected
incoming behavior, uncertainty, and proposed disposition. The helper SHALL
prove inventory, search-index, and total-accounting structural closure. One
named read-only migration-plan review, using the separately disclosed and
owner-approved fresh selected-agent/tool identity, SHALL assess semantic
adequacy from the complete private bounded packet. Its result SHALL be `reviewed`,
`reviewed-with-limitations`, or `not-safe`, include findings and limitations,
and be bound into the private plan identity before write approval. Neither
fingerprints nor a version table SHALL define relevance.

#### Scenario: Content-free inventory is sufficient to request reads
- **WHEN** a current, older, damaged, partial, varied, or ambiguous target is inventoried
- **THEN** the owner receives complete metadata or explicit collapsed roots and an exact proposed read scope before any repository-wide text search or candidate-content inspection

#### Scenario: Read approval is withheld or narrower
- **WHEN** the owner rejects or narrows the proposed search or candidate-content scope
- **THEN** the workflow reads only the approved subset, reports resulting uncertainty, and performs no upgrade write

#### Scenario: Candidate is not in a known table
- **WHEN** approved inspection reveals a file or rule matching a candidate definition outside fixed fingerprints
- **THEN** the record includes it with evidence and uncertainty rather than silently ignoring it

#### Scenario: Structural closure does not establish semantic certainty
- **WHEN** every inventory and search entry is accounted for but relevance remains uncertain
- **THEN** the named review records the limitation in the private plan and apply is blocked on `not-safe` or an unresolved limitation

#### Scenario: Semantic review is absent or stale
- **WHEN** the named read-only review is missing, its packet identity differs, or its result is not bound into the current private plan
- **THEN** no apply-ready plan may be approved or replayed

### Requirement: Every candidate receives an explicit owner-reviewable disposition
Every candidate SHALL receive exactly one proposed `preserve`, `replace`,
`remove`, `merge`, or `unresolved` disposition with evidence, likely ownership,
affected behavior, exact read/write effects, order, risk, preservation proof,
recovery consequence, uncertainty, and limitation. Project-owned and unresolved
state SHALL be preserved. Replace or remove SHALL require proved ownership and
an incoming successor or truthful retirement; merge SHALL use only canonical
managed-block composition or exact approved result bytes.

The workflow SHALL produce an apply-ready migration plan only when structural
closure, semantic review, and every disposition are complete. Otherwise it
SHALL produce `no-safe-plan` with exact unresolved evidence and no writes. It
SHALL preserve project governance, instructions, roadmaps, OpenSpec state,
code, data, documentation, CI, Git configuration/history/refs/remotes, ignored
state, and unapproved untracked content.

#### Scenario: Candidate ownership is clear
- **WHEN** inspection proves one candidate is kit-owned and identifies its exact incoming successor
- **THEN** assessment may propose replace or remove with explicit effects and recovery while waiting for owner approval

#### Scenario: Candidate ownership is ambiguous
- **WHEN** project and kit ownership cannot be resolved from approved evidence
- **THEN** the disposition remains unresolved, the path is preserved, and the result is no-safe-plan rather than apply-ready

#### Scenario: Candidate record is incomplete
- **WHEN** an inventory/search entry lacks its required candidate or exclusion record, or a candidate lacks one complete disposition
- **THEN** structural validation fails and no apply-ready plan is emitted

### Requirement: Private packets have an exact non-leaking lifecycle
The skill SHALL send one versioned, length-bounded private request as structured
UTF-8 JSON through helper stdin, never argv. Before invocation it SHALL set
`umask 077`, atomically create an unpredictable identity-bound directory under
an owned temporary parent with mode `0700`, open one no-follow regular result
file with exclusive creation and mode `0600`, and pass only its already-opened
output descriptor to the helper. The helper SHALL validate request schema and
bounds before use, write the versioned private response atomically to that
descriptor, flush and close it, emit only an allowlisted redacted status
envelope on stdout, and use only stable redacted codes on stderr. It SHALL
write no private packet into source or target.

The skill SHALL treat nonzero exit, signal, truncated input/output, schema
error, partial write, descriptor mismatch, or missing flush/close as failure
and SHALL not consume or disclose partial data. Retention or cleanup SHALL be
declared before invocation. Cleanup SHALL close descriptors and use no-follow
identity/type/owner checks before removing only the created files/root;
retention SHALL preserve permissions and report the location only through the
private owner-facing channel. Private roots, refs, contents, hashes, bytes, and
plans SHALL NOT appear in argv, public payloads, stdout, durable evidence,
terminal errors, or logs.

#### Scenario: Private packet storage is required
- **WHEN** an approved inspection or exact-byte merge cannot remain entirely in memory or stdin
- **THEN** the skill uses structured stdin and the pre-opened restricted output descriptor without source, target, argv, stdout, or public-evidence storage

#### Scenario: Private cleanup identity changes
- **WHEN** the private root or file becomes a link or changes identity, type, or ownership expectation
- **THEN** cleanup stops without recursive deletion and reports the retained uncertainty privately

### Requirement: Canonical plans bind inspection, dispositions, compatibility, and replay
Assessment SHALL create distinct canonical private execution and allowlisted
public payloads and identities. Private data SHALL include source/target state,
inventory, approved inspection and complete result index, candidate records,
dispositions, ordered bytes/operations, runtime, tools, topology, validation,
checkpoint, recovery, and fixed assessment time. Public data SHALL exclude raw
remotes, paths, arbitrary branch/ref names, credentials, inspected contents,
product-revealing hashes, temporary paths, and execution-only values; topology
SHALL be represented only by safe allowlisted markers unless the owner
explicitly approves a particular ref disclosure.

Compatibility SHALL be explicit: a valid v1 installed state is accepted as a
predecessor and may upgrade; a valid unapplied v1 installation plan SHALL be
replayed only by its v1 rules or freshly reassessed before v2 use; malformed v1
state SHALL classify as damaged without fabricated predecessor identity; v2
plans/state SHALL use v2 rules; unsupported future versions SHALL fail closed.
A valid predecessor public identity SHALL be linked into v2 state; absent or
invalid predecessor identity SHALL be reported truthfully. Failure SHALL retain
the applicable versioned ledger and require exact reassessment or recovery.

Apply SHALL recompute all observable inputs and both identities. Any drift
SHALL refuse before writes and require new staged assessment and approvals.
The private payload SHALL bind the exact semantic-review packet identity,
result, findings, and limitations; a missing or changed review SHALL be drift.

#### Scenario: Delayed unchanged upgrade is replayed
- **WHEN** apply runs later and every bound public and private input is unchanged
- **THEN** both plan identities match and apply may perform only the approved ordered operations

#### Scenario: Versioned predecessor is interpreted
- **WHEN** assessment encounters a valid v1 state, unapplied v1 plan, malformed v1 state, v2 state, or unsupported future version
- **THEN** it follows the explicit compatibility rule, never fabricates predecessor success, and fails closed where required

#### Scenario: Inspected or uninspected state drifts
- **WHEN** any bound inventory, search result, candidate, Git fact, topology, runtime, or operation changes
- **THEN** apply refuses before writes and returns to fresh staged assessment

#### Scenario: Public evidence is recorded
- **WHEN** source or target evidence records the approved upgrade
- **THEN** it includes only the allowlisted public plan and identity without target roots, arbitrary refs, or inspected private contents

### Requirement: Apply requires exact write approval and approved mutation topology
Target mutation SHALL require exact Direction naming the safe target
disclosure, immutable source, both plan identities, assessment time, every
disposition/operation, runtime, tools, exact private topology, validation,
checkpoint, failure report, and recovery boundary. Read approval, assessment,
or `no-safe-plan` SHALL NOT grant apply authority.

Normal apply SHALL mutate the exact clean current target branch after unchanged
baseline replay, use callback-neutral Git, stage only exact paths, checkpoint
only the approved result, and retain a failure ledger without automatic reset
or cleanup. Optional linked-worktree isolation SHALL be separately selected,
assessed, and approved; it SHALL bind the common Git directory, original
checkout, all existing worktrees/registrations/refs, and only the proposed new
worktree/ref effects. Every existing checkout SHALL retain its HEAD, branch,
index, status, configuration, and bytes outside approved effects.

Proof SHALL compare tracked objects, planned bytes, index blobs, scoped diff,
untracked/ignored effects, refs, registrations, and checkout state. No
unresolved path may be overwritten. Failure after writes SHALL report exact
completed/failed effects and require new exact recovery authority.

#### Scenario: Exact direct-branch approval remains valid
- **WHEN** the clean current-branch baseline and every approved plan input still match
- **THEN** apply performs only the approved writes, validation, staging, and checkpoint on that branch

#### Scenario: Optional worktree approval remains valid
- **WHEN** the owner selected worktree isolation and all checkout, common-Git, registration, ref, path, and plan facts still match
- **THEN** apply creates only the approved optional topology and preserves every existing checkout outside the named effects

#### Scenario: Topology or preservation proof is unsafe
- **WHEN** direct state drifts, optional path/ref exists, registration differs, callbacks cannot be contained, or proof is incomplete
- **THEN** apply refuses or stops without weakening preservation and reports every known effect

#### Scenario: Failure follows one or more writes
- **WHEN** an operation or validation fails before successful installed state
- **THEN** the helper reports the exact ledger and missing success state without destructive reset, cleanup, retry, push, or publication

### Requirement: Upgrade composes the exact incoming payload and records success last
Upgrade SHALL derive the incoming regular tracked payload from the distribution
manifest, compose only the canonical managed `AGENTS.md` block, run supported
OpenSpec update with isolated configuration, preserve upstream-generated
`openspec-*` ownership, and project every canonical incoming `osgk-*` skill.
It SHALL reject links, untracked payload, escape, collision, unsupported types,
or unexpected generated/projection shape and recheck the incoming exact runtime
contract.

Successful installed state SHALL be written last and contain only privacy-safe
source/target facts, valid predecessor public identity when available, public
upgrade plan, runtime contract, payload/workflow inventories, generated
integration, managed block, validation, and fixed assessment time. It SHALL
contain no authority, raw remote, root, arbitrary ref, private content or plan,
or product-content hash.

The state SHALL be valid success only when its exact planned blob is contained
in the verified approved checkpoint at target `HEAD`. Every later consumer
SHALL fail closed otherwise. Checkpoint failure after the helper writes state
SHALL retain the exact dirty checkout or optional worktree and failure ledger
without treating state as success or performing destructive recovery.

#### Scenario: Current installation upgrades successfully
- **WHEN** approved current state is upgraded from one recorded source release to another
- **THEN** the exact incoming payload and integrations validate before new truthful installed state is written last

#### Scenario: Runtime or payload contract fails
- **WHEN** fresh preflight, source payload, generated integration, projection, or validation differs from the approved incoming contract
- **THEN** upgrade stops without reporting success or silently changing the global package or generated ownership

#### Scenario: Upgrade checkpoint does not contain success state
- **WHEN** the planned installed-state blob is absent from the verified approved checkpoint at target `HEAD`
- **THEN** the result is unsuccessful and later consumers fail closed while exact recovery evidence is retained

### Requirement: Source and target checkpoints preserve recoverable upgrade proof
Change Execute SHALL finalize an immutable source checkpoint before any real
target depends on it. Each separately authorized target result SHALL link its
baseline, public plan or no-safe-plan, checkpoint when applicable, observations,
limitations, and recovery state into a source successor without amending a
depended-on source commit. Review invalidation SHALL require exact recovery or
successor-upgrade Direction and SHALL never authorize rollback implicitly.

#### Scenario: Target depends on an immutable source
- **WHEN** a real assessment or upgrade begins
- **THEN** its plan and result name the immutable source checkpoint and source evidence links the target result afterward

#### Scenario: Review invalidates a target result
- **WHEN** a source defect makes an upgraded target unsafe or untrustworthy
- **THEN** execution stops for exact recovery or successor-upgrade authority without rewriting source history or destroying target state

### Requirement: Real varied-state cases prove the method without universal compatibility
Under fresh separate authority, execution SHALL create and install into one
genuine new local repository, upgrade the previously installed Finance target,
and assess `finance-tracker` and `dagster-etl`. Each varied target SHALL receive
the same complete inventory, approved inspection, concrete candidate records,
and plan-or-no-safe-plan result without assuming its version or ownership from
another repository. Apply SHALL occur only for an unchanged approved safe plan.

Finance proof SHALL account for its original checkout, installed worktree, all
then-current worktrees/registrations/refs, and common Git state whether the
chosen upgrade topology is direct or optional-worktree. `finance-tracker`
inspection SHALL include its observed Roadmap Kit 0.2.0 surfaces without
turning them into a version guarantee. `dagster-etl` SHALL be assessed from its
own observed state. One later governed action in each successfully upgraded
target requires separate authority. Planning grants no target or product
access.

#### Scenario: Finance normal upgrade succeeds
- **WHEN** the owner separately approves the unchanged Finance assessment and apply plan
- **THEN** the target records new provenance, preserves all existing checkout and project-owned state, and remains stopped before unapproved product work

#### Scenario: Varied target has a safe plan
- **WHEN** `finance-tracker` or `dagster-etl` inspection supports one complete approved migration plan
- **THEN** only its exact approved effects may be applied and the result claims no compatibility beyond that observed target

#### Scenario: Varied target has no safe plan
- **WHEN** approved inspection leaves ambiguity or an unsafe effect unresolved
- **THEN** the target receives an explicit no-safe-plan result and remains unchanged

#### Scenario: Real-target authority is absent
- **WHEN** any required inventory, content-read, apply, recovery, or later governed-action Direction is missing
- **THEN** execution stops at that gate and reports evidence incomplete without exceeding prior exact authority
