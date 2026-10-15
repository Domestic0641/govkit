## ADDED Requirements

### Requirement: Isolated Stage 1 asks local or external and the workflow chooses the local mechanism
Review Preflight SHALL decide whether Stage 1 is isolated under the existing coverage and rigor rules, without asking the owner. When it selects isolation and no controlling plan entry or applicable Direction answers, review SHALL ask one question offering a local or an external reviewer, with no default between them. A local choice SHALL use the contained `pi-reviewer` session; an external choice SHALL use the External Advisory handoff. The owner SHALL NOT choose the local mechanism.

#### Scenario: The question recommends a local pair
- **WHEN** review asks the local-or-external question
- **THEN** it recommends one local model and reasoning pair with a short reason based on the review's cognitive demand and lists other available pairs

#### Scenario: Owner chooses a local reviewer
- **WHEN** Preflight selects isolated Stage 1, no plan or Direction answer applies, and the owner chooses a local reviewer with a model and reasoning pair
- **THEN** one contained `pi-reviewer` session in the change workspace receives only the frozen packet with that pair, and its single labeled result returns to the presiding agent

#### Scenario: Owner chooses an external reviewer
- **WHEN** the owner chooses an external reviewer
- **THEN** review prepares the External Advisory handoff and starts no session

#### Scenario: Preflight selects context-integrated review
- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** no local-or-external question is asked and no reviewer starts

### Requirement: The local reviewer runs on one contained Paseo profile
The local isolated reviewer SHALL use the per-host `pi-reviewer` profile with the documented read-only flags, one verified Claude bridge entry, Paseo tools disabled and no `env` override. Before dispatch OSGK SHALL verify the profile command, Pi binary and bridge entry against the documented snippet. This is configured read-only access backed by the repository post-check, not a proven sandbox. OSGK SHALL NOT edit Paseo configuration.

#### Scenario: Records label the contained session
- **WHEN** a `pi-reviewer` review is recorded
- **THEN** the isolation is labeled `paseo-session: contained (pi-reviewer)`, the profile matches the snippet in `isolated-agent-profiles.md` (flags `--no-extensions --extension <verified-absolute-bridge-entry> --no-skills --no-prompt-templates --no-context-files --no-mcp --no-themes --tools read,grep,find,ls`), and only isolated Plan and Change Review Stage 1 use it

#### Scenario: Profile allows Paseo tools or sets env
- **WHEN** `pi-reviewer` lacks `paseoTools.enabled: false` or sets `env`
- **THEN** nothing is dispatched, the exact difference is reported, and the external-reviewer route applies

#### Scenario: Profile is missing or differs
- **WHEN** `pi-reviewer` is absent or its command differs from the documented flags
- **THEN** nothing is dispatched through Paseo, the exact difference is reported, and the external-reviewer route applies

#### Scenario: The Claude bridge and Paseo integration are allowed
- **WHEN** the profile disables extension discovery and explicitly names only the documented Claude bridge entry, and Paseo appends its own session-integration extension
- **THEN** both may load, the configured tools remain exactly `read`, `grep`, `find`, `ls`, and no project instructions are loaded

#### Scenario: The profile names another extension
- **WHEN** the profile names any extension other than the documented bridge entry, or the bridge entry is missing
- **THEN** no review is dispatched, the exact gap is reported and the external-reviewer route applies without silently changing the profile

#### Scenario: Reviewer attempts a write
- **WHEN** a `pi-reviewer` session is asked to change a file
- **THEN** it has no write, edit or shell tool and the repository is unchanged

### Requirement: The local reviewer runs one bounded session
The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change workspace, deliver only the frozen packet, wait within the ten-minute ceiling, collect one labeled advisory result for the presiding agent, and end the session. It SHALL never send the packet to, resume or import an existing session.

#### Scenario: Local reviewer always starts fresh
- **WHEN** the local reviewer route dispatches
- **THEN** it creates a new session and never reuses an existing one

