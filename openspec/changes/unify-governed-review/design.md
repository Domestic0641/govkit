## Context

The current repository has a safe but asymmetric review baseline:

- Change Initiate classifies and runs autonomous independent plan review.
- Direct Plan Review runs only when the owner asks for it, returns actionable
  findings to Change Update, and does not disposition them.
- Change Update may run an independent reviewer for some human-feedback
  updates and validates its own planning correction.
- Change Review independently reviews completed delivery, dispositions
  findings, and sends remediation to Change Update or Change Execute.
- Every remediation currently returns to a separately invoked fresh Change
  Review, even when a prior review checkpoint can bound what became stale.

Roadmap item 7 replaces that asymmetry with one review architecture for two
different reviewed objects: complete plans and completed delivery. Early
planning began from predecessor review checkpoint `4b520ba7`, which still had
a blocking documentation-routing defect. During this planning action,
`streamline-governance-intake` corrected and bounded-reviewed that defect,
clarified point-form declarations, passed both human acceptances, and reached
review checkpoint `e137aa4`. Completion recovered its partial accepted-spec
synchronization, archived the change, marked roadmap item 6 Done and item 7
Ready, and produced accepted checkpoint `5c4ab5d`. The final accepted shape
used by this plan contains:

- one visible governed frame with target, lifecycle position, phase, mode,
  authority, scope, evidence dependencies, checkpoint, sequence, and owner
  decisions;
- Question, Feedback, and Direction as the only top-level input meanings;
- a complete protected-plan boundary and shared consequence reconciliation;
- Governance as the authority, routing, transition, and stop owner;
- common action-first skill sections and explicit gate fields;
- exact affected-surface sets for material corrections; and
- a compact footer that reports the frame without granting authority.

This plan does not reopen those intake decisions. It consumes them. Review
begins only after Governance has preserved or requalified the frame and the
current review wrapper has passed its exact gate.

### Roadmap trace

- **Objective:** deliver the OpenSpec Governance Kit V1 as a predictable,
  installable, self-hosted governance workflow.
- **Item:** 7, `Unify governed review and lifecycle routing`, in the
  [V1 roadmap](../../../roadmaps/openspec-governance-kit-v1-roadmap.md).
- **Canonical reasoning:** the
  [V1 support brief](../../../roadmaps/openspec-governance-kit-v1-brief.md).
- **Visual reference:** the maintained
  [governance and review flowchart](../../../roadmaps/openspec-governance-kit-v1-flowchart.md).
- **Predecessor:** `streamline-governance-intake`; Review Finding 3 and the
  point-form correction are resolved, both human acceptances passed, and
  completion checkpoint
  `5c4ab5d80c5cf8d6c85d76d99c9fb812d23b233b` is the clean accepted baseline.
  The change is archived, roadmap item 6 is Done, and item 7 is Ready.
- **Present value:** owners and agents can predict who reviews, who
  dispositions, who may mutate, how feedback from people or reviewers is
  treated, and what must happen after a reviewed result changes.
- **Primary real-use scenario:** deliver this change, enter its new initial
  Change Review, disposition any human or isolated-review input, route an
  authorized correction when needed, and review the returned correction
  through bounded non-independent Change Review without another isolated
  reviewer.
- **Later boundary:** `add-toolkit-installation` supplies the first complete
  source flow through Plan Review, possible bounded plan correction review,
  Execute, initial Change Review, and possible bounded delivery correction
  review. `strengthen-project-exploration` must later reconcile its planned
  extension of `planning-and-exploration.md` with the standard ownership
  established here.

### Constraints

- Preserve roadmap development's one internal independent challenge.
- Keep direct eligible owner-requested Plan Review unconditional.
- Keep autonomous Plan Review classifications `required`, `recommended`, and
  `not needed`.
- Use at most one isolated reviewer for an initial review episode.
- Keep bounded correction review in the main governance context.
- Preserve source identity and authority: owner Feedback and reviewer findings
  are both Feedback, but they are not interchangeable records; owner Direction
  may carry authority only after qualification.
