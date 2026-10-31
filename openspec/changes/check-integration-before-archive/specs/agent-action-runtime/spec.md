## MODIFIED Requirements

### Requirement: Local archive restrictions preserve independent receiving admission
Archive-only and active/archive conflicts observed within qualified local checkout scope SHALL retain existing owning-route restrictions, except for one archived own-branch case that Change Complete, Change Execute and Change Review may each enter. Qualification SHALL not claim an unobserved archived identity is absent elsewhere. Local-only acquisition or successful qualification SHALL not substitute for the receiving workflow’s independent current placement, source, archive, permission or lifecycle checks.

#### Scenario: Local active and archived sources conflict
- **WHEN** qualified inspected local sources contain both active and archived markers for one identity
- **THEN** structured evidence retains the conflict and qualification does not resurrect the identity

#### Scenario: Archive exists only outside local checkout scope
- **WHEN** an externally arranged fixture contains a local active marker and an archived counterpart only on an unchecked-out ref outside local acquisition
- **THEN** ordinary acquisition makes no global absence or archive-clearance assertion, does not inspect or fetch that ref, and retains independent receiving-workflow admission
- **AND** creation, if proposed, independently requires remote duplicate admission; local output does not claim to have observed the hidden archive

#### Scenario: Archived change on its own branch resumes completion
- **WHEN** a change has only archived local markers, every one observed on `change/<name>`, and the entry is `osgk-change-complete`
- **THEN** qualification succeeds with required branch `change/<name>`; it carries no resumption marker, and Change Complete decides eligibility and still performs its own acceptance, archive and integration checks

#### Scenario: Archived change on its own branch is corrected
- **WHEN** a change has only archived local markers, every one observed on `change/<name>`, and the entry is `osgk-change-execute` or `osgk-change-review`
- **THEN** qualification succeeds with required branch `change/<name>`; it carries no marker, and the receiving workflow decides eligibility from the archived evidence and performs its own placement, authority and lifecycle checks

#### Scenario: Other archived targets stay refused
- **WHEN** an archived target is selected with any entry other than `osgk-change-complete`, `osgk-change-execute` or `osgk-change-review`, is a roadmap or improvement, has an archived source on any other branch (for any entry) or without an observed branch, or has an active/archive conflict
- **THEN** qualification refuses it with `archived-target-requires-owning-route`