### Requirement: Every isolated reviewer follows the Stage 1 contract
Every isolated Stage 1 packet, local or external, SHALL begin with the complete shared Stage 1 contract from `review-and-response.md` (*Stage 1 — inspect and challenge*, including the documentation questions for its target). For the local route the helper SHALL insert it, so the presiding agent cannot omit or replace it.

#### Scenario: Contract section is unavailable
- **WHEN** the helper cannot read the Stage 1 contract section
- **THEN** no session starts and the external-reviewer handoff applies

### Requirement: The isolated review packet is the contract and the review identity
The helper SHALL compose the isolated Stage 1 packet as the full contract, then a review identity block built from structured fields (review kind, change, branch, checkpoint and, for Change Review, baseline), then any owner feedback to assess, verbatim. When a review baseline is supplied, the helper SHALL itself write `git diff --stat` and the full `git diff <baseline>..<checkpoint>` of the reviewed worktree to one private file outside the worktree, name its path in the identity block, and delete it when the review ends; a failed diff SHALL refuse before any Paseo command. It SHALL add no presiding-agent instructions, focus lists, claim maps, summaries or return formats. A result without a limitations section is malformed.

#### Scenario: Read-only reviewer receives the delivery diff
- **WHEN** an isolated review with a baseline is started
- **THEN** the identity names a helper-written diff file the reviewer can read, the file lies outside the reviewed worktree so the post-check is unaffected, and it is removed after the review

#### Scenario: Presiding agent adds instructions
- **WHEN** a review request carries free text other than owner feedback to assess
- **THEN** the helper refuses before any Paseo command and starts nothing

#### Scenario: Reviewer omits limitations
- **WHEN** the collected result has findings but no limitations section
- **THEN** the result is malformed, no partial result is admitted, and the external-reviewer handoff applies

### Requirement: A repository post-check guards the local reviewer
After collection the presiding agent SHALL verify that the reviewed worktree's HEAD, its own branch ref, index, working tree including untracked and ignored files, its own worktree entry and shared Git configuration are unchanged from the frozen baseline, apart from paths on a fixed versioned harness-residue allowlist. Other branches, other worktrees and the shared stash SHALL NOT be compared, because parallel sessions change them; that is a stated limitation alongside the read-only tool profile. Any compared change SHALL make the result inadmissible and be reported, and the external-reviewer route SHALL apply.

#### Scenario: Parallel work elsewhere during a review
- **WHEN** another session commits on another branch or worktree while the reviewer runs
- **THEN** the post-check still completes and the result is admitted

#### Scenario: Local reviewer changes the repository
- **WHEN** the post-collection check finds any difference outside the harness-residue allowlist
- **THEN** the result is not admitted, the change is reported to the owner, and the external-reviewer route applies

### Requirement: An unavailable local reviewer routes to the external reviewer
When the active harness is not Pi on a Linux local Paseo host, the Paseo host is remote, the Paseo CLI is missing or incompatible, the `pi-reviewer` profile fails verification, the chosen pair is unavailable, or start, wait or collection fails, review SHALL admit no partial result, SHALL NOT substitute a model or an uncontained session, and SHALL prepare the External Advisory handoff.

#### Scenario: External fallback needs publication
- **WHEN** the local reviewer is unavailable and the review checkpoint is not already remotely reachable
- **THEN** review asks the owner before the one publication External Advisory allows, and without an answer stops with the frozen packet and the reason

#### Scenario: Native Codex has no local reviewer
- **WHEN** isolated review runs under native Codex
- **THEN** the local reviewer is unavailable and the external-reviewer route applies

#### Scenario: Local reviewer is unavailable
- **WHEN** any local reviewer precondition or step fails
- **THEN** no partial result is admitted and the external-reviewer handoff is returned with the exact reason

### Requirement: A returned review result names its intake
A completed local review result SHALL carry a fixed helper-written intake line stating that it is advisory Stage 1 input for the named review, change and checkpoint, and that the presiding agent enters that review's Stage 2 and assesses and records each finding before any edit. Unsuccessful results SHALL NOT carry it. After collection the presiding agent SHALL record the result and enter Stage 2 before any correction.

