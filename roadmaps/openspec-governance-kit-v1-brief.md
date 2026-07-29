# OpenSpec Governance Kit v1 — roadmap support brief

## Status and purpose

The complete original v4 rebuild brief is preserved verbatim in
[historical roadmap references](references/README.md). It remains useful source
evidence when this synthesis omits detail, but it is not current authority.

This is the canonical project-owned background brief for
[`openspec-governance-kit-v1-roadmap.md`](openspec-governance-kit-v1-roadmap.md).
It preserves the product intent, research, recommendations, architectural
decisions, rejected paths, proof model, bootstrap learning, and revision
triggers needed to understand and safely change that roadmap.

The roadmap owns the active objective, sequence, status, and next governed
action. This brief owns the deeper reasoning behind them. OpenSpec changes own
the requirements, design, tasks, implementation evidence, and review findings
for individual deliverables.

This brief supersedes the former v4 rebuild brief and standalone Codex
bootstrap runbook under `docs/`. Their completed command sequences, staged
prompts, duplicated OpenSpec text, and obsolete intermediate decisions are not
carried forward.

## Product definition

### Audience

The kit serves project owners and coding agents maintaining AI-assisted
software projects. This source repository is its first self-hosting adopter.

### Functional outcome

Provide a complete, lightweight governance kit that can be installed in
production repositories and guide one objective and one bounded change at a
time through:

- strategic research and sequencing;
- owner-approved change planning;
- uninterrupted implementation;
- independent review and human acceptance;
- specification synchronization and completion;
- project documentation;
- installation and safe upgrade; and
- evidence-led improvement from real production use.

The kit must guide project work without taking ownership of project code,
documentation, roadmaps, OpenSpec artifacts, or decisions.

### Governing maxim

Use the smallest inspectable mechanism that lets an owner and an agent make the
right decision, complete the approved action, prove the real outcome, preserve
what future work needs, and stop at the correct authority boundary.

### The product is not

The kit is not:

- a package-manager controller;
- a generated manifest, inventory, ownership database, or hash ledger;
- a hidden lifecycle state machine or phase mutex;
- a roadmap database or estimation framework;
- a generic migration or compatibility platform;
- a release automation system;
- a fixture ecosystem or prose-validation suite;
- a replacement for project-owned documentation or engineering rules; or
- a second repository that mirrors installed content.

## Product boundaries

### One repository, two surfaces

The source repository contains two unmistakable ownership surfaces:

1. **Distributable kit**
   - `.agents/skills/`
   - `.openspec-kit/`
2. **Project-owned maintenance**
   - `openspec/`
   - `roadmaps/`
   - root instructions and orientation
   - source, tests, CI, and any other maintenance files

`.openspec-kit/distribution.txt` is a short, human-written include list. A file
outside its two entries is not distributed merely because it helps maintain
the kit.

### Canonical locations

- `.openspec-kit/GOVERNANCE.md` owns state, authority, action boundaries,
  continuation, safety, stops, and footer semantics.
- `.openspec-kit/standards/operations-and-handoffs.md` owns support records,
  checkpoints, and detailed handoff procedure.
- `.openspec-kit/standards/` owns reusable project-neutral quality rules.
- `.agents/skills/` owns governed action workflows.
- `.openspec-kit/docs/` explains the installed kit to humans.
- `roadmaps/` owns this project's active multi-change strategy and supporting
  briefs.
- `openspec/changes/` owns bounded change planning and evidence.
- Root `AGENTS.md` and `README.md` remain project-owned.

Each concept has one canonical owner and is linked elsewhere. Installation and
upgrade must preserve that distinction.

### Skill discovery

The canonical repository-scoped custom skill location is
`.agents/skills/<skill>/SKILL.md`. Upstream OpenSpec may generate temporary
tool-specific bootstrap skills, but the product does not maintain duplicate
permanent custom skill trees.

## Governance model

### Operating modes

Every coherent piece of work uses one mode:

- **Prompt-driven:** questions, inspections, explanations, and small direct
  edits that do not need durable planning.
- **Change-driven:** one bounded outcome that benefits from durable
  requirements, tasks, evidence, and review.
- **Roadmap-driven:** one tangible functional objective for an identified
  audience that requires multiple sequenced OpenSpec changes and durable
  strategy across them.

