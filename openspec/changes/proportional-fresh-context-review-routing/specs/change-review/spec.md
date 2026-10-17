## ADDED Requirements

### Requirement: Change Review placement follows the policy chart
Change Review placement SHALL follow the coverage and rigor chart owned by the context-and-handoffs policy standard. Change Execute SHALL run Preflight for the delivery it hands off. A first, effectively new or owner-requested whole delivery SHALL be reviewed in one fresh Change Review session at every rigor. A bounded correction SHALL be reviewed in the same Execute context at Verification or Focused rigor and in a fresh session at Deep or Adversarial rigor.

#### Scenario: Execute hands off first delivery automatically
- **WHEN** Change Execute checkpoints a complete first delivery
- **THEN** Execute records Preflight and launches one fresh Change Review session, which performs both stages

#### Scenario: Bounded Deep correction
- **WHEN** Preflight classifies a bounded delivery correction as Deep
- **THEN** one fresh Change Review session is launched

### Requirement: A fresh Change Review routes fixes without implementing them
A fresh Change Review session SHALL change no delivered output. It SHALL route confirmed implementation fixes to a new Execute context and SHALL run Change Update itself for confirmed planning problems, then hand the corrected plan to a new Execute context. A same-context Change Review in Execute SHALL leave planning problems to one fresh planning session.

#### Scenario: Fresh review finds an implementation defect
- **WHEN** Stage 2 of a fresh Change Review confirms an implementation fix
- **THEN** the session records it, changes no delivered file, and launches a new Execute context

#### Scenario: Fresh review finds a planning problem
- **WHEN** Stage 2 of a fresh Change Review confirms a planning problem
- **THEN** the session runs Change Update and its re-review by the chart, then a new Execute context implements the corrected plan

### Requirement: Human delivery entry follows the owner-request rule
Owner Feedback, Direction and comments on a delivery SHALL enter Stage 2 in the current session. An owner targeted question SHALL be placed by the chart in the current context. An owner request to review the whole delivery, or for a fresh or independent review, SHALL launch one fresh Change Review session and grant no mutation authority. Applicable owner-operated external Stage 1 work SHALL enter as prior work.

#### Scenario: Owner invokes Change Review directly
- **WHEN** the owner asks for a review of an existing completed delivery without external Stage 1 work
- **THEN** Preflight records `total` coverage and one fresh Change Review session is launched

#### Scenario: Owner supplies external Change Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact completed-delivery checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without repeated unchanged review

#### Scenario: Owner explicitly requests isolated delivery review
- **WHEN** the owner asks for an isolated, fresh or sub-agent review
- **THEN** one fresh Change Review session is launched and no reviewer is dispatched

## MODIFIED Requirements

### Requirement: Independent review qualification
`change-review` SHALL run after Change Execute checkpoints first completed delivery or a later correction and records Preflight, or after an eligible human review entry. It SHALL qualify one exact change from durable artifacts and SHALL inspect the approved plan, roadmap trace when current, tasks, implementation, evidence and limitations, prior review and findings, Git scope, standards, changed and affected surfaces, returned mutation facts, and review-owned paths.

#### Scenario: First delivery enters automatic review
- **WHEN** Change Execute hands off first delivery
- **THEN** one fresh Change Review session reconstructs the result independently in read-only Stage 1, then owns Stage 2, the record and the checkpoint

#### Scenario: Bounded remediation enters automatic review
- **WHEN** Change Execute returns complete mutation facts and Preflight classifies them as bounded at Verification or Focused rigor
- **THEN** Stage 1 runs in the Execute context over every changed surface plus dependent context and evidence, and nothing is launched

#### Scenario: Implementation is incomplete
- **WHEN** qualification finds incomplete required execution or correction work
- **THEN** review reports the unmet prerequisite and routes it to execution under the fix-ownership rules

#### Scenario: Correction identity is unreliable
- **WHEN** the checkpoint or affected-surface set cannot support bounded review
- **THEN** Change Review refuses a bounded pass and routes requalification or a fresh review session as the qualified Preflight result requires

#### Scenario: First delivery enters review
- **WHEN** Change Execute completes and checkpoints first delivery
- **THEN** the fresh Change Review session performs read-only Stage 1 and then Stage 2 with record and checkpoint ownership

