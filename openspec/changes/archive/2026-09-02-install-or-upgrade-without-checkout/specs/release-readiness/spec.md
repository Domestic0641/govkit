## ADDED Requirements

### Requirement: Release qualification proves source-free private setup
Release readiness SHALL prove that the supported immutable candidate can be
discovered and minimally acquired through private authenticated entry points
whose acquisition surface exposes only allowlisted read operations, with exact
release, distribution, compatibility, and predecessor
identity intact. Qualification SHALL exercise external absent-path and clean
project installation, repository-bound recognized upgrade, `already-current`,
authentication and integrity refusal, frozen-release drift, incoming-installer
failure, and both safe and uncertain temporary cleanup outcomes.

#### Scenario: Candidate supports complete source-free journeys
- **WHEN** focused and integration evidence passes for the immutable candidate on Linux, macOS, and Windows at depth proportional to each platform's launcher, authentication, filesystem, and cleanup risks
- **THEN** release readiness may report source-free setup supported while clearly recording simulated versus real observations and remaining limitations

#### Scenario: A required platform or journey is unproved
- **WHEN** any required real entry point, target class, integrity stop, failure boundary, or cleanup result lacks faithful evidence
- **THEN** the release candidate is not represented as supporting source-free setup

#### Scenario: Qualification would cause an external effect
- **WHEN** useful proof would require private download, authentication change, publication, installation outside disposable fixtures, push, or deployment
- **THEN** qualification stops at local evidence until that exact operational observation receives separate authority

## MODIFIED Requirements

### Requirement: Owner guidance explains release selection and agent-assisted setup
Root project Getting Started SHALL lead an ordinary authenticated owner through
the external source-free bootstrap for a new project or existing clean project
and through the installed-repository command for upgrade or `already-current`.
It SHALL explain immutable stable-release selection, non-secret identity
display, target and mutation confirmation, credential-safe failure, and the
absence of a persistent Governance Kit checkout. Detailed runtime,
qualification, installation, upgrade, refusal, recovery, and cleanup mechanics
SHALL remain in one consolidated Toolkit Setup guide. The installed Kit
reference SHALL remain project-neutral and link to canonical source guidance
instead of duplicating release-specific commands. Accepted OpenSpec
specifications SHALL remain the normative behavior contracts.

#### Scenario: Owner starts without a prepared source checkout
- **WHEN** an authenticated owner follows Getting Started outside a Governance Kit checkout
- **THEN** the guide provides the supported inspectable bootstrap entry point for an absent or clean existing target without requiring clone preparation

#### Scenario: Installed owner upgrades the current repository
- **WHEN** an installed-kit owner follows local setup orientation
- **THEN** the guide directs them to the repository-bound installed command that uses the same verified incoming acquisition and installer flow

#### Scenario: Installed owner needs the canonical procedure
- **WHEN** an installed-kit reader needs to install elsewhere, upgrade, or diagnose setup
- **THEN** the local project-neutral reference directs them to the canonical current source-free instructions without duplicating release-selection or setup procedures

#### Scenario: Human needs setup troubleshooting detail
- **WHEN** authentication, acquisition, source verification, target assessment, installer execution, or cleanup stops
- **THEN** the human-facing guide explains the actionable boundary and links the consolidated focused setup reference without requiring internal protocol knowledge or exposing credentials
