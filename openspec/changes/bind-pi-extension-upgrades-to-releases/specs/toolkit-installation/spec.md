## ADDED Requirements

### Requirement: Installation exposes the Pi extension follow-up

Canonical installation guidance SHALL tell Pi users how to install or verify
the separately user-managed OSGK Pi extension. After successful installation,
one shared source-free post-operation hook SHALL run the incoming read-only Pi
compatibility check when Pi is available and report human-readable install,
upgrade, no-action, or indeterminate guidance without changing global Pi state
or the verified project checkpoint.

#### Scenario: Pi is available after installation
- **WHEN** Governance Kit installation succeeds and the Pi executable is available
- **THEN** the result includes the incoming contract's Pi extension recommendation and any exact user-run command

#### Scenario: Pi is unavailable after installation
- **WHEN** Governance Kit installation succeeds and Pi is not available
- **THEN** installation succeeds and reports that the optional Pi extension check was skipped

#### Scenario: Pi action is recommended
- **WHEN** the post-install check recommends installing or upgrading the Pi extension
- **THEN** the workflow returns control for the user to run that separately disclosed command and performs no global package effect
