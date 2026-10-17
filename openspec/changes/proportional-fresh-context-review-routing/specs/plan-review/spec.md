## ADDED Requirements

### Requirement: Plan Review placement follows the policy chart
Plan Review placement SHALL follow the coverage and rigor chart owned by the context-and-handoffs policy standard. A first complete plan, an effectively new plan and an owner general review request SHALL be reviewed in one fresh Plan Review session at every rigor. A bounded plan change SHALL be reviewed in the same planner context at Verification or Focused rigor and in a fresh session at Deep or Adversarial rigor.

#### Scenario: Simple first complete plan arrives
- **WHEN** Change Initiate checkpoints a reconciled first complete plan and Preflight records `new` coverage and Verification rigor
- **THEN** Initiate launches one fresh Plan Review session, which performs both stages

#### Scenario: Update makes the plan effectively new
- **WHEN** Change Update returns replacement-level, extensively interacting or cumulative changes relative to the plan baseline
- **THEN** Preflight records `effectively new` coverage and the review runs in one fresh Plan Review session

#### Scenario: Bounded Update returns at Focused rigor
- **WHEN** Change Update returns a reliable bounded scope packet that Preflight classifies as Focused
- **THEN** the same planner context performs both stages without a launch

#### Scenario: Deep challenge of a bounded plan change
- **WHEN** Preflight classifies a bounded plan change as Deep or Adversarial
- **THEN** one fresh Plan Review session is launched

### Requirement: Plan Review stays read-only during Stage 1 and dispatches no reviewer
Plan Review SHALL keep implementation read-only and SHALL keep the plan read-only during Stage 1. It SHALL NOT start a separate reviewer for Stage 1. A fresh Plan Review session SHALL run Change Update itself for corrections its Stage 2 confirms. Rigor SHALL inform the agent's escalation recommendation for a fresh launch without selecting a pair or tier; any escalation needs owner approval.

#### Scenario: Fresh Plan Review confirms a correction
- **WHEN** Stage 2 of a fresh Plan Review session confirms a plan correction
- **THEN** that session runs Change Update and places the re-review by the chart, launching no other planner session

#### Scenario: Deep challenge recommends escalation
- **WHEN** a fresh Plan Review is launched at Deep rigor
- **THEN** the agent may recommend a higher tier, and only an owner-approved escalation changes the pair

### Requirement: Human plan entry follows the owner-request rule
Owner Feedback, Direction and comments on a plan SHALL enter Stage 2 in the current session. An owner targeted question SHALL be placed by the chart in the current context. An owner request to review the whole plan, or for a fresh or independent review, SHALL launch one fresh Plan Review session. Applicable owner-operated external Stage 1 work SHALL enter as prior work.

#### Scenario: Owner invokes Plan Review directly
- **WHEN** the owner asks for a review of an existing complete plan without external Stage 1 work
- **THEN** Preflight records `total` coverage and one fresh Plan Review session is launched

#### Scenario: Owner supplies external Plan Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact complete-plan checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without repeated unchanged review

#### Scenario: Owner asks a targeted plan question
- **WHEN** the owner asks whether one task's check is sufficient
- **THEN** the current context assesses it by the chart and launches nothing unless rigor is Deep or Adversarial

## MODIFIED Requirements

### Requirement: Plan Stage 2 owns dispositions and later corrections use bounded Stage 1
Stage 2 SHALL own dispositions and `plan-review.md`. A later correction SHALL be reviewed with coverage and rigor classified by Preflight and placed by the chart; a correction is not automatically bounded or low-rigor.

#### Scenario: Bounded Update returns
- **WHEN** Change Update returns a complete factual scope packet and Preflight classifies it as bounded against the plan baseline
- **THEN** Plan Review assesses changed and directly affected context with proportional rigor in the placement the chart gives

### Requirement: Human plan review still calibrates rigor and records external sources
Plan Review SHALL still calibrate proportional rigor, inspect the complete necessary scope, preserve supplied human input for Stage 2, and record the external source and limitations truthfully.

