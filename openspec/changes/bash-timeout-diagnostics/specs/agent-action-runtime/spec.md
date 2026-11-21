## MODIFIED Requirements

### Requirement: Native Bash timeout uses Pi SDK seconds unchanged
The Bash timeout parameter SHALL be described and forwarded in Pi SDK seconds without silent conversion or changed SDK behavior. The parameter and tool descriptions SHALL NOT claim that there is no default timeout; they SHALL say that a model provider may apply a default limit and that long-running commands should pass an explicit timeout.

#### Scenario: SDK timeout occurs
- **WHEN** native Bash expires its numeric timeout
- **THEN** the diagnostic identifies positively observed timeout separately from cancellation and the supplied value retains seconds semantics

#### Scenario: Model reads the bash tool schema
- **WHEN** the bash tool is registered
- **THEN** its timeout description does not say "no default timeout", says a provider may apply a default limit, and advises an explicit timeout for long-running commands

### Requirement: A native Bash timeout is not reported as an owner interruption
A native Bash command that reaches its time limit with no discovered
confirmation attempt SHALL be reported as `osgk-native-timeout` with class
`owner-action`. Its fix SHALL say that the command reached its time limit and
was not interrupted by the owner, and SHALL tell the agent not to rerun it
and to report it to the owner. The report SHALL state the applied limit in
seconds and its source: set by the call when the stored tool call contains the
timeout, applied by the provider or another extension when only the execution
copy contains it, and unknown when the stored call cannot be reliably
identified. An aborted command SHALL keep `osgk-native-interruption` and its
existing fix. Neither fix SHALL echo the command.

#### Scenario: Command reaches its time limit
- **WHEN** a command is killed by its Bash time limit and no confirmation attempt was discovered
- **THEN** the error names `osgk-native-timeout`, class `owner-action`, and a fix that rules out an owner interruption and says not to rerun

#### Scenario: Call-set timeout expires
- **WHEN** the stored tool call contains the timeout that expired
- **THEN** the report gives that limit in seconds and says it was set by the call

#### Scenario: Injected timeout expires
- **WHEN** the stored tool call has no timeout and the execution copy's timeout expired
- **THEN** the report gives that limit in seconds and says it was applied by the provider or another extension

#### Scenario: Stored call cannot be identified
- **WHEN** the stored tool call for the timed-out call cannot be found reliably
- **THEN** the report gives the limit in seconds and says the source is unknown

#### Scenario: Owner aborts a command
- **WHEN** a command is aborted and no confirmation attempt was discovered
- **THEN** the error names `osgk-native-interruption` with its existing advice
