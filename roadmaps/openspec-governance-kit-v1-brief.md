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

1. State the concern, requested change, or possible alternative.
2. Identify the approved decisions it may affect.
3. Recover relevant evidence, rationale, assumptions, constraints, and
   rejected paths.
4. Inspect current implementation, repository facts, and current primary
   evidence only where it can change the answer.
5. Trace requirements, behavior, architecture, implementation,
   documentation, dependencies, operations, security, migration, failure,
   recovery, rollback, validation, evidence, acceptance, roadmap, and active
   work consequences.
6. Classify no change, within-plan correction, material plan change, strategic
   change, or independent outcome.
7. Form one governing recommendation and exact lifecycle route.
8. Determine what current authority permits and what owner decision remains.
9. Produce the exact affected-surface set that later validation or bounded
   correction review must import.

Feedback stops at assessment and recommendation. Direction supplies mutation
authority only for a clear result whose material consequences are already
qualified and covered. Material-change Direction normally returns for approval
after reconciliation. A second approval is unnecessary only when the initial
Direction authorized the exact material change and complete sequence and
reconciliation reveals no new material choice, risk, effect, or scope.

Independent-review output is another source of Feedback. Material owner
Feedback and fresh review-workflow findings therefore use the same consequence
assessment, governing disposition, recommendation, authority check, and
lifecycle routing. Preserve their identities and evidence separately:
review-workflow findings never supply Direction, while owner
Feedback never becomes mutation authority merely because the owner supplied
it. Owner Direction passes through the same consequence assessment but may
carry bounded authority when its exact result and effects are already
qualified.

Ask for owner judgment only when evidence, requirements, standards, and
existing decisions do not determine one authorized response; more than one
credible response remains; and the choice can materially affect an approved
boundary. Present the exact decision, options, consequences, evidence,
uncertainty, recommendation, and blocked result.

### Review mode and rigor

Every completed mutation to a governed roadmap, complete plan, completed
delivery, or evidence dependency that invalidates a review claim reaches
automatic review before the result becomes stable. Review selects both a mode
and, for Plan Review, a proportional rigor profile.

#### Fresh independent review episode

A new roadmap, first complete plan, and first completed delivery always start
a fresh independent episode. A later mutation starts another episode when its
affected set cannot be bounded reliably or when it substantively recreates the
roadmap, plan, or delivery result.

- The fresh Roadmap Develop review mode, Plan Review, or Change Review workflow
  is itself one context-isolated, review-only lifecycle context. It receives
  the frozen result and a bounded packet without the authoring or execution
  conversation or private reasoning.
- That fresh workflow owns complete Stage 1 and Stage 2 processing, its review
  records, and its checkpoint. It may use a stronger model or reasoning level
  than the authoring or execution context, but it never launches a nested
  reviewer.
- The episode identity records its target, frozen checkpoint, reviewed
  surfaces, directly imported context, and limitations.
- A finding never starts another episode. The governing workflow must
  first disposition the finding, obtain any missing authority, close the prior
  episode when the authorized correction substantively recreates the result,
  and freeze the new result for exactly one new episode.

#### Bounded same-context review

When a later mutation preserves protected meaning and its affected set remains
reliable, it returns to the same review context and episode:

- Roadmap Develop authoring mode, Change Update, or Change Execute records the prior review
  checkpoint, correction checkpoint, changed surfaces, affected claims,
  invalidated evidence, and limitations.
- The owning review wrapper examines only those surfaces and the directly
  affected requirements, decisions, dependencies, documentation, validation,
  evidence, acceptance, failure, recovery, and risk context.
- The mutation workflow never certifies its own correction.
- Every additional mutation receives another review.
- Repeated inability to bound the result triggers lifecycle reconciliation or
  owner judgment rather than an uncontrolled reviewer loop.

#### Proportional Plan Review rigor

Every Plan Review, whether fresh or bounded, selects rigor from the mutation's
scope, risk, complexity, uncertainty, invalidated claims, reversibility, and
credible value from alternative approaches. Use the smallest profile that can
honestly challenge the affected claims:

- **Verification:** confirm a small, low-risk correction against settled
  requirements and direct evidence.
- **Focused challenge:** investigate a bounded set of interactions, risks, or
  alternatives.
- **Deep challenge:** examine cross-boundary architecture, failure behavior,
  proof, and materially different approaches.
- **Adversarial premise review:** aggressively challenge the problem framing,
  scope, assumptions, architecture, and alternatives. It may compose OpenSpec
  Explore as a read-only review technique, with artifact creation, auto-
  capture, implementation, and access to the planning conversation prohibited.

First-result independence is mandatory even when proportional rigor selects a
concise profile. An exact governance override is the only waiver route.

### Planning and delivery sequences

The target planning sequence is:

```text
Governance establishes or preserves the frame
        ↓
Change Initiate creates the first complete plan
        ↓
automatic Plan Review transition
        ↓
Plan Review selects fresh independent mode
and proportional rigor
        ↓
Stage 1 receives human input and review-workflow findings
        ↓
Stage 2 assesses and dispositions every item
  ├── no correction or recorded nonblocking decline/defer → stable plan
  ├── correction warranted → Governance qualifies authority
  ├── pending decision or required correction → stop for owner response
  └── material or unbounded result → requalify
Governance qualifies authority for a warranted correction
  ├── no authority → stop for owner response
  └── exact authority → Change Update
        ↓
correction checkpoint and affected-surface set
        ↓
Plan Review selects proportional mode and rigor
  ├── reliable bounded effect → same-context review
  └── unbounded or substantively recreated result
        → close the prior episode and start one fresh independent episode
        ↓
Stage 2 disposition
        ↺ another proportional review after every later plan mutation
        ↓
stable corrected plan and applicable owner approval
        ↓
Change Execute
```

After a stop, an exact owner approval or decision returns through Governance's
authority and scope qualification before mutation. A changed direction is
assessed again. A decline or deferral reaches the stable-plan path only when
Plan Review records the correction as nonblocking; an unresolved required
correction remains stopped.

