## MODIFIED Requirements

### Requirement: Complete-plan readiness has one shared result contract

The canonical complete-plan rule SHALL define one readiness result used by Change Initiate and Plan Review. The result SHALL identify the schema-reported artifacts and complete tracked task ledger inspected and state the outcome for canonical planning-object placement, stable evidence and acceptance labels, delta archive applicability, coherent delivery-only tasks, and the applicable failure route. When a plan states the specification result of its proposed delta operations, the readiness result SHALL compare that result with the actual accepted requirements, their complete scenarios, and the proposed operations before recording readiness, including any planned removal of duplicate scenarios. A later lifecycle phase MAY apply the reviewed operation but SHALL NOT be the first phase to discover a discrepancy already visible in those planning sources. Readiness SHALL NOT require planning to predict results that depend on implementation or runtime state. OpenSpec status and strict validation SHALL remain required inputs but SHALL NOT substitute for these observations.

Change Initiate SHALL invoke the shared rule immediately before its first-plan checkpoint. Plan Review SHALL invoke it independently in the presiding context before rigor selection, isolated-reviewer configuration, packet freeze, or dispatch. Each lifecycle consumer SHALL retain only its local trigger, consequence, and reference to this shared contract.


Readiness SHALL also start from the plan’s material behavior and identify the smallest relevant accepted requirement and scenario set. Each affected owner SHALL have a proposed delta or an evidence-backed unchanged-compatible conclusion; an inventory limited to listed deltas SHALL NOT prove completeness.

#### Scenario: Shared readiness result passes at both gates
- **WHEN** Change Initiate and presiding Plan Review inspect the same eligible complete-plan candidate
- **THEN** each records the shared result at its own gate without copying the result contract into its lifecycle procedure

#### Scenario: Shared readiness result fails
- **WHEN** the shared check finds a misplaced planning object, unstable label, inapplicable delta, composite task, or later lifecycle work in the task ledger
- **THEN** the invoking workflow records the failed observation and applies the shared failure route before checkpointing or reviewer dispatch

#### Scenario: Stated specification result contradicts the planning sources
- **WHEN** a plan states that removing four duplicate scenarios will leave 12 titles but the accepted requirement, complete scenarios, and proposed delta operation show that 14 valid scenarios will remain
- **THEN** readiness fails with the two omitted titles identified before the plan is checkpointed or dispatched for substantive review

#### Scenario: Materially affected accepted owner is absent from the delta set
- **WHEN** every listed delta is coherent but material planned behavior affects an accepted owner absent from the delta set and no reasoned unchanged-compatible result exists
- **THEN** readiness fails and identifies that owner before first-plan checkpoint or substantive Plan Review

### Requirement: Meaningful reliance makes a checkpoint immutable

Operations SHALL distinguish an unpublished, dependency-free working `HEAD`
from a meaningful reliance boundary. The working `HEAD` MAY be amended only
when every existing safe-amend predicate passes. A checkpoint SHALL remain
immutable once it has been reviewed, published, referenced by evidence,
acceptance, an identity-bearing durable handoff, or downstream work, accepted, or otherwise relied upon.
Later correction SHALL preserve every relied-upon predecessor and use one coherent linked successor for each qualified correction batch on the same governed change lineage. A previously published successor SHALL NOT create a lifetime limit that blocks a later required acceptance record or newly discovered within-plan correction; the owning lifecycle SHALL classify and checkpoint that later result normally while preserving all earlier identities. Review and
validation SHALL repeat only the checks whose code basis, assumptions, claims,
or evidence dependencies the correction invalidates.


An exact identity is meaningfully relied upon when an actor or artifact needs that commit to recover, verify, compare, accept, reference, or continue. Same-context procedural continuation alone SHALL NOT create reliance. Publication remains amendment-unsafe without a named consumer. A durable exact-state transfer SHALL preserve its checkpoint.

#### Scenario: Unpublished working HEAD remains safely amendable
- **WHEN** the expected working commit is unpublished, dependency-free `HEAD`, its base and tree are reliable, all dirt is run-owned, and every existing publication and amendment safety check passes
- **THEN** the owning workflow may amend that working commit under the existing safe-amend procedure

#### Scenario: Review relies on the checkpoint
- **WHEN** a checkpoint identity is used as the review baseline or result
- **THEN** later correction preserves that identity and creates a linked successor instead of amending, rebasing, squashing, or otherwise replacing it

#### Scenario: Published correction is followed by explicit acceptance
- **WHEN** a reviewed correction successor was published before the owner records a still-required Human Acceptance result
- **THEN** the workflow preserves the published successor and records acceptance in a normal linked lifecycle checkpoint without requiring an override of checkpoint safety

#### Scenario: Successor affects one check
- **WHEN** a successor correction changes only the basis of one focused check and preserves all other reviewed claims and assumptions
- **THEN** the workflow repeats that affected check and preserves unaffected review and evidence rather than requiring complete re-review

#### Scenario: Same-context correction continuation has no intermediate reliance
- **WHEN** Review routes an authorized correction in the same context and worktree and no actor requires the intermediate SHA
- **THEN** Operations may continue the qualified correction batch without a durable intermediate identity

### Requirement: Governed handoffs transfer a verified exact checkpoint

Before issuing a runnable exact-state handoff, OSGK SHALL establish the recipient’s actual access route. Supported same-session or shared-local transfer SHALL verify the exact local checkpoint without a remote push solely for handoff. When the recipient needs remote access, OSGK SHALL first qualify publication authority, publish the exact checkpoint to the canonical remote and same-named branch without force, and independently verify the remote object ID and ancestry. Unavailable authority, unsafe ancestry, failed publication, or unverifiable access SHALL stop the outgoing handoff.

For a remote incoming handoff, OSGK SHALL fetch the named branch and verify the referenced commit exists on that branch before provisioning. A newer remote tip SHALL NOT replace the exact checkpoint. For a verified shared-local or same-session transfer, the recipient SHALL verify the local exact identity and placement without an unnecessary fetch. Ordinary identity, occupancy, divergence, and cleanliness guards continue to apply.

The handoff SHALL use the smallest verified recipient access route: supported same-session or shared-local access without an unnecessary remote push, or qualified publication and exact-checkpoint verification for a different environment. No runnable continuation SHALL be issued without verified access.

#### Scenario: Exact outgoing commit is published and independently verified
- **WHEN** an authorized outgoing checkpoint handoff requires remote access
- **THEN** publication uses the exact commit and same-named remote branch without force, and independent remote observation proves that exact object ID before the handoff is issued

#### Scenario: Incoming checkpoint is absent locally before fetch
- **WHEN** a remote incoming handoff names a commit not yet available in the local object database
- **THEN** OSGK fetches the named branch and verifies the commit before reporting availability or attempting provisioning

#### Scenario: Remote branch has advanced after the handoff
- **WHEN** the fetched named branch contains a descendant of the referenced checkpoint
- **THEN** OSGK verifies the referenced commit's ancestry and retains that exact required checkpoint, preserving local conflict guards instead of substituting the remote tip

#### Scenario: Transfer verification fails
- **WHEN** required remote push verification, incoming fetch, commit existence or named-branch ancestry cannot be established
- **THEN** OSGK reports the failed transfer and does not issue a successful outgoing handoff or provision from an unverified incoming checkpoint

#### Scenario: Recipient lacks verified checkpoint access
- **WHEN** the recipient cannot access the exact checkpoint through a qualified local or remote route
- **THEN** the handoff stops with the missing authority or transfer blocker rather than presenting a runnable continuation
