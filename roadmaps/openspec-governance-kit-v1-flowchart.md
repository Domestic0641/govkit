# OpenSpec Governance Kit v1 governance and review flowchart

This is a noncanonical visual context snapshot preserved as of reviewed
delivery `26c8c14`. It gives owners and agents a historical mental model of the
target architecture without a continuing synchronization obligation.

The [V1 roadmap](openspec-governance-kit-v1-roadmap.md) is the only canonical
roadmap-layer artifact and controls if this snapshot differs. The linked
[support brief](openspec-governance-kit-v1-brief.md) is also noncanonical.

Current correction: the sequence diagram below is historical. Installation
and recognized-current upgrade are accepted, the former full improvement-
capture item has been replaced by one launch-hardening item, and the obsolete
active exploration plan is recommended for exact owner-authorized abandonment
before launch planning. The canonical roadmap owns the current sequence and
next action.

## The whole model

```mermaid
flowchart TD
    O[Owner stays in one main conversation]
    F[Visible governed frame<br/>target - lifecycle - authority - scope - checkpoint]
    I[Owner input or review finding]
    A[Assess meaning, impact, and authority]
    R{Qualified route}

    RM[Roadmap Develop<br/>roadmap mutation]
    RMR[Roadmap Develop review mode<br/>shared pre-flight and Stage 2]
    IN[Change Initiate<br/>first complete plan<br/>canonical change-layer meaning]
    UP[Change Update<br/>later complete-plan mutation]
    PR[Automatic Plan Review<br/>shared pre-flight and Stage 2]
    EX[Change Execute<br/>completed-delivery mutation]
    CR[Automatic Change Review<br/>shared pre-flight and Stage 2]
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
result enters review automatically. Through that automatic entry, a new
roadmap, first complete plan, and first completed delivery receive a fresh
context-independent Stage 1. Human entry by Feedback, Direction, comment, or
direct invocation always receives bounded Stage 1 in the presiding context and
never permits an isolated reviewer, even for an otherwise fresh target, unless
that invocation explicitly requests isolated, fresh, or sub-agent review.
Review pre-flight and Stage 2 remain in the shared source-workflow context.
Later Stage 1 is bounded to changed and directly affected context when that
boundary is reliable; a new review version receives fresh Stage 1.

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
    PFP[Plan Review pre-flight<br/>scope and review version]
    PFC[Change Review pre-flight<br/>scope and review version]
    PV[Plan Review Stage 1<br/>isolated fresh or shared bounded]
    VV[Change Review Stage 1<br/>Verify plus isolated fresh or shared bounded]
    ST1[Gather findings<br/>preserve source and evidence]
    NONE{Any item requiring<br/>disposition or correction?}
    ST2[Shared-context Stage 2<br/>assess and decide]
    N[No correction<br/>or recorded nonblocking disposition]
    B[Bounded correction warranted<br/>protected meaning preserved]
    M[Material choice, authority gap,<br/>or unbounded consequence]
    A{Existing presiding-workflow<br/>authority covers correction?}
    OWNER{Mutation owner changes?}
    FIN[If mutation owner changes:<br/>finalize source run]
    MUT[Route to linked Change Update<br/>or same-owner Change Execute]
    IMP[Update the working commit<br/>and review-scope packet]
    HOLD[Stop for exact owner<br/>authority or decision]
    STABLE[Finalize one workflow-run commit]

    S --> PR
    S --> CR
    H --> ST1
    PR --> PFP --> PV --> ST1
    CR --> PFC --> VV --> ST1
    ST1 --> NONE
    NONE -->|no; scoped checks pass| N
    NONE -->|yes| ST2
    ST2 --> N --> STABLE
    ST2 --> B --> A
    ST2 --> M --> HOLD
    A -->|yes| OWNER
    OWNER -->|yes| FIN --> MUT
    OWNER -->|no| MUT
    MUT --> IMP --> S
    A -->|no| HOLD
```

Stage 1 may receive human input, workflow findings, or both. Plan Review forms
findings through its proportional review process. Change Review composes
upstream Verify Change. Fresh Stage 1 uses a read-only isolated reviewer;
bounded Stage 1 stays in the shared context. Stage 2 always uses
the same assessment and disposition method for both sources while preserving
their identity and evidentiary weight.

