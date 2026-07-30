## MODIFIED Requirements

### Requirement: Findings and owner-controlled correction routing
Review SHALL record each material supplied feedback item and each additional
actionable finding in a linked `findings.md`. Each item SHALL use a readable
section with its full stable `Feedback Item` or `Review Finding` label,
source and checkpoint, affected requirement, standard, or path, evidence and
assessment, effect, disposition and correction route, status, and final
result. Blocking findings SHALL prevent a pass. Review SHALL NOT edit
implementation or approved planning.

Review SHALL record the reviewed commit, overall result, and a link to any
`findings.md` in `evidence.md`. When there is no material supplied feedback
requiring durable disposition and no actionable finding, it SHALL NOT create
an empty findings file.

When owner input asks for assessment, review SHALL:

- use upstream Verify and the complete independent-review contract;
- treat every supplied Feedback Item as explicit review focus without
  narrowing the mandatory review baseline;
- test and discuss each item against the approved plan, implementation,
  standards, tests, and evidence;
- record `confirmed defect`, `already satisfied`, `accepted preference`,
  `needs owner decision`, `outside the approved change`, `deferred`,
  `declined with reason`, or `superseded` as applicable;
- recommend the smallest correction route; and
- stop without Update, implementation, or remediation.

A supplied reviewer label or owner concern does not by itself establish that
human judgment is required. Review SHALL investigate first. It SHALL record
`needs owner decision` only when evidence, applicable requirements and
standards, and existing owner decisions do not determine one authorized
response and the remaining choice can materially affect the outcome, scope,
architecture, behavior, permissions, risk treatment, external effects, proof,
acceptance, or another consequential boundary.

For each needed owner decision, review SHALL identify the exact decision,
credible options, material consequences, evidence and uncertainty, its
recommended option and reason, and what remains blocked without an answer.
Resolvable factual questions, corrections determined by accepted rules, and
actions already covered by clear authority SHALL receive a governing
disposition rather than being transferred to the owner.

Review MAY use Update's read-only qualification to explain whether planning
would need to change, but proposal generation SHALL NOT activate Update or
authorize correction. Review SHALL transition to correction only after a later
clear owner direction, implement-now instruction, or exact correction
approval. Corrected work SHALL return for fresh independent review unless the
owner explicitly waives that check, and the correcting agent SHALL NOT certify
its own work.

When direct remediation implements feedback from a completed full change
review, the fresh independent review SHALL use that completed review as its
baseline and SHALL re-check only the remediated items and the requirements,
paths, risks, tests, or evidence made unreliable by the correction. It SHALL
preserve the passing result for the unchanged review surface. It SHALL expand
the re-check when the remediation has wider effects or the earlier review
evidence can no longer support an unchanged-surface claim.

#### Scenario: Assessment request traces owner feedback
- **WHEN** the owner asks to assess one or more material feedback items after completed execution
- **THEN** review independently assesses every Feedback Item, records evidence and a disposition, performs the complete review baseline, recommends correction routes, and makes no planning or implementation edits

#### Scenario: Supplied feedback is already satisfied
- **WHEN** evidence shows that one Feedback Item is already satisfied by the approved and delivered result
- **THEN** review records the supporting evidence and closes that item without manufacturing a correction

#### Scenario: Review discovers an additional defect
- **WHEN** independent review finds an actionable defect not contained in the supplied feedback
- **THEN** it records the defect under the next full stable Review Finding label and includes it in the recommendations

#### Scenario: Assessment recommends implementation-only correction
- **WHEN** findings show the approved plan remains adequate and correction stays within the approved result
- **THEN** review recommends direct remediation but stops until the owner authorizes implementation

#### Scenario: Assessment recommends planning and remediation
- **WHEN** findings require approved planning artifacts to change and remediation remains one bounded outcome
- **THEN** review may use read-only Update qualification to recommend one exact plan-and-remediate route but stops until the owner authorizes it

#### Scenario: A finding requires an important new effect
- **WHEN** a proposed correction introduces a new result, expanded boundary, or importantly different architecture, behavior, permission, risk, destructive effect, or external effect
- **THEN** review records the exact human decision, options, material consequences, evidence and uncertainty, recommendation, and blocked effect and leaves the change unapplied

#### Scenario: Possible human judgment is factually resolved
- **WHEN** focused investigation, an applicable requirement or standard, or an existing owner decision determines one authorized response
- **THEN** review records the evidence and governing disposition without asking the owner to decide the resolved question

#### Scenario: Owner authorizes correction after assessment
- **WHEN** the owner later gives clear correction direction, selects implement-now, or approves one exact correction proposal
- **THEN** review hands the preserved full labels and recommendations to the applicable remediation route without editing the result itself

#### Scenario: Remediation completes
- **WHEN** authorized remediation and its focused validation finish
- **THEN** findings are marked addressed but the change remains review-pending until a fresh independent review passes

#### Scenario: Direct remediation follows a completed full review
- **WHEN** feedback from a completed full change review is implemented through direct remediation
- **THEN** a fresh independent reviewer re-checks the remediated items and any requirements, paths, risks, tests, or evidence invalidated by the correction, preserves the completed review for the unchanged change surface, and expands scope only when the remediation has wider effects
