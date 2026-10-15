# Variant-upgrade evidence

## Evidence source and privacy boundary

This evidence is distilled from one completed migration of a substantial
project repository from retired Roadmap Kit state to OpenSpec Governance Kit.
The archived OpenSpec proposal, design, tasks, plan review, findings, and
execution evidence are the durable primary sources. Relevant local agent
session records corroborated the sequence of stops, owner decisions, and
corrections but are not retained or identified here because they contain
private paths and conversational context.

The case is direct evidence for one complex predecessor migration. It is not
evidence that every damaged, partial, locally modified, or unknown installation
has the same shape.

## What the migration demonstrated

### Unsupported state is composite

The repository was not merely an old payload. It combined a retired kit marker
and lifecycle, generated integration from an older runtime, project-owned
governance and domain skills, accepted specifications and active changes,
legacy agent adapters, local documentation and roadmap rules, planned-path
collisions, and Git transform attributes affecting candidate managed files.

A single classifier label correctly stopped the supported installer, but it
did not contain enough detail to plan the migration. The migration needed
path-level and instruction-level ownership evidence.

### Preparation can bridge to a supported boundary

The safe route was:

1. bind the target and incoming release to exact Git identities;
2. inventory candidate managed, generated, project-owned, historical, and
   retired surfaces;
3. assign explicit dispositions and preserve unique project behavior;
4. create a target-owned cleanup checkpoint without inventing install state;
5. prove in a disposable clone that the real incoming installer classified
   that exact checkpoint as clean-install eligible and made no assessment-time
   mutation; and
6. invoke the released installer separately so it alone generated managed
   surfaces, public plan/state, provenance, and the installation checkpoint.

This is evidence for a reusable prepare-and-re-enter pattern. It is not a
reason to weaken the normal installer's unsupported-state stop.

### Ownership reconciliation dominated the work

The difficult work was not copying the distribution. It included:

- distinguishing kit-owned, generated, project-owned, historical, and
  migration-controlled paths;
- comparing overlapping instructions at statement level;
- preserving accepted OpenSpec history while reconciling current contracts;
- finding stale live references to retired commands and adapters;
- checking generated skill shape, project skill discoverability, links, and
  residue;
- resolving Git attributes that transformed managed payload paths; and
- maintaining exact recovery and checkpoint boundaries across preparation,
  specification maintenance, installation, correction, and completion.

These are good candidates for deterministic evidence collection. Their
project-specific dispositions still require judgment and authority.

### Migration can expose unrelated project defects

Independent review found defects in one project-owned domain skill retained by
the initial migration result. The safe correction excluded the workflow from
migration acceptance, restored its prior accepted contract, and captured the
defects as a separate advisory bug. The migration did not silently repair the
workflow or treat its defects as Governance Kit installation failures.

Variant tooling therefore needs explicit `preserve`, `migrate`, `retire`,
`exclude`, and `unresolved` outcomes. A successful kit transition must not be
made contingent on repairing every pre-existing project defect.

### The operational record supports retained gates

The migration required repeated stops and owner decisions for cleanup scope,
release identity, project-rule placement, accepted-spec ownership, installer
approval, and exclusion of defective project behavior. A disposable assessment
also exposed a Git-attribute conflict before the real installation.

This supports separate assessment, project cleanup, and official apply gates.
It does not support a one-prompt automatic repair that combines all three.

## Minimum viable capability

### Repository-root CLI

Extend the incoming-source `osgk` CLI with a read-only repair or variant
assessment. It should reuse existing trusted mechanisms rather than introduce
a second installer:

- source identity and distribution qualification;
- clean/current/unsupported target classification;
- distribution manifests and managed-path identities;
- installed-state source, target, and blob bindings;
- known generated OpenSpec and agent surfaces; and
- normal install and upgrade planning logic.

The assessment should emit stable structured JSON plus a concise human report
containing:

- observed state class and evidence;
- trustworthy, missing, or contradictory provenance;
- expected and actual managed identities;
- missing, drifted, colliding, and unexpected candidate paths;
- project-owned merge or ownership questions;
- candidate path dispositions with uncertainty kept explicit;
- recovery prerequisites and exact evidence dependencies; and
- the exact supported re-entry condition or reason it remains unavailable.

The CLI may verify a prepared checkpoint in a disposable clone by running the
real install or upgrade assessment through its approval boundary and then
proving the clone remains unchanged. It should not apply the proposed cleanup
or synthesize provenance in the minimum version.

### Agent skill

A companion skill should orchestrate the assessment and the governed response:

- explain the diagnosis and limitations;
- investigate only conflicts that can change the disposition plan;
- help distinguish kit-owned, generated, project-owned, historical, and
  unknown surfaces;
- develop a target-specific ownership and recovery packet;
- route mutations through the target repository's OpenSpec lifecycle; and
- return the prepared checkpoint to disposable verification and then the
  supported installer.

The skill supplies judgment and governance; it should not duplicate file
classification or hashing logic that belongs in the CLI.

### Supporting scripts and fixtures

Focused test fixtures should cover recognized installation drift, missing
managed files with intact provenance, partial or malformed state, predecessor
markers, managed-path collisions, Git transform attributes, generated-surface
residue, and mutation-free disposable assessment. Small residue, link, and
managed-identity helpers may support the CLI and tests, but should not become a
parallel migration framework.

## Broken installed repositories

A repository that once had Governance Kit but can no longer pass normal
upgrade should take one of two routes:

- **Trustworthy provenance remains:** Compare the recorded source and managed
  identities with the target. The assessment may propose deterministic
  restoration of tool-owned files, identify project-owned merged surfaces for
  review, and state the verification needed before normal upgrade. A later
  typed adapter may automate exact managed-file restoration after repeated
  evidence supports it.
- **Provenance is missing or contradictory:** Inventory observable state and
  explain what cannot be proved. Do not fabricate the install record or infer
  ownership from filenames alone. Use a target-owned migration plan to reach a
  clean-install or otherwise recognized boundary, or remain stopped.

This distinction prevents a repair feature from turning the install record
from evidence into agent-authored assertion.

## Alternatives and trade-offs

### Documentation-only playbook

This is cheap and useful, but leaves repeated hashing, collision detection,
classifier interpretation, and disposable verification manual. The Dagster
case shows enough deterministic repetition to justify a small diagnostic core.

### Universal automatic migration engine

This could reduce work for superficially similar repositories, but one case
does not justify a complete state taxonomy or safe automatic ownership
inference. It would prematurely enlarge destructive, privacy, recovery, and
compatibility risk.

### Typed repair adapters first

Adapters are appropriate only after repeated evidence identifies a narrow
state class with deterministic ownership and recovery. Starting with the
shared assessment packet collects that evidence without promising unsafe
application behavior.

## Recommendation, limitations, and revisit triggers

Build the read-only CLI assessment, disposable-checkpoint verifier, and
companion orchestration skill first. Preserve target mutation in the existing
governed change lifecycle and final apply in the existing installer.

Limitations:

- evidence currently comes from one unusually complex predecessor migration;
- session records corroborate process friction but are not durable product
  telemetry;
- the case proves preparation to clean-install eligibility, not repair of
  every broken recognized installation; and
- no evidence yet establishes safe automatic content merging or provenance
  reconstruction.

Reconsider typed application only after multiple repositories show the same
diagnosable class, exact ownership boundary, recovery method, and successful
re-entry proof. Reconsider a broader migration framework only if those narrow
adapters cannot share the assessment core without repeated unsafe manual work.
