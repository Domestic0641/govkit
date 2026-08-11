## Why

Documentation is a primary part of an agent-engineered project's working
context, but the delivered lifecycle does not yet require one consistent,
non-redundant documentation plan from initiation through completion. This
change adds that service now, while the lifecycle boundaries are established
and before the kit is installed into projects that will use it.

## Roadmap Trace

- **Objective:** Deliver a complete, lightweight governance kit for project
  owners and coding agents maintaining AI-assisted software projects.
- **Canonical roadmap:** [OpenSpec Governance Kit v1
  roadmap](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-roadmap.md).
- **Supporting context:** [OpenSpec Governance Kit v1
  brief](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-brief.md), especially
  its project-first documentation architecture, lifecycle, and context-budget
  decisions.
- **Roadmap item:** Add documentation management.
- **Intended outcome:** Lifecycle wrappers consistently plan, implement,
  independently review, and completion-check documentation through one shared
  standard, one default map, one common plan contract, and an optional local
  project map; one standalone skill assesses a bounded documentation need,
  recommends either prompt-driven implementation or `change-initiate`, and
  improves exactly approved project documentation without changing governed
  decisions. Human and agent entry points also explain the normal governed
  workflow before naming skills, distinguish this source repository's
  maintenance orientation from the reusable managed agent block, and keep
  every final governance footer brief.
- **Dependencies and past context:** `add-change-delivery-actions`,
  `repair-roadmap-transition-recovery`, and `simplify-governance-controls` are
  accepted and archived. Their current lifecycle, recovery, authority,
  overlap, task-ledger, remediation, and acceptance behavior is the baseline
  this change must preserve.
- **Future integration:** Installation and upgrade will later distribute this
  completed documentation behavior. The cancelled
  `add-change-fast-workflow` plan is preserved only as future-idea evidence and
  remains outside this change.
- **Primary real-use proof:** Apply the common documentation plan first to
  ordinary project-owned documentation and entry points, where the kit's
  default map should be sufficient. Then use this source repository's local
  map only for its exceptional need to distinguish
  maintainers' project documentation from reusable kit documentation, and
  have fresh review audit both results without editing them.
- **Human acceptance:** The owner can see that an ordinary project uses the
  default map without extra configuration, locate this repository's exceptional
  documentation index and local map from human and agent entry points, trace a
  representative concept through progressively disclosed documents,
  distinguish project documentation from kit and lifecycle artifacts, and
  approve a focused standalone documentation proposal without starting a
  lifecycle phase, and distinguish a read-only whole-repository assessment
  from authorization to redesign or edit the documentation system.
- **Non-goals:** A second lifecycle router, four phase-specific documentation
  skills, installer or sync behavior, documentation generation, an exhaustive
  or generated inventory, governance-artifact mutation by the documentation service,
  review-time remediation, completion-time replacement review, or edits to an
  installed kit outside installation or upgrade authority.

## What Changes

- Extend the universal documentation standard with one concise documentation
  plan contract covering every scope element and the actions `ADD`, `UPDATE`,
  `MOVE`, `DELETE`, `SPLIT`, and `NONE`.
- Keep only generic location guidance, path examples, entry-point roles, and
  local-map guidance in the default documentation map. Consolidate
  general classification, canonicality, navigation, link-maintenance, and
  authority rules in the documentation standard.
- Organize the standard around governance, durable knowledge, audience,
  completeness and accuracy, placement, progressive disclosure, document
  relationships, effective writing, and avoidance of conflicting repetition.
- Present that map in visibly separate sections for project-owned
  documentation, installed-kit content that is read-only during project work,
  and OpenSpec or roadmap records governed by their own lifecycle owners.
- Allow a project-owned `docs/documentation-map.md` only when actual
  audiences, locations, publication rules, validation, context-loading needs,
  or significant local navigation warrant it. Put this repository's named
  kit-document entry points in that local map rather than the reusable map.
- Treat the default and local maps as routing rules, not closed folder
  allowlists or exhaustive file catalogs. Let the local map also link
  significant entry points when that improves human or agent navigation.
- Distinguish a documentation index, which catalogs important durable
  documents and starting points, from a documentation map, which records
  placement and organization rules. Add a curated `docs/README.md` index for
  this source repository and link it from human and agent entry points.
