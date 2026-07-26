# OpenSpec Governance Kit v1 roadmap

## Objective

- **Audience or user:** Project owners and coding agents maintaining
  AI-assisted software projects, with this source repository as the first
  self-hosting adopter.
- **Functional outcome:** A complete, lightweight governance kit can guide
  bounded changes through proportional owner-controlled planning, normal or
  explicitly selected fast delivery, documentation, completion, installation,
  upgrade, and evidence-led improvement without taking ownership of
  consumer-project work.

## Evidence and constraints

- The canonical supporting background is
  [`openspec-governance-kit-v1-brief.md`](openspec-governance-kit-v1-brief.md).
  It synthesizes the durable product intent, research, recommendations,
  architecture decisions, rejected paths, proof model, and bootstrap lessons
  that shape this roadmap. The roadmap remains canonical for the active
  objective, sequence, status, and next action; the linked brief owns the
  deeper rationale.
- `establish-governance-core`, `add-change-planning-actions`,
  `add-change-delivery-actions`, and `repair-roadmap-transition-recovery` are
  accepted and archived. The repair made deterministic successor readiness and
  narrow recovery part of the accepted baseline.
- `simplify-governance-controls`, `add-documentation-management`, and
  `add-change-fast-workflow` are active OpenSpec changes with complete
  planning artifacts and no implementation tasks started. The owner has now
  brought all three into this roadmap. Their proposals still describe
  `simplify-governance-controls` and `add-change-fast-workflow` as standalone,
  while the documentation plan contains pre-repair and pre-simplification
  assumptions. Each plan therefore requires an outcome-preserving
  `change-update` before execution; roadmap inclusion alone does not silently
  rewrite or approve those plans.
- The three active changes must execute in the order
  `simplify-governance-controls` -> `add-documentation-management` ->
  `add-change-fast-workflow`. Simplification defines shared authority,
  proof-overlap, task-ledger, remediation, and acceptance semantics.
  Documentation management must then compose with those semantics and make its
  common plan contract work for schema-appropriate planning artifacts. The
  fast workflow can then consume both accepted foundations without redefining
  either.
- The active changes are not safe parallel executions. Simplification and
  documentation management overlap across all five lifecycle skills, accepted
  capabilities, task/evidence responsibilities, acceptance, orientation, and
  proof. Documentation management and the fast workflow overlap across skill
  enumeration, distribution, documentation maps and guides, schema-aware
  planning, review, and owner satisfaction. Simplification is also an explicit
  execution dependency of the fast workflow. Sequence their shared writes and
  requalify proof at every execution, review, and completion checkpoint.
- The linked brief predates the two newly adopted workflow changes. Its
  statements that custom schemas are rejected, V1 has nine skills, and only
  five changes remained are no longer controlling; this roadmap owns the
  revised sequence and bounded compact-schema decision. The brief remains
  read-only in this action and needs a separately authorized support-material
  alignment before the fast workflow executes.
- The delivered skill count becomes eight after the three active changes:
  `roadmap-develop`, the five focused change-lifecycle skills,
  `manage-documentation`, and `change-fast`. The shared `toolkit-sync` added by
  installation/upgrade becomes the ninth; `improvement-capture` becomes the
  tenth. Every change must derive counts from its accepted dependency baseline
  rather than preserve a hard-coded earlier number.
- The bootstrap decisions and completed review reject the old repositories'
  second-repository, controller, manifest, inventory, lock, compatibility,
  generic migration, fixture-ecosystem, and prose-validation machinery. The
  old repositories remain read-only evidence.
- V1 permits multiple active items or OpenSpec changes when they are
  dependency-ready and have no genuine conflict across outcomes, write sets,
  decisions, proof, or safe delivery. Each governed action still targets one
  objective or change, and every transition requires governance authority.
  The three newly adopted active plans fail that independence test and are
  deliberately serialized.
