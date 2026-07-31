## Context

The accepted intake architecture already owns the visible governed frame,
Question/Feedback/Direction classification, protected-plan meaning, authority
qualification, material-change routing, declarations, stops, and handoffs.
Review must build on that architecture rather than introduce another router.

The current review contracts are asymmetric:

- Roadmap Develop may classify review as optional and reviews an unwritten
  recommendation before the write.
- Change Initiate and direct Plan Review divide plan-review ownership.
- Change Update returns only to an initial-or-bounded rule derived from the
  existence of an earlier checkpoint.
- Change Review independently reviews the first delivery but assumes every
  later correction remains bounded.
- Human feedback and isolated-review findings share parts of an assessment
  method but do not enter visibly parallel stages.
- Findings are advisory, yet the rules do not distinguish that fact from the
  separate authority a presiding workflow may already possess to apply a
  bounded correction.

Roadmap revision `4b5ce79c0a006dda95849de1b92444af26204408`
resolved these issues. Its isolated strategic review returned `Decision
required`; the owner chose mandatory first-result review with proportional
rigor and authorized one exact planning override to add the missing
`roadmap-development` delta. This design reconciles the complete plan to that
decision and therefore requires a new fresh Plan Review before execution.

### Roadmap trace

Roadmap item 7 requires:

- automatic review after every governed roadmap, complete-plan, or completed-
  delivery mutation;
- fresh context-independent review for a new roadmap, first complete plan,
  first completed delivery, and any substantively recreated result;
- bounded same-context review for a later mutation only while its changed and
  directly affected context is reliable;
- proportional rigor for every Plan Review, including a highest adversarial
  mode that may compose read-only OpenSpec Explore;
- parallel two-stage Plan Review and Change Review wrappers;
- the same disposition method for human and agent findings while preserving
  their sources and authority;
- automatic routing of bounded corrections only within already-qualified
  presiding-workflow authority; and
- no reviewer self-mutation, reviewer-triggered recursion, roadmap-review
  skill, or hidden controller.

## Goals / Non-Goals

**Goals:**

- Make mutation-to-review transitions explicit and automatic.
- Let an owner trigger review of any lifecycle-eligible roadmap, complete plan,
  or completed delivery without treating the request as mutation authority.
- Separate review independence from review rigor.
- Give every Plan Review a recorded, proportional rigor profile.
- Define independent-review episode identity, renewal, and convergence.
- Make Plan Review and Change Review visibly parallel two-stage wrappers.
- Preserve the complete impact-assessment and governing-recommendation method
  inside Stage 2.
- Preserve input source, evidentiary weight, authority, and stable labels.
- Use existing qualified workflow authority for bounded corrections without
  treating a finding as authority.
- Keep review wrappers read-only and mutation workflows non-certifying.
- Apply the same architecture to Roadmap Develop without a new review skill.
- Give owners one predictable route from finding to correction, stop, or
  stable result.
- Give owners a Plan Review preview of later evidence and acceptance gates and
  retain actual evidence resolution and Human Acceptance with Change Review.

**Non-Goals:**

- A general worker or multi-agent framework.
- An isolated planner or execution worker.
- A roadmap-review entry point separate from Roadmap Develop.
- Reviewer or review-wrapper mutation.
- Automatic correction that changes protected meaning, expands scope, or
  exceeds existing qualified authority.
- General expansion of OpenSpec Explore, access to the authoring conversation,
  artifact creation from review Explore, or Explore-led implementation.
- Automatic acceptance, completion, installation, upgrade, or execution of
  another change.
- Editing pending installation or exploration plans during this change.

## Decisions

### 1. Governance remains the only lifecycle and authority router

Governance qualifies the target, phase, lifecycle position, scope, authority,
effects, and stops before a review or mutation workflow acts. Repository state
does not activate review. The shared review standard starts only after a
governing workflow has produced or received an eligible stable result.