The target delivery sequence is:

```text
Change Execute completes and freezes delivery
        ↓
automatic Change Review transition
        ↓
Fresh Change Review context composes upstream Verify
        ↓
Stage 1 receives human input and agent-produced findings
        ↓
Stage 2 assesses and dispositions every item
  ├── no correction or recorded nonblocking decline/defer → stable delivery
  ├── correction warranted → Governance qualifies authority
  ├── pending decision or required correction → stop for owner response
  └── material or unbounded result → requalify
Governance qualifies authority for warranted remediation
  ├── implementation only → Change Execute
  └── plan change → Change Update
                       ↓
                 plan correction checkpoint and impact set
                       ↓
                 proportional Plan Review and disposition
                   ├── another plan correction, decision, or requalification
                   │     → remain in the Plan Review flow
                   └── stable corrected plan plus execution authority
                         → Change Execute
        ↓
delivery correction checkpoint, changed surfaces, and impact set
        ↓
Change Review selects bounded or renewed-independent mode
and uses the shared disposition method
  ├── stable → owner acceptance
  ├── another warranted correction → authority → Change Execute loop
  ├── owner decision required → stop and re-enter through authority
  └── unbounded result → requalify
        ↓
separately qualified Change Complete
```

Change Initiate owns the first complete plan. Change Update is the only
Governance Kit writer of an existing complete plan. Change Execute owns
implementation and execution evidence. Plan Review and Change Review remain
read-only for planning and implementation. Change Complete remains separate.

Roadmap Develop retains review ownership without adding a separate roadmap-
review skill. Authoring mode freezes and checkpoints strategic meaning but
cannot certify it. Review mode receives the frozen result: its first new or
substantively recreated roadmap runs in one fresh isolated context, owns both
stages, writes only roadmap-review records and its checkpoint, and never
mutates roadmap meaning. Every later mutation receives exact-scope review; a
reliably bounded correction returns to the same review episode, while a
substantively recreated or unbounded roadmap closes that episode and starts
one new fresh review context.

### Findings, dispositions, and review ownership

The fresh review workflow identifies problems, records evidence or confidence,
suggests a smallest remedy, dispositions every item, and returns `Ready`,
`Ready after corrections`, `Decision required`, or `Reframe required`.

For a complete pre-execution plan at an active Plan Review gate, Plan Review
  dispositions both material owner Feedback about that plan and review-workflow
findings. For completed delivery at an active Change Review gate, Change Review
does the same. Feedback about an incomplete plan, active unfinished execution,
or another target remains with its current governing lifecycle workflow; it
does not become a review disposition merely because it appears in the
conversation.

Use these explicit lifecycle routes:

- **No initial plan or incomplete initial plan:** Change Initiate remains the
  planning owner and continues its selected artifact-creation workflow.
- **Complete pre-execution plan:** Plan Review owns source-specific
  dispositions. When assessment warrants and authority qualifies a plan
  correction, Change Update mutates the plan and returns it to Plan Review.
- **Active unfinished execution:** Change Execute remains the parent and
  assesses delivery feedback against the plan and current implementation. Only
  a possible change to protected plan meaning embeds Change Update
  qualification; a corrected plan returns through the applicable Plan Review
  correction route before execution resumes under a stable plan and execution
  authority.
- **Completed delivery awaiting review:** Change Review owns source-specific
  dispositions and routes any authorized remediation.
- **Reviewed or accepted delivery, completed or archived change, roadmap work,
  prompt-driven work, or another target:** the current eligible governing
  workflow retains the input; completion or another lifecycle action runs only
  when separately qualified.

Do not use bare `incomplete change` as a lifecycle position. An incomplete
initial plan routes to Change Initiate; unfinished delivery after execution
begins remains under Change Execute.

Both review wrappers use the same two stages. Stage 1 receives distinct human
Feedback, qualified human Direction, review-workflow findings, and, for Change
Review, upstream Verify output. Stage 2:

- verifies material claims only as needed;
- preserves whether the source was owner Feedback or a review-workflow
  finding and records `accept`, `reject`, `defer`, or
  `pending owner decision`;
- forms the governing recommendation;
- determines the correction route;
- verifies the identity and scope of a returned correction; and
- performs bounded correction review.

Stage 2 may route an already-authorized bounded correction automatically
through Roadmap Develop, Change Update, or Change Execute when protected
meaning, exact paths, risk, and effects stay within the presiding workflow's
qualified authority and authorized sequence. The correction returns to review.
A disposition never grants authority, and a material or unbounded result stops
for impact reconciliation, authority, or human judgment.

The owner supplies consequential decisions, approvals, acceptance, and
overrides. Change Update and Change Execute mutate only under applicable
authority. Governance owns authority, routing, transition, and stops rather
than the technical merit of feedback or a finding. Approval after a stop
returns through Governance's authority qualification; it never jumps directly
from the owner response into mutation.

Use `plan-review.md` before execution and `findings.md` plus `evidence.md` after
execution begins. Preserve the input source, original Feedback or finding,
disposition, owner decision, correction checkpoint, affected-surface set,
bounded-review result, and limitation without creating another independent
finding merely because correction review ran.

### Isolated lifecycle-review contract

Fresh isolated lifecycle-review contexts are used for:

- every new-roadmap review episode;
- every first-complete-plan review episode;
- every first-completed-delivery review episode; and
- a later roadmap, plan, or delivery result only after the governing workflow
  determines that the authorized mutation substantively recreated the result
  or cannot remain bounded.

Do not isolate routine questions, feedback assessment, reliably bounded
corrections, documentation edits, planning generation, Change Update,
execution, completion, or every Explore invocation.

The initial review packet contains the exact target and checkpoint, intended
result and audience, approved plan or strategic recommendation, applicable
requirements and standards, owner decisions, implementation and evidence when
applicable, known limitations, challenge, output contract, review-record-and-
checkpoint-only authority, permitted investigation, and prohibited writes. It
excludes the planning or
execution conversation, private reasoning, advocacy for the result, and
mutation authority.

