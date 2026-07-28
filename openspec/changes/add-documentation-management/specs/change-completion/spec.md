## ADDED Requirements

### Requirement: Documentation completion guard
Completion SHALL require the current result's fresh passing independent review
to include the documentation audit. Every documentation-related
human-acceptance obligation named in the proposal SHALL have an honest terminal
result recorded after that passing review for the current result. Review
evidence for a documentation-plan entry SHALL NOT create an additional
human-acceptance obligation unless the proposal names one. Unresolved blocking
documentation findings, incomplete documentation tasks, invalidated evidence,
or missing planned acceptance SHALL fail the zero-mutation guards.

Completion SHALL NOT perform a fallback documentation sweep, edit
documentation, revise the documentation plan, infer acceptance, or treat
specification synchronization and archive as substitutes for the
documentation audit.

#### Scenario: Documentation review is current and accepted
- **WHEN** implementation and documentation tasks are complete, fresh review passes the documentation audit, blocking findings are resolved, and every planned documentation-related human-acceptance ID has a terminal post-review result
- **THEN** completion may proceed with its existing ordered lifecycle work without changing delivered documentation

#### Scenario: Documentation finding remains
- **WHEN** fresh review records an unresolved blocking documentation finding
- **THEN** completion performs no lifecycle mutation and routes the result to the applicable correction workflow

#### Scenario: Documentation audit is missing
- **WHEN** general review evidence exists but it does not assess the approved documentation plan and delivered documentation result
- **THEN** completion stops for fresh review rather than performing its own sweep
