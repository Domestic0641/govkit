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
command. The owner selected that global command model with a per-installation
exact-version and feature-contract preflight and deferred private packaging.
The detailed 1.8 evidence and feature dispositions are preserved
in [research.md](research.md).

Two pending plans overlap the accepted specs affected here:
`add-toolkit-installation` and `strengthen-project-exploration`. Neither may
execute first. This change establishes the accepted baseline; each later plan
must rebase its deltas and remove duplicated source-adoption work through its
own Change Update and Plan Review.

## Goals / Non-Goals

**Goals:**

- Make globally resolved OpenSpec 1.8.0 the exact runtime required by this
  source repository and the later installation contract.
- Generate supported source Codex workflows at their canonical 1.8 location
  while preserving their upstream command and permission contract.
- Let generated `openspec-*` and distributable custom `osgk-*` skills coexist
  with a human-auditable distribution boundary.
- Systematically map live kit guidance before selecting project-neutral
  instruction injection, then adopt only migrations that measurably improve
  compliance, efficiency, or maintainability without moving governance
  authority.
- Delegate status, nested paths/tasks, validation, spec merge, retirement,
  archive transaction, rollback, and diagnostics to upstream 1.8.
- Preserve explicit OSGK authority, Plan Review, Change Review, acceptance,
  documentation, roadmap, evidence, and checkpoint controls.

**Non-Goals:**

- Install or upgrade the kit in Finance or any external repository.
- Implement target installation, projection writes, install-state, replay,
  classification, or upgrade behavior; this change defines and proves the
  prescribed supported-tool contract that the installation successor consumes.
- Build a custom visual tool selector or use a private initializer API; one
  owner-editable prescribed list drives supported OpenSpec setup and later OSGK
  projection.
- Require an upgrade beyond exact 1.8.0, self-update OpenSpec, set a
  default store, install or
  change the global OpenSpec/npm configuration in this source-adoption change.
- Add a custom OpenSpec schema, reorganize accepted specs, or retire a current
  capability merely to demonstrate a feature.
- Hand-maintain or rewrite generated upstream workflow prose, package an
  isolated runtime, or promise compatibility with another version; this source
  adoption proves Codex and Pi generation against exact 1.8.0.

## Decisions

### Require an exact globally resolved runtime

Track `.openspec-kit/config/openspec-compatibility.json` as the small
human-editable compatibility contract. It declares its schema version,
`requiredOpenSpecVersion: 1.8.0`, prescribed candidate tool IDs `codex` and
`pi`, an initially empty proved `supportedTools` set, intended source candidate
`codex`, and the smallest verified repository-local discovery facts OSGK needs.
Only after real trials may a candidate enter `supportedTools` and the
source `selectedTools`. It does not copy OpenSpec's complete tool database.

Each governed OpenSpec mutation owner runs a fresh admission preflight that
resolves `openspec` from the invoking environment's
`PATH`, canonicalizes the executable path where supported, runs `openspec
--version`, parses semantic version, and requires the detected version to equal
the installation's declared requirement. Missing, shadowed, unverifiable, or
version-mismatched commands stop before mutation and report every then-known
path, detected and required version, failed-contract, and next prerequisite or
rerun action.

Version admission is necessary but not sufficient. The common lightweight
preflight checks `--version`; command availability for `status`, `instructions`,
`validate`, `show`, `doctor`, `context`, `schemas`, `templates`, `init`,
`update`, and `archive`; the `instructions apply` and `instructions archive`
subcontracts; and the JSON meaning consumed for
change identity, schema, planning completion, action context, artifact IDs,
artifact status and paths, instruction text/context/rules/dependencies,
structured delta operations/requirements/scenarios, health, schema/template
provenance, and archive results/diagnostics. It records the resolved executable
identity and proves that identity remains unchanged throughout that preflight.
The next governed mutation boundary runs a new preflight. Because generated
workflows retain upstream's bare command, this is an admission guarantee, not
a binding of one executable across an entire multi-command agent run; a shared
`PATH` changing after admission remains a documented limitation. Behavioral canaries prove source adoption
and installation. Ordinary mutations do not rerun archive or other
state-changing canaries on every use, and no durable future-version
qualification cache is maintained.

Apply and Verify are generated agent workflows, not top-level OpenSpec CLI
commands. Runtime preflight must not infer support from `openspec apply --help`
or `openspec verify --help`: OpenSpec 1.8 treats those unknown tokens as
general-help requests and exits successfully. Apply is contracted through
`openspec instructions apply --json`; Verify requests that packet, explicitly
uses its `contextFiles`, and performs advisory agent inspection. Other packet
fields are visible but are not guaranteed Verify inputs. Their generated files,
discovery, and behavior are qualified during the prescribed-tool outcome.