Research or architecture inside one sufficient change does not by itself
justify a roadmap.

The current request selects a candidate workflow, and its skill qualifies an
eligible target before formal phase entry. Mode then follows the qualified
target: roadmap development and durably roadmap-linked changes are
roadmap-driven; standalone changes are change-driven; work outside a current
phase is prompt-driven. Repository status is evidence, not activation.

The managed `AGENTS.md` block owns the always-loaded routing and footer
triggers. `.openspec-kit/GOVERNANCE.md` owns the exact shared state, authority,
continuation, stop, safety, and footer contracts. The operations and handoffs
standard owns support records, checkpoints, and detailed handoff procedure.
Skills own target qualification and ordered procedure; standards own reusable
classification; guides orient humans; specifications define behavior; and
project briefs such as this one preserve rationale rather than restating
operational instructions.

### Authority and transition

Approval remains bounded to one qualified action. The canonical governance
contract defines continuation, material-plan revision, and stop behavior; the
applicable skill supplies only its phase-specific boundary.

### Conflict-aware active work

V1 does not impose a repository-wide mutex. Multiple roadmap items or OpenSpec
changes may be active when they are dependency-ready and do not conflict across
outcomes, write sets, decisions, proof, or safe delivery. Each governed action
still targets one objective or change. Dependent, overlapping, or
safety-coupled work is sequenced, combined, or owner-resolved.

Durable artifacts and ordinary Git inspection make this visible; the kit does
not add hidden lifecycle state merely to enforce concurrency.

## Standards model

The kit currently has eight shared standards:

- `architecture-and-design.md`
- `change-boundaries.md`
- `coding.md`
- `testing-and-evidence.md`
- `documentation.md`
- `documentation-map.md`
- `operations-and-handoffs.md`
- `research-and-decisions.md`

A shared standard exists only for durable, project-neutral rules needed by
more than one action context. Skills load the exact standards needed for their
workflow. Project-specific language, framework, runtime, CI, command,
performance, and operational rules remain project-owned.

`documentation.md` owns universal decide, audience, ownership, canonicality,
progressive-disclosure, and maintenance rules for kit and project
documentation. `documentation-map.md` owns the kit-supplied default placement
map, including kit, project, OpenSpec, and roadmap lifecycle surfaces. A
project may maintain `docs/documentation-map.md` as its human-visible overlay
when its documentation grows or diverges; the overlay may refine
project-owned locations and local validation without silently relocating
kit-owned or lifecycle-owned contracts.

### Architecture and implementation principles

- Inspect the real system before proposing a pattern.
- Surface assumptions and credible interpretations.
- Prefer the smallest direct design that meets current evidence.
- Add an abstraction only for demonstrated reuse or a stable boundary such as
  security, external-system volatility, or operational isolation.
- Keep ownership, dependencies, side effects, and data flow visible.
- Preserve unrelated work and avoid churn.
- Remove dead or disproven complexity.
- Do not distort production architecture solely for testability.

### Change sufficiency

One OpenSpec change must have:

- one coherent outcome with explicit exclusions;
- standalone present value;
- dependency closure;
- an independently honest primary real use scenario;
- coherent decision, risk, rollback, and reconsideration boundaries;
- feasibility in one governed execution; and
- a safely deliverable result.

Combine work that has no standalone value and exists only to enable one
downstream outcome. Split outcomes that can independently succeed, provide
value, be accepted, and be delivered safely. Preserve bounded exceptions for
independently useful multi-consumer capabilities and atomic transitions where
splitting would create an unusable or unsafe state.

Task count and file count are warning signals, not substitutes for this test.

### Documentation principles

Durable documentation records:

- **Why:** decisions, constraints, rationale, and trade-offs.
- **How:** workflows, operation, and troubleshooting.
- **What:** interfaces, contracts, and behavior.
- **Evidence:** observations, results, and limitations supporting a decision or
  completion claim.

Use progressive disclosure. Keep orientation small, put focused detail where it
is needed, and link it. Do not create hidden unlinked files, duplicate
authority, transcript archives, or bulky generated evidence.

### Research principles

Start with the real project: code, configuration, tests, documentation,
history, accepted specs, active plans, and observed behavior. Research only
questions capable of changing the objective, architecture, sequence, change
boundary, risk treatment, proof, or choice among credible approaches.