- Keep review wrappers read-only for planning and implementation.
- Keep mutation workflows unable to certify their own corrections.
- Keep the whole-model input assessment collapsed. The detailed diagrams below
  are zooms into that existing box, not another lifecycle router.
- Preserve the mechanically advanced Ready status for item 7 and perform no
  additional roadmap mutation during Initiation.

## Goals / Non-Goals

**Goals:**

- Give stable plans and completed delivery parallel review gates with the same
  two review modes and source-preserving disposition method.
- Make Plan Review own autonomous and owner-requested plan review, plan
  feedback dispositions, bounded plan correction review, and stable-plan
  return.
- Make Change Review own initial delivery review, delivery feedback
  dispositions, bounded delivery correction review, and acceptance readiness.
- Give one shared standard operational ownership of protected-plan review
  consequences, initial review, bounded review, reviewer output, dispositions,
  human judgment, records, and correction routing.
- Require every post-review Update or Execute mutation to return an exact
  checkpoint and impact set to its review owner.
- Make owner responses after a stop re-enter Governance assessment or
  authority qualification before mutation.
- Keep the final procedures executable from their common section order and
  exact gate fields.
- Prove the result through the actual Change Review of this change, focused
  route and structure checks, and fresh-reader understanding.

**Non-Goals:**

- No generic worker, orchestration, controller, session database, or hidden
  phase state.
- No isolated planner, execution worker, bounded-correction worker, nested
  worker, or worker per OpenSpec command.
- No automatic finding remediation, owner-decision inference, acceptance,
  completion, archive, or successor initiation.
- No roadmap-review skill or change to roadmap development's review episode.
- No enhanced Explore behavior or execution of
  `strengthen-project-exploration`.
- No installation, upgrade, toolkit synchronization, or execution of
  `add-toolkit-installation`.
- No claim that this change's already-created plan passed the new Plan Review
  gate before that gate existed. The plan receives the current Initiation
  review required by the governing baseline; if a delivery-time plan
  correction occurs without an applicable prior Plan Review checkpoint, it
  enters initial Plan Review rather than mislabeling that review as bounded.
  The later installation work supplies the first end-to-end use of the new
  plan gate from the outset.

## Decisions

### 1. Build on the accepted intake model instead of adding a review router

Governance remains the only universal frame, authority, routing, transition,
and stop owner. The new shared review standard begins after Governance has
classified input and the applicable Plan Review or Change Review gate has
qualified the target.

The review standard does not decide which lifecycle wrapper is eligible from
raw conversation alone. It defines what the active review owner does with a
stable target, feedback or findings, a returned correction, and an owner
response. Plan Review and Change Review state only their local entry,
permitted records, pass, return, mutation, validation, checkpoint, and stop
effects.

**Why:** this preserves the final `streamline-governance-intake` ownership
model and prevents a second router from competing with Governance.

**Alternative rejected:** create a review controller that receives all input
and dispatches lifecycle work. It would duplicate Governance, require hidden
state or broad reconstruction, and wrongly make review own unrelated
conversation input.

### 2. Consolidate review and response rules in one shared standard

Add `.openspec-kit/standards/review-and-response.md` as the complete operational
owner of:

- protected approved-plan meaning and consequence materiality;
- shared impact reconciliation for Feedback and Direction;
- initial independent review classification and packets;
- reviewer isolation, model choice, findings, and verdicts;
- Plan Review and Change Review disposition rules;
- bounded non-independent correction review;
- affected-surface import and correction-return contracts;
- human-judgment criteria;
- pre- and post-execution record rules;
- owner-response re-entry; and
- the no-recursive-independent-review boundary.

Delete `feedback-and-corrections.md` after moving its complete rules and update
every inbound link. Reduce `planning-and-exploration.md` to its upstream
Explore composition and exploration-oriented boundary, with a direct link to
the new review standard for independent review. This preserves a coherent
location for the later `strengthen-project-exploration` plan without leaving
two review owners.

Operations retains exact-path checkpoints, overlap, handoffs, and the local
record placement summary. Governance retains input classification, authority,
routing, stops, and the state declaration/footer. Specifications define
observable behavior but do not copy the operational procedure.