#### Scenario: Result returns with a finding
- **WHEN** the local reviewer returns a completed result with findings
- **THEN** the presiding agent assesses and records each finding in Stage 2 before editing anything

## MODIFIED Requirements

### Requirement: Fresh-context review requires a manually opened session
If the owner wants a fresh context, the workflow SHALL instruct the owner to
open a fresh session manually and invoke the eligible review workflow there,
unless the owner asks the agent to start that session, in which case the agent
MAY launch it through the session-handoff helper as a lifecycle launch; the
fresh session becomes the presiding context and SHALL NOT redispatch Stage
1.

#### Scenario: Owner requests independence for a bounded review
- **WHEN** the owner asks the active bounded-review session to use an
  independent reviewer
- **THEN** the workflow does not dispatch one and explains that the owner can
  open a fresh session and invoke the eligible review workflow there

#### Scenario: Owner invokes review in a fresh session
- **WHEN** the owner opens a fresh session and invokes an eligible review for
  an existing bounded correction
- **THEN** that session qualifies coverage separately and performs
  context-integrated Stage 1 in its own presiding context without dispatch

#### Scenario: Owner asks the agent to start the review session
- **WHEN** the owner asks the agent to start a new session for the review
- **THEN** the agent launches one lifecycle session through the helper, and that session presides over the review rather than acting as an isolated Stage 1

### Requirement: Isolated Stage 1 retains one bounded owner-selected profile without web
Every isolated lifecycle Stage 1 SHALL use the canonical `stage-1-reviewer` semantic profile defining purpose, minimum capability, isolation, context, read-only permission, frozen packet boundary, the local-or-external route, fallback and truthful configuration records. A local reviewer SHALL expose only permitted repository-read tools, SHALL require no web access, and SHALL NOT inherit arbitrary project extensions.

#### Scenario: The bridge and Paseo integration exceptions stay bounded
- **WHEN** a local reviewer explicitly loads the verified Claude bridge
- **THEN** extension discovery SHALL remain disabled; only the documented Claude bridge MAY be named in the profile, and Paseo's own session-integration extension MAY be appended by Paseo. The read-only tool set SHALL be enforced by configuration and the repository post-check. These trusted-code exceptions SHALL NOT be represented as an operating-system sandbox.

#### Scenario: Context-integrated review asks no configuration question
- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** no producer lookup, reviewer question or isolated dispatch occurs

#### Scenario: A runtime-available reviewer is outside a historical model list
- **WHEN** the owner selects an exact local reviewer model reported by the `pi-reviewer` provider, including a model absent from an older OSGK model-name list
- **THEN** OSGK validates runtime availability and the existing reasoning/isolation contract without imposing a separate model-name allowlist
- **AND** unavailable or unhonorable exact choices stop without substitution, while selection, requested and actual runtime facts remain distinct

#### Scenario: A controlling plan selects one pair
- **WHEN** automatic isolation is eligible and the controlling plan records a still-supported `local` choice with a pair, or an `external` choice
- **THEN** review uses that choice without reconfirmation and records its plan/checkpoint provenance

#### Scenario: No applicable pair exists
- **WHEN** neither controlling plan nor applicable Direction supplies the local-or-external choice and, for local, an exact pair
- **THEN** review asks the owner and dispatches nothing until the decision exists

#### Scenario: Current Direction supplies or conflicts with a choice
- **WHEN** current Direction supplies a choice
- **THEN** it applies only when the plan has none; a conflict with the controlling plan or a frozen evidence condition routes correction before dispatch

#### Scenario: A choice is ambiguous unsupported or unhonorable
- **WHEN** the selected pair is no longer supported or cannot be requested faithfully
- **THEN** dispatch stops with the exact gap and no guessed or silently substituted configuration

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values including xhigh, or earlier thread transitions are available
- **THEN** none selects or raises/caps reviewer settings; unknown producer state does not block an otherwise qualified owner choice