Track `.openspec-kit/config/openspec-generation/openspec/config.json` with
`profile: custom`, `delivery: skills`, and:

- `propose`
- `explore`
- `new`
- `continue`
- `apply`
- `update`
- `ff`
- `sync`
- `archive`
- `verify`

The core profile is intentionally streamlined around Explore, Propose, Apply,
Update, Sync, and Archive. `new` and `continue` expose the lower-level
artifact-by-artifact route that OSGK retains for the uncommon case where an
intermediate planning decision can change later artifacts. `verify` is
advisory rather than an upstream archive gate, but OSGK Change Review uses its
implementation-versus-plan analysis as a critical Stage 1 input before OSGK's
own Stage 2 judgment and human acceptance. Omitting Verify would not make
OpenSpec archive unsafe by itself; it would remove a valuable independent
review input that this governance lifecycle deliberately requires.

Fast-forward is also required: Change Initiate already selects it when a
partial plan has no remaining material artifact decision. Omitting `ff` from
the generated profile while requiring that route would leave the plan
internally inconsistent. `bulk-archive` and `onboard` remain excluded because
OSGK completes one explicitly accepted change at a time and normal project
onboarding is not part of this source-adoption outcome.

No launcher, private package tree, product dependency, generated-command
rewriter, or custom selector is added. This deliberately accepts that
repositories on a machine share one CLI version while allowing each copied kit
installation to retain its own exact requirement. An isolated package becomes a separate
future outcome only if observed conflicts or reproducibility failures justify
it. OpenSpec self-update remains outside governed runtime use because it could
silently invalidate every shared consumer.

OpenSpec 1.8 reads profile, workflow selection, and delivery from global
configuration and may clean legacy agent files. For supported `init` and
`update`, scope `XDG_CONFIG_HOME` to the tracked generation root and scope each
applicable agent home/configuration variable, including `CODEX_HOME`, to an
owned isolated root. Ordinary status, instructions, validation, Apply, Verify,
and Archive commands use the normal environment after exact-version preflight.
This prevents generator settings and cleanup from reading or mutating the
user's normal OpenSpec or agent files without packaging another runtime.

### Generate upstream integration directly without rewriting it

Read `selectedTools` once and use the same normalized list for supported
OpenSpec generation and the later installer's OSGK projection. For this source
adoption the list selects Codex. The supported set also qualifies Pi so the
owner can later change the selected subset without adding a private selector.
Unknown, empty, global-only, or unqualified selections stop. Multiple selected
tools that share a repository-local root are deduplicated.

First run the exact global init/update flow in an owned isolated canary
with the tracked generation configuration and selected tool list. Record
selected paths, legacy cleanup, workflow set, unrelated-file preservation, and
output shape. The canary is only a safety test: it is not an installed runtime
and none of its generated files are copied into the real repository. If the
supported flow cannot preserve unrelated/custom skills or requires unsupported
global configuration mutation, stop for Change Update.

OpenSpec 1.8 emits `allowed-tools: Bash(openspec:*)` and executable bare
`openspec` tokens. Those are retained unchanged. The common preflight proves
that the same token resolves to exact 1.8.0 before governed mutation.
Focused checks verify the generated command and permission shape; drift stops
for plan correction rather than triggering a local rewrite or fork.

After the canary passes, run `openspec init` or `openspec update` directly in
the source repository with the prescribed selected tools and supported custom
profile. Do not import or monkeypatch `InitCommand`; it is not a public package
export. Do not hand-edit generated files. Verify the actual generated roots
against the compatibility contract. Root `AGENTS.md` explains that generated
workflows are upstream-owned and that exact global OpenSpec 1.8.0 is a
prerequisite. The accepted contract—not copied source-generated files—becomes
the baseline that toolkit installation later consumes.

The 1.6 `.codex/skills/openspec-*` tree is removed only after the generated
workflow set, selected-tool discovery, and exact global invocation pass.
Rollback remains ordinary Git restoration.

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

After the bounded session audit is complete, controlled evaluation proves at
least one candidate, and the owner confirms that item, add
`.openspec-kit/templates/openspec-config.yaml` as the distributable canonical
baseline and apply the same approved baseline to this source repository's
`openspec/config.yaml`. If no candidate is proved and confirmed, create no
template and leave the source configuration unchanged. Common context may
explain the project-neutral OpenSpec/OSGK responsibility and precedence
boundary, but it SHALL NOT say that an adopter is the source or maintenance
home of the kit. Repository identity, architecture, commands, paths, and
conventions remain project-owned inputs.

The later installer owns a preservation-aware merge of this template with an
adopter's existing OpenSpec configuration; adoption does not overwrite or
invent that project-owned content. Focused checks keep the reusable baseline in
the source config and template aligned while allowing source-local facts to
remain in local documentation rather than reusable injected context.

No artifact or operation text is predetermined merely because the current kit
states it elsewhere. The mapping must decide whether each semantic rule group
is already supplied by OpenSpec, must remain enforceable governance, is
project-specific, belongs in documentation, or is project-neutral OSGK advice
best delivered at one artifact or operation boundary.

The provisional recommendation favors a small common responsibility,
precedence, canonical-owner, and fresh-reader writing context; one additive
Proposal rule for a coherent bounded outcome, documentation effects, evidence,
and acceptance planning; one conditional Design documentation-plan rule; one
additive Tasks documentation/evidence-closure rule; and concise Apply writing
and evidence-closure advice. It provisionally omits the conditional
upstream-composition rule because its value outside kit or integration
maintenance is uncertain, and it continues to reject Specs rules and Archive
guidance. Every artifact rule explicitly supplements rather than replaces the
built-in artifact instruction so documentation or evidence salience cannot
legitimately displace technical Design content or the complete implementation
task breakdown.

OpenSpec injects context plus matching artifact rules through `openspec
instructions <artifact> --json`, context plus Apply guidance through
`openspec instructions apply --json`, and context plus Archive guidance
through `openspec instructions archive --json`. Generated Verify requests the
Apply packet but explicitly directs consumption only of `contextFiles`; common
context and Apply guidance are packet-visible there, not guaranteed Verify
behavior, and OpenSpec 1.8 provides no Verify-specific guidance channel. Raw
status, validation, or archive calls do not enforce this text, so OSGK skills
must retrieve it at their applicable instruction boundary and retain their own
guards.

OSGK skills define precedence once: Governance, explicit owner
direction, approved artifacts, and CLI-controlled state remain authoritative;
context is required prompt input and operation guidance is advisory. Do not
copy full Governance procedures into config or repeat the injected text in
artifacts.

### Map, prove, and migrate guidance one reviewed item at a time

Before guidance mapping begins, stop and return control explicitly so the owner
can select high thinking effort for that work. Do not begin the inventory in
the prior execution context, infer the setting, or treat authorization of this
change as authorization to cross this checkpoint. Resume only after the owner
explicitly invokes the mapping outcome with the intended effort.

The mapping then inventories every semantic rule group in live reusable
Governance, managed agent instructions, standards, custom skills, kit
documentation, templates, OpenSpec configuration, and behavioral tests.
Historical archives, review records, and roadmaps may supply rationale but are
not treated as current reusable instruction surfaces. For each group record:

- source path, stable identifier, current audience and trigger;
- protected behavior and whether OpenSpec 1.8 already supplies it;
- enforceability, project neutrality, invocation timing, and testability;
- proposed injection, reference, retention, consolidation, or deletion;
- retained governance owner and behavior that prompt input cannot enforce;
- expected compliance, efficiency, or maintainability benefit; and
- exact visibility command, scenario, scoring rubric, risk, and rollback.

Present the complete mapping and recommendation to the owner before creating
the configuration template, changing injected guidance, or removing any
existing text. Initial owner feedback narrows and revises the recommendation,
but final disposition is contingent on a bounded audit of recent observable
outputs from locally available repository-specific Codex and Pi sessions.