- Make project-owned documentation the normal target. Reusable kit
  documentation is a separate owner class used when developing the kit in its
  source repository, not the default model for a project using the kit.
- State once that a project using the kit leaves installed `.openspec-kit/`
  content and the named kit-delivered skills under `.agents/skills/`
  unchanged. Project-owned skills may share `.agents/skills/`; direct kit edits
  require governed work in the kit source repository.
- Give each lifecycle wrapper only its phase-specific duty: initiation plans,
  Update reconciles material plan changes, execution implements and records
  deviations, review independently audits, and completion requires the
  reviewed documentation result.
- Add `manage-documentation` with the purpose “Improve the completeness,
  accuracy, organization, and effectiveness of project documentation.” It
  discovers the requested document, topic, area, or whole-repository
  assessment scope; declares that scope before inspecting content; includes
  both project-maintenance and reusable kit-source documentation by default
  when operating in this Governance Kit source repository; excludes generated
  `.codex/skills/`, OpenSpec records, and roadmap records as assessment targets
  unless the owner names them; and treats the included distributable kit
  sources as assessment-only targets whose correction requires governed
  kit-source work;
  applies completeness/correctness, writing-quality, and
  organization/relationship lenses together unless the owner narrows them;
  records passage-specific evidence for every document or skill claimed as
  deeply reviewed;
  reports specific deficiencies, one or more recommended improvements, and
  exact coherent batches with their implementation pathways and dependencies;
  inspects relevant agent skills and their linked instructions when needed;
  and, after the owner's decision, either performs an approved prompt-driven
  batch with `Phase: None` or routes an approved change-driven batch to
  `change-initiate` without presenting the recommendations again.
- Add concise human orientation for the capability plus a project-owned
  documentation index and map for this source repository. Link the index from
  both the human front door (`README.md`) and the project-owned part of the
  agent front door (`AGENTS.md`); let the index route to the map and focused
  documents.
- Make the project-owned introduction in this repository's `AGENTS.md`
  explain the kit source and maintenance work, then let the marked managed
  block remain the reusable project-neutral entry point for governing any
  project, including this repository.
- Explain the normal governed workflow in the kit README before listing the
  six phase-entering roadmap and lifecycle skills. List the supporting
  `manage-documentation` skill separately.
- Clarify that every request and response has a governed state, while a
  question outside an unfinished phase remains prompt-driven with
  `Phase: None`. Require the full `Approved scope` only in the declaration
  before state-changing work; omit it from final footers, keep the remaining
  fields and next recommended action concise, and let the one-line
  control-return reason explain the stop.
- Add scannable decision aids for roadmap-item planning qualification and the
  two ways `change-update` is used without changing their authority.
- Align documentation-reader terminology and state explicitly that a reader
  is advisory: the governing agent rejects or routes any comment that would
  change approved intent, requirements, permissions, or another governed
  boundary.
- Align completion's documentation-related acceptance results with the
  canonical `passed`, `delegated`, `not applicable`, or `waived` vocabulary.
- Add the roadmap item's required lifecycle status to the distributed roadmap
  template.
- Preserve the current accepted lifecycle behavior while adding only the
  documentation responsibilities defined by this change. Do not revive the
  cancelled fast-workflow plan or implement future-idea behavior.

## Capabilities

### New Capabilities

- `documentation-management`: Defines the common documentation plan,
  governance router, ownership and placement rules, index and progressive
  disclosure model, lifecycle integration, writing checks, and a standalone
  documentation action whose substantial assessment uses one fresh-reader
  subagent before producing recommendations.

### Modified Capabilities

- `change-initiation`: Requires a documentation impact decision for every
  planned scope element.
- `change-update`: Reconciles the documentation plan when an approved material
  correction changes documentation obligations.
- `change-execution`: Implements and reconciles the approved documentation
  plan as part of uninterrupted delivery, performs its authoring self-check,
  and links to the documentation standard's canonical fresh-reader check for
  every substantively new or rewritten surface.
- `change-review`: Independently audits the delivered documentation for
  completeness, accuracy, placement, progressive disclosure, clarity,
  effectiveness, concision, coherence, and non-duplication; verifies the
  passages and execution reader evidence without delegating another read or
  editing the result.