**Why:** materiality, findings, dispositions, and correction review are one
decision system. Keeping them in separate standards creates cross-links and
ownership ambiguity exactly where a fresh agent must predict the route.

**Alternative rejected:** keep both current standards and add a third bounded
review standard. That would layer another policy surface and preserve the
current split.

### 3. Make Plan Review the complete pre-execution review owner

Change Initiate remains responsible for one complete coherent plan,
documentation and evidence planning, strict validation, roadmap trace, and the
frozen initiation checkpoint. It stops at Plan Review and does not select a
reviewer or disposition review output after handoff.

Plan Review then owns:

- autonomous `required`, `recommended`, or `not needed` classification;
- direct `owner-requested` review, which always runs for an eligible target;
- the one initial isolated reviewer when review runs;
- material owner Feedback and reviewer-finding dispositions about the stable
  complete plan;
- correction routing to Change Update;
- initial re-entry when correction happened before a review checkpoint;
- bounded non-independent review when correction happened after a review
  checkpoint; and
- return of a stable plan to plan approval or execution readiness.

Plan Review creates no lifecycle phase. It writes only `plan-review.md` and its
review checkpoint. It never edits planning artifacts or implementation.

**Why:** one wrapper must own both the initial review result and the later
decision about whether a corrected plan is stable. Sending raw findings to
Update makes the mutation workflow both disposition owner and effective
self-reviewer.

**Alternative rejected:** leave autonomous review inside Initiation and use
Plan Review only for direct requests. That preserves two plan-review owners and
two correction return contracts.

### 4. Make Change Review the complete completed-delivery review owner

Change Review distinguishes:

- **initial review:** first completed frozen delivery, one isolated read-only
  reviewer, full plan/requirements/standards/evidence assessment; and
- **bounded correction review:** delivery changed after a Change Review
  checkpoint, same governance context, only changed surfaces and directly
  imported context, no isolated reviewer.

In both modes, Change Review owns material owner Feedback and reviewer-finding
dispositions about completed delivery. It writes findings and evidence, keeps
planning and delivery read-only, routes authorized mutation, and blocks
acceptance while any affected review claim is stale.

An implementation-only correction routes to Change Execute and returns to
bounded Change Review. A plan-changing correction routes to Change Update,
then initial Plan Review when no applicable plan-review checkpoint exists or
bounded Plan Review when one does. Change Execute may resume only after Plan
Review returns a stable corrected plan and applicable execution authority.
The resulting delivery correction returns to bounded Change Review.

**Why:** the review owner must verify the identity and consequences of the
result it reviewed. A new isolated reviewer after every bounded remediation is
more expensive, discards useful stable context, and obscures which claims
actually became stale.

**Alternative rejected:** keep every post-remediation Change Review fresh and
independent. It gives useful independence but repeats the full review, cannot
express a stable unaffected claim set, and does not create Plan Review/Change
Review parity.

### 5. Preserve feedback source and separate assessment from authority

The shared method accepts three relevant inputs at an active review gate:

- material owner Feedback;
- a fresh isolated-review finding, which is advisory Feedback; and
- owner Direction.

All three use the same evidence and consequence assessment. The review owner
records `accept`, `reject`, `defer`, or `pending owner decision` as its own
governing disposition. Source and authority stay distinct:

- owner Feedback requests assessment only;
- reviewer findings supply advice only;
- owner Direction may authorize only the smallest exact result whose scope and
  effects Governance qualifies; and
- the review owner's disposition recommends and routes but does not itself
  grant mutation authority.

Input about an incomplete plan remains with Change Initiate. Input during
active unfinished execution remains with Change Execute. Input about roadmap,
prompt-driven, reviewed, accepted, completed, archived, or another target
remains with its current eligible owner.

**Why:** using one assessment method removes duplicated reasoning without
turning every human suggestion into Direction or every reviewer remedy into
authority.

### 6. Make correction identity the mutation/review interface

Change Update and Change Execute return a compact, exact correction identity:

- prior review checkpoint;
- correction checkpoint;
- changed planning, implementation, documentation, and record surfaces;
- affected requirements and settled decisions;
- directly affected dependencies and operations;
- invalidated validation, evidence, and acceptance claims;
- failure, recovery, rollback, and risk consequences;
- unaffected claims that remain stable; and
- limitations or a reason the correction cannot be bounded.

The review owner verifies this identity against Git, plan, records, and
evidence. It imports only the additional context required to assess the changed
claims honestly. A mutation workflow may validate its implementation or plan,
but that validation is delivery evidence, not correction-review certification.

Every further mutation of the reviewed plan, delivery, or an evidence
dependency that invalidates a review claim produces another correction
identity and another bounded review. Ordinary review-record and checkpoint
writes do not recursively trigger correction review unless they change
reviewed evidence. If the affected set cannot be bounded reliably, review
requalifies a material plan, strategy, or independent outcome.

**Why:** a stable return contract makes bounded review inspectable and prevents
same-context correction review from becoming either a ceremonial diff glance
or an unbounded repeat of initial review.

### 7. Re-enter Governance after every stop

When Plan Review or Change Review stops for missing authority, a required
correction, owner judgment, or an unbounded result, a later owner response does
not jump directly into Update or Execute.

- Exact approval or decision returns to Governance scope and authority
  qualification.
- Changed Direction returns to impact assessment.
- Decline or deferral returns to disposition; it becomes nonblocking only when
  the review owner records that result.
- Unresolved input remains stopped.

**Why:** this directly composes the final intake model and prevents a stopped
proposal from becoming stale or overbroad mutation authority.

### 8. Use these flowcharts as the implementation design

The diagrams adapt the roadmap flowcharts into the exact change-local plan.
They zoom into the whole model's existing input-assessment box and do not
define another router.

#### Shared feedback and correction loop

```mermaid
flowchart TD
    SRC{Source and meaning}
    HF[Human Feedback]
    AF[AI reviewer finding<br/>advisory Feedback]
    DIR[Human Direction]
    AS[Shared assessment<br/>evidence, consequences, affected surfaces]
    POS{Stable target at active gate}
    PR[Plan Review dispositions<br/>complete pre-execution plan]
    CR[Change Review dispositions<br/>completed delivery]
    OTHER[Current lifecycle owner<br/>incomplete plan, active execution, roadmap, other]
    RESULT{Governing result}
    STABLE[No correction or<br/>recorded nonblocking result]
    AUTH{Governance rechecks<br/>scope and authority}
    HOLD[Stop for exact owner<br/>decision or authority]
    RESP{Owner response}
    MUT[Authorized Change Update<br/>or Change Execute]
    RETURN[Correction checkpoint<br/>changed surfaces + impact set]
    BOUNDED[Bounded non-independent review<br/>by the same review owner]
    REFRAME[Requalify plan, strategy,<br/>or independent outcome]

    SRC --> HF --> AS
    SRC --> AF --> AS
    SRC --> DIR --> AS
    AS --> POS
    POS -->|plan at Plan Review| PR --> RESULT
    POS -->|delivery at Change Review| CR --> RESULT
    POS -->|another lifecycle position| OTHER
    RESULT -->|no correction| STABLE
    RESULT -->|correction warranted| AUTH
    RESULT -->|decision required| HOLD
    RESULT -->|material or unbounded| REFRAME
    AUTH -->|qualified| MUT --> RETURN --> BOUNDED --> RESULT
    AUTH -->|not authorized| HOLD
    HOLD --> RESP
    RESP -->|exact approval or decision| AUTH
    RESP -->|changed Direction, decline, or defer| AS
    RESP -->|unresolved| HOLD
```

#### Final Plan Review process

