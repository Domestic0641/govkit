# OpenSpec Governance Kit v1 roadmap

## Objective

- **Audience or user:** Project owners and coding agents maintaining
  AI-assisted software projects, with this source repository as the first
  self-hosting adopter.
- **Functional outcome:** A complete, lightweight governance kit can be
  installed in production repositories, guide bounded changes through
  proportional owner-controlled planning, delivery, documentation, and
  completion, receive safe upgrades, and turn real use into evidence-led
  improvements without taking ownership of consumer-project work.

## Evidence and constraints

- The canonical supporting background is
  [`openspec-governance-kit-v1-brief.md`](openspec-governance-kit-v1-brief.md).
  It synthesizes the durable product intent, research, recommendations,
  architecture decisions, rejected paths, proof model, and bootstrap lessons
  that shape this roadmap. The roadmap remains canonical for the active
  objective, sequence, status, and next action; the linked brief owns the
  deeper rationale.
- `establish-governance-core`, `add-change-planning-actions`,
  `add-change-delivery-actions`, `repair-roadmap-transition-recovery`, and
  `simplify-governance-controls` are accepted and archived. Together they
  establish planning, delivery, proportional owner authority, truthful
  evidence, independent review, completion, and deterministic successor
  readiness.
- `add-documentation-management` is accepted and archived. Its fresh
  independent review and human acceptance passed, and toolkit installation is
  now the active roadmap change with a complete pending plan.
- On 2026-07-27 the owner removed `change-fast` from this objective because a
  second composite delivery route is not required to install and improve the
  working kit in production repositories. The unimplemented
  `add-change-fast-workflow` plan was cancelled under an explicit one-time
  override, without synchronizing its delta specifications or claiming
  completion. Its rationale is preserved in
  [`future-ideas.md`](future-ideas.md), the linked
  [`future-ideas support brief`](future-ideas-brief.md), and Git history.
- The remaining sequence is documentation management, toolkit installation,
  toolkit upgrade, and improvement capture. Documentation establishes the
  durable knowledge contract before distribution. Installation creates the
  first real consumer state, upgrade proves that improvements can reach it
  safely, and improvement capture uses evidence from those real operations.
- This support brief is aligned in the same action. Custom OpenSpec schemas
  remain rejected for V1 because no active outcome needs one.
- V1 deliberately ends with nine distributed skills: `roadmap-develop`, the
  five focused change-lifecycle skills including `change-update`,
  `manage-documentation`, `toolkit-sync`, and `improvement-capture`. Every
  change must derive counts from its accepted dependency baseline rather than
  preserve an older hard-coded number.
- The bootstrap decisions and completed review reject the old repositories'
  second-repository, controller, manifest, inventory, lock, compatibility,
  generic migration, fixture-ecosystem, and prose-validation machinery. The
  old repositories remain read-only evidence.
- V1 permits multiple active items or OpenSpec changes when they are
  dependency-ready and have no genuine conflict across outcomes, write sets,
  decisions, proof, or safe delivery. Each governed action still targets one
  objective or change, and every transition requires governance authority.
  The current documentation action and later distribution actions remain
  sequenced because each needs the accepted result or real target state
  produced by its predecessor.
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

- **Status:** Done; accepted specifications are synchronized and the completed
  change is archived.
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
- **Why now:** Documentation management and every later production-repository
  action need these shared authority, correction, overlap, task, and acceptance
  semantics. Establishing them once prevents downstream changes from
  preserving or inventing incompatible local rules.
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

- **Status:** Done. The accepted change is archived at
  [`2026-07-29-add-documentation-management`](../openspec/changes/archive/2026-07-29-add-documentation-management/).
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
  stable foundation on which to add one documentation contract. Finishing it
  before installation ensures the first production repository receives a kit
  that has already proved how to preserve both kit-owned and project-owned
  knowledge.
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
  behavior. Preserve `manage-documentation` as the planned narrow standalone
  prompt-driven action; do not expand it into a second lifecycle router.
  Completion still requires a current passing audit by default, while an exact
  authorized waiver remains truthful as `waived` rather than being treated as
  a pass.

### 6. Add toolkit installation