#### Scenario: Remediation enters bounded review
- **WHEN** Change Execute returns complete mutation facts and Preflight classifies them as bounded at Verification or Focused rigor
- **THEN** the Execute context inspects every changed surface plus dependent context and evidence without a launch

### Requirement: Bounded corrections may use bounded Stage 1 and volume alone is not effectively new
A reliable bounded correction SHALL be placed by the chart. Effectively-new eligibility SHALL require unusable prior baseline coverage; surface volume or cleanup alone SHALL NOT qualify.

#### Scenario: Bounded corrected delivery returns
- **WHEN** Change Execute returns a verified bounded-continuation impact set
- **THEN** Change Review assesses changed and directly affected context in the chart's placement, without calling a same-context review independent

#### Scenario: Delivery is effectively new
- **WHEN** Change Execute returns replacement-level, extensively interacting, or cumulatively unbounded changes relative to the delivery baseline
- **THEN** Preflight records invalidated coverage and one fresh Change Review session is launched

### Requirement: Change Review creates no reviewer branch or replacement agent
Review SHALL NOT create a reviewer branch, automatically attach an occupied foreign checkout, launch a provider or replacement agent except through a session-handoff launch permitted by `governed-work`, silently move the change, or accept command-specific cwd as session placement.

#### Scenario: Independent delivery review is isolated
- **WHEN** Preflight selects fresh placement
- **THEN** the producing session makes one session-handoff launch into the exact canonical workspace and creates no reviewer branch, worktree or Paseo workspace

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or delivered checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction without launching another agent unless a session-handoff launch for that transfer is permitted

#### Scenario: Owner approves launching the Change Review destination
- **WHEN** a fresh Change Review launch or a Change Review transfer is permitted under `launch-approval`
- **THEN** the session-handoff helper starts one new session in the exact canonical workspace with the complete packet, Review performs no write on the launched session's behalf, and the launched session performs the same placement checks before any mutation

### Requirement: Isolated and external reviewers inspect exact checkpoints without local checkouts
A fresh Change Review session SHALL review the exact recorded delivery checkpoint in the canonical workspace without creating a reviewer checkout. A genuinely cross-machine or owner-operated external reviewer SHALL inspect the exact verified published checkpoint when that route requires remote access.

#### Scenario: Independent delivery review is isolated
- **WHEN** a fresh Change Review session starts
- **THEN** it verifies the recorded checkpoint, writes nothing during Stage 1, and creates no durable branch, worktree or Paseo workspace

#### Scenario: External delivery review requires remote access
- **WHEN** genuinely cross-machine or owner-operated external review is selected and exact publication and access are separately authorized and verified
- **THEN** the reviewer reads the exact remote delivery checkpoint and bounded packet without creating a repository resource controlled by the presiding workflow

## REMOVED Requirements

### Requirement: Automatic delivery coverage selects the Stage 1 mode
**Reason**: Replaced by the chart.
**Migration**: Use *Change Review placement follows the policy chart*.

### Requirement: First and effectively new deliveries receive isolated Stage 1
**Reason**: They now receive a fresh review session, not a dispatched reviewer profile.
**Migration**: Use *Change Review placement follows the policy chart*.

### Requirement: Isolated delivery Stage 1 is terminal and bounded rechecks stay in the presiding context
**Reason**: No reviewer is dispatched.
**Migration**: Use governed-review *A fresh review session runs both stages and dispatches no reviewer*.

### Requirement: Only an explicit isolation instruction selects isolated delivery Stage 1
**Reason**: Superseded by the owner-request rule.
**Migration**: Use *Human delivery entry follows the owner-request rule*.

### Requirement: Human delivery entry runs Stage 1 in the presiding context unless external work is supplied
**Reason**: Superseded by the owner-request rule.
**Migration**: Use *Human delivery entry follows the owner-request rule*.

### Requirement: Fresh-context delivery review requires a manually opened fresh session
**Reason**: The agent now launches the fresh session.
**Migration**: Use *Human delivery entry follows the owner-request rule*.

### Requirement: Only automatic Execute handoff may select isolated delivery Stage 1
**Reason**: Placement follows the chart for every entry.
**Migration**: Use *Change Review placement follows the policy chart*.
