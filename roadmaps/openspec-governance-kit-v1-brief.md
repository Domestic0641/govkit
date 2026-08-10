# OpenSpec Governance Kit v1 — roadmap support brief

## Status and purpose

The complete original v4 rebuild brief is preserved verbatim in
[historical roadmap references](references/README.md). It remains useful source
evidence when this synthesis omits detail, but it is not current authority.

This is a noncanonical project-owned context snapshot preserved as of reviewed
delivery `26c8c14`. It contains useful product intent, research,
recommendations, architectural decisions, rejected paths, proof history, and
bootstrap learning, but it has no continuing synchronization obligation.
[`openspec-governance-kit-v1-roadmap.md`](openspec-governance-kit-v1-roadmap.md)
is the only canonical roadmap-layer artifact and controls if this snapshot
differs.

The linked
[`governance and review flowchart`](openspec-governance-kit-v1-flowchart.md)
is another noncanonical context snapshot.

Roadmap Develop findings, dispositions, validation, and episode history live
in the separate
[`roadmap review record`](openspec-governance-kit-v1-review.md). That
operational record is evidence, not part of this brief's strategic meaning.

The roadmap owns active roadmap state. This brief owns no current state.
OpenSpec changes own the requirements, design, tasks, implementation evidence,
and review findings for individual deliverables.

Current correction: the canonical roadmap now targets one launch-hardening
item after accepted installation and recognized-current upgrade. References
below to pending installation, toolkit upgrade, improvement capture as a full
pre-release loop, or requalification of the active
`strengthen-project-exploration` plan are historical. That obsolete plan was
abandoned unexecuted under the one-time owner authorization, without
specification synchronization, archive, completion, or acceptance claim; its
complete planning record is preserved at immutable Git commit
`a536a05ad822be4e98bc6fbb11cda54c6bc57949` and enhanced exploration is a new
post-launch roadmap candidate.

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
  with fresh independent first-result Stage 1 and proportional bounded or
  fresh Stage 1 for later mutations;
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
- keeps each review workflow in the shared context of its source mutation,
  where pre-flight selects fresh or bounded Stage 1;
- uses a context-isolated, read-only reviewer only for fresh Stage 1 and
  returns every finding to shared-context Stage 2;
- reviews every later mutation over its changed and directly affected surfaces
  and starts a new review version when consequential changes invalidate the
  prior independent judgment;
- applies proportional intensity to Roadmap and Plan Review; Deep and
  Adversarial Stage 1 use read-only OpenSpec Explore;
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
10. Make review pre-flight select fresh or bounded Stage 1 from the mutation's
    exact impact while keeping Stage 2 in the shared source-workflow context.
11. Make the review-owning wrapper for the current gate responsible for
    source-specific dispositions of material owner Feedback and reviewer
    findings about its stable target, plus correction-review results.
12. Keep mutation workflows responsible for applying authorized corrections
    and reporting their exact impact, not for certifying themselves.
13. Permit isolated, read-only Stage 1 only for automatic review entry after a
    governed mutation, when the target is a new roadmap, first complete plan,
    first completed delivery, or later new review version. Require bounded
    Stage 1 for every human review entry, regardless of target identity,
    baseline, or earlier session work, except when that same invocation
    explicitly requests isolated, fresh, or sub-agent review.
14. Apply proportional intensity to Roadmap and Plan Review and require
    read-only Explore in their Deep and Adversarial Stage 1 reviews.
15. Remove duplicated rules and wrapper prose as part of the two changes.

### Launch non-goals

Do not add:

- a hidden controller, session database, phase mutex, or orchestration daemon;
- a generic subagent or worker framework;
- an isolated worker for every upstream OpenSpec skill or command;
- isolation for small questions, feedback, documentation edits, or reliably
  bounded corrections that remain within the current review version;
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

### Review pre-flight, stages, and intensity

Every completed mutation to a governed roadmap, complete plan, completed
delivery, or evidence dependency that invalidates a review claim reaches
automatic review before the result becomes stable. The review workflow remains
in the shared context of its source mutation workflow for pre-flight and Stage
2. Only a fresh Stage 1 uses an isolated reviewer.