Use proportional current primary external evidence when tools, APIs,
standards, security, integrations, unfamiliar domains, disputed practice, or
external consensus can materially change a recommendation. Record version or
date, applicability, and limitations. Treat consensus as evidence rather than
authority.

Separate facts, assumptions, recommendations, owner decisions, rejected paths,
and unresolved questions.

## Roadmap model

### Active roadmap

One live roadmap serves one tangible functional objective. It contains:

- the audience and functional outcome;
- consequential evidence and constraints;
- the minimum viable sequence;
- decisions and rejected paths;
- revision triggers; and
- exactly one next governed action.

Each item is a candidate bounded OpenSpec change with:

- one coherent outcome;
- one primary real use scenario;
- dependencies;
- a reason for its position; and
- explicit boundaries.

The roadmap does not prewrite the later proposal, requirements, design, or
tasks.

On 2026-07-27 the owner narrowed the same objective to the capabilities needed
to install and improve the working kit in production repositories.
`change-fast` was removed because the normal lifecycle already provides the
delivery path this objective needs. Its unimplemented OpenSpec plan was
cancelled without synchronizing delta specifications or claiming completion.
The idea remains available for evidence-led reconsideration outside V1.

### Support briefs

A support brief is optional. Use one when substantial research, reasoning,
recommendations, trade-offs, rejected paths, or architectural decisions would
overload the roadmap or otherwise be lost. It has no mandatory template; its
shape follows the audience and subject.

The skill proposes the exact path before writing. The owner approves the path
and write. The roadmap links the resulting canonical brief. A source document
does not automatically count, and copying it does not substitute for recording
new roadmap-developed reasoning.

This objective warrants the present brief because its strategy depends on
substantial product research, architectural choices, bootstrap evidence, and
cross-change trade-offs.

### Future ideas

An idea outside the active objective may enter
`roadmaps/future-ideas.md` only when useful to preserve and explicitly approved.
That file is the concise presentation document. Extensive research, options,
rejected paths, candidate sequences, and reconsideration conditions belong in
the linked `roadmaps/future-ideas-brief.md` when they would overload the
catalog. Neither file is an active commitment, and an idea cannot enter the
current sequence automatically.

## Governed lifecycle

The intended v1 action surface is:

1. `roadmap-develop`
2. `change-initiate`
3. `change-update`
4. `change-execute`
5. `change-review`
6. `change-complete`
7. `manage-documentation`
8. `toolkit-sync`
9. `improvement-capture`

The lifecycle is not a rigid automatic phase machine:

- `roadmap-develop` researches and sequences but does not initiate a change.
- `change-initiate` is the primary wrapper that activates one normally eligible
  roadmap item, narrowly recovers a mechanically stale transition when durable
  evidence is unambiguous, creates and checkpoints one apply-ready pending
  change, and accepts feedback until the owner invokes execution.
- `change-update` is a secondary outcome-preserving correction wrapper, not a
  standing phase. Execution or review may use it after approval, or it may run
  in a separate fresh session when that improves judgment.
- `change-execute` invocation approves the current complete unchanged pending
  plan, records the planning transition, and carries the implementation through
  completion or a legitimate stop without a separate approval turn.
- `change-review` independently assesses the implementation and records
  findings durably.
- `change-complete` synchronizes accepted specs, archives the change, updates
  roadmap status and its next-action pointer deterministically, and stops.
- `manage-documentation` handles an explicitly authorized standalone project
  map or focused documentation sweep; lifecycle wrappers own their own
  documentation duties through the shared contract.
- `toolkit-sync` supplies installation and upgrade behavior through one narrow
  helper.
- `improvement-capture` routes real-work learning to the correct owner and
  governed surface.

Session separation is useful when independent context materially improves
review, acceptance, or authority control. It is not a reason to manufacture
ceremonial pauses inside one approved action.

## Installation, runtime, and upgrade architecture

### Source-driven operation

Installation and upgrade run from an incoming source checkout at an exact
resolved commit. The incoming engine assesses the target and performs the
approved operation. It does not trust an older installed engine to upgrade
itself.

The owner first receives a read-only assessment covering:

- existing agent instructions and skills;
- OpenSpec state;
- roadmaps and planning files;
- coding, testing, documentation, Git, and CI rules;
- legacy kit files;
- path and ownership conflicts;
- exact source provenance; and
- the complete proposed write set.

No target write occurs before approval.

### Runtime isolation

The installed OpenSpec runtime is project-private and exact-versioned. It must
not add product dependencies or scripts to the consumer's application package
files. The runtime pin, source commit, installed state, and validation belong
to the kit installation, not the product application.

Implementation must use then-current primary OpenSpec, Codex, Node, platform,
and security evidence rather than freezing assumptions from this brief.

### Installation and upgrade are distinct outcomes

Installation proves a project with no working kit can safely receive the
approved payload. Upgrade proves an installed, legacy, or damaged target can be
assessed and changed without losing project-owned work.

They share one narrow sync engine but remain separate roadmap changes because
they have different starting states, present value, failure risks, rollback,
and proof. The owner-selected `property-tax` repository proves the normal
installation-to-upgrade path. The inspected `finance-tracker` Roadmap Kit 0.2.0
repository adds one bounded legacy-upgrade acceptance path; it does not create
a general compatibility promise.

### Runtime package contract

Each consumer receives a private runtime under `.openspec-kit/runtime/` with an
exact reviewed OpenSpec version and package lock. Its ignored dependency
directory is installed locally and invoked through the package entry point.
The kit does not bundle Node, alter the consumer application's package files,
or require a global OpenSpec profile. Upstream version changes are explicit,
bounded maintenance decisions rather than invisible upgrade side effects.

### Source resolution and execution contract

The user starts installation or upgrade from the target repository with one
prompt. Codex obtains a clean source checkout, resolves a stable release,
default-branch head during pre-v1 work, or owner-specified tag/commit to an
immutable commit, and reports that provenance. Assessment and Apply use the
same commit.

The incoming source engine—not an older target copy—performs the operation:

1. inspect the target read-only;
2. produce the complete customized plan and write set;
3. wait for owner approval;
4. apply only the approved plan;
5. validate the installed result;
6. record source and runtime provenance; and
7. prepare a scoped local checkpoint only under its authority.

This permits first installation, legacy upgrade, and recovery from a damaged or
missing target helper. The source repository never copies its canonical
payload over itself when testing consumer behavior.

### Existing-project assessment

Assessment inspects project-owned instructions, nested instruction files,
existing skills, governance and documentation, OpenSpec configuration and
state, roadmaps, CI and test commands, Git rules, architecture decisions,
legacy kit files, and likely ownership conflicts. Each overlap is classified:

- **Compatible:** preserve it.
- **Stronger local rule:** preserve it in project-owned guidance.
- **Duplicate:** propose one canonical home; remove only after approval.
- **Conflict:** show the competing rules and request a decision.
- **Obsolete:** recommend removal without deleting automatically.
- **Unknown:** preserve it and explain the uncertainty.

Only the clearly marked kit routing block in root `AGENTS.md` is kit-managed.
Missing, duplicate, damaged, or ambiguous markers require an owner decision;
the installer does not guess or rewrite the surrounding project content.

## Detailed lifecycle and action contracts

### Corrective updates and durable context

`change-update` is a planning-only correction, not a standing phase or
permission to expand scope automatically. The change-boundary standard owns the
update-versus-new and roadmap-fit classification; the skill owns qualification,
approval, reconciliation, and its planning-only stop.

Planning actions reconstruct their target from durable roadmap, change,
repository, and evidence records rather than chat memory.

### Initiation paths and quality gate

`change-initiate` uses Explore only when material uncertainty, multiple
credible architectures, expensive-to-reverse security/data/API/migration
decisions, unfamiliar external behavior, or consequential owner preferences can
change the plan. For a clear new change it uses upstream Propose by default,
including after Explore resolves uncertainty. It uses New plus Continue only
when an artifact-level decision can change downstream artifacts, and
Fast-forward when a scaffold or partial plan has a clear remainder.

Before initiation passes, the proposal must match the roadmap item, express one
coherent outcome and explicit non-goals, contain scenario-backed requirements,
use the simplest credible design, map tasks to requirements, define real-use
and human-acceptance proof, select validation by risk, cover documentation, and
remain feasible in one governed execution.

### Roadmap trace

