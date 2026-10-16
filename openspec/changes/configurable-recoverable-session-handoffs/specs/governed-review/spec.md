## ADDED Requirements

### Requirement: The planner role makes local the stated default
When no controlling plan entry or applicable Direction answers and the planner role, which covers `stage-1-review`, has a usable default tier, review SHALL state a local review with that pair, role, tier and reason. Under `always-ask` it SHALL offer external as the alternative and wait for a yes; under `ask-on-escalation` it SHALL dispatch; under `always-external` it SHALL use the External Advisory handoff.

#### Scenario: Always-ask reviewer launch
- **WHEN** Preflight selects isolated Stage 1, no plan or Direction answer applies, the planner role is usable and the setting is `always-ask`
- **THEN** review states the local pair, offers external, and dispatches only after the owner's yes

### Requirement: Reviewer escalation needs owner approval
A planner tier above default for isolated review SHALL need owner approval under every setting. The agent MAY recommend it from its situational judgment of the review.

#### Scenario: Agent recommends reviewer escalation
- **WHEN** the agent judges that a review warrants a planner tier above default
- **THEN** it names the reason and the tier's options and dispatches the escalated pair only after owner approval

### Requirement: Review launches share the lifecycle launch safeguards
Pre-launch validation, the 200-character helper-built title, bounded correction after a confirmed rejection, reconciliation before retry and the observed-pair check SHALL apply to the review start as they do to lifecycle launches.

#### Scenario: Uncertain review start is reconciled
- **WHEN** the review start times out and reconciliation finds the one session carrying this attempt's marker
- **THEN** the helper adopts that session, starts no second reviewer, and continues within the same ten-minute ceiling

## MODIFIED Requirements

### Requirement: Review and launch start from one derived command
A local review or lifecycle launch SHALL start with one helper command from the change's worktree. The helper SHALL derive repository, branch, change and checkpoint (HEAD); the caller supplies only the review kind or entry, an owner-named pair or confirming owner words, an approved escalation, the approval for a launch, the baseline for Change Review, and owner feedback. The review identity SHALL also name the change files as `openspec/changes/<change>/` at the checkpoint.

#### Scenario: Presiding agent dispatches a review
- **WHEN** Plan Review or Change Review dispatches the local reviewer
- **THEN** it runs the documented command without reading the helper source or writing a request file

### Requirement: Isolated Stage 1 asks local or external and the workflow chooses the local mechanism
Review Preflight SHALL decide isolation under the existing coverage and rigor rules without asking the owner. When it selects isolation and no plan, Direction or question-free setting answers, review SHALL ask one question offering a local or an external reviewer, stating local as the default only when the planner role supplies a pair. Local SHALL use the contained `pi-reviewer` session; external SHALL use the External Advisory handoff. The owner SHALL NOT choose the local mechanism.

#### Scenario: The question recommends a local pair
- **WHEN** review asks the local-or-external question
- **THEN** it states the planner role's default-tier pair when one is usable, otherwise recommends one pair with a short reason based on the review's cognitive demand, and lists other available pairs

#### Scenario: Owner chooses a local reviewer
- **WHEN** Preflight selects isolated Stage 1, no plan or Direction answer applies, and the owner chooses a local reviewer with a model and reasoning pair
- **THEN** one contained `pi-reviewer` session in the change workspace receives only the frozen packet with that pair, and its single labeled result returns to the presiding agent

#### Scenario: Owner chooses an external reviewer
- **WHEN** the owner chooses an external reviewer
- **THEN** review prepares the External Advisory handoff and starts no session

#### Scenario: Preflight selects context-integrated review
- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** no local-or-external question is asked and no reviewer starts

### Requirement: Only the owner selects reviewer configuration by precedence
Only the owner SHALL select the reviewer route and a local reviewer's pair, directly or through model roles and `launch-approval`. After Preflight selects isolation, precedence SHALL be the controlling plan, then current owner Direction, then the planner role under the `launch-approval` setting, which under `always-ask` still asks, then one exact owner question. No agent recommendation, producer lookup or provider default SHALL select a reviewer.

#### Scenario: A controlling plan selects one pair
- **WHEN** automatic isolation is eligible and the controlling plan records a still-supported `local` choice with a pair, or an `external` choice
- **THEN** review uses that choice without reconfirmation and records its plan/checkpoint provenance

#### Scenario: No applicable pair exists
- **WHEN** neither controlling plan, applicable Direction nor a setting that permits launch without a question supplies the route and, for local, an exact pair
- **THEN** review asks the owner and dispatches nothing until the decision exists

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values including xhigh, or earlier thread transitions are available
- **THEN** none selects or raises/caps reviewer settings; unknown producer state does not block an otherwise qualified owner choice

### Requirement: The local reviewer runs one bounded session
The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change workspace, deliver only the frozen packet, wait within the ten-minute ceiling, collect one labeled advisory result for the presiding agent, and end the session. It SHALL never send the packet to, resume or import a session it did not start for this review.

#### Scenario: Local reviewer always starts fresh
- **WHEN** the local reviewer route dispatches
- **THEN** it creates a new session and never reuses one it did not start for this review

### Requirement: An unavailable local reviewer routes to the external reviewer
When the local reviewer is unavailable, fails a profile, pair, start (after any allowed correction), wait or collection step, returns no or oversized text, or fails the post-check or cleanup, review SHALL admit no partial result, SHALL NOT substitute a model or an uncontained session, and SHALL prepare the External Advisory handoff. A result with only format defects SHALL go to the usability decision instead.

#### Scenario: External fallback needs publication
- **WHEN** the local reviewer is unavailable and the review checkpoint is not already remotely reachable
- **THEN** review asks the owner before the one publication External Advisory allows, and without an answer stops with the frozen packet and the reason

#### Scenario: Native Codex has no local reviewer
- **WHEN** isolated review runs under native Codex
- **THEN** the local reviewer is unavailable and the external-reviewer route applies

#### Scenario: Local reviewer is unavailable
- **WHEN** any local reviewer precondition or safety step fails
- **THEN** no partial result is admitted and the external-reviewer handoff is returned with the exact reason

#### Scenario: Format defect with a clean post-check
- **WHEN** the collected text has only format problems and the post-check and cleanup succeed
- **THEN** the helper returns the text and validation report, and the presiding agent's usability decision governs fallback
