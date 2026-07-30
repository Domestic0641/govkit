# Plan Review Specification

## Purpose

Define direct independent review of one complete Apply-ready OpenSpec plan
before execution without creating another lifecycle phase.

## Requirements

### Requirement: Direct owner-requested plan review always runs for an eligible target

`plan-review` SHALL provide a read-only independent review of one named,
complete, Apply-ready OpenSpec change plan before execution. An eligible
direct request SHALL record trigger `owner-requested` and SHALL NOT assign the
autonomous `required`, `recommended`, or `not needed` classification.
Incomplete, executing, and executed targets SHALL return to their owning
lifecycle workflow without creating competing phase state.

#### Scenario: Owner requests review of an eligible complete plan
- **WHEN** the owner invokes Plan Review for a complete Apply-ready change whose execution has not begun
- **THEN** the skill freezes the checkpoint, records `owner-requested`, and runs one independent review

#### Scenario: Autonomous classification was not needed
- **WHEN** an eligible plan previously recorded autonomous review as `not needed` and the owner directly requests review
- **THEN** Plan Review runs without relabeling or overriding that earlier classification

#### Scenario: Plan is incomplete
- **WHEN** the named change lacks a required complete planning artifact
- **THEN** Plan Review returns the target to Change Initiate and does not create review state

#### Scenario: Execution has begun
- **WHEN** the named change is executing or executed
- **THEN** Plan Review returns the request to Change Execute or Change Review as applicable and does not create a second lifecycle route

### Requirement: Direct review uses the shared advisory method

Plan Review SHALL select an isolated reviewer before building one packet that
contains the complete plan, challenge instructions, relevant evidence, and
the required output contract. It SHALL use automatic isolated review or
manual independent review in a fresh task as transports of that same packet.
The reviewer SHALL remain read-only and SHALL return prioritized findings,
evidence or confidence, suggested remedies, and a verdict.

#### Scenario: Isolated reviewer is available
- **WHEN** the host can provide an appropriate isolated reviewer
- **THEN** Plan Review sends the bounded packet directly and receives the shared structured output

#### Scenario: Isolated reviewer is unavailable
- **WHEN** review cannot run automatically
- **THEN** Plan Review records pending status and returns an exact copyable packet for manual independent review in a fresh task

#### Scenario: Reviewer suggests a correction
- **WHEN** the reviewer returns a remedy or labels a possible human decision
- **THEN** Plan Review preserves it as advisory feedback and grants no correction or decision authority

### Requirement: Plan review uses the pre-execution feedback record

The governing Plan Review workflow SHALL write `plan-review.md` with the
trigger, checkpoint, packet manifest, reviewer configuration and limitations,
findings, evidence, verdict, and status. It SHALL preserve existing human
feedback, governing dispositions, owner decisions, and revision history in
that same pre-execution record. The reviewer SHALL NOT write repository files.

#### Scenario: Existing human feedback is already recorded
- **WHEN** Plan Review runs after pre-execution human feedback was assessed
- **THEN** it appends the independent-review result without replacing the feedback, disposition, decision, or revision history

#### Scenario: Manual review is pending
- **WHEN** the review packet must be carried to a fresh task
- **THEN** the governing workflow may record the pending packet and status before reviewer output arrives

### Requirement: Direct review returns findings without recursive review

Plan Review SHALL return `Ready` and non-actionable optional results directly.
It SHALL send actionable findings or owner-selected optional advice to
Change Update as feedback. Change Update SHALL disposition and recommend or
apply only an authorized correction and SHALL NOT launch another independent
review because Plan Review supplied findings.

#### Scenario: Review is ready
- **WHEN** the reviewer returns `Ready` with no actionable finding
- **THEN** Plan Review records the result and returns control without invoking Update

#### Scenario: Optional advice remains informational
- **WHEN** the reviewer returns only optional advice and the owner has not asked to pursue it
- **THEN** Plan Review records and returns the advice without invoking Update

#### Scenario: Review returns actionable findings
- **WHEN** the reviewer returns a Blocking, Should fix, or possible Human judgment finding
- **THEN** Plan Review sends the complete advisory output to Change Update for one governing response without granting correction authority

#### Scenario: Update receives direct-review findings
- **WHEN** Change Update receives the Plan Review output
- **THEN** it verifies and dispositions the feedback without starting another independent review

### Requirement: Governing workflows share the method without invoking the direct entry point

Change Initiate and Roadmap Develop SHALL apply the shared review method
internally at their own approval boundaries. They SHALL retain their phase,
record, authority, and stop rules and SHALL NOT invoke the owner-facing
Plan Review entry point for autonomous review.

#### Scenario: Initiation autonomously requires review
- **WHEN** Change Initiate classifies its first complete plan as requiring independent review
- **THEN** it runs the shared method internally and retains planning ownership

#### Scenario: Roadmap development recommends review
- **WHEN** Roadmap Develop autonomously classifies a strategic recommendation as `recommended`
- **THEN** it follows its own owner-choice and no-write boundary while using the shared review packet and output contract
