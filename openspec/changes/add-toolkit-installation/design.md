## Context

The source repository currently distributes two human-auditable roots:
`.agents/skills/` and `.openspec-kit/`. It has no installer, private runtime,
installed-state record, or `toolkit-sync` skill. The canonical managed
`AGENTS.md` fragment already exists at
`.openspec-kit/templates/agents-block.md`, so installation can compose that
exact fragment instead of deriving it from the source repository's
project-owned root file.

The selected real target is `C:\Dev\property-tax`, a Git repository at
`314e75ea60c04807d0400db47b9b21ff6f2c60ec` with one unrelated deleted
temporary Word file. It has real Python code, data, generated evidence, and
documentation. At qualification it has no `.openspec-kit/`, root `AGENTS.md`,
`openspec/`, `package.json`, or CI workflow. Those absences limit what this
target can prove: it can prove correct installation and preservation of
present work, but not preservation of pre-existing governance, OpenSpec, agent
instructions, or CI.

Current primary evidence resolves the external contracts:

- The official [OpenSpec installation guide](https://github.com/Fission-AI/OpenSpec/blob/main/docs/installation.md)
  requires Node.js 20.19.0 or newer and identifies
  `@fission-ai/openspec` as the package.
- The current official [OpenSpec package](https://github.com/Fission-AI/OpenSpec/blob/main/package.json)
  and the locally installed CLI both report version 1.6.0. Its package exposes
  `bin/openspec.js`; local inspection confirms its installation script only
  prints an optional completion hint, but the private install will still
  disable lifecycle scripts as the safer default.
- The official [Codex skill guide](https://learn.chatgpt.com/docs/build-skills)
  says Codex discovers repository skills from `.agents/skills` between the
  working directory and repository root.
- The official [Codex `AGENTS.md` guide](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
  says project instructions are assembled from the repository root down to
  the working directory once per run. Acceptance therefore uses a fresh Codex
  session after installation.

Earlier Roadmap Kit references show that exact-commit provenance, plan-before-
write, and Git recovery are valuable. They also show that a release
controller, ownership registry, generated inventory, compatibility matrix, and
large fixture system create more machinery than this outcome needs. This
design retains the safety properties without those structures.

The owner-authorized repository sample in
[`research.md`](research.md) adds a second constraint: absence of
`.openspec-kit/` or `.roadmap-kit/` does not prove a clean target. Former
Roadmap Kit adopters exist with legacy instructions, skills, standards,
roadmaps, scripts, and OpenSpec state but no old runtime root. Conversely,
generic `AGENTS.md`, `roadmaps/`, `openspec/`, or a same-named skill can be
project-owned and must not be treated as legacy by path or name alone.

## Goals / Non-Goals

**Goals:**

- Let an owner start from a real target project with one documented prompt,
  resolve a clean incoming Governance Kit source checkout to an exact commit,
  inspect and classify the target without writes, and approve the complete
  installation effect only when it is demonstrably a clean-install target.
- Copy only tracked files under the two declared payload roots, compose the
  exact marked root `AGENTS.md` block, and preserve every project-owned or
  unrelated target path.
- Install and verify a locked, project-private OpenSpec runtime without
  changing product packages, global OpenSpec state, or the source repository's
  generated integration.
- Leave concise provenance and validation state that the separate upgrade
  change can later consume.
- Prove deterministic safety with focused tests and prove real usability in
  `property-tax`.

**Non-Goals:**

- Upgrade, legacy migration, damaged-install recovery, or a compatibility
  promise.
- Copying source `openspec/`, roadmaps, root documentation, generated
  `.codex/skills`, or other maintenance state into a consumer.
- Initializing consumer `openspec/` state. That is a later project-owned
  decision performed through the private runtime when the project needs its
  first OpenSpec change.
- Generic merging, ownership databases, per-file manifests, lifecycle
  controllers, release/tag automation, global package installation, bundled
  Node, or product dependency changes.
- Using a purpose-built repository as real installation acceptance evidence.

## Decisions

### Use one supporting skill for judgment and one helper for deterministic mechanics

Add `.agents/skills/toolkit-sync/SKILL.md` as a read-only-first supporting
workflow. It resolves the source, explains the assessment, emits the
prompt-driven state declaration before target writes, obtains exact approval,
invokes the helper, validates the result, and follows the ordinary
explicit-path checkpoint procedure. It enters no change-lifecycle phase and
does not infer that installation approval also authorizes upgrade.

Add `.openspec-kit/bin/toolkit-sync.mjs` for canonical paths, Git identity and
status collection, payload enumeration, collision classification, managed-
block composition, plan hashing, file mutation, runtime installation,
validation, and structured results. The skill must not reimplement these
mechanics in prose.

An instruction-only installer was rejected because byte preservation, path
containment, time-of-check/time-of-use checks, plan identity, and repeatable
error reporting need deterministic behavior. A general controller was
rejected because this helper needs only one bounded install operation and a
future upgrade consumer, not a lifecycle state machine.

### Make the plan stateless, complete, and approval-bound

The helper exposes an assessment operation that returns deterministic JSON:

- canonical source and target roots, repository identities, branches, commits,
  and Git status;
- source remote and exact clean commit;
- Node and Git prerequisites;
- every tracked payload file and the exact `AGENTS.md` operation;
- target collisions, preserved paths, unrelated dirt, and absent surfaces;
- runtime package and validation operations;
- the exact stage/checkpoint candidates; and
- a canonical SHA-256 plan identity.

Assessment performs no target write. The skill presents the plan in plain
language and requests approval that names the target, source commit, plan
identity, target writes, runtime/network effect, and local checkpoint.

Apply accepts that exact identity, recomputes the assessment, and refuses
before writing unless source commit and cleanliness, target root/commit/status,
operations, prerequisites, and plan identity still match. The JSON is not
stored as hidden phase state. Successful apply writes a concise installed
state record after validation; failed apply never claims that record is
successful.

Persisting a pre-approval plan under the target was rejected because the
assessment must be write-free. A source-side state file or controller was
rejected because it would dirty the incoming checkout and create a second
authority store.

### Derive the payload from Git and the existing two-root declaration

`.openspec-kit/distribution.txt` remains the human-owned payload boundary.
The helper verifies that it contains exactly `.agents/skills/` and
`.openspec-kit/`, then uses the exact source commit's tracked tree to enumerate
files beneath those roots. It rejects untracked source content, links or paths
that escape either root, and source self-installation.

No generated inventory or hash ledger is added. Git already identifies the
complete immutable source tree, and the approved plan lists the concrete
operations for the selected target. The installed source commit is sufficient
for the upgrade change to recover the prior payload later.

### Classify governance state before planning any installation write

The helper uses a small versioned set of deterministic recognizers grounded in
`research.md`, not a generated inventory or general compatibility matrix. It
inspects only allowlisted governance entry points and stable metadata fields
and reports each match with a stable fingerprint identifier, source path,
evidence type, and classification effect. It excludes `.git/`, dependencies,
ignored caches, `.roadmap-kit/.tmp/`, nested test fixtures, generated evidence,
and product data.

Direct evidence such as current installed provenance, exact current managed
markers, a Roadmap Kit manifest naming `openspec-roadmap-kit`, a lock or
inventory that identifies old managed lifecycle paths, or the distinct
maintenance marker can classify a target alone. Generic surfaces such as
`AGENTS.md`, `.agents/standards/`, `.codex/skills/`, `roadmaps/`, scripts, and
`openspec/` require a correlated semantic signature. A shared directory or
skill name alone is never sufficient.

Assessment assigns exactly one class:

- `clean-install` means no current or recognized legacy kit is present, no
  damaged evidence exists, and every observed governance-bearing surface is
  provably compatible and non-colliding;
- `current-installation` means valid current provenance or an exact current
  installed signature is present;
- `recognized-legacy` means a direct old-kit signature or sufficient
  correlated legacy signature is present;
- `damaged-or-partial` means kit evidence is incomplete or internally
  inconsistent; and
- `ambiguous` means governance evidence exists but ownership or compatibility
  cannot be proved.

Only `clean-install` can produce an apply-eligible plan. Apply recomputes the
fingerprints and class with every other plan input, and any difference
invalidates approval. The other classes remain read-only and route to upgrade
or an owner decision. This prevents installation from placing current
governance beside an older or unknown system.

Within a `clean-install` target, unrelated skills and project instructions are
preserved, delivered-skill collisions block apply, a missing root `AGENTS.md`
may be created from the canonical block, and an existing root file may receive
only the exact byte-preserving append shown in the plan. Nested instructions,
OpenSpec state, roadmaps, documentation, CI, application files, data, and
unrelated Git changes remain read-only.

Arbitrary merging was rejected. The installation change establishes the
observation and refusal contract; roadmap item 7 owns target-specific
reconciliation.

### Keep OpenSpec private and make its invocation explicit

Add `.openspec-kit/runtime/package.json`, `package-lock.json`, and a nested
`.gitignore` containing `node_modules/`. The dependency is the exact reviewed
`@fission-ai/openspec` 1.6.0 release. Apply stages runtime files in a temporary
area, runs an npm clean install with lifecycle scripts disabled, and moves only
the validated result into the target. It invokes
`node .openspec-kit/bin/openspec.mjs` as the stable project-private launcher;
the launcher directly executes the locked package entry point.

Update the canonical managed `AGENTS.md` template, kit README, installation
guide, and OpenSpec-using change skills so agents use the project-private
launcher and do not silently substitute a global CLI. The source repository
also installs its ignored private dependencies during execution, so its own
governed workflows remain testable.

Using the consumer's product package was rejected because it would change
application dependency semantics. A global installation was rejected because
it is not repository-reproducible and can drift independently. Running
upstream `openspec init` during installation was rejected because this item
does not distribute or create project OpenSpec maintenance state.

### Record minimal installed state after validation

After all file, marker, link, runtime, private-CLI, path-containment, and Git
checks pass, write `.openspec-kit/install-state.json` containing:

- schema version and successful installation result;
- source repository URL and exact commit;
- target root identity and pre-install commit/status identity;
- approved plan identity;
- OpenSpec package and version;
- installed payload roots and managed-block template identity; and
- validation commands, results, and timestamp.

The state is concise provenance, not a per-file ownership inventory or a
promise that target project files belong to the kit. It is written last. The
upgrade change may extend or replace its schema only through its own accepted
plan.

### Separate helper mutation from the scoped Git checkpoint

The helper writes and validates installation content but does not stage,
commit, push, publish, or clean the target. The supporting skill reviews the
helper's reported paths, stages only those exact paths, confirms the unrelated
dirty set remains unstaged, and creates the authorized local installation
checkpoint. No push or external publication is implied.

If mutation or validation fails, the helper reports exact changed paths,
successful and failed operations, absence of successful installed state, and
Git-based recovery options. It does not run destructive reset, checkout, or
broad deletion.

### Compose current upstream behavior instead of recreating it

The responsibility map is:

- **Git:** immutable source identity, tracked payload enumeration, target
  baseline/status, diff inspection, and recoverable checkpoints.
- **npm and Node:** exact locked private dependency installation and direct
  execution of the OpenSpec package entry point.
- **OpenSpec:** change artifact discovery, instructions, validation, Apply,
  verification, synchronization, and archive after a consumer chooses to
  initialize project-owned OpenSpec state.
- **Codex:** repository skill discovery, root and nested `AGENTS.md`
  instruction loading, source acquisition, owner interaction, and skill
  execution.
- **Governance Kit:** source/target assessment, exact installation plan and
  approval boundary, two-root payload selection, managed-block ownership,
  preservation classification, installed provenance, validation, and scoped
  checkpoint procedure.

The helper does not generate OpenSpec artifacts or agent integration. The
skills continue to query the private CLI's current `status` and `instructions`
outputs and compose upstream behavior. If a consumer later initializes
OpenSpec-generated integration, that project-owned action uses the private
runtime and remains outside installation.

## Documentation Plan

### One-prompt installation workflow

- **Scope element:** Source acquisition, read-only assessment, exact approval,
  installation, validation, recovery, and first governed invocation.
- **Audience and lasting need:** Project owners need a copyable starting prompt
  and a clear approval/recovery walkthrough; agents need exact commands,
  boundaries, and stops.
- **Document and location:** Add the complete human explanation at
  `.openspec-kit/docs/toolkit-installation.md`; keep the deterministic agent
  procedure in `.agents/skills/toolkit-sync/SKILL.md`.
- **Action:** `ADD`.
- **References to update:** `.openspec-kit/README.md` and `docs/README.md`.
- **Proof:** Fresh-reader review, link validation, real `property-tax` use, and
  Human Acceptance 1-3.

### Private runtime and OpenSpec invocation

- **Scope element:** Locked runtime ownership, private launcher, no product or
  global changes, and later project-owned initialization.
- **Audience and lasting need:** Installed agents and maintainers must use the
  correct CLI and understand what installation deliberately does not create.
- **Document and location:** Explain the complete runtime contract in the
  installation guide; add the essential private-launcher trigger to
  `.openspec-kit/templates/agents-block.md`; update the OpenSpec-using lifecycle
  skills and `.openspec-kit/README.md` with focused references.
- **Action:** `UPDATE`.
- **References to update:** The source root `AGENTS.md` managed copy must remain
  byte-identical to the template; search every distributed skill for bare
  OpenSpec commands or assumptions about generated integration.
- **Proof:** Template/source parity, command search, private `--version`,
  distribution validation, and a fresh installed action.

### Accepted installation and distribution behavior

- **Scope element:** Observable install, preservation, runtime, provenance, and
  eighth-skill distribution contracts.
- **Audience and lasting need:** Maintainers and independent reviewers need
  stable requirements rather than implementation-only promises.
- **Document and location:** New
  `openspec/specs/toolkit-installation/spec.md` and updated
  `openspec/specs/distribution-boundary/spec.md` through this change's deltas.
- **Action:** `ADD` and `UPDATE`.
- **References to update:** Skill, helper, guide, implementation evidence, and
  source documentation index.
- **Proof:** Strict OpenSpec validation and requirement-to-task/evidence
  mapping.

### Source repository orientation

- **Scope element:** Discovery of the new installed-user installation guide.
- **Audience and lasting need:** Source maintainers need one indexed route to
  the durable guide without turning the root README into the manual.
- **Document and location:** `docs/README.md`.
- **Action:** `UPDATE`.
- **References to update:** None beyond the existing kit-documentation section.
- **Proof:** Focused link resolution and fresh-reader scan of the index entry.

### Consumer project documentation, CI, code, data, and OpenSpec state

- **Scope element:** Product and maintenance surfaces that installation does
  not own.
- **Audience and lasting need:** Existing project readers continue to rely on
  their current files unchanged.
- **Document and location:** Existing `property-tax` project-owned surfaces.
- **Action:** `NONE`.
- **Reason:** The installer adds kit orientation only through the marked root
  block and installed guide; changing project documentation, CI, code, data,
  or OpenSpec state would exceed installation authority.
- **Proof:** Complete before/after target status and diff inspection.

## Implementation and Evidence Boundaries

The source implementation may change:

- `.agents/skills/toolkit-sync/**` and the minimum OpenSpec-using distributed
  skills needed to select the private launcher;
- `.openspec-kit/bin/**`, `.openspec-kit/runtime/**`,
  `.openspec-kit/docs/toolkit-installation.md`,
  `.openspec-kit/templates/agents-block.md`, `.openspec-kit/README.md`, and the
  synchronized managed block in root `AGENTS.md`;
- focused maintenance tests;
- `docs/README.md`; and
- this change's artifacts and execution evidence.

After separate exact approval, real installation may change only the helper's
complete listed `property-tax` payload paths, root managed block,
`install-state.json`, ignored runtime dependencies, and explicit installation
checkpoint. The unrelated deletion must remain unstaged.

The repositories recorded in `research.md` are read-only assessment canaries.
Execution may inspect only their allowlisted governance metadata and Git state
to validate classifications and exclusions. It may not migrate, edit, stage,
checkpoint, or treat their product content as classifier input.

Minimum evidence dependencies are the clean source commit and remote, the
distribution declaration and tracked payload, managed-block template, runtime
lock and package metadata, accepted governance and distribution
specifications, current OpenSpec/Codex/Node contracts, helper tests, and the
qualified `property-tax` commit/status and absent surfaces. If any dependency
changes, repeat only the checks whose claim it can invalidate; any source,
target, or calculated-plan drift invalidates the real target approval and
requires a new assessment.

The standalone archive-link completion that advanced `main` during planning
changed accepted completion behavior but did not overlap this change's write
set or installation evidence. Its accepted baseline is requalified before
execution with the other current specifications.

`add-independent-plan-critique` now has a complete plan and overlaps this
change on `change-initiate`, `.openspec-kit/README.md`, and potentially the
shared governance router. The changes must not edit those paths concurrently.
Before toolkit installation implementation starts, execution must require the
other change to be completed or otherwise establish a clean, checkpointed
baseline and reconcile its accepted behavior into this change's exact edits
and checks. The unrelated working-tree modification in that change remains
outside this plan and checkpoint.

## Risks / Trade-offs

- **A source path escapes the payload through a link or path trick** →
  enumerate the exact Git tree, reject links and non-normalized destinations,
  verify every resolved source and target remains inside its canonical root,
  and test containment failures.
- **The target changes after approval** → bind apply to source commit, target
  identity/commit/status, operations, and plan digest; refuse and reassess on
  any difference.
- **Allowed pre-existing dirt is accidentally staged or overwritten** →
  list it in the plan, reject operation overlap, inspect exact diffs, and let
  the skill stage only helper-reported paths.
- **Runtime installation executes untrusted lifecycle code** → pin package and
  lock exactly, use the official package, disable lifecycle scripts, and
  verify the package entry point directly.
- **Installation fails after some files are copied** → stage and validate as
  much as possible before target mutation, write successful state last, report
  exact partial paths, and use explicit Git recovery rather than destructive
  rollback.
- **Instruction changes are not visible in the current Codex run** → document
  that discovery occurs at run start and use a fresh session for acceptance.
- **The helper grows into the rejected upgrade controller** → expose only
  assessment and install now; defer prior-version comparison, replacement,
  migration, and compatibility to the separately approved upgrade design.
- **A legacy target lacks the old runtime directory and is mistaken for
  clean** → combine direct metadata recognizers with correlated semantic
  signatures and prove the known no-runtime legacy examples are refused.
- **Generic project governance is falsely claimed by the kit** → require
  high-specificity evidence or multiple exact legacy relationships, report
  the evidence, and classify unresolved ownership as ambiguous.
- **Transient fixtures create false legacy matches** → scan only allowlisted
  governance surfaces and exclude ignored caches, `.roadmap-kit/.tmp/`, nested
  fixtures, generated evidence, dependencies, and product data.
- **`property-tax` cannot prove absent-surface preservation** → record absence
  as a limitation and use focused tests only for deterministic collision
  behavior, without presenting fixtures as integration evidence.

## Migration Plan

1. Requalify accepted specifications, current upstream contracts, source Git
   state, the authorized fingerprint sample, and the `property-tax` baseline.
2. Add the private runtime package/lock/ignore surface and launcher; install
   ignored source dependencies and verify the exact private CLI.
3. Add deterministic governance classification and the install-only helper,
   with focused maintenance tests for direct, correlated, partial, ambiguous,
   transient, and clean states.
4. Add `toolkit-sync`, update the managed block and OpenSpec-using skills for
   private runtime selection, and verify root/template parity.
5. Add the installation guide, kit orientation, and source index entry; run
   the fresh-reader and link checks.
6. Run focused helper, distribution, runtime, documentation, strict OpenSpec,
   and diff validation in the source repository and record evidence.
7. Use the incoming source engine to assess the authorized legacy canaries
   read-only and prove they cannot enter install apply. Reassess
   `property-tax`, require `clean-install`, present the exact plan, and stop for
   separate target-write approval.
8. After approval, apply the unchanged plan, validate the private runtime and
   installed surfaces, inspect and checkpoint only exact installation paths,
   and preserve the unrelated deletion.
9. In a fresh Codex session, invoke one installed governed read-only action and
   record the observable result and limitations.

Source rollback is an ordinary revert of the implementation checkpoint. Target
rollback after a successful installation is an ordinary revert of its scoped
installation checkpoint. A partial pre-checkpoint failure remains visible and
requires separately authorized exact-path recovery; the helper does not reset,
checkout, or broadly delete target work.

## Open Questions

None. The roadmap fixes the target, source-driven architecture, private runtime
location, evidence model, and installation/upgrade boundary. Current primary
evidence supports OpenSpec 1.6.0 with Node.js 20.19.0 or newer. The inspected
sample fixes the minimum classifier and false-positive guards, while any
unrecognized ownership remains fail-closed for the separately planned upgrade
or an owner decision.
