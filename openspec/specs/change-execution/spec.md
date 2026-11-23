# Change Execution Specification
## Purpose

Define uninterrupted implementation, evidence, acceptance preparation, and checkpoint behavior for one approved governed change.

## Requirements

### Requirement: Execution qualification and approval
`change-execute` SHALL qualify exactly one OpenSpec change before execution
entry. It SHALL use the shared governance entry rule and inspect the owner
instruction, approved plan and checkpoint, roadmap relationship, dependencies,
artifact status, task progress, relevant findings and evidence, Git baseline,
and exact implementation, documentation, validation, evidence, and checkpoint
paths.

#### Scenario: Fresh pending plan enters execution
- **WHEN** the owner invokes execution for a complete unchanged dependency-ready pending plan
- **THEN** execution records approval, declares its exact execution scope, and begins implementation without a separate approval response

#### Scenario: Partial approved execution resumes
- **WHEN** the owner invokes execution for an unchanged approved plan with incomplete execution work
- **THEN** execution reconstructs progress and resumes only the remaining approved scope without treating the invocation as approval of new work

#### Scenario: Files show status but do not grant authority
- **WHEN** tasks, implementation, or evidence exist but execution is not invoked or directly continued
- **THEN** those files inform later qualification but do not authorize an execution phase

### Requirement: Proportionate reconstruction of earlier work
On a fresh continuation, execution SHALL use upstream Apply instructions for
context and task progress and SHALL compare claimed completion with the
approved plan, relevant implementation, documentation, findings, evidence, and
action-owned Git history sufficiently to establish a trustworthy remaining
scope. Execution SHALL NOT duplicate a full independent review when these
sources agree.

#### Scenario: Progress evidence agrees
- **WHEN** task status, implementation, Git evidence, and recorded validation coherently establish completed and remaining work
- **THEN** execution resumes the remaining tasks without rerunning a full verification report

#### Scenario: Earlier completion is ambiguous
- **WHEN** checked tasks conflict with code, evidence, or Git history
- **THEN** execution performs focused verification, records the resolved or unresolved state, and does not blindly trust the ledger

### Requirement: Uninterrupted approved execution
Execution SHALL complete all approved implementation, documentation, cleanup,
validation, evidence, and task work while no canonical stop applies. It SHALL
explicitly compose `openspec-apply-change` for installed task discovery and
implementation mechanics. It SHALL continue as far as safely possible, use
risk-justified checks, update task status only as work is proved, and create
one explicit-path provisional working commit at its safe terminal handoff.

#### Scenario: Approved work remains
- **WHEN** incomplete approved work remains and no canonical stop prevents progress
- **THEN** execution continues through the remaining work rather than pausing for convenience

#### Scenario: A genuine blocker limits progress
- **WHEN** a concrete safety, access, external-state, or inseparable-work condition prevents part of execution
- **THEN** execution completes other safe in-scope work and returns the exact blocker without entering partial review

#### Scenario: Execution completes
- **WHEN** all approved implementation and proof obligations are complete
- **THEN** execution checkpoints only its owned paths, plus any separately qualified incoming Review-owned record content for an authorized same-context remediation, and automatically hands the frozen result to Change Review Preflight without selecting review itself

#### Scenario: Plan is stable but continuation is deferred
- **WHEN** Plan Review returns a stable plan with execution permission retained for a later invocation but same-session continuation is not authorized
- **THEN** control returns without starting Change Execute

#### Scenario: Same-context remediation includes a qualified Review record
- **WHEN** Change Review routes an already-authorized remediation in the same qualified context with only identified Review-owned record changes
- **THEN** Execute edits only its delivery surfaces, Operations checks the combined checkpoint scope, and the corrected delivery is committed without an intermediate record-only checkpoint

#### Scenario: Remediation requires an exact transfer
- **WHEN** another session or environment must recover the intermediate Change Review record before remediation
- **THEN** Operations preserves and supplies the applicable checkpoint before Execute continues

### Requirement: Exceptional execution discovery routing
Upstream Apply progress SHALL NOT be described as producing governed findings.
Ordinary execution observations, task progress, and proof SHALL be recorded as
evidence. When execution instead discovers an implementation defect, false
plan assumption, unforeseen barrier, new consequence, or genuine blocker, it
SHALL classify that exceptional discovery before choosing a route.

#### Scenario: Implementation defect is already in scope
- **WHEN** implementation violates an adequate approved requirement and its correction is within the approved execution scope
- **THEN** execution fixes and validates it without manufacturing a planning update

#### Scenario: Learning invalidates the plan
- **WHEN** execution discovers a false assumption, unintended consequence, material risk, complexity increase, or proof defect in the approved plan
- **THEN** it automatically obtains an exact Update proposal and requests only the approval required for that declared correction sequence

### Requirement: Existing approval covers corrections for the same result
Execution SHALL use the existing approval for the approved result, the listed
delivery files or areas, and directly related rules or files that must change
to keep the result consistent. Within that boundary it SHALL fix
implementation defects, use an embedded Update when planning artifacts must be
changed to describe the corrected result accurately, and repeat only the
evidence made unreliable by the correction without requesting routine
approval.

#### Scenario: A correction makes the plan inaccurate
- **WHEN** an in-scope implementation correction makes an approved design
  sentence, task, or evidence description inaccurate without changing the
  approved result or adding an important effect or risk
- **THEN** execution updates the affected planning artifacts and continues the
  correction and validation under the existing approval

#### Scenario: A task is split without new obligations
- **WHEN** a tracked task proves to contain separately verifiable parts and splitting it adds no requirement, effect or proof obligation
- **THEN** execution keeps the original task line and label, adds nested subtasks labelled from it that together carry its check and pass condition, checks the parent only after every subtask is checked, records the split in `evidence.md`, and continues under the existing approval

#### Scenario: A correction exceeds the existing approval
- **WHEN** a correction would introduce a new capability, external effect,
  permission, destructive operation, or importantly different risk
- **THEN** execution preserves safe in-scope progress and returns for an exact
  owner decision before making that change

### Requirement: Execution maintains the durable evidence record
Once execution begins, execution SHALL create or continue the change-local
`evidence.md`. It SHALL record the approved result and scope, implementation
checkpoint, automated commands and observations, actual results, relevant
paths or commits, and limitations.

#### Scenario: Automated validation runs
- **WHEN** execution runs an approved validation or real-use check
- **THEN** it records the full Automated Evidence label, claim, command or
  observation, result, relevant path or commit, and limitation in
  `evidence.md`

#### Scenario: Feedback correction is implemented
- **WHEN** execution performs an authorized correction for a durable Feedback
  Item or Review Finding
- **THEN** tasks and evidence link that full label and record the actual
  correction without copying the complete assessment

#### Scenario: Human acceptance is still pending
- **WHEN** automated checks pass but owner-visible judgment remains
- **THEN** execution records the remaining full Human Acceptance label without
  marking it passed or adding it as an incomplete delivery task

### Requirement: Documentation plan delivery
Execution SHALL complete documentation in the same task-ledger loop as
implementation, validation, and cleanup. Each documentation task SHALL point
to the approved plan entry that supplies its audience, owning document,
affected links, and proof. Execution SHALL consult that entry while completing
the task; it SHALL NOT create a separate documentation pass after the task
ledger is complete.

#### Scenario: Approved documentation actions are delivered
- **WHEN** execution completes implementation whose plan contains add, update, delete, and no-op documentation entries
- **THEN** it completes and validates the associated documentation tasks in the normal task loop, records the justified no-op, and records the task evidence

#### Scenario: Actual implementation changes the documentation plan
- **WHEN** execution discovers that the approved canonical owner or audience is materially wrong
- **THEN** it obtains the bounded Update disposition before applying the changed documentation plan

#### Scenario: Documentation detail remains within plan
- **WHEN** execution discovers a clearer heading, link target, or wording choice that preserves the approved audience, owner, action, and consequence
- **THEN** it applies and validates that detail without requiring a planning update

#### Scenario: Planned reference is stale
- **WHEN** a canonical document changes and an approved direct link or copy still points to obsolete or contradictory guidance
- **THEN** execution reconciles that reference or records the exact blocker before declaring documentation work complete

#### Scenario: Execution completes a substantive writing check
- **WHEN** execution materially rewrites an instruction
- **THEN** it applies the documentation requirements and same-context rewrite before validation, records the target reconciliation and limitations, and later stops for independent lifecycle review

#### Scenario: Fresh-reader recommendation expands scope
- **WHEN** rewriting reveals a possible behavior, permission, workflow, or documentation-system change outside the approved plan
- **THEN** execution records the issue and follows the normal correction route without applying it under writing authority

### Requirement: Owner-selected immediate feedback implementation
After completed execution, material owner Feedback and qualified Direction
SHALL enter Change Review Stage 2 directly, while Verify and review-workflow
findings SHALL originate in Stage 1 and remain advisory. Qualified owner
Direction or the presiding execution workflow's existing authority MAY permit
correction only after Change Review Stage 2 verifies the exact scope,
protected-plan effect, consequence, and authority.

#### Scenario: Feedback fits the approved plan and authority exists
- **WHEN** Change Review dispositions an implementation defect whose exact correction aligns delivery to the stable plan and remains within qualified execution authority
- **THEN** it routes Change Execute automatically and reviews the returned impact

