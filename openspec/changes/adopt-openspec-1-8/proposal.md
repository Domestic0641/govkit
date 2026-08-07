## Why

The repository still runs OpenSpec 1.6-generated Codex integration while the
toolkit installation plan assumes OpenSpec 1.8.0. Adopting and proving 1.8 in
the source repository first separates runtime and workflow compatibility from
external installation risk and lets the Governance Kit replace local lifecycle
mechanics that upstream now provides safely.

## What Changes

- Add an exact project-private `@fission-ai/openspec` 1.8.0 runtime and launcher
  that isolate configuration and mutable state, disable telemetry and update
  checks, and leave the product and machine-wide Node/npm configuration alone.
- Replace the 1.6-generated `.codex/skills/openspec-*` tree with supported
  1.8-generated `.agents/skills/openspec-*` workflows selected through one
  tracked custom profile, then apply one deterministic version-bound
  composition that routes executable CLI tokens and skill permissions to the
  private launcher without changing upstream workflow meaning.
- **BREAKING:** Prefix the eight distributable custom skill identities and
  directories with `osgk-` so they can coexist with generated upstream skills
  under `.agents/skills/`, and make the human-auditable distribution declaration
  include only that namespace plus `.openspec-kit/`.
- Add concise project context, per-artifact rules, and Apply/Archive operation
  guidance to `openspec/config.yaml`; Governance remains authoritative for
  permission and lifecycle routing.
- Adopt `isPlanningComplete`, schema-reported paths and action context,
  nested-spec preservation, nested-task progress, `skip_specs`, and deliberate
  capability retirement through explicit Governance Kit policies.
- Replace the Governance Kit's unconditional manual delta-sync/archive sequence
  with the supported 1.8 transactional archive command after its existing
  acceptance, authority, roadmap, link, and checkpoint guards pass. Retain
  focused direct comparison only when upstream validation warns, the runtime
  contract changes, or applicability remains uncertain.
- Update source and kit documentation for the private command, generated versus
  distributable skill ownership, supported maintenance operations, migration,
  and recovery. Do not install into an external repository in this change.

## Capabilities

### New Capabilities

- `openspec-runtime-integration`: Defines the exact private OpenSpec 1.8
  runtime, source integration, project instruction injection, supported feature
  policy, and version-qualified lifecycle contract.

### Modified Capabilities

- `distribution-boundary`: Separate generated `openspec-*` source integration
  from the namespace-filtered distributable `osgk-*` skill payload.
- `governed-work`: Require governed workflows to use supported private-runtime
  status/instruction contracts and delegate upstream mechanics without treating
  injected guidance as authority or evidence.
- `change-initiation`: Make the no-spec-delta decision explicit and use
  schema-reported 1.8 planning completion and paths.
- `change-completion`: Use guarded transactional 1.8 archive behavior,
  including explicit spec skipping or capability retirement and complete
  nested-task checks.

## Impact

- **Dependencies:** Adds exact `@fission-ai/openspec` 1.8.0 runtime metadata and
  lock under `.openspec-kit/runtime/`; requires Node.js 20.19.0 or newer to run
  the private CLI.
- **Agent integration:** Moves generated OpenSpec Codex skills from
  `.codex/skills/` to `.agents/skills/`, composes their bare CLI calls and
  permission declaration for the private runtime, renames custom public skill
  identities to `osgk-*`, and updates their repository-wide references.
- **Governance and OpenSpec:** Updates lifecycle skills, shared standards,
  `openspec/config.yaml`, affected specifications, distribution checks, and
  archive behavior. No custom OpenSpec schema is added.
- **Successor changes:** `add-toolkit-installation` remains unchanged and
  non-Apply-ready during this change; after adoption is accepted it must remove
  duplicated runtime/source-adoption work and consume this baseline.
- **External effects:** Planning and source implementation only. No Finance
  access or write, global OpenSpec/npm install or configuration, machine-wide
  default store, runtime self-update, push, publication, or deployment.

## Roadmap Trace

