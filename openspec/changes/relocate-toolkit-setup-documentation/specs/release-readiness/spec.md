## MODIFIED Requirements

### Requirement: Owner guidance explains release selection and agent-assisted setup

Root project Getting Started SHALL tell an ordinary owner how to make a normal
full clone of the canonical source repository, automatically select its
highest stable annotated semantic-version tag, verify the clean checkout, and
invoke the root `osgk` command for a new project, an existing clean project, or
a recognized-current installation. It SHALL explain that `main` is the moving
development line and SHALL NOT imply that arbitrary current `main` is the
supported release. Detailed runtime, qualification, installation, upgrade,
already-current, refusal, recovery, and structured-diagnostic mechanics SHALL
remain in one consolidated root project setup guide rather than obstructing
the human entry path. Distributable installed-kit orientation SHALL direct
future setup and upgrade readers to those guides in an automatically selected
stable source checkout without presenting a moving hosted branch as normative.
Accepted OpenSpec specifications SHALL remain the normative behavior contracts.

#### Scenario: Owner starts without a prepared source checkout
- **WHEN** an owner follows Getting Started from the canonical repository
- **THEN** the guide provides the normal clone, automatic stable-tag selection, verification, and `./osgk` command without requiring a package artifact

#### Scenario: Installed owner needs the canonical procedure
- **WHEN** an owner begins from installed-kit orientation without a qualified source checkout
- **THEN** the local guidance identifies the canonical repository, resolves its stable annotated tag, and directs the owner to the complete guides in that exact checkout rather than moving `main`

#### Scenario: Human needs setup troubleshooting detail
- **WHEN** setup fails because source, runtime, installation, or upgrade qualification is incompatible
- **THEN** the human-facing guide explains the actionable stop and links the consolidated focused setup reference without requiring the reader to parse internal admission sequencing