#### Scenario: Direct remediation follows first review
- **WHEN** remediation implements the consolidated finding dispositions after the first Change Review pass
- **THEN** execution amends the safe unpublished working commit and records the base, exact remediation, invalidated claims, affected evidence, and limitations for Change Review Preflight

#### Scenario: Feedback makes the plan inaccurate
- **WHEN** required delivery correction materially changes approved planning while preserving the broader result
- **THEN** Change Update returns the plan to automatic proportional Plan Review and Change Execute resumes only with a stable corrected plan and authority

#### Scenario: Feedback introduces an undecided consequence
- **WHEN** correction leaves an important scope, architecture, permission, risk, destructive effect, or external effect unresolved
- **THEN** Change Execute leaves it unapplied while Change Review and Governance obtain the exact missing decision

### Requirement: Execution preserves the governed frame and material plan boundary
Change Execute SHALL remain the parent phase for related Questions, Feedback,
and Direction while approved execution is unfinished. While its frame remains
reliable, Execute SHALL handle related read-only input and authorized delivery
without rereading full Governance. A clear within-plan correction MAY be
applied only when current scope and authority cover it; every required
planning edit SHALL use Change Update and automatic Plan Review before
execution resumes.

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

### Requirement: Every completed execution mutation returns exact review impact
Change Execute SHALL automatically hand first delivery or any later authorized
delivery correction to Change Review through the current governed-workflow-run
working commit.

#### Scenario: First delivery completes
- **WHEN** Change Execute checkpoints the first completed delivery
- **THEN** it automatically hands the frozen result to Change Review for isolated first-delivery Stage 1

#### Scenario: Bounded remediation completes
- **WHEN** Change Execute completes a correction whose effects remain reliably bounded
- **THEN** it returns a bounded continuation identity and impact set for Change Review verification

#### Scenario: Remediation makes delivery effectively new
- **WHEN** an authorized correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the delivery baseline
- **THEN** it returns an effectively-new identity rather than launching a reviewer

#### Scenario: Consequences cannot be bounded
- **WHEN** execution cannot determine a reliable affected-surface set
- **THEN** it returns an unbounded identity and Change Review cannot claim a bounded pass

### Requirement: Execution uses the minimum sufficient faithful implementation
Within a stable Plan-Reviewed change, Change Execute SHALL choose the smallest
implementation that completely satisfies the approved requirements, tasks,
safeguards, documentation, and proof.

#### Scenario: Two implementations satisfy the stable plan
- **WHEN** one directly supported implementation fully satisfies the stable plan with less complexity and no weaker behavior, safety, documentation, or proof
- **THEN** Change Execute selects that implementation and records the evidence needed for Change Review

#### Scenario: Smaller implementation omits reviewed work
- **WHEN** a smaller implementation would omit or weaken an approved requirement, task, safeguard, document, or proof obligation
- **THEN** Change Execute retains the required work or routes a genuine plan contradiction through Change Update instead of silently re-scoping delivery

### Requirement: Execution preserves the meaning and authority of planned evidence
Change Execute SHALL perform only research, prototypes, experiments, or other
observations authorized by the stable plan and current permission. It SHALL
record actual conditions, provenance, observations, limitations, evidence
reuse, and result meaning without redefining frozen claims after results are
known or inferring value, causality, production fitness, or generality beyond
the observed conditions.

#### Scenario: Execution produces an unexpected observation
- **WHEN** authorized evidence contradicts or falls outside the frozen claim
- **THEN** execution preserves the observation and limitation and routes any new hypothesis as exploratory rather than rewriting the original prediction

#### Scenario: Planned evidence requires new authority
- **WHEN** an evidence task needs data access, human participation, telemetry, worker dispatch, or external effects not currently authorized
- **THEN** execution stops for the exact authority instead of treating the plan or evidentiary value as permission

#### Scenario: Experiment reaches its declared stop condition
- **WHEN** the decision is resolved or no plausible next result can repay further effort
- **THEN** execution stops the evidence sequence and records the result without continuing because of sunk cost

#### Scenario: External failure report cannot be reproduced locally
- **WHEN** authorized execution inspects a relevant practitioner report but the planned local check does not reproduce its reported failure
- **THEN** execution records the report and local observation separately without declaring the report false or the local risk resolved beyond tested conditions

### Requirement: Change Execute preserves the checked setup and every attempted run
Before implementing experiment apparatus, Change Execute SHALL verify every
prerequisite that the reviewed plan places before build. Before scored
observations begin, Change Execute SHALL complete the planned checks, freeze
the approved setup and protocol, and record assignments before dispatch.
During the run it SHALL preserve safe, useful diagnostics and enforce the
planned terminal and summary rules.

#### Scenario: A check fails before scoring
- **WHEN** an applicable setup, route, containment, diagnostic, or state check fails before scored observations begin
- **THEN** Change Execute records the attributable stop and collects no scored observation under that setup identity

#### Scenario: A scored run becomes invalid
- **WHEN** a defect or incomplete schedule invalidates a generation after scoring begins
- **THEN** Change Execute preserves the invalid generation and its bounded technical evidence, exposes no experiment comparison, quarantines any premature summary, and stops unless a new generation is allowed

#### Scenario: A technical successor is already allowed
- **WHEN** the failure, repair, repeated checks, unchanged decisions, and remaining cumulative limits all match a reviewed finite recovery envelope
- **THEN** Change Execute records the predecessor and successor identities, applies the declared repair and checks, and may run the successor without another owner approval

#### Scenario: A successor exceeds its approval
- **WHEN** a proposed repair exceeds a limit, responds to a treatment result, or changes an approved claim, comparison, subject, assignment, scoring rule, permission, privacy boundary, containment boundary, or material risk
- **THEN** Change Execute stops before repair or dispatch and returns the proposed change for a new owner decision and reviewed plan

#### Scenario: Pre-build prerequisite is missing
- **WHEN** implementation is about to begin but a reviewed prerequisite assigned to the pre-build gate has no required evidence
- **THEN** Change Execute stops before building apparatus and records the missing prerequisite

#### Scenario: Derived value does not match its authoritative observation
- **WHEN** result assembly produces a decision-critical value that conflicts with the preserved authoritative observation under the frozen derivation
- **THEN** execution refuses comparison admission and records the attributable evidence-path failure

#### Scenario: Unobserved runtime setting is only a limitation
- **WHEN** actual runtime identity cannot be observed, the claim does not depend on it, and the plan permits the limitation
- **THEN** execution records requested and selected settings plus the unavailable actual value and continues without claiming verification

#### Scenario: Permission enables the planned runtime observation
- **WHEN** a required runtime observation is possible but blocked only by missing permission
- **THEN** execution continues only after obtaining authority and performing the planned observation

#### Scenario: Manual comparison would replace the checked scorer
- **WHEN** the executable scorer cannot produce the planned result because it omits a frozen decision rule
- **THEN** execution stops without using a manual calculation as the experiment's score authority

### Requirement: Execution rechecks proof hardening against the parent decision
Before implementing further material proof hardening after a cumulative warning
signal, Change Execute SHALL return to the canonical parent-relative
methodology reassessment. It SHALL continue only when the next work remains
inside the reviewed plan and directly advances a required decision or risk;
otherwise it SHALL simplify or stop, or route a proposed split or independent
promotion through the existing owner and planning gates.

#### Scenario: Proof infrastructure becomes a material workstream
- **WHEN** execution has added material proof-specific code and the next correction still does not approach the decision-bearing action
- **THEN** execution stops further hardening and routes the parent-relative reassessment without treating sunk effort as authority

### Requirement: Execution stops when a series of fixes would change the approved plan
Execute SHALL consider the combined effect of corrections, not only each correction by itself. If a series of fixes would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden, or maintenance commitment, Execute SHALL stop the affected work and use the existing Plan Review Stage 2 to Change Update to Plan Review route.

#### Scenario: Corrections materially enlarge the route
- **WHEN** a series of individually reasonable fixes would make the total implementation materially different from the approved plan
- **THEN** Execute stops the affected work and requests existing plan reconsideration rather than assuming added scope

### Requirement: Change Execute resumes the bound isolated workspace
Change Execute SHALL enter or resume the branch bound by Change Initiate,
verify its trusted stable-plan checkpoint and current tip, and keep delivery
and remediation on that lineage. It SHALL exclude unrelated active-checkout
work and SHALL NOT create a second change branch, nested worktree, automatic
rebase, or conflict resolution. Execute SHALL apply the selected publication
cadence to durable execution checkpoints.

#### Scenario: Execute resumes an existing bound worktree
- **WHEN** one matching governed workspace contains the stable plan tip
- **THEN** Execute uses it and verifies repository, worktree, branch, and `HEAD` before consequential commands

#### Scenario: First publication has no suitable upstream
- **WHEN** authorized first publication finds no upstream or an upstream that targets the default branch
- **THEN** Execute resolves the authorized repository and same-named destination independently, configures only the qualified association when needed, and uses exact non-force publication with independent tip verification

#### Scenario: Balanced execution publishes for Paseo reliance
- **WHEN** `balanced` is selected and Paseo needs the exact execution checkpoint remotely
- **THEN** Execute publishes and verifies that checkpoint while leaving unrelated speculative checkpoints local

#### Scenario: Always execution publishes a durable checkpoint
- **WHEN** `always` is selected and Execute creates a validated durable checkpoint
- **THEN** Execute publishes and verifies that exact checkpoint before continuing past the publication boundary

