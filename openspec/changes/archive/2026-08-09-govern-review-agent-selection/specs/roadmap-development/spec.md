## MODIFIED Requirements

### Requirement: Proportional independent roadmap review

Roadmap Develop SHALL have Authoring and Review modes and SHALL enter Review
automatically after every authorized Roadmap Develop mutation before
representing strategy as stable. Automatic `new` or `effectively new` roadmap
review SHALL remain context-integrated when proportional rigor is Verification
and MAY use one isolated read-only Stage 1 only when rigor is Focused, Deep, or
Adversarial. A reliable later mutation SHALL use context-integrated Stage 1
with `bounded` coverage. Human entry SHALL follow the context-integrated rule
without an active-session isolation exception.

Roadmap Authoring SHALL define the functional objective, audience, sequenced
item results, dependencies, strategic boundaries, important architecture, and
primary real-use proof without pre-writing change-layer plans. The roadmap
SHALL remain the sole canonical roadmap-layer artifact; briefs and manual
flowcharts MAY remain noncanonical snapshots.

Plan Review Stage 1 SHALL identify current complete-plan misalignment or
uncertainty against objective, item identity/link, sequence, dependency,
lifecycle status, inter-item boundary, or later-item relationship. For every
issue, Stage 2 SHALL assess the proposed response's roadmap impact,
distinguish no roadmap-layer effect from a strategic effect, recommend Roadmap
Develop when warranted, and ask the owner `update now` or `defer/skip`.
Roadmap Develop SHALL run only when the owner chooses now. A recorded
defer/skip choice SHALL leave the OpenSpec change standalone, with no current
roadmap-fit claim or roadmap lifecycle effect.

New or materially ambiguous roadmap authoring SHALL normally compose
`openspec-explore`. Review rigor SHALL remain proportional to scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and credible
alternatives rather than document size. Deep and Adversarial Review Stage 1
SHALL compose read-only `openspec-explore`.

An owner MAY manually trigger review of an eligible stable or current roadmap.
The request SHALL enter as human review, preserve input for Stage 2, and grant
no roadmap mutation authority unless the same Direction separately qualifies
an exact correction. Stage 1 SHALL run in that session's presiding context; an
owner seeking a fresh context opens a fresh session and invokes Review there.
Review alone SHALL NOT authorize implementation or a downstream change.

#### Scenario: New high-judgment roadmap reaches review

- **WHEN** a complete or effectively new roadmap result requires ambiguity,
  strategy, or tradeoff judgment
- **THEN** Roadmap Develop Review freezes the packet and uses one isolated
  Stage 1 reviewer

#### Scenario: New roadmap review is verification-dominant

- **WHEN** a complete roadmap result qualifies for simple context-integrated
  verification under the accepted rigor rule
- **THEN** Roadmap Develop Review records the basis and runs Stage 1 in the
  presiding context

#### Scenario: Roadmap correction is bounded

- **WHEN** an exact roadmap correction scope returns with a reliable retained
  baseline
- **THEN** Roadmap Develop Review rechecks that scope in the presiding context
  and does not dispatch an isolated reviewer

#### Scenario: Review identifies implementation work

- **WHEN** Roadmap Develop Review confirms or discovers a durable delivery
  outcome
- **THEN** it records or returns that outcome without initiating a change

#### Scenario: Simple new roadmap enters automatic review

- **WHEN** a new roadmap automatically enters verification-dominant review
- **THEN** Stage 1 may run context-integrated with the rigor basis recorded

#### Scenario: Higher-rigor new roadmap enters automatic review

- **WHEN** a new roadmap automatically enters a judgment-heavy review
- **THEN** Stage 1 uses one isolated reviewer

#### Scenario: Clear bounded roadmap correction completes

- **WHEN** a clear correction is exactly bounded to a retained roadmap baseline
- **THEN** the presiding context performs the bounded recheck

#### Scenario: Roadmap size alone does not determine review

- **WHEN** roadmap size differs from its ambiguity, risk, or judgment needs
- **THEN** proportional rigor is based on the substantive factors rather than
  size alone

#### Scenario: Owner manually requests roadmap review

- **WHEN** the owner directly invokes review for an existing roadmap
- **THEN** human-entry bounded routing applies

#### Scenario: Initiated plan gains change-layer detail

- **WHEN** an initiated change plan adds detail below the roadmap abstraction
- **THEN** roadmap review preserves the roadmap/change ownership boundary and
  does not demand detail synchronization

#### Scenario: Owner chooses roadmap update now

- **WHEN** Stage 2 presents an authorized roadmap-impact choice and the owner
  chooses update now
- **THEN** it routes the exact roadmap work without performing it during review

#### Scenario: Owner defers roadmap update

- **WHEN** the owner defers an identified roadmap update
- **THEN** review records the decision and applies no roadmap mutation

#### Scenario: Owner approves a new roadmap

- **WHEN** the owner approves a newly authored roadmap result
- **THEN** its automatic complete review uses proportional routing before the
  workflow claims review readiness

#### Scenario: Strategic mutation makes the roadmap effectively new

- **WHEN** roadmap mutation changes strategy beyond a reliable bounded baseline
- **THEN** Preflight records invalidated coverage as `effectively new` and
  selects isolated Stage 1 when proportional rigor exceeds Verification

#### Scenario: Current-item roadmap update preserves strategy

- **WHEN** a bounded current-item correction preserves strategy and retained
  meaning
- **THEN** Change Update may bundle that exact roadmap path, Plan Review
  verifies it, and the bounded recheck remains context-integrated