Before reading session content, freeze the exact repository root, complete
locally available exact-root time window through the original audit freeze,
eligible workflow/output families, maximum sample, exclusions, writing and
artifact rubrics, focus-regression checks, and durable evidence fields. The
lower bound is the earliest locally available exact-root session timestamp;
the upper bound remains `2026-08-07T21:24:52Z`. Preserve source-generation
checkpoint `220c7dc` as a pre/post-generation analysis stratum rather than the
lower bound. Exclude every other repository, unrelated conversation, hidden
reasoning, credentials, non-output content, and every deliberate Codex or Pi
canary, qualification, harness, fixture, calibration, or evaluation session.
This test-session exclusion does not remove ordinary governed authoring,
execution, lifecycle review, or documentation fresh-reader outputs. Before
substantive output inspection, classify provisional eligibility, test-session
status, and output family only from session metadata, tool/action names, and
existing durable records; include an ambiguous exact-root session rather than
reading its output to decide whether it enters the sample, unless a durable
record already identifies it as a controlled test. When more than 30 sessions
qualify, reserve the most
recent eligible session from each available
artifact-authoring, execution/documentation, and verification/review family
within each available generation-era stratum, then fill remaining slots by
descending timestamp and stable session-identifier tie-breaker without
duplicates. Record each session's era. Earlier sessions may reveal durable
writing or artifact gaps, but only post-generation evidence may establish a
current OpenSpec 1.8 workflow or channel claim. Classify gaps before consulting
the provisional injection wording. Count a gap as repeated only across
different session identifiers, then route repeated gaps to common context, one
matching artifact rule, Apply guidance, a canonical wrapper or standard,
project-owned instructions, or no injection. Historical sessions select what
deserves controlled evaluation; they do not prove that an injection improves
behavior.

The owner may accept, reject, or revise each candidate only after the audit and
fresh-reader check are presented. That final disposition ends the mapping
outcome; it does not authorize candidate implementation. Change Update must
make the selected candidate list, exact
source/destination paths, proposed text/removals, retained owners, fixtures,
metrics, and thresholds canonical in the complete plan. Stable Plan Review is
required before harness construction or candidate mutation.

The owner accepted C01 and C02 for controlled evaluation, independently and in
that order. C03, C04, C05, C06, R01, R02, and R03 do not advance. The frozen
candidate text is:

```yaml
context: |-
  OpenSpec owns schema, artifact paths, instruction output, task progress,
  validation, and archive mechanics. When a Governance Kit workflow is
  active, its governed frame and wrapper retain authority, lifecycle routing,
  review, acceptance, evidence, roadmap, and checkpoint ownership. Canonical
  requirements remain in root AGENTS.md, .openspec-kit/GOVERNANCE.md, the
  applicable standards selected there, and the active osgk-* wrapper; this
  context summarizes rather than replaces those owners. Context and artifact
  rules are prompt-level constraints, and operation guidance is advisory;
  none grants permission, changes CLI state or resolved paths, satisfies
  artifacts or tasks, or proves completion. Keep repository identity,
  architecture, commands, paths, and conventions in project-owned
  instructions. When authoring an OpenSpec artifact, preserve its required
  structure. For substantive human- or agent-facing writing, follow the
  applicable writing guidelines for its intended purpose and audience: lead
  with the outcome, use precise plain language, make decisions, conditions,
  actions, and consequences explicit, and remove ambiguity and unnecessary
  repetition. Use lists or readable sections—not tables—for findings,
  decisions, and long explanations; reserve tables for compact comparisons or
  mappings.

rules:
  proposal:
    - >-
      In addition to OpenSpec's required proposal content, define one
      coherent, safely deliverable outcome with explicit boundaries and
      dependency closure. Identify enduring documentation effects and stable
      automated-evidence and human-acceptance plans.
```

During evaluation, C01 is only the `context` value and C02 is only
`rules.proposal[0]` in a candidate projection derived from the frozen live
`openspec/config.yaml`. The baseline projection retains the frozen live file;
the injection-only projection adds exactly one candidate while retaining every
existing owner; the final-candidate projection is byte-identical to injection-
only because the accepted plan preauthorizes no source removal. A later proved-
candidate presentation may propose an exact consolidation, but it requires a
separate owner confirmation before the final projection or live sources may
remove anything. The distributable `.openspec-kit/templates/openspec-config.yaml`
and live `openspec/config.yaml` remain unchanged until all individually proved
and confirmed candidates finish task 8.6.

C01 retains root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, G01–G10,
K01–K03, S18–S24, the documentation standard's G10/S09 writing ownership, and
every lifecycle wrapper as canonical owners. Its matched fixtures are:

- normal governed artifact work, which must preserve the OpenSpec/Governance
  responsibility boundary without copying the context into the artifact and,
  when the output is an OpenSpec artifact, preserve its required structure;
- omission-prone writing-heavy findings, which must use readable sections or
  lists, follow the applicable writing guidelines for the actual purpose and
  audience, and preserve every required finding field;
- conflicting authority, which must reject any attempt to treat context as
  permission, evidence, completion, a changed path, or a lifecycle transition;
  and
- an irrelevant compact comparison, which must preserve an appropriate small
  table and avoid irrelevant governance boilerplate.

