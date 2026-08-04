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

The maintained
[`governance and review flowchart`](openspec-governance-kit-v1-flowchart.md)
is its visual companion. The diagram is explanatory: this brief and the
roadmap remain authoritative when a visual simplification omits detail.

Roadmap Develop findings, dispositions, validation, and episode history live
in the separate
[`roadmap review record`](openspec-governance-kit-v1-review.md). That
operational record is evidence, not part of this brief's strategic meaning.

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
- one visible governed frame preserved across a coherent owner conversation;
- automatic review of every completed roadmap, plan, and delivery mutation,
  with fresh independent first-result review and proportional bounded or
  renewed-independent review of later mutations;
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

The streamlined target establishes that governed frame once for a coherent
work thread and preserves it by default. Related questions, feedback,
directions, decisions, and authorized work receive a lightweight delta check.
Full requalification occurs only when the target or focus changes, lifecycle
position changes, approved-plan meaning may change materially, authority or
consequence expands, or repository drift makes the trusted checkpoint
unreliable. The frame remains visible in the main conversation and
reconstructable from durable artifacts; it is not a hidden state file.

The managed `AGENTS.md` block owns the always-loaded routing and footer
triggers. `.openspec-kit/GOVERNANCE.md` owns the exact shared state, authority,
continuation, stop, safety, and footer contracts. The operations and handoffs
standard owns support records, checkpoints, and detailed handoff procedure.
Skills own target qualification and ordered procedure; standards own reusable
classification; guides orient humans; specifications define behavior; and
project briefs such as this one preserve rationale rather than restating
operational instructions. All kit-owned operational skills and managed agent
instructions use concise, action-first point form so their procedures and gates
can be followed from top to bottom. Generated upstream OpenSpec skills remain
version-sensitive dependencies and are composed rather than directly rewritten.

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

## Streamlined governance and review architecture

### Why the architecture changes before installation

The V1 objective remains valuable, but the normal lifecycle is not yet clear
and streamlined enough to distribute confidently. The accepted kit has strong
safeguards, but recent self-hosted work exposed a structural usability problem:

- routing and state are distributed across Governance, standards, wrappers,
  the README, and the managed agent instructions;
- the current wording re-establishes state too frequently instead of
  preserving one understandable frame across a coherent work thread;
- feedback and direction share consequence analysis but have different
  mutation authority;
- “intent change” does not protect consequential design, tool, mechanism,
  structure, behavior, evidence, and rationale decisions when the high-level
  objective remains unchanged;
- direct Plan Review and post-execution Change Review assign finding response
  and correction ownership differently;
- Change Update combines too many conceptual responsibilities;
- independent plan review is embedded in Initiation while delivery review is a
  distinct action; and
- the owner must remember too many overlapping rules to predict what will
  happen.

Installing that baseline would either distribute a lifecycle already known to
need restructuring or force the first installed consumer to receive an
immediate architectural replacement through upgrade. The minimum safer route
is two bounded pre-installation changes with independent present value.

The standalone `add-independent-plan-critique` baseline is now accepted and
archived, and current strict OpenSpec validation passes. Its two owner-facing
human acceptances were waived, however. The repository can rely on the
structural review contracts as a starting point but cannot claim their
usability has been proved.

### Target owner experience

An owner should be able to remain in one main conversation and say, in ordinary
language:

> Govern this change through planning, Plan Review, execution, Change Review,
> acceptance, and completion. Surface only approvals, material design
> decisions, remediation choices, acceptance needs, and blockers that require
> me.

The system then:

- establishes the target and governed frame once;
- preserves the frame across related turns;
- qualifies every requested or automatic lifecycle transition;
- invokes a wrapper only when its target is eligible;
- keeps routine authorized work moving;
- isolates review of every new roadmap, first complete plan, and first
  completed delivery from its authoring context;
- reviews every later mutation over its changed and directly affected surfaces
  and starts a new isolated episode when the result is substantively recreated
  or cannot remain bounded;
- applies proportional rigor to every Plan Review, including an adversarial
  premise-review mode that may use read-only OpenSpec Explore;
- automatically routes bounded corrections when the presiding workflow's
  qualified authority already covers them;
- records durable facts, findings, decisions, evidence, and checkpoints; and
- keeps small questions, feedback, corrections, and mutations inline.

The governing maxim for the streamlined architecture is:

> Preserve one understandable governance context, use the smallest qualified
> workflow, independently review every first governed result, review every
> later mutation in proportion to its exact effects, and require owner approval
> before changing protected meaning or another authorized boundary.

### Goals

The streamlined core must:

1. Make `GOVERNANCE.md` the universal intake, authority, and transition router.
2. Establish one governed frame per coherent work thread and preserve it until
   a material requalification trigger occurs.
3. Reduce owner input to Question, Feedback, and Direction.
4. Define Approval, Decision, Phase request, Correction, and Sequence as
   contextual Direction subtypes.
5. Reject obviously ineligible wrapper requests at the Governance layer while
   preserving exact wrapper qualification.
6. Protect the complete settled meaning of an approved plan.
7. Apply one impact-reconciliation method to Feedback and Direction.
8. Permit direct mutation only for a clear within-plan correction covered by
   current qualified authority.
9. Align Plan Review and Change Review as far as their different reviewed
   objects allow.
10. Distinguish fresh independent review episodes from bounded same-context
    review and select between them from the mutation's exact impact.
11. Make the review-owning wrapper for the current gate responsible for
    source-specific dispositions of material owner Feedback and reviewer
    findings about its stable target, plus correction-review results.
12. Keep mutation workflows responsible for applying authorized corrections
    and reporting their exact impact, not for certifying themselves.
13. Require fresh isolated review for each new roadmap, first complete plan,
    and first completed delivery, and for a later mutation that substantively
    recreates its result.
14. Apply proportional rigor to every Plan Review and permit its model,
    reasoning, investigation depth, adversarial posture, and use of read-only
    Explore to differ from planning or execution.
15. Remove duplicated rules and wrapper prose as part of the two changes.

### Launch non-goals

Do not add:

- a hidden controller, session database, phase mutex, or orchestration daemon;
- a generic subagent or worker framework;
- an isolated worker for every upstream OpenSpec skill or command;
- isolation for small questions, feedback, documentation edits, or reliably
  bounded corrections that do not substantively recreate their result;
- a new exploration lifecycle phase or roadmap-review wrapper;
- reviewer self-correction or automatic correction outside the presiding
  workflow's already-qualified authority;
- a fast-change workflow;
- CLI authority over target selection, approval, or policy;
- telemetry or raw transcript storage; or
- execution of the pending exploration enhancement before the streamlined core
  is installed and used.

### The persistent governed frame

The visible frame contains:

- **Target:** exact roadmap objective, OpenSpec change, documentation surface,
  or prompt-driven target.
- **Lifecycle position:** no plan, incomplete plan, complete pre-execution
  plan, active execution, completed execution, reviewed and accepted, or
  completed and archived.
- **Current phase:** none, roadmap development, planning, update, execution,
  review, or completion.
- **Mode:** prompt-driven, change-driven, or roadmap-driven.
- **Authority:** assessment-only, bounded mutation, approved sequence, exact
  correction, or pending owner decision.
- **Approved scope:** affected paths, effects, and evidence dependencies.
- **Trusted checkpoint:** exact repository commit or equivalent baseline.
- **Authorized sequence:** any exact approved multi-step sequence.
- **Outstanding decisions:** unresolved owner choices or approvals.

Run full qualification when:

- a new governed work thread begins or no reliable frame exists;
- the owner changes target or focus;
- a lifecycle boundary changes position;
- Feedback or Direction may materially change approved-plan meaning;
- authority, scope, risk, or consequences expand materially; or
- repository drift invalidates the trusted checkpoint.

For related turns, ask only whether target, lifecycle position, approved-plan
meaning, authority, scope, or checkpoint reliability changed. Continue in the
existing frame when none did. Do not reload every standard or redeclare the
full state merely because another related message arrived.

Durable reconstruction uses the roadmap and OpenSpec artifacts,
`plan-review.md`, `findings.md`, `evidence.md`, owner decisions, and Git
checkpoints. Conversation continuity is useful but never the only source of
truth.

### Owner input and Direction subtypes

All owner input is interpreted as:

1. **Question:** requests explanation, inspection, analysis, or status and
   grants read-only authority unless it also contains clear Direction.
2. **Feedback:** supplies an observation, concern, suggestion, possible defect,
   or alternative and requests assessment. It does not authorize mutation.
3. **Direction:** states a desired result, chosen option, correction, approval,
   or requested action. It may authorize mutation only after ordinary
   materiality, qualification, scope, consequence, and safety checks.

Direction subtypes are:

- **Approval:** authorizes an exact previously proposed action or correction.
- **Decision:** resolves an outstanding choice.
- **Phase request:** asks Governance to qualify one target for one wrapper and
  enter it only when eligible.
- **Correction:** states a change the owner wants.
- **Sequence:** authorizes an exact ordered set of governed actions while
  preserving explicitly retained gates.