The review standard does not interpret raw conversation into lifecycle state.
It defines review mode, rigor, Stage 1 inputs, Stage 2 dispositions, correction
returns, and convergence for the already-qualified review owner.

**Alternative rejected:** a central review controller. It would duplicate
Governance, create hidden lifecycle state, and make review own unrelated
input.

### 2. Automatic mutations and manual owner requests both enter review

The following transitions are normative:

- Roadmap Develop mutation -> Roadmap Develop internal review;
- first Change Initiate plan -> fresh Plan Review;
- every Change Update plan mutation -> bounded or renewed-independent Plan
  Review;
- first Change Execute delivery -> fresh Change Review; and
- every later Change Execute delivery mutation -> bounded or renewed-
  independent Change Review.

Review-owned record and checkpoint writes do not recursively trigger review
unless they alter evidence on which a reviewed claim depends. A review result
becomes stable only after all blocking items are dispositioned and every
required correction return has itself been reviewed.

An owner may also explicitly request review of a lifecycle-eligible roadmap,
complete plan, or completed delivery even when no mutation caused the entry.
That request always runs through the same owning wrapper, mode, rigor when
applicable, two stages, records, and convergence rules. It authorizes only
review-owned inspection, findings, recommendations, and records. It does not
grant Roadmap Develop, Change Update, or Change Execute authority. Unless the
same Direction separately authorizes an exact correction, a manually triggered
review must stop for owner approval before any recommended mutation.

**Why:** review is a retained lifecycle successor, not an optional quality
suggestion, for governed result mutations.

### 3. Review mode is distinct from review rigor

Mode answers whether context separation is required:

- **fresh independent:** one context-isolated, read-only reviewer receives a
  frozen packet; and
- **bounded same-context:** the governing context reviews only changed and
  directly affected surfaces.

A new roadmap, first complete plan, and first completed delivery always use
fresh mode. A later correction uses bounded mode only when its correction
identity is reliable and protected meaning, consequences, dependencies, and
invalidated claims remain bounded. A widespread, unbounded, or substantively
recreated result closes the current episode and starts a new fresh episode.

Rigor answers how deeply Plan Review challenges the plan. Every Plan Review,
fresh or bounded, records scope, risk, complexity, uncertainty, reversibility,
invalidated claims, and credible alternative value, then selects:

1. **Verification** for direct correctness and coherence checks.
2. **Focused challenge** for one or more bounded risks or alternatives.
3. **Deep challenge** for consequential interactions, uncertainty, or several
   credible approaches.
4. **Adversarial premise review** for high-risk, hard-to-reverse, complex, or
   alternative-rich plans whose assumptions should be actively challenged.

Cost cannot waive the first fresh review; it calibrates rigor and packet size.
An exact owner override is the only waiver route and must record target,
result, reason, consequences, and limitations.

### 4. Adversarial Plan Review may compose Explore only as a read-only probe

In the highest rigor tier, Plan Review may invoke or follow
`openspec-explore` to investigate alternative approaches, counterexamples,
premise failure, hidden coupling, and decision reversibility. The review packet
contains the frozen plan and evidence but not the authoring conversation or
private reasoning.

In this composition, Explore:

- remains read-only;
- creates no OpenSpec or roadmap artifacts;
- does not implement or auto-capture a future idea;
- returns evidence, alternatives, trade-offs, and uncertainty to Plan Review
  Stage 1; and
- has no disposition or mutation authority.

**Alternative rejected:** turning adversarial review into a second planner.
That would blur authorship and review, expand Explore globally, and allow a
review helper to change the target it must assess.

### 5. Plan Review and Change Review use parallel two-stage wrappers

Both wrappers use this structure:

1. **Stage 1 - receive findings.** Preserve a stable label, source, claim,
   evidence, confidence or limitation, suggested remedy, and affected surface.
