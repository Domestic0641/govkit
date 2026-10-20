## MODIFIED Requirements

### Requirement: Execution-approved initiation boundary
The pending plan SHALL NOT authorize implementation until automatic Plan
Review has returned a stable result. The owner's confirmation of the protected
planning meaning SHALL authorize Change Execute of that stable, unchanged
checkpoint and its effect envelope, unless the owner withholds execution at
confirmation (plan-only); the record SHALL state which applies. An owner
invocation of `change-execute` for a stable plan SHALL also constitute
plan-and-execute approval once the gates pass.

#### Scenario: Confirmation includes execution
- **WHEN** the owner confirms the protected planning meaning without withholding execution
- **THEN** the proposal records execution authority, and a stable Plan Review later starts Change Execute without another owner question

#### Scenario: Owner invokes execution
- **WHEN** the owner invokes execution for a stable Plan-Reviewed, complete, unchanged, dependency-ready plan
- **THEN** execution records approval and proceeds into Apply without a separate routine approval response

#### Scenario: First plan awaits review
- **WHEN** an Apply-ready first plan passes Initiation's completeness and validation gate
- **THEN** Initiation creates the working commit, hands it automatically to Plan Review Preflight, and does not implement

#### Scenario: Owner requests plan-only approval
- **WHEN** the owner withholds execution at confirmation, or approves the current stable plan after Plan Review without execution
- **THEN** the applicable planning record checkpoints that decision and stops before Apply

#### Scenario: Unfinished initial planning continues
- **WHEN** artifacts remain incomplete or owner input arrives before the first complete plan exists
- **THEN** Initiation continues the same planning action without invoking Update or Plan Review

#### Scenario: Completed initiation receives later feedback
- **WHEN** the first complete plan exists and a planning artifact needs revision
- **THEN** Initiation refuses re-entry and the applicable review or Update route owns the correction

#### Scenario: Implementation is requested before review stabilizes
- **WHEN** the owner asks to implement a plan that has not reached a stable Plan Review result
- **THEN** the request returns to Plan Review instead of bypassing the gate

#### Scenario: Qualified same-context correction follows initiation
- **WHEN** Plan Review routes an authorized correction in the same qualified context without an identity-bearing transfer
- **THEN** Initiation remains terminal, Update owns the plan edit, and Operations may combine the identified Review record with the correction checkpoint without a procedural record-only predecessor

#### Scenario: Review state needs a durable transfer
- **WHEN** another session or environment must recover the exact review state before Update
- **THEN** Operations preserves the applicable checkpoint and supplies it before transfer without reopening Initiation

### Requirement: Plans name anticipated effects and cross-host steps
Change Initiate SHALL record an effect envelope in the design. It SHALL list
every effect delivery may need beyond local delivery inside the approved
paths, each with its host or environment, kind, targets and purpose, limits,
recovery terms under the shared recovery standard, and stop conditions. The
owner's confirmation SHALL approve the envelope; planning itself SHALL perform
none of these effects.

#### Scenario: Delivery needs another host
- **WHEN** a required test or operation must run on a different host or environment
- **THEN** the envelope names that host, the effect kinds, purpose and limits

#### Scenario: A live run needs recovery terms
- **WHEN** the plan proposes a live, paid, external, shared-system or long-running run
- **THEN** its envelope entry adds recovery terms under the shared recovery standard that name what the run holds fixed, its retry budget and its time limit, freeze nothing else, and leave setup the run does not test correctable during execution

#### Scenario: Delivery is local only
- **WHEN** delivery needs nothing beyond editing, building, testing and recording inside the approved paths
- **THEN** the envelope says "Local delivery only."

## ADDED Requirements

### Requirement: Envelope entries are bounded by kind and name sensitive effects
Envelope entries SHALL be described by kind and bounds so that an ordinary
correction or rerun stays inside them. Production, destructive, private-data
and permission-changing effects SHALL be named individually and SHALL NOT be
covered by a kind; the owner's confirmation SHALL preapprove each named one
explicitly.

#### Scenario: A production effect is planned
- **WHEN** delivery includes a production deployment on a remote host
- **THEN** the envelope names that deployment as its own entry rather than relying on a "remote commands" entry

### Requirement: Remote tasks have environment-readiness work
For every task that runs on another host or environment, the plan SHALL
include environment-readiness work, inside the envelope, that checks or
prepares what the host needs (interpreter, dependencies, release files,
staging folders, credentials or login) before the first dependent task.

#### Scenario: Tests run on an RDP host
- **WHEN** a task runs tests on an RDP host
- **THEN** an earlier task checks or prepares that host's interpreter, dependencies, files and login with the fastest faithful check

### Requirement: Kit lifecycle launches and reviews are outside the envelope
The effect envelope SHALL cover model calls that delivery itself makes.
Session handoffs and isolated Stage 1 reviews that the kit routes between
lifecycle workflows SHALL NOT be envelope effects; the plan's confirmed launch
authority and each review workflow's reviewer selection SHALL govern them.

#### Scenario: A local-only plan reaches Change Review
- **WHEN** a plan's envelope excludes paid model calls and Change Review selects a mandatory isolated Stage 1 reviewer
- **THEN** the review launches under its reviewer selection without an envelope stop