- `change-completion`: Requires current passing review evidence for the
  documentation result and performs no fallback documentation sweep.
- `distribution-boundary`: Adds the delivered `manage-documentation` skill to
  the canonical distributable skill set.
- `governed-work`: Removes the superseded documentation-routing requirement
  after mapping its retained behavior to `documentation-management`; also
  separates the complete phase-transition declaration from a briefer final
  footer and clarifies always-loaded routing.
- `roadmap-development`: Makes the distributed roadmap template record each
  item's lifecycle status.

## Impact

- Adds `.agents/skills/manage-documentation/SKILL.md` and makes focused edits
  to the five change-lifecycle wrapper skills.
- Updates `.openspec-kit/standards/documentation.md` as the owner of reusable
  documentation behavior and narrows
  `.openspec-kit/standards/documentation-map.md` to placement and local-map
  mechanics.
- Adds a focused human guide under `.openspec-kit/docs/`, updates kit
  orientation, and adds this source repository's project-owned
  `docs/README.md` index alongside `docs/documentation-map.md`, plus root
  `README.md` and project-owned `AGENTS.md` links.
- Improves the synchronized managed `AGENTS.md` block and template so their
  state-selection instructions read as one complete sequence.
- Modifies eight accepted capabilities through delta specs. No application
  runtime, API, package dependency, generated documentation system, controller,
  or distribution engine is introduced.

## Evidence and Acceptance Plan

### Automated Evidence

#### AE-1 — The plan covers documentation without becoming an inventory

- **Check:** Reconcile the delivered diff against the common documentation
  plan and run focused duplicate-definition, stale-link, and strict OpenSpec
  validation checks.
- **Expected result:** Every scope element has one action or justified `NONE`,
  each durable concept has one canonical owner, affected links resolve,
  and strict validation passes.

#### AE-2 — Ordinary projects remain the default

- **Check:** Exercise a representative change in a project using the installed
  kit against the default documentation map before applying this repository's
  local map.
- **Expected result:** Project behavior routes to project-owned documentation,
  no local map is required when default locations suffice, and installed kit
  files remain unchanged by ordinary documentation work while project-owned
  skills under `.agents/skills/` remain eligible; desired kit edits route to
  governed work in the kit's source repository.

#### AE-3 — Current lifecycle and distribution behavior is preserved

- **Check:** Compare every changed wrapper and accepted-spec delta with the
  current accepted lifecycle baseline, enumerate the distributable skill set,
  confirm the cancelled fast-workflow idea remains outside this change, and
  run `git diff --check`.
- **Expected result:** Documentation duties are additive, no existing
  authority or stop condition is lost, this checkpoint contains exactly seven
  delivered skills, and cancelled fast-workflow work remains outside the
  change.

#### AE-4 — Reader checks occur once in the appropriate workflow

- **Check:** Exercise the compact project-documentation editorial rubric
  against a small calibration set containing clean and deliberately defective
  passages, then apply it to at least three materially different real passages
  from this change. Compare the governing agent's findings with incremental
  fresh-reader findings, accepted and rejected recommendations, corrections
  caused, and post-correction results. Inspect standalone assessment,
  execution, and review for correct reader placement and absence of redundant
  calls.
- **Expected result:** Every approval, permission, or safety defect and most
  other material seeded defects are found; clean passages receive no false
  blocking finding; the real-passage record distinguishes incremental value
  from issues the governing agent already found; no recommendation expands
  authority; a substantial standalone assessment obtains one context-isolated
  reader before producing recommendations and incorporates useful comments
  into those recommendations; every substantively new or rewritten
  documentation surface in a governed change gets one fresh-reader check during
  execution; and review verifies the passages and existing reader evidence
  without delegating another read.

### Human Acceptance

#### HA-1 — Documentation routing is useful for an ordinary project

- **Observation or decision:** Review the default-project walkthrough and
  decide whether a project owner can tell what documentation to update without
  learning this source repository's dual project-and-kit structure or creating
  a local map.
- **Expected result:** The default feels project-first, small, and directly
  usable.
- **Timing:** After independent review

#### HA-2 — The source-repository exception is discoverable and clear

