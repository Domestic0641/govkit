## ADDED Requirements

### Requirement: Change Review owns the stable completed-delivery gate

Change Review SHALL own initial delivery review, source-specific dispositions,
bounded delivery correction review, and acceptance readiness for one completed
change. It SHALL keep planning, implementation, and delivered documentation
read-only. A stable reviewed result SHALL reach owner acceptance only when no
blocking finding, required remediation, pending decision, or stale affected
review claim remains.

#### Scenario: First completed delivery reaches initial review
- **WHEN** Change Execute checkpoints completed delivery with no prior Change Review checkpoint
- **THEN** Change Review launches one isolated read-only reviewer and dispositions the returned advisory findings

#### Scenario: Corrected delivery returns
- **WHEN** Change Execute returns a post-review correction checkpoint and affected-surface set
- **THEN** Change Review performs bounded non-independent review without launching another isolated reviewer

#### Scenario: Bounded review passes
- **WHEN** the changed surfaces and directly imported context support the corrected delivery with no blocking item
- **THEN** Change Review records a stable reviewed result and proceeds to remaining Human Acceptance obligations

#### Scenario: Bounded review finds another defect
- **WHEN** bounded Change Review dispositions another warranted correction
- **THEN** it obtains any missing authority, routes the exact remediation, and reviews the next returned correction without another isolated reviewer

## MODIFIED Requirements

### Requirement: Independent review qualification

`change-review` SHALL run only after Change Execute has checkpointed either
first completed delivery or an authorized post-review correction. It SHALL
qualify one exact change from durable artifacts and the current owner
instruction. It SHALL inspect the approved plan, roadmap trace, task and
implementation state, execution evidence and limitations, prior review and
findings, Git scope, applicable standards, exact changed and affected surfaces,
and review-owned paths.

The first completed result SHALL enter initial independent review. A result
with an applicable prior Change Review checkpoint SHALL enter bounded
non-independent review of the correction impact. Repository status alone SHALL
NOT activate either mode, and review SHALL NOT inherit implementation mutation
authority.

#### Scenario: Completed execution enters initial review
- **WHEN** the owner invokes review after first execution has completed and checkpointed its scope
- **THEN** review reconstructs the result independently and declares only findings, evidence, and review-status write authority

#### Scenario: Remediation enters bounded review
- **WHEN** the owner invokes review for a correction returned against a verified prior Change Review checkpoint
- **THEN** review verifies the correction identity and impact set and remains in the main governance context without an isolated reviewer

#### Scenario: Implementation is incomplete
- **WHEN** qualification finds incomplete required execution or correction work
- **THEN** review reports the unmet prerequisite and redirects to execution without pretending to pass

#### Scenario: Correction identity is unreliable
- **WHEN** the returned checkpoint, changed surfaces, or affected-surface set cannot support bounded review
- **THEN** Change Review stops and routes requalification or complete review instead of claiming a bounded pass

### Requirement: Findings and owner-controlled correction routing

Change Review SHALL interpret material owner Feedback and isolated-review
findings through the shared review-and-response standard, preserve their
distinct sources, record governing dispositions in `findings.md`, and record
actual proof in `evidence.md`. Reviewer findings SHALL remain advisory and
owner Feedback SHALL remain assessment-only.

For each warranted correction, Change Review SHALL separately classify
protected-plan effect, consequence, and authority:

- implementation-only correction within the stable plan SHALL route to Change
  Execute and return to bounded Change Review;
- correction requiring planning-artifact revision SHALL route through Change
  Update, initial Plan Review when no applicable plan-review checkpoint exists
  or bounded Plan Review when one does, and then Change Execute only after a
  stable corrected plan and execution authority exist;
- strategic change SHALL route to Roadmap Develop; and
- an independent outcome SHALL route to a separate change.

Change Review findings SHALL NOT cause Change Update to launch another
independent reviewer. Mutation workflows SHALL NOT certify their corrections.
Every returned post-review mutation SHALL receive bounded review, and only the
initial Change Review episode SHALL use an isolated reviewer.

#### Scenario: Owner requests assessment
- **WHEN** completed execution receives owner Feedback without correction Direction
- **THEN** Change Review records the feedback, assesses it with verification evidence, and recommends no change or one exact correction without mutation

#### Scenario: Supplied feedback is already satisfied
- **WHEN** verification shows that the approved plan and implementation already satisfy the feedback
- **THEN** Change Review records the evidence, dispositions no correction, and preserves the stable result

#### Scenario: Review discovers an implementation defect
- **WHEN** initial or bounded review finds delivery that does not match the approved plan
- **THEN** Change Review records the finding and routes only an authorized implementation correction to Change Execute

#### Scenario: Correction requires a planning edit
- **WHEN** an accepted response requires one or more existing planning artifacts to change
- **THEN** Change Review routes the exact authorized plan correction through Change Update and initial Plan Review without a prior plan-review checkpoint or bounded Plan Review with one before Change Execute

#### Scenario: Feedback changes protected plan meaning
- **WHEN** owner input would materially change a settled consequential plan element
- **THEN** Change Review presents the complete impact, recommendation, authority need, and lifecycle route before mutation

#### Scenario: Evidence resolves possible human judgment
- **WHEN** verification evidence, standards, and existing owner decisions determine one authorized response
- **THEN** Change Review resolves and records the item without requesting another owner choice

#### Scenario: Owner authorizes implementation-only remediation
- **WHEN** the owner directs or approves an exact correction that aligns delivery to the stable plan
- **THEN** Change Review routes Change Execute and requires bounded Change Review of the returned impact

#### Scenario: Owner authorizes a changed plan and delivery
- **WHEN** the owner authorizes an exact correction that changes planning artifacts and subsequent implementation
- **THEN** Change Review routes Change Update, waits for stable initial or bounded Plan Review as determined by the prior checkpoint and for execution authority, and then routes Change Execute

#### Scenario: Remediation completes
- **WHEN** correction execution reaches its local checkpoint
- **THEN** bounded Change Review verifies and dispositions the returned changed surfaces and affected claims without another isolated reviewer

#### Scenario: Another correction follows bounded review
- **WHEN** bounded Change Review dispositions and authorizes another delivery mutation
- **THEN** the next Change Execute result returns for another bounded review and the prior unaffected claims remain valid

#### Scenario: Owner responds after a stop
- **WHEN** the owner supplies a decision, approval, changed direction, decline, or deferral after Change Review stopped
- **THEN** the response re-enters shared assessment or Governance authority qualification before any mutation
