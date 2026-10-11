## ADDED Requirements

### Requirement: Incoming runtime selection is independent from installed recognition
The updater SHALL recognize installed state before applying the verified incoming runtime contract. Preparation and integration SHALL select its exact package/generation and tracked profile, not the operator checkout or installed pin. Equal integration inputs SHALL retain generated content. Missing generations SHALL stop with an executable verified-bundle preparation entry usable by older targets before new commands exist; approved preparation SHALL be followed by fresh admission, never substitute installed pin or operator cwd. Runtime preparation SHALL require separate approval; failure SHALL preserve the active target and report recoverable isolated state without remote or global effects.

#### Scenario: Incoming and installed contracts differ
- **WHEN** a recognized target is prepared against a verified incoming bundle with changed runtime inputs
- **THEN** the selected actual package and generation match the incoming contract, and the installed contract remains authoritative for current-state recognition

#### Scenario: Preparation cannot admit incoming runtime
- **WHEN** the incoming generation is unavailable, incomplete or contract-incompatible
- **THEN** the updater performs no global fallback, package preparation or successful commit and reports preserved target and isolated recovery state

#### Scenario: Integration inputs are unchanged
- **WHEN** incoming and installed tool, profile and runtime inputs agree
- **THEN** the updater preserves generated content and performs only applicable compatibility validation
