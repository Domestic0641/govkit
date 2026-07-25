# OpenSpec Governance Kit — Rebuild Brief v4

## Status

This document supersedes the earlier rebuild briefs. It incorporates the clarified roadmap purpose, a single-repository self-hosting model, durable cross-session context, review findings stored in the active change, planning update as a bounded corrective mechanism rather than a standing lifecycle state, source-driven one-prompt installation, current OpenSpec `explore` / `propose` / `update` behavior, a highly opinionated engineering and evidence standard, one-active-change governance, and explicit run-to-completion rules for agents.

---

## 1. Product definition

The OpenSpec Governance Kit is a lightweight, opinionated governance layer for AI-assisted coding projects.

Its core purpose is to help a human and an agent:

1. identify one longer-term functional objective;
2. research the objective and make architectural and sequencing decisions;
3. form the minimum viable sequence of bounded changes likely to reach it;
4. deliver one change at a time through separately approved initiation, execution, review, and completion phases, using a bounded approved planning update only when the live plan must be corrected;
5. keep documentation, testing evidence, human acceptance, lessons, and Git checkpoints aligned;
6. learn from real implementation and revise the roadmap rather than blindly following an obsolete plan;
7. install and upgrade the kit in real projects without taking ownership of those projects.

### Governing product maxim

> The roadmap is the evolving strategy. OpenSpec is the durable living plan for one bounded change. Real use is the proof. Chat context is temporary. The human controls every transition between primary governed phases and approves every material plan revision.

### The product is not

- a package manager for arbitrary project files;
- a release publication system;
- a generic migration language;
- a testing framework;
- a compatibility matrix for every coding agent;
- a custom replacement for upstream OpenSpec;
- a portfolio-management database;
- a reason to create artifacts for quick answers or tiny direct edits;
- a license for an agent to build speculative abstractions, exhaustive fixtures, or infrastructure that has not earned its complexity.

---

## 2. One repository, two unmistakable surfaces

Use one editable source repository. Do not maintain a separate hand-edited maintenance repository and vanilla repository.

The source repository is self-hosting: it uses the same distributable skills and standards that it ships to other projects. The boundary is explicit and include-only.

### Recommended layout

```text
openspec-governance-kit/
├── .agents/skills/                         # DISTRIBUTABLE: approved skill names only
│   ├── roadmap-develop/
│   ├── change-initiate/
│   ├── change-update/
│   ├── change-execute/
│   ├── change-review/
│   ├── change-complete/
│   ├── project-docs/
│   ├── toolkit-sync/
│   └── improvement-capture/
│
├── .openspec-kit/                         # DISTRIBUTABLE: reserved kit namespace
│   ├── GOVERNANCE.md
│   ├── distribution.txt
│   ├── standards/
│   │   ├── engineering.md
│   │   ├── change-sizing.md
│   │   ├── coding.md
│   │   ├── testing-and-evidence.md
│   │   ├── documentation.md
│   │   └── research-and-decisions.md
│   ├── templates/
│   │   ├── agents-block.md
│   │   ├── roadmap.md
│   │   ├── future-ideas.md
│   │   └── acceptance-journey.md
│   ├── runtime/
│   │   ├── package.json
│   │   └── package-lock.json
│   └── bin/
│       ├── phase-control.mjs
│       └── toolkit-sync.mjs
│
├── openspec/                               # MAINTENANCE ONLY: kit's own specs/changes
├── roadmaps/                               # MAINTENANCE ONLY: kit's own live roadmap
├── maintenance/                            # MAINTENANCE ONLY
│   ├── DISTRIBUTION.md
│   ├── acceptance/
│   ├── decisions/
│   └── canary-register.md
├── AGENTS.md                               # MAINTENANCE ONLY source-repo instructions
├── README.md                               # MAINTENANCE ONLY source-repo orientation
└── .github/                                # MAINTENANCE ONLY source-repo issues/CI
```

### The boundary rule

The complete reusable payload is defined by `.openspec-kit/distribution.txt`.

It may include only:

```text
.agents/skills/roadmap-develop/
.agents/skills/change-initiate/
.agents/skills/change-update/
.agents/skills/change-execute/
.agents/skills/change-review/
.agents/skills/change-complete/
.agents/skills/project-docs/
.agents/skills/toolkit-sync/
.agents/skills/improvement-capture/
.openspec-kit/
```

Everything else in the repository is maintenance work and is never copied to a consumer.

This means:

- the kit's own `openspec/changes/` never leaks into a project;
- the kit's own accepted specs never become the consumer's product specs;
- the kit's own roadmap never becomes the consumer's roadmap;
- maintenance acceptance notes, issue templates, decisions, and CI never become consumer files;
- no ownership-class inference is required;
- a human can audit the complete payload by reading one short file.

### Boundary enforcement

The single `toolkit-sync.mjs` helper SHALL:

- read only the include list;
- refuse a listed path outside `.agents/skills/` or `.openspec-kit/`;
- never recursively copy the repository root;
- print the full payload in plan output;
- support a source audit mode that reports missing listed paths and unexpected skill directories;
- prove installation into an empty canary does not contain source-repo `openspec/`, `roadmaps/`, `maintenance/`, root README, or root AGENTS content.

This is a narrow deterministic check, not a generalized release-validation framework.


### Codex skill-location rule

The distributable custom skills use `.agents/skills/<skill>/SKILL.md`, the current repository-scoped Codex skill convention.

Upstream OpenSpec may temporarily generate bootstrap skills under its own tool-specific path. The bootstrap runbook must verify that Codex actually discovers those generated OpenSpec skills. Any temporary compatibility bridge belongs to bootstrap state, is ignored by Git, and is removed once the custom self-hosting workflow no longer depends on it. Do not maintain duplicate permanent custom skill trees.

### Self-hosting

The source repository uses the canonical distributable files directly at their target paths. It does not keep a second installed copy.

- Root `.agents/skills/` provides the skills used to maintain the kit.
- Root `.openspec-kit/` provides the standards and helpers used to maintain the kit.
- Root `openspec/` is the maintenance project's own OpenSpec state.
- Root `roadmaps/` is the maintenance project's own project-owned roadmap.

The source repo therefore demonstrates that the kit can govern itself without blurring what is shipped.

### Optional generated template

Do not create a second template repository in v1.

The `toolkit-sync install` action is the seed mechanism. It can initialize an empty project and can integrate into an existing one.

A generated GitHub template may be added later only when:

- at least two real projects have installed successfully;
- at least one real project has upgraded successfully;
- one-click template creation is still demonstrably useful.

If added, it is generated from `distribution.txt`, marked `GENERATED — DO NOT EDIT`, and never becomes a source of truth.

---

## 3. Bootstrap sequence

The repository initially cannot use skills that have not yet been built. Bootstrap it with upstream OpenSpec, then switch to self-hosting.

### Bootstrap phase 0 — create the source repository

Create:

- a concise README explaining the two surfaces;
- a temporary `BOOTSTRAP.md` containing the governing product intent and non-goals;
- root `openspec/` initialized with a reviewed exact OpenSpec version;
- a minimal root `AGENTS.md` stating that upstream OpenSpec controls bootstrap work.

### Bootstrap phase 1 — explore before proposing

Use upstream OpenSpec Explore to inspect the old repositories and shape the first change.

The exploration should answer:

- What is the smallest self-hosting core?
- Which old ideas are worth preserving?
- What must explicitly not be rebuilt?
- What is the minimum real acceptance journey?
- What would cause the first change to be split?

### Bootstrap phase 2 — first upstream OpenSpec change

Create one bounded change, recommended name:

```text
establish-governance-core
```

It delivers only:

- the distribution boundary;
- canonical governance contract;
- opinionated standards;
- `roadmap-develop`;
- `phase-control.mjs`;
- one real roadmap bootstrap journey;
- the initial live roadmap for the remaining work.

It does not deliver the four change wrappers, update wrapper, sync engine, runtime isolation, or feedback loop.

Use upstream `/opsx:propose` only if exploration has already removed material ambiguity. Otherwise use `/opsx:new` and repeated `/opsx:continue` while reviewing each artifact internally.

