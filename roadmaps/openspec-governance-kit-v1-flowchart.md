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
    F[Visible governed frame<br/>target · lifecycle · authority · scope · checkpoint]
    OM[Owner message]
    T{Meaning}
    Q[Question<br/>read-only answer]
    FB[Feedback<br/>assess and recommend]
    D[Direction<br/>approval · decision · phase request · correction · sequence]
    RF[Fresh reviewer finding<br/>advisory Feedback from active review]
    IA[Input assessment and disposition<br/>collapsed here · detailed zoom below]
    R{Qualified route}

    RM[Roadmap]
    IN[Initiate<br/>first complete plan]
    PR[Plan Review gate]
    EX[Execute]
    CR[Change Review]
    AC[Owner acceptance]
    CO[Complete]

    O --> F --> OM --> T
    T --> Q --> F
    T --> FB --> IA
    T --> D --> IA
    PR -. fresh finding .-> RF
    CR -. fresh finding .-> RF
    RF -->|returns to its active review wrapper| IA
    IA --> R
    R --> RM
    R --> IN
    R --> PR
    R --> EX
    R --> CR
    R --> CO

    RM -->|approved Ready item| IN
    IN --> PR
    PR -->|stable approved plan| EX
    EX -->|completed delivery| CR
    CR -->|stable reviewed delivery| AC
    AC -->|accepted| CO
    CO -->|stop before successor| F
```

The frame is established once for a coherent work thread. Related turns receive
a small delta check. A target shift, lifecycle boundary, possible material plan
change, expanded authority or consequence, or unreliable checkpoint triggers
full requalification.

The whole model intentionally collapses evidence recovery, consequence
assessment, source-specific disposition, authority qualification, stops, and
correction routing into one `Input assessment and disposition` box. The
detailed zoom below expands that box. It does not add another router.

A fresh reviewer finding is advisory Feedback produced within active Plan
Review or Change Review. It returns to that same review-owning wrapper for
disposition; it is not owner input, Direction, or a new lifecycle request.

## How instructions and the footer preserve the frame

```mermaid
flowchart LR
    SD[Full state declaration<br/>phase · lifecycle · authority · approved scope · checkpoint]
    EL[Eligibility + inputs]
    AG{Authority gate}
    OP[Ordered point-form procedure]
    WR[Permitted writes]
    RG{Review or correction gate}
    VE[Validation + evidence]
    CP[Trusted checkpoint]
    ST[Stop + next eligible action]
    FT[Compact final footer<br/>phase · lifecycle gate · approval evidence · mode · target · checkpoint · next action]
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

Every kit-owned operational skill and managed agent instruction uses concise,
action-first point form. Each gate names its entry condition, passing route,
correction or return route, permitted mutations, and stopping point. Shared
rules are linked rather than copied.

The full declaration establishes or requalifies authority and records the
approved scope. The footer is deliberately smaller: it keeps the current frame
and lifecycle gate visible at handoff, but it never activates a phase, supplies
approval, or authorizes mutation.

## Detailed zoom: how input and reviewer findings are handled

```mermaid
flowchart TD
    X{Input source and meaning}
    Q[Question]
    OF[Owner Feedback]
    RF[Fresh reviewer finding<br/>advisory Feedback from active review]
    D[Owner Direction]
    S[Inspect and answer<br/>no mutation]
    AS[Shared assessment<br/>evidence · consequences · affected claims and surfaces]
    POS{Current lifecycle position}
    IN[Change Initiate owns assessment<br/>no plan or incomplete initial plan]
    PR[Plan Review dispositions<br/>complete pre-execution plan<br/>authorized correction → Change Update → Plan Review]
    EX[Change Execute remains parent<br/>active unfinished execution<br/>plan change → embedded Update qualification]
    CR[Change Review dispositions<br/>completed delivery awaiting review]
    GW[Current eligible workflow<br/>roadmap · prompt-driven · reviewed or accepted<br/>completed · archived · other]
    R{Governing result}
    N[No correction warranted]
    DF[Declined or deferred<br/>and recorded nonblocking]
    C[Correction warranted]
    PD[Pending decision or<br/>required correction]
    U[Material or unbounded result]
    A{Governance rechecks exact<br/>scope, authority, and effects}
    MU[Authorized correction through<br/>the lifecycle route named above]
    HOLD[Stop and request<br/>exact owner decision]
    RESP{Owner response}
    REQ[Requalify plan, strategy,<br/>or independent outcome]
    STABLE[Stable result]

    X --> Q --> S
    X --> OF --> AS
    X --> RF --> AS
    X --> D --> AS
    AS --> POS
    POS -->|no plan or incomplete initial plan| IN --> R
    POS -->|complete plan at Plan Review| PR --> R
    POS -->|active unfinished execution| EX --> R
    POS -->|completed delivery awaiting review| CR --> R
    POS -->|roadmap, prompt-driven,<br/>reviewed, accepted, completed, or other| GW --> R
    R --> N --> STABLE
    R --> DF --> STABLE
    R --> C --> A
    R --> PD --> HOLD
    R --> U --> REQ
    A -->|qualified| MU
    A -->|not yet authorized| HOLD
    HOLD --> RESP
    RESP -->|exact approval or decision| A
    RESP -->|changed direction| AS
    RESP -->|decline or defer| AS
    RESP -->|unresolved| HOLD
```

