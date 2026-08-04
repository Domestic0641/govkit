## ADDED Requirements

### Requirement: Change Review owns every completed-delivery mutation gate

Change Review SHALL automatically receive first completed delivery and every
later completed-delivery mutation from Change Execute. It SHALL select fresh
independent or bounded main-context mode from the result and verified
correction identity, complete both review stages, and keep planning,
implementation, and delivered documentation read-only.

A first completed delivery for a reviewed plan generation or an objectively
new delivery generation SHALL receive one context-isolated
Change Review workflow selected through the shared `independent-review` profile. Change
Review SHALL record the profile, harness, requested and actual model and
reasoning when known, fallback, and limitations. A reliable bounded correction
MAY return to the presiding main-agent context and episode. New-generation eligibility
SHALL require a core outcome, principal requirement, architecture or authority
model, major risk, or proof-strategy change that invalidates prior judgment;
surface volume or cleanup alone SHALL NOT qualify. Change Review SHALL record a
budget key distinct from roadmap and plan targets. A successor delivery
generation created during active fresh Change Review SHALL wait for a new top-
level session. Acceptance SHALL remain blocked while
any blocking finding, required correction, pending decision, unreliable
correction identity, or stale affected review claim remains.
The isolated fresh Change Review invocation SHALL be terminal after completing
both stages, writing its review records, and returning one consolidated packet.
It SHALL NOT be resumed or followed up. The presiding main-agent context SHALL
perform every bounded Change Review recheck without dispatching a reviewer.

#### Scenario: First completed delivery arrives
- **WHEN** Change Execute checkpoints first completed delivery
- **THEN** Change Review begins a fresh independent episode automatically

#### Scenario: Bounded corrected delivery returns
- **WHEN** Change Execute returns a verified bounded-continuation impact set
- **THEN** Change Review assesses changed and directly affected context without calling that review independent

#### Scenario: Delivery requires renewed fresh review
- **WHEN** Change Execute creates a new delivery generation during active fresh Change Review
- **THEN** Change Review closes the episode and stops with a frozen packet for a new top-level session

#### Scenario: Reviewed delivery is stable
- **WHEN** both stages leave no blocking item, stale affected claim, or required decision
- **THEN** Change Review records a stable reviewed checkpoint and proceeds to remaining Human Acceptance

### Requirement: Eligible owner-requested delivery review always runs

An owner SHALL be able to manually trigger Change Review for one lifecycle-eligible
completed delivery whether or not a new mutation caused the entry and whether
or not the result has a prior review checkpoint. Change Review SHALL run the
applicable fresh or bounded mode, receive human and agent findings, and produce
review-owned findings, impact assessments, recommendations, dispositions,
evidence, and episode checkpointing.

The review request SHALL NOT by itself authorize planning or implementation
mutation. Unless the same Direction separately authorizes an exact correction
or existing qualified authority is present from a presiding workflow, Change
Review SHALL stop for owner approval before routing Change Update or Change
Execute.

#### Scenario: Owner requests review of completed delivery
- **WHEN** completed delivery is lifecycle-eligible and the owner requests review without a new execution mutation
- **THEN** Change Review runs and records findings and recommendations under the same contract as automatic entry

#### Scenario: Manual delivery review recommends remediation
- **WHEN** the review request granted no mutation authority and Stage 2 finds a warranted correction
- **THEN** Change Review records the impact assessment and recommendation and stops for exact owner approval

#### Scenario: Review is requested during active execution
- **WHEN** the target is unfinished execution rather than completed delivery
- **THEN** the request returns to Change Execute without creating competing Change Review state

### Requirement: Change Review uses two-stage verification and disposition

In Stage 1, Change Review SHALL use upstream `openspec-verify-change` by first
running `openspec status --change <name> --json` and then the installed
workflow's supported `openspec instructions apply --change <name> --json`
context entry as the baseline completeness, correctness, and coherence
assessment; form its review-workflow findings in fresh mode; receive human
review input; and
preserve every source and stable label. In Stage 2, it SHALL apply the complete
shared impact-assessment method, record the governing recommendation and
disposition, produce the exact affected-surface set, and determine authority
and lifecycle route.