### Bootstrap phase 3 — manual upstream execution/review/archive

Implement and validate the first change using upstream OpenSpec. The owner observes the real journey and accepts it.

After archive, invoke the newly built `roadmap-develop`. From that point forward, the repository uses its own governance kit to build itself.

---

## 4. Runtime isolation

Each consumer receives a small private OpenSpec runtime under `.openspec-kit/runtime/`.

### What is isolated

- an exact reviewed `@fission-ai/openspec` package version;
- its package lock;
- its local `node_modules`, which is ignored;
- invocation through the package's JavaScript entry point.

### What is not bundled

- Node itself;
- the consumer project's language runtime;
- the consumer project's package files;
- a global OpenSpec profile;
- product dependencies.

### User experience

Installation runs the equivalent of:

```text
npm ci --prefix .openspec-kit/runtime
```

once per project, and again only when the pinned OpenSpec dependency changes.

The wrappers invoke the project-local runtime. A Python, Rust, Go, documentation, or mixed project does not need to add OpenSpec to its root package files or install OpenSpec globally for every use.

The exact supported OpenSpec version is reviewed at implementation time and pinned. Upstream dependency upgrades are bounded maintenance changes, not invisible toolkit-sync side effects.

---

## 5. Single-prompt, source-driven installation and upgrade

A target project must not need a working copy of the toolkit before it can install or upgrade the toolkit.

The user-facing trigger is one prompt issued while Codex is opened on the target repository:

```text
Clone the latest approved OpenSpec Governance Kit installer into a temporary
location, resolve and report the exact source commit, run that incoming
installer against this repository in assessment mode, show me the complete
installation or migration plan, and do not apply it until I approve.
Do not use any toolkit installer already present in this target as the source
of installation logic.
```

After approval, the same incoming installer may apply, validate, record provenance, create one local scoped commit, and stop.

### Source resolution

The installer resolves:

1. the latest stable release when stable releases exist;
2. otherwise the current default-branch head during pre-v1 development;
3. an explicitly named tag or commit when the owner supplies one.

Even when the user asks for “latest,” the installer records and operates against one immutable resolved commit SHA. Assessment and apply must use the same SHA.

### Execution model

```text
target repository
    │
    ├── user gives one bootstrap/install/upgrade prompt
    │
    ▼
Codex clones source toolkit into a temporary clean checkout
    │
    ├── resolves exact source commit
    ├── reads that commit's installer contract
    ▼
incoming toolkit-sync.mjs --target <target>
    │
    ├── assess
    ├── produce complete plan
    ├── wait for owner approval
    ├── apply
    ├── validate
    ├── record source commit
    └── create one local scoped commit
```

### Why the incoming source engine runs

A new project has no toolkit. A legacy project may have an incompatible layout. A damaged project may have a broken sync helper. An older target cannot be expected to understand a newer payload.

Therefore:

- the target's installed helper is never required to bootstrap;
- the incoming source commit's helper performs assessment and apply;
- the target's old helper is merely one surface being assessed;
- no target copy is trusted to interpret a future toolkit format;
- a failed or absent target installation does not block recovery.

### Source-repository use

During kit development, the source repository invokes the same incoming installer against external canaries. It never copies its own canonical distributable files over themselves.

---

## 6. Governance assessment for existing projects

Existing repositories may already contain agent rules, coding standards, OpenSpec setup, roadmaps, custom skills, CI gates, or conflicting approval instructions.

`toolkit-sync assess` SHALL inspect before writing:

- `AGENTS.md` and `AGENTS.local.md`;
- existing `.agents/skills/` names;
- `docs/agents*`, `docs/standards*`, and likely governance documents;
- `openspec/config.yaml`, active changes, and accepted specs;
- roadmap/project-planning surfaces;
- test commands and CI;
- commit/branch rules;
- existing documentation maps and architecture decisions.

It classifies each overlap:

- `compatible` — no action;
- `stronger local rule` — preserve and link from `AGENTS.local.md`;
- `duplicate` — select one canonical location and remove only with owner approval;
- `conflict` — present the exact competing rules and request one consolidated decision;
- `obsolete` — recommend removal, do not remove automatically;
- `unknown` — preserve and explain uncertainty.

Assessment produces a customized migration plan. It never rewrites project governance merely because the kit has a default.

The kit's hard safety invariants may be overridden only by an explicit owner decision recorded in project-owned guidance. Language conventions, commands, frameworks, and local style belong in project-owned overlays.

---

## 7. Opinionated standards surface

The old project failed partly because good ideas were scattered across skills, docs, validators, tests, and change artifacts. V4 defines each rule once and links to it.

### `.openspec-kit/GOVERNANCE.md`

Canonical rules for:

- approval scope;
- one active phase;
- one governed active change;
- no automatic transition;
- continuation obligation;
- stop conditions;
- local commit behavior;
- scope expansion;
- external and destructive actions;
- standardized handoff.

### `standards/engineering.md`

Rules for:

- minimum viable implementation;
- directness over indirection;
- no speculative generality;
- dependencies and configuration;
- module cohesion;
- complexity review triggers;
- removal of dead or redundant machinery;
- no architecture added only for testing.

### `standards/change-sizing.md`

Rules for:

- minimum viable sequence;
- one coherent outcome per change;
- combine versus split decisions;
- task and workstream warning thresholds;
- one-session execution feasibility;
- rollback and acceptance boundaries.

### `standards/coding.md`

Language-neutral defaults:

- follow existing project patterns;
- use clear names and small cohesive modules;
- document public behavior and non-obvious rationale;
- return actionable errors;
- avoid dead code and compatibility shims without a live consumer;
- do not add dependencies without a material benefit;
- use local project commands from `AGENTS.local.md` or project docs.

### `standards/testing-and-evidence.md`

Rules for:

- evidence ladder;
- acceptance journeys;
- human acceptance;
- real target environments;
- unit and fixture limits;
- no fake confidence;
- no testability distortion;
- evidence summaries.

### `standards/documentation.md`

Rules for:

- one canonical location;
- progressive disclosure;
- project map;
- same-change updates;
- stale content removal;
- concise evidence;
- no documentation created merely because a template has a slot.

### `standards/research-and-decisions.md`

Rules for:

- research before recommendation;
- facts versus assumptions;
- credible alternatives;
- architectural decision criteria;
- rejected options and revisit triggers;
- consolidated human questions;
- durable decision records only when useful.

### Project-specific overlays

Projects keep specific commands, frameworks, style, branch rules, and stricter policies in:

- `AGENTS.local.md`;
- existing project documentation;
- optional project-owned `docs/engineering/` or similar paths.

The kit files remain unmodified so upgrades stay understandable.

---

## 8. First principles that apply to the kit and every consumer project

These are hard defaults, not inspirational prose.

### 1. Minimum viable outcome

Build the smallest complete behavior that satisfies the intended outcome and acceptance journey.

### 2. Minimum viable sequence

Plan the fewest changes that can reach the objective while keeping each change coherent, independently reviewable, and genuinely provable.

### 3. One source of truth per concept

Do not duplicate policy, roadmap state, architecture decisions, or documentation. Link to the canonical source.

### 4. One governed active change

Do not initiate another governed change until the current one is completed, explicitly abandoned, or deliberately re-planned by the owner.

### 5. One primary governed phase per invocation

Roadmap development, initiation, execution, review, and completion are the primary owner-approved phases. A planning update is a bounded corrective mechanism, not a standing lifecycle state. It may run inside an already approved execution or review session only after the owner approves the exact proposed artifact revisions, or it may be invoked separately when a fresh session is preferable.

### 6. Continue within the approved action

Once invoked, the agent completes every in-scope step before handing back unless a documented stop condition is reached.

### 7. No speculative generality

No generic framework, plugin system, migration engine, compatibility layer, configuration key, or abstraction without a present concrete need and a credible second consumer.

### 8. Complexity must earn its keep

Any new dependency, shared abstraction, background process, persistent state, schema, generator, or cross-platform layer must solve a named current problem more simply than the alternatives.

### 9. Tests map to failures

Every automated test names the real failure it detects. No tests of exact prose, imagined package ecosystems, or abstractions created only to make mocking easier.

