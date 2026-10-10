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
