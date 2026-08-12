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
the human entry path. One concise distributable install and upgrade page SHALL
direct readers to the canonical GitHub repository root for current
instructions without repeating source-selection or setup procedures.
Accepted OpenSpec specifications SHALL remain the normative behavior contracts.

#### Scenario: Owner starts without a prepared source checkout
- **WHEN** an owner follows Getting Started from the canonical repository
- **THEN** the guide provides the normal clone, automatic stable-tag selection, verification, and `./osgk` command without requiring a package artifact

#### Scenario: Installed owner needs the canonical procedure
- **WHEN** an owner begins from installed-kit orientation without a qualified source checkout
- **THEN** the single local install and upgrade page links to the canonical GitHub repository root, whose current instructions own stable-source selection and route to the complete setup guides

#### Scenario: Human needs setup troubleshooting detail
- **WHEN** setup fails because source, runtime, installation, or upgrade qualification is incompatible
- **THEN** the human-facing guide explains the actionable stop and links the consolidated focused setup reference without requiring the reader to parse internal admission sequencing