Every roadmap-driven change records direct links to its canonical roadmap and
support brief, its objective, roadmap item, intended outcome, primary real use
scenario, human acceptance, dependencies and past context, future integration
boundary, and non-goals. A standalone change records `Roadmap: None —
change-driven` and is grounded in project and repository evidence.
Initiation, update, execution, review, and completion all use this trace to
prevent drift.

### Per-action responsibilities

- **Initiate:** create and reconcile an apply-ready plan, including the
  documentation impact of each scope element; recover only a mechanically
  stale roadmap transition whose governing evidence is unambiguous; stop
  before execution.
- **Execute:** finish all implementation, documentation, validation, evidence,
  and approved corrections, reconciling the documentation plan with actual
  work; stop before independent review.
- **Review:** assess requirements, implementation, documentation, simplicity,
  evidence, and acceptance; independently audit documentation; record
  findings; do not edit implementation.
- **Complete:** require passing review and acceptance, sync specs, archive,
  deterministically apply the authorized roadmap transition, and record the
  outcome; stop before the next item.
- **Manage documentation:** outside a lifecycle phase, perform an explicitly
  authorized project documentation map or focused sweep without taking
  lifecycle-artifact authority.
- **Improvement capture:** diagnose observed learning and route it to the
  current change, project knowledge/issue/roadmap, kit source, upstream
  OpenSpec, agent guidance, or environment.

The governance contract owns the shared handoff, footer, and canonical-stop
rules. Each action reports only its phase-specific result and next boundary.

### Documentation management

Documentation management uses a hybrid boundary rather than copying the
Dagster ETL phase router. The universal documentation standard owns quality,
canonical ownership, non-duplication, progressive disclosure, and maintenance.
The default documentation map owns kit, project, and lifecycle placement. One
common plan contract owns add, update, move, delete, split, and justified no-op
actions.

The lifecycle wrappers own only their distinct documentation duties:
initiation plans the documentation impact of every scope element; execution
reconciles and implements that plan; review independently audits completeness,
accuracy, placement, clarity, concision, coherence, and duplication without
self-remediation; and completion requires satisfactory reviewed evidence
without running a late replacement sweep. `change-update` revises the
documentation plan when an approved material correction changes its
obligations.

A narrow `manage-documentation` skill remains independently useful for an
explicit project map or focused standalone sweep. It loads the universal
standard, default map, and a project-owned `docs/documentation-map.md` overlay
when one exists. The overlay records actual audiences, canonical entry points,
local deviations, synchronization or publishing rules, validation, and
significant gaps without becoming an automatically generated inventory.

Normative kit standards remain under `.openspec-kit/standards/`; explanatory
human guides remain under `.openspec-kit/docs/`. Orientation surfaces link
both. Physical consolidation would add link churn without changing ownership
or reducing context. In a consumer repository, documentation management may
maintain project-owned documentation but may not modify installed kit files
outside installation or upgrade authority.

### Scoped Git checkpoints and worktrees

The operations and handoffs standard owns one explicit-path Git checkpoint
procedure. Skills reference it and add only phase-specific paths, validation,
and evidence.
Every safe state-changing wrapper handoff automatically stages and commits only
its reviewed action-owned paths. Pending coherent plans are committed so fresh
sessions can reconstruct them. Read-only and no-op actions create no commit;
failed validation, unsafe partial state, and inseparable overlap stop before an
automatic commit. Local checkpoint authority never implies push, publication,
deployment, or inclusion of unrelated dirt.

Worktrees are optional owner-approved isolation, with an explicit branch,
starting commit, location, integration method, and cleanup plan. They do not
replace diff inspection. Consumer installation evidence uses an independent
repository or clone, not a linked source-repository worktree.

### Skill surface and complexity budget

V1 deliberately has nine distributed skills: five primary actions
(`roadmap-develop`, initiate, execute, review, complete), one corrective action
(`change-update`), and three supporting actions (`manage-documentation`,
`toolkit-sync`, `improvement-capture`). Installation and upgrade share one
narrow helper executable.

Do not add a controller, lifecycle database, generated manifest/inventory,
ownership registry, compatibility matrix, generic merge engine, release
automation, telemetry, or fixture ecosystem without observed evidence that a
smaller design cannot handle. Remove helpers, layers, tests, fixtures,
documentation, or configuration when real use disproves their value.

