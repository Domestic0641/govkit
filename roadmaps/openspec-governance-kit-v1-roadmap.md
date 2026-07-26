# OpenSpec Governance Kit v1 roadmap

## Objective

- **Audience or user:** Project owners and coding agents maintaining
  AI-assisted software projects, with this source repository as the first
  self-hosting adopter.
- **Functional outcome:** A complete, lightweight governance kit can guide
  bounded changes through planning, delivery,
  documentation, completion, installation, upgrade, and evidence-led
  improvement without taking ownership of consumer-project work.

## Evidence and constraints

- The canonical supporting background is
  [`openspec-governance-kit-v1-brief.md`](openspec-governance-kit-v1-brief.md).
  It synthesizes the durable product intent, research, recommendations,
  architecture decisions, rejected paths, proof model, and bootstrap lessons
  that shape this roadmap. The roadmap remains canonical for the active
  objective, sequence, status, and next action; the linked brief owns the
  deeper rationale.
- `establish-governance-core` delivered and archived the two-entry distribution
  boundary, governance, the initial six shared standards, blank roadmap assets, and
  `roadmap-develop` on 2026-07-25. The first roadmap item is now Ready for its
  separately authorized planning action.
- The bootstrap decisions and completed review reject the old repositories'
  second-repository, controller, manifest, inventory, lock, compatibility,
  generic migration, fixture-ecosystem, and prose-validation machinery. The
  old repositories remain read-only evidence.
- V1 permits multiple active items or OpenSpec changes when they are
  dependency-ready and have no genuine conflict across outcomes, write sets,
  decisions, proof, or safe delivery. Each governed action still targets one
  objective or change, and every transition requires governance authority.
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

- **Status:** Active.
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

- **Status:** Proposed.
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

### 3. Add documentation management

- **Status:** Proposed.
- **OpenSpec change:** `add-documentation-management`
- **Outcome:** `manage-documentation` can map, plan, create, update, review,
  and complete kit-owned and project-owned documentation through one shared
  documentation standard, the kit's default documentation map, and an
  optional project-owned `docs/documentation-map.md` overlay.
- **Primary real use scenario:** While implementing the actual
  `add-documentation-management` change in this source repository, adapt the
  proven Dagster ETL `update-project-docs` phase-router pattern into
  `manage-documentation`; use it on that same change to create and maintain
  this project's real documentation map, consolidate kit guides and standards
  under `.openspec-kit/docs/`, update behavior documentation during execution,
  identify stale guidance during independent review, and confirm
  documentation completeness before completion.
- **Dependencies:** `add-change-delivery-actions`.
- **Why now:** Delivery first establishes the execution, review-remediation,
  completion, and archive authority that documentation management must
  inherit. Documentation management then gives the complete lifecycle a
  proved way to preserve durable kit and project knowledge before installation
  into consumer repositories.
- **Boundaries:** Preserve the normative distinction between standards and
  explanatory guides within the consolidated documentation tree. Create or
  maintain a project overlay only when real documentation complexity or local
  divergence warrants it; do not generate a ceremonial exhaustive inventory.
  Do not duplicate governance or standards, edit installed kit files in a
  consumer outside installation or upgrade authority, or add installer or sync
  behavior.

### 4. Add toolkit installation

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
- **Dependencies:** `add-documentation-management`.
- **Why now:** Installation should distribute a lifecycle and documentation
  model already proved through implementation in this source repository, while
  creating real provenance and installed state needed to prove upgrade
  separately.
- **Boundaries:** No upgrade route, legacy migration, generic package manager,
  arbitrary file merging, release or tag automation, compatibility matrix,
  source-repository self-copy, or modification of product package files.

### 5. Add toolkit upgrade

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

### 6. Add improvement capture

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
- Keep `manage-documentation` separate because it provides an independently
  usable documentation workflow and would add a third major concern to either
  lifecycle change. Keep delivery first: its execution, review-remediation,
  completion, and archive boundaries are real dependencies of the
  lifecycle-aware documentation procedures. The documentation standard and
  default map are sufficient foundations for manually maintaining delivery
  documentation until the skill can be proved against the complete lifecycle.
- Consolidate kit guides and standards physically under `.openspec-kit/docs/`
  during documentation management, while retaining `docs/standards/` and
  `docs/guides/` as distinct normative and explanatory classes. A single
  flattened documentation directory would obscure canonical responsibility.
- Split the brief's preliminary `add-toolkit-sync` item into installation and
  upgrade. They serve different starting states, have independent present
  value, and need different safety and rollback evidence. Retain one
  `toolkit-sync.mjs`; the split is about governed outcomes, not duplicate
  engines.
- Keep lifecycle and documentation work before installation. Their actual
  implementation in this source repository is the proof that the kit can
  govern itself. A sync-first sequence would efficiently distribute an
  incomplete workflow but would not reduce the product risk enough to justify
  that ordering.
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
- Reconsider the `manage-documentation` boundary or its position after
  delivery if planning evidence shows it lacks standalone value, cannot be
  proved outside another lifecycle outcome, or standards plus manual
  documentation maintenance prove insufficient to keep delivery coherent.
- Do not mark toolkit installation Ready until the owner identifies the real
  target project and separately authorizes assessment and installation writes.
- After every completed item, inspect its review findings, acceptance evidence,
  and learning before confirming the next item. V1 requires at least one
  evidence-backed material roadmap revision; do not manufacture a ceremonial
  edit when no consequential learning exists.

## Next governed action

Independently verify `add-change-planning-actions` against its corrected plan,
implementation, evidence, and owner-readability acceptance before archive.