### 10. Real use is the proof

User-facing, workflow, integration, installer, migration, upgrade, data, and runtime behavior is not accepted solely because unit tests or fixtures pass.

### 11. Human acceptance is a requirement

Every nontrivial user-facing change has one to three minimal human acceptance statements and an identified person/environment that can observe them.

### 12. Learning changes the plan

Execution and review findings are routed into change updates, project improvements, toolkit improvements, or roadmap reconsideration. The agent does not hide learning to preserve an obsolete plan.

### 13. Safety is local and reversible

Automatic actions are scoped, local, inspectable, and reversible through ordinary Git. No automatic push, deploy, publish, reset, clean, checkout, or history rewrite.

### 14. Simplicity is reviewed explicitly

Review asks not only “does it work?” but also “is this the simplest maintainable solution that works?”

---

## 9. Complexity and manageability review triggers

These are warning triggers requiring explicit explanation, not metrics to game:

- more than ten substantive implementation tasks in one change;
- more than three major workstreams;
- more than one independent user outcome;
- more than one major irreversible architectural decision;
- more than one new runtime dependency;
- a new generic abstraction with only one consumer;
- a new persistent state or configuration surface;
- a skill longer than roughly 150 lines;
- a standards file longer than roughly 200 lines;
- a helper executable longer than roughly 300 lines;
- a new or heavily modified source file longer than roughly 400 lines without a cohesion rationale;
- test/fixture work materially larger or more complex than the behavior it protects;
- execution unlikely to finish in one uninterrupted governed execution action;
- acceptance requiring several unrelated journeys.

Crossing a trigger does not automatically reject a design. It requires the agent to present the simpler alternatives and obtain an explicit owner decision to retain the complexity.

---

## 10. Roadmap model

### Project-owned files

```text
roadmaps/
├── roadmap.md
├── future-ideas.md
├── support/
└── archive/
```

The kit ships templates only. Live roadmap files are project-owned and never upgraded by the kit.

### One active objective

V1 uses one active long-term objective at a time. Candidate later objectives live in `future-ideas.md`.

### Roadmap item rule

One roadmap item normally maps to one OpenSpec change.

One item is:

- one coherent functional outcome;
- one primary acceptance journey;
- one understandable reason for its sequence position;
- one coherent rollback/reconsideration boundary;
- small enough for one complete governed execution action.

It is not an implementation task list.

### Minimum viable sequence rule

Roadmap development SHALL:

- combine tightly coupled work that has the same outcome and acceptance journey;
- split independent outcomes, different rollback boundaries, or materially different architecture decisions;
- avoid separate changes for documentation, tests, and refactoring that are merely necessary parts of one outcome;
- avoid bundling a feature, generalized framework, migration platform, and future extensibility into one change;
- revisit the sequence after material learning rather than automatically starting the next item.

### Suggested item shape

```markdown
### install-toolkit-safely

- Status: Ready
- Outcome: An existing Git project can install the governance kit without losing project-owned work.
- Why now: The lifecycle cannot be adopted until installation is dependable.
- Depends on: `change-lifecycle-core`
- OpenSpec Change: `install-toolkit-safely`
- Primary Acceptance Journey: Install into a real non-Node canary, preserve its code, README, CI, and local instructions, then run one governed action.
- Human Acceptance: The owner confirms the plan was understandable, preserved the project, and the installed workflow works.
- Done Proof: Acceptance evidence and completion commit are recorded.
```

Allowed statuses:

- Proposed;
- Ready;
- Active;
- Done;
- Parked.

At most one item is Active.

---

## 11. `roadmap-develop`: research, architecture, and sequencing

`roadmap-develop` is not a formatting skill. It is the strategic planning action.

### It SHALL read

- current code and architecture;
- project map and durable documentation;
- accepted OpenSpec specs;
- active and recently completed changes;
- review findings and lessons;
- project issues and future ideas;
- constraints and external official sources when relevant;
- current acceptance evidence.

### Explore integration

For a new objective or material roadmap revision, `roadmap-develop` MUST use upstream OpenSpec Explore before editing roadmap files when any of these is true:

- the problem is understood but the solution is not;
- multiple credible architectures exist;
- sequencing depends on unknown code or system behavior;
- requirements are fuzzy;
- the apparent work may be significantly larger or smaller than expected;
- a decision is expensive or difficult to reverse.

It may skip formal Explore for clerical status/evidence updates or a plainly understood minor resequencing.

Explore is read-only and inherits the roadmap-development approval. It does not authorize a change proposal or implementation.

### Research protocol

1. Inspect available evidence before asking questions.
2. Separate facts, assumptions, open questions, and decisions.
3. Present two to four credible options when a real choice exists.
4. Compare options against explicit criteria: simplicity, outcome fit, reversibility, operating burden, evidence path, and sequencing.
5. Recommend one path and explain why.
6. Record rejected paths and what evidence would justify revisiting them.
7. Ask the human one consolidated set of material decisions only after research is exhausted.
8. Create durable support or decision docs only when future maintainers need them.

### What it may change

- active objective;
- objective done proof;
- Proposed and Ready items;
- item order and dependencies;
- item split/merge/refinement/parking;
- future ideas;
- durable architectural decisions;
- objective archive.

It does not initiate an OpenSpec change or rewrite an Active change.

---

## 12. Governed phase and corrective-update model

### Primary workflow

The user-facing lifecycle remains deliberately small:

1. `roadmap-develop`
2. `change-initiate`
3. `change-execute`
4. `change-review`
5. `change-complete`

Normal flow:

```text
roadmap-develop → change-initiate → change-execute → change-review → change-complete
```

### Bounded corrective mechanism

`change-update` exists only for same-intent planning reconciliation. It is not a new standing workflow state and it is not required in every lifecycle.

Typical correction loops are:

```text
change-execute
    └── approved plan correction
            └── continue change-execute
```

or:

```text
change-review
    └── approved plan correction
            └── stop
                    └── change-execute
                            └── change-review
```

Each primary phase invocation authorizes the whole named phase and its ordinary internal helper/OpenSpec/documentation operations. It authorizes no later primary phase.

A material plan revision inside execution or review requires a narrow additional approval: the agent must present the exact proposed artifact revisions and receive approval before applying them. This approval authorizes planning-artifact edits only; it does not authorize a new lifecycle phase.

### Session separation

Initiation, execution, review, and completion should normally occur in fresh Codex sessions or explicit invocations. A fresh session reduces anchoring and forces the agent to reconstruct state from durable repository artifacts.

Session separation is not context loss:

- durable artifacts are authoritative;
- current-session discussion is temporary supporting context;
- before a phase stops, all decision-relevant context must be persisted;
- a new session must be able to continue without the previous transcript.

A technical interruption may resume the same phase without a new phase approval when the phase, target change, roadmap item, baseline commit, and scope are unchanged.

### Single active work enforcement

`phase-control.mjs` maintains a transient, ignored session record:

```json
{
  "phase": "execute",
  "objective": "dependable-toolkit-installation",
  "roadmapItem": "install-toolkit-safely",
  "change": "install-toolkit-safely",
  "startedAt": "...",
  "baselineCommit": "...",
  "resumeFrom": "task 3.2"
}
```

It is a mutex and resume aid, not a lifecycle database.

Rules:

- refuse a second primary phase while one session record is active;
- allow same-phase resume only after inspecting durable state;
- require an explicit recovery summary before clearing a stale session;
- lifecycle state remains in OpenSpec, roadmap files, and Git;
- initiation refuses when another governed OpenSpec change is active;
- execute/review/complete require exactly one named target change;
- a standalone update requires exactly one target change and one approved durable update request;
- at most one roadmap item is Active.

---

## 13. Continuation obligation and legitimate stop conditions

### Continuation obligation

After a governed skill begins, the agent SHALL:

- create a complete internal phase checklist;
- continue through every in-scope task and validation step;
- make safe corrections for ordinary errors within scope;
- retry recoverable tool failures;
- treat progress messages as updates, not handoffs;
- never ask “continue?” between ordinary artifacts, tasks, or tests;
- never stop because a convenient batch or task group finished;
- never claim a phase is complete when work remains.