Stage 2 MAY route a bounded correction automatically when existing qualified
authority covers it. Otherwise it SHALL stop for exact owner authority,
judgment, strategic routing, or a separate outcome. Neither verification nor
review findings SHALL grant mutation authority.

Stage 1 SHALL complete before Stage 2 forms one consolidated correction batch.
The presiding main-agent context SHALL inspect the returned delivery and MAY
route one further batch only for a defect newly introduced or newly exposed by
the first batch. Another blocking cycle SHALL stop. The initial execution,
review records, permitted correction batches, and bounded rechecks SHALL share
one unpublished provisional tip and finalize one durable delivery-episode
commit.

Before routing a roadmap or plan mutation owner, Change Review SHALL finalize
the current delivery episode. Roadmap Develop and Change Update SHALL own
separate linked successor episode commits, and resumed Change Execute SHALL
open a successor delivery episode after those dependencies stabilize. The
presiding main-agent context MAY bounded-review that successor when delivery-
generation meaning remains reliable without resuming the isolated reviewer. A later owner response after a finalized
stop SHALL likewise open a successor rather than amend the predecessor.

When a user names a store or the environment reliably detects one, Change
Review SHALL first verify that the installed CLI supports store discovery and
`--store` propagation. With a capable CLI it SHALL discover the store id and
propagate it to status, instructions, and every applicable follow-up. If a
store target is required but the installed CLI lacks that capability, Change
Review SHALL fail closed rather than silently use the nearest local root. When
no store applies, it SHALL record the local-root result and exact capability
limitation and SHALL NOT claim store-handling proof.

#### Scenario: Local-root verification has no applicable store
- **WHEN** Change Review verifies that the change resolves from the nearest local OpenSpec root and no store is named or detected
- **THEN** it runs status and Apply instructions locally and records store handling as not applicable for that result

#### Scenario: Required store is unsupported by the installed CLI
- **WHEN** the target requires a store but the installed CLI cannot discover stores or propagate `--store`
- **THEN** Change Review stops with the exact capability limitation and does not verify a same-named local-root change as a substitute

#### Scenario: Verify and review workflow agree
- **WHEN** both agent sources report the same implementation defect
- **THEN** Stage 1 preserves both sources and Stage 2 records one evidence-backed disposition

#### Scenario: Human feedback conflicts with verification
- **WHEN** human review input proposes a correction that evidence shows is already satisfied or harmful
- **THEN** Stage 2 preserves the input and records the evidence-backed disposition without mutation

#### Scenario: Existing authority covers a delivery defect
- **WHEN** Stage 2 verifies a bounded implementation-only correction within the stable plan and qualified execution authority
- **THEN** it routes Change Execute automatically and reviews the returned correction identity

#### Scenario: Authority is missing
- **WHEN** a warranted correction expands scope, effects, risk, or protected meaning beyond qualified authority
- **THEN** Stage 2 stops with impact, recommendation, and the exact authority or decision required

### Requirement: Change Review assesses bidirectional roadmap alignment

For this requirement, a roadmap-driven change SHALL be one whose approved plan names
a governing roadmap item or durable roadmap trace. For every such change,
Change Review SHALL include that item and trace in its qualified review scope.
Stage 1 SHALL gather the approved roadmap meaning, approved complete plan, actual
delivery, and relevant new evidence. Stage 2 SHALL assess alignment in both
directions: whether the change and delivery still serve the roadmap outcome,
constraints, sequence, dependencies, and proof; and whether delivery evidence
or changed project reality means the roadmap is now stale or misleading.

When alignment requires correction, Change Review SHALL identify the protected
meaning and affected surfaces on the roadmap, plan, and delivery separately;
classify each required correction; form one coordinated recommended end state;
determine authority for each mutation; and record the dependency order and
review-return obligations. Change Review SHALL NOT mutate roadmap or planning
artifacts.

