# line-ending-tolerance Specification

## Purpose
Make Governance Kit tools behave the same whether governed text files use LF or CR LF line endings, and catch mixed endings before they break validation, archive or completion.

## Requirements

### Requirement: Migrated Kit text readers accept LF and CR LF equally
The Kit readers that parse or compare the agent action catalog and its template block, the managed `AGENTS.md` block, agent-action routes, templates, YAML and Git-derived facts and targets, the bundled Pi entry, and the updater's Git and archive listings SHALL give the same result for LF and CR LF input under one shared line-ending rule. Safety checks that reject CR or LF inside a single value SHALL keep rejecting them.

#### Scenario: Same file with either ending
- **WHEN** one of these readers receives the same text once with LF and once with CR LF line endings
- **THEN** it returns identical parsed values, lines or comparison results

#### Scenario: Command path containing CR
- **WHEN** a Windows command path or manual command value contains CR or LF
- **THEN** the existing safety check still rejects it

### Requirement: Filesystem managed-file recognition ignores ending-only differences
When the Kit recognizes installed managed files from the working tree, a managed file or managed `AGENTS.md` block that differs from its recorded digest only by LF versus CR LF line endings SHALL be recognized. Any other content, type, mode or inventory difference SHALL still be reported as managed drift. Recognition from an exact committed base SHALL keep comparing exact bytes.

#### Scenario: Checkout converted to CR LF
- **WHEN** Git checks out managed files and `AGENTS.md` with CR LF line endings and their LF content matches the recorded digests
- **THEN** filesystem recognition reports `recognized`

#### Scenario: Genuine edit in a CR LF checkout
- **WHEN** a managed file in a CR LF checkout also has a content change beyond line endings
- **THEN** filesystem recognition reports `managed-drift` naming that file

#### Scenario: Committed-base recognition
- **WHEN** upgrade recognizes managed state from the exact committed base
- **THEN** it compares exact blob bytes as before

### Requirement: Mixed line endings in governed OpenSpec files are reported early
The archive rehearsal SHALL check the change's Markdown and YAML artifacts before its practice archive, and the synchronized accepted specifications it produces before validating them. A file is mixed when it contains both LF-only and CR LF line endings. A mixed change artifact SHALL produce `archive-blocked`, and a mixed synchronized specification SHALL produce `specs-invalid`. Each result SHALL list the repository-relative paths and state how to convert them to one line ending.

#### Scenario: Consistent endings pass
- **WHEN** every checked file uses only LF or only CR LF line endings and the rehearsal otherwise succeeds
- **THEN** the rehearsal returns `passed`

#### Scenario: Mixed change artifact
- **WHEN** a change artifact has LF lines and CR LF lines
- **THEN** the rehearsal returns `archive-blocked` with that file's path, a mixed-line-endings reason and the conversion fix, before running the practice archive

#### Scenario: CR LF delta merged into an LF accepted specification
- **WHEN** a change's CR LF delta specification is synchronized into an LF accepted specification and the result mixes both endings
- **THEN** the rehearsal returns `specs-invalid` with the accepted specification's path, a mixed-line-endings reason and the conversion fix