#### Pre-flight selects the Stage 1 scope

Pre-flight verifies the prior reviewed checkpoint, current checkpoint, exact
findings or tasks implemented in the pass, changed surfaces, directly affected
context, invalidated and preserved claims, and limitations. It selects:

- **Fresh Stage 1** for a genuinely new roadmap, first complete plan, first
  completed delivery, or new review version. A **review version** is a roadmap,
  plan, or delivery state whose consequential meaning can rely on one
  independent-review judgment. Any change that invalidates a claim relied on
  by that judgment creates a new review version. Core outcome, principal
  requirements, behavior, interfaces, state, data flow, architecture or
  authority model, dependencies, compatibility, migration, operations,
  security, permissions, failure, recovery, major risk, and proof strategy are
  non-exhaustive examples.
- **Bounded Stage 1** when the mutation preserves protected meaning and the
  review-scope packet reliably identifies the implemented findings or tasks,
  changed surfaces, directly affected context, invalidated claims, and
  preserved claims.

File count, wording, terminology, formatting, record placement, or permission
cleanup does not create a new review version by itself. If pre-flight cannot
bound the consequences honestly, if a review-version discriminator changed, or
if the packet omits a reconstructable affected-claim mapping, it selects fresh
Stage 1 or stops for requalification.

#### Stage 1 gathers findings

Fresh Stage 1 sends a frozen review packet to one context-isolated, read-only
reviewer without the authoring or execution conversation or private reasoning.
The reviewer returns findings and limitations only; it writes no record,
checkpoint, roadmap, plan, or delivery surface. Bounded Stage 1 runs in the
shared context and examines only the changed and directly affected scope.

Human Feedback, qualified Direction, upstream verification, and read-only
Explore results are also Stage 1 inputs. Every received item gets a recorded
disposition. If Stage 1 produces and receives no item requiring disposition or
correction, review records any supplied nonblocking items and returns a stable
result after scoped validation and evidence or acceptance checks pass.

#### Stage 2 assesses and decides

Stage 2 always runs in the shared source-workflow context. It verifies and
dispositions every item, writes the review record, determines authority and
the correction route, and performs later bounded rechecks. A finding never
launches another isolated reviewer or supplies mutation authority.

After an authorized correction, review pre-flight runs again. It normally
selects bounded Stage 1 over only the implemented findings or tasks and their
direct effects. One follow-up correction batch is permitted only for a defect
introduced or first exposed by the first batch; remaining blocking work stops
for lifecycle reconciliation or owner judgment.

#### One governed workflow run produces one commit

A **governed workflow run** begins when an owner invokes a mutation workflow or
an authorized lifecycle handoff invokes it. It includes that workflow's
mutation, required review, and corrections that remain under the same mutation
owner and authority. It ends when the result becomes stable, stops, or hands
work to another mutation owner.

One governed workflow run uses one unpublished working commit and finalizes one
durable commit. Before a cross-owner correction, the source run finalizes,
hands off its review-scope packet, and the next mutation owner begins a linked
workflow run and commit.
The Operations standard owns staging, amendment safety, validation, and
finalization mechanics. Operational skills name only their owned paths,
lifecycle prefix, and handoff or stop consequence.

#### Proportional Roadmap and Plan Review intensity

Every Roadmap and Plan Review, whether fresh or bounded, selects intensity from the mutation's
scope, risk, complexity, uncertainty, invalidated claims, reversibility, and
credible value from alternative approaches. Use the smallest profile that can
honestly challenge the affected claims:

- **Verification:** confirm a small, low-risk correction against settled
  requirements and direct evidence.
- **Focused challenge:** investigate a bounded set of interactions, risks, or
  alternatives.
- **Deep challenge:** examine cross-boundary architecture, failure behavior,
  proof, and materially different approaches through read-only OpenSpec
  Explore in Stage 1.
- **Adversarial premise review:** aggressively challenge the problem framing,
  scope, assumptions, architecture, and alternatives through read-only
  OpenSpec Explore in Stage 1, with artifact creation, auto-
  capture, implementation, and access to the planning conversation prohibited.

