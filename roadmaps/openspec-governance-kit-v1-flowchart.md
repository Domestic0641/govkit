# OpenSpec Governance Kit v1 governance and review flowchart

This is the visual companion to the
[V1 roadmap](openspec-governance-kit-v1-roadmap.md) and its
[canonical support brief](openspec-governance-kit-v1-brief.md). It gives owners
and agents a stable mental model of the approved target architecture.

The roadmap owns objective, sequence, status, and next action. The support
brief owns the complete rationale and rules. This page is explanatory and must
be updated when either canonical artifact changes the model.

## The whole model

```mermaid
flowchart TD
    O[Owner stays in one main conversation]
    F[Visible governed frame<br/>target - lifecycle - authority - scope - checkpoint]
    I[Owner input or review finding]
    A[Assess meaning, impact, and authority]
    R{Qualified route}

    RM[Roadmap Develop<br/>roadmap mutation]
    RMR[Roadmap Develop review mode<br/>fresh context or bounded episode]
    IN[Change Initiate<br/>first complete plan]
    UP[Change Update<br/>later complete-plan mutation]
    PR[Automatic Plan Review<br/>fresh workflow owns both stages]
    EX[Change Execute<br/>completed-delivery mutation]
    CR[Automatic Change Review<br/>fresh workflow owns both stages]
    AC[Owner acceptance]
    CO[Change Complete]

    O --> F --> I --> A --> R
    R --> RM --> RMR
    R --> IN --> PR
    R --> UP --> PR
    R --> EX --> CR
    R --> CO
    RM -->|approved Ready item| IN
    RMR -->|stable roadmap| F
    PR -->|stable approved plan| EX
    CR -->|stable reviewed delivery| AC
    AC -->|accepted| CO
    CO -->|stop before successor| F
```

Every completed mutation to a governed roadmap, complete plan, or delivery
result enters review automatically. A new roadmap, first complete plan, and
first completed delivery always receive a fresh context-independent review.
Later review is bounded to changed and directly affected context when that
boundary is reliable; an unbounded or substantively recreated result starts a
new independent-review episode.

The frame is established once for a coherent work thread. Related turns receive
a small delta check. A target shift, lifecycle boundary, possible material plan
change, expanded authority or consequence, or unreliable checkpoint triggers
full requalification.

## How instructions and the footer preserve the frame

```mermaid
flowchart LR
    SD[Full state declaration<br/>phase - lifecycle - authority - approved scope - checkpoint]
    EL[Eligibility and inputs]
    AG{Authority gate}
    OP[Ordered point-form procedure]
    WR[Permitted writes]
    RG{Review or correction gate}
    VE[Validation and evidence]
    CP[Trusted checkpoint]
    ST[Stop and next eligible action]
    FT[Compact final footer<br/>phase - lifecycle gate - approval evidence - mode - target - checkpoint - next action]
    NT[Next related turn<br/>lightweight frame check]
    RQ[Requalify or return to owner]

    SD --> EL --> AG
    AG -->|qualified| OP --> WR --> RG
    AG -->|not qualified| RQ
    RG -->|passes| VE --> CP --> ST --> FT --> NT
    RG -->|correction, requalification,<br/>or owner decision| RQ
    NT -->|frame still reliable| EL
    NT -->|material delta| SD
```

The full declaration establishes or requalifies authority and records approved
scope. The footer keeps the lifecycle position visible at handoff, but never
activates a phase, supplies approval, or authorizes mutation.

## The parallel two-stage review workflows

```mermaid
flowchart TD
    S{Review workflow}
    PR[Plan Review]
    CR[Change Review]
    H[Human review input]
    PV[Proportional Plan Review challenge<br/>fresh context or bounded episode]
    VV[Change Review challenge<br/>upstream Verify plus fresh context or bounded episode]
    ST1[Stage 1: receive findings<br/>preserve source and evidence]
    ST2[Stage 2: assess, evaluate,<br/>and dispose of every finding]
    N[No correction<br/>or recorded nonblocking disposition]
    B[Bounded correction warranted<br/>protected meaning preserved]
    M[Material choice, authority gap,<br/>or unbounded consequence]
    A{Existing presiding-workflow<br/>authority covers correction?}
    MUT[Route to Change Update<br/>or Change Execute]
    IMP[Amend provisional episode commit<br/>changed and affected surfaces]
    HOLD[Stop for exact owner<br/>authority or decision]
    STABLE[Finalize one episode commit]

    S --> PR
    S --> CR
    H --> ST1
    PR --> PV --> ST1
    CR --> VV --> ST1
    ST1 --> ST2
    ST2 --> N --> STABLE
    ST2 --> B --> A
    ST2 --> M --> HOLD
    A -->|yes| MUT --> IMP --> S
    A -->|no| HOLD
```

