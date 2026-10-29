## MODIFIED Requirements

### Requirement: Binding failures name their cause and every failure names its class
Every automatic Governance failure the Pi extension delivers SHALL name its
diagnostic code, one recovery class (`retry-safe`, `re-establish`,
`new-session`, `reconcile`, `owner-action` or `stop`) and a fix. An
`osgk-context-binding-changed` failure SHALL also name its cause from a finite
set. One finite table SHALL own the mapping, and an unmapped failure SHALL
default to `stop`.

#### Scenario: Governance rules absent from the session
- **WHEN** the loaded system prompt doesn't contain the OSGK managed block
- **THEN** the delivered failure names `osgk-context-binding-changed`, cause `system-prompt-missing`, class `new-session` and a fix that checks `AGENTS.md`, and reuse stays suppressed

#### Scenario: Failure recoverable in-session
- **WHEN** a binding failure is caused by rewritten history, a missing retained entry or a changed state result
- **THEN** it names that cause and class `re-establish`, and its fix says to re-establish once and to treat a recurrence as `stop`

#### Scenario: Tool-level failure
- **WHEN** overlapping native Bash calls, unreadable Bash settings or an input-rejection context mismatch stop a command
- **THEN** the error states class `retry-safe`, `owner-action` or `re-establish` respectively, with its fix

#### Scenario: Unmapped or bounded failure
- **WHEN** a failure has no mapping, history exceeds its bound, or delivery exceeds its size bound
- **THEN** the class is `stop`, under the existing privacy requirement

## ADDED Requirements

### Requirement: A native Bash timeout is not reported as an owner interruption
A native Bash command that reaches its time limit with no discovered
confirmation attempt SHALL be reported as `osgk-native-timeout` with class
`reconcile`. Its fix SHALL not suggest an owner interruption, and SHALL
direct the agent to establish the command's effects before rerunning it. An
aborted command SHALL keep `osgk-native-interruption` with class
`owner-action`. Neither fix SHALL echo the command or its arguments.

#### Scenario: Review start reaches its time limit
- **WHEN** `session-handoff.mjs start --kind plan …` is killed by its Bash time limit and no confirmation attempt was discovered
- **THEN** the error names `osgk-native-timeout`, class `reconcile`, names the `session-handoff.mjs start --kind` form as fixed text and directs the agent to run `reconcile` with the same options

#### Scenario: Other command reaches its time limit
- **WHEN** any other command is killed by its Bash time limit with no confirmation attempt
- **THEN** the error names `osgk-native-timeout`, class `reconcile`, contains none of the command's text and says to check its effects before rerunning, without mentioning the owner as a cause

#### Scenario: Owner aborts a command
- **WHEN** a command is aborted and no confirmation attempt was discovered
- **THEN** the error names `osgk-native-interruption` with class `owner-action`, its existing advice and none of the command's arguments