The fresh review workflow records:

```text
Target:
Reviewed checkpoint:
Material supplied:
Review workflow model and reasoning level:
Limitations:
Findings:
  - category
  - affected claim or path
  - evidence or confidence
  - consequence
  - smallest suggested remedy
Verdict:
  Ready | Ready after corrections | Decision required | Reframe required
```

Use a stronger model or reasoning level for architecture, cross-component
effects, security, permissions, data, migration, distribution, installation,
upgrade, recovery, weak evidence, costly reversal, or interacting
consequences. If the host cannot guarantee isolation, provide the same packet
for a fresh read-only task and do not call same-context self-review
independent.

Convergence and efficiency controls are:

- exactly one isolated review workflow context per independent-review episode;
- no finding-triggered isolated recursion: only the governing workflow may
  close an episode and start a new one after an authorized mutation
  substantively recreates the result;
- no nested independent reviewer;
- exact paths and checkpoints instead of copied transcripts;
- structured findings instead of command logs;
- proportional rigor within both fresh and bounded Plan Review; and
- no fresh isolated context for a reliably bounded correction review.

### Responsibility map

The target ownership is:

- **Managed root `AGENTS.md` block:** minimal always-loaded routing,
  phase-request meaning, state-declaration trigger, and footer trigger, written
  as a short point-form decision ladder.
- **`GOVERNANCE.md`:** persistent frame, input classification, authority,
  coarse phase qualification, lifecycle transitions, stops, safety, and the
  canonical point-form state declaration and footer.
- **Shared review and response standard after the review change:** initial and
  bounded review protocols, approved-plan materiality, impact reconciliation,
  findings, dispositions, human judgment, records, and correction routing.
- **Research and decision standard:** project grounding, source quality,
  facts, assumptions, alternatives, and consequential decisions.
- **Operations and handoffs:** records, overlap, checkpoints, and handoffs.
- **Change Initiate:** first complete plan.
- **Plan Review:** automatic complete-plan review gate, proportional mode and
  rigor selection, Stage 1 plan-input receipt, Stage 2 disposition, and stable-
  plan return.
- **Change Update:** authorized coherent mutation of an existing complete plan.
- **Change Execute:** approved implementation, correction, and execution
  evidence.
- **Change Review:** automatic completed-delivery review gate, Stage 1 upstream
  Verify, human input, and review-workflow findings, Stage 2 disposition,
  proportional later review, and acceptance readiness.
- **Change Complete:** specification sync, archive, and authorized roadmap
  effects.
- **Roadmap Develop:** strategy, roadmap artifacts, and automatic proportional
  review of every roadmap mutation without a separate review skill.
- **Upstream OpenSpec skills:** version-sensitive OpenSpec mechanics.
- **Owner:** consequential plan approval, choices, acceptance, and overrides.

The first pre-installation item must preserve
`planning-and-exploration.md` as the complete current review-mechanics owner
and may revise only the current input, feedback, materiality, and response
surfaces. Creation or naming of a consolidated review-and-response standard,
relocation of review mechanics, and changed disposition ownership belong to
the second item. This preserves a safe intermediate state.

### Documentation simplification

Governance should contain only the persistent frame, input types and Direction
subtypes, coarse qualification and transition, authority and mutation rules,
the material-plan-change trigger, overrides, stops, safety, handoff semantics,
and links to shared methods. Detailed packets, finding schemas, impact steps,
and bounded-review mechanics belong in their shared standard.

All kit-owned operational skills and managed agent instructions are concise,
action-first, and point-form. Explanatory rationale may remain prose in briefs,
design records, specifications, and standards; executable procedures and gates
must not be buried in narrative paragraphs. Generated upstream OpenSpec skills
are not edited directly. Their governed wrappers identify and compose the
version-sensitive mechanics they use.

Each governed skill follows one scannable shape:

1. **Eligibility:** state its purpose, target, and eligible lifecycle position.
2. **Inputs:** identify the required artifacts, evidence, and upstream OpenSpec
   composition.
3. **Authority gate:** qualify the request, mode, phase, scope, and owner
   authority before mutation.
4. **Ordered procedure:** give short, action-first steps for the
   phase-specific work.
5. **Permitted writes:** name the surfaces it may and may not mutate.
6. **Review or correction gate:** route initial review, bounded correction
   review, requalification, or owner decision as applicable.
7. **Validation and evidence:** name the checks and durable proof.
8. **Checkpoint:** create or identify the trusted result and remaining dirt.
9. **Stop and next action:** stop at the lifecycle boundary and name only the
   next eligible action.

Every gate states, in point form:

- its entry condition;
- the route when the gate passes;
- the correction, requalification, or owner-return route when it does not;
- the mutations permitted while resolving it; and
- the exact stopping point.

Wrappers link rather than restate input classification, impact reconciliation,
review packets, bounded correction review, human judgment, overlap, and footer
rules. Structural checks detect duplicated procedural rules and stale
narrative versions; a fresh reader must be able to follow each wrapper and
predict its gates without reconstructing the procedure from multiple files.

The full state declaration appears at phase entry, requalification, and before
state-changing work when required. The shorter final footer remains on every
response as the visible continuity anchor. It contains one concise point-form
line for phase, lifecycle position or gate, approval evidence, mode, selected
target, checkpoint, next recommended action, and the reason control returned.
It omits `Approved scope`, which belongs in the complete pre-mutation
declaration. The footer reports the current frame; it neither activates a
phase, supplies approval, nor authorizes the next mutation.

The owner README presents Roadmap, Initiate, Execute, Review, and Complete as
the five primary actions. Plan Review and Change Update are supporting and
corrective actions. It explains one-session frame behavior, when isolated
review runs, why bounded correction review is not independent, and which
decisions remain with the owner. The managed agent block remains much shorter
than the README and Governance contract and links to their detail instead of
copying it.

