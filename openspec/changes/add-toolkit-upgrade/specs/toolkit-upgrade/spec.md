## Purpose

Define a privacy-gated, approval-bound way to upgrade current, bounded legacy,
or recoverable partial Governance Kit state from one exact trusted source while
preserving project-owned work and providing deterministic recovery evidence.

## ADDED Requirements

### Requirement: Upgrade begins with the incoming trusted source and fresh admission
Upgrade SHALL run from a clean canonical source checkout whose sanitized
identity is exactly `Domestic0641/openspec-governance-kit`, not from the older
installed helper. It SHALL bind the incoming source commit and tree, require
fresh exact OpenSpec runtime admission, and name one distinct clean target Git
repository at an exact commit, tree, branch, primary root, approved worktree
root, and approved worktree branch.

The target MAY have one safe canonical GitHub identity or no remote. A
local-only target SHALL be identified publicly as local-only plus non-secret
Git object facts and SHALL NOT expose, hash, or persist its local path as a
portable identity. Missing remote state SHALL NOT be ambiguous by itself;
multiple, credential-bearing, unsupported, or conflicting remotes SHALL fail
closed. Adding, removing, or changing a target remote after assessment SHALL
invalidate that assessment without Toolkit Sync changing the remote.

Invocation and admission SHALL authorize no target search, candidate-content
read, worktree creation, upgrade write, package mutation, staging, checkpoint,
recovery, push, or publication.

#### Scenario: Incoming source assesses a local-only target
- **WHEN** the owner selects the trusted clean source and a distinct clean target Git repository with no remote
- **THEN** upgrade may bind private execution location and public local-only Git facts without requiring GitHub or writing either repository

#### Scenario: Installed helper differs from incoming source
- **WHEN** the target contains an older, missing, or damaged Toolkit Sync helper
- **THEN** the exact incoming source helper remains authoritative for assessment and the target copy receives no execution trust

#### Scenario: Target remote state changes
- **WHEN** a remote is added, removed, changed, conflicting, credential-bearing, or unsupported after assessment
- **THEN** apply refuses before writes and requires fresh assessment without modifying remote configuration

### Requirement: Candidate discovery expands only through explicit read approval
Initial upgrade assessment SHALL read only callback-neutral Git metadata and
content-free repository inventory consisting of repository-relative paths,
entry types, file sizes, tracked/ignored/untracked status, modes needed for
safety, and versioned known-state predicates. It SHALL exclude Git internals,
dependencies, caches, product data, file bytes, text excerpts, and content
hashes from this stage.

The workflow SHALL present the proposed repository-wide text-search patterns,
excluded roots, candidate-content paths or bounded selection rule, privacy
limits, output treatment, and stop behavior before requesting separate read
Direction. Only after that exact approval MAY it search or inspect the approved
contents. Discovery SHALL combine known current and legacy signals with agent
judgment about plausible relationships so fixed fingerprints or a legacy
version table cannot silently define the complete candidate set.

#### Scenario: Content-free inventory is sufficient to request reads
- **WHEN** a current, recognized legacy, damaged, partial, or ambiguous target is inventoried
- **THEN** the owner receives path/type/size/status facts and an exact proposed read scope before any repository-wide text search or candidate-content inspection

#### Scenario: Read approval is withheld or narrower
- **WHEN** the owner rejects or narrows the proposed search or candidate-content scope
- **THEN** the workflow reads only the approved subset, reports resulting uncertainty, and performs no upgrade write

#### Scenario: Plausible candidate is not in a known table
- **WHEN** approved inspection shows a relationship to installed or legacy kit behavior outside fixed fingerprints
- **THEN** agent judgment adds that path to the candidate set with evidence and does not silently ignore it

### Requirement: Every candidate receives an explicit owner-reviewable disposition
After approved inspection, assessment SHALL list every plausible candidate and
assign exactly one proposed disposition: `preserve`, `replace`, `remove`,
`merge`, or `unresolved`. Each proposal SHALL state ownership evidence,
incoming successor when applicable, exact read and write effects, dependency
order, risk, preservation proof, rollback or recovery consequence, and
limitation. Project-owned and unresolved candidates SHALL be preserved unless
the owner later resolves them explicitly.

