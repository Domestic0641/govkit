## MODIFIED Requirements

### Requirement: Isolated Stage 1 retains one bounded owner-selected profile without web
Every isolated lifecycle Stage 1 SHALL use the canonical `stage-1-reviewer` semantic profile defining purpose, minimum capability, isolation, context, read-only permission, frozen packet boundary, supported harness choices, fallback and truthful configuration records. Except for the owner-chosen Paseo reviewer route below, it SHALL expose only permitted repository-read tools, SHALL require no web access, and SHALL NOT inherit arbitrary project extensions. Missing external evidence SHALL be disclosed and routed through an eligible manual/external advisory route. No generic worker framework or research-worker capability is supplied.

Only the owner SHALL select reviewer model/reasoning. After automatic Review Preflight selects isolation, selection precedence SHALL remain controlling owner-approved plan, then applicable explicit current owner Direction when the plan supplies none, then one exact owner question. No producer lookup, default or mapping SHALL select a reviewer. A plan choice SHALL be validated before stability and again before dispatch; its authority SHALL be scoped to the controlling plan/checkpoint and never inherited from a superseded, archived, unrelated or earlier review. A still-valid choice MAY govern repeated eligible reviews unless its lifetime, support, replacement Direction or decision-critical comparability invalidates it. Current Direction conflicting with a controlling-plan choice SHALL route plan correction rather than silently override it. Context-integrated/human Stage 1 SHALL ask no reviewer question.

Records SHALL distinguish owner selection source and controlling plan/checkpoint, selected, requested and independently observed actual model/reasoning. Unknown actual values SHALL remain unknown. Unsupported, ambiguous, mismatched or unhonorable choices SHALL stop without substitution. Producer configuration and historical thread transitions MAY remain diagnostic but SHALL have no selection effect.

Automatic isolation SHALL use exactly one sanctioned validated mechanism of the active harness, one fresh context without inherited session, fixed cwd/task, only frozen packet and validated configuration, repository-read containment, one labeled advisory result, bounded timeout/cancellation, termination, cleanup and output validation. The operating agent SHALL NOT directly launch agent CLIs, arbitrary executables or unregistered adapters. A registered qualified Pi adapter MAY internally create exactly one contained no-session child. When the owner explicitly chooses it as the route, the single supported session-handoff helper MAY instead start exactly one fresh Paseo reviewer session in the change workspace on a supported Linux local host, send only the frozen packet, wait within the same bounded deadline, collect one labeled advisory result for the presiding agent, and end the session. The Paseo route SHALL guarantee a fresh context: it SHALL always start a new session that inherits no conversation or provider session, and it SHALL deliver only the frozen packet as the review task. Because it runs as an ordinary workspace session, project instructions, extensions and provider tools may load, web access is not disabled, and read-only behavior rests on the packet's instruction and the post-check below. Its record SHALL label the isolation `paseo-session: fresh context; not tool-contained`. The launch SHALL request the provider's read-only or plan mode when the selected provider exposes one. Because Paseo cannot enforce read-only permission, the presiding agent SHALL verify after collection that the repository's HEAD, refs including stash, index, working tree including untracked and ignored files, worktree list and shared Git configuration are unchanged from the frozen baseline, apart from paths on a fixed versioned harness-residue allowlist; the record SHALL state that remote effects and writes outside the repository cannot be detected; any change SHALL reject the result as inadmissible, be reported, and use the manual-packet route. The Paseo route SHALL NOT be selected by default, by producer settings or without the owner's choice. Failure of required permission, packet, runtime truth, output, termination or cleanup SHALL admit no partial result and use the existing frozen manual-packet route. Selection SHALL grant no mutation authority. Future harness support SHALL extend this one authoritative interface, not another profile configuration. Fresh Reader dispatch SHALL remain absent; historical observations SHALL remain immutable evidence and writing SHALL use same-context rewrite.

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

#### Scenario: Owner selects the Paseo reviewer route
- **WHEN** isolated Stage 1 is selected and the owner chooses the Paseo reviewer route with a supported pair on a Linux local host
- **THEN** one fresh Paseo session in the change workspace receives only the frozen packet and its single labeled result is returned to the presiding agent

#### Scenario: Paseo reviewer changes the repository
- **WHEN** the post-collection check finds HEAD, index or working tree different from the frozen baseline
- **THEN** the result is not admitted, the change is reported to the owner, and the manual-packet route applies

#### Scenario: Paseo route is unavailable
- **WHEN** the owner chose the Paseo route but the platform, host or Paseo CLI is unsupported, or start, wait or collection fails
- **THEN** no partial result is admitted and the existing manual-packet route applies; the Pi route is not substituted without the owner's choice

#### Scenario: Paseo reviewer always starts fresh
- **WHEN** the Paseo reviewer route dispatches
- **THEN** it creates a new session and never sends the review packet to, resumes or imports an existing session