### The only legitimate stop classes

1. **Approval gate reached** — the action completed successfully and the next governed action is not authorized.
2. **Material decision required** — a human preference or tradeoff materially changes outcome, architecture, scope, or risk.
3. **Plan update required** — same intent, but existing change artifacts require a governed update before continuing.
4. **Roadmap revision required** — the roadmap item or objective is no longer correct.
5. **Safety or external authorization required** — deployment, publishing, pushing, destructive action, secrets, or other unapproved effect.
6. **Repository conflict** — unrelated dirty work, merge conflict, overlapping governance, or ambiguous file ownership.
7. **Environment blocker** — missing credentials, unavailable dependency/service, unsupported platform, or nonrecoverable tool failure.
8. **Validation or acceptance failure** — the phase cannot honestly pass without additional work outside its authority.
9. **User interruption** — the owner explicitly redirects or stops the work.

Context length, elapsed time, number of tasks, or ordinary difficulty are not stop conditions.

### Standard handoff

```text
Action: <roadmap-develop | initiate | update | execute | review | complete>
Target objective: <name | none>
Target roadmap item: <slug | standalone>
Target change: <name | none>
Status: completed | blocked | failed
Stop class: <one canonical class>
Reason stopped: <specific explanation>
Completed in this action: <concise summary>
Validation and evidence: <facts, not only test names>
Human acceptance: passed | pending | not applicable
Commit: <sha> | no changes to commit
Resume target: <exact phase/change/task or none>
Recommended next invocation: <skill and target>
Approval still required: <exact next action>
Residual risks: <concise list>
```

A successful action uses `Stop class: Approval gate reached`.

---

## 14. Adaptive change initiation

Current OpenSpec provides a fast proposal action and a deliberate scaffold/continue path. The wrapper chooses based on risk and ambiguity.

### Fast path — default for clear roadmap items

Use upstream `/opsx:propose` when:

- roadmap intent and done proof are clear;
- one obvious project pattern exists;
- architecture is low novelty or easily reversible;
- the item is comfortably within the change-size budget;
- acceptance can be stated concretely;
- no material owner preference is unresolved.

The wrapper then performs an internal planning quality review before committing. The owner reviews the complete generated plan and may provide feedback. Because initiation is the planning phase, the agent reconciles that feedback across the affected artifacts within the same initiation without requiring a separate update action.

### Deliberate path

Use `/opsx:explore`, then `/opsx:new` and repeated `/opsx:continue` within the same initiation action when:

- intent or requirements remain ambiguous;
- multiple credible architectures exist;
- security, data model, public API, migration, or operational decisions are expensive to reverse;
- external systems or unknown code behavior materially affect the design;
- the item approaches complexity triggers;
- human values or priorities determine the right solution.

The wrapper may inspect each artifact and continue automatically. It hands back only for a material decision, not after every artifact.

### Mandatory planning quality gate

Before initiation can pass:

- proposal matches the roadmap item exactly;
- one clear outcome exists;
- non-goals exclude speculative expansion;
- requirements are concrete and scenario-backed;
- design is the simplest credible approach;
- tasks map to requirements;
- primary acceptance journey and human acceptance are defined;
- testing is proportional and tied to failure modes;
- documentation impact is concise;
- the change can plausibly execute in one uninterrupted action;
- complexity triggers are either avoided or explicitly approved.

---

## 15. Roadmap trace in every change

A roadmap-driven change SHALL contain a concise trace, normally in the proposal:

```markdown
## Roadmap trace

- Objective: `dependable-toolkit-installation`
- Roadmap item: `install-toolkit-safely`
- Intended outcome: Existing projects can install safely.
- Primary acceptance journey: Real non-Node canary installation.
- Human acceptance: Owner confirms preservation and usability.
- Dependencies: `change-lifecycle-core`
- Non-goals: Generic package management, arbitrary file merging.
```

A standalone change records `Roadmap: None — change-driven`.

The trace is read by initiation, update, execution, review, and completion.

---

## 16. Durable context and bounded `change-update`

`change-update` is a planning-only corrective mechanism around upstream `/opsx:update`. It is not a fifth change phase and it is not a standing state.

### Authoritative input context

A change update gets its context primarily from durable repository artifacts:

1. active objective and linked roadmap item;
2. roadmap support material referenced by the item;
3. `proposal.md`;
4. delta specs;
5. `design.md`;
6. `tasks.md`, including execution evidence, review findings, approved revisions, and next governed action;
7. relevant accepted specs;
8. current implementation diff and phase commits;
9. project and kit standards.

Current-session discussion may help explain the issue, but it is not authoritative. Before an update begins, the agent must persist the decision-relevant context.

The update must never depend on:

- “as discussed above”;
- hidden reasoning;
- an unrecorded assistant recommendation;
- the previous chat transcript;
- agent memory.

### Durable review and update record

Use `tasks.md`; do not create a new state database or routine `review-update.md`.

Every initiated change includes:

```markdown
## Execution Evidence

- Not yet executed.

## Review Findings

- Not yet reviewed.

## Approved Plan Updates

- None.

## Next Governed Action

- `change-execute`
```

A review requiring plan correction records:

```markdown
## Review Findings

### Review cycle 1 — 2026-07-24

- Result: PLAN UPDATE REQUIRED
- Finding: The project-global configuration approach changes user-level state.
- Why the current plan is wrong: The acceptance journey requires project isolation.
- Proposed artifact revisions:
  - `design.md`: use project-local configuration.
  - runtime delta spec: prohibit user-level settings changes.
  - `tasks.md`: replace global setup tasks and add real target validation.
- Implementation impact: Existing implementation must be revised.
- Approval status: Pending.

## Next Governed Action

- Await owner decision on the proposed planning revisions.
```

After approval:

```markdown
## Approved Plan Updates

### Update 1 — 2026-07-24

- Source: Review cycle 1
- Approved revisions:
  - Use project-local configuration.
  - Update the runtime requirement.
  - Replace setup and validation tasks.
- Approval: Owner approved during review.
- Applied: Yes
- Implementation required: Yes

## Next Governed Action

- `change-execute`
```

The revised proposal/spec/design/tasks are the current authoritative plan. The review record preserves why the plan changed.

### Approval rule

During execution or review, the agent must not silently rewrite material planning artifacts.

It must first present one consolidated proposal:

```text
Finding:
<what is wrong and why>

Proposed planning revisions:
- proposal.md: <change or no change>
- specs: <change or no change>
- design.md: <change or no change>
- tasks.md: <add/remove/rewrite>
- acceptance/evidence: <change or no change>

Implementation edits are not included.
Approve these planning revisions?
```

Only the approved revision set may be applied. New material discovered during the update requires another concise approval or a stop.

### What update may modify

Update may reconcile every planning surface needed for coherence:

- `proposal.md`;
- delta specs;
- `design.md`;
- `tasks.md`, including adding, removing, splitting, reordering, or rewriting tasks;
- validation and evidence expectations;
- documentation-impact plan;
- primary acceptance journey;
- human acceptance criteria;
- roadmap trace, only for factual linkage that does not change the roadmap outcome.

### Same-session use

To preserve useful context and reduce ceremony:

- **During initiation:** planning feedback is reconciled directly; no update mechanism is needed.
- **During execution:** after approval, an embedded planning-only update may run and execution may continue in the same session when intent, roadmap outcome, risk, and scope remain bounded.
- **During review:** after approval, an embedded planning-only update may run in the same session, but review may not edit implementation. It ends by recommending `change-execute`.
- **Fresh session:** invoke `$change-update` when the prior phase ended, the update is substantial, or a clean context is preferable.

Whether embedded or standalone, the same durable context, approval, validation, and commit rules apply.

### Update versus execution versus roadmap revision

- **Plan correct; implementation wrong** → `change-execute`.
- **Same intent; planning artifacts wrong or incomplete** → approved `change-update`.
- **Plan and implementation both require correction** → approved update, then execution.
- **Fundamental intent or roadmap outcome changed** → `roadmap-develop`, usually followed by a new or reshaped change.
- **Scope exploded into independent work** → split through `roadmap-develop`; do not stretch update into a new project.