```mermaid
flowchart TD
    PLAN[First complete frozen plan]
    GATE{Plan Review gate}
    CLASS{Trigger}
    NONE[Not needed<br/>record reason, no reviewer]
    RECOMMEND{Recommended review<br/>owner choice}
    DECLINED[Declined<br/>record nonblocking, no reviewer]
    INITIAL[Required, accepted recommended,<br/>or owner-requested]
    ISO[One isolated read-only reviewer]
    OUT[Advisory findings and verdict]
    HF[Material human Feedback<br/>about this stable plan]
    DISP[Plan Review shared assessment<br/>and source-specific disposition]
    RESULT{Result}
    STABLE[Stable plan]
    HOLD[Stop for owner decision<br/>or required correction]
    RESP{Owner response}
    AUTH{Governance qualifies<br/>scope and authority}
    UPDATE[Change Update]
    IMPACT[Plan correction checkpoint<br/>changed surfaces + impact set]
    PRIOR{Prior review checkpoint?}
    BOUNDED[Bounded Plan Review<br/>same context, no isolated reviewer]
    REFRAME[Requalify material plan,<br/>strategy, or outcome]
    READY[Plan approval or<br/>execution readiness]

    PLAN --> GATE --> CLASS
    CLASS -->|not needed| NONE --> STABLE
    CLASS -->|recommended| RECOMMEND
    RECOMMEND -->|accepted| INITIAL
    RECOMMEND -->|declined| DECLINED --> STABLE
    CLASS -->|required or owner-requested| INITIAL --> ISO --> OUT --> DISP
    HF --> DISP
    DISP --> RESULT
    RESULT -->|no correction or nonblocking result| STABLE
    RESULT -->|correction warranted| AUTH
    RESULT -->|decision or required correction| HOLD
    RESULT -->|material or unbounded| REFRAME
    AUTH -->|qualified| UPDATE --> IMPACT --> PRIOR
    AUTH -->|not authorized| HOLD
    HOLD --> RESP
    RESP -->|exact approval or decision| AUTH
    RESP -->|changed Direction, decline, or defer| DISP
    RESP -->|unresolved| HOLD
    PRIOR -->|no| GATE
    PRIOR -->|yes| BOUNDED --> DISP
    STABLE --> READY
```

#### Final Change Review process

```mermaid
flowchart TD
    DELIVERY[First completed frozen delivery]
    ISO[One isolated read-only reviewer]
    OUT[Advisory findings and verdict]
    HF[Material human Feedback<br/>about completed delivery]
    DISP[Change Review shared assessment<br/>and source-specific disposition]
    RESULT{Result}
    STABLE[Stable reviewed delivery]
    HOLD[Stop for owner decision<br/>or required remediation]
    RESP{Owner response}
    AUTH{Governance qualifies<br/>scope and authority}
    KIND{Plan change needed?}
    UPDATE[Change Update]
    PIMPACT[Plan checkpoint + impact set]
    PPRIOR{Applicable prior<br/>Plan Review checkpoint?}
    PINITIAL[Initial Plan Review]
    PBOUND[Bounded Plan Review]
    EXEC[Change Execute]
    DIMPACT[Delivery checkpoint<br/>changed surfaces + impact set]
    DBOUND[Bounded Change Review<br/>same context, no isolated reviewer]
    REFRAME[Requalify plan, strategy,<br/>or independent outcome]
    ACCEPT[Owner acceptance]

    DELIVERY --> ISO --> OUT --> DISP
    HF --> DISP
    DISP --> RESULT
    RESULT -->|no correction or nonblocking result| STABLE
    RESULT -->|correction warranted| AUTH
    RESULT -->|decision or required remediation| HOLD
    RESULT -->|material or unbounded| REFRAME
    AUTH -->|qualified| KIND
    AUTH -->|not authorized| HOLD
    HOLD --> RESP
    RESP -->|exact approval or decision| AUTH
    RESP -->|changed Direction, decline, or defer| DISP
    RESP -->|unresolved| HOLD
    KIND -->|yes| UPDATE --> PIMPACT --> PPRIOR
    PPRIOR -->|no| PINITIAL
    PPRIOR -->|yes| PBOUND
    PINITIAL -->|stable plan + execution authority| EXEC
    PINITIAL -->|another correction or decision| HOLD
    PBOUND -->|stable plan + execution authority| EXEC
    PBOUND -->|another correction or decision| HOLD
    KIND -->|no| EXEC
    EXEC --> DIMPACT --> DBOUND --> DISP
    STABLE --> ACCEPT
```

