## ADDED Requirements

### Requirement: Automatic failures name their cause and recovery class
Every automatic Governance failure the Pi extension delivers to the agent SHALL
name its diagnostic code, a specific cause from a finite set where the code has
several triggers, exactly one recovery class (`retry-safe`, `re-establish`,
`new-session`, `owner-action` or `stop`) and a fix. One finite table SHALL own
the mapping, and an unmapped failure SHALL default to `stop`.

#### Scenario: Instructions changed since session start
- **WHEN** the managed Governance instructions on disk no longer appear in the system prompt the session loaded
- **THEN** the delivered failure names `osgk-context-binding-changed`, cause `system-prompt-mismatch`, class `new-session` and a fix that says to start a new session, and reuse stays suppressed

#### Scenario: Failure recoverable in-session
- **WHEN** a binding failure is caused by rewritten history, a missing retained entry, a changed state result or a changed session or worktree
- **THEN** it names that cause and class `re-establish`, and its fix says to re-establish once and to treat a recurrence as `stop`

#### Scenario: Tool-level failure
- **WHEN** overlapping native Bash calls or unreadable Bash settings stop a command
- **THEN** the error states class `retry-safe` or `owner-action` respectively, with its fix

#### Scenario: Unmapped or unsafe failure
- **WHEN** a failure has no mapping, or delivery exceeds its size bound
- **THEN** the class is `stop` and no raw exception text or path is delivered or recorded

### Requirement: Recovery classes are guidance and follow-on failures name their origin
A failure that follows an earlier failure in the same session SHALL name that
earlier code and cause. A recovery class SHALL grant no permission, SHALL
trigger no automatic retry or re-establishment, and SHALL leave reuse
suppression and every existing safeguard unchanged.

#### Scenario: Follow-on failure
- **WHEN** a later failure in the same session is a receipt-uncertainty or a repeat that follows an earlier recorded failure
- **THEN** the delivered text names the earlier code and cause instead of hiding it