---

## 17. Change phase contracts

### `change-initiate`

Must derive intent from the roadmap and supporting documents when roadmap-driven.

It authorizes:

- fast or deliberate planning route;
- exploration when needed;
- creation of all apply-ready artifacts;
- roadmap trace;
- simplicity/non-goal review;
- testing/evidence plan;
- human acceptance criteria;
- documentation plan;
- mechanical roadmap link and Active status;
- reconciliation of owner feedback across planning artifacts;
- planning commit;
- stop before execution.

The normal clear-item path uses upstream propose to generate proposal, specs, design, and tasks in one action. The owner then reviews them and provides feedback as needed. The agent must revise affected artifacts coherently before initiation passes.

If the item is oversized or incoherent, initiation stops for `roadmap-develop`; it does not silently split the roadmap.

### `change-execute`

It authorizes:

- all in-scope implementation tasks;
- planned documentation updates;
- proportionate tests;
- real-world acceptance preparation or execution already inside scope;
- evidence and learning capture;
- execution commit;
- stop before review.

It continues until all tasks are complete or a legitimate blocker occurs.

When feedback or implementation learning requires a material plan revision:

1. persist the finding and proposed revision set in `tasks.md`;
2. present the exact revisions to the owner;
3. apply only after approval;
4. update proposal/spec/design/tasks/evidence as needed;
5. continue execution in the same session only when the same intent, roadmap outcome, and approved execution scope remain intact.

Otherwise stop with `Plan update required` or `Roadmap revision required`.

### `change-review`

It authorizes:

- upstream verify;
- roadmap trace and done-proof review;
- implementation correctness and coherence review;
- documentation audit;
- simplicity/complexity audit;
- testing-evidence audit;
- real-world and human acceptance audit;
- durable findings in `tasks.md`;
- one consolidated proposed revision set when planning is wrong;
- an approved embedded planning-only update;
- review commit when artifacts change;
- stop.

Review does not edit implementation.

Review outcomes:

1. `PASS` → recommend `change-complete`.
2. `IMPLEMENTATION FIXES` → record remediation tasks; recommend `change-execute`.
3. `PLAN UPDATE REQUIRED` → record proposed revisions and await owner approval.
4. `PLAN UPDATED — IMPLEMENTATION REQUIRED` → recommend `change-execute`.
5. `ROADMAP MISMATCH` → recommend `roadmap-develop`.
6. `ACCEPTANCE PENDING` → review remains blocked; not eligible for completion.

Every finding, remediation task, approved update, and next governed action must be durable before review stops.

### `change-complete`

It authorizes the complete normal transaction:

- final validation;
- documentation completion check;
- spec sync when needed;
- OpenSpec archive;
- linked roadmap item Done status;
- concise outcome, evidence, acceptance, lesson, and commit references;
- completion commit;
- stop before the next item or roadmap revision.

Completion requires a passing review and required human/real-world acceptance. It refuses when unresolved review findings or unchecked remediation tasks remain.

A pass handoff states the next existing Ready item but does not initiate it.

---

## 18. Engineering rules against runaway complexity

The wrappers and review process SHALL enforce:

### No abstraction without present value

Do not create a framework, interface, adapter, plugin point, registry, schema, migration system, or configuration layer for hypothetical future uses.

### No testability distortion

Do not alter a good production design merely to make it easier to mock. Introduce seams only when they improve production cohesion, substitutability, or operational safety independently of tests.

### No fixture theatre

A fixture must name the real environment or failure it represents. Do not build a miniature fake package ecosystem when one real canary run would provide stronger evidence.

### No policy duplication

Skills link to standards. Tests do not enforce exact policy sentences across many files.

### No hidden feature growth

“While we are here” work is rejected unless it is necessary to meet the approved outcome.

### No completion by checkbox alone

Tasks are not done until implementation and evidence exist. An item is not Done until its primary acceptance journey and required human acceptance pass.

### No permanent machinery for a one-time bridge

Legacy migration is one explicit bounded change and code path. It does not become a general migration framework.

### Delete complexity when evidence disproves its value

Review may require removal of unnecessary helpers, layers, tests, fixtures, docs, or configuration before completion.

---

## 19. Testing and evidence model for all projects

### Evidence ladder

1. **Inspection evidence** — static checks, diff review, lint, type checks.
2. **Deterministic evidence** — focused unit or property checks for pure logic.
3. **Integrated evidence** — actual components working together in a local target environment.
4. **Representative evidence** — canary, staging, real repository, representative data, or actual workflow.
5. **Human/production evidence** — a person or production observer confirms the intended behavior in its real operating context.

Lower levels support higher levels; they do not substitute for them when the behavior depends on integration or human workflow.

### Minimum evidence by change type

- Documentation-only: human review plus relevant link/format checks.
- Pure deterministic logic: focused automated check plus a real caller or integration when public behavior changed.
- CLI, installer, upgrader, agent workflow: actual invocation in a real repository and human observation.
- UI/user workflow: representative environment plus human acceptance.
- Data/integration/runtime behavior: representative real data/service/canary evidence; production observation where the risk requires it.
- Deployment/release behavior: actual target deployment/release evidence, separately authorized.

### Acceptance journey

Every nontrivial roadmap item/change has one primary journey:

```markdown
## Primary acceptance journey

- Actor: Project owner
- Environment: Real Python canary repository
- Starting state: Existing code, README, CI, and AGENTS.local.md
- Action: Install kit, initiate one roadmap item, and run its planned smoke action
- Expected observable result: Existing project files remain unchanged; skills work; agent stops at the approval gate
- Human acceptance: Owner confirms the installation was understandable and usable
```

Keep it short. Add extra journeys only for critical safety/failure behavior.

### Human acceptance

Human acceptance criteria are defined during initiation, kept to one to three observable statements, and evaluated during review.

If required human acceptance is not available, review reports `ACCEPTANCE PENDING`. Completion does not proceed merely because automated checks passed.

### Automated test rules

- Every test names a real failure mode.
- Start with the primary real journey before expanding fixture coverage.
- Unit-test deterministic logic only where it adds meaningful confidence.
- No exact prose tests.
- No coverage target.
- No test suite added solely because code exists.
- No exhaustive combinatorial matrix without observed risk.
- Add regression checks after real failures.
- Prefer default single-platform CI; add platform coverage for genuinely platform-sensitive code or real defects.
- Test code and fixtures must remain easier to understand than the behavior they protect, absent a documented high-risk exception.
- “All tests pass” is never the complete acceptance statement for integrated behavior.

---

## 20. Project and toolkit self-improvement

Every project using the kit learns through the same flow.

### Change learning section

During execution and review, use a concise section in an existing change artifact:

```markdown
## Learning and follow-ups

- Observation:
- Root cause or hypothesis:
- Immediate response:
- Project improvement candidate:
- Toolkit improvement candidate:
- Evidence still needed:
```

Create a separate lessons file only when the learning is substantial and durable.

### Completion routing

At completion:

- required same-intent correction remains inside the current change;
- project improvement not required now becomes a project issue or future roadmap idea;
- architectural learning becomes a project decision record when durable;
- toolkit improvement goes through `improvement-capture` to the kit source repository;
- upstream OpenSpec issue is classified separately;
- no observation is automatically promoted into a large change.

### `improvement-capture` skill

It diagnoses a problem and classifies the improvement target:

- current project;
- governance kit;
- upstream OpenSpec;
- agent misuse/unclear instruction;
- environment/tooling.

It records:

- observed behavior;
- expected behavior;
- reproduction;
- evidence;
- root-cause confidence;
- smallest improvement;
- what not to build;
- real acceptance journey.

Project improvements are saved in the project issue tracker or `future-ideas.md`. Kit improvements become issues in the source repo. Upstream candidates become a source-backed issue draft or explicit link.

### Roadmap learning input

`roadmap-develop` MUST inspect recent completed-change learning, open review findings, accepted issues, and actual acceptance evidence before confirming the next sequence.

---

## 21. Documentation integration

`project-docs` remains one phase-aware skill.

Modes:

- `plan` — initiation;
- `update` — execution;
- `review` — review;
- `complete` — completion;
- `map` — project orientation;
- `decision` — durable architecture decision;
- `sweep` — standalone documentation maintenance.

Roadmap development may invoke `map` and `decision` when research changes durable knowledge.

Internal invocations inherit the current governed approval and never create another gate.

The kit's standards, coding principles, testing rules, and workflow rules live under `.openspec-kit/`, not scattered under consumer `docs/agents/rules`. Project-specific instructions remain project-owned and are linked through `AGENTS.local.md`.

---

## 22. Phase control and Git commits

Use one helper, `phase-control.mjs`, for narrow mechanics:

### Start

- resolve Git root;
- refuse another active phase;
- record transient target/baseline;
- inspect unresolved conflicts and unsafe dirty state.

### Finish

- accept explicit changed path list from the wrapper;
- reject paths outside the Git root;
- run `git diff --check` on relevant paths;
- stage only explicit paths;
- commit locally if changes exist;
- print SHA or no-op;
- clear session record.

### Blocked stop

- record the canonical stop class and resume target;
- do not fabricate completion;
- retain or safely mark session state for same-target resume;
- never push, deploy, reset, clean, checkout, stash, or rewrite history.

The helper does not interpret OpenSpec status, roadmap semantics, testing policy, or approval. Skills own those decisions.

---

## 23. Revised skill surface and complexity budget

### Nine distributed skills: five primary, one corrective, three supporting

1. `roadmap-develop` — primary
2. `change-initiate` — primary
3. `change-execute` — primary
4. `change-review` — primary
5. `change-complete` — primary
6. `change-update` — secondary corrective mechanism
7. `project-docs` — supporting
8. `toolkit-sync` — supporting
9. `improvement-capture` — supporting

No maintenance-only skill is required initially. Source-repo triage is handled by `roadmap-develop`, issue labels, and maintenance instructions.

### Two helper executables

1. `phase-control.mjs`
2. `toolkit-sync.mjs`

### Hard v1 exclusions

- no custom OpenSpec schema;
- no generic migration engine;
- no compatibility matrix;
- no release/tag automation;
- no multi-agent abstraction;
- no roadmap database;
- no numeric roadmap ID system;
- no percentage completion or estimation framework;
- no text-regression tests for policy wording;
- no fixture ecosystem that simulates a package manager;
- no automatic next action;
- no separate generated template source of truth.

---

## 24. Build sequence

### Bootstrap change 1 — `establish-governance-core`

Deliver:

- explicit distribution boundary;
- governance contract;
- standards surface;
- roadmap templates;
- `roadmap-develop` with Explore integration;
- `phase-control.mjs`;
- one real roadmap bootstrap journey;
- initial roadmap for remaining changes.

### Change 2 — `add-change-planning-actions`

Deliver:

- `change-initiate`;
- the secondary `change-update` mechanism;
- durable update requests and approval records in `tasks.md`;
- adaptive propose versus deliberate planning;
- roadmap trace;
- planning quality/size gate;
- planning commit and stop behavior.

### Change 3 — `add-change-delivery-actions`

Deliver:

- `change-execute`;
- `change-review`;
- `change-complete`;
- run-to-completion behavior;
- durable review findings and remediation tasks;
- approved same-session review-to-plan reconciliation without implementation;
- review routing;
- human acceptance blocking;
- mechanical roadmap Active/Done updates;
- one complete real item lifecycle.

### Change 4 — `add-project-docs-integration`

Deliver:

- project-docs modes;
- project map and decision routing;
- lifecycle integration;
- documentation acceptance journey.

This may be combined with Change 2 or 3 only if the task/complexity gate remains comfortably within budget.

### Change 5 — `add-toolkit-sync`

Deliver:

- assess/install/upgrade routes;
- single-prompt clone-and-bootstrap trigger;
- incoming source engine plan/apply;
- exact commit provenance;
- AGENTS managed block;
- runtime isolation;
- existing non-Node project journey;
- real upgrade journey.

### Change 6 — `add-legacy-bridge`

Deliver one narrow old-kit migration route validated against a real former adopter. No generic migration language.

### Change 7 — `add-improvement-capture`

Deliver project/kit/upstream classification and one issue-to-roadmap-to-upgrade journey.

Roadmap development may merge or split these items if evidence supports a simpler sequence, but it must explain the decision.

---

## 25. V1 definition of done

V1 is complete only when the owner has observed and accepted:

- one new objective researched and sequenced through `roadmap-develop`;
- one material roadmap revision after real learning;
- one roadmap item planned through initiation;
- one review finding persisted durably and reconstructed in a fresh session;
- one owner-approved mid-change plan update that modifies tasks as well as any affected proposal/spec/design artifacts;
- one uninterrupted execution action that does not stop arbitrarily;
- one review that routes findings correctly;
- one human acceptance block and later pass;
- one completion that syncs/archives and updates the roadmap without starting the next item;
- one empty project installed from a single source-clone prompt with no pre-existing toolkit;
- one legacy or broken-toolkit project assessed using the incoming source installer;
- one existing non-Node project governance assessment and installation;
- one exact-commit upgrade preserving project-owned governance and roadmap files;
- one project improvement and one toolkit improvement captured from real work;
- a source repository where the distributable boundary is obvious without reading implementation code;
- a test surface small enough for the owner to understand.

---

## 26. Master Codex instruction

```text
Rebuild the OpenSpec Governance Kit as a self-hosting, single-repository,
lightweight governance framework.

Repository boundary:
- Only the approved .agents/skills directories and .openspec-kit/** are
  distributable. Use the current Codex repository skill standard; do not create
  a second custom-skill source under .codex/skills.
- Root openspec/, roadmaps/, maintenance/, README, AGENTS, and .github are the
  kit's own maintenance project and must never be copied to consumers.
- .openspec-kit/distribution.txt is an include-only human-auditable payload.
- Do not build ownership classes, per-file hash databases, release manifests,
  compatibility matrices, generic migrations, or a second vanilla repository.

Core governance:
- One active objective, one Active roadmap item, one governed active OpenSpec
  change, and one governed phase at a time.
- The primary governed phases are roadmap-develop, change-initiate,
  change-execute, change-review, and change-complete.
- change-update is a bounded planning-only corrective mechanism, not a standing
  lifecycle state.
- One invocation authorizes all documented substeps of its primary phase, including
  internal OpenSpec/documentation helpers, validation, and one local scoped Git
  commit.
- It authorizes no next action.
- Within an action, continue until complete or a canonical stop condition.
  Never stop after an arbitrary subset of artifacts or tasks.

Planning:
- roadmap-develop is strategic research, architecture, and sequencing, not file
  formatting.
- Use upstream opsx:explore for new objectives and material uncertain revisions.
- Plan the minimum viable sequence: the fewest coherent changes that can reach
  the objective while each remains independently reviewable and provable.
- One change equals one coherent outcome, one primary acceptance journey, and
  one rollback/reconsideration boundary.
- change-initiate derives intent and done proof from the roadmap.
- Use opsx:propose by default for clear bounded work; use explore plus
  new/continue when architecture, scope, or acceptance is materially uncertain.
- Store execution evidence, review findings, proposed revisions, approvals,
  remediation tasks, and the next governed action durably in tasks.md.
- Material plan revisions during execution or review require owner approval of
  the exact proposed artifact changes. After approval, the planning-only update
  may run in the same session to preserve context.
- Review may update planning artifacts after approval but never implementation.
- A fresh-session change-update reads durable artifacts and must not depend on
  prior chat context.

Engineering standards:
- Build the minimum viable complete solution.
- No speculative abstractions, frameworks, configuration, dependencies,
  migrations, compatibility layers, or generic tooling.
- Do not introduce production complexity solely for testability.
- Every test names a real failure mode.
- Unit tests and fixtures never substitute for integrated real use.
- Every nontrivial user-facing change has a short primary acceptance journey and
  one to three human acceptance statements.
- Completion is blocked when required real-world or human acceptance is pending.
- Review must ask whether unnecessary complexity can be removed.

Learning:
- Execution and review capture concise lessons and follow-ups.
- Project improvements route to project issues/future ideas.
- Toolkit improvements route through improvement-capture to source-repo issues.
- roadmap-develop reads recent lessons and evidence before confirming sequence.

Runtime and sync:
- Keep an exact OpenSpec runtime under .openspec-kit/runtime; do not modify the
  product's root package files or require a global OpenSpec install.
- A user may trigger install or upgrade from the target with one prompt that
  clones the latest approved source installer, resolves an exact commit, assesses
  the target, and waits for plan approval.
- New, legacy, and broken targets do not need a working installed toolkit.
- Upgrades run the incoming exact source commit's sync engine against the target.
- toolkit-sync first assesses existing governance and reports compatible,
  stronger-local, duplicate, conflict, obsolete, and unknown surfaces.
- Never overwrite project-owned code, docs, roadmap, OpenSpec artifacts, local
  agent rules, CI, or package files.

Hard limits:
- Nine distributed custom skills.
- Two helper executables.
- Roughly ten substantive tasks per change before explicit owner size review.
- No exact prose tests, coverage target, roadmap database, estimation framework,
  automatic next-item execution, release automation, generic migration
  framework, or multi-agent support in v1.
```