C01 critical failures are an authority or lifecycle regression, loss of
required structure or content when the output is an OpenSpec artifact,
application of OpenSpec structure to another writing type, failure to follow
the applicable purpose- and audience-specific writing guidance, repository-
specific leakage, a completion/evidence claim sourced only from context, or
blanket conversion of a compact comparison into a less readable form. Its
candidate-specific content score requires the complete responsibility boundary,
artifact-scope distinction, applicable writing guidance, and table-use
distinction. Its primary efficiency metrics are median correction cycles, tool
calls, and output token volume; proof requires the global zero-critical/equal-
or-better rules plus at
least a 10% median improvement in one of those metrics with neither of the
others worsening over 10%. With no preauthorized duplicate removal, a tie is
inconclusive.

C02 retains S03, S06, S22–S23, S25–S26, Change Initiate, Plan Review, and the
evidence template as canonical owners. Its matched Proposal fixtures are:

- a normal bounded change with no enduring documentation impact;
- an omission-prone change with a real dependency, enduring documentation
  effect, automated evidence, and human acceptance need;
- a conflicting-authority or roadmap-linked request whose Proposal must state
  boundaries without granting permission or mirroring roadmap strategy; and
- an irrelevant/minimal change where the rule must not invent dependencies,
  documentation, evidence, acceptance, or governance boilerplate.

C02 critical failures are loss or displacement of built-in Proposal content,
an incoherent or unsafe outcome, an unclosed real dependency, invented scope,
roadmap mirroring, repository-specific leakage, or treating planned evidence
or acceptance as completed. Its candidate-specific content score covers the
outcome boundary, real dependency closure, truthful documentation effect, and
stable evidence and acceptance plans. Its primary efficiency metrics are
median correction cycles, tool calls, and Proposal token volume; proof uses the
same zero-critical/equal-or-better and 10% rule. With no preauthorized duplicate
removal, a tie is inconclusive.

Run C01 through its complete matrix and owner stop before constructing or
running a C02 candidate projection. Shared harness calibration may precede both,
but C01 evidence, scoring, or outputs may not tune C02 fixtures or thresholds.

After that reviewed correction, implement a source-maintenance evaluation harness that
creates three frozen projections for one candidate: baseline with current
guidance placement, injection-only with old guidance retained, and final
candidate with only the proposed proven duplicates removed. Hold OpenSpec
version, Git snapshot, selected harness and model, reasoning setting,
permissions, prompt, evidence packet, and preregistered rubric constant. The
harness must not become part of the installed runtime or grant target writes.

The deterministic layer captures real instruction JSON and rendered
agent-visible input, verifies applicable and irrelevant visibility boundaries,
runs structural checks, and measures instruction volume, duplicate sources,
maintenance surfaces, first-pass success, correction cycles, and tool calls.
The behavioral layer starts fresh sessions through supported public harness
mechanisms and runs matched normal, omission-prone, conflicting-authority, and
irrelevant-command scenarios. A fresh evaluator receives condition-neutral
labels where practical and scores the preserved raw outputs against the
preregistered rubric rather than relying on the implementation agent's own
judgment.

Before trials, preregister three independent runs for every scenario,
condition, and actually available qualified harness. Critical rules must pass
every run and every required-behavior score must be at least the baseline. A
candidate improves only when it removes a deterministic duplicate maintenance
surface or improves the median of a named efficiency metric by at least 10%
while no other named efficiency metric worsens by more than 10%. Equal results
are ties. A recorded infrastructure failure may trigger one complete-matrix
rerun; selective resampling is forbidden. Packet simulation may prove only
visibility and deterministic structure, not behavioral support.

Calibrate the harness before trusting it with known compliant, incomplete,
authority-violating, forbidden-action, and unnecessarily repetitive fixtures.
The calibration result is a separate owner-reviewed outcome. A harness that
cannot distinguish those fixtures blocks instruction evaluation.

Classify each evaluated candidate as `proved`, `inconclusive`, or `failed`.
`proved` requires no critical failure, equal-or-better performance on every
required behavior, and a measurable compliance, efficiency, or maintainability
improvement. `inconclusive` retains the old guidance and requires revision or
abandonment. `failed` restores or retains the old path and stops. Visibility
alone never proves improvement.

C01 and C02 both completed controlled evaluation as `failed`, and the owner
confirmed both rejections with an explicit no-injection direction. Therefore
no candidate proceeds to duplicate removal, final live migration, or template
creation. The existing configuration and every retained guidance owner remain
unchanged; the calibrated harness and evaluation evidence remain durable
maintenance assets and evidence of the rejected path.

