## MODIFIED Requirements

### Requirement: Completion corrects only proven meaning-preserving formatting
Within authorized completion paths, Completion MAY correct routine whitespace only when a bounded format-aware rule proves non-formatting content and meaning unchanged. It SHALL record the exact edit and proof, rerun affected validation and the full whitespace policy, and preserve accepted checkpoint A. Unknown semantics, evidence edits and substantive changes SHALL retain ordinary stops and correction owners.

#### Scenario: Eligible editable formatting can be corrected
- **WHEN** a qualified editable output has a supported whitespace-only defect and its exact correction is proven meaning-preserving
- **THEN** Completion corrects it within completion effects, records the original finding and proof, and reruns checks without asking for another formatting decision

#### Scenario: Whitespace may carry meaning
- **WHEN** a proposed trim could change source indentation, a Markdown hard break or captured evidence
- **THEN** Completion does not apply a generic trim or infer correction authority

#### Scenario: Change Markdown ends with a surplus blank line
- **WHEN** the practice archive reports `new blank line at EOF.` for a Markdown file of the completing change outside `evidence/`, labelled `completion-correctable`, so the file is within authorized completion paths
- **THEN** Completion trims only those terminal blank lines in the active change before the real archive, records the original finding and the exact fix in `evidence.md`, reruns the practice archive, and does not ask the owner

#### Scenario: Change Markdown has trailing spaces
- **WHEN** the practice archive reports trailing whitespace in a Markdown file of the completing change outside `openspec/specs/`
- **THEN** the finding stays unlabelled and blocking and keeps its existing correction owner