- **Status:** Active.
- **OpenSpec change:** `add-toolkit-installation`
- **Outcome:** A project with no working kit can use one source-clone prompt to
  resolve an exact source commit, assess and classify its repository, approve
  a complete plan only when the target is demonstrably clean, install the
  current payload and private OpenSpec runtime, and preserve project-owned
  work.
- **Primary real use scenario:** During implementation, install from an
  incoming source checkout into the owner-selected `property-tax` repository,
  an existing non-Node Git project with real Python code, data, generated
  evidence, and documentation but no working kit, CI, agent instructions, or
  OpenSpec state. Preserve every project-owned surface and the unrelated dirty
  path observed during qualification, install only the approved payload,
  private runtime, and marked `AGENTS.md` block, and successfully invoke one
  governed action. Record that this target cannot prove preservation of
  pre-existing CI, agent instructions, or OpenSpec state; assessment and
  focused structural checks must prove those surfaces were absent rather than
  silently treating them as preserved. A repository created or padded only to
  exercise the installer is not acceptance evidence.
- **Dependencies:** Accepted `add-documentation-management` and its
  simplification, lifecycle, and documentation foundations.
- **Why now:** Installation distributes the completed normal lifecycle and
  documentation model after both have been proved in this source repository.
  It also creates the real provenance and installed state needed to prove
  upgrade separately.
- **Boundaries:** No upgrade route, legacy migration, generic package manager,
  arbitrary file merging, release or tag automation, compatibility matrix,
  source-repository self-copy, custom OpenSpec schema, or modification of
  product package files. Installation must fail closed for current, recognized
  legacy, damaged, partial, or ambiguous governance and route those states to
  the upgrade item or an owner decision; it must not install a second
  governance system. Do not broaden distribution to project OpenSpec
  maintenance state.

### 7. Add toolkit upgrade

- **Status:** Proposed.
- **OpenSpec change:** `add-toolkit-upgrade`
- **Outcome:** An installed, legacy, or damaged target can be assessed by an
  exact incoming source commit and an approved installed kit can be upgraded
  without losing project-owned governance, roadmaps, OpenSpec artifacts, code,
  documentation, or CI.
- **Primary real use scenario:** During implementation, upgrade the same
  owner-selected `property-tax` project installed by the preceding change from
  one recorded source commit to another using the incoming engine, verify the
  assessment and apply use the same commit, preserve project-owned files and
  decisions, refresh the private runtime only when its pin changes, and run one
  governed action afterward.
- **Additional legacy acceptance:** Use the real former-adopter
  `finance-tracker` repository to prove one bounded upgrade from its inspected
  Roadmap Kit 0.2.0 state. The assessment must classify its `.roadmap-kit`
  runtime and metadata, old skills and standards, roadmap scripts and
  templates, root and local instructions, active roadmap and OpenSpec change,
  and project-owned code and documentation before proposing a write set. The
  approved upgrade must preserve the active objective and change, local
  guidance, code, data, documentation, and Git state; resolve rather than
  overwrite ambiguous ownership; remove or replace legacy kit-owned files only
  when the approved plan establishes their ownership and successor; and run
  one governed action afterward. This named path is acceptance evidence for
  one observed legacy state, not a generic migration or compatibility promise.
- **Dependencies:** `add-toolkit-installation` and the owner-selected real
  `property-tax` project with recorded installation provenance; the additional
  legacy acceptance also depends on a fresh read-only assessment and explicit
  apply approval for the then-current `finance-tracker` state.
- **Why now:** Upgrade has independent value, safety risks, rollback concerns,
  and proof from first installation; separating it keeps installation
  deliverable and reviewable while reusing the same narrow helper.
- **Boundaries:** The owner-approved `finance-tracker` acceptance path is the
  one bounded legacy migration earned by an inspected real former adopter. Do
  not generalize it to other legacy states, add a compatibility matrix,
  automatically select a source during apply, automate releases, or overwrite
  ambiguous project files. Any material difference between its qualified and
  implementation-time state requires renewed assessment and plan approval.

### 8. Add improvement capture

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
- Adopt `simplify-governance-controls` and `add-documentation-management` as
  separate roadmap items. They have independently valuable outcomes and
  materially different decisions, proof, and acceptance needs.
