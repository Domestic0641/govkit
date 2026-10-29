## ADDED Requirements

### Requirement: A native Bash timeout is not reported as an owner interruption
A native Bash command that reaches its time limit with no discovered
confirmation attempt SHALL be reported as `osgk-native-timeout` with class
`owner-action`. Its fix SHALL say that the command reached its time limit and
was not interrupted by the owner, and SHALL tell the agent not to rerun it
and to report it to the owner. An aborted command SHALL keep
`osgk-native-interruption` and its existing fix. Neither fix SHALL echo the
command.

#### Scenario: Command reaches its time limit
- **WHEN** a command is killed by its Bash time limit and no confirmation attempt was discovered
- **THEN** the error names `osgk-native-timeout`, class `owner-action`, and a fix that rules out an owner interruption and says not to rerun

#### Scenario: Owner aborts a command
- **WHEN** a command is aborted and no confirmation attempt was discovered
- **THEN** the error names `osgk-native-interruption` with its existing advice