The plan SHALL preserve project-owned governance, root and nested instructions,
roadmaps, active and archived OpenSpec state, product code, data,
documentation, CI, Git configuration, history, branches, remotes, ignored
state, and unapproved untracked content. A legacy kit-owned path MAY be removed
or replaced only when the approved plan proves its ownership and names its
successor or truthful retirement result.

#### Scenario: Candidate ownership is clear
- **WHEN** inspection proves one candidate is kit-owned and identifies its exact incoming successor
- **THEN** assessment may propose replace or remove with explicit effects and recovery while waiting for owner approval

#### Scenario: Candidate ownership is ambiguous
- **WHEN** project and kit ownership cannot be resolved from approved evidence
- **THEN** the disposition remains unresolved, the path is preserved, and apply is blocked from changing it

#### Scenario: Candidate set is incomplete
- **WHEN** a plausible affected path has no disposition or required inspection was not approved
- **THEN** assessment cannot present an apply-ready plan and reports the exact gap without writing

### Requirement: Canonical upgrade plans bind inspection, dispositions, and replay
Assessment SHALL produce private execution and allowlisted public payloads with
separate SHA-256 identities over RFC 8785 canonical UTF-8 bytes. The execution
payload SHALL bind source and target facts, initial inventory, approved search
and inspection scope, inspected candidate identities, complete dispositions,
ordered operations, exact bytes or merge inputs where applicable, runtime
preflight, selected tools and roots, worktree path and branch, callback-neutral
Git procedure, validation, checkpoint, recovery, and one fixed UTC assessment
time. The public payload SHALL exclude raw remotes, local roots, credentials,
private content, excerpts, content hashes that reveal product state, temporary
paths, execution-only values, and digest fields.

Apply SHALL recompute every observable input and both plan identities. Any
source, target, remote, Git state, inventory, inspected candidate, disposition,
operation, runtime, payload, tool, path, worktree, validation, or recovery drift
SHALL refuse before writes and require a new assessment and approvals.

#### Scenario: Delayed unchanged upgrade is replayed
- **WHEN** apply runs later and every bound public and private input is unchanged
- **THEN** both plan identities match and apply may perform only the approved ordered operations

#### Scenario: Inspected or uninspected state drifts
- **WHEN** any bound candidate changes or the content-free inventory gains, loses, or changes a plausible candidate
- **THEN** apply refuses before writes and returns to fresh staged assessment

#### Scenario: Public evidence is recorded
- **WHEN** source or target evidence records the approved upgrade
- **THEN** it includes only the allowlisted public plan and identity without leaking target roots or inspected private contents

### Requirement: Apply requires exact write approval and isolated preservation
Target mutation SHALL require exact Direction naming the target disclosure,
immutable source commit, both plan identities, fixed assessment time, every
candidate disposition and ordered operation, runtime result, selected tools
and roots, exact absent worktree path and new branch, callback-neutral Git
procedure, validation, checkpoint, failure report, and recovery boundary. Read
approval, an installation refusal, or a successful assessment SHALL NOT grant
apply authority.

Apply SHALL create the approved linked worktree and branch from the exact
target baseline, write and checkpoint only there, and prove the primary
checkout retains its branch, HEAD, index, status, remotes, configuration, and
bytes. It SHALL verify before/after Git object identity for unmodified tracked
files, exact planned bytes and index blobs for writes, exact scoped diff, and
no unexpected untracked or ignored effect. It SHALL never overwrite an
unresolved path or perform destructive cleanup automatically.

#### Scenario: Exact upgrade approval remains valid
- **WHEN** all recomputed plan inputs match and the owner approved every named effect
- **THEN** apply creates only the approved worktree/branch and performs only the approved write, validation, and checkpoint operations there

#### Scenario: Worktree or preservation proof is unsafe
- **WHEN** the path or branch exists, registration differs, callbacks or transformations cannot be contained, primary state changes, or scoped proof is incomplete
- **THEN** apply refuses or stops without weakening preservation and reports every known effect

#### Scenario: Failure follows one or more writes
- **WHEN** an operation or validation fails before successful installed state
- **THEN** the helper reports completed and failed operations, changed paths, missing success state, retained worktree, and exact retain-or-approved-recovery choices without destructive action