The removed binary PDF flowchart is not restored. The source-controlled
Markdown flowchart linked from this brief is maintained with the roadmap and
replaced only by an equally clear maintainable explanation. Its whole-model
diagram keeps input assessment and disposition collapsed; the explicitly
labelled detailed zoom expands that one box and does not define a second
  router. A fresh review-workflow finding remains within its active Plan Review
  or Change Review for Stage 2 disposition; it is never another owner-input
  class or lifecycle request.

### Risks and mitigations

- **Simplification becomes another governance layer:** use two bounded changes
  and require every new rule to replace duplicated or conflicting guidance.
- **Persistent frame becomes hidden or stale:** keep it visible,
  reconstructable, and subject to explicit requalification triggers.
- **Governance and wrappers duplicate qualification:** Governance owns coarse
  eligibility; wrappers own exact prerequisites.
- **Material-plan protection captures every implementation detail:** protect
  only settled consequential decisions and preserve explicit discretion.
- **Direction bypasses design review:** apply impact reconciliation to every
  possible material challenge, including clear Direction.
- **Review workflows mutate reviewed meaning or delivery:** they write only
  review records and checkpoints; authoring, Update, and Execute mutate the
  governed result.
- **Mutation workflows certify themselves:** require the correction checkpoint
  and impact set to return to the review-owning wrapper for proportional review.
- **Bounded review becomes silently full review:** import only directly
  affected context and start a new independent episode when the effect cannot
  remain bounded.
- **Independent episodes recurse:** findings never start an episode; the
  governing review workflow closes the prior episode only after a mutation
  return proves a substantively recreated result, which authoring freezes for
  one new fresh review context.
- **Isolated review increases cost:** keep first-result isolation mandatory but
  use proportional rigor, compact packets, exact paths, one fresh review
  context per episode, and same-context review for reliable bounded returns.
- **Automatic correction exceeds authority:** require Stage 2 to prove that
  protected meaning, exact paths, risk, and effects remain within already-
  qualified authority before routing mutation, and review every return.
- **Adversarial Explore becomes another planner:** permit only read-only premise
  and alternative investigation; prohibit artifact creation, auto-capture,
  implementation, and access to the authoring conversation.
- **A stronger review context remains biased:** exclude the governing conversation
  and private reasoning and include the frozen facts and challenge.
- **Same-session transitions weaken owner control:** transition only when
  qualified and authorized; preserve approval, material-change, remediation,
  acceptance, and completion gates.
- **Installation is delayed:** limit the prerequisite architecture to two
  changes and defer broader exploration and worker isolation.
- **The exploration plan becomes stale:** keep it pending and require Change
  Update requalification after streamlined installation evidence.

## Standards model

The accepted baseline currently has eleven shared standards:

- `architecture-and-design.md`
- `change-boundaries.md`
- `coding.md`
- `documentation.md`
- `documentation-map.md`
- `operations-and-handoffs.md`
- `planning-and-exploration.md`
- `review-and-response.md`
- `research-and-decisions.md`
- `roadmaps.md`
- `testing-and-evidence.md`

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

The target owner-facing lifecycle has five primary actions:

```text
Roadmap → Initiate → Execute → Review → Complete
```

Plan Review is the supporting review gate for complete pre-execution plans.
Change Update is the corrective writer for every existing complete plan.
Manage Documentation remains a narrow standalone support action. Toolkit Sync
and Improvement Capture remain capability-specific support actions rather than
primary lifecycle phases. The exact installed skill inventory is derived from
the accepted baseline when installation is updated; the product model does not
depend on a fixed count.

The lifecycle is not a hidden automatic phase machine. Its explicit authorized
sequences do carry completed governed mutations automatically into review:

- `roadmap-develop` researches and sequences but does not initiate a change.
- `change-initiate` activates one eligible roadmap item, creates and
  checkpoints its first complete Apply-ready plan, and returns to the Plan
  Review gate.
- `plan-review` automatically receives every complete plan mutation, selects
  fresh or bounded mode plus proportional rigor, obtains human or agent review
  input in Stage 1, and dispositions every item in Stage 2.
- `change-update` is the sole writer of an existing complete plan. It receives
  authority, applies the coherent correction, validates it, and returns its
  checkpoint and impact set to the review-owning wrapper.
- `change-execute` invocation approves the current complete unchanged pending
  plan, records the planning transition, and carries the implementation through
  completion or a legitimate stop without a separate approval turn.
- `change-review` automatically receives every completed delivery mutation,
  composes upstream Verify in Stage 1, and dispositions every human or agent-
  produced item in Stage 2 before acceptance. For fresh mode, Change Review
  itself is the isolated review context.
- `change-complete` synchronizes accepted specs, archives the change, updates
  roadmap status and its next-action pointer deterministically, and stops.
- `manage-documentation` handles an explicitly authorized standalone project
  map or focused documentation sweep; lifecycle wrappers own their own
  documentation duties through the shared contract.
- `toolkit-sync` supplies installation and upgrade behavior through one narrow
  helper.
- `improvement-capture` routes real-work learning to the correct owner and
  governed surface.

Context isolation is required for every new roadmap, first complete plan,
first completed delivery, and substantively recreated result. Reliably bounded
correction review returns to the same review context and episode. Neither
requirement creates a ceremonial owner pause inside one already-authorized
sequence.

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
approval, reconciliation, correction checkpoint, affected-surface set, and its
planning-only stop. Every Update returns automatically to Plan Review, which
selects proportional bounded or renewed-independent review from the correction
identity.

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
  at the Plan Review gate before execution.
- **Plan Review:** receive every complete-plan mutation automatically, select
  fresh or bounded mode and proportional rigor, obtain human or agent findings
  in Stage 1, disposition them in Stage 2, and return only a stable plan.
- **Execute:** finish all implementation, documentation, validation, evidence,
  and approved corrections; reconcile the documentation plan with actual work;
  return correction checkpoints and impact sets when remediation follows
  review; stop before Change Review.
- **Review:** automatically assess every completed-delivery mutation, compose
  upstream Verify, use a fresh reviewer for first or substantively recreated
  results, disposition all findings, audit documentation, and remain read-only
  for implementation.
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