### Consumer installation acceptance contract

The install trigger must leave a new or existing project with preserved
project-owned work, exact source/runtime provenance, private OpenSpec runtime,
discoverable skills and governance, validated links and paths, and an
understandable record of what changed. The owner must see and approve the plan
before writes and must be able to distinguish installed kit files from
project-owned files afterward.

## Testing and evidence model

### Evidence follows risk

Begin with the claim and the failure or regression risk that could make it
false. Use the strongest proportionate evidence:

1. focused inspection;
2. static or deterministic checks;
3. real repository or integration behavior;
4. runtime observations; and
5. owner confirmation where automation cannot judge the outcome.

Add an automated test only when it reduces a named risk, protects a stable
contract or decision, and earns its implementation and maintenance cost. Do
not test for coverage, ceremony, or apparent rigor.

### Fixtures and canaries

Use the smallest fixture that faithfully protects a named deterministic
contract. Fixtures cannot prove integration, deployment, discovery,
communication quality, or usability.

A repository created only to exercise a capability is synthetic evidence and
cannot be the primary proof of real integration or usability. A safe
representative canary may be supplementary when it protects a named risk and
its limited claim is explicit.

### Primary real use scenarios

Every nontrivial workflow outcome identifies one primary real use scenario and
one to three observable facts the owner may need to confirm personally.
Evidence records:

- the behavior exercised;
- the command or observation;
- the result;
- the relevant path or output; and
- the limitation.

“Tests passed” is not sufficient.

### Current proof strategy

- Lifecycle and documentation actions are proved by using them on the actual
  remaining kit changes in this repository.
- Installation and normal upgrade are proved on the owner-selected
  `property-tax` repository, an existing non-Node project with real code, data,
  generated evidence, and documentation. It has no working kit, CI, agent
  instructions, or OpenSpec state at qualification time, so the installation
  evidence records those limitations and does not claim to prove preservation
  of absent surfaces.
- The same `property-tax` repository carries recorded installation provenance
  into normal upgrade.
- Upgrade additionally proves one bounded legacy path on the real
  `finance-tracker` former-adopter repository. Its inspected Roadmap Kit 0.2.0
  state includes legacy runtime metadata and tooling, old skills and standards,
  project-owned instructions, an active roadmap, and an active OpenSpec change.
  Acceptance must preserve the project-owned state and prove each approved
  legacy replacement without generalizing beyond that observed state.
- Improvement capture starts with a problem actually observed during earlier
  implementation, installation, upgrade, or use.

Purpose-built acceptance repositories are rejected as primary proof.

## Strategic sequence rationale

The active roadmap contains four remaining changes: documentation management,
toolkit installation, toolkit upgrade, and improvement capture.

### Planning before delivery

Planning actions come first because every later self-hosted change needs a
trustworthy route from roadmap intent to one apply-ready plan. Delivery actions
follow because planning has standalone value, while full self-hosting requires
execution, review, acceptance, completion, and roadmap status transition.

The first planning change used one narrow bootstrap exception: the owner
allowed `change-initiate` to create the real delivery-actions pending plan
before its own OpenSpec change archives, while keeping delivery Proposed and
making accepted archived planning actions an Apply precondition. The planning
item remains Active until that predecessor gate is satisfied and delivery can
be activated safely.

### Transition recovery alongside documentation planning

Delivery established execution, independent-review remediation, completion,
and archive authority, but its real completion changed only its own roadmap
status. It left the declared dependency-ready documentation successor Proposed
and the roadmap's next action stale even though its approved design and tasks
required the ordinary successor transition. One bounded correction makes
successor readiness and the next-action pointer deterministic and permits
initiation to recover only an unambiguous missed mechanical transition.

That correction and documentation management have independent outcomes.
Documentation planning depends on the delivery lifecycle already in place, not
on repaired roadmap-transition behavior, so both changes may be planned in
parallel. Their implementations may touch the same lifecycle wrappers,
accepted specifications, validation, and roadmap surfaces; reconcile or
sequence those exact write sets before concurrent execution.

### Documentation management before distribution

Documentation management then precedes installation so the distributed kit
contains a lifecycle that has proved how to preserve both kit-owned and
project-owned knowledge. It remains a separate change because it adds a common
documentation-plan contract, phase-specific lifecycle duties, an optional
project overlay, and an independently useful standalone documentation action.
It does not add a second lifecycle router or physically consolidate normative
standards with explanatory guides. Its planning may proceed while transition
recovery remains active.