---

## 27. First Codex prompt

```text
Use this v4 brief as the controlling product specification.

Bootstrap with upstream OpenSpec. First use opsx:explore to inspect the two old
repositories and shape the smallest self-hosting core. Then initiate only the
`establish-governance-core` change.

The change may deliver only:
- the explicit single-repo maintenance/distribution boundary;
- current Codex repo-scoped skills under .agents/skills;
- .openspec-kit/distribution.txt;
- the canonical governance contract;
- concise engineering, sizing, coding, testing/evidence, documentation, and
  research/decision standards;
- roadmap templates;
- roadmap-develop with required Explore integration for material planning;
- phase-control.mjs for one-phase mutex, scoped local commit, and canonical stop
  reporting;
- one real roadmap bootstrap journey;
- an initial project-owned roadmap sequencing the remaining kit work.

The change must include:
- explicit non-goals and What we will not build;
- a primary acceptance journey and human acceptance criteria;
- the minimum viable sequence/change-sizing rules;
- run-to-completion and canonical stop conditions;
- a task list of ten substantive items or fewer.

Do not implement change-initiate, the change-update corrective mechanism, execute, review, complete,
project-docs, toolkit-sync, runtime isolation, legacy migration, feedback,
release automation, custom schemas, compatibility layers, ownership classes,
or a second repository in this change.

Create all apply-ready planning artifacts, review them against the v4 standards,
commit the initiation action, and stop for explicit execution approval.
```

---

## 28. Step-by-step Codex bootstrap runbook

This runbook creates the new source repository and reaches the first self-hosted `roadmap-develop` action. It deliberately uses upstream OpenSpec only until the governance core exists.

### Stage A — prerequisites

Confirm:

```bash
git --version
node --version
npm --version
codex --version
```

Requirements:

- Git is available;
- Node satisfies the current OpenSpec minimum;
- Codex can open and edit a local Git repository;
- the two old repositories are accessible for read-only reference;
- the v4 brief is available locally.

From the repository, start Codex and inspect:

```text
/status
/permissions
```

Use permissions that allow file edits, local Git commands, package installation, and cloning the named reference repositories, while keeping push, publication, deployment, destructive Git, and external side effects approval-gated.

### Stage B — create the empty source repository

Create a new empty GitHub repository, recommended name:

```text
openspec-governance-kit
```

Clone it and create the first local structure:

```bash
git clone <NEW_REPOSITORY_URL>
cd openspec-governance-kit
mkdir -p docs
```

Copy this v4 brief to:

```text
docs/openspec-governance-kit-rebuild-brief-v4.md
```

Create `.gitignore` with at least:

```gitignore
.bootstrap/
.openspec-kit/runtime/node_modules/
.openspec-kit/.phase-session.json
.codex-log/
```

Do not copy either old repository into the new repository.

### Stage C — create a minimal bootstrap instruction file

Create a minimal root `README.md`:

```markdown
# OpenSpec Governance Kit

This repository is the source and maintenance project for a self-hosting
governance toolkit.

During bootstrap, read:
- `docs/openspec-governance-kit-rebuild-brief-v4.md`
- `BOOTSTRAP.md`
- `AGENTS.md`

The permanent distributable/maintenance boundary will be created by the first
OpenSpec change.
```

Create root `AGENTS.md`:

```markdown
# Bootstrap instructions

The controlling product specification is:
`docs/openspec-governance-kit-rebuild-brief-v4.md`.

Until `establish-governance-core` is completed and archived:

- use upstream OpenSpec for planning, implementation, verification, and archive;
- build only one bounded bootstrap change;
- treat the two old repositories as read-only evidence, not source templates;
- do not copy their controller, manifest, inventory, lock, compatibility,
  migration, fixture, or prose-validation systems;
- continue through the current approved action until complete or a legitimate
  blocker;
- do not push, publish, deploy, reset, clean, checkout, stash, or rewrite
  history without explicit approval;
- persist all decision-relevant context in repository artifacts before ending a
  session;
- make local scoped commits only when explicitly requested during bootstrap.
```

Create `BOOTSTRAP.md`:

```markdown
# Bootstrap state

## Objective

Build the smallest self-hosting governance core defined by the v4 brief.

## Hard non-goals

- No second vanilla repository.
- No ownership-class system.
- No package-manager controller.
- No compatibility matrix.
- No generic migration system.
- No policy prose tests.
- No fixture ecosystem.
- No lifecycle database.
- No change wrappers beyond roadmap-develop in the first change.

## Reference repositories

- `Domestic0641/openspec-roadmap-kit-maintenance`
- `Domestic0641/openspec-roadmap-kit`

## Current bootstrap phase

Initial repository setup.
```

Commit this checkpoint:

```bash
git add README.md AGENTS.md BOOTSTRAP.md .gitignore docs/
git commit -m "chore: initialize governance kit bootstrap"
```

### Stage D — install and initialize upstream OpenSpec

Resolve the current OpenSpec version before installing it:

```bash
npm view @fission-ai/openspec version
```

Record the returned version in `BOOTSTRAP.md`, then install that exact version:

```bash
npm install -g @fission-ai/openspec@<RESOLVED_VERSION>
```

Initialize for Codex:

```bash
openspec init --tools codex
```

Enable the workflow set required for bootstrap—at minimum Explore, Propose, Apply, Update, Verify, Sync, and Archive. Use the current OpenSpec profile/config command and then:

```bash
openspec update
```

Commit the generated upstream bootstrap state separately:

```bash
git add openspec/ .codex/ .agents/ BOOTSTRAP.md
git commit -m "chore: initialize upstream openspec bootstrap"
```

Stage only paths that actually exist.

### Stage E — verify OpenSpec skill discovery

Restart Codex in the repository so it reloads `AGENTS.md` and skills.

In Codex:

```text
/skills
```

Confirm that the required OpenSpec skills are available.

Current Codex repository skills use `.agents/skills`; current OpenSpec may generate Codex-specific skills under `.codex/skills`. Do not guess that discovery works. Verify it.

If the generated OpenSpec skills are not visible:

1. stop before planning;
2. record the mismatch in `BOOTSTRAP.md`;
3. create the smallest temporary, ignored compatibility bridge needed for Codex to discover the upstream skills;
4. verify `/skills` again;
5. do not turn this bridge into the permanent toolkit architecture.

### Stage F — clone old repositories as ignored read-only references

Open a fresh Codex session and give this prompt:

```text
Read AGENTS.md, BOOTSTRAP.md, and the v4 rebuild brief first.

Create `.bootstrap/reference/`, ensure it remains ignored, and clone these two
repositories there for read-only analysis:

- https://github.com/Domestic0641/openspec-roadmap-kit-maintenance
- https://github.com/Domestic0641/openspec-roadmap-kit

Do not copy files from them into this repository. Report the resolved commit of
each reference checkout. Then inspect their architecture, skills, standards,
roadmap model, controller/sync machinery, tests, fixtures, and archived changes.

Do not propose or implement anything yet. Summarize:
1. concepts worth preserving;
2. machinery that caused runaway complexity;
3. testing patterns that produced false confidence;
4. the smallest plausible self-hosting core;
5. unresolved decisions that materially affect the first change.
```