#### Scenario: The same plan governs repeated reviews
- **WHEN** the plan's explicit choice remains controlling and no invalidating condition applies
- **THEN** an eligible later review may reuse it without another confirmation

#### Scenario: A qualified sanctioned mechanism exists
- **WHEN** the owner chooses a local reviewer and the `pi-reviewer` profile verifies
- **THEN** it creates exactly one fresh contained read-only reviewer and returns one labeled advisory before the session ends

#### Scenario: A different agent executable is available
- **WHEN** the operating agent could launch another CLI or unregistered adapter
- **THEN** it does not use that route as automatic isolation

#### Scenario: Requested and actual runtime differ or actual is unavailable
- **WHEN** independent runtime evidence differs from the request or is absent
- **THEN** the record keeps selected/requested/actual distinct and applies mismatch refusal or truthful unavailable reporting

#### Scenario: Child output deadline cancellation or cleanup fails
- **WHEN** setup or review times out, output is malformed, identity mismatches or the session cannot be ended
- **THEN** no partial review is admitted, cleanup is reported and the external-reviewer route applies

#### Scenario: Overall deadline expires
- **WHEN** the reviewer does not finish before the provisional ten-minute ceiling
- **THEN** the helper ends the session and reports the timeout and elapsed time without new polling or deeper instrumentation

#### Scenario: A project has a web extension
- **WHEN** Stage 1 begins in a host with independently selected web tools
- **THEN** the `pi-reviewer` profile disables extension discovery and MCP, loads only its verified Claude bridge exception, and exposes only permitted repository-read tools

#### Scenario: Material external evidence is missing
- **WHEN** the reviewer cannot establish a decision-relevant external fact from its frozen packet and permitted evidence
- **THEN** it reports the limitation for presiding review handling and invents neither research results nor a future research worker

#### Scenario: Fresh Reader was historically used
- **WHEN** a writing workflow or historical record mentions Fresh Reader
- **THEN** historical evidence remains intact but active writing uses same-context rewrite and launches no Fresh Reader child

#### Scenario: Another harness gains support
- **WHEN** a new contained local reviewer profile is qualified on another platform
- **THEN** it adds one authoritative profile definition and reuses the local-or-external choice, packet, evidence and fallback contracts; absent complete mapping blocks dispatch

### Requirement: Automatic isolation uses one sanctioned contained mechanism
Automatic isolation SHALL use exactly one sanctioned validated mechanism, the contained `pi-reviewer` Paseo session, with one fresh context without inherited session, fixed cwd/task, only frozen packet and validated configuration, repository-read containment, one labeled advisory result, bounded timeout, session end, cleanup and output validation.

#### Scenario: A qualified sanctioned mechanism exists
- **WHEN** the owner chooses a local reviewer and the `pi-reviewer` profile verifies
- **THEN** it creates exactly one fresh contained read-only reviewer and returns one labeled advisory before the session ends

### Requirement: Isolation failures admit no partial result and selection grants no authority
Failure of required permission, packet, runtime truth, output, session end or
cleanup SHALL admit no partial result and route to the external reviewer.
Selection SHALL grant no mutation authority.

#### Scenario: Child output deadline cancellation or cleanup fails
- **WHEN** setup or review times out, output is malformed, identity mismatches or the session cannot be ended
- **THEN** no partial review is admitted, cleanup is reported and the external-reviewer route applies

#### Scenario: Overall deadline expires
- **WHEN** the reviewer does not finish before the provisional ten-minute ceiling
- **THEN** the helper ends the session and reports the timeout and elapsed time without new polling or deeper instrumentation

### Requirement: Future harnesses extend the one interface and Fresh Reader stays absent
Future platform support SHALL add a contained local reviewer profile under this
one authoritative interface, not another profile configuration. Fresh Reader
dispatch SHALL remain absent; historical observations SHALL remain immutable
evidence and writing SHALL use same-context rewrite.

