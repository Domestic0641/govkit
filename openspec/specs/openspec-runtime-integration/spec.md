# openspec-runtime-integration Specification

## Purpose

Define OSGK's accepted OpenSpec runtime qualification, structured preflight, generated-skill integration and supported agent invocation contracts, including the project-selected shared runtime named by each kit's required OpenSpec version and the retained legacy global route for older kits.

## Requirements

### Requirement: The kit accepts one pinned OpenSpec version
The kit SHALL run the OpenSpec CLI named by `OSGK_OPENSPEC_CLI`, else `openspec` on the path, and SHALL refuse governed OpenSpec work when the CLI's version differs from the kit's pinned version (1.14.1), reporting the version found and the version required.

#### Scenario: Wrong version
- **WHEN** the CLI reports a version other than the pinned one
- **THEN** the preflight fails with both versions and no OpenSpec write happens

### Requirement: The kit prepares no OpenSpec runtime
The kit SHALL NOT download, install or prepare an OpenSpec runtime; the project or host supplies the CLI, and continuous integration installs the pinned package itself.

#### Scenario: CI run
- **WHEN** the repository's CI job runs
- **THEN** it installs the pinned OpenSpec package and runs the checks without a kit runtime-preparation command

### Requirement: OpenSpec output is passed through unchanged
When the kit wraps an OpenSpec call it SHALL return OpenSpec's own output and failure lines unchanged with the call that produced them.

#### Scenario: OpenSpec fails
- **WHEN** a wrapped OpenSpec call exits non-zero
- **THEN** the kit's result names the call and keeps OpenSpec's lines exactly