### Installation before upgrade

Installation creates the provenance and real target state needed to prove
upgrade. Separating them keeps the safety decisions, rollback, and acceptance
honest while allowing one narrow sync helper. The normal upgrade proof remains
the installed `property-tax` consumer. The additional `finance-tracker`
scenario covers the materially different risk of replacing one inspected
legacy installation without converting that evidence into a compatibility
matrix or generic migration system.

### Improvement capture last

Improvement routing needs real completed changes, an installed consumer, and a
working upgrade path. Building it earlier would create an abstract feedback
system without credible evidence or consumers.

## Rejected and deferred paths

### Rejected for v1

- second source/vanilla repository split;
- controller or package-manager architecture;
- generated manifest, inventory, lock, ownership, or compatibility systems;
- lifecycle database, hidden phase session, or default managed worktree;
- generic migration system;
- broad legacy bridge without a real adopter;
- release automation;
- fixture ecosystem, large synthetic acceptance dataset, or exact-prose tests;
- automated backlog promotion or telemetry;
- custom OpenSpec schema;
- roadmap estimates, scoring, or database state; and
- automatic transition into a later governed action.

### Conditional later work

A bounded legacy path is now eligible inside toolkit upgrade because the
owner-selected `finance-tracker` former adopter provides an inspected Roadmap
Kit 0.2.0 source state, a current target state, and a real acceptance
environment. It remains limited to that observed state; material drift or a
need for generalized compatibility triggers roadmap reconsideration. Runtime
and platform decisions are revisited when implementation-time primary evidence
changes. A fast workflow becomes eligible for renewed roadmap development only
when real production-repository use shows repeated material cost in the normal
lifecycle without corresponding safety, review, documentation, decision, or
owner-control value. Other useful
out-of-objective ideas require explicit owner approval before they are
preserved.

## Bootstrap evidence and lessons

### What bootstrap established

The bootstrap used upstream OpenSpec to create one bounded change:
`establish-governance-core`. It established:

- the two-entry distribution boundary;
- canonical governance and the initial six standards;
- blank roadmap assets;
- the repository-scoped `roadmap-develop` skill;
- project-owned routing and bootstrap state; and
- a real owner-observed roadmap-development scenario.

The old repositories were inspected only as evidence. Useful concepts were
retained; their runaway machinery was not copied.

### Real-world acceptance learning

The first `roadmap-develop` invocation was materially useful and exposed three
defects:

1. The action declaration contained the right fields but rendered them as a
   dense paragraph rather than scannable bold-labelled lines.
2. “Necessary support material” was too vague, so the existing product brief
   was treated as automatic roadmap support instead of developing a
   roadmap-owned reasoning brief.
3. Purpose-built canary repositories were suggested as primary proof even
   though they would provide synthetic confidence rather than real use.

The active bootstrap change was updated to:

- require readable declaration formatting;
- make support briefs optional but require an explicit necessity assessment;
- load `testing-and-evidence.md` during roadmap development;
- reject purpose-built repositories as primary integration or usability
  evidence;
- create this roadmap-owned brief and remove superseded bootstrap documents;
  and
- repeat the affected acceptance observations after remediation.

### Evidence limitations

Structural checks can prove paths, distribution contents, links, required
sections, and absence of forbidden machinery. They cannot prove fresh-session
skill discovery, communication quality, owner control, the usefulness of the
roadmap and brief, or compliance with the stop boundary. Those remain human
acceptance facts.

## V1 definition of done

V1 is complete only when real evidence demonstrates:

- one objective researched and sequenced through `roadmap-develop`;
- one evidence-backed material roadmap revision;
- one roadmap item initiated into an apply-ready OpenSpec change;
- one bounded planning correction when real learning requires it;
- one complete execution, independent review, and human acceptance cycle;
- one completion that synchronizes and archives without starting the next item;
- one completion that marks its declared dependency-ready successor Ready and
  updates the next-action pointer, plus a bounded initiation recovery for
  mechanically stale evidence;
- project documentation maintained through the lifecycle;
- installation into an owner-selected existing project from an exact source
  commit;