- **Roadmap:** [OpenSpec Governance Kit V1 item 8](../../../roadmaps/openspec-governance-kit-v1-roadmap.md#8-adopt-openspec-18).
- **Outcome contribution:** Establish a tested source-repository OpenSpec 1.8
  baseline that toolkit installation can consume without also diagnosing a
  source migration.
- **Dependencies:** Accepted lifecycle, documentation, distribution, intake,
  and review foundations through `unify-governed-review`; Roadmap Develop
  checkpoint `cce8b43` records this item Ready and makes installation its
  dependent successor.
- **Primary real-use scenario:** Run this change's real status, artifact and
  Apply instructions, strict validation, Apply progress, and Verify context
  through the private 1.8 runtime; discover both `osgk-*` and selected
  `openspec-*` skills from `.agents/skills/`; then exercise the guarded archive
  transaction against an isolated source-repository canary while leaving this
  change's actual acceptance and completion to their normal gates.
- **Successor boundary:** After this change is reviewed, accepted, and
  completed, `add-toolkit-installation` uses Change Update to remove its
  duplicated source runtime, integration, and namespace work. This change
  performs no target installation, tool selector integration, Finance proof,
  install-state creation, or upgrade behavior.

## Evidence and Acceptance Plan

### Automated Evidence 1: The private runtime is exact and contained

- **Check:** Verify package and lock integrity, supported Node enforcement,
  direct package-entry resolution, telemetry/update opt-outs, contained
  HOME/XDG/cache/temp state, exit/signal behavior, and unchanged product and
  user-global Node/npm/OpenSpec configuration before and after representative
  commands.
- **Expected result:** Every governed source invocation reports OpenSpec 1.8.0,
  mutable state remains under approved kit paths, and no global or product
  dependency/configuration surface changes.

### Automated Evidence 2: Generated and custom skills coexist without leaking into distribution

- **Check:** Apply the tracked custom profile in an isolated projection and the
  source repository, bind pristine and composed output hashes, verify the
  version-bound composition rewrites every recognized executable bare CLI
  token and permission declaration to the private launcher, verify all required
  `openspec-*` and eight `osgk-*` skills are discoverable under
  `.agents/skills/`, and enumerate the namespace-filtered distribution payload.
- **Expected result:** Required workflows are present once, excluded workflows
  and unprefixed custom aliases are absent, `.codex/skills/openspec-*` is
  retired, no ambiguous or executable bare `openspec` invocation remains,
  every composed workflow reports 1.8.0 in a real invocation, and generated
  upstream skills are excluded from distribution.

### Automated Evidence 3: Project instructions are injected with safe precedence

- **Check:** Capture JSON instructions for proposal, specs, design, tasks,
  Apply, and Archive using the private runtime and exercise representative
  compatible and conflicting context/guidance inputs.
- **Expected result:** Context, artifact rules, and operation guidance appear
  only where supported; governance, owner, plan, paths, built-in instructions,
  and CLI state remain controlling; injected text is not copied as artifact
  boilerplate or treated as authority/evidence.

### Automated Evidence 4: OpenSpec 1.8 lifecycle features fail and succeed at the right boundaries

- **Check:** In owned isolated copies, exercise a valid `skip_specs` change and
  marker/spec conflict, nested capability validation and archive, nested task
  progress, scenario-loss validation, note-loss warning, deliberate capability
  retirement, and a noninteractive blocked archive with its rerun diagnostic.
- **Expected result:** Every supported case preserves its full nested path and
  declared meaning; incomplete or information-losing cases block; retirement
  occurs only with valid metadata; diagnostics name the exact missing input.

### Automated Evidence 5: OSGK delegates lifecycle mechanics without losing its guards

- **Check:** Inspect and exercise the updated initiation, execution, review,
  and completion contracts against the responsibility map, including direct
  OSGK private-launcher use, composed generated-workflow use, private
  status/instruction use, and a transactional canary archive after simulated
  acceptance guards.
- **Expected result:** OpenSpec owns artifact paths, planning completion, task
  progress, validation, spec merge, retirement, archive movement, rollback, and
  diagnostics; OSGK retains authority, review, acceptance, links, roadmap,
  evidence, and checkpoint ownership with no competing parser or archive path.

### Automated Evidence 6: Repository contracts and documentation remain coherent

- **Check:** Run focused runtime and workflow tests, distribution and namespace
  checks, strict OpenSpec 1.8 validation for this change and every accepted
  specification, all-item validation as a diagnostic, direct
  archive-applicability checks where required, link checks, strict UTF-8, the
  documentation fresh-reader check, and `git diff --check`.
- **Expected result:** All governed and generated entry points route to the
  private runtime; this change and accepted specs are coherent; the diagnostic
  honestly isolates the known untouched `strengthen-project-exploration`
  scenario-loss failure for its later Change Update; source and kit
  documentation explain the migration and boundaries; and no stale unprefixed
  or `.codex/skills` instruction remains.

### Human Acceptance 1: Maintainer can use and distinguish the adopted workflows

- **Observation or decision:** After stable Change Review, start a fresh Codex
  session in this source repository, inspect discovered `osgk-*` and
  `openspec-*` skills, run one private status/instructions command, and explain
  which workflows are source integration versus distributable kit payload.
- **Expected result:** The maintainer finds the intended workflows without name
  collision, sees OpenSpec 1.8.0, and can identify the distribution and private
  runtime boundaries from normal entry points.
- **Timing:** After independent Change Review and before Change Complete.

### Human Acceptance 2: Maintainer accepts the simplified lifecycle ownership

- **Observation or decision:** Review the evidence summary and decide whether
  project guidance reduces repeated workflow prose while OSGK still visibly
  controls authority, review, acceptance, roadmap, and checkpoints.
- **Expected result:** The maintainer accepts the source adoption as usable and
  sufficiently guarded without self-update, machine-default-store, private API,
  or external installation behavior.
- **Timing:** After independent Change Review and before Change Complete.