- Each item below must retain standalone present value, dependency closure, an
  honest primary real use scenario, safe delivery, and feasibility in one
  governed execution. Documentation, tests, and cleanup required for an
  outcome belong in that outcome's change.
- The locally available upstream OpenSpec CLI is version 1.6.0. The exact
  project-private runtime version remains an implementation-time decision based
  on then-current primary evidence; this roadmap does not preselect or upgrade
  it.
- No external research was needed to choose this sequence because the
  repository's controlling specification, approved decisions, current
  implementation, review evidence, and installed OpenSpec behavior resolve the
  strategic questions. External primary evidence is required later when
  current OpenSpec, Codex, Node, installation, or security behavior can change
  a change design.

## Minimum viable sequence

### 1. Add change planning actions

- **Status:** Done.
- **OpenSpec change:** `add-change-planning-actions`
- **Outcome:** `change-initiate` can turn a clear roadmap item into one
  apply-ready, owner-approved OpenSpec change, while `change-update` can
  reconcile an approved material correction that preserves the ultimate
  outcome, roadmap fit, and coherent change without becoming a standing
  lifecycle phase.
- **Primary real use scenario:** Implement
  `add-change-planning-actions` in this source repository under upstream
  OpenSpec, then use the newly built `change-initiate` to initiate the actual
  `add-change-delivery-actions` roadmap item under the approved early-planning
  exception. Use `change-update` only when real planning or implementation
  learning requires an owner-approved outcome-preserving correction;
  reconstruct that correction from durable artifacts and observe both
  planning actions stop at their boundaries.
- **Dependencies:** Completed and archived `establish-governance-core`.
- **Why now:** Every later self-hosted change needs a trustworthy route from
  this roadmap into an apply-ready OpenSpec plan.
- **Boundaries:** The owner-approved bootstrap exception allowed
  `change-initiate` to create the real delivery-actions pending plan before
  archive while that item remains Proposed. Keep this roadmap item Active and
  delivery inactive until planning actions are accepted and archived; then
  atomically mark this item Done and the delivery item Active. On failure,
  record the evidence and correct planning actions before delivery.
  No synthetic acceptance repository, execution, review, completion, project
  documentation workflow, installer, runtime isolation, controller, hidden
  phase state, or automatic next action.

### 2. Add change delivery actions

- **Status:** Done.
- **OpenSpec change:** `add-change-delivery-actions`
- **Outcome:** `change-execute`, `change-review`, and `change-complete` can
  carry one approved change through uninterrupted delivery, durable findings,
  human acceptance, spec synchronization, archive, and roadmap status update.
- **Primary real use scenario:** Implement the actual
  `add-change-delivery-actions` change in this source repository, then use the
  newly built delivery actions on that same active change for its remaining
  execution evidence, fresh-session review, any real owner-approved plan
  correction, human-acceptance block and later pass, and completion that stops
  without initiating the next item.
- **Dependencies:** `add-change-planning-actions`.
- **Why now:** Planning has present value on its own, but the source repository
  cannot fully self-host until it can deliver and complete the resulting
  change.
- **Boundaries:** No `manage-documentation` skill, toolkit installation or
  upgrade, improvement routing, release automation, lifecycle database, phase
  controller, or managed worktree workflow.

### 3. Repair roadmap transition recovery

- **Status:** Done.
- **OpenSpec change:** `repair-roadmap-transition-recovery`
- **Outcome:** `change-complete` deterministically marks the one declared
  dependency-ready successor Ready and updates the roadmap's next-action
  pointer, while `change-initiate` can recover a narrowly evidenced missed
  mechanical readiness transition without rewriting roadmap strategy.
- **Primary real use scenario:** Implement this correction in the source
  repository using the accepted delivery change's incomplete transition as
  real failure evidence. On completion, observe the repaired action update its
  own roadmap status and next-action pointer without disturbing the
  independently Ready or Active documentation item. Use the smallest focused
  checks needed to prove the successor-readiness transition and that
  initiation accepts only an exact stale mechanical status whose predecessor,
  dependencies, conflicts, gates, and roadmap intent are already resolved.