First-result independence is mandatory even when proportional intensity selects a
concise profile. An exact governance override is the only waiver route.

### Planning and delivery sequences

The target planning sequence is:

```text
Governance establishes or preserves the frame
        ↓
Change Initiate creates the first complete plan
and establishes canonical change-layer meaning
        ↓
automatic Plan Review transition
        ↓
Plan Review selects fresh independent mode
and proportional intensity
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
  └── unbounded result or new review version
        → close the workflow run and start fresh isolated Stage 1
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

When Plan Review routes Change Update, the current Change Initiate or prior
Change Update workflow run finalizes first. Its review-scope packet hands the
correction to a linked Change Update run; the returned plan then enters Plan
Review pre-flight without reopening the predecessor commit. Same-owner
corrections may remain in the current run.

The target delivery sequence is:

```text
Change Execute completes and freezes delivery
        ↓
automatic Change Review transition
        ↓
Change Review pre-flight composes upstream Verify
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
Change Review pre-flight selects bounded or fresh Stage 1
and uses the shared disposition method
  ├── stable → owner acceptance
  ├── another warranted correction → authority → Change Execute loop
  ├── owner decision required → stop and re-enter through authority
  └── unbounded result → requalify
        ↓
separately qualified Change Complete
```

Change Initiate owns the first complete plan and makes the initiated OpenSpec
change canonical for change-layer meaning. The roadmap retains roadmap-layer
objective, identity/link, sequence, dependencies, status, inter-item boundaries,
and later-item relationships without mirroring plan detail. Change Update is
the only Governance Kit writer of an existing complete plan. Change Execute owns
implementation and execution evidence. Plan Review and Change Review remain
read-only for planning and implementation. Change Complete remains separate.

When Change Review routes Change Update, the current Change Execute run
finalizes first. Change Update and its Plan Review use one linked planning run;
resumed Change Execute begins another linked delivery run after the plan is
stable. An implementation-only correction that remains under the same Change
Execute authority may stay inside the current delivery run and return through
bounded Change Review.

Roadmap Develop owns authoring mode and review mode. Authoring mode normally
uses OpenSpec Explore for a new roadmap when objectives, sequence, boundaries,
or alternatives remain consequentially uncertain, then freezes strategic
meaning without certifying it. Review mode performs pre-flight, Stage 1, and
Stage 2. Fresh Stage 1 is isolated and read-only; bounded Stage 1 stays in the
shared Roadmap Develop context; Stage 2 always returns there. Every later
mutation receives exact-scope review, and a new review version receives a new
fresh Stage 1 without resuming a prior reviewer.

### Findings, dispositions, and review ownership

Stage 1 identifies problems, records evidence or confidence, and may suggest a
smallest remedy. Shared-context Stage 2 dispositions every item and returns
`Ready`, `Ready after corrections`, `Decision required`, or `Reframe required`.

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

Every review begins with pre-flight. Both review wrappers then use the same two
stages. Stage 1 receives distinct human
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

### Isolated Stage 1 contract

Fresh isolated Stage 1 is eligible only through automatic review entry after a
governed mutation, and is then used for:

- every new-roadmap review version;
- every first-complete-plan review version;
- every first-completed-delivery review version; and
- a later roadmap, plan, or delivery state only after shared-context review
  pre-flight determines that the authorized mutation created a new review
  version or cannot remain bounded.

Human entry into Roadmap Develop Review, Plan Review, or Change Review by
Feedback, Direction, comment, or direct invocation always uses bounded Stage 1
in the presiding context. Human entry permits isolated Stage 1 only when the
same invocation explicitly requests an isolated, fresh, or sub-agent review;
that mode request grants review authority only. This entry-provenance rule
overrides first-result and effectively-new isolation criteria, regardless of
earlier work in the session.

Do not isolate routine questions, feedback assessment, reliably bounded
corrections, documentation edits, planning generation, Change Update,
execution, completion, or every Explore invocation.

The isolated Stage 1 packet contains the exact target and checkpoint, intended
result and audience, approved plan or strategic recommendation, applicable
requirements and standards, owner decisions, implementation and evidence when
applicable, known limitations, challenge, output contract, read-only
authority, permitted investigation, and prohibited writes. It
excludes the planning or
execution conversation, private reasoning, advocacy for the result, and
mutation authority.

The isolated Stage 1 reviewer returns:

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
```