A finding never supplies mutation authority. When a bounded correction
preserves protected meaning and falls within authority already qualified for
the presiding workflow, Stage 2 may route it automatically to the owning
mutation workflow. Otherwise the review workflow stops for new authority or
human judgment. The shared review context writes review records; isolated Stage
1 writes nothing. Change Update and Change Execute perform mutations and
return them for review.

## Plan Review: pre-flight, scope, and proportional intensity

```mermaid
flowchart TD
    P[Every complete-plan mutation]
    PF[Shared-context pre-flight<br/>verify review-scope packet]
    E{First plan or<br/>new review version?}
    FI[Fresh Stage 1<br/>isolated read-only reviewer]
    BR[Bounded Stage 1 in shared context<br/>implemented findings and direct effects]
    RP{Proportional intensity}
    V[Verification]
    FC[Focused challenge]
    DC[Deep challenge<br/>read-only Explore]
    AP[Adversarial premise review]
    OE[Read-only OpenSpec Explore<br/>alternative approaches and premises]
    ST1[Gather human and agent findings]
    NONE{Any item requiring<br/>disposition or correction?}
    ST2[Shared-context Stage 2<br/>assess and decide]
    OK[Stable complete plan]
    AUTH{Correction remains within<br/>qualified planning authority?}
    OWNER{Source mutation owner<br/>already Change Update?}
    FIN[Finalize source run<br/>when owner changes]
    UP[Change Update run]
    IMP[Update working commit<br/>and review-scope packet]
    HOLD[Stop for owner authority,<br/>choice, or requalification]

    P --> PF --> RP
    RP --> V --> E
    RP --> FC --> E
    RP --> DC --> OE --> E
    RP --> AP --> OE
    E -->|yes| FI --> ST1
    E -->|no, boundary reliable| BR --> ST1
    ST1 --> NONE
    NONE -->|no; scoped checks pass| OK
    NONE -->|yes| ST2
    ST2 -->|no correction or<br/>nonblocking disposition| OK
    ST2 -->|bounded correction| AUTH
    ST2 -->|material, unbounded,<br/>or authority missing| HOLD
    AUTH -->|yes| OWNER
    OWNER -->|yes| UP --> IMP --> P
    OWNER -->|no| FIN --> UP
    AUTH -->|no| HOLD
```

Every Plan Review selects intensity proportional to scope, risk, complexity,
uncertainty, and the value of credible alternatives. This calibration applies
to fresh and bounded Stage 1 alike. Deep and Adversarial review compose OpenSpec
Explore to investigate premises and alternatives, but Explore is read-only in
this role: it cannot create artifacts, mutate the plan, implement work, or
receive the authoring conversation.

One fresh isolated Stage 1 runs per review version and governed workflow run.
A reliable bounded correction returns through shared-context pre-flight and is
reviewed only over its implemented findings and direct effects. If correction
creates a new review version, pre-flight starts a new isolated Stage 1 without
resuming the prior reviewer.

## Change Review: verification, isolation, and correction loops

```mermaid
flowchart TD
    D[Every completed-delivery mutation]
    PF[Shared-context pre-flight<br/>verify review-scope packet]
    E{First delivery or<br/>new review version?}
    FI[Fresh Stage 1<br/>isolated read-only reviewer]
    BR[Bounded Stage 1 in shared context<br/>implemented tasks and direct effects]
    UV[Stage 1: upstream Verify Change]
    ST1[Stage 1: receive verification,<br/>workflow, and human findings]
    NONE{Any item requiring<br/>disposition or correction?}
    ST2[Shared-context Stage 2<br/>assess and decide]
    OK[Stable reviewed delivery]
    KIND{Correction changes<br/>protected plan meaning?}
    AUTH{Existing authority<br/>covers correction?}
    FIN[Finalize Change Execute run]
    UP[Linked Change Update run]
    PR[Automatic Plan Review]
    EX[Change Execute]
    IMP[Update working commit<br/>and review-scope packet]
    HOLD[Stop for owner authority,<br/>choice, or requalification]
    AC[Owner acceptance]

    D --> PF --> E
    E -->|yes| FI --> UV
    E -->|no, boundary reliable| BR --> UV
    UV --> ST1 --> NONE
    NONE -->|no; scoped checks pass| OK
    NONE -->|yes| ST2
    ST2 -->|no correction or<br/>nonblocking disposition| OK --> AC
    ST2 -->|correction warranted| KIND
    ST2 -->|material, unbounded,<br/>or authority missing| HOLD
    KIND -->|yes| AUTH
    KIND -->|no| AUTH
    AUTH -->|no| HOLD
    AUTH -->|yes, plan change| FIN --> UP --> PR
    PR -->|stable corrected plan<br/>and execution authority| EX
    AUTH -->|yes, delivery only| EX
    EX --> IMP --> D
```