#### Scenario: Paseo comparison base is stale under manual
- **WHEN** `manual` is selected, the published default branch does not contain the governed branch's qualified base, and no exact push is authorized
- **THEN** Execute performs no remote mutation and reports that Paseo's displayed diff cannot establish the change's bounded contents

#### Scenario: Paseo comparison base is current under manual
- **WHEN** `manual` is selected and the published default branch contains the governed branch's qualified base
- **THEN** Execute reports the relationship as current and may treat the displayed comparison as bounded without performing a remote mutation

#### Scenario: Manual publication is separately authorized
- **WHEN** `manual` is selected and the owner exactly authorizes the safe publication needed to correct an insufficient Paseo comparison base
- **THEN** Execute publishes and verifies only the authorized refs and then reassesses the actual comparison relationship

#### Scenario: Remote-only resumption
- **WHEN** the qualified published change checkpoint exists remotely but no local workspace exists
- **THEN** Execute materializes the established branch at that exact checkpoint instead of branching from the current default branch

#### Scenario: Unpublished checkpoint is unavailable
- **WHEN** resumption occurs on another machine and the qualified checkpoint was never published or otherwise transferred
- **THEN** Execute reports the unavailable checkpoint and stops without reconstructing the change from the default branch

#### Scenario: Pi mid-session move is unproven
- **WHEN** the installed Pi version is not directly proven to update agent commands, Git identity, autocomplete, and displayed branch after a cwd change
- **THEN** Execute starts or resumes a fresh Pi session whose initial working directory is the governed worktree

#### Scenario: Unrelated checkout is dirty
- **WHEN** unrelated active work exists outside the governed worktree and does not affect the change's paths or evidence
- **THEN** Execute leaves it untouched and excludes it from staging, validation claims, and the delivery checkpoint

#### Scenario: Execution supplies a declared cross-change trial candidate
- **WHEN** the stable plan declares optional compatibility work or ordinary qualification selects this change to satisfy another change's bounded deferred observation
- **THEN** Execute preserves its own bound branch, checkpoints an exact candidate tip, and hands the composition inputs and evidence obligations to the shared disposable-trial procedure without integrating either change

### Requirement: Execution applies proportionate tests and verification and an approved repository-wide cleanup
Change Execute SHALL apply the canonical proportional tests-and-verification
rule when building approved tests or supporting apparatus, including unit or
integration tests, fixtures, mocks, snapshots, harnesses, and temporary or
canary repositories. Their implementation and combined construction, setup,
execution, diagnosis, cleanup, and maintenance burden SHALL remain
proportionate to the importance of the accepted behavior and its credible
regression risk.

#### Scenario: Execution builds approved verification
- **WHEN** delivery adds or materially revises an approved automated check
- **THEN** execution uses the cheapest faithful implementation for its accepted behavior and credible regression risk and avoids test machinery whose recurring burden exceeds its distinct protection

#### Scenario: A family has distinct high-value protection
- **WHEN** current evidence shows that a test family is the cheapest faithful protection for a credible safety, permission, privacy, migration, recovery, integration, platform, or release risk
- **THEN** execution retains the family and records its value, trigger, burden, and reconsideration condition

#### Scenario: A family contains removable decision apparatus
- **WHEN** current evidence shows that test machinery serves a completed investigation and no longer uniquely protects accepted behavior
- **THEN** execution simplifies, consolidates, re-tiers, or removes it while preserving any focused checks that still earn retention

#### Scenario: A test only asserts ordinary prose wording
- **WHEN** a retained check searches a human-authored document for prescribed words or phrases without a stable machine consumer
- **THEN** execution removes or replaces it and uses inspection, behavioral evidence, or the required review for the underlying claim

#### Scenario: Repository-shaped apparatus is retained
- **WHEN** a fixture or temporary or canary repository is the cheapest faithful protection for discovery, installation, upgrade, migration, recovery, or another named repository-level behavior
- **THEN** execution retains only the necessary contents and lifecycle and records its total burden and reconsideration condition

#### Scenario: The inventory finds no justified change in one family
- **WHEN** one assessed family already has proportionate cost and distinct regression value
- **THEN** execution may retain it unchanged while continuing the repository-wide assessment and delivering justified cleanup elsewhere

#### Scenario: Delivery changes a family’s role

- **WHEN** an approved implementation changes a family’s protected risk, apparatus, trigger, limitation, or reconsideration condition
- **THEN** execution updates the maintained project guidance while leaving file and tier membership in the executable inventory

### Requirement: Change Execute uses the already-open canonical worktree
Change Execute SHALL mutate only in the unique registered worktree for the reviewed canonical branch and checkpoint, using generic Git placement plus its independent execution cleanliness, authority, dependency, and checkpoint gates.

#### Scenario: Correct open worktree executes
- **WHEN** the owner-started or launched session is in the reviewed canonical worktree and all execution gates pass
- **THEN** execution proceeds without a Paseo health or inventory check

#### Scenario: Wrong placement refuses
- **WHEN** execution starts from the primary checkout, wrong branch, wrong worktree, or ambiguous same-branch placement
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement refuses and identifies the expected reviewed lineage without launching another agent unless the owner has approved a session-handoff launch for that transfer

### Requirement: Execution and delivery handoff are roadmap-pointer independent
Change Execute SHALL qualify current owner authority, stable complete
unchanged plan, actual task progress, real prerequisite evidence, overlap, Git
placement and permitted effects from the owning change records. It SHALL NOT
require recurring roadmap reads or roadmap status/command coherence, and SHALL
perform no roadmap mutation at delivery.

#### Scenario: Update then stable review resumes
- **WHEN** Update and Plan Review produced a stable corrected plan and applicable execution authority exists while the roadmap still points to Update
- **THEN** Execute resumes the qualified remaining change work without pointer repair

#### Scenario: Roadmap-origin delivery completes
- **WHEN** the qualified roadmap-origin change finishes delivery
- **THEN** Execute hands off the scoped delivery without a roadmap status or command edit

#### Scenario: Real execution gate fails
- **WHEN** the plan is unstable, schema state invalid or a real prerequisite or grant missing
- **THEN** Execute stops the affected effect regardless of any Ready or Active roadmap label

### Requirement: Explicit execution invocation approves or resumes only eligible unchanged plans
For a complete unchanged pending plan, explicit execution invocation SHALL
constitute plan-and-execute approval. For an already approved partially
executed plan, explicit invocation SHALL authorize resumption of the unchanged
approved execution scope without reapproving it. A changed plan, completed
execution, missing dependency, unsafe overlap, or other ineligible state SHALL
be redirected before state-changing execution entry.

#### Scenario: Fresh pending plan enters execution
- **WHEN** the owner invokes execution for a complete unchanged dependency-ready pending plan
- **THEN** execution records approval, declares its exact execution scope, and begins implementation without a separate approval response

#### Scenario: Partial approved execution resumes
- **WHEN** the owner invokes execution for an unchanged approved plan with incomplete execution work
- **THEN** execution reconstructs progress and resumes only the remaining approved scope without treating the invocation as approval of new work

#### Scenario: Files show status but do not grant authority
- **WHEN** tasks, implementation, or evidence exist but execution is not invoked or directly continued
- **THEN** those files inform later qualification but do not authorize an execution phase

### Requirement: Conflicting progress evidence receives focused verification
When task status conflicts with implementation or evidence, prior work is
materially ambiguous, ownership cannot be established, or risk warrants
stronger proof, execution SHALL use focused inspection or upstream Verify
analysis to determine what is actually complete. It SHALL correct task status
only when evidence supports the correction.

#### Scenario: Earlier completion is ambiguous
- **WHEN** checked tasks conflict with code, evidence, or Git history
- **THEN** execution performs focused verification, records the resolved or unresolved state, and does not blindly trust the ledger

### Requirement: Execution authority and continuation are recorded separately
Execution authority and same-session continuation SHALL be recorded and
checked separately. A stable Plan Review result SHALL NOT itself authorize
execution. The owner's confirmation of protected planning meaning SHALL
authorize execution of the stable reviewed plan unless the owner withheld it
at confirmation, and Plan Review SHALL then start execution in a fresh session
without another owner question.

#### Scenario: Plan is stable under confirmed execution authority
- **WHEN** Plan Review returns a stable plan whose recorded confirmation includes execution
- **THEN** Plan Review launches Change Execute without asking the owner

#### Scenario: Plan is stable but continuation is deferred
- **WHEN** Plan Review returns a stable plan whose recorded confirmation withheld execution (plan-only)
- **THEN** control returns to the owner without starting Change Execute

### Requirement: Execute hands its checkpoint to Change Review Preflight without performing review
After the scoped delivery checkpoint, Execute SHALL end execution work and hand the frozen result and scope packet to Change Review Preflight in the change's planner through the helper's return route, or a fresh planner on fallback, under the confirmed execution authority. Execute SHALL NOT perform, launch or certify Change Review, or infer push, publication, deployment, destructive recovery or unrelated-path authority.

#### Scenario: Execution completes
- **WHEN** all approved implementation and proof obligations are complete
- **THEN** execution checkpoints only its owned paths and hands the frozen result to the change's planner for Change Review Preflight without selecting review itself