- **Dependencies:** Accepted and archived `add-change-delivery-actions` and its
  recorded completion evidence.
- **Why now:** Delivery exposed a lifecycle behavior that its approved plan
  claimed to implement. Correcting it has standalone governance value, but
  documentation planning does not require that correction and may proceed
  independently.
- **Boundaries:** Recovery may change only the selected item's mechanical
  readiness or activation state and the matching next-action pointer when
  durable evidence is unambiguous. It must route changes to the objective,
  sequence, outcome, boundaries, dependencies, proof, owner gates, or
  conflicting work to `roadmap-develop`. No documentation management,
  automatic successor initiation, strategy inference, generic roadmap repair,
  controller, hidden state, or implementation of a second change.

### 4. Simplify governance controls

- **Status:** Active; its complete plan requires roadmap-trace and compatibility
  reconciliation before execution.
- **OpenSpec change:** `simplify-governance-controls`
- **Outcome:** Shared governance becomes proportional and explicitly
  owner-controllable while preserving exact scope, truthful evidence,
  independent review by default, and material stop boundaries. One exact
  instruction may authorize outcome-preserving correction or truthfully waive
  a named repository protection; write and proof dependencies both participate
  in overlap; delivery tasks remain separate from lifecycle state; and
  acceptance has explicit `passed`, `delegated`, `not applicable`, or `waived`
  dispositions.
- **Primary real use scenario:** Re-run the decision path exposed by
  `repair-roadmap-transition-recovery` against the real source repository.
  Show that one exact owner instruction covers necessary outcome-preserving
  correction, vague "finish" wording does not imply a waiver, proof-only
  overlap causes focused requalification, completed delivery work is not held
  open by review or archive state, proportional acceptance reaches a truthful
  terminal disposition, and failed underlying operations are never reported as
  success.
- **Dependencies:** Accepted and archived governance core, planning actions,
  delivery actions, and transition-recovery evidence.
- **Why now:** Documentation management and the fast workflow both need these
  shared authority, correction, overlap, task, and acceptance semantics.
  Establishing them once prevents each downstream change from preserving or
  inventing incompatible phase-local rules.
- **Boundaries:** Retain independent review and ordinary guards as defaults.
  No override of platform or system controls, truthfulness, third-party or
  external authority, or failed operations; no inferred blanket waiver,
  controller, policy engine, hidden state, or fast-delivery workflow. Before
  execution, use `change-update` to replace the standalone trace with this
  roadmap relationship, record the accepted recovery baseline and downstream
  sequence, and ensure its documentation-management compatibility work
  preserves that change's outcome rather than implementing it. Execution must
  finish and be accepted before documentation management begins shared-path
  edits.

### 5. Add documentation management

- **Status:** Proposed; a complete pre-existing plan is retained, but execution
  is gated on accepted simplification and an outcome-preserving plan update.
- **OpenSpec change:** `add-documentation-management`
- **Outcome:** Lifecycle wrappers consistently plan, implement, independently
  review, and completion-check documentation through one shared documentation
  standard, the kit's default documentation map, one common documentation-plan
  contract, and an optional project-owned `docs/documentation-map.md` overlay;
  a narrow `manage-documentation` skill supports explicit standalone mapping
  and documentation sweeps.
- **Primary real use scenario:** While implementing the actual
  `add-documentation-management` change in this source repository, use
  initiation to plan the documentation impact of every scope element,
  execution to update the canonical kit and project surfaces, review to find
  stale, unclear, inaccurate, misplaced, or duplicated guidance without
  self-remediation, and completion to enforce the reviewed result. Assess
  whether this project's real complexity warrants a project overlay and use
  the standalone skill only for an explicit map or focused sweep outside the
  lifecycle.
