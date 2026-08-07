## Why

The repository still runs OpenSpec 1.6-generated Codex integration while the
toolkit installation plan assumes OpenSpec 1.8.0. Adopting and proving 1.8 in
the source repository first separates runtime and workflow compatibility from
external installation risk and lets the Governance Kit replace local lifecycle
mechanics that upstream now provides safely.

## What Changes

- Require the globally resolved OpenSpec CLI to meet the kit installation's
  declared minimum version, initially 1.8.0, and pass the feature-contract
  probes required by that installation. Report its resolved path, detected and
  minimum versions, and missing required surfaces before governed mutation.
  Permit compatible newer releases so an older kit installation can continue
  after a machine-wide OpenSpec upgrade. Global installation remains a
  separately approved installer effect; this source-adoption change does not
  perform it.
  Treat that compatible global runtime as an explicit execution prerequisite:
  if it is missing, below-minimum, or unqualified, stop before ordinary
  mutation with the exact evidence and installer-owned help route. Exact 1.8.0
  may enter only this change's bounded initial-qualification canaries after its
  nonmutating bootstrap probes pass.
- Replace the 1.6-generated `.codex/skills/openspec-*` tree with supported
  1.8-generated `.agents/skills/openspec-*` workflows selected through one
  tracked kit-owned generation configuration that isolates only profile,
  workflow selection, and delivery from the user's global config. Define one
  prescribed, owner-editable candidate list and a separately proved-supported
  subset of OpenSpec tool IDs. Run
  supported OpenSpec setup directly in the repository with that list, and use
  the same selection as the later installer's source of truth for projecting
  OSGK skills to each verified repository-local integration root. Keep the
  generated workflows' supported bare `openspec` invocation and permission
  contract unchanged so the global compatibility preflight is the single
  executable boundary. Use an isolated repository only as a disposable
  generation canary, never as an installed runtime or a source of files copied
  into the target.
- **BREAKING:** Prefix the eight distributable custom skill identities and
  directories with `osgk-` so they can coexist with generated upstream skills
  under `.agents/skills/`, and make the human-auditable distribution declaration
  include only that namespace plus `.openspec-kit/`.
- Systematically map every live reusable Governance Kit guidance surface
  against upstream duplication, governance enforceability, project neutrality,
  invocation timing, maintainability, and testability before selecting any
  text for OpenSpec injection. Present the complete recommendation, including
  documentation-planning guidance and every proposed move, reference,
  retention, simplification, or deletion, for owner review before
  implementation.
- Treat the completed mapping as a decision-producing planning result. After
  owner disposition, incorporate the exact selected candidates, affected
  paths, retained owners, removals, fixtures, and proof thresholds through
  Change Update and stable Plan Review before building the evaluation harness
  or migrating any guidance.
- Add one distributable configuration template and apply only the approved,
  concise, project-neutral Governance Kit context, per-artifact rules, and
  Apply/Archive operation guidance to `openspec/config.yaml`; repository-local
  facts remain project-owned, and Governance remains authoritative for
  permission and lifecycle routing.
- Evaluate every approved instruction migration through automated baseline,
  injection-only, and final-candidate trials using the same OpenSpec version,
  repository snapshot, task, harness, model, permissions, and scoring rubric.
  Capture actual agent-visible instruction output and measure compliance,
  efficiency, and maintainability. Adopt an item only when the final candidate
  has no critical regression, is equal or better on required behavior, and
  measurably improves at least one dimension. Stop for owner confirmation
  before retiring duplicate text or beginning the next item.
  Pre-register three matched trials per scenario, condition, and actually
  supported harness; require zero critical failures and no required-behavior
  regression. Require either a deterministic reduction in duplicated
  maintenance surfaces or a median efficiency improvement of at least 10%
  with no other efficiency metric worsening by more than 10%. Permit only a
  complete-matrix rerun for a recorded infrastructure failure, never selective
  resampling.