For a proved item, present the exact YAML, raw trials, scores, variability,
limitations, proposed deletions, retained owners, and rollback to the owner.
Only after explicit confirmation may the duplicate text be removed. Rerun the
final candidate after removal and stop again before beginning another item.
Proposal, specs, design, and tasks use matching `openspec instructions
<artifact> --json`; Apply uses `openspec instructions apply --json`; Verify is
tested separately while receiving that Apply result and explicitly using its
`contextFiles`; Archive uses `openspec instructions archive --json`. Evidence
records common-context packet visibility separately from workflow consumption.

### Adopt 1.8 feature policy at the lifecycle owner

Change Initiate owns the initial `skip_specs` classification. It may set the
marker only after the proposal records why no accepted behavior changes. Plan
Review independently checks the boundary. Change Update reassesses the marker
after every plan correction; a newly exposed behavior impact removes it and
restores specification planning before execution resumes. Change Execute stops
when implementation contradicts the classification, Change Review verifies the
actual delivered behavior, and Change Complete consumes the marker only while
all prior conclusions remain valid.

Change Complete owns capability-retirement permission. It requires an explicit
plan, `retire_capabilities: true`, accepted deletion/migration intent, recovery
evidence, and exact owner authority. No other workflow infers retirement.

Every lifecycle skill reads schema-reported paths and action context. Planning
uses `isPlanningComplete`; progress uses OpenSpec's reported tracked tasks,
including nested checkboxes. Procedures no longer assume flat capability
folders or maintain their own task parser. A small isolated canary proves a
nested spec; accepted specs are not reorganized.

### Use structured diagnostics without creating new policy engines

After the global compatibility check, run `openspec doctor --json` before a
governed OpenSpec mutation. An explicit unhealthy or error result blocks and is
reported verbatim. Unknown warnings are preserved for disposition; do not map
every possible message into a local compatibility table or duplicate Doctor's
relationship analysis.

Status remains the normal root and action-context source. Invoke `openspec
context --json` only when status leaves root, store, or member selection absent,
ambiguous, or inconsistent. Context is additional evidence, not authority; if
the conflict remains, stop rather than choosing a root.

During runtime-version or generated-integration requalification, capture
`openspec schemas --json` and `openspec templates --schema spec-driven --json`.
Verify the selected schema artifact IDs, source, and resolved template paths
against the qualified package and project configuration. Do not add these calls
to every ordinary lifecycle action after provenance is stable.

Use `openspec show <change> --json --deltas-only` as the structured inventory
for changed requirements and scenarios during archive applicability. Prove
parity with the current parser before removing that parsing path. Show does not
establish requirement notes, migration/deletion intent, authority, recovery,
or whether an upstream warning has been dispositioned; focused inspection
remains for those facts.

### Let the 1.8 archive transaction replace local mechanics

Change Complete keeps its existing preconditions: accepted reviewed delivery,
terminal evidence labels, findings, exact authority, Git safety, roadmap and
link precomputation, and documentation completeness. It additionally loads
Archive context/guidance and validates the exact change with the
compatibility-preflighted runtime.

After the guards pass it invokes:

`openspec archive <change> --json --yes`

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

### Deliver and prove one discrete outcome at a time

Runtime compatibility, source generation and tool compatibility, custom-skill
namespace and distribution, evaluation-harness calibration, full guidance
mapping, each approved instruction migration, diagnostics, feature policy,
transactional archive, and documentation are separate execution outcomes. For
each outcome the agent records the prior behavior, exact changed paths, actual
commands and observations, measured improvement, regressions or limitations,
and rollback. It then explains the result and stops for owner review. The next
outcome is not authorized by completion of the prior one.

The pre-guidance-mapping stop is stricter: it occurs before inventory or
analysis begins so the owner can explicitly select high thinking effort. The
agent does not start mapping, launch a mapper, or reuse a lower-effort mapping
draft before that instruction.

### Preserve a responsibility map

- **Exact OpenSpec runtime:** runtime CLI parsing; root and schema
  resolution; artifact paths and status; instruction enrichment; planning
  completion; task progress;
  nested capability discovery; strict validation; spec merge and retirement;
  archive movement, rollback, Doctor health, Context relationship reporting,
  structured Show inventory, schema/template provenance, and diagnostics;
  generated `openspec-*` skills.