- **Dependencies:** Accepted and archived `add-change-delivery-actions` and
  `repair-roadmap-transition-recovery`; accepted
  `simplify-governance-controls`.
- **Why now:** The accepted lifecycle and simplified shared controls provide a
  stable foundation on which to add one documentation contract. Delivering it
  before the fast workflow lets that later composite flow consume the same
  plan, execution, review, and satisfaction semantics instead of requiring a
  retrofit across a newly added skill and schema.
- **Boundaries:** Keep normative kit standards in
  `.openspec-kit/standards/` and explanatory human guides in
  `.openspec-kit/docs/`; use orientation links rather than physical
  consolidation or copied rules. Create or maintain a project overlay only
  when real documentation complexity or local divergence warrants it; do not
  generate a ceremonial inventory. Do not create four documentation skills,
  make `manage-documentation` a second lifecycle router, duplicate governance
  or standards, let review edit implementation-owned documentation, let
  completion replace missing review, edit installed kit files in a consumer
  outside installation or upgrade authority, or add installer or sync
  behavior. Preserve `manage-documentation` as the currently planned narrow
  standalone prompt-driven action; do not expand it into a common
  phase-procedure without a new owner decision. Before execution, use
  `change-update` to:
  - replace stale active-transition-recovery assumptions with its accepted
    baseline and add this roadmap trace;
  - compose the default passing-review rule with simplification's truthful
    terminal dispositions, exact owner override, outcome-scoped corrections,
    proof-aware overlap, and delivery-only task semantics;
  - let the canonical documentation plan live in the authoritative
    schema-appropriate planning artifact, defaulting to `design.md` for the
    current `spec-driven` lifecycle, or a linked support record when cohesion
    requires it; and
  - state the downstream fast workflow as a consumer of the common contract
    without implementing or prewriting that workflow.
  Documentation completion must still require a current passing audit by
  default, while an exact authorized waiver remains truthful as `waived`
  rather than being contradicted or treated as a pass.

### 6. Add change-fast workflow

- **Status:** Proposed; a complete pre-existing plan is retained, but execution
  is gated on accepted simplification, accepted documentation management, and
  an outcome-preserving plan update.
- **OpenSpec change:** `add-change-fast-workflow`
- **Outcome:** One explicitly authorized `change-fast` action can turn an exact
  recommendation for a resolved, spec-bearing, non-roadmap surgical change
  into a compact plan, implement it, obtain fresh pinned independent review,
  remediate within the approved outcome, and return once for owner
  satisfaction and optional synchronization and archive.
- **Primary real use scenario:** Use the delivered workflow on a real
  non-roadmap surgical change whose recommendation identifies exact targets,
  current and required behavior, exclusions, documentation consequences,
  write and proof dependencies, risks, and proof. Observe schema-backed
  planning, execution and review checkpoints, fresh subagent review of an
  immutable commit, bounded remediation and re-review when needed, one final
  satisfaction/archive decision, and honest leave-active or waiver behavior.
- **Dependencies:** Accepted `simplify-governance-controls` and
  `add-documentation-management`; current upstream OpenSpec and Codex
  capabilities rechecked at execution.
- **Why now:** Simplification supplies the shared control semantics the fast
  lane consumes, and documentation management supplies the common durable
  knowledge contract. Building the fast workflow after both avoids duplicating
  normal wrappers or retrofitting a new composite phase after documentation
  management is already complete.
- **Boundaries:** Explicit invocation or approval only; no inference from a
  vague request, ordinary roadmap use, removal of the normal lifecycle,
  self-review, automatic archive, fake specifications for non-spec
  maintenance, controller, hidden phase state, or local reimplementation of
  upstream OpenSpec mechanics. Keep `fast-change` as one exact distributed
  project-local schema exception while `spec-driven` remains the project
  default. Before execution, use `change-update` to:
  - replace the standalone trace with this roadmap relationship and preserve
    the default rule that future roadmap-linked changes are ineligible for the
    fast lane without an exact override;
  - consume simplification's accepted shared rules by reference rather than
    restating them;
  - include the documentation plan in the compact schema's authoritative
    proposal, map documentation actions and proof into delivery tasks, require
    execution and fresh review to apply the common documentation contract, and
    include remaining documentation claims in owner satisfaction;
  - enumerate all eight then-delivered skills, including
    `manage-documentation` and `change-fast`, and preserve the three-root
    distribution boundary; and
  - align the roadmap brief's stale skill-budget and custom-schema rationale
    through separately authorized roadmap support-material maintenance.