Ordinary edits accumulated during initial execution are reviewed together at
the first Change Review. A plan-changing delivery correction cannot resume
execution until automatic Plan Review returns a stable corrected plan and the
applicable execution authority is qualified. Each later delivery mutation
returns automatically through Change Review pre-flight when bounded. Review is
limited to the implemented tasks or findings and their direct effects. A new
review version receives a new isolated Stage 1, never a resumed reviewer.

## Who owns each decision

```mermaid
flowchart LR
    GOV[Governance<br/>frame - authority - routing - transitions - stops]
    REV[Review workflow in shared context<br/>pre-flight - Stage 2 - records - routing]
    ADV[Verify or Explore<br/>read-only advisory input]
    MUT[Roadmap Develop, Initiate, Update, or Execute<br/>authorized mutation plus impact set]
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

The shared review workflow dispositions findings and writes review records; it
never mutates reviewed meaning or delivery. Isolated Stage 1, Verify, and
Explore remain read-only and advisory. The mutation workflow never certifies itself. The
owner retains consequential choices, authority expansion, acceptance, and
explicit override.

## Approved roadmap sequence

```mermaid
flowchart LR
    B[Accepted V1 foundation]
    GI[6. Streamline governance intake<br/>Done]
    UR[7. Unify governed review<br/>Active - Change Review;<br/>acceptance pending]
    TI[8. Toolkit installation<br/>Proposed - pending plan needs requalification]
    TU[9. Toolkit upgrade<br/>Proposed]
    IC[10. Improvement capture<br/>Proposed]
    PE[Standalone exploration plan<br/>pending post-installation requalification]

    B --> GI --> UR --> TI --> TU --> IC
    TI -. evidence gate .-> PE
```

Installation remains unexecuted until both pre-installation changes are Done,
its existing plan is reconciled through Change Update, and its corrected plan
receives fresh Plan Review Stage 1 when that reconciliation creates a new
review version. The pending exploration plan must be requalified against
the new review and Explore ownership rules before execution is considered.

## Invariants to remember

- One visible governed frame exists per coherent work thread.
- Question is read-only; Feedback requests assessment; Direction may authorize
  only a qualified result.
- Every governed roadmap, complete-plan, or completed-delivery mutation is
  reviewed automatically.
- Through automatic review entry, a new roadmap, first complete plan, and first
  completed delivery receive isolated, read-only Stage 1.
- Human entry always receives bounded Stage 1 and never dispatches an isolated
  reviewer unless that invocation explicitly requests isolated, fresh, or
  sub-agent review; Stage 2 stays in the shared context.
- One review version receives at most one isolated Stage 1 per governed
  workflow run; findings never resume or recursively dispatch that reviewer.
- Every Roadmap and Plan Review uses proportional intensity; Deep and
  Adversarial Stage 1 compose read-only OpenSpec Explore.
- Human and agent findings enter Stage 1 and receive the same Stage 2 method,
  while their sources and authority remain distinct.
- Findings do not grant authority. Bounded corrections may be routed under
  already-qualified presiding-workflow authority; material changes stop.
- Shared-context review workflows write review records and never mutate
  reviewed meaning or delivery. Isolated Stage 1 writes nothing. Mutation
  workflows return a review-scope packet and never certify themselves.
- Later Stage 1 is bounded only while implemented findings or tasks and their
  directly affected context are reliable; otherwise pre-flight expands scope,
  selects fresh Stage 1, or stops.
- Reviewer findings never trigger recursive isolated review.
- One governed workflow run produces one durable commit and routes one
  consolidated correction batch plus at most one newly introduced-defect
  follow-up batch.
- A plan-changing delivery correction reaches Change Execute only after Plan
  Review returns a stable corrected plan and execution authority.
- The full declaration carries approved scope; the compact footer carries the
  visible lifecycle position and never grants authority.
- No hidden controller, generic worker system, nested worker chain, or worker
  per OpenSpec command is part of launch.
- Completion stops before initiating the next roadmap item.