2. **Stage 2 - impact assessment and disposition.** For every item, state the
   concern or alternative; verify the claim; identify affected approved
   decisions; recover evidence, rationale, assumptions, constraints, and
   rejected paths; inspect current delivery evidence when relevant; trace all
   changed and directly affected requirement, behavior, architecture,
   implementation, documentation, dependency, operation, security, migration,
   failure, recovery, rollback, validation, evidence, acceptance, roadmap,
   overlap, and risk surfaces; classify no change, bounded correction,
   material plan change, strategic change, or independent outcome; record one
   governing disposition and recommendation; determine available authority
   and any owner decision; and produce the exact affected-surface set and
   lifecycle route.

Plan Review obtains agent findings through its selected proportional review
process. Change Review composes upstream `openspec-verify-change` for
requirements, task, implementation, evidence, and coherence verification and
adds one isolated reviewer in fresh mode. Human review input can enter either
wrapper at Stage 1.

Human Feedback and agent findings are advisory. Qualified human Direction may
supply exact authority. Existing presiding-workflow authority is assessed
separately and may already cover a bounded correction. Source identity is
never collapsed merely because the same disposition method applies.

Impact assessment produces the recommendation and authority question; it does
not itself supply authority. `accept`, `reject`, `defer`, and `pending owner
decision` describe the governing disposition of the finding, not permission
to mutate.

### 6. Stage 2 may route bounded correction under existing authority

A review owner may automatically route Change Update or Change Execute only
when Stage 2 proves all of the following:

- the correction is warranted and exact;
- protected plan or roadmap meaning is unchanged;
- paths, scope, permissions, external effects, destructive effects, risk, and
  acceptance consequences remain inside authority already qualified for the
  presiding workflow;
- no consequential human choice remains; and
- the mutation workflow will return an exact correction identity for review.

If any condition fails, the wrapper stops with the exact authority, decision,
or lifecycle requalification required. A finding never grants authority. The
reviewer and wrapper remain read-only; the mutation workflow performs the
write.

A manually triggered review gains no mutation authority from the trigger. If
no separately qualified roadmap, planning, or execution authority exists, its
Stage 2 generates findings, impact assessments, recommendations, and
dispositions but stops for approval before correction. If the owner's
Direction separately grants exact correction authority, or a presiding
workflow already has it, Stage 2 may route the bounded correction subject to
the same proof. An automatic review following an authorized mutation commonly
has that presiding-workflow authority available, but must still qualify it.

**Why:** limited automatic correction preserves an authorized workflow's
ability to fix errors and optimizations without converting review advice into
power or silently changing substantive intent.

### 7. Correction identity controls episode continuation or renewal

Change Update and Change Execute return:

- prior review and mutation checkpoints;
- correction checkpoint;
- exact changed surfaces;
- directly affected requirements, decisions, dependencies, documentation,
  proof, evidence, acceptance, failure, recovery, security, permissions,
  external effects, and risk;
- invalidated review claims and preserved unaffected claims;
- limitations and unresolved uncertainty; and
- one justified identity: `bounded episode continuation`, `substantively
  recreated result`, or `unbounded - requalification required`.

The review owner verifies the return against Git and durable records. The
mutation workflow may validate its work but cannot certify review scope or
pass its own correction.

A bounded correction stays in the same episode. A governing workflow may
close an episode and freeze a substantively recreated result for one new
independent episode. Reviewer findings do not directly start reviewers, and
repeated reframing without convergence stops for lifecycle or owner judgment.

### 8. Roadmap Develop owns strategic review parity

Roadmap Develop retains one workflow and one owner. After any approved roadmap
or support-surface mutation it automatically reviews the result before calling
it stable:

- a new roadmap uses one fresh isolated reviewer;
- a later reliably bounded correction may use same-context review; and
- a widespread, unbounded, or substantively recreated strategy starts one new
  independent episode.

Roadmap review uses the same Stage 1 source preservation, Stage 2 disposition,
authority, correction-return, episode, and convergence rules. The reviewer is
advisory. Bounded correction may use already-qualified Roadmap Develop
authority, but new protected strategy, paths, or consequences require owner
approval. Roadmap artifacts remain owner-approved project-owned writes.

An owner may also request review of an eligible current roadmap without
authorizing a roadmap mutation. Roadmap Develop may record findings,
recommendations, and review status, but every correction from that manual
review waits for separately qualified owner approval unless the same Direction
already authorizes the exact roadmap correction.

When mandatory isolation cannot run, Roadmap Develop returns an exact frozen
packet for a fresh manual task. Same-context self-review is never represented
as independent. Only an exact recorded owner override may waive the fresh
review requirement.

### 9. Plan Review owns the complete pre-execution gate

Change Initiate freezes and checkpoints the first complete Apply-ready plan,
then hands it automatically to Plan Review and becomes terminal for that
change. Plan Review selects fresh mode and proportional rigor, completes both
stages, and returns a stable plan or a correction/decision route.

Every later complete-plan mutation belongs to Change Update and returns
automatically to Plan Review. Plan Review decides bounded continuation versus
renewed independence from the returned correction identity, not merely from
whether an old checkpoint exists. Direct owner-requested review of an eligible
complete plan always runs and uses the same proportional process.

Plan Review writes only its review record and checkpoint. It does not edit the
plan or authorize execution.

Before returning a stable plan, Plan Review also assesses the Evidence and
Acceptance Plan as planned proof. It verifies that every Automated Evidence and
Human Acceptance label has a clear claim, proportional method, expected
result, timing, feasibility, and relationship to material risk. It then gives
the owner a concise acceptance preview: what execution must prove
automatically, what the owner will later observe or decide, and why each human
gate remains necessary. The owner may provide feedback or request detail; that
input re-enters Stage 1 and Stage 2. Plan Review never records a pre-delivery
response as acceptance or attempts to satisfy an acceptance gate.

### 10. Change Review owns the completed-delivery gate

Every completed Change Execute result enters Change Review automatically.
Fresh mode runs upstream Verify Change and one context-isolated reviewer;
bounded mode runs Verify over the correction identity and directly affected
context without claiming independence.

Stage 2 routes:

- implementation-only correction through Change Execute when existing
  qualified authority covers it;
- plan-changing correction through Change Update and automatic Plan Review,
  then Change Execute only after a stable corrected plan and applicable
  execution authority;
- strategic correction to Roadmap Develop; and
- an independent outcome to a separate change.

Acceptance remains blocked while a required correction, owner decision,
unreliable correction identity, or stale affected review claim remains. Stage
1 independently verifies the actual results for every Automated Evidence label
and sends any proof gap through Stage 2. After Stage 2 is stable, Change Review
determines acceptance readiness, presents the remaining Human Acceptance
labels with their evidence, expected results, and safe alternatives, and
accepts a combined response or guides the owner item by item. It never infers
acceptance. This is the delivery-time resolution of the obligations Plan
Review previously previewed.

### 11. Stops always re-enter Governance qualification

After a stop, an exact owner approval or decision returns to Governance scope
and authority qualification. Changed Direction, decline, or deferral returns
to shared assessment. Unresolved input remains stopped. No owner response
jumps directly to mutation.

### 12. Records preserve both stages and stable labels

Before execution, `plan-review.md` preserves review episodes, mode and rigor,
Stage 1 human and agent inputs, Stage 2 impact assessments, recommendations,
dispositions, affected-surface sets, authority results, acceptance previews,
correction identities, stops, and the stable-plan checkpoint. After execution,
`findings.md` and `evidence.md` preserve Change Review verification, isolated
findings, human input, dispositions, corrections, review returns, limitations,
acceptance, and completion readiness.

Existing `Feedback Item N` and `Review Finding N` labels remain stable through
correction. Passing review with no material item does not require an empty
`findings.md`. Delivery tasks remain implementation and evidence work; review,
acceptance, and completion results stay in their lifecycle records.

## Flowcharts

### Automatic and human-triggered review sequence