- Adopt `isPlanningComplete`, schema-reported paths and action context,
  nested-spec preservation, nested-task progress, `skip_specs`, and deliberate
  capability retirement through explicit Governance Kit policies. Make Change
  Initiate classify `skip_specs`, Plan Review verify it, Change Update reassess
  it after every plan correction, Change Execute and Change Review detect
  contradictory delivered behavior, and Change Complete consume it only after
  those conclusions remain valid.
- Adopt four bounded structured CLI integrations: explicit Doctor health in
  mutation preflight, conditional Context only for ambiguous root selection,
  Schemas/Templates during version requalification, and Show deltas as the
  archive-applicability inventory without surrendering governance judgment.
- Replace the Governance Kit's unconditional manual delta-sync/archive sequence
  with the supported 1.8 transactional archive command after its existing
  acceptance, authority, roadmap, link, and checkpoint guards pass. Retain
  focused direct comparison only when upstream validation warns, the runtime
  contract changes, or applicability remains uncertain.
- Treat runtime compatibility, generated integration and tool projection,
  diagnostics, feature policy, transactional archive, and every approved
  instruction migration as separate implementation outcomes. After each one,
  automatically gather its baseline/candidate evidence, explain the change,
  improvement, limitations, and rollback, and stop for owner review before the
  next outcome begins.
- Update source and kit documentation for the global prerequisite, generated versus
  distributable skill ownership, supported maintenance operations, migration,
  and recovery. Do not install into an external repository in this change.

## Capabilities

### New Capabilities

- `openspec-runtime-integration`: Defines the minimum compatible global
  OpenSpec runtime, prescribed supported-tool integration, project instruction
  injection, supported feature policy, and version-qualified lifecycle
  contract.

### Modified Capabilities

- `distribution-boundary`: Separate generated `openspec-*` source integration
  from the namespace-filtered distributable `osgk-*` skill payload.
- `governed-work`: Require governed workflows to use version-preflighted
  status/instruction contracts and delegate upstream mechanics without treating
  injected guidance as authority or evidence.
- `change-initiation`: Make the no-spec-delta decision explicit and use
  schema-reported 1.8 planning completion and paths.
- `change-completion`: Use guarded transactional 1.8 archive behavior,
  including explicit spec skipping or capability retirement and complete
  nested-task checks.

## Impact

- **Dependencies:** Requires `openspec` on `PATH` to resolve to a compatible
  version at or above this kit installation's declared 1.8.0 minimum; the
  minimum package requires Node.js 20.19.0 or newer. Adds no product
  dependency, private runtime package, launcher, command remapping, or custom
  visual selector. Adds only small tracked runtime/tool compatibility and
  generation configuration consumed through a generation-scoped
  `XDG_CONFIG_HOME`.
- **Agent integration:** Moves the source's generated OpenSpec Codex skills
  from `.codex/skills/` to `.agents/skills/`, preserves their upstream bare CLI
  and permission contract, defines one owner-editable prescribed tool list for
  direct supported setup and later OSGK projection, renames custom public skill
  identities to `osgk-*`, and updates their repository-wide references.
- **Governance and OpenSpec:** Updates lifecycle skills, shared standards,
  `openspec/config.yaml`, affected specifications, distribution checks, and
  archive behavior. No custom OpenSpec schema is added.
- **Successor changes:** `add-toolkit-installation` remains unchanged and
  non-Apply-ready during this change; after adoption is accepted it must remove
  duplicated runtime/source-adoption work, replace its private runtime and
  visual-selector adapter with the accepted minimum-version and prescribed-tool
  contracts, and consume this baseline.
- **External effects:** Planning and source implementation only. No Finance
  access or write, global OpenSpec/npm install or configuration in this change, machine-wide
  default store, runtime self-update, push, publication, or deployment.

## Roadmap Trace