- **Observation or decision:** Follow the root `README.md` and project-owned
  `AGENTS.md` links to the repository index, use it to reach the local map and
  one detailed document, and inspect the standalone action boundary.
- **Expected result:** Human and agent entry points expose a useful progressive
  path; the index catalogs important documents, the map explains placement,
  and neither implies lifecycle or installed-kit mutation authority.
- **Timing:** After independent review

#### HA-3 — Documentation instructions are understandable without hidden context

- **Observation or decision:** Read the changed guide, skill introductions,
  documentation standard, default map, and managed `AGENTS.md` block as a
  project owner or agent encountering them for the first time.
- **Expected result:** Each surface states its purpose before its procedure,
  uses plain language, defines necessary terms before use, avoids unexplained
  jargon, unnecessary technical terms, coined compound nouns, and compressed
  policy labels, gives a useful example where a rule could be misread, and
  makes the actor, action, object, approval or stop boundary, and next step
  clear without requiring hidden context.
- **Timing:** After independent review

#### HA-4 — Standalone documentation work preserves owner oversight

- **Observation or decision:** Ask `manage-documentation` to assess one topic
  spanning related documents and to perform one read-only whole-repository
  assessment. Inspect both recommendation reports before approving any edit.
- **Expected result:** Each assessment applies all three lenses unless the
  request explicitly limits them. A whole-repository assessment declares its
  complete target set before content inspection; in this source repository it
  includes project-maintenance and reusable kit-source documentation while
  excluding generated `.codex/skills/`, OpenSpec records, and roadmap records
  unless they are explicitly named. Included distributable kit sources remain
  assessment-only targets in the standalone action; their correction requires
  governed kit-source work.
  The assessment reports each deficiency, evidence and applicable standard,
  reader consequence, one or more recommended improvements, affected
  documents and relationships, exclusions, proof, passage-specific writing
  observations for every document or skill claimed as deeply reviewed, and
  exact implementation batches. Each
  batch states its prompt-driven or `change-initiate` pathway, dependencies,
  and safe sequence. Every assessment is read-only; after the owner selects
  batches, the agent follows their recorded pathways without presenting the
  recommendations again.
- **Timing:** After independent review

#### HA-5 — Independent reader evidence earns its overhead

- **Observation or decision:** Review the AE-4 calibration and real-passage
  evidence and decide whether the fresh reader found material incremental
  defects with acceptable false positives and overhead.
- **Expected result:** The owner can distinguish improvements caused by the
  independent reader from issues already found by the governing agent and can
  decide whether the standalone material-writing threshold is proportionate.
- **Timing:** After independent review

## Approval Status