### 9. Keep review isolation narrow and explicit

Initial Plan Review, initial Change Review, and roadmap development's existing
internal challenge may use isolated reviewers. Bounded correction review,
feedback assessment, Change Update, Change Execute, completion, documentation
edits, and ordinary questions remain in the main governance context.

The initial reviewer is selected before packet construction, receives an exact
frozen checkpoint, and returns only categorized findings and one verdict. A
stronger model or reasoning level may be selected when risk warrants it.
Reviewer findings never trigger another isolated reviewer. Same-context
self-review is never called independent.

**Why:** isolation adds value when challenging a frozen result without the
author's conversation. It adds cost and loses useful stable context for bounded
correction review.

### 10. Preserve one visible record history per lifecycle side

Before execution, `plan-review.md` preserves:

- autonomous or owner-requested trigger;
- initial review packet and reviewer configuration;
- human Feedback and isolated-review findings with stable labels;
- governing dispositions and owner decisions;
- Change Update correction identities;
- bounded Plan Review results; and
- current stable-plan status and limitations.

After execution begins, `findings.md` preserves material Feedback Items and
Review Findings, dispositions, routes, and resolution state. `evidence.md`
preserves actual Change Review, correction, bounded-review, acceptance, and
lifecycle proof.

Passing review with no material item still creates no empty findings file.
Tasks remain delivery-only and contain no review, acceptance, completion,
archive, or roadmap-transition checkbox.

## Documentation Plan

### Scope element: Shared review and response contract

- **Audience and lasting need:** agents maintaining or using the kit need one
  executable source for initial review, bounded correction review,
  source-preserving dispositions, correction returns, and owner-response
  re-entry.
- **Document and location:**
  `.openspec-kit/standards/review-and-response.md`.
- **Action:** `ADD`.
- **References to update:** Governance, operations, planning and exploration,
  the six review-related skills, roadmap development, and the kit README.
  Delete `feedback-and-corrections.md` only after all inbound links move.
- **Proof:** structural ownership and link checks, focused route scenarios,
  strict validation, and a fresh-reader procedure check.

### Scope element: Plan Review procedure

- **Audience and lasting need:** agents invoking or receiving a complete plan
  need to identify trigger, reviewer mode, disposition owner, correction
  return, stable-plan result, and stop.
- **Document and location:** `.agents/skills/plan-review/SKILL.md`.
- **Action:** `UPDATE`.
- **References to update:** Change Initiate, Change Update, Change Execute,
  Change Review, Governance, the kit README, and shared standards.
- **Proof:** section/gate structure checks and plan-flow scenarios covering
  `not needed`, initial isolated review, human and reviewer feedback, owner
  response, Update return, and repeated bounded review.

### Scope element: Change Review procedure

- **Audience and lasting need:** agents reviewing delivery and owners deciding
  remediation or acceptance need to distinguish initial and bounded modes and
  understand plan-changing remediation.
- **Document and location:** `.agents/skills/change-review/SKILL.md`.
- **Action:** `UPDATE`.
- **References to update:** Change Update, Change Execute, Plan Review,
  Governance, the kit README, and shared standards.
- **Proof:** section/gate structure checks and delivery-flow scenarios covering
  initial review, both feedback sources, implementation-only remediation,
  plan-changing remediation, repeated bounded review, and acceptance blocking.

### Scope element: Mutation workflow return contracts

- **Audience and lasting need:** agents applying plan or delivery corrections
  need exact output obligations and a clear prohibition on self-certification.
- **Document and location:** `.agents/skills/change-update/SKILL.md` and
  `.agents/skills/change-execute/SKILL.md`.
- **Action:** `UPDATE`.
- **References to update:** Plan Review, Change Review, operations, and shared
  review rules.
- **Proof:** focused correction-identity assertions and representative
  plan/delivery return scenarios.

### Scope element: First-plan and roadmap review ownership

- **Audience and lasting need:** planning agents need to know where initial
  authorship stops and which existing internal roadmap review remains.