#### Scenario: Handoff cannot be delivered
- **WHEN** the helper can neither return to the planner nor start a fresh planner
- **THEN** execution returns the complete manual packet with the reason

### Requirement: Genuine blockers stop affected surfaces without partial review
A genuine blocker SHALL leave affected surfaces unchanged until the proper
owner or workflow resolves it; normal task progress SHALL NOT create a
partial-review route.

#### Scenario: A genuine blocker limits progress
- **WHEN** a concrete safety, access, external-state, or inseparable-work condition prevents part of execution
- **THEN** execution completes other safe in-scope work and returns the exact blocker without entering partial review

### Requirement: Same-context remediation may include only qualified Review records
For an already-authorized same-context Change Review remediation, Execute MAY
include only the exact incoming Review-owned record paths and content changes
identified by the correction packet in the combined checkpoint path set after
Operations verifies their provenance, ownership, overlap, and safety. Execute
SHALL NOT edit Review dispositions or use this inclusion to add unrelated
paths.

#### Scenario: Same-context remediation includes a qualified Review record
- **WHEN** Change Review routes an already-authorized remediation in the same qualified context with only identified Review-owned record changes
- **THEN** Execute edits only its delivery surfaces, Operations checks the combined checkpoint scope, and the corrected delivery is committed without an intermediate record-only checkpoint

### Requirement: Required transfers retain checkpoints and corrected delivery is committed before review
A transfer or other genuine reliance requiring exact intermediate state SHALL
retain its durable checkpoint before Execute continues. The corrected delivery
SHALL be committed before substantive Change Review.

#### Scenario: Remediation requires an exact transfer
- **WHEN** another session or environment must recover the intermediate Change Review record before remediation
- **THEN** Operations preserves and supplies the applicable checkpoint before Execute continues

#### Scenario: Same-context remediation includes a qualified Review record
- **WHEN** Change Review routes an already-authorized remediation in the same qualified context with only identified Review-owned record changes
- **THEN** Execute edits only its delivery surfaces, Operations checks the combined checkpoint scope, and the corrected delivery is committed without an intermediate record-only checkpoint

### Requirement: Execution routes exceptional discoveries by their effect
Implementation-only defects against an adequate plan MAY be remediated within
retained execution authority when the fix is already in scope. Material plan
defects SHALL use the `change-update` correction-proposal contract. Strategy
changes SHALL route to `roadmap-develop`; independent outcomes and optional
improvements SHALL remain outside execution.

#### Scenario: Implementation defect is already in scope
- **WHEN** implementation violates an adequate approved requirement and its correction is within the approved execution scope
- **THEN** execution fixes and validates it without manufacturing a planning update

#### Scenario: Learning invalidates the plan
- **WHEN** execution discovers a false assumption, unintended consequence, material risk, complexity increase, or proof defect in the approved plan
- **THEN** it automatically obtains an exact Update proposal and requests only the approval required for that declared correction sequence

### Requirement: Execution neither stretches tasks nor fragments new-authority requests
Execution SHALL NOT silently stretch tasks or treat every defect as a planning
change. When new authority is required, it SHALL present one consolidated
bounded proposal rather than requiring separate manual workflow invocations.

#### Scenario: Learning invalidates the plan
- **WHEN** execution discovers a false assumption, unintended consequence, material risk, complexity increase, or proof defect in the approved plan
- **THEN** it automatically obtains an exact Update proposal and requests only the approval required for that declared correction sequence

### Requirement: Corrections beyond the approved result escalate to Plan Review
Execution SHALL stop the affected work when a correction creates a new
result, expands beyond the listed files or directly related rules, or
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or effects outside the envelope. It SHALL escalate that
correction to Plan Review Stage 2, which decides whether the owner is needed.

#### Scenario: A correction exceeds the existing approval
- **WHEN** a correction would introduce a new capability, an effect outside the envelope, a permission, a destructive operation, or importantly different risk
- **THEN** execution preserves safe in-scope progress and escalates the exact correction to Plan Review Stage 2 before making that change

### Requirement: Planned obligations keep stable labels and completed evidence stays distinct from later work
Each planned automated or human obligation SHALL retain the full stable
numbered label assigned in the proposal's Evidence and Acceptance Plan.
Execution SHALL distinguish completed evidence from planned review, human
acceptance, completion, archive, and roadmap work.

#### Scenario: Automated validation runs
- **WHEN** execution runs an approved validation or real-use check
- **THEN** it records the full Automated Evidence label, claim, command or
  observation, result, relevant path or commit, and limitation in
  `evidence.md`

#### Scenario: Human acceptance is still pending
- **WHEN** automated checks pass but owner-visible judgment remains
- **THEN** execution records the remaining full Human Acceptance label without
  marking it passed or adding it as an incomplete delivery task

### Requirement: Implemented feedback links its stable label
When execution implements material owner feedback or resolves an
agent-produced finding, it SHALL preserve the full `Feedback Item` or `Review
Finding` label and link the corresponding task and evidence instead of copying
the findings record.

#### Scenario: Feedback correction is implemented
- **WHEN** execution performs an authorized correction for a durable Feedback
  Item or Review Finding
- **THEN** tasks and evidence link that full label and record the actual
  correction without copying the complete assessment

### Requirement: Execution records no later lifecycle work or inferred acceptance
`tasks.md` MAY link to concise evidence entries but SHALL NOT copy later
lifecycle work. Execution SHALL NOT create `acceptance.md` or infer human
acceptance from automated results.

#### Scenario: Human acceptance is still pending
- **WHEN** automated checks pass but owner-visible judgment remains
- **THEN** execution records the remaining full Human Acceptance label without
  marking it passed or adding it as an incomplete delivery task

### Requirement: Execution keeps the documentation plan and owning documents accurate
Execution SHALL keep the plan accurate as delivery reveals the actual result,
maintain the owning document and affected links, remove superseded or
contradictory guidance, and record focused proof plus justified `NONE`
results.

#### Scenario: Planned reference is stale
- **WHEN** a canonical document changes and an approved direct link or copy still points to obsolete or contradictory guidance
- **THEN** execution reconciles that reference or records the exact blocker before declaring documentation work complete

#### Scenario: Approved documentation actions are delivered
- **WHEN** execution completes implementation whose plan contains add, update, delete, and no-op documentation entries
- **THEN** it completes and validates the associated documentation tasks in the normal task loop, records the justified no-op, and records the task evidence

### Requirement: Documentation discoveries follow the existing correction rules
The existing correction rules SHALL decide whether a discovery can be fixed
during execution or needs Update. For example, clearer wording within the
planned document remains execution work, while discovering that a different
document should own the instruction requires Update.

#### Scenario: Actual implementation changes the documentation plan
- **WHEN** execution discovers that the approved canonical owner or audience is materially wrong
- **THEN** it obtains the bounded Update disposition before applying the changed documentation plan

#### Scenario: Documentation detail remains within plan
- **WHEN** execution discovers a clearer heading, link target, or wording choice that preserves the approved audience, owner, action, and consequence
- **THEN** it applies and validates that detail without requiring a planning update

### Requirement: Execution self-checks durable writing through the same-context rewrite
Execution SHALL apply the shared project-documentation requirements as an
author self-check. For every materially new or revised durable writing
surface, it SHALL invoke the canonical same-context rewrite before validation,
apply the authorized result, and reconcile every declared target. The
execution skill SHALL link to that complete procedure rather than restating
it. Independent lifecycle review remains separate.

#### Scenario: Execution completes a substantive writing check
- **WHEN** execution materially rewrites an instruction
- **THEN** it applies the documentation requirements and same-context rewrite before validation, records the target reconciliation and limitations, and later stops for independent lifecycle review

#### Scenario: Fresh-reader recommendation expands scope
- **WHEN** rewriting reveals a possible behavior, permission, workflow, or documentation-system change outside the approved plan
- **THEN** execution records the issue and follows the normal correction route without applying it under writing authority

### Requirement: Change Review routes completed-delivery corrections by their effect
Change Review SHALL route implementation-only correction through Change
Execute, plan-changing correction through Change Update and automatic Plan
Review before Change Execute, and strategic or independent outcomes to their
owners.

#### Scenario: Feedback fits the approved plan and authority exists
- **WHEN** Change Review dispositions an implementation defect whose exact correction aligns delivery to the stable plan and remains within qualified execution authority
- **THEN** it routes Change Execute automatically and reviews the returned impact

#### Scenario: Feedback makes the plan inaccurate
- **WHEN** required delivery correction materially changes approved planning while preserving the broader result
- **THEN** Change Update returns the plan to automatic proportional Plan Review and Change Execute resumes only with a stable corrected plan and authority

#### Scenario: Feedback introduces an undecided consequence
- **WHEN** correction leaves an important scope, architecture, permission, risk, destructive effect, or external effect unresolved
- **THEN** Change Execute leaves it unapplied while Change Review and Governance obtain the exact missing decision

### Requirement: Execute returns every delivery mutation to Change Review Preflight
Change Execute SHALL preserve stable `Feedback Item` and `Review Finding`
labels and SHALL return every delivery mutation automatically to Change Review
with exact changed paths, effects, affected claims and evidence, limitations,
and uncertainty. Change Review Preflight alone SHALL classify the delivery as
bounded, effectively new, or unbounded and select Stage 1.