A strategic correction SHALL route through Roadmap Develop. A plan correction
SHALL route through Change Update and automatic Plan Review. When both are
materially required, Roadmap Develop SHALL normally establish the stable
strategic target before Change Update reconciles the plan, and Change Execute
SHALL resume only after both governed surfaces are aligned and applicable
authority covers the remaining delivery. If evidence does not determine a
single end state or safe order, Change Review SHALL stop for owner judgment
and exact authority.

#### Scenario: Roadmap, plan, and delivery remain aligned
- **WHEN** the delivered change still satisfies the governing roadmap outcome and no new evidence invalidates roadmap meaning
- **THEN** Change Review records alignment and requires no roadmap or plan correction

#### Scenario: Change has drifted from the roadmap
- **WHEN** the approved plan or delivered result no longer serves the governing roadmap outcome or constraints
- **THEN** Stage 2 recommends and routes the warranted plan or delivery correction under separately qualified authority

#### Scenario: Delivery evidence makes the roadmap stale
- **WHEN** the change is correctly delivered but evidence shows the governing roadmap outcome, sequence, dependency, or proof is no longer sound
- **THEN** Stage 2 records the strategic impact and routes the proposed correction to Roadmap Develop without rewriting the roadmap

#### Scenario: Roadmap and change both need material correction
- **WHEN** maintaining alignment requires changes to protected meaning in both the roadmap and complete plan
- **THEN** Change Review records one coordinated impact assessment and recommended end state, routes Roadmap Develop before the dependent Change Update, and blocks resumed execution until both corrected surfaces pass their reviews

#### Scenario: Two aligned end states remain credible
- **WHEN** evidence cannot resolve which material roadmap-and-plan alignment should govern
- **THEN** Change Review presents the options, consequences, recommendation, and exact owner decision required before either mutation

### Requirement: Change Review resolves delivered evidence and Human Acceptance

In Stage 1, Change Review SHALL independently verify the actual result and
limitation for every stable Automated Evidence label. Execution-produced
evidence SHALL be input, not self-certification, and every proof gap SHALL
enter Stage 2 for impact assessment and disposition.

After Stage 2 has no blocking finding, required correction, pending decision,
or stale affected claim, Change Review SHALL determine acceptance readiness
and present every remaining Human Acceptance label with
its claim, high-level relevant evidence, requested observation or decision,
expected result, and safe alternatives. It SHALL accept one combined owner
response or guide the owner one label at a time, preserve unaffected earlier
results, repeat only invalidated observations, and SHALL NOT infer acceptance.
These are the delivery-time obligations previewed by Plan Review.

#### Scenario: Automated Evidence is complete
- **WHEN** Stage 1 independently verifies every planned automated claim and its limitations and Stage 2 has no blocking item
- **THEN** it records those results and opens only the remaining Human Acceptance obligations

#### Scenario: Automated Evidence is inadequate
- **WHEN** an execution-produced result does not prove its stable Automated Evidence claim
- **THEN** Stage 1 records a proof gap and Stage 2 dispositions it before opening Human Acceptance

#### Scenario: Human Acceptance remains
- **WHEN** review passes and one or more owner-visible claims remain unresolved
- **THEN** Change Review presents all remaining labels and lets the owner respond together or request guided handling

#### Scenario: Prior acceptance remains valid after remediation
- **WHEN** remediation does not change a claim, behavior, evidence, risk, or owner-visible consequence
- **THEN** Change Review preserves that result and repeats only invalidated Human Acceptance

## MODIFIED Requirements

### Requirement: Independent review qualification

`change-review` SHALL run only after Change Execute checkpoints first completed
delivery or a later correction and hands it off automatically. It SHALL
qualify one exact change from durable artifacts and SHALL inspect the approved
plan, roadmap trace, tasks, implementation, evidence and limitations, prior
review and findings, Git scope, standards, changed and affected surfaces,
correction identity, and review-owned paths.

