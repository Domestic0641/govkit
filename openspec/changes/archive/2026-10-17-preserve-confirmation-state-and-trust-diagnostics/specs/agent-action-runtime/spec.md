## ADDED Requirements

### Requirement: Target refusals preserve the earlier qualified state
A confirmation refused with `archived-target-requires-owning-route`,
`frame-target-invalid`, `target-entry-incompatible`,
`establishment-entry-invalid` or `foreign-target-worktree`, whose native
correlation is verified, SHALL NOT record a failure marker or an invocation
entry, and SHALL NOT invalidate the earlier qualified working state or its
reminder. All other failures SHALL keep invalidating reuse. A later successful
determination SHALL be retained for the next owner message.

#### Scenario: Refused establish keeps prior state
- **WHEN** a valid working state exists and a later establish is refused with one of the named target-refusal codes
- **THEN** no `osgk.cgf-failed` or `osgk.action` entry is recorded for the refusal and the next owner message receives the earlier state and reminder

#### Scenario: Valid establish after a refusal survives
- **WHEN** an establish is refused and a later establish in the same session succeeds and is recorded
- **THEN** the next owner message receives the new state without a binding-changed or other failure

#### Scenario: Other failures and uncertain outcomes still invalidate
- **WHEN** a confirmation fails with any other code, or its attempt is interrupted, mismatched, unverified, unrecorded or too large to record
- **THEN** reuse is disabled as before

### Requirement: Missing native correlation names its cause
When the native action context is absent and a Pi session is present, the
confirmation failure SHALL report the cause from a read-only lookup of Pi's
saved trust decisions and global default, without asserting untrusted status
when no saved decision exists. It SHALL NOT write Pi trust.

#### Scenario: No saved trust decision
- **WHEN** `PI_SESSION_ID` is set, no saved decision covers the worktree (including a missing trust file), and the default is not `always`
- **THEN** the message says no saved Pi trust decision covers the path, names the path and its parent folder, and says to ask the owner to run `/trust` and start a new session

#### Scenario: Saved decision declines the path
- **WHEN** the closest saved decision is `false`
- **THEN** the message names the declining entry and says to ask the owner whether to trust it

#### Scenario: Trust covers the path
- **WHEN** the closest saved decision is `true` or the global default is `always`
- **THEN** the message says the extension did not load or bind and to restart the session

#### Scenario: No Pi session or unreadable trust
- **WHEN** `PI_SESSION_ID` is unset, or the trust or settings file is unreadable or malformed
- **THEN** the existing wrapper message is kept, noting when trust could not be checked
