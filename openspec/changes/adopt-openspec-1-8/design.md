## Context

The repository is self-hosting the Governance Kit with a globally available
OpenSpec 1.6.0 CLI and a 1.6-generated `.codex/skills/openspec-*` tree. The
custom distributable workflows already live under `.agents/skills/`, and the
current distribution declaration treats that entire directory as kit payload.

OpenSpec 1.8.0 moves Codex skill generation to the shared `.agents/skills/`
location, adds project context and operation guidance, explicit no-spec and
capability-retirement metadata, nested capability and task support, earlier
scenario-loss detection, and a safer transactional archive. Its `core` profile
does not contain every workflow OSGK composes. Its profile configuration is
machine-global by default, and generated workflows use the bare `openspec`
command. The detailed version evidence and feature dispositions are preserved
in [research.md](research.md).

Two pending plans overlap the accepted specs affected here:
`add-toolkit-installation` and `strengthen-project-exploration`. Neither may
execute first. This change establishes the accepted baseline; each later plan
must rebase its deltas and remove duplicated source-adoption work through its
own Change Update and Plan Review.

## Goals / Non-Goals

**Goals:**

- Make OpenSpec 1.8.0 the exact reproducible runtime for this source
  repository and the runtime contract later installation consumes.
- Generate supported source Codex workflows at their canonical 1.8 location
  and compose only their executable CLI tokens and permission declaration for
  the private runtime without private API adaptation.
- Let generated `openspec-*` and distributable custom `osgk-*` skills coexist
  with a human-auditable distribution boundary.
- Use project instruction injection to reduce repeated OpenSpec-specific
  planning and operation boilerplate without moving governance authority.
- Delegate status, nested paths/tasks, validation, spec merge, retirement,
  archive transaction, rollback, and diagnostics to upstream 1.8.
- Preserve explicit OSGK authority, Plan Review, Change Review, acceptance,
  documentation, roadmap, evidence, and checkpoint controls.

**Non-Goals:**

- Install or upgrade the kit in Finance or any external repository.
- Implement the target tool selector, target projection/composition,
  install-state, replay, classification, or upgrade behavior.
- Upgrade beyond 1.8.0, auto-update the private runtime, set a default store,
  or change user-global OpenSpec/npm configuration.
- Add a custom OpenSpec schema, reorganize accepted specs, or retire a current
  capability merely to demonstrate a feature.
- Support a private initializer API, hand-maintain generated upstream workflow
  prose, apply unbounded generated-text rewriting, or promise arbitrary-agent
  private-runtime routing; this source adoption proves Codex through one
  exact-version generated-output composition.

## Decisions

### Pin one runtime and contain its configuration

Add `.openspec-kit/runtime/package.json` and lock with the exact 1.8.0 package,
plus `.openspec-kit/bin/openspec.mjs`. The launcher resolves the package binary
from the runtime tree, requires Node.js 20.19.0 or newer, forwards arguments
without a shell, preserves exit and signal behavior, and fails rather than
falling back to `PATH`.

The launcher sets `OPENSPEC_TELEMETRY=0`,
`OPENSPEC_NO_UPDATE_CHECK=1`, `DO_NOT_TRACK=1`, and contained HOME,
USERPROFILE, XDG configuration/data/cache, and temporary roots. The tracked
private OpenSpec config selects `profile: custom`, `delivery: skills`, and:

- `propose`
- `explore`
- `new`
- `continue`
- `apply`
- `update`
- `sync`
- `archive`
- `verify`

Mutable dependencies and runtime state are ignored; the package metadata,
lock, profile config, launcher, and empty-directory policy are tracked. Focused
tests compare user/global configuration and product package surfaces before and
after representative commands.

Using the system CLI would leave source behavior version-dependent. Vendoring
OpenSpec source would duplicate package management. Letting `openspec update`
upgrade the package would bypass review. The private exact package is the
smallest reproducible boundary.

### Generate upstream integration, then compose its executable boundary

First run the private 1.8 init/update flow in an owned isolated copy with the
tracked profile and Codex target. Record its selected paths, legacy cleanup,
workflow set, and pristine output hashes. If that supported flow cannot
preserve unrelated/custom skills or requires user-global state, stop for
Change Update.