### 7. Add toolkit installation

- **Status:** Proposed.
- **OpenSpec change:** `add-toolkit-installation`
- **Outcome:** A project with no working kit can use one source-clone prompt to
  resolve an exact source commit, assess its repository, approve a complete
  plan, install the current payload and private OpenSpec runtime, and preserve
  project-owned work.
- **Primary real use scenario:** During implementation, install from an
  incoming source checkout into an owner-selected existing non-Node Git
  project that has real work, code, README, CI, instructions, and OpenSpec
  state; preserve those surfaces, install only the approved payload and marked
  `AGENTS.md` block, and successfully invoke one governed action. A repository
  created only to exercise the installer is not acceptance evidence.
- **Dependencies:** `add-change-fast-workflow`, including the accepted
  documentation and simplification foundations.
- **Why now:** Installation should distribute both normal and explicitly
  selected fast delivery plus the completed documentation model, all already
  proved in this source repository, while creating real provenance and
  installed state needed to prove upgrade separately.
- **Boundaries:** No upgrade route, legacy migration, generic package manager,
  arbitrary file merging, release or tag automation, compatibility matrix,
  source-repository self-copy, or modification of product package files.
  Install the exact compact schema directory as kit-owned payload without
  broadening distribution to project OpenSpec maintenance state.

### 8. Add toolkit upgrade

- **Status:** Proposed.
- **OpenSpec change:** `add-toolkit-upgrade`
- **Outcome:** An installed, legacy, or damaged target can be assessed by an
  exact incoming source commit and an approved installed kit can be upgraded
  without losing project-owned governance, roadmaps, OpenSpec artifacts, code,
  documentation, or CI.
- **Primary real use scenario:** During implementation, upgrade the same
  owner-selected project installed by the preceding change from one recorded
  source commit to another using the incoming engine, verify the assessment
  and apply use the same commit, preserve project-owned files and decisions,
  refresh the private runtime only when its pin changes, and run one governed
  action afterward.
- **Dependencies:** `add-toolkit-installation` and the owner-selected real
  project with recorded installation provenance.
- **Why now:** Upgrade has independent value, safety risks, rollback concerns,
  and proof from first installation; separating it keeps installation
  deliverable and reviewable while reusing the same narrow helper.
- **Boundaries:** Assess legacy or broken installations but do not migrate them
  without a real former adopter and a separately approved bounded path. No
  generic migration language, compatibility matrix, automatic source
  selection during apply, release automation, or overwrite of ambiguous
  project files.

### 9. Add improvement capture

- **Status:** Proposed.
- **OpenSpec change:** `add-improvement-capture`
- **Outcome:** `improvement-capture` can turn observed real-work problems into
  the smallest correctly owned project, kit, upstream OpenSpec, agent-usage, or
  environment improvement without silently expanding active work.
- **Primary real use scenario:** Start with one problem actually observed while
  implementing, installing, upgrading, or using the preceding changes,
  preserve its reproduction and evidence, classify its owner, route one kit
  improvement through an issue and roadmap decision, deliver it through the
  governed lifecycle, and upgrade the same real project without automatically
  promoting unrelated ideas.
- **Dependencies:** `add-toolkit-upgrade` and the complete governed lifecycle.
- **Why now:** Improvement routing needs real completed changes, installed
  consumers, and a working upgrade path; before those exist it would be an
  abstract feedback system without credible consumers.