```mermaid
flowchart LR
    RM[Roadmap Develop mutation] --> RMR[Internal roadmap review]
    IN[First complete plan] --> PR[Plan Review]
    UP[Change Update mutation] --> PR
    EX[Change Execute mutation] --> CR[Change Review]
    HR[Eligible human review request] --> OWN{Owning review wrapper}
    OWN --> RMR
    OWN --> PR
    OWN --> CR
    RMR --> RS[Stable roadmap]
    PR --> PS[Stable plan]
    CR --> DS[Stable reviewed delivery]
```

### Parallel two-stage wrapper

```mermaid
flowchart TD
    W{Plan Review or Change Review}
    H[Human review input]
    A[Agent-led review findings]
    S1[Stage 1: receive and preserve source]
    S2[Stage 2: impact assessment<br/>recommendation - disposition - authority - route]
    OK[Stable reviewed result]
    B[Bounded correction]
    M[Material, unbounded, or authority gap]
    Q{Existing presiding-workflow authority?}
    MUT[Change Update or Change Execute]
    IMP[Correction checkpoint and identity]
    HOLD[Stop for owner decision, authority, or requalification]

    W --> A --> S1
    H --> S1
    S1 --> S2
    S2 -->|no correction or nonblocking disposition| OK
    S2 -->|bounded correction warranted| B --> Q
    S2 -->|material or unbounded| M --> HOLD
    Q -->|yes| MUT --> IMP --> W
    Q -->|no| HOLD
```

### Plan Review mode and rigor

```mermaid
flowchart TD
    P[Complete-plan mutation]
    M{First, substantively recreated, or unbounded?}
    F[Fresh context-independent episode]
    B[Bounded same-context review]
    R{Proportional rigor}
    V[Verification]
    C[Focused challenge]
    D[Deep challenge]
    A[Adversarial premise review]
    E[Read-only OpenSpec Explore]
    S[Stage 1 then Stage 2]
    AP[Acceptance preview<br/>planned automated and human obligations]

    P --> M
    M -->|yes| F --> R
    M -->|no and reliable boundary| B --> R
    R --> V --> S --> AP
    R --> C --> S
    R --> D --> S
    R --> A --> E --> S
```

### Change Review correction loop

```mermaid
flowchart TD
    D[Completed-delivery mutation]
    M{First, substantively recreated, or unbounded?}
    F[Fresh isolated review]
    B[Bounded same-context review]
    V[Stage 1: Verify Change<br/>Automated Evidence plus findings]
    S[Stage 2: disposition]
    K{Correction changes protected plan meaning?}
    U[Change Update]
    P[Automatic Plan Review]
    E[Change Execute]
    I[Correction checkpoint and identity]
    OK[Stable reviewed delivery]
    HA[Guide remaining Human Acceptance]
    H[Stop for authority or decision]

    D --> M
    M -->|yes| F --> V
    M -->|no and reliable boundary| B --> V
    V --> S
    S -->|stable| OK --> HA
    S -->|correction| K
    S -->|material, unbounded, or authority missing| H
    K -->|yes| U --> P
    P -->|stable plan and execution authority| E
    K -->|no and authority exists| E
    E --> I --> D
```

## Documentation Plan

### Scope element: Shared review and response contract

- **Audience and need:** all governed workflows need one durable operational
  source for automatic and manual review entry, modes, rigor, stages, complete
  impact assessment, recommendations, authority, correction return,
  acceptance responsibility, and convergence.
- **Document:** `.openspec-kit/standards/review-and-response.md`.
- **References to update:** Governance, operations and handoffs, planning and
  exploration, six affected operational skills, and the kit README.
- **Proof:** direct-link, duplication, terminology, responsibility, and
  executable-path checks.

### Scope element: Plan Review and adversarial Explore

- **Audience and need:** agents and owners need to predict mode, rigor,
  independence, alternative exploration, correction authority, and stops for
  every complete-plan mutation or eligible human request, and need a usable
  preview of planned evidence and acceptance gates.