- **Document and location:** `.agents/skills/change-initiate/SKILL.md`,
  `.agents/skills/roadmap-develop/SKILL.md`, and
  `.openspec-kit/standards/planning-and-exploration.md`.
- **Action:** `UPDATE`.
- **References to update:** Plan Review and the kit README.
- **Proof:** ownership and no-recursive-review checks plus strict validation.

### Scope element: Owner lifecycle orientation

- **Audience and lasting need:** owners need a concise explanation of when an
  isolated reviewer runs, why correction review is bounded and not
  independent, who dispositions feedback, and which decisions remain theirs.
- **Document and location:** `.openspec-kit/README.md`.
- **Action:** `UPDATE`.
- **References to update:** direct links to the new shared standard and review
  skills.
- **Proof:** documentation-neighborhood audit, link checks, and one
  context-isolated fresh-reader observation.

### Scope element: Managed agent entry point and maintained roadmap flowchart

- **Audience and lasting need:** all agents need concise routing; roadmap
  readers need the approved target model.
- **Document and location:** `.openspec-kit/templates/agents-block.md`, the
  synchronized root managed block, and the V1 roadmap flowchart.
- **Action:** `NONE`.
- **References to update:** none unless execution finds a direct contradiction.
- **Proof:** compare the final implementation to these surfaces. The managed
  block already routes review through lifecycle owners without copying review
  mechanics, and the roadmap flowchart already depicts the target architecture
  implemented by this plan. Any material contradiction requires Change Update
  before adding an unplanned write.

### Scope element: Canonical roadmap support inventory

- **Audience and lasting need:** roadmap readers need the standards inventory
  to name the shared review standard that the approved target architecture
  actually delivers.
- **Document and location:** the `Standards model` inventory in
  `roadmaps/openspec-governance-kit-v1-brief.md`.
- **Action:** `UPDATE`.
- **References to update:** only the count and filenames in that factual
  inventory; do not change roadmap outcome, sequence, status, proof, or other
  strategy.
- **Proof:** compare the inventory with the delivered standard files and run
  focused roadmap-support link, scope, and diff checks.

## Implementation Write Set and Evidence Dependencies

### Planned implementation writes

- `.openspec-kit/GOVERNANCE.md`;
- `.openspec-kit/README.md`;
- `.openspec-kit/standards/review-and-response.md`;
- `.openspec-kit/standards/feedback-and-corrections.md` (delete after
  migration);
- `.openspec-kit/standards/planning-and-exploration.md`;
- `.openspec-kit/standards/operations-and-handoffs.md`;
- `.agents/skills/change-initiate/SKILL.md`;
- `.agents/skills/plan-review/SKILL.md`;
- `.agents/skills/change-update/SKILL.md`;
- `.agents/skills/change-execute/SKILL.md`;
- `.agents/skills/change-review/SKILL.md`;
- `.agents/skills/roadmap-develop/SKILL.md`;
- `roadmaps/openspec-governance-kit-v1-brief.md` (only the standards-model
  count and inventory);
- `openspec/changes/unify-governed-review/tasks.md`;
- `openspec/changes/unify-governed-review/evidence.md`; and
- `openspec/changes/unify-governed-review/findings.md` only when a material
  execution item warrants it.

Planning artifacts may change only through Change Update after Initiation
creates its checkpoint. Execution does not edit accepted specifications,
roadmap outcome, sequence or status, the maintained flowchart, predecessor
records, pending plans, generated `.codex/skills/`, root project
documentation, installation state, external repositories, or archives. Its
only roadmap-support write is the exact factual standards inventory above.

### Evidence dependencies

- V1 roadmap item 7, the canonical support brief, and the maintained
  flowchart;
- accepted `governed-work`, `plan-review`, `change-initiation`,
  `change-update`, `change-execution`, and `change-review` specifications;
- the current predecessor delivery, review finding, accepted specifications,
  Governance, standards, skills, README, and managed instruction baseline;
- all current inbound links to `feedback-and-corrections.md` and
  `planning-and-exploration.md`;
- the unchanged pending `add-toolkit-installation` and
  `strengthen-project-exploration` plans and their overlapping future write
  sets;