#### Scenario: Another harness gains support
- **WHEN** a new contained local reviewer profile is qualified on another platform
- **THEN** it adds one authoritative profile definition and reuses the local-or-external choice, packet, evidence and fallback contracts; absent complete mapping blocks dispatch

#### Scenario: Fresh Reader was historically used
- **WHEN** a writing workflow or historical record mentions Fresh Reader
- **THEN** historical evidence remains intact but active writing uses same-context rewrite and launches no Fresh Reader child

### Requirement: Only the owner selects reviewer configuration by precedence
Only the owner SHALL select the isolated reviewer route (local or external) and, for a local reviewer, its model and reasoning. After automatic Review
Preflight selects isolation, selection precedence SHALL remain controlling
owner-approved plan, then applicable explicit current owner Direction when the
plan supplies none, then one exact owner question. An agent recommendation,
producer lookup, default or mapping SHALL NOT select a reviewer.

#### Scenario: A controlling plan selects one pair
- **WHEN** automatic isolation is eligible and the controlling plan records a still-supported `local` choice with a pair, or an `external` choice
- **THEN** review uses that choice without reconfirmation and records its plan/checkpoint provenance

#### Scenario: No applicable pair exists
- **WHEN** neither controlling plan nor applicable Direction supplies the local-or-external choice and, for local, an exact pair
- **THEN** review asks the owner and dispatches nothing until the decision exists

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values including xhigh, or earlier thread transitions are available
- **THEN** none selects or raises/caps reviewer settings; unknown producer state does not block an otherwise qualified owner choice

### Requirement: Plan reviewer choices are validated and scoped to their plan
A plan choice SHALL be validated before stability and again before dispatch;
its authority SHALL be scoped to the controlling plan/checkpoint and never
inherited from a superseded, archived, unrelated or earlier review. A
still-valid choice MAY govern repeated eligible reviews unless its lifetime,
support, replacement Direction or decision-critical comparability invalidates
it.

#### Scenario: The same plan governs repeated reviews
- **WHEN** the plan's explicit choice remains controlling and no invalidating condition applies
- **THEN** an eligible later review may reuse it without another confirmation

#### Scenario: A controlling plan selects one pair
- **WHEN** automatic isolation is eligible and the controlling plan records a still-supported `local` choice with a pair, or an `external` choice
- **THEN** review uses that choice without reconfirmation and records its plan/checkpoint provenance

### Requirement: Conflicting Direction routes correction and presided review asks nothing
Current Direction conflicting with a controlling-plan choice SHALL route plan
correction rather than silently override it. Context-integrated/human Stage 1
SHALL ask no reviewer question.

#### Scenario: Current Direction supplies or conflicts with a choice
- **WHEN** current Direction supplies a choice
- **THEN** it applies only when the plan has none; a conflict with the controlling plan or a frozen evidence condition routes correction before dispatch

#### Scenario: Context-integrated review asks no configuration question
- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** no producer lookup, reviewer question or isolated dispatch occurs

### Requirement: Reviewer records distinguish selection from actual configuration
Records SHALL distinguish owner selection source and controlling
plan/checkpoint, selected, requested and independently observed actual
model/reasoning. Unknown actual values SHALL remain unknown. Unsupported,
ambiguous, mismatched or unhonorable choices SHALL stop without substitution and follow the external-reviewer route.
Producer configuration and historical thread transitions MAY remain diagnostic
but SHALL have no selection effect.

#### Scenario: Requested and actual runtime differ or actual is unavailable
- **WHEN** independent runtime evidence differs from the request or is absent
- **THEN** the record keeps selected/requested/actual distinct and applies mismatch refusal or truthful unavailable reporting

#### Scenario: A choice is ambiguous unsupported or unhonorable
- **WHEN** the selected pair is no longer supported or cannot be requested faithfully
- **THEN** dispatch stops with the exact gap and no guessed or silently substituted configuration

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values including xhigh, or earlier thread transitions are available
- **THEN** none selects or raises/caps reviewer settings; unknown producer state does not block an otherwise qualified owner choice

