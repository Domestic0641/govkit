## ADDED Requirements

### Requirement: Source-driven installation starts with a read-only exact plan
The kit SHALL provide one documented source-clone prompt and a `toolkit-sync`
supporting skill that resolve a clean incoming Governance Kit checkout to an
exact Git commit, inspect one distinct target Git repository without writing,
and present a complete installation plan before requesting target-write
approval.

The plan SHALL identify the canonical source and target, source remote and
commit, target branch/commit/status, prerequisites, tracked payload operations,
governance classification and matched fingerprint evidence, root `AGENTS.md`
operation, private-runtime effects, collisions, preserved and absent surfaces,
validation, recovery, checkpoint paths, and one deterministic plan identity.
The skill SHALL remain prompt-driven with `Phase: None` and SHALL NOT infer
installation or upgrade authority from assessment, source selection,
repository state, or skill invocation.

#### Scenario: Existing project is assessed
- **WHEN** an owner starts installation from a target Git project with the documented source-clone prompt
- **THEN** the incoming source engine reports the complete source-bound target plan and makes no target change

#### Scenario: Assessment finds an ambiguity
- **WHEN** an existing kit root, delivered-skill path, duplicate or partial managed marker, escaped path, unsupported link, or other ownership ambiguity prevents a unique safe plan
- **THEN** assessment reports the conflict and installation remains blocked for an owner decision or the future upgrade route

#### Scenario: Assessment alone is requested
- **WHEN** the owner has not approved the exact target, source commit, plan identity, writes, runtime effect, and checkpoint
- **THEN** the skill returns the read-only result with `Phase: None` and performs no installation

### Requirement: Governance state is classified before installation
Assessment SHALL inspect only allowlisted governance entry points and stable
metadata, report every match with a stable fingerprint identifier and source
path, and assign exactly one target class: `clean-install`,
`current-installation`, `recognized-legacy`, `damaged-or-partial`, or
`ambiguous`.

Direct current or legacy identity evidence MAY determine a class alone.
Generic instructions, skills, standards, roadmaps, scripts, OpenSpec state, or
same-named workflows SHALL require a correlated semantic signature and SHALL
NOT be treated as kit-owned by path or name alone. Scanning SHALL exclude Git
internals, dependency directories, ignored caches, `.roadmap-kit/.tmp/`,
nested test fixtures, generated evidence, and product data.

Only `clean-install` SHALL be eligible for installation apply. Current,
recognized legacy, damaged, partial, and ambiguous targets SHALL remain
unchanged and route to the future upgrade workflow or an owner decision.

#### Scenario: Direct current or legacy identity is present
- **WHEN** valid current installed provenance, exact current managed identity, an old manifest naming `openspec-roadmap-kit`, an old managed-path lock or inventory, or the distinct old maintenance marker is present
- **THEN** assessment classifies the target as current, recognized legacy, damaged or partial as applicable and refuses installation

#### Scenario: Legacy runtime root is absent
- **WHEN** no `.roadmap-kit/` root exists but exact old instruction language, lifecycle skill descriptions, standards, roadmap tooling, or related managed relationships form a sufficient legacy signature
- **THEN** assessment reports the correlated evidence, classifies `recognized-legacy`, and refuses installation

#### Scenario: Generic governance is project-owned
- **WHEN** a target has instructions, roadmaps, OpenSpec state, standards, or a same-named skill without sufficient current or legacy identity evidence
- **THEN** assessment preserves those surfaces and classifies `clean-install` only if compatibility and non-collision are proved, otherwise `ambiguous`

#### Scenario: Transient legacy-looking content exists
- **WHEN** old-kit-looking paths occur only inside excluded caches, `.roadmap-kit/.tmp/`, nested fixtures, dependencies, generated evidence, or product data
- **THEN** assessment does not use them as target-governance fingerprints