V1 presents five primary actions: Roadmap, Initiate, Execute, Review, and
Complete. Plan Review is a supporting gate and Change Update is a corrective
writer. Manage Documentation, Toolkit Sync, and Improvement Capture remain
focused supporting actions. Installation derives the exact accepted skill
inventory rather than relying on this conceptual grouping as a fixed count.
Installation and upgrade share one narrow helper executable.

Do not add a controller, lifecycle database, generated manifest/inventory,
ownership registry, compatibility matrix, generic merge engine, release
automation, telemetry, generic worker framework, nested worker chain, or
fixture ecosystem without observed evidence that a smaller design cannot
handle. Remove helpers, layers, tests, fixtures, documentation, or
configuration when real use disproves their value.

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
- `streamline-governance-intake` is proved in one real source-repository
  conversation that preserves a frame across related input, distinguishes
  Feedback from Direction, reconciles a material mechanism change, applies a
  clear within-plan correction under authority, and rejects an ineligible
  phase request before wrapper invocation. The same scenario proves that the
  full declaration establishes the frame, each operational instruction can be
  followed as a point-form procedure, and the compact footer preserves the
  lifecycle position across turns without granting authority.
- `unify-governed-review` proves its substantively revised plan through a new
  fresh isolated Plan Review context. Its completed delivery stops under
  the currently governing Execute contract and then receives separately
  invoked fresh isolated Change Review context as the delivery-side bootstrap
  exception. The review workflow itself owns both stages, records, and its
  checkpoint without launching a nested reviewer. When
  remediation occurs, it proves bounded or renewed-independent correction
  review selected from the returned impact. Focused route checks prove
  proportional Plan Review rigor, two-stage finding disposition, automatic
  bounded correction authority, and the correction-impact contract. A fresh-
  reader check proves that each gate exposes its entry, pass, correction or
  return, permitted-mutation, imported-context, and stop boundaries in order.
  The item does not claim that its already-created plan crossed a gate that did
  not exist when that plan was formed or that a skill edited during execution
  governed the action that edited it.
- Updated toolkit installation supplies the first genuine automatic
  execution-to-review transition and complete source flow through Plan Review,
  any bounded plan correction review, Execute, initial Change Review, and any
  bounded delivery correction review. Its installed acceptance then exercises
  one same-conversation governed flow in `property-tax` when that repository
  offers a legitimate real task.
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

Pending plans do not inherit review status from the superseded architecture.
Before `add-toolkit-installation` can execute, Change Update must reconcile its
complete plan with the delivered intake and review contracts. Because that
cross-cutting reconciliation is expected to substantively recreate the plan,
it enters a fresh independent Plan Review episode unless the returned
correction identity proves a reliably bounded effect. Before
`strengthen-project-exploration` can execute, its route and complete plan must
be requalified against the new review ownership and the narrower read-only use
of Explore inside adversarial Plan Review; any resulting complete-plan mutation
is reviewed under the same mode and rigor rules.

For fresh and bounded review modes, automated evidence covers automatic review
transitions, proportional Plan Review rigor, episode identity, affected-
surface import, reviewer isolation, read-only enforcement, Stage 1 input
sources, Stage 2 disposition ownership, mutation authority, bounded and
renewed-independent review after later mutations, no reviewer-triggered
recursion, strict OpenSpec validation, links, distribution, responsibility,
duplication removal, and diff hygiene. Human
acceptance confirms that an owner can predict why a related turn continues,
why feedback does not mutate, why a material change stops, who reviewed a
result, why a correction review is bounded and not independent, and what
decision remains. Structural evidence also confirms that kit-owned operational
skills and managed agent instructions use the common point-form sequence, that
every gate names both success and return paths, that shared procedures are
linked rather than copied, and that the footer names the current lifecycle
position without being treated as approval.

Purpose-built acceptance repositories are rejected as primary proof.

### Streamlined acceptance scenarios

| Scenario | Expected behavior |
|---|---|
| Related question during planning | Preserve the frame, answer read-only, and do not rerun full routing. |
| Explicit target shift | Re-establish the governed frame. |
| Feedback while the initial plan is incomplete | Keep Change Initiate as the planning owner and continue its selected artifact workflow. |
| Feedback during active unfinished execution | Keep Change Execute as the parent; qualify embedded Change Update only if protected plan meaning may change. |
| Feedback about Package X | Run impact reconciliation, recommend, and do not mutate. |
| Direction to fix path handling already required by the plan | Apply the smallest correction when current authority covers it and identify the affected review claims. |
| Direction to replace a custom installer with Package X | Reconcile the material plan change and obtain approval before Change Update. |
| Review requested before its lifecycle boundary | Governance rejects or redirects before invoking the wrapper. |
| New roadmap is written | Automatically run one fresh isolated roadmap review before the roadmap becomes stable. |
| Complete initial plan | Automatically enter one fresh isolated Plan Review context; that workflow owns both stages, records, and its checkpoint while proportional rigor controls review depth. |
| Later plan mutation is reliably bounded | Review the changed and directly affected surfaces in context with proportional rigor. |
| Later plan mutation substantively recreates the plan | Close the old episode and automatically start one fresh isolated Plan Review episode. |
| Adversarial Plan Review | Compose OpenSpec Explore read-only to challenge premises and alternatives without artifact creation or planning-conversation access. |
| Fresh review workflow finds a defect | Preserve it in Stage 1 and disposition it in the same active review workflow; it is not owner input or a new lifecycle route. |
| Material owner feedback about a complete plan at Plan Review | Use the same assessment and disposition method as review-workflow findings while preserving the source and lack of mutation authority. |
| Owner approval arrives after a Plan Review stop | Recheck exact scope and authority, then enter the authorized route; do not jump directly into Change Update. |
| Completed initial execution | Automatically enter one fresh isolated Change Review context that composes upstream Verify and owns both stages, records, and its checkpoint. |
| Material owner feedback about completed delivery | Change Review uses the same assessment and disposition method as review-workflow findings. |
| Delivery finding is accepted and existing authority covers it | Change Review Stage 2 routes Change Execute automatically; Change Review writes only review records and its checkpoint. |
| Approved implementation-only remediation | Change Execute, then proportional bounded or renewed-independent Change Review. |
| Approved plan correction after delivery | Change Update, proportional Plan Review disposition, and only after a stable corrected plan and execution authority, Change Execute and proportional Change Review. |
| Bounded Change Review finds another correction | Stage 2 dispositions it, uses existing authority or obtains missing authority, then repeats correction and review in the same episode without finding-triggered recursion. |
| Another mutation follows review | Invalidate newly affected claims and select bounded or renewed-independent review from the correction identity. |
| A correction cannot remain bounded | Requalify it as a material replan, strategic change, or independent outcome. |
| Small documentation correction | Keep it inline when prompt-driven authority and boundaries permit. |
| High-risk or alternative-rich Plan Review | Select deeper or adversarial rigor, a stronger reviewer when useful, and read-only Explore at the highest level. |
| Same-context correction review | Describe it as bounded, never independent. |
| Same-context self-review of a result requiring fresh isolation | Never represent it as independent review. |
| Fresh reader follows a governed skill | Read eligibility through stop in order; every gate exposes entry, pass, return, mutation, and stop conditions. |
| Final response within a governed frame | Report the compact footer, including lifecycle position or gate; do not repeat approved scope or imply new authority. |