### Requirement: Upgrade composes the exact incoming payload and records success last
Upgrade SHALL derive the incoming tracked regular payload from
`.openspec-kit/distribution.txt`, compose only the canonical managed
`AGENTS.md` block, run supported OpenSpec update with isolated configuration,
and project every canonical incoming `osgk-*` skill into the approved selected
tool roots. It SHALL recheck the exact global OpenSpec prerequisite recorded by
the incoming release, preserve upstream-generated `openspec-*` ownership, and
reject source links, untracked payload, path escape, collisions, unsupported
types, or unexpected generated/projection shape.

Only after all approved operations and validation pass SHALL the helper write
the new installed state. That state SHALL identify the incoming source and
target using privacy-safe public facts, previous public installed-state
identity when valid, public upgrade plan, runtime and compatibility contract,
payload and skill inventory, generated integration, managed block, validation,
and fixed assessment time. It SHALL contain no authority claim, raw remote,
local target/worktree path, private candidate content, execution plan, or
product-content hash.

#### Scenario: Current installation upgrades successfully
- **WHEN** approved current state is upgraded from one recorded source release to another
- **THEN** the exact incoming payload and integrations validate before new truthful installed state is written last

#### Scenario: Runtime or payload contract fails
- **WHEN** fresh preflight, source payload, generated integration, projection, or validation differs from the approved incoming contract
- **THEN** upgrade stops without reporting success or silently changing the global package or generated ownership

### Requirement: Source and target checkpoints preserve recoverable upgrade proof
Change Execute SHALL finalize an immutable source implementation checkpoint
before either real target assessment depends on it. Each target assessment,
read approval, apply approval, and checkpoint SHALL name that source. Source
evidence SHALL later record target baseline, target result, public plan,
checkpoint, observations, limitations, and recovery state in a linked
successor without amending a source commit on which a target depends.

If source review invalidates target evidence, the target SHALL remain unchanged
until new exact recovery or re-upgrade Direction names the affected checkpoint,
verified installer-owned effects, intended restored or successor state, and
proof. No review finding SHALL silently authorize target rollback or retry.

#### Scenario: Target depends on an immutable source
- **WHEN** a real upgrade begins
- **THEN** its plan and result name the immutable source checkpoint and source evidence links the target checkpoint afterward

#### Scenario: Review invalidates a target result
- **WHEN** a source defect makes an upgraded target unsafe or untrustworthy
- **THEN** execution stops for exact target recovery or successor-upgrade authority without rewriting source history or destroying target state

### Requirement: Real normal and bounded legacy paths prove upgrade
Execution SHALL upgrade the installed Finance worktree from its recorded
installation provenance to the immutable incoming source, preserve its accepted
governed dashboard work and Git state, recheck runtime and workflow discovery,
and invoke one separately authorized legitimate governed action afterward.

Execution SHALL also use the real `finance-tracker` repository only after fresh
content-free inventory and explicit approval for repository-wide text search
and candidate-content inspection. Its one bounded Roadmap Kit 0.2.0 plan SHALL
classify `.roadmap-kit` runtime and metadata, legacy skills, standards, scripts,
templates, root and local instructions, active roadmap and OpenSpec change,
project code, data, documentation, and Git state. It SHALL preserve the active
objective and change and SHALL NOT claim a compatibility promise for another
legacy state.

Each target apply and later governed action SHALL require its own exact owner
Direction. Source planning or implementation authority SHALL grant neither
target access nor product authority.

#### Scenario: Finance normal upgrade succeeds
- **WHEN** the owner separately approves the unchanged Finance assessment and apply plan
- **THEN** the target records new source provenance, preserves project-owned work, passes runtime and skill discovery, and remains stopped before unapproved product work

#### Scenario: Bounded legacy upgrade succeeds
- **WHEN** the owner approves the exact `finance-tracker` read scopes, dispositions, and apply plan for its observed Roadmap Kit 0.2.0 state
- **THEN** only proved legacy-owned surfaces change, active project state is preserved, and the result claims no generic legacy compatibility

#### Scenario: Real-target authority is absent
- **WHEN** any required inventory, content-read, apply, recovery, or later governed-action Direction is missing
- **THEN** execution stops at that gate and reports the corresponding evidence incomplete without accessing or changing the target beyond prior exact authority