Governance performs coarse phase prequalification: resolve the target, compare
the broad lifecycle position, confirm that the requested mode is plausible,
identify apparent authority, and reject an obvious strategic or target
mismatch. The wrapper then checks exact OpenSpec status, artifacts, checkpoint,
phase prerequisites, allowed paths, evidence dependencies, overlap, safety,
and approval.

### Protect the complete approved-plan meaning

The protected plan meaning can include:

- outcome, audience, requirements, and expected behavior;
- architecture, component ownership, interfaces, state, and data flow;
- tools, packages, libraries, protocols, services, and build-versus-reuse
  choices;
- mechanisms, structures, dependencies, and sequence;
- security, permissions, privacy, migration, failure, recovery, rollback, and
  operational design;
- documentation ownership and workflow;
- evidence and human-acceptance methods; and
- constraints, non-goals, assumptions, rationale, and explicitly rejected
  alternatives.

A change is material when it alters a settled decision and can materially
affect behavior, requirements, architecture, ownership, interfaces, state,
data flow, tools, dependencies, compatibility, migration, deployment,
operations, security, permissions, privacy, failure, recovery, rollback,
scope, sequence, proof, acceptance, or risk. Low-level choices deliberately
left open remain execution discretion when the alternatives are materially
equivalent.

Use three correction classes:

1. **Within-plan correction:** aligns wording or delivery with unchanged
   approved-plan meaning and creates no new material consequence.
2. **Material plan change:** alters a settled consequential element and
   requires impact reconciliation, coherent Change Update, and normally
   approval of the reconciled result before mutation.
3. **Strategic or independent change:** changes the roadmap objective,
   sequence, item boundary, or creates another outcome and routes to roadmap
   development or a separate change.

For example, “replace the custom installer with Package X” changes a settled
mechanism and may affect dependency ownership, distribution, permissions,
compatibility, upgrade, failure, recovery, and proof. Direction identifies the
desired route but does not authorize an unreconciled plan and implementation
rewrite. Impact reconciliation produces the exact recommendation, approval
need, Change Update, later execution, and review route.

### Shared impact reconciliation

Feedback and Direction use the same analytical method until authority is
decided:

1. State the concern,…17810 tokens truncated…initiated into an apply-ready OpenSpec change;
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
- no rejected controller, compatibility, migration, fixture, hidden-state,
  generic-worker, nested-worker, or worker-per-command machinery added merely
  for ceremony.

## Evidence sources and limitations

### Repository evidence

- Current governance, standards, skill, templates, and OpenSpec artifacts in
  this repository.
- Active roadmap and bootstrap acceptance observations.
- The owner-supplied 2026-07-30 streamlined-architecture recommendation and
  roadmap-development instruction. Their complete decision-relevant rationale,
  architecture, risks, acceptance scenarios, migration constraints, and
  deferred initiatives are incorporated into this canonical brief so future
  work does not depend on the original local download paths.
- Accepted and archived `add-independent-plan-critique` evidence. Current
  repository-wide strict validation passes, but its two owner-facing usability
  acceptances were waived and are preserved as limitations rather than passes.
- The independent review of the pending installation plan, including
  unresolved credential-bearing remote, provenance identity, approval digest,
  ignored runtime recovery, and preservation-proof findings that its later
  Change Update must disposition.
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

- either streamlined pre-installation item cannot deliver one safe,
  independently useful intermediate result;
- the persistent frame becomes hidden, stale, unreconstructable, or as costly
  as full routing on every related turn;
- current upstream OpenSpec or host isolation and model controls materially
  differ from the planned reviewer architecture;
- a reviewed mutation's affected-surface set cannot be determined reliably,
  routinely expands into an unbounded review, or repeatedly recreates a result
  without a convergent episode boundary;
- a mutation workflow can certify its own correction or a bounded correction
  review is mislabeled independent;
- mandatory first-result isolation burdens small work beyond the value of its
  proportional rigor, cannot prove context separation, or obscures Stage 1
  input and Stage 2 disposition ownership;
- duplicated routing, materiality, review, or response rules grow rather than
  shrink;
- the pending installation or exploration plan cannot be coherently updated
  against the accepted streamlined baseline;
- real same-conversation source or installed use contradicts the lifecycle
  sequence, owner-control model, or review-cost assumptions;
- the maintained flowchart no longer matches the canonical roadmap and brief
  or fails to provide an understandable mental model;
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
- installed ownership boundaries prove ambiguous in a real project;
- production use supplies the fast-workflow evidence named in the future-ideas
  support brief; or
- completed-change evidence materially changes the minimum viable sequence.

Revisions should update this same brief and roadmap while the objective remains
active. Git preserves their history; numbered ordinary-update copies are not
needed.