The shared-context review owner records those inputs, performs Stage 2 when an
item exists, and determines `Ready`, `Ready after corrections`, `Decision
required`, or `Reframe required`.

Use a stronger model or reasoning level for architecture, cross-component
effects, security, permissions, data, migration, distribution, installation,
upgrade, recovery, weak evidence, costly reversal, or interacting
consequences. If the host cannot guarantee isolation, provide the same packet
for a fresh read-only task and do not call same-context self-review
independent.

Convergence and efficiency controls are:

- exactly one isolated Stage 1 invocation per review version and governed
  workflow run;
- no finding-triggered isolated recursion: a new review version returns to
  shared-context pre-flight before another isolated Stage 1;
- no nested independent reviewer;
- one durable commit per governed workflow run, with intermediate state folded
  into its unpublished working commit;
- Stage 1 completion before one consolidated correction batch and no more than
  one follow-up batch for newly introduced or exposed defects;
- exact paths and workflow-run bases instead of copied transcripts;
- structured findings instead of command logs;
- proportional intensity within fresh and bounded Roadmap and Plan Review; and
- no isolated reviewer for reliably bounded Stage 1.

### Responsibility map

The target ownership is:

- **Managed root `AGENTS.md` block:** minimal always-loaded routing,
  phase-request meaning, state-declaration trigger, and footer trigger, written
  as a short point-form decision ladder.
- **`GOVERNANCE.md`:** persistent frame, input classification, authority,
  coarse phase qualification, lifecycle transitions, stops, safety, and the
  canonical point-form state declaration and footer.
- **Shared review and response standard after the review change:** review
  pre-flight, Stage 1 scope, Stage 2 assessment, approved-plan materiality,
  findings, dispositions, human judgment, and correction routing.
- **Research and decision standard:** project grounding, source quality,
  facts, assumptions, alternatives, and consequential decisions.
- **Operations and handoffs:** records, overlap, governed workflow runs,
  working commits, checkpoints, and handoffs.
- **Change Initiate:** first complete plan and the transition from a candidate
  roadmap item to canonical OpenSpec change-layer meaning.
- **Plan Review:** automatic complete-plan review gate, shared-context
  pre-flight and Stage 2, proportional Stage 1 scope and intensity, and stable-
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
- **Review workflows mutate reviewed meaning or delivery:** shared-context
  review writes only review records; isolated Stage 1 writes nothing;
  authoring, Update, and Execute mutate the governed result.
- **Mutation workflows certify themselves:** require the workflow-run base,
  working tree, and review-scope packet to return to the review-owning wrapper for
  proportional review.
- **Bounded review becomes silently full review:** import only directly
  affected context and return a frozen new-session packet when the effect
  cannot remain bounded.
- **Independent review recurses:** findings never dispatch another reviewer;
  a new review version returns to shared-context pre-flight before fresh Stage
  1 runs again.
- **Isolated review increases cost:** keep first-result isolation mandatory but
  limit it to Stage 1, use proportional intensity and compact scope packets,
  and keep reliable bounded Stage 1 in the shared context.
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

The accepted baseline currently has twelve shared standards:

- `architecture-and-design.md`
- `change-boundaries.md`
- `coding.md`
- `documentation.md`
- `documentation-map.md`
- `isolated-agent-profiles.md`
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
  fresh or bounded Stage 1 plus proportional intensity during shared-context
  pre-flight, and dispositions every item in shared-context Stage 2.
- `change-update` is the sole writer of an existing complete plan. It receives
  authority, applies the coherent correction, validates it, and returns its
  checkpoint and impact set to the review-owning wrapper.
- `change-execute` invocation approves the current complete unchanged pending
  plan, records the planning transition, and carries the implementation through
  completion or a legitimate stop without a separate approval turn.
