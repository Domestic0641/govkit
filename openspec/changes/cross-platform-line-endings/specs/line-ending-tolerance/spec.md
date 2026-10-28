# Spec Delta

## Purpose

Make Governance Kit tools behave the same whether governed text files use LF or CR LF line endings, and catch mixed endings before they break validation, archive or completion.

## ADDED Requirements

### Requirement: Kit text readers accept LF and CR LF equally
Every Kit module that parses, splits or compares text from files or command output SHALL give the same result for LF and CR LF input. It SHALL use the Kit's one shared line-ending rule rather than its own conversion. Safety checks that reject CR or LF inside a single value are not text readers and SHALL keep rejecting them.

#### Scenario: Same file with either ending
- **WHEN** a Kit reader receives the same text once with LF and once with CR LF line endings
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
Ordinary existing-change preflight SHALL check accepted specifications and the named change's Markdown and YAML artifacts for files that contain both LF-only and CR LF line endings. When any exist, it SHALL fail before validation, archive or completion work continues. The failure SHALL list each file and state how to convert it to one line ending.

#### Scenario: Consistent endings pass
- **WHEN** every checked file uses only LF or only CR LF line endings
- **THEN** preflight does not fail for line endings

#### Scenario: Mixed endings fail with exact files
- **WHEN** an accepted specification has an LF header and CR LF body lines
- **THEN** preflight fails with `mixed_line_endings`, the file's repository-relative path, and the conversion fix