#### Scenario: Governance evidence is incomplete or inconsistent
- **WHEN** marker, provenance, metadata, managed paths, or correlated signatures are partial, contradictory, or cannot establish ownership
- **THEN** assessment classifies `damaged-or-partial` or `ambiguous`, explains the blocking evidence, and makes no target change

### Requirement: Apply is bound to the unchanged approved source and target state
Installation SHALL accept one exact approval naming the target, source commit,
plan identity, complete write effect, runtime/network effect, and local
checkpoint. Before writing, the incoming helper SHALL recompute assessment and
verify that the canonical source and target, source cleanliness and commit,
target commit and status, prerequisites, operations, conflicts, and plan
identity still match the approved plan and the recomputed classification is
still exactly `clean-install`.

Any source, target, prerequisite, or plan drift SHALL invalidate the approval
and require a new read-only assessment. Installation approval SHALL NOT
authorize upgrade, release, push, publication, project OpenSpec
initialization, destructive recovery, or any unlisted target path.

#### Scenario: Approved state remains unchanged
- **WHEN** the owner approves the exact clean-install plan and the recomputed source, target, classification, fingerprint, and operation identities still match
- **THEN** installation may apply only the approved operations and continue through validation and the scoped local checkpoint

#### Scenario: Source or target changes after approval
- **WHEN** the source commit or cleanliness, target identity, commit or status, classification, fingerprint set, prerequisite, operation list, conflict set, or plan identity differs at apply time
- **THEN** installation refuses before writing and presents a new assessment rather than stretching the prior approval

### Requirement: Installation copies only the current governed payload
The installer SHALL treat `.openspec-kit/distribution.txt` as the canonical
human-written payload boundary, require its exact two declared roots, and
derive concrete installation files from the clean source commit's tracked Git
tree. It SHALL install only tracked regular files under `.agents/skills/` and
`.openspec-kit/`, plus the exact canonical marked governance block in the
target root `AGENTS.md`.

The installer SHALL reject source self-installation, untracked payload
content, unsupported links, path traversal, ambiguous case collisions, and any
resolved source or target path outside its canonical root. It SHALL NOT copy
source maintenance OpenSpec state, roadmaps, root project documentation,
generated `.codex/skills`, tests or records outside the payload, or product
package content.

#### Scenario: Clean source payload is planned
- **WHEN** the exact source commit contains the two-root distribution declaration and tracked regular payload files
- **THEN** the plan enumerates those files and no source maintenance or generated integration surface

#### Scenario: Payload path is unsafe
- **WHEN** a payload entry is untracked, linked, escaping, case-ambiguous, outside a declared root, or would install the source over itself
- **THEN** the helper refuses the plan or apply operation without copying that path

### Requirement: Project-owned work and unrelated Git state are preserved
Installation SHALL treat consumer instructions outside the marked block,
unrelated skills, OpenSpec state, roadmaps, application code, packages, data,
generated evidence, documentation, CI, nested guidance, and unrelated Git
changes as project-owned. It SHALL preserve them byte-for-byte and SHALL NOT
stage them.

Only after the target is classified `clean-install`, when root `AGENTS.md` is
missing, installation MAY create it from the canonical marked block. When a
root file exists with no kit marker, installation MAY plan an exact
byte-preserving append only after the classifier proves the existing guidance
is not current, legacy, damaged, or ambiguous kit governance. Any existing
full, partial, or duplicate kit marker SHALL block this new-install route.
Existing unrelated project skills MAY remain under `.agents/skills/`, but
collision with a delivered kit path SHALL block installation.

#### Scenario: Target has unrelated dirty work
- **WHEN** a dirty target path does not overlap an installation operation or evidence claim and its unchanged status is included in the approved plan
- **THEN** installation preserves it, leaves it unstaged, and checkpoints only exact installed paths

#### Scenario: Existing project guidance is compatible
- **WHEN** root `AGENTS.md` has project-owned content and no kit marker
- **THEN** the plan shows an append that preserves every existing byte and apply adds only the exact marked block after approval