Material owner Feedback and fresh reviewer findings use the same assessment,
disposition, recommendation, authority, and routing method. Their sources stay
distinct, and neither supplies mutation authority. Owner Direction uses the
same consequence assessment and may authorize only an exact, qualified result.
A message phrased as a question follows the operative Feedback or Direction
route when it actually contains either; an ordinary Question remains
read-only.

Plan Review owns dispositions only for a complete pre-execution plan at its
active gate. Change Review owns them for completed delivery. Outside those
positions, the current governing workflow retains the input. An owner response
after a stop always re-enters assessment or authority qualification before
mutation.

An incomplete initial plan remains with Change Initiate. Active unfinished
execution remains with Change Execute; only a possible protected-plan change
qualifies embedded Change Update, followed by the applicable Plan Review
correction route before execution resumes. Do not collapse those distinct
positions into the phrase `incomplete change`.

## Plan Review

```mermaid
flowchart TD
    P[First complete frozen plan]
    G{Plan Review gate}
    NN[Not needed<br/>record reason · no worker]
    RR[Review runs<br/>required · accepted recommended · owner-requested]
    IP[One isolated read-only reviewer]
    V[Advisory findings and verdict]
    HF[Material owner Feedback<br/>about this complete plan]
    AS[Shared assessment<br/>Plan Review records the disposition]
    R{Plan Review result}
    STABLE[Stable plan]
    AUTH{Governance rechecks<br/>scope and authority}
    HOLD[Stop<br/>owner decision or required correction remains]
    RESP{Owner response}
    UP[Change Update mutates plan]
    IMP[Correction checkpoint + affected-surface set]
    PRIOR{Did an initial review<br/>checkpoint already exist?}
    BR[Bounded non-independent Plan Review<br/>changed surfaces + directly imported context]
    REQ[Requalify material plan, strategy, or independent outcome]
    READY[Plan ready for approval or execution]

    P --> G
    G --> NN --> STABLE
    G --> RR --> IP --> V --> AS
    HF --> AS
    AS --> R
    R -->|no correction or recorded<br/>nonblocking decline or defer| STABLE
    R -->|correction warranted| AUTH
    R -->|pending decision or required correction| HOLD
    R -->|material or unbounded| REQ
    AUTH -->|qualified| UP --> IMP --> PRIOR
    AUTH -->|not yet authorized| HOLD
    HOLD --> RESP
    RESP -->|exact approval or decision| AUTH
    RESP -->|changed direction, decline, or defer| AS
    RESP -->|unresolved| HOLD
    PRIOR -->|no| G
    PRIOR -->|yes| BR --> AS
    STABLE --> READY
```

The isolated reviewer runs at most once in an independent-review episode.
Plan Review dispositions both its advisory findings and material owner
Feedback about the same complete plan through the shared method. A correction
made before any review checkpoint returns to the initial gate; every mutation
after review receives bounded correction review. The bounded review remains in
the main governance context and is never called independent. Directly imported
context means only the requirements, decisions, dependencies, documentation,
proof, acceptance, and risk needed to assess the changed surfaces honestly.

## Change Review