- **Boundaries:** No automatic backlog promotion, issue triage platform,
  telemetry system, release automation, generic feedback database, or
  automatic roadmap/change initiation.

## Decisions and rejected paths

- Keep planning and delivery as separate changes. They have distinct outcomes
  and keep each governed execution within the complexity budget. The first
  planning change used the explicit one-time self-hosting exception described
  above to plan its successor early without activating delivery. This
  exception does not relax the predecessor gate or later acceptance;
  independent changes may otherwise overlap only under the roadmap's
  conflict-and-dependency test.
- Adopt `simplify-governance-controls`, `add-documentation-management`, and
  `add-change-fast-workflow` as three separate roadmap items. Each has a
  coherent independently valuable outcome and complete planning evidence, so
  combining them would create one execution with incompatible decisions,
  review risks, proof, and rollback. Their original standalone traces are now
  stale planning facts; preserve the plans but reconcile each through
  `change-update` before execution.
- Execute the three active changes in the strict order simplification,
  documentation management, then fast workflow. Simplification owns the
  foundational shared semantics. Documentation management then composes with
  that accepted baseline and establishes a schema-aware common documentation
  contract. The fast workflow consumes both. This order minimizes repeated
  edits and gives each change honest proof against a stable predecessor.
- Reject documentation management before simplification. Its current strict
  passing-review and material-Update wording would immediately need to be
  rewritten for truthful waivers, outcome-scoped correction, proof-aware
  overlap, delivery-only tasks, and proportional acceptance.
- Reject the fast workflow before documentation management. Documentation
  management would then have to retrofit a newly delivered composite skill,
  compact schema, guide, distribution exception, review path, and owner gate,
  materially expanding its existing five-wrapper integration plan. Building
  the fast lane last makes it one new consumer of an already accepted common
  contract.
- Reject parallel execution of the three active changes. Their planning can
  remain durably visible at the same time, but their shared write and
  proof-dependency sets make concurrent implementation or review unsafe.
  Sequence committed results and requalify only affected proof; do not create a
  global lifecycle lock.
- Use a hybrid documentation architecture. The universal standard, default
  map, and common documentation-plan contract own shared rules. Each lifecycle
  wrapper owns only its distinct phase responsibility, while a narrow
  `manage-documentation` skill owns explicit standalone mapping and sweeps.
  Reject both one large phase-routing documentation skill and four separate
  documentation skills: the former adds a second lifecycle orchestrator and
  loads irrelevant procedures, while the latter multiplies discovery and
  maintenance surfaces.
- Generalize the documentation plan's location only as far as schema
  composition requires. `design.md` remains the default owner for
  `spec-driven` changes; a schema such as `fast-change` that deliberately omits
  design may keep the complete plan in its authoritative proposal, or use one
  linked support record when cohesion requires it. Reject requiring a fake
  design artifact or leaving fast changes outside the documentation contract.
- Accept one narrowly distributed `fast-change` schema as an evidenced
  exception to the brief's earlier custom-schema rejection. Its consumer and
  artifact graph are specific, the project default remains `spec-driven`, and
  `.openspec-kit/distribution.txt` names only its exact schema root. Reject a
  general schema framework, maintenance schema, or distribution of project
  change state.
- Keep normative standards at `.openspec-kit/standards/` and explanatory
  guides at `.openspec-kit/docs/`. The kit README and focused links provide
  discovery. Moving standards under the guide tree would create link churn
  without changing ownership, eliminating duplication, or reducing context.
- Split the brief's preliminary `add-toolkit-sync` item into installation and
  upgrade. They serve different starting states, have independent present
  value, and need different safety and rollback evidence. Retain one
  `toolkit-sync.mjs`; the split is about governed outcomes, not duplicate
  engines.