Stage 1 may receive human input, workflow findings, or both. Plan Review forms
findings through its proportional review process. Change Review composes
upstream Verify Change in its fresh or bounded review context. Stage 2 uses
the same assessment and disposition method for both sources while preserving
their identity and evidentiary weight.

A finding never supplies mutation authority. When a bounded correction
preserves protected meaning and falls within authority already qualified for
the presiding workflow, Stage 2 may route it automatically to the owning
mutation workflow. Otherwise the review workflow stops for new authority or
human judgment. Review workflows write only review records and checkpoints and
remain read-only for reviewed meaning or delivery; Change Update and Change
Execute perform mutations and return them for review.

## Plan Review: mode and proportional rigor

```mermaid
flowchart TD
    P[Every complete-plan mutation]
    E{First plan, unbounded effect,<br/>or substantively recreated result?}
    FI[Fresh isolated Plan Review context<br/>owns Stage 1, Stage 2, records, checkpoint]
    BR[Bounded same-context review<br/>changed and directly affected surfaces]
    RP{Proportional rigor for this review}
    V[Verification]
    FC[Focused challenge]
    DC[Deep challenge]
    AP[Adversarial premise review]
    OE[Read-only OpenSpec Explore<br/>alternative approaches and premises]
    ST1[Stage 1: receive human<br/>and agent findings]
    ST2[Stage 2: disposition each finding]
    OK[Stable complete plan]
    AUTH{Correction remains within<br/>qualified planning authority?}
    UP[Change Update]
    IMP[Amend update episode tip<br/>correction identity and impact set]
    HOLD[Stop for owner authority,<br/>choice, or requalification]

    P --> E
    E -->|yes| FI --> RP
    E -->|no, boundary reliable| BR --> RP
    RP --> V --> ST1
    RP --> FC --> ST1
    RP --> DC --> ST1
    RP --> AP --> OE --> ST1
    ST1 --> ST2
    ST2 -->|no correction or<br/>nonblocking disposition| OK
    ST2 -->|bounded correction| AUTH
    ST2 -->|material, unbounded,<br/>or authority missing| HOLD
    AUTH -->|yes| UP --> IMP --> P
    AUTH -->|no| HOLD
```

Every Plan Review selects rigor proportional to scope, risk, complexity,
uncertainty, and the value of credible alternatives. This calibration applies
to fresh and bounded reviews alike. The highest tier may compose OpenSpec
Explore to investigate premises and alternatives, but Explore is read-only in
this role: it cannot create artifacts, mutate the plan, implement work, or
receive the authoring conversation.

One fresh isolated Plan Review context runs per target generation and top-level
session. A reliable bounded correction returns to that review episode and is
folded into its single commit. If correction invalidates the core judgment or
cannot be bounded, the episode closes and returns a frozen packet for a new
top-level session; it does not launch another fresh context itself.

## Change Review: verification, isolation, and correction loops

```mermaid
flowchart TD
    D[Every completed-delivery mutation]
    E{First delivery, unbounded effect,<br/>or substantively recreated result?}
    FI[Fresh isolated Change Review context<br/>owns Stage 1, Stage 2, records, checkpoint]
    BR[Bounded same-context review<br/>changed and directly affected surfaces]
    UV[Stage 1: upstream Verify Change]
    ST1[Stage 1: receive verification,<br/>workflow, and human findings]
    ST2[Stage 2: disposition each finding]
    OK[Stable reviewed delivery]
    KIND{Correction changes<br/>protected plan meaning?}
    AUTH{Existing authority<br/>covers correction?}
    UP[Change Update]
    PR[Automatic Plan Review]
    EX[Change Execute]
    IMP[Amend execution episode tip<br/>correction identity and impact set]
    HOLD[Stop for owner authority,<br/>choice, or requalification]
    AC[Owner acceptance]

    D --> E
    E -->|yes| FI --> UV
    E -->|no, boundary reliable| BR --> UV
    UV --> ST1 --> ST2
    ST2 -->|no correction or<br/>nonblocking disposition| OK --> AC
    ST2 -->|correction warranted| KIND
    ST2 -->|material, unbounded,<br/>or authority missing| HOLD
    KIND -->|yes| AUTH
    KIND -->|no| AUTH
    AUTH -->|no| HOLD
    AUTH -->|yes, plan change| UP --> PR
    PR -->|stable corrected plan<br/>and execution authority| EX
    AUTH -->|yes, delivery only| EX
    EX --> IMP --> D
```

