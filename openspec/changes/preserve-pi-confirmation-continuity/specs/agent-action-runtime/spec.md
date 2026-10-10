## ADDED Requirements

### Requirement: Confirmation invocation outcomes are independent of shell output visibility

The qualified Pi Bash integration SHALL support one correlated canonical confirmation invocation per tool call, including standalone submission and unchanged-stdout `tee`. Extra terminal output, redirection and indirect invocation SHALL produce either a correctly correlated supported outcome or explicit refusal/uncertainty, never apparent validated supersession followed by silent reuse of older state. Multiple confirmations within one Bash call SHALL be reported as unsupported or uncertain rather than certified as one reusable transition. A claimed zero-effect refusal SHALL be positively established before serving; a later ambiguous outcome SHALL retain actual effect uncertainty. The integration SHALL preserve literal bounded typed arguments and existing source/session/worktree/tool-result checks without arbitrary-output JSON scraping, a general shell parser, a new public confirmation interface or a second accepted-state store. Semantic validation, memory-visible native recording and unknown disk durability SHALL remain separate. Ordinary nonconfirmation errors SHALL remain visible without invalidating otherwise qualified history; verified parser-stage refusal SHALL retain its existing narrower meaning.

#### Scenario: One standalone or unchanged tee submission
- **WHEN** one qualified canonical confirmation invocation completes standalone or with unchanged stdout through `tee`
- **THEN** the changed determination is correlated to the actual call and its native recording status is truthful, so qualified later continuation uses the changed state or explicit recording uncertainty rather than the older state

#### Scenario: Extra output redirection or indirect execution
- **WHEN** confirmation executes with additional output, redirected output or through indirect execution within the qualified Bash call
- **THEN** its supported correlated outcome or explicit refusal/uncertainty is reported independently of arbitrary stdout parsing, and no known superseding determination silently falls back to older state

#### Scenario: Several confirmations share a Bash call
- **WHEN** more than one confirmation is attempted within one Bash tool call
- **THEN** unsupported or uncertain association is disclosed without fabricated single-transition recording, zero-effect claims or automatic replay

#### Scenario: Missing interrupted or ambiguous confirmation result
- **WHEN** serving may have occurred but the matching result or native append is missing, interrupted or ambiguous
- **THEN** actual known effects and uncertainty are preserved, obsolete guidance is retired after known supersession, and matching native reopen does not silently recover older state from surviving uncertain evidence

#### Scenario: An unrelated command fails
- **WHEN** an ordinary nonconfirmation Bash command fails while prior Governance history remains otherwise qualified
- **THEN** the actual command error remains visible and matching qualified continuation retains its exact prior state, independently of current permission and receiving-workflow gates

#### Scenario: Literal arguments and noninvocation text
- **WHEN** typed provenance contains shell-sensitive literal characters or an ordinary command merely mentions the confirmation CLI
- **THEN** literal input is preserved through qualified argument transport and mention alone is not falsely classified as a served confirmation