#### Scenario: Direct remediation follows first review
- **WHEN** remediation implements the consolidated finding dispositions after the first Change Review pass
- **THEN** execution amends the safe unpublished working commit and records the base, exact remediation, invalidated claims, affected evidence, and limitations for Change Review Preflight

### Requirement: Covered correction routes need no extra workflow question
The agent SHALL NOT require another workflow-choice question when exact
Direction or existing qualified authority covers the route. It SHALL request
any consequential decision or expanded authority that cannot be inferred.

#### Scenario: Feedback introduces an undecided consequence
- **WHEN** correction leaves an important scope, architecture, permission, risk, destructive effect, or external effect unresolved
- **THEN** Change Execute leaves it unapplied while Change Review and Governance obtain the exact missing decision

### Requirement: Execute preserves the intended outcome and checks the real workflow
Execute SHALL preserve the confirmed intended outcome in its implementation
choices and durable evidence. When user workflow or burden is material, it
SHALL carry out and record the approved checks of the real workflow. A test of
one part SHALL NOT by itself prove the complete workflow or promised burden
reduction.

#### Scenario: Non-workflow delivery preserves its outcome
- **WHEN** a governed change has no material workflow or burden promise
- **THEN** Execute preserves its confirmed intended outcome and result mappings
  without manufacturing a user-workflow check

#### Scenario: Planned workflow check exposes missing system work
- **WHEN** the planned check starting where a real user starts finds work the
  system can safely derive or restore
- **THEN** Execute finishes it when the approved plan already requires it, or
  routes a possible plan change before asking the user to reproduce that work

### Requirement: Execute finishes required work and does not shift it to the user
Execute SHALL finish necessary work already required by the plan when current
scope and authority allow it. It SHALL NOT ask the user to perform work the
system can reliably observe, calculate, restore, or perform itself. A
discovery that may require the accepted plan, scope, or authority to change
SHALL use the existing Plan Review Stage 2 route before execution resumes.

#### Scenario: Planned workflow check exposes missing system work
- **WHEN** the planned check starting where a real user starts finds work the
  system can safely derive or restore
- **THEN** Execute finishes it when the approved plan already requires it, or
  routes a possible plan change before asking the user to reproduce that work

#### Scenario: Subordinate technical stop remains narrower evidence
- **WHEN** an apparatus or diagnostic arm stops honestly without producing the
  confirmed parent outcome
- **THEN** Execute preserves the narrower result and keeps parent-outcome work
  unfinished unless the stable plan explicitly establishes that result as the
  outcome

### Requirement: Unfinished-delivery feedback is preserved and routed by its effect
Execute SHALL preserve unfinished-delivery Feedback without treating it as
mutation authority. If assessment shows the complete plan must change, Execute
SHALL route the supplied input to Plan Review Stage 2, which determines any
qualified Change Update. Delivery feedback that does not require a plan change
SHALL remain preserved until a completed reviewable result exists, then enter
Change Review Stage 2 directly.

#### Scenario: Feedback may require a plan correction during execution
- **WHEN** unfinished execution receives Feedback that could make the complete plan inaccurate
- **THEN** Execute preserves the input and routes it to Plan Review Stage 2 before any Change Update

#### Scenario: Delivery feedback awaits a reviewable result
- **WHEN** unfinished execution receives delivery Feedback that requires no immediate plan correction
- **THEN** Execute preserves it until completed delivery exists and then hands it to Change Review Stage 2

### Requirement: Change Review inherits the execution frame through an exact handoff
After Execute checkpoints complete delivery, Change Review SHALL inherit the
reliable target, protected plan meaning, evidence dependencies, authority
evidence, checkpoint, outcome invariant, terminal-branch mappings, and exact
factual return automatically and SHALL run its own eligibility, authority,
mode, and review gates. Execute SHALL end its mutation phase before that
handoff and SHALL NOT perform review or treat its footer as review authority.

#### Scenario: Exact review handoff inherits the execution frame
- **WHEN** Execute has checkpointed complete delivery
- **THEN** Change Review receives the reliable frame and frozen impact packet automatically and enters review only after its own exact gate passes

### Requirement: Later delivery corrections return a complete impact packet
For a later correction Change Execute SHALL return the run base, current
unpublished working commit, completed tasks or implemented finding labels,
exact changed delivery surfaces, directly affected requirements and decisions,
invalidated and preserved validation, evidence, acceptance, failure, recovery,
security, permission, external-effect, and risk claims, affected evidence and
assumptions, limitations, and unresolved uncertainty.

#### Scenario: Bounded remediation completes
- **WHEN** Change Execute completes a correction whose effects remain reliably bounded
- **THEN** it returns a bounded continuation identity and impact set for Change Review verification

#### Scenario: Remediation makes delivery effectively new
- **WHEN** an authorized correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the delivery baseline
- **THEN** it returns an effectively-new identity rather than launching a reviewer

#### Scenario: Consequences cannot be bounded
- **WHEN** execution cannot determine a reliable affected-surface set
- **THEN** it returns an unbounded identity and Change Review cannot claim a bounded pass

### Requirement: Execute checks its work but never selects scope or reviews
Change Execute SHALL check its work but SHALL NOT select the review scope,
perform Change Review, decide stability, or represent delivery as reviewed.

#### Scenario: First delivery completes
- **WHEN** Change Execute checkpoints the first completed delivery
- **THEN** it automatically hands the frozen result to Change Review for isolated first-delivery Stage 1

#### Scenario: Remediation makes delivery effectively new
- **WHEN** an authorized correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the delivery baseline
- **THEN** it returns an effectively-new identity rather than launching a reviewer

### Requirement: Resumed delivery opens a successor governed workflow run
When delivery resumes after a finalized delivery stop or linked roadmap or
plan correction, Change Execute SHALL open a successor `execute:` governed
workflow run from the latest dependency commit and SHALL record the
predecessor, successor, base, working tree, final commit, and preserved and
invalidated claims. It SHALL NOT amend the finalized predecessor.

#### Scenario: Delivery resumes after a finalized stop
- **WHEN** delivery resumes after a finalized delivery stop or a linked roadmap or plan correction
- **THEN** Change Execute opens a successor `execute:` run from the latest dependency commit, records the predecessor and successor identities, and does not amend the finalized predecessor

### Requirement: Minimum sufficiency never weakens reviewed scope or safeguards
Change Execute SHALL avoid unnecessary complexity, generality, redundancy, and
unrelated work, but SHALL NOT omit or redefine reviewed scope, reopen
objective-to-change-outcome or change-outcome-to-plan decisions, or treat
minimum sufficiency as authority to weaken correctness, safety, compatibility,
recovery, documentation, or evidence.

#### Scenario: Smaller implementation omits reviewed work
- **WHEN** a smaller implementation would omit or weaken an approved requirement, task, safeguard, document, or proof obligation
- **THEN** Change Execute retains the required work or routes a genuine plan contradiction through Change Update instead of silently re-scoping delivery

### Requirement: Execution keeps external claims separate from local observations
When executing planned source research or local validation, Change Execute
SHALL preserve the inspected source and external claim separately from
applicability reasoning, local reproduction, and local observation, and SHALL
NOT upgrade an unresolved external claim because it supports the selected
approach.

#### Scenario: External failure report cannot be reproduced locally
- **WHEN** authorized execution inspects a relevant practitioner report but the planned local check does not reproduce its reported failure
- **THEN** execution records the report and local observation separately without declaring the report false or the local risk resolved beyond tested conditions

### Requirement: Pre-score checks cover the complete comparison path and gate admission
The pre-score check SHALL cover the complete planned response-to-comparison
path, applicable independent known answers, runtime-setting claims,
privacy-safe raw-to-derived provenance, and any recovery limits. Execution
SHALL use only that qualified path to admit a comparison. It SHALL stop
comparison admission when a required fact is missing, a decision-critical
derivation conflicts with its authoritative observation, or a manual rule
would replace an omitted validator or scorer rule.

#### Scenario: A check fails before scoring
- **WHEN** an applicable setup, route, containment, diagnostic, or state check fails before scored observations begin
- **THEN** Change Execute records the attributable stop and collects no scored observation under that setup identity

#### Scenario: Derived value does not match its authoritative observation
- **WHEN** result assembly produces a decision-critical value that conflicts with the preserved authoritative observation under the frozen derivation
- **THEN** execution refuses comparison admission and records the attributable evidence-path failure

#### Scenario: Manual comparison would replace the checked scorer
- **WHEN** the executable scorer cannot produce the planned result because it omits a frozen decision rule
- **THEN** execution stops without using a manual calculation as the experiment's score authority

### Requirement: Runtime settings are recorded separately and approval proves no observation
Execution SHALL record requested, selected, and independently observed runtime
settings as separate facts. New permission qualifies a previously blocked
runtime observation only after that observation occurs. Approval or waiver
alone SHALL NOT prove an unobserved fact or admit its dependent comparison.

#### Scenario: Unobserved runtime setting is only a limitation
- **WHEN** actual runtime identity cannot be observed, the claim does not depend on it, and the plan permits the limitation
- **THEN** execution records requested and selected settings plus the unavailable actual value and continues without claiming verification

#### Scenario: Permission enables the planned runtime observation
- **WHEN** a required runtime observation is possible but blocked only by missing permission
- **THEN** execution continues only after obtaining authority and performing the planned observation

