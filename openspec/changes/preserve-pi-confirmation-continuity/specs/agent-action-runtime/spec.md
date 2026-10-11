## ADDED Requirements

### Requirement: Confirmation invocation outcomes are independent of shell output visibility

The qualified Pi Bash integration SHALL distinguish canonical confirmation attempts from ordinary Bash using qualified invocation-scoped evidence established before semantic serving. One supported canonical confirmation per native tool call, including standalone and unchanged-stdout `tee`, SHALL produce a correlated outcome with truthful semantic validation, native recording and durability status.

When terminal output is obscured, the integration SHALL use only qualified bounded transport or equivalent positively correlated evidence. A known attempted invocation with missing, interrupted, conflicting or incomplete completion SHALL remain uncertain rather than silently permitting reuse of an obsolete determination. Multiple attempts in one Bash call SHALL NOT be certified as one completed invocation. A claim of pre-serving refusal or no semantic-serving effect SHALL require positive evidence. Ordinary commands with no qualified confirmation attempt SHALL preserve otherwise applicable Governance history despite unrelated errors, subject to all independent source/native/permission checks.

Unsupported invocation forms SHALL be disclosed within the actual qualified detection boundary; the integration SHALL NOT claim universal discovery of arbitrary indirect shell activity. It SHALL preserve literal bounded typed arguments, accepted source/session/worktree/tool-result validation, the supported tee case and the existing manual recovery route without arbitrary-output parsing, a general shell parser, an additional accepted-state store, a new public confirmation interface or automatic effect replay. Semantic validation, memory-visible native recording and unknown disk durability SHALL remain separate; verified parser-stage refusal SHALL retain its narrower meaning.

#### Scenario: One standalone or unchanged tee submission
- **WHEN** one qualified canonical confirmation invocation completes standalone or with unchanged stdout through `tee`
- **THEN** the changed determination is correlated to the actual call and its native recording status is truthful, so qualified later continuation uses the changed state or explicit recording uncertainty rather than the older state

#### Scenario: Extra output redirection or indirect execution
- **WHEN** a confirmation enters the supported canonical execution path with additional output, redirected output or indirect execution within the qualified Bash call
- **THEN** its supported correlated outcome or explicit qualified refusal/known uncertainty is reported independently of arbitrary stdout parsing, no known superseding determination silently falls back to older state, and no universal detection claim is made for activity outside that boundary

#### Scenario: Several confirmations share a Bash call
- **WHEN** more than one confirmation is attempted within one Bash tool call
- **THEN** multiple-attempt or unresolved association is disclosed without fabricated single-transition recording, unsupported zero-effect claims or automatic replay

#### Scenario: Missing interrupted or ambiguous confirmation result
- **WHEN** qualified attempt evidence establishes that serving may have occurred but matching completion or native append is missing, interrupted, conflicting or ambiguous
- **THEN** actual known effects and uncertainty are preserved, obsolete guidance is retired after known supersession, and matching native reopen does not silently recover older state from surviving uncertain evidence, without claiming unobserved crash-safe persistence

#### Scenario: An unrelated command fails
- **WHEN** an ordinary Bash command fails with no qualified confirmation attempt or independently effective source/native contradiction, while prior Governance history remains otherwise qualified
- **THEN** the actual command error remains visible and matching qualified continuation retains its exact prior state, independently of current permission and receiving-workflow gates

#### Scenario: Literal arguments and noninvocation text
- **WHEN** typed provenance contains shell-sensitive literal characters or an ordinary command merely mentions the confirmation CLI
- **THEN** literal input is preserved through qualified argument transport and mention alone is not falsely classified as a served confirmation


### Requirement: Qualified continuation context survives tool follow-ups

For one eligible human input, the qualified Pi integration SHALL make the selected complete Governance procedure available for the initial model request and SHALL retain one compact qualified current mode/frame reminder for subsequent model requests in that same turn. The reminder SHALL identify the applicable working mode and, for GOVERNED, target and authorized entry; reference the applicable maintained working-mode guidance; state that it neither restarts confirmation nor grants additional permission; and prevent absence of the initial packet on a tool follow-up from being treated as missing delivery.

The reminder SHALL derive from the same qualified source/session/worktree/determination evidence as the initial delivery, SHALL be replaced after a validated state change, and SHALL be invalidated when that evidence becomes stale, failed, conflicting or uncertain. It SHALL NOT accumulate copies, act as accepted state storage, substitute for current permission or receiving-workflow admission, or suppress genuine changed-state submission and diagnostic recovery.

When neither an applicable supplied procedure nor its qualified reminder is available, the managed entry guidance SHALL direct one repository-root confirmation retrieval and follow its returned procedure. The command result, not a prior assistant footer, SHALL select Continue or Establish. The no-argument CLI form MAY remain the documented retrieval shorthand. Manual fallback SHALL NOT claim native-session continuity when the integration cannot qualify it, and unresolved qualification SHALL stop dependent work rather than cause repeated retrieval.

#### Scenario: Tool result follows an initial Continue projection
- **WHEN** an eligible human input receives qualified Continue and the model performs one or more tools before finishing that turn
- **THEN** each later model request receives one compact reminder of the same qualified mode/frame and applicable guidance, without another semantic preparation, confirmation invocation or duplicate full procedure

#### Scenario: State changes during the turn
- **WHEN** a qualified confirmation validates a changed mode/frame during the turn
- **THEN** the old reminder is retired and any later reminder reflects only the changed qualified state, subject to current permission and workflow admission

#### Scenario: Reminder qualification fails
- **WHEN** source, session, worktree, determination or delivery evidence needed by the reminder is missing, stale, conflicting or uncertain
- **THEN** the reminder is not presented as current and affected work follows existing failure/recovery behavior without stale continuation or automatic repeated retrieval

#### Scenario: Automatic integration context is unavailable
- **WHEN** neither applicable Governance instructions nor a qualified within-turn reminder is available
- **THEN** managed entry guidance uses one repository-root retrieval and follows the returned Continue, Establish or failure procedure without treating a previous footer as qualification or claiming unavailable native continuity