### Requirement: Ordinary Pi behavior is qualified separately and newer versions keep safeguards
Ordinary main-agent confirmation/action/session behavior SHALL remain
qualified separately from isolated review. Stable Pi versions at or above the
declared minimum MAY be admitted without an exact-baseline equality check,
while the bundled-source, native-context and `pi-reviewer` containment
safeguards remain required.

#### Scenario: Paseo hosts ordinary project loading
- **WHEN** an authorized supported fresh or resumed Paseo session loads project resources
- **THEN** it uses the same intended bundled source without a provider wrapper and resume creates no persistent review path

### Requirement: Paseo stays outside the review authority chain
Paseo hosting, visualization or a `pi-reviewer` session SHALL remain outside
the authority chain; a reviewer result is advisory input to the presiding agent.

#### Scenario: Paseo hosts ordinary project loading
- **WHEN** an authorized supported fresh or resumed Paseo session loads project resources
- **THEN** it uses the same intended bundled source without a provider wrapper and resume creates no persistent review path

#### Scenario: Visualization is unavailable
- **WHEN** lifecycle metadata cannot populate Paseo's session visualization
- **THEN** that limitation alone does not weaken isolation or block an otherwise verified local reviewer dispatch

### Requirement: Isolated review packets contain only current claim-relevant material
The packet for an isolated Stage 1 SHALL be the Stage 1 contract, the helper-built review identity (review kind, change, branch, checkpoint and, for Change Review, the review baseline) and any owner feedback to assess. The reviewer SHALL read the normative artifacts, the diff from the baseline and the evidence from the named checkpoint itself. The packet SHALL NOT carry presiding-agent summaries, claim maps, risk lists, evidence indexes, conversations or validation output.

#### Scenario: Complete delivery reaches Change Review
- **WHEN** a complete or effectively new delivery reaches Change Review
- **THEN** preflight routes Stage 1 to one isolated reviewer with the contract and review identity, and the reviewer reads the delivery from the named checkpoint

### Requirement: Review and launch start from one derived command
The documented entry for a local review or a lifecycle launch SHALL be one helper command run from the change's worktree. The helper SHALL derive the repository, branch, change and checkpoint (HEAD) itself; the caller supplies only the review kind or entry, the model and reasoning, the approval for a launch, the baseline for Change Review, and owner feedback. The review identity SHALL also name the change files as `openspec/changes/<change>/` at the checkpoint.

#### Scenario: Presiding agent dispatches a review
- **WHEN** Plan Review or Change Review dispatches the local reviewer
- **THEN** it runs the documented command without reading the helper source or writing a request file

## REMOVED Requirements

### Requirement: Agents launch no agent CLIs and a registered Pi adapter may create one child
**Reason**: The Pi adapter is removed; the only local isolation mechanism is the contained `pi-reviewer` session started by the session-handoff helper.
**Migration**: The prohibition on launching other agent CLIs is kept by the scenario "A different agent executable is available" in *Isolated Stage 1 retains one bounded owner-selected profile without web*; the helper's limits are in `governed-work`.

### Requirement: Automatic Pi Stage 1 selects the qualified provider and retains every child safeguard
**Reason**: The Pi adapter and its `openai-codex`-only child are removed.
**Migration**: Use the local `pi-reviewer` route or the external reviewer.

### Requirement: The child-route decision stays bounded
**Reason**: The in-process child route, including the pi-subagents option, is retired with the Pi adapter.
**Migration**: Local isolation uses the contained `pi-reviewer` Paseo session.

### Requirement: Pi support is bounded by bundled source and child qualification
**Reason**: OSGK no longer claims automatic Pi Stage 1 through its bundled extension.
**Migration**: Local isolation depends on a verified `pi-reviewer` profile; the bundled extension keeps only Governance context delivery.