- Keep lifecycle and documentation work before installation. Their actual
  implementation in this source repository is the proof that the kit can
  govern itself. Include the accepted fast workflow before installation so the
  first consumer receives one coherent tested payload rather than requiring an
  immediate upgrade for a workflow already selected for V1. A sync-first
  sequence would efficiently distribute an incomplete workflow but would not
  reduce the product risk enough to justify that ordering.
- Exclude `add-legacy-bridge` from the active sequence. V1 requires honest
  assessment of a legacy or broken target, not speculative migration. A bridge
  becomes eligible only when a real former adopter supplies a concrete source
  state, target state, and acceptance environment.
- Keep improvement capture last because its issue-to-roadmap-to-upgrade proof
  depends on actual consumer evidence and all preceding capabilities.
- Reject purpose-built acceptance repositories. Installation and upgrade need
  an owner-selected project with real work and separately authorized external
  writes; the source repository's lifecycle and documentation capabilities are
  proved by implementing the roadmap changes themselves.
- Do not create `roadmaps/future-ideas.md` now. The rejected or conditional
  paths above are directly related to this objective and have explicit revisit
  triggers here; no separate out-of-objective idea currently needs preserving.

## Revision triggers

- Reconsider the planning/delivery split if the narrow bootstrap exception
  cannot transition atomically from accepted archived planning actions and the
  existing pending successor plan to active delivery, or if first use exposes
  a defect that requires planning actions to be corrected first.
- Reconsider the installation/upgrade split if implementation evidence shows
  that separate delivery creates an unsafe or unusable intermediate state;
  split either item further if its helper, workstreams, decisions, or real
  scenarios exceed the approved complexity budget.
- Add one bounded legacy bridge candidate only when a real former adopter
  needs migration and supplies representative evidence. Assessment alone does
  not trigger migration work.
- Reassess runtime design and sequencing when implementation-time primary
  evidence shows a material OpenSpec, Codex, Node, platform, or security
  constraint not captured here.
- Reconsider roadmap-transition recovery if it needs strategic inference,
  hidden state, or broad repair beyond one mechanically provable item and
  next-action pointer.
- Revisit the three-change order only if accepted implementation evidence
  removes a dependency or shows that the linear sequence creates a less safe
  intermediate state. Planning completeness or separate Git commits alone do
  not establish execution independence.
- Route a correction back to roadmap development if reconciling any adopted
  active plan changes its outcome, roadmap item, sequence, public consequence,
  or proof rather than merely making that plan coherent with this strategy.
- Reconsider the schema-aware documentation-plan location if a
  non-`spec-driven` schema cannot keep the complete plan discoverable,
  reviewable, and task-traceable without adding a ceremonial artifact.
- Reconsider the compact schema if current upstream OpenSpec can directly
  select it through Propose, cannot safely distribute or resolve the exact
  schema root, or otherwise changes the recorded composition trade-off.
- Requalify the fast workflow if current Codex cannot dispatch a fresh
  read-only reviewer pinned to an immutable implementation checkpoint.
- Align the linked brief before fast-workflow execution. Revisit this roadmap
  if that support-material review exposes a consequential objective,
  skill-budget, distribution, or architectural conflict rather than a stale
  statement.
- Reconsider the hybrid documentation boundary if phase responsibilities
  substantially duplicate shared rules, the standalone skill cannot
  demonstrate independent value, or wrapper-local procedures become too large
  to remain clear.
- Do not mark toolkit installation Ready until the owner identifies the real
  target project and separately authorizes assessment and installation writes.
- After every completed item, inspect its review findings, acceptance evidence,
  and learning before confirming the next item. V1 requires at least one
  evidence-backed material roadmap revision; do not manufacture a ceremonial
  edit when no consequential learning exists.

## Next governed action

Invoke `change-update simplify-governance-controls` to replace its standalone
trace with roadmap item 4, reconcile the accepted recovery baseline and the
downstream documentation/fast-workflow gates, and checkpoint the coherent plan.
This requires authority to edit only that change's planning artifacts and does
not authorize implementation.
