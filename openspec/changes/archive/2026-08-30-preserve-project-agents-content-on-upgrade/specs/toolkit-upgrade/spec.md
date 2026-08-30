## MODIFIED Requirements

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