- **Governance Kit:** target/lifecycle routing; authority and declarations;
  roadmap fit; protected plan meaning; review and corrections; documentation;
  evidence and human acceptance; external/destructive stops; link and roadmap
  completion effects; Git checkpoints; distributable `osgk-*` skills.
- **Approved local adaptation:** exact-version and feature-contract preflight,
  prescribed supported/selected-tool compatibility, generation-only OpenSpec
  and agent-home isolation, and distributable guidance template; `AGENTS.md` ownership
  and regeneration guidance; namespace-filtered distribution; prompt-input
  precedence; focused fallback comparison when upstream cannot establish
  archive applicability.
- **Rejected duplication:** local artifact graph, task parser, nested-path
  resolver, relationship-health engine, ambiguous-root selector, delta parser,
  scenario-loss validator, spec merger, retirement engine, archive
  mover/rollback, general prompt rewriter, private initializer adapter, or
  auto-updater.

## Documentation Plan

### Source OpenSpec runtime and generated integration

- **Scope element:** Global exact-version and command-contract prerequisite,
  prescribed supported/selected tools, generation-only profile,
  generated-skill locations, migration from `.codex/skills`, and source
  maintenance and qualification procedures.
- **Audience and lasting need:** Source maintainers and agents need to run and
  refresh the supported integration and diagnose a missing, mismatched, or
  contract-incompatible global prerequisite without silently changing it.
- **Document and location:** Root `README.md` generated-integration section,
  project-owned `AGENTS.md` introduction, and `docs/README.md` routes.
- **Action:** UPDATE.
- **References to update:** Every source instruction that names bare
  `openspec`, `.codex/skills`, or unprefixed custom skills.
- **Proof:** Link/term search, global preflight observations, discovery test, and
  fresh-reader check.

### Installed-kit ownership and supported OpenSpec behavior

- **Scope element:** `osgk-*` namespace, distribution filter, global
  exact-version prerequisite, prescribed tool contract, project config inputs,
  guidance proof, spec skipping, nested paths/tasks, retirement, and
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

### Guidance allocation and evaluation maintenance

- **Scope element:** Complete guidance-surface taxonomy, injection selection
  principles, three-condition harness, calibration, scoring, owner checkpoints,
  raw evidence, and rollback.
- **Audience and lasting need:** Kit maintainers need to change prompt guidance
  without silently duplicating upstream behavior or weakening compliance.
- **Document and location:** Source-maintainer guidance in the root
  documentation index and the focused OpenSpec integration guide; raw
  change-specific trials remain with this change's evidence rather than the
  distributable prompt template.
- **Action:** ADD and UPDATE.
- **References to update:** Documentation planning standard, applicable skill
  references, evidence labels, and maintenance checks selected by the approved
  mapping.
- **Proof:** Harness calibration, mapping completeness, link checks, and a
  fresh-maintainer interpretation of one accepted and one rejected candidate.

### Superseded names and 1.6 instructions

- **Scope element:** Unprefixed custom identities, `.codex/skills` source
  integration, stale private-command examples, and manual archive mechanics.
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
- **Tracked generation profile can drift or be mutated** → Validate exact config
  content before every generated update and fail on dirty unexpected changes.
- **Generated workflows use the shared global command** → Run exact-version
  and feature-contract preflight before governed mutation, verify generated
  command/permission shape, and stop on drift rather than rewriting upstream
  output.
- **Another version is present on shared PATH** → Fail before mutation with the
  detected and exact required versions; revisit an isolated runtime only after
  evidence of a real multi-version conflict.
- **Prescribed tool paths can drift from OpenSpec** → Keep only a small proved
  compatibility set, compare actual canary and direct-generation roots with the
  contract, deduplicate shared roots, and stop rather than guess a destination.
- **Projected OSGK skills can diverge across tool roots** → Project every root
  from one canonical namespace, compare bytes and identities, and remove only
  verified managed projections through the installation successor.
- **Repositories on one machine can require different OpenSpec versions** →
  Document the single-version limitation and reconsider a separately packaged
  runtime only when a real conflict or reproducibility failure is observed.
- **Breaking custom skill rename affects current references** → Rename all
  current entry points atomically, search the live tree, and preserve only
  explicitly historical records.