### Requirement: Scored generations are immutable and retries are new generations
Change Execute SHALL NOT repair or reinterpret a scored generation in place.
Another attempt may proceed only as a new generation inside an unchanged,
reviewed recovery envelope or through a newly approved plan.

#### Scenario: A scored run becomes invalid
- **WHEN** a defect or incomplete schedule invalidates a generation after scoring begins
- **THEN** Change Execute preserves the invalid generation and its bounded technical evidence, exposes no experiment comparison, quarantines any premature summary, and stops unless a new generation is allowed

#### Scenario: A technical successor is already allowed
- **WHEN** the failure, repair, repeated checks, unchanged decisions, and remaining cumulative limits all match a reviewed finite recovery envelope
- **THEN** Change Execute records the predecessor and successor identities, applies the declared repair and checks, and may run the successor without another owner approval

#### Scenario: A successor exceeds its approval
- **WHEN** a proposed repair exceeds a limit, responds to a treatment result, or changes an approved claim, comparison, subject, assignment, scoring rule, permission, privacy boundary, containment boundary, or material risk
- **THEN** Change Execute stops before repair or dispatch and returns the proposed change for a new owner decision and reviewed plan

### Requirement: Execute creates resumes and first publishes the branch from qualified checkpoints
Initial creation SHALL use the qualified base; first publication SHALL resolve
an authorized repository and same-named destination independently of any
absent or inappropriate upstream; and resumption SHALL materialize the
established branch at its qualified change checkpoint. If that checkpoint was
never published and is unavailable, Execute SHALL report that limitation and
SHALL NOT recreate the change from the default branch.

#### Scenario: First publication has no suitable upstream
- **WHEN** authorized first publication finds no upstream or an upstream that targets the default branch
- **THEN** Execute resolves the authorized repository and same-named destination independently, configures only the qualified association when needed, and uses exact non-force publication with independent tip verification

#### Scenario: Remote-only resumption
- **WHEN** the qualified published change checkpoint exists remotely but no local workspace exists
- **THEN** Execute materializes the established branch at that exact checkpoint instead of branching from the current default branch

#### Scenario: Unpublished checkpoint is unavailable
- **WHEN** resumption occurs on another machine and the qualified checkpoint was never published or otherwise transferred
- **THEN** Execute reports the unavailable checkpoint and stops without reconstructing the change from the default branch

### Requirement: Publication cadence governs execution checkpoint publication
`Manual` SHALL publish none without separate exact authority. `Balanced` SHALL
keep speculative checkpoints local and publish the exact checkpoint required
for Paseo or another remote consumer. `Always` SHALL publish each durable
checkpoint after its local validation. Every publication SHALL preserve
predecessors, use exact non-force refs, verify the expected remote predecessor
and resulting tip, and stop on ambiguity or divergence.

#### Scenario: Balanced execution publishes for Paseo reliance
- **WHEN** `balanced` is selected and Paseo needs the exact execution checkpoint remotely
- **THEN** Execute publishes and verifies that checkpoint while leaving unrelated speculative checkpoints local

#### Scenario: Always execution publishes a durable checkpoint
- **WHEN** `always` is selected and Execute creates a validated durable checkpoint
- **THEN** Execute publishes and verifies that exact checkpoint before continuing past the publication boundary

#### Scenario: Manual publication is separately authorized
- **WHEN** `manual` is selected and the owner exactly authorizes the safe publication needed to correct an insufficient Paseo comparison base
- **THEN** Execute publishes and verifies only the authorized refs and then reassesses the actual comparison relationship

### Requirement: Codex and Paseo runs reuse the established branch
A Codex managed worktree SHALL attach the branch only when authorized and
available there or use Handoff when the branch must move to Local. A Paseo run
SHALL reuse a matching workspace or use checkout-branch for the established
branch.

#### Scenario: Execute resumes an existing bound worktree
- **WHEN** one matching governed workspace contains the stable plan tip
- **THEN** Execute uses it and verifies repository, worktree, branch, and `HEAD` before consequential commands

### Requirement: Paseo comparison bases are verified and published only as policy allows
Before Paseo presents or reviews the branch as bounded, Execute SHALL verify
that Paseo's published comparison base contains the qualified branch base.
Under `balanced` or `always`, it SHALL publish the authorized base needed for
a truthful comparison; under `manual`, it SHALL publish only with separate
exact authority.

#### Scenario: Paseo comparison base is stale under manual
- **WHEN** `manual` is selected, the published default branch does not contain the governed branch's qualified base, and no exact push is authorized
- **THEN** Execute performs no remote mutation and reports that Paseo's displayed diff cannot establish the change's bounded contents

#### Scenario: Manual publication is separately authorized
- **WHEN** `manual` is selected and the owner exactly authorizes the safe publication needed to correct an insufficient Paseo comparison base
- **THEN** Execute publishes and verifies only the authorized refs and then reassesses the actual comparison relationship

### Requirement: Paseo comparison relationships are reported truthfully
A verified sufficient base SHALL be reported as current under every policy.
Only an insufficient or unknown relationship that cannot be corrected safely
SHALL be identified as unable to establish that the displayed diff belongs
only to the change.

#### Scenario: Paseo comparison base is current under manual
- **WHEN** `manual` is selected and the published default branch contains the governed branch's qualified base
- **THEN** Execute reports the relationship as current and may treat the displayed comparison as bounded without performing a remote mutation

#### Scenario: Paseo comparison base is stale under manual
- **WHEN** `manual` is selected, the published default branch does not contain the governed branch's qualified base, and no exact push is authorized
- **THEN** Execute performs no remote mutation and reports that Paseo's displayed diff cannot establish the change's bounded contents

### Requirement: Pi sessions start in the target worktree
A Pi session SHALL start or resume with the target worktree as its initial
working directory unless direct version proof establishes a complete safe
mid-session move.

#### Scenario: Pi mid-session move is unproven
- **WHEN** the installed Pi version is not directly proven to update agent commands, Git identity, autocomplete, and displayed branch after a cwd change
- **THEN** Execute starts or resumes a fresh Pi session whose initial working directory is the governed worktree

### Requirement: Execution creates and maintains project test-family guidance
When the shared rule requires current project test-family guidance, Change
Execute SHALL create or reuse a discoverable project-owned guide before
relying on it. When current project test-family guidance exists, Change
Execute SHALL use it with the executable inventory and update the guidance
when delivery changes a family’s purpose, protected risk, apparatus, trigger,
limitation, or reconsideration condition. The executable inventory SHALL
remain the sole owner of file and tier membership.

#### Scenario: Delivery changes a family’s role
- **WHEN** an approved implementation changes a family’s protected risk, apparatus, trigger, limitation, or reconsideration condition
- **THEN** execution updates the maintained project guidance while leaving file and tier membership in the executable inventory

### Requirement: Test apparatus and exact-text checks must earn retention
Repository-shaped apparatus SHALL protect a named repository-level behavior
and remain bounded to its necessary contents and lifecycle. Exact-text
assertions SHALL be retained only for stable machine-consumed contracts;
checks whose only claim is that ordinary prose contains prescribed wording
SHALL be removed or replaced with evidence of the actual artifact, behavior,
record, or review.

#### Scenario: A test only asserts ordinary prose wording
- **WHEN** a retained check searches a human-authored document for prescribed words or phrases without a stable machine consumer
- **THEN** execution removes or replaces it and uses inspection, behavioral evidence, or the required review for the underlying claim

#### Scenario: Repository-shaped apparatus is retained
- **WHEN** a fixture or temporary or canary repository is the cheapest faithful protection for discovery, installation, upgrade, migration, recovery, or another named repository-level behavior
- **THEN** execution retains only the necessary contents and lifecycle and records its total burden and reconsideration condition

### Requirement: Approved repository-wide cleanup reconciles every test family
When an approved plan requires repository-wide cleanup, Change Execute SHALL
first make the shared rule and its thin lifecycle invocations usable, then
reconcile every in-scope family with current source and accepted behavior,
apply the approved retention criteria, and deliver concrete simplification,
consolidation, re-tiering, or removal wherever retained cost no longer earns
distinct protection.

#### Scenario: A family contains removable decision apparatus
- **WHEN** current evidence shows that test machinery serves a completed investigation and no longer uniquely protects accepted behavior
- **THEN** execution simplifies, consolidates, re-tiers, or removes it while preserving any focused checks that still earn retention

#### Scenario: A family has distinct high-value protection
- **WHEN** current evidence shows that a test family is the cheapest faithful protection for a credible safety, permission, privacy, migration, recovery, integration, platform, or release risk
- **THEN** execution retains the family and records its value, trigger, burden, and reconsideration condition

### Requirement: Repository-wide cleanup preserves risk-justified coverage and records results
Change Execute SHALL preserve risk-justified coverage and SHALL record the
before-and-after family result, affected evidence, and limitations.
Repository-wide scope SHALL NOT require every family to change.

#### Scenario: The inventory finds no justified change in one family
- **WHEN** one assessed family already has proportionate cost and distinct regression value
- **THEN** execution may retain it unchanged while continuing the repository-wide assessment and delivering justified cleanup elsewhere

#### Scenario: A family has distinct high-value protection
- **WHEN** current evidence shows that a test family is the cheapest faithful protection for a credible safety, permission, privacy, migration, recovery, integration, platform, or release risk
- **THEN** execution retains the family and records its value, trigger, burden, and reconsideration condition