First delivery for a reviewed plan generation and an objectively new target
generation SHALL enter fresh independent review, subject to the one-fresh-per-
generation-per-top-level-session limit. A reliable bounded continuation SHALL enter main-context
review of changed and directly affected surfaces. Repository state alone SHALL
NOT activate either mode, and review SHALL NOT inherit implementation mutation
authority.

#### Scenario: First delivery enters review
- **WHEN** Change Execute completes and checkpoints first delivery
- **THEN** review reconstructs the result independently and declares only review-record and episode-checkpoint write authority

#### Scenario: Remediation enters bounded review
- **WHEN** Change Execute returns a verified bounded correction identity
- **THEN** the presiding main agent remains in the episode and inspects only changed and directly affected surfaces without dispatching a reviewer

#### Scenario: Implementation is incomplete
- **WHEN** qualification finds incomplete required execution or correction work
- **THEN** review reports the unmet prerequisite and redirects to execution without pretending to pass

#### Scenario: Correction identity is unreliable
- **WHEN** the checkpoint or affected-surface set cannot support bounded review
- **THEN** Change Review refuses a bounded pass and routes requalification or a frozen new-session review packet

### Requirement: Findings and owner-controlled correction routing

Change Review SHALL preserve material human input, Verify output, and review-
workflow findings with distinct sources, record governing dispositions in
`findings.md`, and record proof in `evidence.md`. Feedback and findings SHALL
remain advisory; qualified Direction and presiding-workflow authority SHALL be
assessed separately.

For each warranted correction, Change Review SHALL classify protected-plan
effect, consequence, authority, and review-return mode:

- implementation-only correction within stable plan and existing authority
  SHALL route to Change Execute and return automatically to Change Review;
- planning-artifact correction SHALL route through Change Update, automatic
  proportional Plan Review, and then Change Execute only after a stable plan
  and applicable execution authority;
- strategic change SHALL route to Roadmap Develop; and
- an independent outcome SHALL route to a separate change.

Change Review findings SHALL NOT directly launch another review context. Mutation
workflows SHALL NOT certify their corrections.

#### Scenario: Owner requests assessment
- **WHEN** completed delivery receives owner Feedback without correction Direction
- **THEN** Change Review records and assesses it and recommends no change or one exact correction without treating Feedback as authority

#### Scenario: Supplied feedback is already satisfied
- **WHEN** verification shows the approved plan and implementation satisfy the input
- **THEN** Change Review records evidence and dispositions no correction

#### Scenario: Review discovers an implementation defect
- **WHEN** Stage 1 finds delivery that does not match the approved plan
- **THEN** Stage 2 records the finding and routes correction only when authority is qualified

#### Scenario: Existing execution authority covers the defect
- **WHEN** the correction is exact, bounded, and already authorized by the presiding execution phase
- **THEN** Change Review routes Change Execute without asking for redundant authority

#### Scenario: Correction requires a planning edit
- **WHEN** an accepted response requires planning artifacts to change
- **THEN** Change Review routes Change Update and waits for automatic Plan Review before Change Execute

#### Scenario: Feedback changes protected plan meaning
- **WHEN** input would materially change a settled consequential plan element
- **THEN** Change Review presents impact, recommendation, authority need, and lifecycle route before mutation

#### Scenario: Evidence resolves possible human judgment
- **WHEN** evidence, standards, and prior owner decisions determine one authorized response
- **THEN** Change Review resolves the item without requesting another owner choice

#### Scenario: Remediation completes
- **WHEN** Change Execute returns its amended episode tip and correction identity
- **THEN** Change Review verifies bounded continuation or stops with a new-session packet as required

#### Scenario: Follow-up correction follows bounded review
- **WHEN** bounded Change Review finds a defect newly introduced or exposed by the consolidated batch
- **THEN** one follow-up delivery batch may return while unaffected claims remain valid, after which another blocking cycle stops

#### Scenario: Owner responds after a stop
- **WHEN** the owner supplies a decision, approval, changed direction, decline, or deferral
- **THEN** the response re-enters shared assessment or Governance qualification before mutation