- **Roadmap:** [OpenSpec Governance Kit V1 item 8](../../../roadmaps/openspec-governance-kit-v1-roadmap.md#8-adopt-openspec-18).
- **Outcome contribution:** Establish a tested source-repository OpenSpec 1.8
  baseline that toolkit installation can consume without also diagnosing a
  source migration.
- **Dependencies:** Accepted lifecycle, documentation, distribution, intake,
  and review foundations through `unify-governed-review`; Roadmap Develop
  checkpoint `34ab8d4` records the corrected item Ready and makes installation its
  dependent successor.
- **Primary real-use scenario:** Run this change's real status, artifact and
  Apply instructions, strict validation, Apply progress, and Verify context
  through a minimum-version- and feature-preflighted global CLI; use the
  prescribed source tool selection to generate the selected `openspec-*`
  workflows directly in the source and discover them with `osgk-*`; then
  exercise the guarded archive transaction against an isolated
  source-repository canary while leaving this change's actual acceptance and
  completion to their normal gates.
- **Successor boundary:** After this change is reviewed, accepted, and
  completed, `add-toolkit-installation` uses Change Update to remove its
  duplicated source integration and namespace work, replace private-runtime
  packaging and the internal visual-selector adapter with the accepted global
  compatibility check, prescribed tool list, direct supported setup, projection
  contract, and approved help path. This change performs no target
  installation, Finance proof, install-state creation, or upgrade behavior.

## Evidence and Acceptance Plan

### Automated Evidence 1: The global runtime prerequisite is compatible and fail-closed

- **Check:** Resolve `openspec` exactly as governed workflows do, report its
  canonical path, detected version, and installation-declared minimum; exercise
  missing, shadowed, unverifiable, older, minimum, and compatible newer cases;
  probe every required command and structured contract before representative
  mutation; bind comprehensive canary results to the exact runtime version,
  executable/package identity, compatibility-contract revision, platform,
  repository/installation identity, and selected tools in a durable nonpayload
  project qualification record; distribute only its empty schema/template; and verify no
  project mutation occurs on failure.
- **Expected result:** The declared minimum and compatible newer versions
  proceed only when required feature contracts pass. Missing, older,
  unverifiable, or contract-incompatible commands stop with all known facts and
  an actionable installation or upgrade message. This change adds no package
  or global configuration.

### Automated Evidence 2: Generated and custom skills coexist without leaking into distribution

- **Check:** Validate the prescribed source tool list and its compatibility
  entries; pass the same IDs to supported OpenSpec setup in an isolated canary
  and directly in the source repository using the tracked generation-only
  profile; verify the user's normal global profile is unchanged; verify
  generated output retains the supported bare command and permission contract;
  verify all required `openspec-*` and eight `osgk-*` skills are discoverable
  from the verified integration roots; and enumerate the namespace-filtered
  distribution payload.
- **Expected result:** Required workflows are present once, excluded workflows
  and unprefixed custom aliases are absent, `.codex/skills/openspec-*` is
  retired, every generated workflow resolves the same compatible preflighted
  global CLI in a real invocation, shared integration roots are deduplicated,
  and generated upstream skills are excluded from distribution.

### Automated Evidence 3: Every instruction migration produces a measured improvement

- **Check:** First inventory every live reusable guidance surface and present a
  statement-level destination/removal recommendation for owner approval. For
  each item then made exact by Change Update and stable Plan Review, use an
  automated harness to create frozen
  baseline, injection-only, and final-candidate projections; capture the exact
  instruction JSON and combined agent-visible text; run matched fresh-agent
  normal, omission-prone, conflict, and irrelevant-command scenarios for each
  actually available and qualified prescribed harness, using three trials per
  condition; and score critical compliance, artifact
  quality, first-pass success, correction cycles, tool calls, instruction
  volume, duplicated sources, and maintenance surfaces. Test Verify separately
  against the Apply instruction result it consumes.
- **Expected result:** Every injection appears only in its supported output and
  every proposed governance deletion has a retained owner. The final candidate
  has no critical failure, is equal or better on every required behavior, and
  measurably improves efficiency, maintainability, or compliance. Raw outputs,
  reproducible inputs, scores, variability, limitations, and rollback remain
  reviewable. The preregistered aggregation, 10% materiality, tie,
  complete-matrix infrastructure-rerun, and fallback-claim rules govern every
  classification. Owner confirmation is required before old text is retired or the
  next item begins; an unproved item is revised, retained, or rejected.

### Automated Evidence 4: OpenSpec 1.8 lifecycle features fail and succeed at the right boundaries

- **Check:** In owned isolated copies, exercise a valid `skip_specs` change and
  marker/spec conflict through initiation, Plan Review, Change Update,
  execution, Change Review, and completion; exercise nested capability
  validation and archive, nested task progress, scenario-loss validation,
  note-loss warning, deliberate capability retirement, and a noninteractive
  blocked archive with its rerun diagnostic.
- **Expected result:** Every supported case preserves its full nested path and
  declared meaning; incomplete or information-losing cases block; retirement
  occurs only with valid metadata; diagnostics name the exact missing input.

### Automated Evidence 5: OSGK delegates lifecycle mechanics without losing its guards

- **Check:** Inspect and exercise the updated initiation, execution, review,
  and completion contracts against the responsibility map, including direct
  OSGK preflight use, unmodified generated-workflow use, supported
  status/instruction use, and a transactional canary archive after simulated
  acceptance guards. Exercise healthy, explicitly unhealthy, warning, and
  ambiguous-root Doctor/Context cases; schema/template provenance; and
  structured Show delta parity plus a note/authority case that still requires
  governance judgment.
- **Expected result:** OpenSpec owns artifact paths, planning completion, task
  progress, validation, spec merge, retirement, archive movement, rollback, and
  diagnostics and structured inventories; OSGK retains authority, review,
  acceptance, links, roadmap, evidence, and checkpoint ownership with no
  competing health engine, root selector, delta parser, or archive path.

### Automated Evidence 6: Repository contracts and documentation remain coherent

- **Check:** Run focused runtime and workflow tests, distribution and namespace
  checks, strict OpenSpec 1.8 validation for this change and every accepted
  specification, all-item validation as a diagnostic, direct
  archive-applicability checks where required, link checks, strict UTF-8, the
  documentation fresh-reader check, and `git diff --check`.
- **Expected result:** All governed and generated entry points route to the
  same compatible resolved global runtime; this change and accepted specs are
  coherent; the diagnostic honestly isolates the known untouched
  `strengthen-project-exploration`
  scenario-loss failure for its later Change Update; source and kit
  documentation explain the migration and boundaries; and no stale unprefixed
  or `.codex/skills` instruction remains.

### Human Acceptance 1: Maintainer can use and distinguish the adopted workflows

- **Observation or decision:** After stable Change Review, start a fresh Codex
  session in this source repository, inspect discovered `osgk-*` and
  `openspec-*` skills, run one status/instructions command after its version
  preflight, and explain
  which workflows are source integration versus distributable kit payload.
- **Expected result:** The maintainer finds the intended workflows without name
  collision, sees a qualified OpenSpec version at or above 1.8.0, and can
  identify the distribution and global prerequisite boundaries from normal
  entry points.
- **Timing:** After independent Change Review and before Change Complete.

### Human Acceptance 2: Maintainer accepts the simplified lifecycle ownership

- **Observation or decision:** Review the evidence summary and decide whether
  project guidance reduces repeated workflow prose while OSGK still visibly
  controls authority, review, acceptance, roadmap, and checkpoints.
- **Expected result:** The maintainer accepts the source adoption as usable and
  sufficiently guarded without self-update, machine-default-store, private API,
  or external installation behavior.
- **Timing:** After independent Change Review and before Change Complete.