### Requirement: Paseo-bound execution transfers through the shared route and stops
A qualified Paseo-bound source session outside that workspace SHALL first use the shared governed-work transfer route; it SHALL NOT create or adopt a generic Git worktree merely to satisfy mutation placement. When an eligible route exists, it SHALL provision or reuse the exact Paseo workspace, return the workspace action and complete receiving-agent continuation together, and stop.

#### Scenario: Wrong placement refuses
- **WHEN** execution starts from the primary checkout, wrong branch, wrong worktree, or ambiguous same-branch placement
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement refuses and identifies the expected reviewed lineage without launching another agent unless the owner has approved a session-handoff launch for that transfer

### Requirement: Execution destination placement is verified and foreign checkouts are not attached
The destination session, started by the owner or by an approved `governed-work` launch, then applies generic Git placement and verifies actual startup cwd plus canonical `PASEO_AGENT_CWD` before mutation. An occupied foreign checkout without a reusable workspace stays native or stops Paseo-bound mutation with the exact limitation; it SHALL NOT be automatically attached. A command-specific cwd SHALL NOT replace session placement. Native operation remains independent of Paseo.

#### Scenario: Execution meets a foreign checkout
- **WHEN** an occupied foreign checkout has no reusable Paseo workspace
- **THEN** execution does not attach it automatically and stays native or stops Paseo-bound mutation with the exact limitation

### Requirement: Execute imposes no Paseo health gate or agent orchestration
Change Execute SHALL NOT impose Paseo daemon-health admission, choose a model, automatically transfer a conversation, or wait for a replacement agent, and SHALL NOT start a provider except through an owner-approved session-handoff launch.

#### Scenario: Correct open worktree executes
- **WHEN** the owner-started or launched session is in the reviewed canonical worktree and all execution gates pass
- **THEN** execution proceeds without a Paseo health or inventory check

### Requirement: Completed delivery hands off without losing real stops
Completed delivery SHALL checkpoint its scoped implementation/evidence and
hand off automatically to Change Review under unchanged review admission. Real
dependencies, unstable plans, invalid OpenSpec state and missing effect
authority SHALL retain their stops.

#### Scenario: Roadmap-origin delivery completes
- **WHEN** the qualified roadmap-origin change finishes delivery
- **THEN** Execute hands off the scoped delivery without a roadmap status or command edit

#### Scenario: Real execution gate fails
- **WHEN** the plan is unstable, schema state invalid or a real prerequisite or grant missing
- **THEN** Execute stops the affected effect regardless of any Ready or Active roadmap label

### Requirement: Execute supervises Apply pauses
Execution SHALL act as the guidance that OpenSpec Apply waits for when Apply
pauses. It SHALL classify each pause before returning control, resume after
an ordinary correctable defect or a question an approved source answers, and
stop only the work affected by any other cause. It SHALL NOT bypass a
CLI-reported `blocked` state or mark partial work done.

#### Scenario: An ordinary check fails
- **WHEN** a focused check fails because implementation, test or fixture code is defective and the plan and authority cover the fix
- **THEN** execution fixes it, reruns the affected check and continues without asking the owner

#### Scenario: An approved source answers the question
- **WHEN** Apply pauses on a question that an approved proposal, design, spec or draft answers
- **THEN** execution reads that source and continues

#### Scenario: A pause affects only some tasks
- **WHEN** a missing prerequisite, a question no approved source settles, plan contradiction, unauthorized effect or external blocker affects one task
- **THEN** execution records the exact unmet condition, continues independent authorized tasks, and returns that condition only when no safe work remains

#### Scenario: A task needs work beyond the plan
- **WHEN** Apply would pause because a task needs work beyond what the spec and tasks describe, or because finishing it would narrow, defer or except specified behaviour
- **THEN** execution does not absorb or narrow the work, records the exact condition, routes it through Plan Review Stage 2, and continues independent authorized tasks

#### Scenario: The CLI reports a blocked state
- **WHEN** OpenSpec Apply instructions report `state: blocked`
- **THEN** execution does not implement past it and routes the missing or invalid planning artifact to its owner

### Requirement: Stalled methods are reassessed in the same context
Execution SHALL recover from failed attempts under the shared proportionate
recovery rule. When a correction does not advance the same problem, or
confidence in the diagnosis is low, execution SHALL reassess before another
attempt: restate the required result, what the attempts established, and the
simplest faithful in-scope alternative. A same-context reassessment SHALL NOT be described as
independent review and SHALL NOT launch another agent.

#### Scenario: A brittle fixture is replaced
- **WHEN** a fixture repeatedly fails before exercising the required behavior
- **THEN** execution assesses a replacement that proves the same obligation without narrowing the claim, applies the shared recovery stops before another attempt, and records any authorized replacement in `evidence.md`

#### Scenario: Reassessment keeps valid evidence
- **WHEN** execution reassesses a method after failed attempts
- **THEN** it keeps valid earlier evidence and reruns only the affected proof

#### Scenario: No in-scope path remains
- **WHEN** reassessment finds no justified in-scope next step for a problem
- **THEN** execution escalates that exact decision and continues independent authorized work

#### Scenario: The same failure returns after correction
- **WHEN** the same failure returns after a correction aimed at it, or two consecutive corrections leave it at the same point
- **THEN** execution stops the affected work and escalates under the shared recovery rule instead of attempting again

### Requirement: Execution qualifies one bounded effect envelope at entry
At execution entry, execution SHALL read the plan's effect envelope. The
owner's confirmation of the plan's protected meaning, or of a later
protected-meaning correction, SHALL be the grant for every effect inside it,
including environment-readiness work and allowed retries, and execution SHALL
NOT request approval for them. Local delivery inside the approved paths SHALL
need no entry. An effect outside the envelope SHALL NOT be performed and SHALL
be escalated to Plan Review Stage 2.

#### Scenario: Local delivery needs no extra grant
- **WHEN** the plan's effects are limited to editing, building, testing and recording inside its approved paths
- **THEN** execution begins without an approval request

#### Scenario: A confirmed envelope covers a remote effect
- **WHEN** a task runs tests on a remote host that the confirmed envelope lists for that kind of effect, within its limits
- **THEN** execution performs it, and any allowed rerun, without asking the owner

#### Scenario: A covered effect recurs
- **WHEN** a later task repeats an operation already inside the envelope
- **THEN** execution performs it without another approval request

#### Scenario: A new effect appears mid-execution
- **WHEN** a task needs an effect outside the envelope
- **THEN** execution does not perform it, continues independent work, and escalates the need to Plan Review Stage 2 rather than to the owner

### Requirement: Execution records progress so a resumed session can continue
Execution SHALL record each completed task's proof in `evidence.md` when the
task is completed, and SHALL list each blocked task with its exact unmet
condition. A resumed or compacted session SHALL rebuild its position from the
CLI-tracked task ledger, `evidence.md` and Git without owner reconstruction.

#### Scenario: A session is interrupted mid-delivery
- **WHEN** a new session resumes an unchanged plan with some tasks complete
- **THEN** it identifies completed, blocked and remaining tasks from the ledger, `evidence.md` and Git and continues the remaining work

### Requirement: Execution evidence stays concise with linked attachments
Execution SHALL keep `evidence.md` a concise record of results, decision
reasons, blocked conditions, replaced methods and limitations, and SHALL attach
bulky verbatim source material as linked change-local files. An entry for a
labelled Automated Evidence obligation SHALL still record the fields required
by the durable evidence record.

#### Scenario: Bulky source material is worth keeping
- **WHEN** a log, transcript or output must be retained verbatim as evidence
- **THEN** execution saves it under the change's `evidence/` folder and links it from a concise `evidence.md` entry instead of pasting it inline

### Requirement: Execution reports progress from the tracked ledger
Execution SHALL post one short status line in the conversation when it starts a
task, completes a task, pauses or reassesses, and returns control. Each line
SHALL name the task by its `tasks.md` label, give completed and total counts
from the `progress` field of the latest Apply instructions, and name any blocked
tasks. The control-return report SHALL list all remaining and blocked tasks.
Progress reports SHALL NOT be stored in a separate status file.

#### Scenario: A task completes
- **WHEN** execution marks a task complete and refreshes Apply instructions
- **THEN** it posts a status line whose counts equal the refreshed Apply instructions `progress`

#### Scenario: Execution returns control early
- **WHEN** execution returns control before delivery is complete
- **THEN** its report lists every remaining and blocked task with the blocking condition

### Requirement: Control return is checked against remaining scope
Before returning control, execution SHALL state the remaining authorized scope,
whether any safe in-scope work remains, and the exact completion, owner
decision or blocker condition. A checkpoint, a completed task or group, or a
blocker affecting only some tasks SHALL NOT end execution while safe authorized
work remains.

#### Scenario: Execution returns control
- **WHEN** execution returns control for any reason
- **THEN** it first states the remaining authorized tasks, whether any safe in-scope work remains, and the exact completion, owner-decision or blocker condition

#### Scenario: A group completes with work remaining
- **WHEN** a task group completes and later authorized tasks are unblocked
- **THEN** execution continues to the next task without returning control

### Requirement: Execution narrates task progress in plain language
Execution SHALL explain each task start (what and why) and each pause,
reassessment or blocked status (what is blocked and why) in at least one plain
sentence below its status line. It SHALL explain a completion only after long
or complex work or when issues arose, omitting that explanation for routine tasks.
It SHALL give additional regular, timely updates where needed, especially
during long runs or complex work. Narration SHALL NOT replace or change the
status line.

