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
    I{Owner input}
    Q[Question<br/>read-only answer]
    FB[Feedback<br/>assess and recommend]
    D[Direction<br/>approval · decision · phase request · correction · sequence]
    IR[Impact reconciliation<br/>affected decisions, consequences, authority, review claims]
    R{Qualified route}

    RM[Roadmap]
    IN[Initiate<br/>first complete plan]
    PR[Plan Review gate]
    EX[Execute]
    CR[Change Review]
    AC[Owner acceptance]
    CO[Complete]

    O --> F --> I
    I --> Q --> F
    I --> FB --> IR
    I --> D --> IR
    IR --> R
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

## How owner input is handled

```mermaid
flowchart TD
    X[Owner message]
    T{Meaning}
    Q[Question]
    FB[Feedback]
    D[Direction]
    S[Inspect and answer<br/>no mutation]
    IR[Shared impact reconciliation]
    C{Classification}
    N[No change warranted]
    W[Within-plan correction]
    M[Material plan change]
    ST[Strategic change]
    IO[Independent outcome]
    A{Current authority covers<br/>all material effects?}
    MU[Apply smallest correction]
    OD[Request exact owner decision]
    UP[Change Update]
    RD[Roadmap Develop]
    NC[Separate change]

    X --> T
    T --> Q --> S
    T --> FB --> IR
    T --> D --> IR
    IR --> C
    C --> N --> S
    C --> W --> A
    A -->|yes| MU
    A -->|no| OD
    C --> M --> OD --> UP
    C --> ST --> RD
    C --> IO --> NC
```

Feedback and Direction use the same consequence analysis. Feedback does not
authorize mutation. Direction authorizes mutation only when the qualified
scope and current authority cover the complete material result.

## Plan Review

```mermaid
flowchart TD
    P[First complete frozen plan]
    G{Plan Review gate}
    NN[Not needed<br/>record reason · no worker]
    RR[Review runs<br/>required · accepted recommended · owner-requested]
    IP[One isolated read-only reviewer]
    V[Advisory findings and verdict]
    DISP[Plan Review dispositions]
    STABLE[Stable plan]
    DEC[Owner decision or correction authority]
    HOLD[Stop<br/>owner decision or required correction remains]
    UP[Change Update mutates plan]
    IMP[Correction checkpoint + affected-surface set]
    BR[Bounded non-independent Plan Review<br/>changed surfaces + directly imported context]
    MORE{Another plan mutation?}
    ESC{Effect still bounded?}
    REQ[Requalify material plan, strategy, or independent outcome]
    READY[Plan ready for approval or execution]

    P --> G
    G --> NN --> STABLE
    G --> RR --> IP --> V --> DISP
    DISP -->|no correction| STABLE
    DISP -->|correction proposed| DEC
    DEC -->|authorized| UP --> IMP --> BR --> ESC
    DEC -->|optional correction declined or deferred<br/>without blocking readiness| STABLE
    DEC -->|decision pending or required correction not authorized| HOLD
    ESC -->|no| REQ
    ESC -->|yes| MORE
    MORE -->|yes — authorized mutation| UP
    MORE -->|mutation needs authority| HOLD
    MORE -->|no| STABLE
    STABLE --> READY
```

The isolated reviewer runs at most once in an independent-review episode.
Every mutation after that review receives bounded correction review. The
bounded review remains in the main governance context and is never called
independent. Directly imported context means only the requirements, decisions,
dependencies, documentation, proof, acceptance, and risk needed to assess the
changed surfaces honestly.

## Change Review

```mermaid
flowchart TD
    D[First completed frozen delivery]
    IR[One isolated read-only reviewer]
    V[Advisory findings and verdict]
    DISP[Change Review dispositions]
    STABLE[Stable reviewed delivery]
    DEC[Owner remediation authority]
    HOLD[Stop<br/>owner decision or required remediation remains]
    KIND{Correction needs a plan change?}
    UP[Change Update]
    PIMP[Plan checkpoint + impact set]
    PBR[Bounded non-independent Plan Review]
    EX[Change Execute]
    IIMP[Delivery checkpoint + impact set]
    CBR[Bounded non-independent Change Review]
    MORE{Another delivery mutation?}
    ESC{Effect still bounded?}
    REQ[Requalify plan, strategy, or independent outcome]
    AC[Owner acceptance]

    D --> IR --> V --> DISP
    DISP -->|no correction| STABLE
    DISP -->|correction proposed| DEC
    DEC -->|optional remediation declined or deferred<br/>without blocking review| STABLE
    DEC -->|decision pending or required remediation not authorized| HOLD
    DEC -->|authorized| KIND
    KIND -->|yes| UP --> PIMP --> PBR --> EX
    KIND -->|no| EX
    EX --> IIMP --> CBR --> ESC
    ESC -->|no| REQ
    ESC -->|yes| MORE
    MORE -->|yes — authorized mutation| EX
    MORE -->|mutation needs authority| HOLD
    MORE -->|no| STABLE
    STABLE --> AC
```

Ordinary edits accumulated during initial execution are reviewed together at
the first Change Review. The bounded-review rule begins after a review
checkpoint exists. A mutation workflow reports what changed and what it may
affect, but it never certifies its own correction.

## Who owns each decision

```mermaid
flowchart LR
    GOV[Governance<br/>frame · authority · routing · transitions · stops]
    REV[Review-owning wrapper<br/>review · dispositions · bounded correction review]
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
wrapper owns dispositions and correction review. The owner retains
consequential choices and approval.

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
- Question is read-only; Feedback requests assessment; Direction may authorize
  a qualified result.
- A material change to settled plan meaning is reconciled before mutation.
- The first stable plan or delivery result may receive one isolated independent
  reviewer.
- Every post-review mutation invalidates the affected review claims.
- Correction review is bounded to changed surfaces and directly imported
  context and is not independent.
- Every later mutation receives another bounded review.
- Mutation workflows do not certify themselves.
- Kit-owned operational skills and managed agent instructions use one concise,
  action-first point-form sequence.
- Every gate names its entry, pass, return, mutation, and stop conditions.
- The full declaration carries approved scope; the compact footer carries the
  visible lifecycle position and never grants authority.
- Small questions, feedback, corrections, and mutations stay inline.
- No hidden controller, generic worker system, nested worker chain, or worker
  per OpenSpec command is part of launch.
- Completion stops before initiating the next roadmap item.
