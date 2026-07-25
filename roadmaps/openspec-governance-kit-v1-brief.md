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

Provide a complete, lightweight governance kit that can guide one objective and
one bounded change at a time through:

- strategic research and sequencing;
- owner-approved change planning;
- uninterrupted implementation;
- independent review and human acceptance;
- specification synchronization and completion;
- project documentation;
- installation and upgrade; and
- evidence-led improvement.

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
   - `.agents/skills/roadmap-develop/`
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

- `.openspec-kit/GOVERNANCE.md` owns authority, action boundaries,
  continuation, safety, checkpoints, and stops.
- `.openspec-kit/standards/` owns reusable project-neutral quality rules.
- `.agents/skills/` owns governed action workflows.
- `.openspec-kit/docs/` explains the installed kit to humans.
- `roadmaps/` owns this project's active multi-change strategy and supporting
  briefs.
- `openspec/changes/` owns bounded change planning and evidence.
- Root `AGENTS.md`, `README.md`, and `BOOTSTRAP.md` remain project-owned.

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

Before nontrivial state-changing work, the agent declares:

- **Mode:** the selected mode.
- **Action:** the governed action.
- **Target:** the exact objective, change, or direct-edit surface.
- **Authority:** the owner instruction or approved artifact.
- **Allowed changes:** the paths or kinds of changes permitted.

Each field appears on its own Markdown line with its label and colon in bold.

### Authority and transition

Approval for one action does not authorize a later action, a larger target,
external side effects, publication, or destructive work. An action continues
through its complete approved scope while safe work remains, then stops.

Legitimate stops are:

- the approved action is complete;
- owner authority or a material decision is missing;
- safety, permissions, or external state blocks progress; or
- implementation learning makes a material planning artifact inaccurate.

When a plan becomes materially inaccurate, record the finding and exact
proposed revision in the active change and obtain owner approval before making
the bounded correction.

### Conflict-aware active work

V1 does not impose a repository-wide mutex. Multiple roadmap items or OpenSpec
changes may be active when they are dependency-ready and do not conflict across
outcomes, write sets, decisions, proof, or safe delivery. Each governed action
still targets one objective or change. Dependent, overlapping, or
safety-coupled work is sequenced, combined, or owner-resolved.

Durable artifacts and ordinary Git inspection make this visible; the kit does
not add hidden lifecycle state merely to enforce concurrency.

## Standards model

The kit has six shared standards:

- `architecture-and-design.md`
- `change-boundaries.md`
- `coding.md`
- `testing-and-evidence.md`
- `documentation.md`
- `research-and-decisions.md`

A shared standard exists only for durable, project-neutral rules needed by
more than one action context. Skills load the exact standards needed for their
workflow. Project-specific language, framework, runtime, CI, command,
performance, and operational rules remain project-owned.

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
It is not an active commitment and cannot enter the current sequence
automatically.

## Governed lifecycle

The intended v1 action surface is:

1. `roadmap-develop`
2. `change-initiate`
3. `change-update`
4. `change-execute`
5. `change-review`
6. `change-complete`
7. `project-docs`
8. `toolkit-sync`
9. `improvement-capture`

The lifecycle is not a rigid automatic phase machine:

- `roadmap-develop` researches and sequences but does not initiate a change.
- `change-initiate` creates one apply-ready, owner-approved change.
- `change-update` is a bounded corrective mechanism, not a standing phase.
- `change-execute` carries the approved implementation through completion or a
  legitimate stop.
- `change-review` independently assesses the implementation and records
  findings durably.
- `change-complete` synchronizes accepted specs, archives the change, updates
  roadmap status, and stops.
- `project-docs` maintains project knowledge at the points that need it.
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
and proof.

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

`change-update` is a planning-only correction for the same intent, not a
standing phase or permission to expand scope. Before editing, the agent records
the finding and exact proposed artifact revisions in the active change and
obtains approval. It may then reconcile proposal, specs, design, tasks, and
evidence, returning to execution only when the original outcome and authorized
scope remain intact.

Durable inputs are the roadmap and linked support material, proposal, specs,
design, tasks with evidence/findings/approved revisions, accepted specs, the
implementation diff and checkpoints, and applicable project guidance. A later
action must not depend on chat memory, hidden reasoning, or “as discussed
above.”

### Initiation paths and quality gate

`change-initiate` chooses the upstream fast proposal path when intent, proof,
patterns, boundaries, and architecture are clear. It uses Explore followed by
incremental artifact creation when material ambiguity, multiple credible
architectures, expensive-to-reverse security/data/API/migration decisions, or
unknown external behavior remain.

Before initiation passes, the proposal must match the roadmap item, express one
coherent outcome and explicit non-goals, contain scenario-backed requirements,
use the simplest credible design, map tasks to requirements, define real-use
and human-acceptance proof, select validation by risk, cover documentation, and
remain feasible in one governed execution.

### Roadmap trace

Every roadmap-driven change records its objective, roadmap item, intended
outcome, primary real use scenario, human acceptance, dependencies, and
non-goals. A standalone change explicitly records that it is change-driven.
Initiation, update, execution, review, and completion all use this trace to
prevent drift.