- the exact execution and later review checkpoints;
- stable proposal evidence and acceptance labels; and
- current Git status and unrelated dirt.

Any concurrent change to an implementation write or evidence-dependency path
requires the overlap analysis to determine whether only a focused check must
be repeated or work must stop and be sequenced.

## Risks / Trade-offs

- **The shared standard becomes too broad** -> keep Governance, operations,
  lifecycle skills, and project documentation ownership explicit; use the
  shared standard only for review and response rules that must stay coherent.
- **Bounded review becomes ceremonial** -> require an exact correction
  identity, verify it against Git and records, import directly affected
  context, and requalify when the scope cannot be bounded honestly.
- **Bounded review silently becomes full review** -> record the changed
  surfaces and imported context; treat repeated full import as a reconsideration
  trigger rather than calling it bounded.
- **Same-context review is mislabeled independent** -> reserve
  `independent` for the initial isolated reviewer and use
  `bounded non-independent` consistently in standards, skills, records, and
  owner documentation.
- **The mutation workflow effectively certifies itself** -> require return to
  the review-owning wrapper and keep review wrappers read-only for planning
  and delivery.
- **Owner Feedback is mistaken for authority** -> preserve source and meaning,
  record the review owner's disposition separately, and re-enter Governance
  before mutation.
- **Plan-changing delivery remediation bypasses Plan Review** -> make stable
  initial or bounded Plan Review, selected from the applicable prior
  checkpoint, plus execution authority explicit prerequisites for resuming
  Change Execute.
- **Standard relocation breaks later plans** -> keep a focused
  `planning-and-exploration.md` surface for later exploration work and record
  both pending plans as reconciliation dependencies.
- **The accepted intake baseline drifts before execution** -> re-read
  predecessor completion checkpoint `5c4ab5d` and current accepted specs at
  execution qualification and use Change Update if protected plan meaning or
  an affected path changed.
- **The flowcharts drift from prose** -> treat the diagrams as design
  projections, verify every node and transition against specs and procedures,
  and update the planning artifact through Change Update if the design changes.

## Migration Plan

1. At execution qualification, verify accepted and archived
   `streamline-governance-intake` completion checkpoint `5c4ab5d` and re-read
   its final roadmap transition, resolved Review Finding 3, point-form
   correction, and acceptance results.
2. Reconcile the approved plan through Change Update if the predecessor's
   accepted final shape changes an assumption, path, review consequence, or
   proof obligation recorded here.
3. Add the shared review-and-response standard, move complete review and
   correction rules into it, and keep Governance and operations boundaries
   intact.
4. Rewrite Plan Review and Change Review around their initial and bounded
   gates.
5. Update Initiate, Update, Execute, and Roadmap Develop to compose the shared
   standard and exact return contracts.
6. Remove the old feedback-and-corrections standard only after all inbound
   references point to the new canonical owner; reduce planning and
   exploration without removing the future exploration extension point.
7. Update owner orientation and the support brief's exact standards-model
   count and inventory; verify that the remaining brief, managed block,
   roadmap, and roadmap flowchart remain accurate without edits.
8. Run focused route, ownership, structure, record, link, strict-validation,
   and fresh-reader checks; record actual results in `evidence.md`.
9. Checkpoint execution and stop before initial Change Review.
10. Use the new Change Review itself for the first real isolated delivery
    review. If remediation is authorized, prove the bounded correction loop
    through Change Execute and bounded Change Review.

Rollback is Git revert of the exact execution checkpoint before accepted-spec
synchronization or distribution. Because the migration changes only
source-controlled Markdown procedures and records, rollback restores the prior
review ownership without data migration. If partial execution leaves both old
and new standards referenced, stop without checkpointing that unsafe state;
restore coherence within the approved write set before continuing.

## Open Questions

No owner design decision remains for the planning checkpoint. The dependency
is accepted, archived, and Done at `5c4ab5d`; item 7 is Ready. Execution
qualification must verify that checkpoint and the accepted review contracts
have not drifted. A material difference routes to Change Update; an unchanged
baseline permits execution under the approved plan.