## Strategic sequence rationale

The completed roadmap foundation is followed by five remaining active-sequence
changes: governance intake, governed review, toolkit installation, toolkit
upgrade, and improvement capture. The pending standalone exploration plan is
preserved outside that minimum sequence until post-installation evidence
requalifies it.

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

### Streamlined intake before unified review

Intake and material-change handling come first because every later review route
depends on a stable target, lifecycle position, authority, input
interpretation, protected-plan boundary, and affected-surface analysis. The
item has standalone value: it prevents material design changes from bypassing
reconciliation and makes related owner turns predictable without adding
workers.

Unified review follows because it consumes that impact set to scope bounded
correction review. It separately changes reviewer isolation, finding
disposition, Plan Review and Change Review parity, mutation return contracts,
and proof. The two changes overlap Governance, standards, wrappers, accepted
specifications, README and managed instructions, distribution language, and
evidence, so their execution is sequential.

The first item preserves the current review-mechanics owner. The second may
consolidate review and response ownership only after the first safe
intermediate state is accepted.

### Review stabilization before installation

Installation remains a complete but ineligible pending plan while both
pre-installation items are incomplete. After they are Done, Change Update must
reconcile the plan with:

- the accepted persistent-frame and input model;
- the accepted two-mode review architecture;
- the actual skill inventory, owner orientation, and distribution contract;
- unresolved credential, provenance, digest, recovery, and preservation
  findings from the earlier independent plan review; and
- the first real end-to-end normal-lifecycle proof.

The corrected installation plan crosses the new Plan Review gate. Installation
does not begin merely because this roadmap revision is accepted.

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
- generic worker or subagent framework;
- worker-per-OpenSpec-command or nested-worker orchestration;
- isolated workers for small questions, feedback, corrections, or bounded
  correction review;
- automatic remediation of review findings;
- a new roadmap-review or exploration lifecycle phase;
- generic migration system;
- broad legacy bridge without a real adopter;
- release automation;
- fixture ecosystem, large synthetic acceptance dataset, or exact-prose tests;
- automated backlog promotion, raw transcript storage, or telemetry;
- CLI target selection, approval, or policy decisions;
- restoration of the removed binary flowchart PDF;
- custom OpenSpec schema;
- roadmap estimates, scoring, or database state; and
- automatic transition into a later governed action.

### Conditional later work

A near-term post-launch Change Update may requalify
`strengthen-project-exploration`. Preserve proportional depth, premise
challenge, current project grounding, primary-source research, alternatives,
build-versus-reuse analysis, minimal and durable choices, and a substantial
self-contained handoff. Reconsider the combined planning-and-exploration
standard, the need for a direct `explore-develop` wrapper, and mandatory
isolation. Simple exploration remains inline, exploration remains read-only,
and the main wrapper remains the governing decision maker.

Consider one isolated context-heavy planning worker only when real sessions
show that planning routinely exhausts or pollutes the main context, repeated
reads create material cost, isolation improves artifact quality, and owner
decisions can return through a bounded handoff. Do not isolate Propose, New,
Continue, or Fast Forward separately.

Consider one isolated execution worker only when real evidence shows that
execution transcripts overwhelm the main context, write boundaries and
recovery are safe, exact diffs and validation remain inspectable, and material
discoveries reliably return to Governance. Small execution and correction work
stays inline.

Generalize a worker contract only after at least two non-review worker types
demonstrate the same stable needs. Do not design a worker platform in advance.

A bounded legacy path is now eligible inside toolkit upgrade because the
owner-selected `finance-tracker` former adopter provides an inspected Roadmap
Kit 0.2.0 source state, a current target state, and a real acceptance
environment. It remains limited to that observed state; material drift or a
need for generalized compatibility triggers roadmap reconsideration. Runtime
and platform decisions are revisited when implementation-time primary evidence
changes. A fast workflow becomes eligible for renewed roadmap development only
when real production-repository use shows repeated material cost in the normal
lifecycle without corresponding safety, review, documentation, decision, or
owner-control value. Evidence-led read-only CLI assistance remains in the
future-ideas catalog and requires measured repeated discovery cost without
policy automation.

After real use, retain only concise operational evidence such as worker
launches, repeated reads, approximate model burden when available, defects
caught, rework avoided, owner interventions, latency, and failure modes. Do not
add telemetry infrastructure or store raw transcripts. Other useful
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
- one governed frame preserved across related owner turns and fully
  requalified at every named trigger;
- Question, Feedback, and Direction routed through one impact-reconciliation
  model without allowing material approved-plan changes to bypass approval;