- `change-review` automatically receives every completed delivery mutation,
  performs shared-context pre-flight, composes upstream Verify in Stage 1, and
  dispositions every human or agent-produced item in shared-context Stage 2
  before acceptance. Fresh Stage 1 uses a read-only isolated reviewer.
- `change-complete` synchronizes accepted specs, archives the change, updates
  roadmap status and its next-action pointer deterministically, and stops.
- `manage-documentation` handles an explicitly authorized standalone project
  map or focused documentation sweep; lifecycle wrappers own their own
  documentation duties through the shared contract.
- `toolkit-sync` supplies installation and upgrade behavior through one narrow
  helper.
- `improvement-capture` routes real-work learning to the correct owner and
  governed surface.

For automatic review entry after governed mutation, context isolation is
required only for Stage 1 of every new roadmap, first complete plan, first
completed delivery, and new review version. Every human entry and every
reliably bounded later automatic review stays in the shared review context,
unless the human invocation explicitly requests isolated, fresh, or sub-agent
review. Neither requirement
creates a ceremonial owner pause inside one already-authorized sequence.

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
and proof. The owner-selected `finance` repository proves the normal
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
permission to expand scope automatically. The active review workflow owns
finding assessment and disposition; Change Update receives an authorized
correction, reconciles the affected planning surfaces, and returns a review-
scope packet. Plan Review pre-flight then selects bounded or fresh Stage 1.

Planning actions reconstruct their target from durable roadmap, change,
repository, and evidence records rather than chat memory.

### Initiation paths and quality gate

`change-initiate` uses read-only Explore when material uncertainty, multiple
credible architectures, expensive-to-reverse security/data/API/migration
decisions, unfamiliar external behavior, or consequential owner preferences
can change the plan. It selects the installed OpenSpec workflow explicitly:
New for initial scaffolding, Continue for one-artifact progression, and Fast-
forward only when the owner requests apply-ready artifact creation without
per-artifact stops. The upstream workflow owns artifact mechanics; Change
Initiate owns governance, standards, validation, and the first-plan handoff.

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
  fresh or bounded Stage 1 and proportional intensity in shared-context
  pre-flight, disposition findings in shared-context Stage 2, and return only
  a stable plan.
- **Execute:** finish all implementation, documentation, validation, evidence,
  and approved corrections; reconcile the documentation plan with actual work;
  return correction checkpoints and impact sets when remediation follows
  review; hand the completed-delivery result automatically to Change Review
  without reviewing or certifying it.
- **Review:** automatically assess every completed-delivery mutation, compose
  upstream Verify, perform pre-flight and Stage 2 in the shared execution
  context, dispatch a read-only isolated reviewer only for fresh Stage 1,
  disposition all findings, audit documentation, write review-owned records,
  and never mutate implementation or launch a nested reviewer.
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
- `unify-governed-review` proves its materially revised plan through fresh
  isolated Plan Review Stage 1 followed by shared-context Stage 2. Its completed delivery stops under
  the currently governing Execute contract and then receives separately
  invoked Change Review as the delivery-side bootstrap exception. Change
  Review pre-flight remains in the shared execution context, dispatches a
  read-only isolated Stage 1, and owns Stage 2, records, and routing there.
  When remediation occurs, it proves bounded or fresh Stage 1 selected from
  the returned review-scope packet. Focused route checks prove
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
  one same-conversation governed flow in `finance` when that repository
  offers a legitimate real task.
- Installation and normal upgrade are proved on the owner-selected `finance`
  repository, an existing non-Node project with real finance work and Python
  tooling. It has no working kit, CI, agent instructions, or OpenSpec state at
  qualification time, so the installation evidence records those limitations
  and does not claim to prove preservation of absent surfaces.
- The same `finance` repository carries recorded installation provenance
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
cross-cutting reconciliation is expected to create a new plan review version,
Plan Review pre-flight selects fresh Stage 1 unless the returned review-scope
packet proves a reliably bounded effect. A future roadmap-driven exploration
outcome must be initiated from current contracts and evidence; it must not
restore or execute `strengthen-project-exploration`. Any resulting complete-
plan mutation is reviewed under the same pre-flight, scope, and intensity rules.

