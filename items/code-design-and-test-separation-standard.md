# Codify code-design and test-separation standards for all hosted projects

## Why
Govkit has no code-design standard beyond one sentence on plain functions in the testing standard. Recent rework and historical reviews show repeated defects from duplicated state or format owners and integration tests that pin unrelated prose or layout.

## Contributes to
- review: gives plan and delivery reviews enforceable code-design and test-separation rules so coupling and duplication are caught before merge.
- Objective: Self-improvement and Cost: keeps govkit and every hosted project modular, cheap to change, and free of brittle cross-file test cascades.

## What changes
- Add a shipped code-design standard alongside the testing standard for govkit and all hosted projects, covering single-owner boundaries, functional core with imperative shell, narrow explicit contracts, and incremental seam extraction.
- Tighten the testing standard so unit tests own a module's exact output or layout while integration tests assert only their own workflow contract and never another module's incidental prose or blank lines.
- Define clear review triggers for duplicated boundaries, oversized mixed-concern functions, and brittle cross-module test pins so plan review and delivery review settle them as findings.
- Base the lightweight minimum-viable standard on comprehensive research across coding/architectural/design and TDD best practices, how agentic frameworks keep agents aligned during planning and implementation review, and a concrete investigation of `dagster-etl` to understand what contributed to its worse structural/test problems and how govkit can prevent them in future hosted projects.

## Why this is the least
Writing one concise, shipped standard and tightening the testing standard sets an enforceable bar before refactoring begins, without adding heavy tooling or rewriting existing code in the same change.

## You will see
- A shipped code-design standard readable via the kit's standard command and included in hosted project releases.
- Updated testing standard text enforcing contract-only integration tests without growing kit text beyond approved limits.
- Plan and delivery reviews checking new and changed code and tests against the standard.

## Not included
- Refactoring govkit's own existing modules and slow tests, which stays in `kit-logic-testable-in-memory`.
- Static dependency-graph or complexity-linter tooling beyond existing checks.

## Depends on
none

## Capability: review

### Added requirements

#### Requirement: Code and tests follow the code-design and test-separation standard
Plan and delivery reviews check that new and changed code keeps one owner per boundary with pure decisions separated from I/O, and that tests assert only the contract they own.

##### Scenario: Duplicated boundary or mixed concerns
- WHEN a plan or delivery introduces a second owner for an existing state, format, or decision boundary, or mixes new decision logic directly into I/O code without a stated reason
- THEN the review raises it as a finding to settle before proceeding

##### Scenario: Integration test pins another module's prose or layout
- WHEN a new or changed integration test asserts exact prose or incidental formatting owned by another module rather than its own workflow contract
- THEN the review raises it as a finding so the assertion is narrowed to the test's own contract

## Follow-ups taken up
- a-code-design-standard-ownership-of-stat-20261207
- record-refactoring-and-code-design-princ-20261214
- code-test-separation-principles-and-temp-20261214

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-14
- session: 0193c8bd-78d7-42b1-bc3d-464fc9467cd6
- authority: for the second item, as part of the planning will want comprehesnvie resarch not only into coding/architectural/design best practices and test driven development best practices but also agentic frameworks and how they ensure that agents align, review plans and implmentation with these standards. need to find a lightweight, minimum viable solution to ensure that all future projects hosted osgk are developed in a manner that doesnt result in this type of failures. also need research into the dagster etl project which has a much worse probelm in this regard and invetigate what contributed to that, what the probelms are and how govkit could prvent something like that happening in the future. YES
- base: f19a118115f975788d2858e39984081072148350
- summary: Codify code-design and test-separation standards for govkit and all hosted projects
- status: wanted
- note:
