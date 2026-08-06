## MODIFIED Requirements

### Requirement: Proportional independent roadmap review

Roadmap Develop SHALL have Authoring and Review modes and SHALL enter Review
automatically after every authorized Roadmap Develop mutation before
representing strategy as stable. Automatic `new`/`effectively new` roadmap review
SHALL remain bounded when proportional rigor is Verification and MAY use one
isolated read-only Stage 1 only when rigor is Focused, Deep, or Adversarial. A
reliable later mutation SHALL use bounded Stage 1. Human entry SHALL follow the
explicit human-entry rule and exception.

Roadmap Authoring SHALL define the functional objective, audience, sequenced
item results, dependencies, strategic boundaries, important architecture, and
primary real-use proof without pre-writing change-layer plans. The roadmap
SHALL remain the sole canonical roadmap-layer artifact; briefs and manual
flowcharts MAY remain noncanonical snapshots.

Plan Review Stage 1 SHALL identify current complete-plan misalignment or
uncertainty against objective, item identity/link, sequence, dependency,
lifecycle status, inter-item boundary, or later-item relationship. For every
issue, Stage 2 SHALL assess the proposed response's roadmap impact, distinguish
no roadmap-layer effect from a strategic effect, recommend Roadmap Develop when
warranted, and ask the owner `update now` or `defer/skip`. Roadmap Develop
SHALL run only when the owner chooses now. A recorded defer/skip choice SHALL
leave the OpenSpec change standalone, with no current roadmap-fit claim or
roadmap lifecycle effect.

New or materially ambiguous roadmap authoring SHALL normally compose
`openspec-explore`. Review rigor SHALL remain proportional to scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and credible
alternatives rather than document size. Deep and Adversarial Review Stage 1
SHALL compose read-only `openspec-explore`.

An owner MAY manually trigger review of an eligible stable or current roadmap.
The request SHALL enter as human review, preserve input for Stage 2, and grant
no roadmap mutation authority unless the same Direction separately qualifies
an exact correction.

#### Scenario: Simple new roadmap enters automatic review
- **WHEN** Roadmap Develop checkpoints a new roadmap and proportional factors select Verification
- **THEN** Review uses bounded Stage 1 in the presiding context

#### Scenario: Higher-rigor new roadmap enters automatic review
- **WHEN** Roadmap Develop checkpoints a roadmap whose coverage is `new` or `effectively new` and proportional factors select Focused, Deep, or Adversarial rigor
- **THEN** Review uses one isolated read-only Stage 1 before stability

#### Scenario: Clear bounded roadmap correction completes
- **WHEN** an authorized roadmap correction is reversible, directly supported, and has a reliable changed and affected surface set
- **THEN** Roadmap Develop Preflight selects bounded Stage 1 with proportional depth and no reviewer dispatch

#### Scenario: Roadmap size alone does not determine review
- **WHEN** a roadmap has many items but low uncertainty and no consequential alternative
- **THEN** Roadmap Develop does not select review depth or isolation solely from item count or document length

#### Scenario: Owner manually requests roadmap review
- **WHEN** an eligible roadmap exists and the owner asks to review it without authorizing a correction
- **THEN** Roadmap Develop preserves the request for Stage 2 and uses bounded Stage 1 unless the invocation explicitly requests isolated, fresh, or sub-agent review

#### Scenario: Initiated plan gains change-layer detail
- **WHEN** a plan becomes more precise without changing roadmap-layer truth
- **THEN** no roadmap update or Roadmap Develop invocation is required

#### Scenario: Owner chooses roadmap update now
- **WHEN** Plan Review Stage 2 determines that the response to a Stage 1 alignment issue has roadmap-layer impact and the owner chooses update now
- **THEN** Roadmap Develop owns the qualified roadmap correction before roadmap fit is claimed

#### Scenario: Owner defers roadmap update
- **WHEN** the owner chooses later or skip after an objective or future-sequence impact is identified
- **THEN** Roadmap Develop is not invoked and the change continues standalone without roadmap lifecycle effects

### Requirement: Honest roadmap continuation without an isolated reviewer

Roadmap Develop SHALL preserve a checkpointed result as review-pending only
when Preflight selected isolated Stage 1 and that reviewer cannot run. It SHALL
return an exact packet for read-only review and SHALL NOT represent
context-integrated Stage 1 as independent or the roadmap as stable.

