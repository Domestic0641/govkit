## ADDED Requirements

### Requirement: Isolated Stage 1 defaults to a fresh Paseo reviewer session
When automatic Review Preflight selects isolated Plan or Change Review Stage 1 on a supported Linux local Paseo host, the Paseo reviewer route SHALL be the default isolated mechanism. The reviewer pair SHALL be resolved under the existing owner-selection precedence; when no plan or Direction pair applies, review SHALL ask the owner for model and reasoning, offering the `pi` models, including the Pi Claude bridge, and MAY recommend one pair based on the review's cognitive demand.

#### Scenario: Isolation selects the Paseo reviewer by default
- **WHEN** Preflight selects isolated Stage 1 on a supported Linux local host and no pair is supplied by the plan or Direction
- **THEN** review asks the owner for model and reasoning, then one fresh Paseo session in the change workspace receives only the frozen packet and its single labeled result returns to the presiding agent

### Requirement: The Paseo reviewer runs one bounded session
The single supported session-handoff helper SHALL start exactly one new Paseo session in the change workspace, send only the frozen packet, wait within the same ten-minute ceiling, collect one labeled advisory result for the presiding agent, and stop and archive the session. The registered Pi adapter SHALL remain available when the owner chooses it; neither route SHALL be substituted for the other without the owner's choice.

#### Scenario: Owner chooses the Pi adapter instead
- **WHEN** the owner chooses the registered Pi adapter for an isolated review
- **THEN** that adapter's existing contained route is used and no Paseo session starts

### Requirement: The Paseo reviewer guarantees fresh context but not containment
The Paseo route SHALL always start a new session that inherits no conversation or provider session and receives only the frozen packet as its task. Project instructions, extensions and provider tools may load and web access is not disabled, so read-only behavior rests on the packet's instruction and the post-check. Its record SHALL label the isolation `paseo-session: fresh context; not tool-contained`. The launch SHALL request a read-only or plan mode where the provider exposes one.

#### Scenario: Paseo reviewer always starts fresh
- **WHEN** the Paseo reviewer route dispatches
- **THEN** it creates a new session and never sends the review packet to, resumes or imports an existing session

### Requirement: A repository post-check guards the Paseo reviewer
After collection the presiding agent SHALL verify that HEAD, refs including stash, index, working tree including untracked and ignored files, worktree list and shared Git configuration are unchanged from the frozen baseline, apart from paths on a fixed versioned harness-residue allowlist. Any change SHALL make the result inadmissible, be reported, and use the manual-packet route. The record SHALL state that remote effects and writes outside the repository cannot be detected.

#### Scenario: Paseo reviewer changes the repository
- **WHEN** the post-collection check finds any difference from the frozen baseline outside the harness-residue allowlist
- **THEN** the result is not admitted, the change is reported to the owner, and the manual-packet route applies

### Requirement: Paseo reviewer failures use the manual packet route
Failure of the platform, host, Paseo CLI, start, wait or collection on the Paseo reviewer route SHALL admit no partial result and SHALL use the existing frozen manual-packet route.

#### Scenario: Paseo route is unavailable
- **WHEN** the platform, host or Paseo CLI is unsupported, or start, wait or collection fails
- **THEN** no partial result is admitted and the existing manual-packet route applies; the Pi adapter is not substituted without the owner's choice

## MODIFIED Requirements

### Requirement: Isolated Stage 1 retains one bounded owner-selected profile without web
Every isolated lifecycle Stage 1 SHALL use the canonical `stage-1-reviewer` semantic profile defining purpose, minimum capability, isolation, context, read-only permission, frozen packet boundary, supported harness choices, fallback and truthful configuration records. Except for the Paseo reviewer route defined in this capability, it SHALL expose only permitted repository-read tools, SHALL require no web access, and SHALL NOT inherit arbitrary project extensions.

#### Scenario: Context-integrated review asks no configuration question
- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** no producer lookup, reviewer question or isolated dispatch occurs

#### Scenario: A runtime-available reviewer is outside a historical model list
- **WHEN** the owner selects an exact reviewer model exposed by the active sanctioned harness, including a model absent from an older OSGK model-name list
- **THEN** OSGK validates native runtime availability and the existing reasoning/provider/isolation contract without imposing a separate model-name allowlist
- **AND** unavailable or unhonorable exact choices stop without substitution, while selection, requested and actual runtime facts remain distinct

