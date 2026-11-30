## Purpose

Define the human-auditable boundary between the distributable governance kit and repository maintenance content.

## Requirements

### Requirement: The kit payload is the install manifest
The distributable kit SHALL be exactly the paths that `.openspec-kit/install-manifest.txt` lists, read relative to the kit folder `.openspec-kit/`. The installer and the release bundler SHALL both read that one list, and no other file SHALL declare the payload.

#### Scenario: Installer and bundler agree
- **WHEN** the kit's checks run on the source repository
- **THEN** every path the manifest lists exists in the kit folder, and the release bundler's file list equals the manifest's

### Requirement: Maintenance content stays outside the payload
The payload SHALL exclude this repository's maintenance content: `openspec/`, `roadmaps/`, `improvements/`, `docs/`, `tests/`, `scripts/`, the root `README.md` and `AGENTS.md`, and the kit's own checkers, trace, reference and design material that the manifest does not list.

#### Scenario: A maintenance path is listed
- **WHEN** the manifest lists a path outside `.openspec-kit/` or a maintenance-only kit path such as `bin/check-*.mjs`, `trace/` or `reference/`
- **THEN** the kit's checks fail and name the path

### Requirement: Generated OpenSpec skills are project-owned
The OpenSpec-generated `openspec-*` skills under `.agents/skills/` SHALL stay outside the payload and SHALL be owned by the project that generates them; the kit SHALL NOT read them.

#### Scenario: Payload enumerated
- **WHEN** the payload paths are enumerated
- **THEN** no `.agents/skills/openspec-*` path appears