```mermaid
flowchart TD
    D[First completed frozen delivery]
    IR[One isolated read-only reviewer]
    V[Advisory findings and verdict]
    HF[Material owner Feedback<br/>about completed delivery]
    AS[Shared assessment<br/>Change Review records the disposition]
    R{Change Review result}
    STABLE[Stable reviewed delivery]
    AUTH{Governance rechecks<br/>scope and remediation authority}
    HOLD[Stop<br/>owner decision or required remediation remains]
    RESP{Owner response}
    KIND{Correction needs a plan change?}
    UP[Change Update]
    PIMP[Plan checkpoint + impact set]
    PBR[Bounded non-independent Plan Review]
    PAS[Plan Review uses the shared<br/>assessment and disposition method]
    PRFLOW[Continue the Plan Review flow<br/>correction · decision · requalification]
    EX[Change Execute applies<br/>the authorized correction]
    IIMP[Delivery correction checkpoint<br/>changed surfaces + impact set]
    CBR[Bounded non-independent Change Review]
    REQ[Requalify plan, strategy, or independent outcome]
    AC[Owner acceptance]

    D --> IR --> V --> AS
    HF --> AS
    AS --> R
    R -->|no correction or recorded<br/>nonblocking decline or defer| STABLE
    R -->|correction warranted| AUTH
    R -->|pending decision or required correction| HOLD
    R -->|material or unbounded| REQ
    AUTH -->|qualified| KIND
    AUTH -->|not yet authorized| HOLD
    HOLD --> RESP
    RESP -->|exact approval or decision| AUTH
    RESP -->|changed direction, decline, or defer| AS
    RESP -->|unresolved| HOLD
    KIND -->|yes| UP --> PIMP --> PBR
    PBR --> PAS
    PAS -->|stable corrected plan<br/>plus execution authority| EX
    PAS -->|another correction<br/>or owner decision| PRFLOW
    PAS -->|material or unbounded| REQ
    PRFLOW -->|later stable plan<br/>plus execution authority| EX
    KIND -->|no| EX
    EX --> IIMP --> CBR --> AS
    STABLE --> AC
```

Ordinary edits accumulated during initial execution are reviewed together at
the first Change Review. The bounded-review rule begins after a review
checkpoint exists. A mutation workflow reports what changed and what it may
affect, but it never certifies its own correction. After Change Execute, the
bounded Change Review dispositions the returned correction: a stable result
reaches acceptance, another warranted correction re-enters authorization and
execution, a pending decision stops and re-enters through Governance, and an
unbounded result is requalified. A plan-changing correction cannot resume
execution until bounded Plan Review reaches a stable corrected plan and
applicable execution authority.

## Who owns each decision

```mermaid
flowchart LR
    GOV[Governance<br/>frame · authority · routing · transitions · stops]
    REV[Review-owning wrapper<br/>review · source-specific dispositions · bounded correction review]
    IND[Isolated reviewer<br/>advisory findings only]
    MUT[Update or Execute<br/>authorized mutation + impact set]
    OWN[Owner<br/>material approval · choice · acceptance · override]

    GOV --> REV
    REV --> IND
    IND --> REV
    REV --> OWN
    OWN --> MUT
    MUT --> REV
    REV --> GOV
```

The independent reviewer never accepts, rejects, defers, approves, authorizes,
or mutates. The mutation workflow never certifies itself. The review-owning
wrapper owns source-specific dispositions of material owner Feedback and
reviewer findings about its stable target, plus correction review. The owner
retains consequential choices and approval.

## Approved roadmap sequence

```mermaid
flowchart LR
    B[Accepted V1 foundation]
    GI[6. Streamline governance intake<br/>Ready]
    UR[7. Unify governed review<br/>Proposed]
    TI[8. Toolkit installation<br/>Proposed · complete plan must be updated]
    TU[9. Toolkit upgrade<br/>Proposed]
    IC[10. Improvement capture<br/>Proposed]
    PE[Standalone exploration plan<br/>pending post-installation requalification]

    B --> GI --> UR --> TI --> TU --> IC
    TI -. evidence gate .-> PE
```

Installation remains unexecuted until both pre-installation changes are Done,
its plan has been reconciled through Change Update, and the corrected plan has
crossed the new Plan Review gate.

## Invariants to remember

- One visible governed frame per coherent work thread.
- The detailed input-and-findings diagram expands the whole model's collapsed
  assessment box; it is not another router.
- Question is read-only; Feedback requests assessment; Direction may authorize
  a qualified result.
- Material owner Feedback and isolated-review findings use one governing
  assessment and disposition method while retaining distinct sources and
  authority.
- A material change to settled plan meaning is reconciled before mutation.
- The first stable plan or delivery result may receive one isolated independent
  reviewer.
- Every post-review mutation invalidates the affected review claims.
- Correction review is bounded to changed surfaces and directly imported
  context and is not independent.
- Every later mutation receives another bounded review.
- Mutation workflows do not certify themselves.
- Owner approval after a stop returns through authority qualification before
  mutation.
- A plan-changing delivery correction reaches Change Execute only after
  bounded Plan Review returns a stable corrected plan and execution authority.
- An incomplete initial plan remains with Change Initiate; active unfinished
  execution remains with Change Execute.
- Kit-owned operational skills and managed agent instructions use one concise,
  action-first point-form sequence.
- Every gate names its entry, pass, return, mutation, and stop conditions.
- The full declaration carries approved scope; the compact footer carries the
  visible lifecycle position and never grants authority.
- Small questions, feedback, corrections, and mutations stay inline.
- No hidden controller, generic worker system, nested worker chain, or worker
  per OpenSpec command is part of launch.
- Completion stops before initiating the next roadmap item.