#### Scenario: A controlling plan selects one pair
- **WHEN** automatic isolation is eligible and the controlling plan has a still-supported explicit pair
- **THEN** dispatch uses that pair without reconfirmation and records its plan/checkpoint provenance

#### Scenario: No applicable pair exists
- **WHEN** neither controlling plan nor applicable Direction supplies an exact supported pair
- **THEN** review asks the owner and dispatches nothing until the decision exists

#### Scenario: Current Direction supplies or conflicts with a choice
- **WHEN** current Direction supplies a pair
- **THEN** it applies only when the plan has none; a conflict with the controlling plan or a frozen evidence condition routes correction before dispatch

#### Scenario: A choice is ambiguous unsupported or unhonorable
- **WHEN** the selected pair is no longer supported or cannot be requested faithfully
- **THEN** dispatch stops with the exact gap and no guessed or silently substituted configuration

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values including xhigh, or earlier thread transitions are available
- **THEN** none selects or raises/caps reviewer settings; unknown producer state does not block an otherwise qualified owner choice

#### Scenario: The same plan governs repeated reviews
- **WHEN** the explicit plan pair remains controlling and no invalidating condition applies
- **THEN** an eligible later review may reuse it without another confirmation

#### Scenario: A qualified sanctioned mechanism exists
- **WHEN** automatic isolation has one supported owner choice and a qualified active-harness mechanism
- **THEN** it creates exactly one fresh read-only reviewer and returns one labeled advisory before termination

#### Scenario: A different agent executable is available
- **WHEN** the operating agent could launch another CLI or unregistered adapter
- **THEN** it does not use that route as automatic isolation

#### Scenario: Requested and actual runtime differ or actual is unavailable
- **WHEN** independent runtime evidence differs from the request or is absent
- **THEN** the record keeps selected/requested/actual distinct and applies mismatch refusal or truthful unavailable reporting

#### Scenario: Child output deadline cancellation or cleanup fails
- **WHEN** setup or review times out, parent cancels, output is malformed, identity mismatches or cleanup/termination is invalid
- **THEN** no partial review is admitted, cleanup is reported and the existing manual fallback applies

#### Scenario: Overall deadline expires
- **WHEN** the child does not finish before the provisional ten-minute ceiling
- **THEN** the adapter aborts/disposes it and reports setup-versus-review timeout, elapsed time and existing-event coarse last activity without new polling or deeper instrumentation

#### Scenario: A project has a web extension
- **WHEN** Stage 1 begins in a host with independently selected web tools
- **THEN** the child disables arbitrary inherited resources and exposes only permitted repository-read tools

#### Scenario: Material external evidence is missing
- **WHEN** the reviewer cannot establish a decision-relevant external fact from its frozen packet and permitted evidence
- **THEN** it reports the limitation for presiding review handling and invents neither research results nor a future research worker

#### Scenario: Fresh Reader was historically used
- **WHEN** a writing workflow or historical record mentions Fresh Reader
- **THEN** historical evidence remains intact but active writing uses same-context rewrite and launches no Fresh Reader child

#### Scenario: Another harness gains support
- **WHEN** a new isolated-review mechanism is qualified
- **THEN** it adds one authoritative supported-choice definition and reuses owner selection, packet, evidence and fallback contracts; absent complete mapping blocks dispatch

### Requirement: Automatic isolation uses one sanctioned contained mechanism
Automatic isolation SHALL use exactly one sanctioned validated mechanism of the active harness, one fresh context without inherited session, fixed cwd/task, only frozen packet and validated configuration, repository-read containment (except on the Paseo reviewer route, which guarantees fresh context but not tool containment), one labeled advisory result, bounded timeout/cancellation, termination, cleanup and output validation.

#### Scenario: A qualified sanctioned mechanism exists
- **WHEN** automatic isolation has one supported owner choice and a qualified active-harness mechanism
- **THEN** it creates exactly one fresh read-only reviewer and returns one labeled advisory before termination

### Requirement: Agents launch no agent CLIs and a registered Pi adapter may create one child
The operating agent SHALL NOT directly launch agent CLIs, arbitrary executables or unregistered adapters. A registered qualified Pi adapter MAY internally create exactly one contained no-session child. The single supported session-handoff helper named in `harness-workspaces.md` is a registered adapter and MAY start the one Paseo reviewer session defined in this capability.

#### Scenario: A different agent executable is available
- **WHEN** the operating agent could launch another CLI or unregistered adapter
- **THEN** it does not use that route as automatic isolation