- one new-roadmap mutation followed by fresh independent review;
- one first complete plan followed automatically by fresh independent Plan
  Review with a recorded proportional rigor profile;
- one first completed delivery followed automatically by upstream Verify and
  fresh independent Change Review;
- one bounded plan mutation followed by same-context Plan Review over its
  affected surfaces and directly imported context;
- one substantively recreated plan mutation followed by a new independent
  Plan Review episode;
- one delivery mutation followed by proportional bounded or renewed-
  independent Change Review over its affected surfaces and directly imported
  context;
- one adversarial Plan Review that composes read-only OpenSpec Explore to test
  premises and alternatives;
- one review finding corrected automatically through existing qualified
  authority and one material finding stopped for new authority or human
  judgment;
- evidence that mutation workflows do not certify their own corrections and
  later mutations invalidate the applicable review claims;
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

## Roadmap review episodes

### Review of strategic correction `97489c8`

- **Mode and episode:** Fresh independent Roadmap Develop review mode for the
  frozen strategic correction at `97489c8`. This context owned Stage 1,
  Stage 2, this review record, and the review checkpoint; it launched no
  nested reviewer.
- **Configuration:** `independent-review` profile; Codex harness; requested and
  actual model `gpt-5.6-sol`; requested and actual reasoning `medium`; no
  fallback known.
- **Packet and sources:** Item 7 and the roadmap pointer, this support brief,
  the maintained flowchart, Roadmap Develop, the shared review standard, the
  isolated-agent profile configuration, active `unify-governed-review`
  findings and evidence, and relevant Git history. The owner-selected result
  in Feedback Item 5 is the governing strategic target.

#### Review Finding 1: Retained adviser wording contradicts lifecycle-review ownership

- **Stage 1 input:** Agent-discovered finding at `97489c8`, supported with high
  confidence by direct packet comparison. Item 7's outcome and primary proof,
  the updated Roadmap Develop skill, and the shared review standard say the
  fresh Roadmap Develop, Plan Review, or Change Review workflow is itself the
  isolated review context, owns both stages, records, and checkpoint, and
  launches no nested reviewer.
- **Evidence and affected surfaces:** Item 7's boundaries and roadmap decisions
  still require one fresh or isolated reviewer; the brief's findings contract
  still assigns findings and a verdict to an independent reviewer and says a
  bounded correction stays in the main governance context; and the flowchart's
  two-stage, ownership, Plan Review, and invariant sections still route through
  an isolated reviewer. These statements conflict with the corrected owner,
  source, permission, and same-episode return model. Affected correction
  surfaces are `roadmaps/openspec-governance-kit-v1-roadmap.md`, this brief,
  and `roadmaps/openspec-governance-kit-v1-flowchart.md`; their terminology,
  responsibility map, bounded-return path, proof statements, and Mermaid nodes
  must be reconciled together.
- **Stage 2 disposition:** `accept`; strategic correction, with no new owner
  decision required. Roadmap Develop authoring mode must preserve the approved
  outcome, dependencies, sequence, Item 7 `Active` status, and `change-update`
  next action while removing the superseded nested-adviser architecture. The
  corrected frozen result requires a new fresh Roadmap Develop review context
  because these contradictions span the canonical strategy and visual model.

#### Review Finding 2: The profile permission does not authorize its review owner

- **Stage 1 input:** Agent-discovered finding at `97489c8`, supported with high
  confidence by the profile configuration and active Feedback Item 5. The
  `independent-review` profile still declares `permissions: read-only`, while
  the approved isolated lifecycle-review workflow must write only its review
  records and checkpoint. The active finding explicitly records that the
  former read-only adviser profile cannot simply authorize that review owner.
- **Evidence and affected surfaces:** The JSON shape and requested Codex
  selector are valid, but the permission meaning is not aligned. Affected
  correction surfaces are `.openspec-kit/config/isolated-agent-profiles.json`,
  `.openspec-kit/standards/review-and-response.md`, and any directly dependent
  roadmap, brief, flowchart, or Roadmap Develop wording needed to define
  review-record-only authority without granting roadmap, plan, delivery, or
  acceptance mutation.
- **Stage 2 disposition:** `accept`; bounded expression of the already selected
  architecture, routed to Roadmap Develop authoring mode as part of the same
  coherent strategic correction. The profile must continue to request Codex
  `gpt-5.6-sol` with medium reasoning and retain its fail-closed mapping and
  fallback contract.

- **Overall Stage 2 result:** `Ready after corrections`. The architecture is
  decided and Item 7 is correctly `Active` with Change Update next, but the
  frozen packet is not stable while the two accepted findings remain.
- **Authority and route:** This review had review-record-only authority and
  changed no roadmap meaning. Route both findings to Roadmap Develop authoring
  mode, freeze one coherent correction, then start one new fresh review
  context. Do not begin Change Update until the roadmap correction is stable.
- **Validation:** Profile JSON parsing, required-profile and enabled-Codex
  mapping shape, the requested `gpt-5.6-sol`/`medium` selector, focused relative
  links, frozen `git diff --check`, Item 7 status and pointer, and changed-file
  scope passed. The changed Mermaid source is structurally balanced and was
  compared with its prose routes, but two CLI render attempts timed out before
  returning a result.
- **Limitations:** Review was bounded to the frozen packet and directly
  affected active-change evidence. It did not review or mutate the complete
  change plan or delivery, establish Human Acceptance, run external research,
  or prove host runtime handoff behavior.

### Re-review of corrected strategic result `afef7ba`

- **Mode and episode:** Fresh independent Roadmap Develop review mode for
  `afef7ba`. This context owned both review stages, this record, and the review
  checkpoint; it launched no nested reviewer.
- **Configuration:** `independent-review` profile; Codex harness; requested and
  actual model `gpt-5.6-sol`; requested and actual reasoning `medium`; no
  fallback or override.
