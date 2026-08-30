## Context

See [proposal.md](proposal.md) for the defect and owner-visible outcome. The
existing writer reconstructs the file by replacing the bytes between the two
Governance Kit markers, but it also adds a final newline when the reconstructed
file lacks one. Recognition fails earlier because v1 path comparison and v2
`managedIdentities` handling both treat `AGENTS.md` as an indivisible managed
path; apply also needs the small final-newline correction to preserve every
surrounding project-owned byte.

The observed Dagster ETL target has trustworthy v2 provenance and a clean
history. Its only recorded managed-identity mismatch is the complete
`AGENTS.md` blob; direct comparison shows that the marked block is unchanged
and only the project-owned prefix changed. The accepted architecture already
assigns ownership of the surrounding bytes to the project.

## Goals / Non-Goals

**Goals:**

- Give v1 and v2 recognition one explicit content-scoped rule for the managed
  block while retaining exact file-level rules for every other managed path.
- Keep old valid v1 and v2 installed-state records upgradeable without
  fabricating state or requiring a state-schema migration.
- Bind the complete current `AGENTS.md` input across assessment, approval,
  replay, write, checkpoint, and repeat invocation.
- Prove the behavior through focused fixtures and the closest safe real
  workflow.

**Non-Goals:**

- No generic merge, repair, ownership inference, variant migration, or
  tolerance for drift inside the managed block.
- No change to clean installation's tracked-`AGENTS.md` exception or to the
  definition of any other managed path.
- No automatic Dagster ETL mutation, source release, publication, or remote
  effect during implementation.

## Decisions

### 1. Treat `AGENTS.md` as a managed container with one content-scoped managed surface

Recognition will remove root `AGENTS.md` from the set passed to whole-path
post-checkpoint drift comparison. It will instead parse the checkpoint and
current file with the existing exact-marker rules and compare the extracted
block byte-for-byte. The checkpoint block must also equal the canonical block
from the predecessor source commit.

This directly implements the established ownership boundary and reuses the
existing parser and predecessor-source evidence. Treating the whole file as
managed was rejected because it reproduces the defect. Ignoring the file
entirely was rejected because it would permit managed-block drift.

### 2. Preserve v2 state compatibility and clarify identity meaning

Existing v2 `managedIdentities` will remain checkpoint-result evidence. The
recorded complete `AGENTS.md` blob must still match the located installation or
upgrade checkpoint, proving that the historical checkpoint is the exact
recorded result. It will no longer be used to assert that the complete current
file is unchanged after that checkpoint. The current block receives the
separate content-scoped comparison.

Adding a new state schema or rewriting installed state was rejected: the
existing record contains sufficient trustworthy evidence, and migration would
create unnecessary compatibility and recovery risk. Future state may add an
explicit block digest only if implementation shows it materially improves
clarity without weakening old-record support; it is not required by this plan.

### 3. Bind surrounding project content through replay, not ownership

Assessment may read the complete root instruction file because it is already
an allowlisted managed-block container. The target commit/tree, manifest entry,
and recomputed plan identities bind its exact pre-upgrade bytes. Any change
between assessment and apply therefore stops before writes. After replay, the
writer will replace exactly one block and preserve the prefix and suffix
byte-for-byte, including whether project-owned content after the end marker has
a final newline.

The writer must not normalize surrounding whitespace or append a newline after
reconstruction. This separates two facts that were conflated: project ownership
permits later project commits, while exact replay still prevents an approved
plan from being applied to different input.

### 4. Exercise both record generations and the real operator entry path

Focused tests will cover v1 and v2 predecessors with project-only prefix and
suffix changes, including noncanonical surrounding whitespace and an end marker
at EOF without a final newline; block changes and malformed markers; other
managed drift; and assessment-to-apply input drift. A disposable clone of the
observed Dagster ETL checkpoint will exercise the repository-root command from
assessment through approval, checkpoint verification, and `already-current`
repeat.

The real-project check will use sanitized assertions and preserve no private
path, remote, or product content in durable evidence. It may use the local
repository as an authorized source for a disposable clone but will not mutate
that checkout or contact its remote.

## Risks / Trade-offs

- **A path-level helper could silently exempt more than the block.** → Keep the
  exception local to root `AGENTS.md`, require exact marker parsing, and retain
  whole-file identity checks at the recorded checkpoint.
- **Old v2 field naming may suggest whole-file ownership.** → Specify and test
  checkpoint-evidence semantics; avoid a schema migration unless code review
  finds ambiguity that cannot be resolved safely.
- **Marker parsing differences could split assessment and apply behavior.** →
  Use one canonical extraction/boundary routine and test missing, duplicate,
  reversed, malformed, and changed markers through both paths.
- **A real-project fixture could leak repository information or become
  brittle.** → Run against a disposable local clone, record only release,
  commit/tree, path-level outcomes, and safe hashes needed for claims, and keep
  deterministic synthetic fixtures as the regression contract.

## Migration Plan

1. Implement and validate the corrected recognition against synthetic v1/v2
   fixtures and the disposable Dagster ETL clone.
2. Preserve compatibility with existing state records; perform no target-state
   rewrite outside the ordinary approved upgrade transaction.
3. After independent review and Human Acceptance, complete and publish a later
   release through the existing release procedure.
4. Invoke that canonical release's installer separately against Dagster ETL;
   its ordinary disclosure and exact `approve` gate remain mandatory.

Rollback before publication is ordinary Git restoration of the reviewed
implementation checkpoint. After a release is published, preserve its
immutable tag and correct any newly found defect in a later release.
