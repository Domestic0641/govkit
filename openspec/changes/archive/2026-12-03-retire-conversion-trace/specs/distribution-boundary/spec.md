## MODIFIED Requirements

### Requirement: Maintenance content stays outside the payload
The payload SHALL exclude this repository's maintenance content: `openspec/`, `roadmaps/`, `improvements/`, `docs/`, `tests/`, `scripts/`, the root `README.md` and `AGENTS.md`, and the kit's own checkers and design material that the manifest does not list.

#### Scenario: A maintenance path is listed
- **WHEN** the manifest lists a path outside `.openspec-kit/` or a maintenance-only kit path such as `bin/check-*.mjs` or `docs/`
- **THEN** the kit's checks fail and name the path