#### Scenario: Roadmap change is strategic or uncertain

- **WHEN** a complete roadmap change is strategic, ambiguous, or uncertain
- **THEN** qualification routes it to Roadmap Develop before plan mutation
  depends on it

### Requirement: Honest roadmap continuation without an isolated reviewer

Roadmap Develop SHALL preserve a checkpointed result as review-pending only
when Preflight selected isolated Stage 1 and the active harness cannot run an
internal subagent. It SHALL return an exact packet for read-only review and
SHALL NOT represent context-integrated Stage 1 as independent or the roadmap
as stable. It SHALL NOT launch another harness or agent CLI.

When the owner supplies compatible manual Stage 1 output from a manually
opened fresh session, Roadmap Develop SHALL verify packet identity, process it
through Stage 2, and launch no second review context. An owner MAY waive
selected isolated review only through an exact override naming the target,
result, consequences, and limitations. Context-integrated human entry,
automatic Verification, and reliable bounded returns SHALL dispatch no
isolated reviewer and require no isolation waiver.

#### Scenario: Harness lacks internal subagents

- **WHEN** isolated roadmap review is required and the active harness cannot
  dispatch an internal subagent
- **THEN** the workflow returns the frozen packet and stops before Stage 1

#### Scenario: Owner returns a manual fresh-session review

- **WHEN** the owner supplies review output from a fresh session using the
  frozen packet
- **THEN** the presiding workflow validates the output contract before Stage 2

#### Scenario: Selected isolated review waits for manual review

- **WHEN** proportional routing selects isolation but internal subagents are
  unavailable
- **THEN** the workflow returns the packet and waits for manual review output

#### Scenario: Manual review output returns

- **WHEN** manual roadmap review output returns
- **THEN** the presiding workflow validates packet identity and response shape
  before continuing

#### Scenario: Context-integrated review needs no isolated worker

- **WHEN** complete roadmap review qualifies as context-integrated verification
- **THEN** absence of internal subagents does not block Stage 1

#### Scenario: Owner waives selected isolated review

- **WHEN** the owner asks to waive a selected isolated complete-pass review
- **THEN** the workflow records the requested override and applies the existing
  governance override rule rather than silently claiming isolation occurred

#### Scenario: Mandatory isolated review waits for manual review

- **WHEN** isolated roadmap review is mandatory and internal subagents are
  unavailable
- **THEN** the workflow stops with the frozen packet

#### Scenario: Bounded review needs no isolated worker

- **WHEN** roadmap review coverage is bounded
- **THEN** Stage 1 runs in the presiding context regardless of subagent support

#### Scenario: Owner waives mandatory isolated review

- **WHEN** the owner asks to waive mandatory isolated complete-pass review
- **THEN** the workflow uses the existing explicit-override process and does
  not mislabel a context-integrated pass as independent

### Requirement: Human Roadmap Develop Review entry is always bounded

In this retained requirement title, `bounded` describes context ownership for
human entry; it does not replace the separately recorded coverage result.

Roadmap Develop SHALL treat eligible Feedback, Direction, comments, and direct
review invocation as human Review entry. Human entry SHALL always run Stage 1
in the presiding context and SHALL NOT dispatch `stage-1-reviewer`, regardless
of whether coverage is `new`, `bounded`, or `effectively new`, including when
the owner asks that session for independence. Review SHALL still calibrate
proportional rigor, inspect the complete necessary strategic scope, preserve
supplied human input for Stage 2, and record that the result is
context-integrated rather than independent.

If the owner wants fresh-context review, the workflow MUST explain that the
owner can open a fresh session and invoke Roadmap Develop Review there. That
fresh session is itself the new presiding context and MUST NOT redispatch the
review.

Only automatic Review entry from frozen Roadmap Develop Authoring mutation MAY
select isolated Stage 1 under the shared Preflight criteria, and automatic
Verification-tier review SHALL remain context-integrated.

#### Scenario: Owner invokes Roadmap Develop Review directly

- **WHEN** the owner invokes Roadmap Develop Review for an existing roadmap
  target
- **THEN** the workflow uses bounded context-integrated Stage 1

#### Scenario: Owner asks the active session for independent review

- **WHEN** the owner asks a directly invoked Roadmap Develop Review session to
  dispatch an independent reviewer
- **THEN** the workflow does not dispatch one and provides the fresh-session
  instruction

#### Scenario: Owner manually opens a fresh review session

- **WHEN** the owner invokes Roadmap Develop Review in a manually opened fresh
  session
- **THEN** that session performs context-integrated Stage 1 itself without
  isolated dispatch and records coverage separately

#### Scenario: Owner directly requests first-roadmap review

- **WHEN** the owner directly invokes Roadmap Develop Review for an existing
  first roadmap
- **THEN** coverage is recorded as `new` and Stage 1 is context-integrated

#### Scenario: Human input concerns effectively new strategy

- **WHEN** direct human input asks to review an existing effectively new
  strategy
- **THEN** the active session remains context-integrated, records `effectively
  new` coverage, and stops if target facts cannot be established

#### Scenario: Authoring hands off a new roadmap automatically

- **WHEN** Roadmap Develop automatically hands off a complete new roadmap
- **THEN** proportional automatic complete-pass routing applies

#### Scenario: Owner explicitly requests fresh roadmap review

- **WHEN** the owner asks the active review session for fresh independent
  roadmap review
- **THEN** it does not dispatch and directs the owner to invoke review in a
  manually opened fresh session