OpenSpec 1.8 emits `allowed-tools: Bash(openspec:*)` and executable bare
`openspec` tokens, while this repository's `PATH` currently resolves that name
to OpenSpec 1.6.0. Root prose cannot change either fact. A tracked composition
helper therefore accepts only the qualified pristine 1.8 template shapes,
rewrites each recognized executable bare token to
`node .openspec-kit/bin/openspec.mjs`, changes the matching skill permission to
permit `node`, rejects ambiguity or executable residue, and records exact
pristine and composed hashes. It preserves all other generated bytes and is
rerun after every supported generation/update. This bounded compatibility
composition is source-owned integration, not an OSGK workflow fork.

After the isolated generation-and-composition canary passes, run the same
supported flow and exact composition in the source repository. Do not import
or monkeypatch `InitCommand`; it is not a public package export. Do not
hand-edit generated files. OSGK skills invoke the private launcher explicitly;
composed generated skills invoke it through their rewritten executable tokens.
Root `AGENTS.md` explains this ownership and requires regeneration through the
helper instead of claiming that prose remaps a shell command. The accepted
composition and hashes become the baseline toolkit installation later consumes
for additional agent targets.

The 1.6 `.codex/skills/openspec-*` tree is removed only after the generated
1.8 workflow set, discovery, and private invocation pass. This makes rollback
a normal Git restoration rather than a hand-authored regeneration.

### Namespace custom skills and filter distribution by namespace

Rename the eight custom directories, frontmatter names, and all normative and
explanatory references to `osgk-*`. Keep generated upstream skills named
`openspec-*`. The two namespaces share `.agents/skills/` without collision.

Change `.openspec-kit/distribution.txt` from a whole-root declaration to two
human-readable entries: `.openspec-kit/` and
`.agents/skills/osgk-*/`. Distribution checks expand only the custom namespace
and fail on an unprefixed alias, unexpected `osgk-*` entry, missing expected
skill, or generated `openspec-*` inclusion. This remains simpler and more
stable than listing every file or copying generated version-specific workflows
into the payload.

Moving canonical custom skills under `.openspec-kit/` would break direct source
discovery or require links/copies. Keeping the whole `.agents/skills/` root in
distribution would leak generated integration. The namespace boundary solves
both problems and prepares the existing installation plan's intended public
names.

### Use OpenSpec configuration as input, not governance

Expand `openspec/config.yaml` with concise source facts and rules:

- proposal: include roadmap trace plus evidence/acceptance labels;
- specs: preserve complete `MODIFIED` requirements and scenarios;
- design: include upstream responsibility and documentation plans;
- tasks: contain delivery work and evidence preparation, not review,
  acceptance, completion, or archive;
- Apply guidance: use the private runtime, follow the complete plan, and record
  actual evidence without inferring acceptance; and
- Archive guidance: do not bypass Change Complete guards and preserve
  warnings, links, roadmap effects, and recovery evidence.

Artifact context/rules and Apply/Archive operation guidance are injected by
OpenSpec. OSGK skills define their precedence once: Governance, explicit owner
direction, approved artifacts, and CLI-controlled state remain authoritative;
context is required prompt input and operation guidance is advisory. Do not
copy full Governance procedures into config or repeat the injected text in
artifacts.

### Adopt 1.8 feature policy at the lifecycle owner

Change Initiate owns the `skip_specs` decision. It may set the marker only
after the proposal records why no accepted behavior changes; Plan Review
independently checks the boundary. Any later requirement impact removes the
marker and restores delta creation.

Change Complete owns capability-retirement permission. It requires an explicit
plan, `retire_capabilities: true`, accepted deletion/migration intent, recovery
evidence, and exact owner authority. No other workflow infers retirement.

Every lifecycle skill reads schema-reported paths and action context. Planning
uses `isPlanningComplete`; progress uses OpenSpec's reported tracked tasks,
including nested checkboxes. Procedures no longer assume flat capability
folders or maintain their own task parser. A small isolated canary proves a
nested spec; accepted specs are not reorganized.

