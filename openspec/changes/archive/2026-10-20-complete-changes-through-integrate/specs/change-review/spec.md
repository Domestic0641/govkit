## MODIFIED Requirements

### Requirement: Stage 1 invokes the archive-applicability protocol before acceptance readiness
Before acceptance readiness, Change Review Stage 1 SHALL independently invoke
Operations' canonical archive-applicability protocol. Change Review SHALL link
that shared procedure rather than copy it into the skill and SHALL route any
plan defect through Change Update.

#### Scenario: Validation misses an archive-blocking delta
- **WHEN** strict validation passes but archive applicability detects that a changed delta would drop accepted scenario coverage
- **THEN** the Operations protocol exposes the mismatch and Change Review records the plan defect, closes acceptance readiness, and routes Change Update before completion

#### Scenario: Change Review runs the archive rehearsal
- **WHEN** Change Review runs the archive rehearsal as supporting archive-applicability evidence
- **THEN** it applies Operations' bounded completion whitespace policy linked from that protocol and reuses the preserved-evidence source paths recorded by earlier rounds of the same change, and it never proposes trimming captured evidence

#### Scenario: Whitespace findings carry a helper label
- **WHEN** the rehearsal reports whitespace findings labelled `preserved-evidence-candidate` or `completion-correctable`
- **THEN** Change Review records them in evidence without raising a review finding, proposing an edit or asking the owner, and treats only unlabelled findings as delivery defects routed to Change Execute