- Reject documentation management before simplification. Its current strict
  passing-review and material-Update wording would immediately need to be
  rewritten for truthful waivers, outcome-scoped correction, proof-aware
  overlap, delivery-only tasks, and proportional acceptance.
- Remove `change-fast` from V1. Production installation, upgrade, and
  evidence-led improvement depend on the normal lifecycle and documentation
  contract, not on a second composite delivery route. The owner cancelled its
  unimplemented OpenSpec plan without specification synchronization or a
  completion claim and preserved it as a future idea.
- Use a hybrid documentation architecture. The universal standard, default
  map, and common documentation-plan contract own shared rules. Each lifecycle
  wrapper owns only its distinct phase responsibility, while a narrow
  `manage-documentation` skill owns explicit standalone mapping and sweeps.
  Reject both one large phase-routing documentation skill and four separate
  documentation skills: the former adds a second lifecycle orchestrator and
  loads irrelevant procedures, while the latter multiplies discovery and
  maintenance surfaces.
- Keep the documentation plan in the authoritative planning artifact selected
  by the active schema, defaulting to `design.md` for `spec-driven` changes.
  Use one linked support record only when the complete plan would otherwise
  make that artifact hard to use. Reject a custom schema or fake artifact
  without an objective-backed need.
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
  govern itself. Installation then distributes one coherent tested normal
  lifecycle rather than an incomplete or speculative workflow surface.
- Do not add a separate generic `add-legacy-bridge` item. The inspected
  `finance-tracker` Roadmap Kit 0.2.0 repository supplies the concrete source
  state, target state, and acceptance environment needed for one bounded
  legacy path inside toolkit upgrade. Evidence from that named path does not
  establish broader compatibility.
- Keep improvement capture last because its issue-to-roadmap-to-upgrade proof
  depends on actual consumer evidence and all preceding capabilities.
- Reject purpose-built acceptance repositories. Installation and upgrade need
  an owner-selected project with real work and separately authorized external
  writes; the source repository's lifecycle and documentation capabilities are
  proved by implementing the roadmap changes themselves.
- Keep out-of-objective ideas concise in
  [`future-ideas.md`](future-ideas.md). Preserve their extensive research,
  options, rejected paths, and reconsideration conditions in the linked
  [`future-ideas support brief`](future-ideas-brief.md) so the active roadmap
  remains focused.

## Revision triggers

- Reconsider the planning/delivery split if the narrow bootstrap exception
  cannot transition atomically from accepted archived planning actions and the
  existing pending successor plan to active delivery, or if first use exposes
  a defect that requires planning actions to be corrected first.
- Reconsider the installation/upgrade split if implementation evidence shows
  that separate delivery creates an unsafe or unusable intermediate state;
  split either item further if its helper, workstreams, decisions, or real
  scenarios exceed the approved complexity budget.
- Reconsider whether the bounded `finance-tracker` legacy path still fits
  toolkit upgrade if its implementation-time state materially differs from
  the inspected Roadmap Kit 0.2.0 state or requires generalized compatibility
  machinery. Assessment and target selection do not authorize its later
  external writes.
- Reassess runtime design and sequencing when implementation-time primary
  evidence shows a material OpenSpec, Codex, Node, platform, or security
  constraint not captured here.
- Reconsider roadmap-transition recovery if it needs strategic inference,
  hidden state, or broad repair beyond one mechanically provable item and
  next-action pointer.
- Route a correction back to roadmap development if reconciling any adopted
  active plan changes its outcome, roadmap item, sequence, public consequence,
  or proof rather than merely making that plan coherent with this strategy.
- Reconsider the schema-aware documentation-plan location if a
  non-`spec-driven` schema cannot keep the complete plan discoverable,
  reviewable, and task-traceable without adding a ceremonial artifact.
- Reconsider a fast workflow only through a new roadmap decision after real
  production-repository evidence satisfies the triggers in
  [`future-ideas.md`](future-ideas.md). Do not restore the cancelled plan
  automatically.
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

Use `change-execute add-toolkit-installation` to approve and implement the
current checkpointed plan. Execution may build and validate the source
installer and fail-closed governance classifier under that approval, but the
incoming engine must reassess `property-tax`, prove `clean-install`, and
receive separate exact approval for its complete unchanged target plan before
any installation write.