- **Packet:** The frozen roadmap, brief and prior episode, flowchart, Roadmap
  Develop and shared review contracts, profile configuration, active-change
  findings and evidence as source evidence only, and relevant Git history.

#### Resolution of prior Review Finding 1: Lifecycle-review ownership

- **Stage 1 and evidence:** `not resolved`. The core contracts now correctly
  make the fresh lifecycle-review workflow own both stages, records, and its
  checkpoint without a nested reviewer. The brief nevertheless says bounded
  review and correction review stay in the "main governance context" and still
  refers to isolated-review input, while the governing skill and shared
  standard require a reliable bounded correction to return to the same review
  context and episode. The flowchart also retains an unused `Agent-led review`
  node and says review wrappers remain read-only without limiting that phrase
  to reviewed meaning or delivery.
- **Stage 2 disposition:** `accept`; bounded expression correction with
  unchanged protected strategy. Exact affected surfaces are the bounded-review
  mode, governed-lifecycle, and responsibility-map passages in this brief; the
  reviewer/advisory wording in roadmap item 7's outcome; and the parallel-
  wrapper prose and invariants plus unused Mermaid node in
  `openspec-governance-kit-v1-flowchart.md`. Route Roadmap Develop authoring
  mode to reconcile those surfaces, freeze one checkpoint, and return the
  correction to this same review episode. Preserve the outcome, dependencies,
  sequence, item 7 `Active` status, and Change Update pointer.

#### Resolution of prior Review Finding 2: Review-profile permission

- **Stage 1 and evidence:** `resolved`. The independent-review profile now
  grants `review-record-and-checkpoint-only`, the shared standard constrains
  those writes while forbidding mutation of reviewed meaning or delivery, and
  `fresh-reader` remains `read-only`. The Codex mapping still requests
  `gpt-5.6-sol` with medium reasoning and the recorded high-risk escalation.
- **Stage 2 disposition:** `accept resolution`; no correction or route remains.

- **Overall Stage 2 result:** `Ready after corrections`, not yet `Ready`.
- **Validation:** Profile parsing and contract assertions, focused local links,
  item 7 status and next-action pointer, correction-range `git diff --check`,
  and rendering all seven changed Mermaid diagrams passed. Strict validation
  of `unify-governed-review` currently fails on eleven downstream delta
  requirements that lack normative `SHALL` or `MUST` wording; those active-plan
  surfaces are outside this roadmap-review write authority and remain for the
  already-recorded Change Update after strategy stabilizes.
- **Limitations:** The review did not mutate strategy, inspect the complete
  active plan beyond its findings and evidence, establish delivery or Human
  Acceptance, test a live lifecycle handoff, or run external research.

#### Bounded return at `0b67a63`

- **Mode and scope:** Bounded Stage 1 and Stage 2 continuation in the same
  Roadmap Develop review context and episode. Git confirms the correction
  changed exactly the roadmap, this brief, and the maintained flowchart.
- **Stage 1 result:** The roadmap outcome now limits review-workflow writes to
  records and checkpoints; the flowchart removes the unused `Agent-led review`
  node and nested isolated delivery-review route, uses the same-context return,
  and distinguishes review-record writes from reviewed-meaning or delivery
  mutation. Item 7 remains `Active`; its outcome, dependencies, sequence, and
  Change Update pointer are preserved. Prior Review Finding 2 remains resolved.
- **Remaining evidence:** Prior Review Finding 1 is not fully resolved. This
  brief's governed-lifecycle summary still says Change Review composes an
  "applicable isolated review" in Stage 1, and its isolation summary still says
  bounded correction review remains in the "main governance context." Both are
  directly affected stale statements under the recorded correction boundary.
- **Stage 2 disposition:** `accept`; bounded expression correction with no
  change to protected strategy. Roadmap Develop authoring mode must correct
  only those two brief passages, freeze another bounded checkpoint, and return
  it to this same review context and episode.
- **Verdict:** `Ready after corrections`, not yet `Ready`.

#### Bounded return at `d0f2de7`

- **Mode and scope:** Bounded Stage 1 and Stage 2 continuation in this same
  Roadmap Develop review context and episode. Git confirms an exact one-file
  correction to this brief; Mermaid source was unaffected.
- **Stage 1 result:** The two sentences recorded at `2c25f67` are resolved:
  fresh Change Review is itself the isolated review context, and a reliable
  bounded correction returns to the same review context and episode. Prior
  profile-permission resolution, roadmap outcome wording, Item 7 `Active`
  status, dependencies, sequence, and Change Update pointer remain intact.
- **Remaining evidence:** The directly affected responsibility map still says
  Change Review receives human or `isolated-review input`. That wording retains
  the superseded separate-adviser model instead of saying that the review
  workflow forms and dispositions its own findings.
- **Stage 2 disposition:** `accept`; bounded expression correction with no
  change to protected strategy. Roadmap Develop authoring mode must replace
  only that responsibility-map phrase, freeze another bounded checkpoint, and
  return it to this same review context and episode.
- **Verdict:** `Ready after corrections`, not yet `Ready`.

#### Final bounded return at `8be14e3`

- **Mode and scope:** Bounded Stage 1 and Stage 2 continuation in this same
  Roadmap Develop review context and episode. Git confirms an exact one-file
  correction to this brief; Mermaid source was unaffected.
- **Stage 1 result:** The responsibility map now assigns Change Review Stage 1
  to Verify, human input, and review-workflow findings. The last open ownership
  inconsistency is resolved. Earlier same-episode corrections, profile
  permissions, review-record write boundaries, Item 7 `Active` status,
  outcome, dependencies, sequence, and Change Update pointer remain stable.
- **Stage 2 disposition:** `accept resolution`; no correction, owner decision,
  or requalification remains. Superseded wording remains only where prior
  review records quote the historical findings and does not govern behavior.
- **Validation:** Exact returned diff, focused links, strict UTF-8 decoding,
  preserved roadmap state, profile permissions, and diff hygiene passed.
  Mermaid was not rerun because no Mermaid source changed.
- **Verdict:** `Ready`.