The owner authorized this plan-only reconciliation by requesting a full
surface re-audit and updates that make ordinary project documentation primary,
use a local map for this source repository, link that map from
`AGENTS.md`, clarify the upstream-workflow section, remove future-capability
claims from specifications, and make the maps' routing, navigation, and
permission roles explicit. The owner then clarified that source-repository
document listings belong in the project map and general documentation guidance
belongs in the documentation standard rather than the placement map.
The owner further required the standard to state unambiguously that installed
kit files are not edited while working on a project that merely uses the kit
unless the governed target develops the kit itself, with exact installation or
upgrade synchronization kept separate. The owner then confirmed that the
default map must visibly split kit documents from project-owned documentation
and position the installed-kit section as read-only for project work.
Execution at `cd87da4` was followed by independent review at `8b76530`. That
review failed with findings `ADM-R1` through `ADM-R7`. The owner instructed
that every item in the attached feedback be identified and addressed and asked
whether the writing improvements should remain in this change. This revision
keeps the bounded improvements here because clear, concise, useful writing is
already part of the approved outcome. It adds concrete examples, a practical
reader check, explicit writing acceptance, an outcome-first guide, simpler
lifecycle integration, and a synchronized managed-block correction. It does
not authorize a new writing skill, prose linter, global Codex configuration,
general repository prose sweep, or evaluation platform.
After remediation at `7c34545`, the owner further approved a revised
standalone workflow, explicit documentation index, progressive-disclosure
structure, kit-owned skill boundary, and optional fresh-context writing check.
That approval authorizes plan reconciliation and bounded remediation, followed
by another fresh independent review.
Fresh review at `d0c8773` then failed with `ADM-R8` through `ADM-R11`. The
owner approved a plan-only correction that applies all three assessment lenses
by default, separates assess-only from the lenses, permits read-only
whole-repository assessment, uses the same project-documentation editorial
rubric across authoring routes, relies on fresh `change-review` for lifecycle
independence, and uses one fresh-reader subagent for material standalone edits
that otherwise receive no independent review. The owner also approved
calibration, real-passage, incremental-value, and non-duplication evidence
before routine adoption.
After execution at `9bfdd50`, the owner approved one more plan-and-remediate
correction. It removes fresh-reader delegation from review, requires a fresh-reader
read whenever execution or approved prompt-driven documentation work creates
or substantively rewrites material, makes every standalone invocation begin
with read-only assessment and a recommended prompt-driven or
`change-initiate` pathway, explicitly permits inspection of relevant agent
skills, and moves the lens definitions into an assessment-focused standard
section with links to their owning subsections.
After execution at `f30826d`, the owner approved a final plan-and-remediate
correction. It makes the documentation standard the sole owner of the complete
fresh-reader procedure; makes both authoring skills link to that owner; renames
discovery around documentation scope; permits one or more improvements per
deficiency; makes the recommendation report the single approval surface; and
groups mixed prompt-driven and `change-initiate` work into independently
selectable coherent batches, with inseparable dependencies following the
change-driven pathway.
After review at `45e6f49`, the owner approved remediation of `ADM-R12` and
`ADM-R13` and clarified the recommendation boundary. A recommendation batch
does not need to expose its validation to the owner. The agent derives and
tracks focused validation for each selected prompt-driven batch during
execution, using the deficiency proof, applicable standards, and resolved
project checks. The owner-facing recommendation remains the complete proposed
change set but does not need a validation field. The same execution closes
only the missing passage-specific fresh-reader checks and returns for fresh review.
Fresh review at `e58eebf` then failed with `ADM-R14` and `ADM-R15`. After
receiving the practical-impact explanation, the owner approved the
proportional-acceptance correction and instructed Codex to “fix both now.”
That instruction authorizes one plan-and-remediation execution that migrates
the superseded `governed-work` routing requirement and limits completion to
the proposal's planned documentation-related human-acceptance obligations.
The owner then identified another source-repository documentation gap and
instructed Codex to fix it: the tracked `.codex/skills/` workflows need one
canonical explanation in the root README and concise routing from the
project-owned portions of `AGENTS.md`, `docs/README.md`, and
`docs/documentation-map.md`. The managed `AGENTS.md` block must remain
unchanged. This is an owner-approved plan-and-execute correction within the
same source-repository documentation outcome.
Fresh review at `7ff7f2e` then failed with `ADM-R16` through `ADM-R19` after
the owner supplied a real whole-repository documentation-management session.
The owner instructed Codex to “go ahead” with the recorded combined
plan-and-remediate correction. This approval makes the source-repository scope
default explicit, excludes OpenSpec and roadmap records from ordinary
documentation assessment, requires passage-specific evidence for claimed
writing review, and requires a fresh-reader contribution to the standalone
assessment's recommendations. The owner later clarified that “review” meant
assessment within `manage-documentation`, not the governed `change-review`
phase. That clarification supersedes the first remediation's reader routing:
execution retains its post-writing fresh-reader check, while review verifies that
evidence without delegating another reader.

The owner then used the delivered whole-repository assessment and its isolated
reader comments as real-use evidence. The owner clarified that this source
repository's project-owned `AGENTS.md` introduction must orient maintainers to
the kit source and maintenance work, while the marked managed block remains
the reusable entry point for governing development in any project. The owner
approved the complete assessment correction set, required it to remain inside
`add-documentation-management`, and explicitly bypassed the ordinary objection
that the roadmap-template and reusable-governance refinements would be split
into separate changes. This plan-and-remediate approval covers the entry-point,
workflow-orientation, footer, decision-aid, reader-authority, terminology,
acceptance-vocabulary, and roadmap-template corrections plus their directly
related planning, specifications, evidence, and validation. It does not waive
fresh independent review, human acceptance, completion guards, archive
mechanics, push, or publication.