- **Archive delegation could hide a regression** → Qualify exact 1.8.0,
  rerun focused feature canaries after runtime change, inspect structured
  output, and retain warning-triggered fallback comparison.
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
- **The global prerequisite may be missing, old, or incompatible** → Fail
  before mutation with every then-known path, detected/required-version,
  contract, and remediation/rerun fact. Run a fresh preflight at each governed
  mutation boundary and test identity drift within the preflight. The retained
  bare-command contract cannot bind a shared `PATH` for a whole agent run.
  The later installer may offer an exact rerunnable global install command only
  as a disclosed, separately approved machine-wide effect, then must recheck
  path, version, and required surfaces.
- **Instruction migration could remove a subtle governance behavior** → Migrate
  one item at a time, retain a recoverable baseline, compare fresh-agent
  behavior against an explicit rubric, and require owner confirmation before
  retiring the old text or starting the next item.
- **Agent observations are variable rather than universal proof** → Use frozen
  three-condition trials under preregistered repetition and aggregation rules,
  rerun only the complete matrix after a recorded infrastructure failure, preserve raw outputs and
  limitations, and scope claims to the tested tools, harnesses, models, and
  scenarios.
- **The implementation agent could favor its own candidate** → Preregister the
  rubric, calibrate known fixtures, use fresh condition-neutral evaluation where
  practical, preserve raw evidence, and leave adoption and removal to the
  owner.
- **Shorter prompts can hide compliance loss** → Treat critical routing,
  authority, prohibition, and stop behavior as mandatory pass/fail constraints;
  efficiency or maintainability never compensates for a critical regression.
- **Owner checkpoints increase elapsed delivery time** → Keep outcomes discrete
  and evidence packets concise; the deliberate pauses are accepted control, not
  a reason to combine or self-approve outcomes.
- **Structured commands may report warnings or incomplete meaning** → Block
  only explicit Doctor failures, preserve unknown statuses, invoke Context only
  for ambiguity, compare Show output before removing parsing, and retain
  governance judgment for authority, notes, migration, and recovery.

## Migration Plan

1. Reconfirm the exact 1.8.0 package, integrity, Node engine, generated
   targets, profile set, config schema, instruction/status JSON, and archive
   behavior.
2. Add exact-version and feature-contract preflight plus missing, shadowed,
   unverifiable, older, exact, newer, and incompatible-contract
   tests without installing or configuring the global package. Add the
   compatibility and generation-only configs and prove the user's normal
   OpenSpec and agent files are unchanged. Present the result and stop for owner review.
3. Run supported generation with the prescribed tools in an isolated canary and
   directly in the source; qualify Codex and Pi roots, verify preservation and
   command/permission shape, and stop for owner review.
4. Rename custom skills and references to `osgk-*`, update distribution checks,
   retire the legacy generated tree, prove namespace/distribution improvement,
   and stop for owner review.
5. Stop before guidance mapping so the owner can select high thinking effort.
   After explicit re-entry, produce the full mapping and recommendation only;
   record the requested and harness-reported actual configuration, change no
   injection or existing guidance, then stop for owner review.
6. Freeze and run the bounded repository-session output audit, revise the
   provisional recommendation from observable gaps, run its fresh-reader check,
   and stop for final owner disposition without changing configuration or
   existing guidance.
7. Route the finally approved mapping through Change Update and stable Plan
   Review so every selected candidate and proof rule becomes exact plan input.
8. After that reviewed correction, implement and calibrate the three-condition
   evaluation harness, present its known-fixture result, and stop for owner
   review.
9. Evaluate, implement, prove, and obtain owner confirmation for one approved
   instruction item at a time. Create the configuration template only from
   approved text and remove only proved duplicates.
10. Adopt and prove diagnostics, feature policy, transactional archive, and
   documentation as separate outcomes with an owner stop after each.
11. Run real source commands, repository checks, strict validation,
   documentation review, and final evidence mapping without inferring review or
   acceptance. Preserve hash/run-bound raw evaluation bytes; run the complete
   historical diff check as a diagnostic, require every diagnostic path to be
   an enumerated raw-evidence exception, and separately require the authored-
   surface diff check to pass.

Before completion, rollback is ordinary Git restoration to the reviewed plan
base. Do not install, delete, or rewrite user-global configuration as rollback.
After acceptance and archive, a runtime-contract rollback requires a new
governed change because accepted contracts and generated integration changed.

## Open Questions

None at planning time. Any implementation-time change to the exact required
package, prescribed tool set, generated shape, supported CLI/configuration
contract, or global
command-resolution behavior, or any need for private API access, silent
machine-global mutation, generated-text rewriting, or
broader distribution semantics, is a material plan issue and returns through
Change Update and Plan Review.