### Let the 1.8 archive transaction replace local mechanics

Change Complete keeps its existing preconditions: accepted reviewed delivery,
terminal evidence labels, findings, exact authority, Git safety, roadmap and
link precomputation, and documentation completeness. It additionally loads
Archive context/guidance and validates the exact change with the private
runtime.

After the guards pass it invokes:

`node .openspec-kit/bin/openspec.mjs archive <change> --json --yes`

It adds `--skip-specs` only for an exact approved archive-without-spec-update
decision. It does not use `--no-validate` without a valid explicit override.
The upstream command owns delta discovery, scenario-loss checking, rebuilt-spec
validation, prepare-before-write, spec merge or retirement, input-drift checks,
archive movement, rollback, and actionable noninteractive failures.

OSGK performs a focused preflight comparison whenever a touched requirement
already carries notes, then stops or dispositions any predicted note loss
before invoking archive. It also stops and dispositions archive warnings before
accepting success. The operations standard's unconditional manual scenario-set
comparison becomes a focused fallback for note-bearing requirements, warnings,
runtime changes, retirement, or unresolved applicability. After upstream
success, Change Complete verifies accepted specs and archive paths, then applies
only its precomputed link and roadmap effects, records evidence, and
checkpoints.

Keeping the old separate agent-driven sync plus manual move would duplicate
1.8 transaction and rollback behavior and create an avoidable partial-state
window. Calling the CLI before OSGK guards would surrender authority and
roadmap/link control. The ordered composition retains the correct ownership.

### Preserve a responsibility map

- **OpenSpec 1.8:** runtime CLI parsing; root and schema resolution; artifact
  paths and status; instruction enrichment; planning completion; task progress;
  nested capability discovery; strict validation; spec merge and retirement;
  archive movement, rollback, and diagnostics; generated `openspec-*` skills.
- **Governance Kit:** target/lifecycle routing; authority and declarations;
  roadmap fit; protected plan meaning; review and corrections; documentation;
  evidence and human acceptance; external/destructive stops; link and roadmap
  completion effects; Git checkpoints; distributable `osgk-*` skills.
- **Approved local adaptation:** exact private launcher and tracked profile;
  version-bound generated-output command/permission composition; `AGENTS.md`
  ownership and regeneration guidance; namespace-filtered distribution;
  prompt-input precedence; focused fallback comparison when upstream cannot
  establish archive applicability.
- **Rejected duplication:** local artifact graph, task parser, nested-path
  resolver, scenario-loss validator, spec merger, retirement engine, archive
  mover/rollback, general prompt rewriter, private initializer adapter, or
  auto-updater.

## Documentation Plan

### Source OpenSpec runtime and generated integration

- **Scope element:** Private command, profile, generated-skill location,
  bounded command/permission composition, migration from `.codex/skills`, and
  source maintenance procedure.
- **Audience and lasting need:** Source maintainers and agents need to run and
  refresh the exact integration without touching global state.
- **Document and location:** Root `README.md` generated-integration section,
  project-owned `AGENTS.md` introduction, and `docs/README.md` routes.
- **Action:** UPDATE.
- **References to update:** Every source instruction that names bare
  `openspec`, `.codex/skills`, or unprefixed custom skills.
- **Proof:** Link/term search, private runtime observations, discovery test, and
  fresh-reader check.

### Installed-kit ownership and supported OpenSpec behavior

- **Scope element:** `osgk-*` namespace, distribution filter, private runtime,
  project config inputs, spec skipping, nested paths/tasks, retirement, and
  transactional archive.
- **Audience and lasting need:** Kit adopters and agents need to distinguish
  kit-owned workflows from generated upstream workflows and operate the
  supported features safely.
- **Document and location:** `.openspec-kit/README.md`, applicable standards,
  managed root block, and one focused
  `.openspec-kit/docs/openspec-integration.md` guide.
- **Action:** ADD and UPDATE.
- **References to update:** Distribution declaration, templates, skill links,
  documentation index, responsibility map, and completion guidance.
