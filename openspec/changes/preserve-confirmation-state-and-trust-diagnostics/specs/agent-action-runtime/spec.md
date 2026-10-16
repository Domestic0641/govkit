## ADDED Requirements

### Requirement: Served refusals preserve the earlier qualified state
A confirmation refusal that the kit served, whose native correlation and
recording are verified, SHALL NOT record a failure marker or invalidate the
earlier qualified working state and its reminder. A later successful
determination SHALL supersede earlier failure markers and SHALL be retained
for the next owner message.

#### Scenario: Refused establish keeps prior state
- **WHEN** a valid working state exists and a later establish is refused with a served, verified result
- **THEN** no `osgk.cgf-failed` entry is recorded and the next owner message receives the earlier state and reminder

#### Scenario: Valid establish after a refusal survives
- **WHEN** an establish is refused and a later establish in the same session succeeds and is recorded
- **THEN** the next owner message receives the new state without a binding-changed or other failure

#### Scenario: Unverified outcomes still invalidate
- **WHEN** a confirmation attempt is interrupted, mismatched, unverified or its recording is uncertain
- **THEN** a failure marker is recorded and reuse is disabled as before

### Requirement: Missing native correlation names its cause
When the native action context is absent, the confirmation failure SHALL
distinguish a Pi session in an untrusted path, a Pi session in a trusted path,
and no Pi session, using a read-only lookup of Pi's saved trust decisions. It
SHALL NOT write Pi trust.

#### Scenario: Pi session in untrusted path
- **WHEN** `PI_SESSION_ID` is set and no saved decision trusts the worktree or a parent, or the closest decision declines it
- **THEN** the message names the path, says to trust it or a parent folder with Pi's `/trust`, and to start a new session

#### Scenario: Pi session in trusted path
- **WHEN** `PI_SESSION_ID` is set and the closest saved decision trusts the path
- **THEN** the message says the extension did not load or bind and to restart the session

#### Scenario: No Pi session or unknown trust
- **WHEN** `PI_SESSION_ID` is unset, or the trust file is missing or malformed
- **THEN** the existing wrapper message is kept, noting when trust could not be checked