When the owner supplies compatible manual Stage 1 output, Roadmap Develop SHALL
verify packet identity, process it through Stage 2, and launch no second review
context. An owner MAY waive selected isolated review only through an exact
override naming the target, result, consequences, and limitations.
Context-integrated human entry, automatic Verification, and reliable bounded
returns SHALL dispatch no isolated reviewer and require no isolation waiver.

#### Scenario: Selected isolated review waits for manual review
- **WHEN** Preflight selected isolated Stage 1 for an automatic higher-rigor `new` or `effectively new` roadmap and the reviewer is unavailable
- **THEN** Roadmap Develop returns a self-contained packet and leaves the checkpoint review-pending

#### Scenario: Manual review output returns
- **WHEN** the owner returns compatible output from an independent task
- **THEN** Roadmap Develop verifies packet identity and dispositions findings in Stage 2 without another isolated Stage 1

#### Scenario: Context-integrated review needs no isolated worker
- **WHEN** entry is human without an explicit isolation request, automatic Verification, or a reliable bounded return
- **THEN** the presiding agent completes proportional Stage 1 without dispatch or an isolation waiver

#### Scenario: Owner waives selected isolated review
- **WHEN** the owner explicitly waives selected isolation for one exact automatic roadmap target and checkpoint
- **THEN** Roadmap Develop records the override, consequences, and limitations before representing the result as stable

## ADDED Requirements

### Requirement: Human Roadmap Develop Review entry is always bounded

Roadmap Develop SHALL treat eligible Feedback, Direction, comments, and direct
review invocation as human Review entry. Human entry SHALL always run Stage 1
in the presiding context and SHALL NOT dispatch `stage-1-reviewer`, regardless
of whether the target is a first roadmap, lacks a prior review baseline, or
would otherwise be effectively new, unless that same invocation explicitly
requests isolated, fresh, or sub-agent review. Review SHALL still calibrate proportional
rigor, inspect the complete necessary strategic scope, preserve supplied human
input for Stage 2, and record that the result is bounded rather than
independent.

Only automatic Review entry from frozen Roadmap Develop Authoring mutation MAY
select isolated Stage 1 under the shared Preflight criteria, and automatic
Verification-tier review SHALL remain bounded.

#### Scenario: Owner directly requests first-roadmap review
- **WHEN** the owner invokes Roadmap Develop Review for an eligible first roadmap
- **THEN** Review selects bounded Stage 1 in the presiding context and dispatches no isolated reviewer

#### Scenario: Human input concerns effectively new strategy
- **WHEN** eligible human entry concerns a roadmap whose coverage would be effectively new under automatic entry
- **THEN** Review expands bounded inspection and rigor as required without enabling isolation

#### Scenario: Authoring hands off a new roadmap automatically
- **WHEN** Roadmap Develop Authoring freezes a new roadmap and enters Review automatically
- **THEN** Review keeps Verification bounded and may select isolated Stage 1 only for Focused, Deep, or Adversarial rigor under the shared criteria

#### Scenario: Owner explicitly requests fresh roadmap review
- **WHEN** the human invocation instructs Roadmap Develop Review to use isolated, fresh, or sub-agent review
- **THEN** Review dispatches isolated read-only Stage 1 and gains no roadmap mutation authority

### Requirement: Roadmap and initiated change have distinct canonical layers

Before initiation, the roadmap item SHALL be canonical for a candidate change
and its position in the objective. After initiation, the OpenSpec change SHALL
be canonical for detailed change-layer outcome, requirements, design, tasks,
documentation plan, evidence, and acceptance. The roadmap SHALL remain
canonical for objective, item identity/link, sequence, dependencies, lifecycle
status, inter-item boundaries, and later-item relationships and SHALL NOT be
kept textually synchronized with change-layer detail.

Roadmap Develop SHALL own an accepted request to change roadmap-layer truth.
Plan Review Stage 1 SHALL identify the current issue and Stage 2 SHALL assess
the response's roadmap impact and recommend Roadmap Develop when warranted,
while the owner may choose update now or defer/skip. Roadmap Develop
SHALL NOT be invoked merely because an initiated plan becomes more precise
within the established item boundary or after the owner records deferral.

#### Scenario: Initiated change gains detail
- **WHEN** an initiated OpenSpec change refines change-layer meaning while preserving every roadmap-layer fact
- **THEN** the change remains canonical and no roadmap synchronization is required

#### Scenario: Roadmap-layer relationship changes
- **WHEN** an initiated change affects objective, identity/link, sequence, dependency, status, inter-item boundary, or later-item meaning
- **THEN** the lifecycle owner recommends Roadmap Develop and invokes it only if the owner chooses to update now