- **Proof:** Distribution/link checks, behavior-to-document inspection, and a
  consequential fresh-reader check with compatible and incompatible requests.

### Superseded names and 1.6 instructions

- **Scope element:** Unprefixed custom identities, `.codex/skills` source
  integration, global/bare command examples, and manual archive mechanics.
- **Audience and lasting need:** No reader should follow obsolete entry points
  after migration; historical archived records remain unchanged.
- **Document and location:** Current root, docs, `.openspec-kit/`, tests, and
  live roadmap references only.
- **Action:** DELETE and UPDATE.
- **References to update:** Current inbound links and executable skill names;
  do not rewrite archived changes or noncanonical historical snapshots unless
  they falsely claim to be current.
- **Proof:** Scoped stale-reference search distinguishing current from
  historical evidence, link checks, and fresh-reader result.

Every non-`NONE` action and its proof appears in `tasks.md`.

## Risks / Trade-offs

- **Generated and custom skills share one root** → Enforce `openspec-*` versus
  `osgk-*` namespaces and test the distribution expansion, not the parent
  directory.
- **Tracked private profile can drift or be mutated** → Validate exact config
  content before every generated update and fail on dirty unexpected changes.
- **Generated workflows contain bare commands and a bare-command permission** →
  Bind the pristine 1.8 hashes, compose every recognized executable token and
  permission declaration, reject residue or template drift, and exercise every
  selected workflow through the launcher. Installation later consumes this
  source baseline and extends the same qualified composition to selected
  targets.
- **Breaking custom skill rename affects current references** → Rename all
  current entry points atomically, search the live tree, and preserve only
  explicitly historical records.
- **Archive delegation could hide a regression** → Pin 1.8.0, run focused
  feature canaries, inspect structured output, and retain version-change and
  warning-triggered fallback comparison.
- **A canary archive is not this change's actual completion** → Record it only
  as transaction evidence; actual review, acceptance, archive, and roadmap
  transition remain separate lifecycle observations.
- **Pending plans overlap changed specs** → Do not edit them here. Their
  roadmap gates require later Change Update and Plan Review against the
  accepted adoption result.
- **OpenSpec 1.8 broad validation exposes an untouched pending-plan defect** →
  Require target and accepted-spec validity, keep all-item validation as a
  diagnostic, record the exact `strengthen-project-exploration` failure and its
  later Change Update route, and do not repair it in this change.
- **Private runtime installation uses npm/network during execution** → Bind the
  exact registry tarball and integrity, use lock-based installation with
  scripts/audit/fund disabled, record configured and observed effects, and stop
  if a new origin or credential is required.

## Migration Plan

1. Reconfirm the 1.8.0 package, integrity, Node engine, generated targets,
   profile set, config schema, instruction/status JSON, and archive behavior.
2. Add the private runtime metadata, lock, contained profile/config, launcher,
   ignore rules, and focused tests; install ignored dependencies only under
   execution authority.
3. Generate the selected 1.8 workflows in an owned isolated copy, apply the
   version-bound command/permission composition, and verify custom-skill
   preservation plus pristine/composed hashes before changing the source tree.
4. Rename custom skills and references to `osgk-*`, update the distribution
   declaration and checks, then apply the supported 1.8 source generation and
   retire the legacy generated tree.
5. Update OpenSpec configuration, OSGK skills, standards, root instructions,
   templates, and documentation; remove superseded manual mechanics.
6. Run feature canaries, real source commands for this change, repository
   checks, strict 1.8 validation, documentation review, and evidence mapping.

Before completion, rollback is ordinary Git restoration to the reviewed plan
base plus removal of only positively identified ignored runtime/cache/temp
state. Do not automatically delete uncertain paths or rewrite user-global
configuration. After acceptance and archive, a version rollback requires a new
governed change because accepted contracts and generated integration have
changed.

## Open Questions

None at planning time. Any implementation-time change to the pinned package,
qualified generated template/hash set, supported CLI/configuration contract,
or bounded executable-token/permission composition, or any need for private
API access, machine-global mutation, unbounded generated-text rewriting, or
broader distribution semantics, is a material plan issue and returns through
Change Update and Plan Review.