#### Scenario: A task starts
- **WHEN** execution begins a task
- **THEN** its start line is followed by at least one plain sentence saying what it will work on and why

#### Scenario: Routine work completes
- **WHEN** a routine task completes without long or complex work or issues
- **THEN** execution posts its completion status line without an extra completion explanation

#### Scenario: Long, complex or problematic work completes
- **WHEN** a task completes after long or complex work or issues arose
- **THEN** its completion status line is followed by a plain explanation of what was completed

#### Scenario: Work is blocked or paused
- **WHEN** execution pauses, reassesses or reports a blocked task
- **THEN** its status line is followed by a plain statement of what is blocked and why

#### Scenario: Long or complex work continues
- **WHEN** a task involves a long run or complex work between its start and completion reports
- **THEN** execution gives additional timely updates where needed so the owner can follow progress without reading tool output

### Requirement: Execute recovers within the envelope before escalating
When an attempt fails, execution SHALL apply the recovery standard. For a
live, paid, external, shared or long run, or an envelope effect, it MAY make up
to 2 corrections against the same blocker, inside the plan and envelope; a
failure that moves further or a genuinely new blocker SHALL start a new count.
Each correction SHALL state the believed cause, a new approach not tried
before, and why it should now succeed.

#### Scenario: A justified correction succeeds
- **WHEN** a remote test fails because a dependency is missing and the envelope covers environment setup on that host
- **THEN** execution installs it, confirms with the fastest faithful check, reruns the test and continues without asking anyone

#### Scenario: A retry without a new reason
- **WHEN** a correction failed and execution has no new cause or approach
- **THEN** execution makes no further attempt and escalates

#### Scenario: The same failure returns
- **WHEN** the same failure returns after a correction aimed at it
- **THEN** execution stops recovery even though a second correction remains in the allowance

### Requirement: Local fix loops are not capped by count
Cheap, fast local loops SHALL follow the recovery standard's progress and stop
rules and SHALL NOT escalate merely because a numeric allowance was reached.

#### Scenario: A local build keeps improving
- **WHEN** each local fix moves a build or check failure further
- **THEN** execution keeps correcting without counting toward the allowance

### Requirement: Safety failures stop at once and escalate to Plan Review
A privacy, safety, containment or permission failure SHALL stop the affected
work at once, without retry, and SHALL be escalated to Plan Review Stage 2 as
a safety escalation with the evidence. Execution SHALL NOT return it to the
owner directly.

#### Scenario: Private data is exposed
- **WHEN** a task's output reveals that private data reached an unintended place
- **THEN** execution stops that work, records the evidence and starts Plan Review Stage 2 marked as a safety escalation, without retrying

### Requirement: Execute stops recovery early when it is not working
Execution SHALL stop before using both corrections when the recovery
standard's stop rules apply or no credible new approach exists, including when
the cause is unknown. The allowance SHALL be a ceiling, not a quota.

#### Scenario: Unknown cause
- **WHEN** a correction failed and the cause of the failure is still unknown
- **THEN** execution makes no further attempt and escalates

### Requirement: Readiness gaps covered by the envelope are ordinary defects
A missing prerequisite that the envelope's environment-readiness work covers
SHALL be prepared and verified as an ordinary defect, not treated as a stop.

#### Scenario: Release files are missing on the remote host
- **WHEN** a remote task fails because release files are absent and the envelope covers copying them to that host
- **THEN** execution copies them, verifies with the fastest faithful check and continues

### Requirement: Execute escalates only to Plan Review Stage 2
When recovery stops, or a fix would go outside the plan or its envelope, execution SHALL record what failed, each correction and its result, the best explanation, the options and a recommendation in `evidence.md`, checkpoint, and start Plan Review Stage 2 through the session-handoff helper under the plan's confirmed execution authority, without asking the owner. Execution SHALL NOT return a decision to the owner directly; only an undelivered handoff returns its manual packet.

#### Scenario: The planner takes the escalation
- **WHEN** the change's labelled planner is available
- **THEN** the helper returns the escalation to it; otherwise it launches a fresh planner

#### Scenario: Recovery is exhausted
- **WHEN** two justified corrections leave the failure at the same point
- **THEN** execution records the escalation, checkpoints and starts Plan Review Stage 2 with that record, and the owner is not asked

#### Scenario: The launch cannot start
- **WHEN** the session-handoff helper can neither return to the planner nor start a Plan Review session
- **THEN** execution returns the complete manual packet with the reason

#### Scenario: Plan or owner wording directs a decision to the owner
- **WHEN** a plan, task or design tells the executor to stop for, ask or return to the owner, or the owner tells the executor to return to the planner, and a decision, waiver or option choice is needed
- **THEN** execution starts Plan Review through `start --entry osgk-plan-review`, never `return --work-id` and never a direct question to the owner; it may list an owner-run step that the plan names for the owner, but the decision goes to Plan Review

### Requirement: Only the envelope grants effects beyond local delivery
A plan without an effect envelope SHALL grant local delivery only. A passed
check, a confirmed frame or plan prose outside the envelope SHALL NOT be a
grant.

#### Scenario: A plan approved before envelopes existed
- **WHEN** an older plan has no effect envelope and a task needs a remote effect
- **THEN** execution does not perform it and escalates it to Plan Review Stage 2

### Requirement: Execution corrects an archived unintegrated change after a failed pre-integration check
Change Execute SHALL accept an archived change only under Change Complete's resumption conditions plus a `pre-integration-check` stop recorded in the archived `evidence.md`; otherwise it SHALL refuse and change nothing. In this mode it SHALL change only implementation files, SHALL rerun the failing part and append the correction and the rerun's result to the archived `evidence.md`, and SHALL NOT edit the archived plan, specifications, acceptance or review records, or archive again.

#### Scenario: Eligible archived change
- **WHEN** an archived, unintegrated change on its own branch records a `pre-integration-check` stop in its archived evidence
- **THEN** Execute corrects the implementation within the original plan, records the correction in the archived `evidence.md`, and checkpoints

#### Scenario: Other archived state
- **WHEN** the archived change is integrated, dirty with uncommitted archive results, has no recorded `pre-integration-check` stop, or has an active copy
- **THEN** Execute refuses with the exact state and changes nothing

#### Scenario: Fix would change accepted meaning
- **WHEN** making the check pass needs a change to accepted requirements, behavior, design or policy
- **THEN** Execute stops and reports that a new change is needed, and edits no file

#### Scenario: Correction is checkpointed
- **WHEN** the rerun of the failing part named by Complete's record passes on the staged correction
- **THEN** Execute records the rerun's commands and result in the archived `evidence.md` before the `execute:` checkpoint, and does not run the full declared check

#### Scenario: Resumption conditions
- **WHEN** the change has only archived markers on `change/<name>`, no active copy, a committed recovery checkpoint descending from the accepted checkpoint, and a tip that is not an ancestor of the freshly qualified default tip
- **THEN** Execute treats the structural conditions as met and checks the recorded stop

### Requirement: Execution does not edit the check declaration without approval
In either mode Change Execute SHALL NOT edit `.osgk/integration-check.yaml` unless the owner has given exact approval for that edit.

#### Scenario: Correction would edit the declaration
- **WHEN** making the check pass would need an edit to `.osgk/integration-check.yaml` and no exact owner approval exists
- **THEN** Execute stops, reports the needed edit, and changes no file

### Requirement: A pre-archive failure returns an active change to Execute
When Change Complete returns an active change because the pre-archive check failed, Change Execute SHALL treat the recorded failure as a delivery defect within the approved plan, SHALL correct it, SHALL rerun the failing part named by Complete's record (its failing tests or step) plus targeted tests for what the correction changed, and SHALL hand the corrected delivery to Change Review under the existing stale-review rule. It SHALL NOT run the full declared check.

#### Scenario: Active change returns from Complete
- **WHEN** Complete records a failing pre-archive check in the active `evidence.md` and routes to Execute
- **THEN** Execute reads that record, corrects the defect, records the rerun of the failing part and checkpoints, and review of the new delivery follows

#### Scenario: Record names no failing part
- **WHEN** Complete's recorded result names no failing test or step (a timeout, a start failure, or an output tail that identifies nothing)
- **THEN** Execute runs targeted tests for the correction, records that the failing part could not be identified, and does not run the full declared check

#### Scenario: Correction needs a plan change
- **WHEN** the defect cannot be fixed within the approved plan
- **THEN** Execute reports the blocker and routes to Change Update instead of widening scope

### Requirement: Execution runs targeted tests before its checkpoint
Before creating the delivery or correction checkpoint, Change Execute SHALL run the tests that cover what it changed and record each command and result in the change's `evidence.md`. It SHALL NOT run the project's full declared pre-integration check, in a first delivery or in a fix round; Change Complete runs it.

#### Scenario: Delivery with targeted tests
- **WHEN** Execute finishes a delivery or a review fix round
- **THEN** it runs the tests covering the changed files and behaviour, records them, and creates the `execute:` checkpoint without running the full declared check

#### Scenario: Targeted test fails
- **WHEN** a targeted test fails
- **THEN** Execute corrects it within the approved plan or reports a blocker, does not describe it as passing, and creates no checkpoint that claims complete delivery