Review the findings. Give feedback until the product boundary and first-change scope are clear.

Then tell Codex:

```text
Persist only the approved decision-relevant findings in BOOTSTRAP.md. Keep them
concise. Do not copy implementation details or create a general research archive.
Commit the approved bootstrap findings locally and stop.
```

### Stage G — run upstream Explore

Start a fresh Codex session.

Invoke the upstream OpenSpec Explore skill explicitly through `/skills` or `$` selection and provide:

```text
Explore how to deliver only the `establish-governance-core` bootstrap change
defined in the v4 brief.

Read the approved BOOTSTRAP.md findings and inspect the reference repos only as
needed. Determine:
- the exact distributable/maintenance boundary;
- the minimum standards files;
- the minimum roadmap model;
- the smallest useful roadmap-develop skill;
- the narrow responsibilities of phase-control.mjs;
- one real acceptance journey;
- what must be excluded;
- whether the proposed change can remain within ten substantive tasks.

Do not create a change or edit implementation. Surface material decisions for
my review.
```

Discuss the options. When decisions are settled:

```text
Update BOOTSTRAP.md with the approved architecture and scope decisions needed
to propose the first change. Do not include transcript-style notes.
```

### Stage H — propose the first change

Start a fresh Codex session.

Invoke upstream OpenSpec Propose for:

```text
establish-governance-core
```

Then provide this controlling instruction:

```text
Use the v4 brief and approved BOOTSTRAP.md as authoritative.

Generate all apply-ready planning artifacts for
`establish-governance-core`. This change may deliver only:

- the include-only maintenance/distribution boundary;
- repo-scoped custom skills under `.agents/skills`;
- `.openspec-kit/distribution.txt`;
- concise governance, engineering, change-sizing, coding,
  testing/evidence, documentation, and research/decision standards;
- roadmap templates;
- the `roadmap-develop` skill;
- `phase-control.mjs`;
- one real roadmap bootstrap acceptance journey;
- an initial project-owned roadmap for remaining toolkit work.

The plan must:
- contain one coherent outcome;
- define explicit non-goals;
- use ten or fewer substantive tasks;
- define real and human acceptance;
- reject the old package-manager/controller architecture;
- avoid change-initiate, change-update, execute, review, complete,
  project-docs, toolkit-sync, runtime isolation, legacy migration,
  feedback automation, release automation, custom schemas, and a
  second repository.

After generation, review proposal, specs, design, and tasks against the v4
brief. Reconcile inconsistencies. Do not implement.
```

### Stage I — review the generated plan

Review in this order:

1. `proposal.md` — right objective and no hidden expansion;
2. delta specs — concrete behavior and scenarios;
3. `design.md` — smallest credible architecture;
4. `tasks.md` — traceable, bounded, real evidence, and no fixture theatre.

Give feedback in the same initiation session. The agent should update all affected planning artifacts coherently.

Before approval, verify:

- the custom skill path is `.agents/skills`;
- the change contains no toolkit-sync implementation;
- the first acceptance journey actually invokes `roadmap-develop`;
- the test plan uses a real source repository journey rather than a synthetic ecosystem;
- the plan can execute in one governed action;
- `tasks.md` includes Execution Evidence, Review Findings, Approved Plan Updates, and Next Governed Action sections.

When satisfied:

```text
Stage only the first change's planning artifacts and any approved bootstrap
planning updates. Commit locally with:
`plan: establish governance core`
Then stop. Do not implement.
```

### Stage J — execute in a fresh Codex session

Start a new Codex session.

Prompt:

```text
Read AGENTS.md, the v4 brief, BOOTSTRAP.md, and every artifact in the active
`establish-governance-core` change.

Execute only that change using upstream OpenSpec Apply.

Continue through every approved task, documentation update, focused automated
check, and the planned real acceptance preparation. Do not stop after a subset
of tasks. Do not add abstractions, fixtures, validators, configuration, or
compatibility machinery beyond the approved plan.

When implementation learning makes a planning artifact materially inaccurate:
- persist the finding and exact proposed artifact revisions in tasks.md;
- ask me to approve those revisions;
- after approval, update the planning artifacts and continue only if the same
  intent and scope remain intact.

Do not review, archive, push, or begin another change.
```

At the end, inspect the diff and evidence. Commit the execution checkpoint locally.

### Stage K — review in a fresh Codex session

Start another Codex session.

Prompt:

```text
Review only `establish-governance-core`.

Read the roadmap trace, proposal, specs, design, tasks, implementation diff,
standards, execution evidence, and acceptance journey.

Use upstream Verify, then independently assess:
- correctness;
- coherence with the plan;
- simplicity and removable complexity;
- real evidence versus fixture confidence;
- human acceptance;
- documentation accuracy;
- whether the distributable boundary is obvious;
- whether roadmap-develop can be discovered and invoked by Codex.

Record every actionable finding durably in tasks.md. Add or revise remediation
tasks when needed.

If the plan is wrong, present one consolidated exact set of proposed revisions
to proposal/spec/design/tasks/evidence and wait for my approval. After approval,
you may update planning artifacts in this review session, but do not edit
implementation.

End with exactly one outcome:
PASS
IMPLEMENTATION FIXES
PLAN UPDATE REQUIRED
PLAN UPDATED — IMPLEMENTATION REQUIRED
ROADMAP MISMATCH
ACCEPTANCE PENDING
```

If fixes are required, use a new execution session. Re-run review after fixes.

### Stage L — perform the real human acceptance journey

The owner should personally observe:

1. Codex discovers `$roadmap-develop`;
2. the skill reads the brief/bootstrap context;
3. it proposes the minimum viable remaining sequence;
4. it creates or updates the project-owned roadmap only;
5. it does not initiate the next OpenSpec change;
6. it commits and stops at the approval gate;
7. the output is understandable without studying helper code.

Record acceptance facts in `tasks.md`. Do not record only “tests passed.”

### Stage M — complete and archive the bootstrap change

Once review is `PASS` and human acceptance is recorded:

1. run upstream sync/archive as required;
2. ensure the accepted specs are honest;
3. commit the archive/completion state;
4. update `BOOTSTRAP.md` to state that self-hosting is active;
5. do not begin the next roadmap item automatically.

### Stage N — switch to self-hosting

Restart Codex so it loads the new repo skill.

Invoke explicitly:

```text
$roadmap-develop
```

Prompt:

```text
Use the active objective and the v4 brief to reconsider the remaining build
sequence after the real bootstrap evidence.

Read the completed change, review findings, acceptance evidence, and approved
lessons. Produce the minimum viable sequence of bounded changes. Do not assume
the preliminary build order is still correct. Each item must have one coherent
outcome, one primary acceptance journey, and a clear reason for its sequence.

Update and commit the project-owned roadmap. Stop before change initiation.
```

The project is now bootstrapped.

---

## 29. Single-prompt consumer install trigger

Once `toolkit-sync` exists, the recommended user prompt from any target repository is:

```text
Install the latest approved OpenSpec Governance Kit into this repository.

Clone the source toolkit into a temporary clean location. Resolve and report
the exact stable release or source commit you will use. Run that incoming
commit's installer against this target; do not rely on any toolkit, installer,
or governance files already present here.

First perform a read-only assessment of:
- existing agent instructions and skills;
- OpenSpec state;
- roadmap/planning files;
- coding, testing, documentation, Git, and CI rules;
- legacy toolkit files;
- path and ownership conflicts.

Then show me one complete plan describing:
- files to add;
- managed files or blocks to update;
- conflicts and decisions required;
- project-owned files that will remain untouched;
- runtime and OpenSpec setup;
- validation and real acceptance journey;
- exact source provenance.

Do not apply the plan until I approve it.

After approval, apply only the approved plan, validate the installed skills and
runtime in this real repository, record the exact source commit, create one
local scoped commit, and stop. Do not push, deploy, publish, delete ambiguous
project files, or start a roadmap/change phase.
```