Ordinary edits accumulated during initial execution are reviewed together at
the first Change Review. A plan-changing delivery correction cannot resume
execution until automatic Plan Review returns a stable corrected plan and the
applicable execution authority is qualified. Each later delivery mutation
returns automatically to the same Change Review episode when bounded. A
renewed fresh review is a new-top-level-session handoff, not a recursive
context launched by the current review.

## Who owns each decision

```mermaid
flowchart LR
    GOV[Governance<br/>frame - authority - routing - transitions - stops]
    REV[Review workflow<br/>Stage 1 intake - Stage 2 disposition - review-mode selection]
    ADV[Verify or Explore<br/>read-only advisory input]
    MUT[Roadmap Develop, Update, or Execute<br/>authorized mutation plus impact set]
    OWN[Owner<br/>material approval - choice - acceptance - override]

    GOV --> REV
    REV --> ADV
    ADV --> REV
    REV -->|bounded correction within<br/>existing authority| MUT
    REV -->|authority or judgment needed| OWN
    OWN --> GOV
    GOV --> MUT
    MUT --> REV
    REV --> GOV
```

The review workflow dispositions findings and writes only review records and
its checkpoint; it never mutates reviewed meaning or delivery. Verify and
Explore remain advisory. The mutation workflow never certifies itself. The
owner retains consequential choices, authority expansion, acceptance, and
explicit override.

## Approved roadmap sequence

```mermaid
flowchart LR
    B[Accepted V1 foundation]
    GI[6. Streamline governance intake<br/>Done]
    UR[7. Unify governed review<br/>Active - strategic correction reviewed;<br/>plan correction next]
    TI[8. Toolkit installation<br/>Proposed - pending plan needs requalification]
    TU[9. Toolkit upgrade<br/>Proposed]
    IC[10. Improvement capture<br/>Proposed]
    PE[Standalone exploration plan<br/>pending post-installation requalification]

    B --> GI --> UR --> TI --> TU --> IC
    TI -. evidence gate .-> PE
```

Installation remains unexecuted until both pre-installation changes are Done,
its existing plan is reconciled through Change Update, and its corrected plan
crosses a fresh Plan Review episode when that reconciliation substantively
recreates the result. The pending exploration plan must be requalified against
the new review and Explore ownership rules before execution is considered.

## Invariants to remember

- One visible governed frame exists per coherent work thread.
- Question is read-only; Feedback requests assessment; Direction may authorize
  only a qualified result.
- Every governed roadmap, complete-plan, or completed-delivery mutation is
  reviewed automatically.
- A new roadmap, first complete plan, and first completed delivery always
  receive one fresh context-independent review.
- One target generation receives at most one fresh review context in a top-
  level session; renewed fresh review is handed to a new session.
- Every Plan Review uses proportional rigor; its adversarial tier may compose
  read-only OpenSpec Explore to challenge premises and alternatives.
- Human and agent findings enter Stage 1 and receive the same Stage 2 method,
  while their sources and authority remain distinct.
- Findings do not grant authority. Bounded corrections may be routed under
  already-qualified presiding-workflow authority; material changes stop.
- Review workflows write only review records and checkpoints and never mutate
  reviewed meaning or delivery. Mutation workflows return a correction
  identity and affected-surface set and never certify themselves.
- Later review is bounded only while changed and directly affected context is
  reliable; otherwise the workflow returns a frozen packet for fresh review in
  a new top-level session.
- Reviewer findings never trigger recursive isolated review.
- One review episode produces one durable commit and routes one consolidated
  correction batch plus at most one newly introduced-defect follow-up batch.
- A plan-changing delivery correction reaches Change Execute only after Plan
  Review returns a stable corrected plan and execution authority.
- The full declaration carries approved scope; the compact footer carries the
  visible lifecycle position and never grants authority.
- No hidden controller, generic worker system, nested worker chain, or worker
  per OpenSpec command is part of launch.
- Completion stops before initiating the next roadmap item.
