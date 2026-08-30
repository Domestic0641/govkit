## MODIFIED Requirements

### Requirement: Later shadow qualification has a bounded evidence contract

Before naturally occurring or otherwise representative authorized Plan Review
observations can influence retention, refinement, promotion, or removal, the
change SHALL record which decision-relevant fields are being qualified, what
use counts, how each field becomes `supported`, `contradicted`, or
`inconclusive`, how false facts, false blockers, missed deterministic blockers,
conflicts, unknowns, unsupported assumptions, and unavailable comparisons are
handled, the cost and stop boundary, and the owner of the later disposition.
Ordinary change evidence SHALL own those observations; the contract SHALL NOT
create a separate experiment, telemetry, transcript, aggregate packet score,
or evidence system.

For each selected field, the responsible agent SHALL compare the actual report
result with a fresh direct observation of the exact authoritative source named
by the delivered fact definition. The report SHALL NOT serve as its own
verification source. Preserved evidence SHALL be limited to the stable fact-
definition ID, sanitized input classification, report result, fresh direct-
check result, per-field classification, correction or reconstruction burden,
maintenance effect, and limitation needed to support the disposition.

The process SHALL also supply the actual advisory report and Item 2's existing
canonical/generated fact documentation to the governed Plan Review agent and
observe how the agent uses the qualified facts. It SHALL assess per applicable
field which deterministic reconstruction is credibly avoided, which source
facts the agent still independently reconstructs, whether useful blockers are
surfaced earlier, whether result classes and limitations are interpreted
correctly, whether false authority or semantic overreach occurs, and whether
the packet reduces or increases total agent burden. It SHALL NOT create a new
agent-only explanatory packet before observing whether the delivered surfaces
are sufficient.

No observation SHALL itself promote the advisory report or any field to a
mandatory gate. Insufficient representative use SHALL remain `inconclusive`.
A confirmed false-authority result, false blocker, or missed deterministic
blocker SHALL prevent promotion of the affected field pending correction and
fresh qualification. The owner SHALL explicitly choose retain advisory,
refine, promote only individually supported structural fields to Level 2, or
remove. Any disposition that changes delivered behavior SHALL require a
complete reviewed plan that specifies the exact mutation before it occurs.

The human guide SHALL explain this contract in workflow order: who performs a
shadow comparison, when it occurs, how the report and existing fact
documentation reach the governed agent, which report value is compared with
which fresh source observation, what privacy-safe evidence may be retained,
how accuracy and usefulness are assessed per field, when collection stops, and
how the owner disposition occurs without granting lifecycle authority.

#### Scenario: A naturally occurring Plan Review uses the report

- **WHEN** the advisory report is run during otherwise authorized Plan Review
  work after the shadow contract is recorded
- **THEN** only the minimum privacy-safe observation required by that contract
  is preserved in the owning change evidence

#### Scenario: A governed agent receives a packet during authorized Plan Review

- **WHEN** the responsible agent supplies the actual advisory report and
  existing fact documentation during otherwise authorized representative Plan
  Review work
- **THEN** the agent may use the report as advisory task context while Plan
  Review and the named authoritative sources remain controlling

#### Scenario: A selected field agrees with a fresh direct observation

- **WHEN** the report result and the fresh observation from the field's named
  authoritative source agree under the frozen protocol
- **THEN** the field is recorded as `supported` with only the minimum permitted
  accuracy and usefulness evidence

#### Scenario: The report states or omits a deterministic blocker incorrectly

- **WHEN** a fresh authoritative-source observation proves a false blocker or
  missed deterministic blocker
- **THEN** the affected field is `contradicted`, cannot be promoted, and is not
  repaired or reinterpreted inside that observation

#### Scenario: Direct comparison is unavailable or ambiguous

- **WHEN** the fresh source observation cannot establish a reliable comparison
- **THEN** the field is `inconclusive` and neither a favorable report nor agent
  behavior is treated as support

#### Scenario: Agent usefulness differs by field

- **WHEN** some packet fields credibly avoid reconstruction while others are
  ignored, independently reconstructed, confusing, or burdensome
- **THEN** evidence preserves those per-field differences and does not reduce
  them to one aggregate packet score

#### Scenario: Delivered explanatory surfaces appear insufficient

- **WHEN** the governed agent misinterprets a result class, limitation, or
  field importance while using the existing report and fact documentation
- **THEN** the observation records the limitation and burden without creating
  an unplanned agent-only explanatory packet

#### Scenario: An owner selects a behavior-changing disposition

- **WHEN** the owner chooses refinement, Level-2 promotion, or removal after
  reviewing the qualified evidence
- **THEN** no product mutation occurs until Change Update records the exact
  affected fields, behavior, documentation, tests, risks, and acceptance work

#### Scenario: A field has only incidental favorable observations

- **WHEN** a field appears useful outside the recorded qualification contract
  or lacks sufficient representative local evidence
- **THEN** it remains advisory and cannot become mandatory behavior