#### Scenario: Owner directly requests first-plan review
- **WHEN** the owner directly invokes Plan Review for an existing first plan
- **THEN** coverage is recorded as `new` and the review runs in one fresh Plan Review session or consumes applicable external prior work

#### Scenario: Human input concerns an effectively new plan
- **WHEN** direct human input asks to review an existing effectively new plan
- **THEN** the active session records `effectively new` coverage, launches one fresh Plan Review session, and stops if target facts cannot be established

### Requirement: Plan Review creates no reviewer branch or replacement agent
Plan Review SHALL NOT create a reviewer branch or durable reviewer workspace, duplicate the canonical workspace, automatically attach an occupied foreign checkout, launch a provider or replacement agent except through a session-handoff launch permitted by `governed-work`, or accept command-specific cwd as session placement.

#### Scenario: Automatic isolated Stage 1 is selected
- **WHEN** Preflight selects fresh placement
- **THEN** the producing session makes one session-handoff launch into the exact canonical workspace and creates no reviewer branch, worktree or Paseo workspace

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction

#### Scenario: Owner approves launching the Plan Review destination
- **WHEN** a fresh Plan Review launch or the stable-plan handoff to Change Execute is permitted under `launch-approval`
- **THEN** the session-handoff helper starts one new session in the exact canonical workspace with the complete packet, Plan Review performs no write on the launched session's behalf, and the launched session performs the same placement checks before any mutation

### Requirement: Isolated and external plan reviewers inspect exact checkpoints without local checkouts
A fresh Plan Review session SHALL review the exact recorded checkpoint in the canonical workspace without creating a reviewer checkout. A genuinely cross-machine or owner-operated external reviewer SHALL inspect the exact verified published checkpoint when that route requires remote access.

#### Scenario: Automatic isolated Stage 1 is selected
- **WHEN** a fresh Plan Review session starts
- **THEN** it verifies the recorded checkpoint, writes nothing during Stage 1, and creates no durable branch, worktree or Paseo workspace

#### Scenario: Review checkpoint is unavailable remotely
- **WHEN** genuinely cross-machine or owner-operated external Stage 1 requires remote access but the exact checkpoint or packet cannot be published and verified under applicable authority
- **THEN** Plan Review stops that external route with the publication or access blocker and does not create a reviewer checkout as a fallback

## REMOVED Requirements

### Requirement: Human Plan Review entry is always bounded
**Reason**: A general owner review request now launches a fresh session.
**Migration**: Use *Human plan entry follows the owner-request rule*.

### Requirement: Automatic plan coverage selects bounded or isolated Stage 1 by rigor
**Reason**: New and effectively new plans are always reviewed fresh.
**Migration**: Use *Plan Review placement follows the policy chart*.

### Requirement: Plan Review stays read-only with at most one terminal isolated Stage 1
**Reason**: No reviewer is dispatched.
**Migration**: Use *Plan Review stays read-only during Stage 1 and dispatches no reviewer*.

### Requirement: Isolated plan review maps rigor to requested reasoning
**Reason**: Folded into the read-only requirement for fresh launches.
**Migration**: Use *Plan Review stays read-only during Stage 1 and dispatches no reviewer*.

### Requirement: Bounded plan Stage 1 dispatches no profile and fallbacks are recorded
**Reason**: The local reviewer and its external fallback are removed.
**Migration**: A failed fresh launch returns the manual handoff under `governed-work`.

### Requirement: Human plan entry runs Stage 1 in the presiding context unless external work is supplied
**Reason**: Superseded by the owner-request rule.
**Migration**: Use *Human plan entry follows the owner-request rule*.

### Requirement: Fresh-context plan review requires a manually opened fresh session
**Reason**: The agent now launches the fresh session.
**Migration**: Use *Human plan entry follows the owner-request rule*.

### Requirement: Only automatic Initiate or Update handoff may select isolated plan Stage 1
**Reason**: Placement follows the chart for every entry.
**Migration**: Use *Plan Review placement follows the policy chart*.