- **Documents:** `.agents/skills/plan-review/SKILL.md` and
  `.openspec-kit/standards/planning-and-exploration.md`.
- **Proof:** all four rigor tiers, fresh and bounded modes, read-only Explore,
  manual invocation without mutation authority, no authoring-context access,
  no artifact/mutation routes, and acceptance-preview checks.

### Scope element: Change Review and Verify composition

- **Audience and need:** reviewers and owners need to trace verification,
  isolated findings, human input, manual invocation, impact assessment,
  correction routes, Automated Evidence resolution, and Human Acceptance.
- **Document:** `.agents/skills/change-review/SKILL.md`.
- **Proof:** first and later delivery routes, two stages, implementation-only
  and plan-changing correction, renewed episodes, manual review without
  mutation authority, Automated Evidence verification, guided Human
  Acceptance, and acceptance blocking.

### Scope element: Mutation return contracts

- **Audience and need:** Update and Execute need an exact, non-certifying
  interface back to review.
- **Documents:** `.agents/skills/change-update/SKILL.md` and
  `.agents/skills/change-execute/SKILL.md`.
- **Proof:** checkpoint, changed/affected surfaces, invalidated/preserved
  claims, limitations, episode identity, and automatic handoff checks.

### Scope element: First-plan and roadmap review ownership

- **Audience and need:** authors need clear terminal and review boundaries.
- **Documents:** `.agents/skills/change-initiate/SKILL.md` and
  `.agents/skills/roadmap-develop/SKILL.md`.
- **Proof:** mandatory fresh first review, bounded later review, no separate
  roadmap-review skill, no recursive reviewer, and owner-approved writes.

### Scope element: Owner orientation

- **Audience and need:** owners need a concise mental model of review mode,
  rigor, stages, source, authority, and correction.
- **Document:** `.openspec-kit/README.md`.
- **Proof:** context-isolated fresh-reader observation and link checks.

### Scope element: Canonical standards inventory

- **Audience and need:** maintainers need the factual accepted-standards list
  to match the distributed payload.
- **Document:** only the `Standards model` count and inventory in
  `roadmaps/openspec-governance-kit-v1-brief.md`.
- **Proof:** exact-passage diff, filename, distribution, and link checks.
- **Boundary:** roadmap outcome, sequence, status, proof architecture, and the
  maintained flowchart are already revised target artifacts and are not
  execution writes.

## Implementation Write Set and Evidence Dependencies

### Planned implementation writes

- `.openspec-kit/GOVERNANCE.md`;
- `.openspec-kit/standards/review-and-response.md`;
- `.openspec-kit/standards/planning-and-exploration.md`;
- `.openspec-kit/standards/operations-and-handoffs.md`;
- deletion of `.openspec-kit/standards/feedback-and-corrections.md` after
  migration;
- `.agents/skills/roadmap-develop/SKILL.md`;
- `.agents/skills/change-initiate/SKILL.md`;
- `.agents/skills/plan-review/SKILL.md`;
- `.agents/skills/change-update/SKILL.md`;
- `.agents/skills/change-execute/SKILL.md`;
- `.agents/skills/change-review/SKILL.md`;
- `.openspec-kit/README.md`;
- only the `Standards model` count and inventory in
  `roadmaps/openspec-governance-kit-v1-brief.md`;
- `openspec/changes/unify-governed-review/tasks.md`;
- `openspec/changes/unify-governed-review/evidence.md`; and
- `openspec/changes/unify-governed-review/findings.md` only when Change Review
  produces a material finding.

No accepted specification, roadmap outcome/sequence/status, maintained
flowchart, generated `.codex/skills/`, pending-plan artifact, archive, external
repository, or managed root block is an execution write.

### Evidence dependencies

- roadmap checkpoint `4b5ce79c0a006dda95849de1b92444af26204408` and its
  recorded isolated strategic review;
