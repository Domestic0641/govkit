## MODIFIED Requirements

### Requirement: Execution preserves the governed frame and material plan boundary

Change Execute SHALL remain the parent phase for related Questions, Feedback,
and Direction while approved execution is unfinished. While its frame remains
reliable, Execute SHALL handle related read-only input and authorized delivery
without rereading full Governance. A clear within-plan correction MAY be
applied only when current scope and authority cover it; every required
planning edit SHALL use Change Update and automatic Plan Review before
execution resumes.

Execute SHALL preserve the confirmed intended outcome in its implementation
choices and durable evidence. When user workflow or burden is material, it
SHALL carry out and record the approved checks of the real workflow. A test of
one part SHALL NOT by itself prove the complete workflow or promised burden
reduction. Execute SHALL finish necessary work already required by the plan
when current scope and authority allow it. It SHALL NOT ask the user to perform
work the system can reliably observe, calculate, restore, or perform itself.
A discovery that may require the accepted plan, scope, or authority to change
SHALL use the existing Plan Review Stage 2 route before execution resumes.

Execute SHALL preserve unfinished-delivery Feedback without treating it as
mutation authority. If assessment shows the complete plan must change, Execute
SHALL route the supplied input to Plan Review Stage 2, which determines any
qualified Change Update. Delivery feedback that does not require a plan change
SHALL remain preserved until a completed reviewable result exists, then enter
Change Review Stage 2 directly.

After Execute checkpoints complete delivery, Change Review SHALL inherit the
reliable target, protected plan meaning, evidence dependencies, authority
evidence, checkpoint, outcome invariant, terminal-branch mappings, and exact
factual return automatically and SHALL run its own eligibility, authority,
mode, and review gates. Execute SHALL end its mutation phase before that
handoff and SHALL NOT perform review or treat its footer as review authority.

#### Scenario: Related input arrives during unfinished execution
- **WHEN** a related Question or Feedback arrives while approved execution remains
- **THEN** Execute answers or assesses it without mutation solely from Feedback and continues authorized work when no stop applies

#### Scenario: Direction fixes delivery already required by the plan
- **WHEN** Direction identifies an authorized correction that aligns delivery to unchanged protected plan meaning
- **THEN** Execute applies the smallest correction and includes its exact impact in the later review handoff

#### Scenario: Direction replaces a settled mechanism
- **WHEN** Direction changes protected plan meaning
- **THEN** Execute stops the affected mutation and uses Change Update and automatic Plan Review before any authorized delivery resumes

#### Scenario: Feedback may require a plan correction during execution
- **WHEN** unfinished execution receives Feedback that could make the complete plan inaccurate
- **THEN** Execute preserves the input and routes it to Plan Review Stage 2 before any Change Update

#### Scenario: Delivery feedback awaits a reviewable result
- **WHEN** unfinished execution receives delivery Feedback that requires no immediate plan correction
- **THEN** Execute preserves it until completed delivery exists and then hands it to Change Review Stage 2

#### Scenario: Exact review handoff inherits the execution frame
- **WHEN** Execute has checkpointed complete delivery
- **THEN** Change Review receives the reliable frame and frozen impact packet automatically and enters review only after its own exact gate passes

#### Scenario: Planned workflow check exposes missing system work
- **WHEN** the planned check starting where a real user starts finds work the
  system can safely derive or restore
- **THEN** Execute finishes it when the approved plan already requires it, or
  routes a possible plan change before asking the user to reproduce that work

#### Scenario: Non-workflow delivery preserves its outcome
- **WHEN** a governed change has no material workflow or burden promise
- **THEN** Execute preserves its confirmed intended outcome and result mappings
  without manufacturing a user-workflow check

#### Scenario: Subordinate technical stop remains narrower evidence
- **WHEN** an apparatus or diagnostic arm stops honestly without producing the
  confirmed parent outcome
- **THEN** Execute preserves the narrower result and keeps parent-outcome work
  unfinished unless the stable plan explicitly establishes that result as the
  outcome