For fresh and bounded Stage 1, automated evidence covers automatic review
transitions, proportional Roadmap and Plan Review intensity, governed workflow
run identity, affected-surface import, reviewer isolation, read-only
enforcement, Stage 1 input sources, shared-context Stage 2 ownership, mutation
authority, bounded and fresh review after later mutations, no reviewer-triggered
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
| New roadmap is written | Roadmap review pre-flight dispatches isolated read-only Stage 1, then shared-context Stage 2 determines stability. |
| Complete initial plan | Plan Review pre-flight dispatches isolated read-only Stage 1; shared-context Stage 2 owns disposition and records while proportional intensity controls review depth. |
| Later plan mutation is reliably bounded | Review only the implemented findings and directly affected surfaces with proportional intensity. |
| Later plan mutation creates a new review version | Plan Review pre-flight starts one fresh isolated Stage 1 without resuming the prior reviewer. |
| Deep or Adversarial Roadmap or Plan Review | Compose OpenSpec Explore read-only in Stage 1 to challenge premises and alternatives without artifact creation or authoring-conversation access. |
| Fresh Stage 1 finds a defect | Return it to shared-context Stage 2 for disposition; the isolated reviewer writes nothing and starts no lifecycle route. |
| Stage 1 has no material item | Skip item-by-item Stage 2 and return stable only after scoped validation, evidence, and acceptance checks pass. |
| Material owner feedback about a complete plan at Plan Review | Use the same assessment and disposition method as review-workflow findings while preserving the source and lack of mutation authority. |
| Owner approval arrives after a Plan Review stop | Recheck exact scope and authority, then enter the authorized route; do not jump directly into Change Update. |
| Completed initial execution | Change Review pre-flight dispatches isolated read-only Stage 1 and composes Verify; shared-context Stage 2 owns disposition and records. |
| Material owner feedback about completed delivery | Change Review uses the same assessment and disposition method as review-workflow findings. |
| Delivery finding is accepted and existing authority covers it | Change Review Stage 2 routes Change Execute automatically; Change Review writes only review records and its checkpoint. |
| Approved implementation-only remediation | Change Execute, then proportional bounded or fresh Change Review Stage 1 as pre-flight determines. |
| Approved plan correction after delivery | Change Update, proportional Plan Review disposition, and only after a stable corrected plan and execution authority, Change Execute and proportional Change Review. |
| Bounded Change Review finds another correction | Stage 2 dispositions it, uses existing authority or obtains missing authority, then repeats correction and bounded review in the same governed workflow run. |
| Another mutation follows review | Invalidate newly affected claims and let review pre-flight select bounded or fresh Stage 1 from the review-scope packet. |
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
the installed `finance` consumer. The additional `finance-tracker`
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

A near-term post-launch roadmap-driven outcome may rebuild enhanced project
exploration. Preserve proportional depth, premise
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
- one new-roadmap mutation followed by isolated fresh Stage 1 and shared-
  context Stage 2;
- one first complete plan followed automatically by fresh Plan Review Stage 1
  and shared-context Stage 2 with recorded proportional intensity;
- one first completed delivery followed automatically by upstream Verify,
  fresh isolated Stage 1, and shared-context Change Review Stage 2;
- one bounded plan mutation followed by same-context Plan Review over its
  affected surfaces and directly imported context;
- one new plan review version followed by fresh isolated Stage 1;
- one delivery mutation followed by proportional bounded or fresh Change
  Review Stage 1 over its affected surfaces and directly imported context;
- one Deep or Adversarial Roadmap and Plan Review that composes read-only
  OpenSpec Explore in Stage 1 to test premises and alternatives;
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
- Owner-selected consumer repositories inspected read-only:
  - `Domestic0641/finance` at
    `45a7cca9c465b22f9cb423b652f9b215d9759edf` on clean `main`, selected on
    2026-08-06 for installation and normal upgrade with no working kit,
    OpenSpec state, agent instructions, CI, or product package collision;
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
  without a convergent governed-workflow-run boundary;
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
