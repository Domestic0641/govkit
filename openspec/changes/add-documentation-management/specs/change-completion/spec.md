## ADDED Requirements

### Requirement: Documentation completion guard
Completion SHALL require the current result's fresh passing independent review
to include the documentation audit. After that review passes, `evidence.md`
SHALL record an honest final result for the current result for every
documentation-related human-acceptance ID named in the proposal: `passed`,
`delegated`, `not applicable`, or `waived`. `Delegated` SHALL name the accepted
source and its result; `not applicable` SHALL state why; and `waived` SHALL
record the exact owner instruction and known limitation. Review evidence for a
documentation-plan entry SHALL NOT create an additional human-acceptance
obligation unless the proposal names one. Explicit overall owner acceptance
after fresh review remains a separate completion guard. Unresolved blocking
documentation findings, incomplete documentation tasks, invalidated evidence,
or missing planned acceptance SHALL cause completion to make no lifecycle
changes.

Completion SHALL NOT perform a fallback documentation sweep, edit
documentation, revise the documentation plan, infer acceptance, or treat
specification synchronization and archive as substitutes for the
documentation audit.

#### Scenario: Documentation review is current and accepted
- **WHEN** implementation and documentation tasks are complete, fresh review passes the documentation audit, blocking findings are resolved, and every planned documentation-related human-acceptance ID has a final result recorded after that review
- **THEN** completion may proceed with its existing ordered lifecycle work without changing delivered documentation

#### Scenario: Documentation finding remains
- **WHEN** fresh review records an unresolved blocking documentation finding
- **THEN** completion performs no lifecycle mutation and routes the result to the applicable correction workflow

#### Scenario: Documentation audit is missing
- **WHEN** general review evidence exists but it does not assess the approved documentation plan and delivered documentation result
- **THEN** completion stops for fresh review rather than performing its own sweep