- this corrected plan's required fresh independent Plan Review checkpoint;
- accepted `roadmap-development`, `governed-work`, `plan-review`,
  `change-initiation`, `change-update`, `change-execution`, and
  `change-review` specifications;
- accepted intake completion `5c4ab5d80c5cf8d6c85d76d99c9fb812d23b233b`;
- current upstream OpenSpec Explore, Update, Apply, Verify, and validation
  behavior;
- current pending installation and exploration overlap state;
- execution and later Change Review checkpoints;
- primary real source-repository route evidence; and
- Mermaid, link, UTF-8, distribution, scope, and diff validation.

## Risks / Trade-offs

- **Automatic review creates ceremony** -> keep all first reviews mandatory
  but calibrate Plan Review rigor and packet size proportionally; keep later
  review bounded when the impact is reliable.
- **Bounded review becomes ceremonial** -> require an exact correction
  identity and directly affected context rather than a diff glance.
- **Bounded review silently becomes full review** -> renew independence when
  the result is widespread, substantively recreated, or cannot be bounded.
- **Independent review recurses** -> only a governing workflow may close an
  episode and freeze one new result; reviewer findings never launch reviewers.
- **Automatic correction exceeds authority** -> require Stage 2 to prove exact
  scope, protected-meaning preservation, effects, risk, and inherited
  authority before routing mutation.
- **Manual review is mistaken for correction approval** -> state that the
  request authorizes review-owned findings, recommendations, and records only;
  require separate exact mutation authority.
- **Stage 2 becomes a shallow verdict step** -> migrate the complete impact-
  assessment sequence, governing recommendation, correction classification,
  affected-surface output, and authority determination into the canonical
  standard.
- **Human and AI input are collapsed** -> preserve source, evidentiary weight,
  and authority even though the disposition method is shared.
- **Adversarial Explore becomes a planner** -> enforce read-only probe output,
  frozen packet input, no authoring conversation, no artifacts, and no
  implementation.
- **Mutation workflows certify themselves** -> require every correction
  identity to return to the review owner.
- **Universal isolation cannot run** -> use an exact manual fresh-task packet
  or an explicit recorded override; never mislabel same-context review.
- **Pending plans inherit stale review assumptions** -> requalify installation
  and exploration after this result instead of editing them now.
- **Distributed rules diverge** -> give the new standard one canonical owner
  and link consumers instead of copying procedures.
- **Plan Review preview is mistaken for acceptance** -> summarize planned
  obligations and invite feedback, but reserve evidence results, human
  acceptance status, and satisfaction decisions for Change Review after
  delivery.

## Migration Plan

1. Verify the accepted intake dependency, roadmap checkpoint, corrected plan
   review checkpoint, pending-plan state, and exact execution scope.
2. Add the shared review-and-response standard and move complete shared rules
   before deleting the prior feedback-and-corrections standard.
3. Update Governance, operations, and planning/exploration links and
   boundaries.
4. Rewrite Plan Review and Change Review around automatic and human-triggered
   entry, mode selection, Stage 2 impact assessment and recommendation,
   authority, acceptance responsibility, and convergence.
5. Update Initiate, Update, Execute, and Roadmap Develop handoffs and return
   identities.
6. Reconcile owner orientation and the exact standards inventory.
7. Exercise the automated evidence, fresh-reader check, strict validation,
   exact scope, and source checkpoint.
8. Stop at automatic fresh Change Review. After acceptance and completion,
   requalify `add-toolkit-installation` and `strengthen-project-exploration`
   under the new contracts before either executes.

Rollback uses the pre-execution Git checkpoint and restores the old standard
and consumers together. A partial state containing both operational owners is
not releasable.

## Open Questions

No owner decision remains in this plan. Execution qualification must verify
that the fresh Plan Review checkpoint is current and that upstream Explore and
Verify composition still support the specified read-only and evidence
boundaries. Any drift that changes those assumptions returns to Change Update.
