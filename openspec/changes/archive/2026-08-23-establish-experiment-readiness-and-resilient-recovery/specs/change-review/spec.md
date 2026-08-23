## ADDED Requirements

### Requirement: Change Review states exactly what an experiment proved
For a delivered experiment, Change Review SHALL assess these claims separately
when they apply:

- the chosen evidence could answer the practical question;
- the important components worked against known answers;
- the complete scored route was checked;
- the planned generation ran correctly;
- privacy and containment held; and
- a complete generation supports the stated comparison within its limits.

Review SHALL reject a comparison from an incomplete, invalid, safety-failed,
unqualified, or unauthorized generation. It SHALL preserve useful technical
evidence without presenting that evidence as proof about the tested idea.

When a successor relies on finite recovery, review SHALL verify its failure,
repair, repeated checks, identity, cumulative limits, and unchanged decisions
against the reviewed envelope.

#### Scenario: Setup proof is presented as an experiment result
- **WHEN** delivery proves that components or the complete route worked but has no valid complete scored generation
- **THEN** Change Review records the bounded technical result and no conclusion about the tested idea

#### Scenario: A successor was not independently checked
- **WHEN** a repaired attempt reuses an earlier generation or skips the checks affected by its repair
- **THEN** Change Review treats its comparison as invalid and blocks acceptance

#### Scenario: A successor exceeded its recovery envelope
- **WHEN** a successor changed an approved decision, responded to a treatment result, exceeded a cumulative limit, or used an undeclared failure or repair
- **THEN** Change Review records that the envelope did not authorize the attempt and blocks its comparison and acceptance
