## ADDED Requirements

### Requirement: Accepted project operation is distinct from Governance Kit development

The Governance Kit SHALL classify work as BUILD/CHANGE when completing it
requires changing source, architecture, governed behavior, defining
configuration, specifications, agent or workflow definitions, governing
operational policy, or deployment contract. Such work SHALL enter the
applicable governed qualification and lifecycle route.

This classification SHALL occur before selecting a Governance Kit operating
mode or lifecycle owner. When work is OPERATE, the Governance Kit SHALL stop
development routing and leave qualification, authority, safety, and effects to
the accepted project-owned operational contract. Only BUILD/CHANGE continues
through Governance Kit mode and lifecycle-owner selection.

Ordinary use of an already accepted project capability under its
project-owned operational contract SHALL remain OPERATE even when that use
changes project data or operational state, calls an API, sends an intended
notification, or produces output. The OPERATE classification SHALL NOT create
a Governance Kit phase, grant operational permission, weaken the project's
own approval or safety rules, or authorize changes to the kit or project
contract.

#### Scenario: Accepted capability performs its ordinary effect
- **WHEN** an owner asks to use an accepted project capability within its project-owned operational contract
- **THEN** the Governance Kit does not require a development lifecycle solely because the operation changes data, calls an API, sends an intended notification, or produces output

#### Scenario: Operation exits before governed mode selection
- **WHEN** the requested work is classified as OPERATE under an accepted project-owned contract
- **THEN** the Governance Kit creates no phase or development-mode frame and applies no later BUILD/CHANGE lifecycle routing

#### Scenario: Operation requires contract change
- **WHEN** the requested result cannot be completed without changing source, architecture, governed behavior, defining configuration, specification, workflow, governing policy, or deployment contract
- **THEN** the work is BUILD/CHANGE and must qualify through its owning governed route before mutation

#### Scenario: Operation lacks authority
- **WHEN** a request is operational but the required project-owned permission or safety condition is absent
- **THEN** the OPERATE classification grants nothing and the action stops under the applicable operational boundary