- exact-commit upgrade preserving project-owned governance, roadmap, code,
  documentation, and CI;
- one separately approved bounded upgrade of the inspected
  `finance-tracker` Roadmap Kit 0.2.0 state that preserves its active roadmap,
  OpenSpec change, local guidance, product work, and unrelated Git state
  without claiming generic legacy compatibility;
- one real improvement routed through issue, roadmap decision, delivery, and
  upgrade; and
- no rejected controller, compatibility, migration, fixture, or hidden-state
  machinery added merely for ceremony.

## Evidence sources and limitations

### Repository evidence

- Current governance, standards, skill, templates, and OpenSpec artifacts in
  this repository.
- Active roadmap and bootstrap acceptance observations.
- The owner-approved 2026-07-27 scope reduction, cancelled
  `add-change-fast-workflow` plan preserved at commit `916e856`, and the
  project-owned future-ideas catalog and support brief.
- Accepted delivery evidence showing completion changed its item from Active
  to Done but left the declared successor Proposed and the next action stale.
- Owner-selected consumer repositories inspected read-only on 2026-07-29:
  - `Domestic0641/property-tax` at
    `314e75ea60c04807d0400db47b9b21ff6f2c60ec`, selected for installation and
    normal upgrade with one unrelated deleted temporary Word file preserved as
    pre-existing work;
  - `Domestic0641/finance-tracker` at
    `602163d0b5d0681805ca6cec79b2c079b64c4773`, selected for the additional
    bounded legacy-upgrade acceptance from its Roadmap Kit 0.2.0 state, with
    its branch two commits ahead of its remote and otherwise clean.
- Read-only reference repositories:
  - `Domestic0641/openspec-roadmap-kit-maintenance` at
    `2974d6b04a5455fb6cc06de4008aa8be9135a53a`
  - `Domestic0641/openspec-roadmap-kit` at
    `c8e6591288549ab1ddd7e041e3b1d458db2a190b`
- Locally available upstream OpenSpec CLI 1.6.0 during bootstrap.

The old repositories demonstrate both useful concepts and the cost of
controller, ownership, compatibility, migration, fixture, and synchronization
machinery. They remain evidence, not templates.

### External supporting evidence

The shared standards were informed by:

- project-first documentation and agent rules from an established Dagster
  project, inspected on 2026-07-24;
- the [Agent Skills progressive-disclosure
  model](https://agentskills.io/home) and [skill-authoring
  guidance](https://agentskills.io/skill-creation/best-practices), rechecked on
  2026-07-26;
- the [Diátaxis documentation
  model](https://diataxis.fr/start-here/) and its distinction between
  tutorials, how-to guides, reference, and explanation, used as a content
  diagnostic rather than mandatory folder scaffolding;
- Andrej Karpathy’s published coding-agent guidance, cross-checked through an
  attributed community transcription; and
- OpenAI Codex default instructions.

These sources support principles such as thinking before coding, simplicity,
surgical changes, explicit assumptions, progressive disclosure, and
goal-driven verification. They are supporting evidence rather than product
authority. Current external tool, API, runtime, platform, and security facts
must be re-researched when they can change an implementation decision.

## Revision triggers

Revisit this brief and the roadmap when:

- the planning-to-delivery bootstrap exception cannot complete atomically;
- a roadmap item lacks standalone value or cannot be proved in one governed
  execution;
- separate installation and upgrade create an unsafe intermediate state;
- the `finance-tracker` legacy state materially changes or cannot be upgraded
  without a separate change or generalized compatibility machinery;
- implementation-time OpenSpec, Codex, Node, platform, or security evidence
  changes a decision;
- roadmap-transition recovery requires strategic inference or repair beyond one
  mechanically proven item and next-action pointer;
- wrapper documentation duties substantially duplicate the shared contract or
  `manage-documentation` cannot demonstrate standalone value;
- support briefs become ceremonial, duplicated, hidden, or too rigid;
- a canary is mistaken for primary real-use proof;
- installed ownership boundaries prove ambiguous in a real project; or
- production use supplies the fast-workflow evidence named in the future-ideas
  support brief; or
- completed-change evidence materially changes the minimum viable sequence.

Revisions should update this same brief and roadmap while the objective remains
active. Git preserves their history; numbered ordinary-update copies are not
needed.