### Per-action responsibilities

- **Initiate:** create and reconcile an apply-ready plan; stop before execution.
- **Execute:** finish all implementation, documentation, validation, evidence,
  and approved corrections; stop before independent review.
- **Review:** assess requirements, implementation, documentation, simplicity,
  evidence, and acceptance; record findings; do not edit implementation.
- **Complete:** require passing review and acceptance, sync specs, archive,
  update roadmap state, and record the outcome; stop before the next item.
- **Project docs:** map, plan, update, review, complete, or record decisions
  within the current action's inherited authority.
- **Improvement capture:** diagnose observed learning and route it to the
  current change, project knowledge/issue/roadmap, kit source, upstream
  OpenSpec, agent guidance, or environment.

Every handoff explicitly states whether control returns because the authorized
action is complete, approval is required, or a genuine blocker prevents
progress. Finishing an intermediate task is not a pause condition.

### Documentation integration

The documentation action supports plan, update, review, complete, map,
decision, and focused sweep modes. Internal use inherits the active governed
action and creates no extra approval gate. Kit rules and human kit guides stay
under `.openspec-kit/`; project-specific commands, architecture, conventions,
and maps remain project-owned.

### Scoped Git checkpoints and worktrees

At action start, inspect branch, commit, staged/unstaged/untracked state and
declare exact write paths. At finish, review every changed path, run relevant
validation and `git diff --check`, stage only explicitly authorized paths,
inspect the staged names and diff, and keep unrelated work unstaged. Commit
only with explicit authority.

Worktrees are optional owner-approved isolation, with an explicit branch,
starting commit, location, integration method, and cleanup plan. They do not
replace diff inspection. Consumer installation evidence uses an independent
repository or clone, not a linked source-repository worktree.

### Skill surface and complexity budget

V1 deliberately has nine distributed skills: five primary actions
(`roadmap-develop`, initiate, execute, review, complete), one corrective action
(`change-update`), and three supporting actions (`project-docs`,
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
- Installation and upgrade are proved on one owner-selected existing project
  containing real work, code, documentation, CI, instructions, and OpenSpec
  state.
- The same real project carries recorded installation provenance into upgrade.
- Improvement capture starts with a problem actually observed during earlier
  implementation, installation, upgrade, or use.

Purpose-built acceptance repositories are rejected as primary proof.

## Strategic sequence rationale

The active roadmap contains six remaining changes.

### Planning before delivery

Planning actions come first because every later self-hosted change needs a
trustworthy route from roadmap intent to one apply-ready plan. Delivery actions
follow because planning has standalone value, while full self-hosting requires
execution, review, acceptance, completion, and roadmap status transition.

The first planning change uses one narrow bootstrap exception:
`change-initiate` cannot honestly initiate its successor while its own OpenSpec
change remains active. Upstream OpenSpec may complete and archive that one
change, after which the new skill must initiate the real delivery-actions
change. The planning item remains Active until that operational proof succeeds.

### Documentation before distribution

Project documentation integration precedes installation so the distributed kit
contains a lifecycle that already knows how to preserve durable project
knowledge. It remains a separate change because it has independently usable
value and would add a third major concern to planning or delivery.

### Installation before upgrade

Installation creates the provenance and real target state needed to prove
upgrade. Separating them keeps the safety decisions, rollback, and acceptance
honest while allowing one narrow sync helper.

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

A bounded legacy bridge becomes eligible only when a real former adopter
provides a concrete source state, target state, and acceptance environment.
Runtime and platform decisions are revisited when implementation-time primary
evidence changes. Other useful out-of-objective ideas require explicit owner
approval before they are preserved.

## Bootstrap evidence and lessons

### What bootstrap established

The bootstrap used upstream OpenSpec to create one bounded change:
`establish-governance-core`. It established:

- the two-entry distribution boundary;
- canonical governance and six standards;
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
- project documentation maintained through the lifecycle;
- installation into an owner-selected existing project from an exact source
  commit;
- exact-commit upgrade preserving project-owned governance, roadmap, code,
  documentation, and CI;
- one real improvement routed through issue, roadmap decision, delivery, and
  upgrade; and
- no rejected controller, compatibility, migration, fixture, or hidden-state
  machinery added merely for ceremony.

## Evidence sources and limitations

### Repository evidence

- Current governance, standards, skill, templates, and OpenSpec artifacts in
  this repository.
- Active roadmap and bootstrap acceptance observations.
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
- a real former adopter supplies evidence that earns a bounded legacy bridge;
- implementation-time OpenSpec, Codex, Node, platform, or security evidence
  changes a decision;
- `project-docs` cannot demonstrate independent value;
- support briefs become ceremonial, duplicated, hidden, or too rigid;
- a canary is mistaken for primary real-use proof;
- installed ownership boundaries prove ambiguous in a real project; or
- completed-change evidence materially changes the minimum viable sequence.

Revisions should update this same brief and roadmap while the objective remains
active. Git preserves their history; numbered ordinary-update copies are not
needed.