#### Scenario: Managed or skill path is ambiguous
- **WHEN** root markers are full, partial, or duplicated, or a delivered skill path already exists
- **THEN** installation reports the collision and does not guess, merge, remove, or overwrite it

### Requirement: OpenSpec runs from an exact project-private runtime
The payload SHALL contain a project-private runtime contract under
`.openspec-kit/runtime/` with an exact `@fission-ai/openspec` version, package
lock, and ignored dependency directory. Installation SHALL require a supported
Node.js version, install locked dependencies locally with package lifecycle
scripts disabled, and verify the OpenSpec package entry point through the
kit's private launcher.

The kit's managed root block, installed-user guidance, and OpenSpec-using
distributed workflows SHALL select the project-private launcher. Installation
SHALL NOT bundle Node, add or change consumer application package files or
scripts, install OpenSpec globally, change a global OpenSpec profile, copy the
source repository's generated integration, or initialize project-owned
`openspec/` state.

#### Scenario: Private runtime is installed
- **WHEN** the target satisfies the documented Node.js prerequisite and the locked package install succeeds
- **THEN** the private launcher reports the exact reviewed OpenSpec version without changing product packages or global configuration

#### Scenario: Runtime prerequisite or validation fails
- **WHEN** Node.js is unsupported, the locked dependency cannot be installed safely, or the private package entry point does not report the expected version
- **THEN** installation does not record a successful state or checkpoint and reports the exact failure and changed paths

### Requirement: Successful installation records minimal provenance and validation
The helper SHALL validate payload completeness, managed-block identity, path
containment, Markdown links, runtime lock and version, ignored dependencies,
installed skill discovery prerequisites, target diff scope, and preservation
before recording success.

After those checks pass, it SHALL write a concise
`.openspec-kit/install-state.json` containing the schema and successful result,
source repository and commit, target pre-install identity, approved plan
identity, OpenSpec package/version, payload roots, managed-block identity,
validation results, and timestamp. This state SHALL be written last and SHALL
NOT become a per-file ownership inventory, compatibility promise, or source of
authority over project-owned files.

The supporting skill SHALL then review and stage only exact installation
paths, confirm pre-existing unrelated work remains unstaged, and create the
authorized local checkpoint. It SHALL NOT push or publish.

#### Scenario: Installation validates successfully
- **WHEN** every approved operation and validation passes
- **THEN** the target receives successful provenance and one explicit-path local checkpoint containing only installation-owned paths

#### Scenario: Apply fails after a target write
- **WHEN** a mutation or validation fails before successful state and checkpoint
- **THEN** the helper reports each changed path, completed and failed operation, missing successful state, limitation, and Git-based recovery option without destructive rollback or fabricated success

### Requirement: Real installation proves usability without overstating preservation
Execution SHALL use the existing owner-selected `property-tax` repository as
the primary real-use installation scenario. It SHALL preserve its Python code,
data, generated evidence, documentation, and unrelated deleted temporary Word
file; install only the approved payload, private runtime, marked block, and
provenance; and successfully invoke one installed governed read-only action in
a fresh Codex session.

Evidence SHALL record that CI, root agent instructions, and OpenSpec state were
absent before installation and SHALL NOT claim that this target proves
preservation of those absent surfaces. Temporary deterministic checks MAY
protect collision and failure contracts but SHALL NOT substitute for or be
described as real installation acceptance.

#### Scenario: Property-tax installation succeeds
- **WHEN** the exact approved source plan is applied to the qualified real repository and all validations pass
- **THEN** only installation paths are checkpointed, the unrelated deletion remains unstaged, and a fresh Codex run discovers and follows one installed governed skill

#### Scenario: Acceptance limitations are reported
- **WHEN** evidence summarizes project-owned preservation
- **THEN** it distinguishes observed present-path preservation from absent CI, agent-instruction, and OpenSpec surfaces and identifies focused tests as deterministic evidence only
