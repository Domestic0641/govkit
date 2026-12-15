# Repeatable standards-alignment refactoring process for hosted projects

## Why
Hosted projects have no repeatable govkit process for auditing non-compliant code and tests against `code-design.md`, `testing.md`, and `test-operations.md` and refactoring them safely and systematically.

## Contributes to
- planning: Gives hosted projects a standard, repeatable way to identify hotspots, plan behaviour-preserving refactors, and measure results.
- Objective: Makes govkit's code-design and testing standards actionable across every hosted project.

## What changes
- Govkit provides a repeatable agent process for hosted projects to audit existing code and test surfaces using language-agnostic mechanical hotspot indicators (file size, commit frequency, diff churn, I/O mixing, and test timing).
- The process guides ranking refactoring candidates, planning single-owner pure-core seams, executing behaviour-preserving refactors, and verifying identical behaviour and measured test-time improvement.

## Why this is the least
Standards alone do not tell an agent how to triage and refactor an existing codebase safely; packaging the proven four-step methodology into a repeatable kit process is the least that makes it reusable across hosted projects.

## You will see
- A hosted project can invoke the refactoring process to produce a mechanical hotspot ranking and a governed, behaviour-preserving refactor plan aligned with the kit's standards.

## Not included
- Refactoring govkit's own codebase (`govkit-pure-cores`) or test suite (`fast-test-suite-under-2m`).
- Automatically modifying hosted projects' codebases without owner approval.

## Depends on
- `govkit-pure-cores`: validates pure-core extraction and mechanical structural guards on govkit first.
- `fast-test-suite-under-2m`: validates full-suite in-memory conversion and template-repo caching on govkit first.

## Capability: planning
### Added requirements
#### Requirement: Repeatable standards-alignment refactoring process
Govkit provides a repeatable agent process for hosted projects to audit existing code and tests with mechanical hotspot indicators, rank refactoring candidates, and plan behaviour-preserving refactors against the code-design and testing standards.
##### Scenario: Hosted project triages refactoring candidates
- GIVEN a hosted project with existing code and test suites
- WHEN the owner starts a standards-alignment refactor through govkit
- THEN the process gathers mechanical hotspot indicators (file size, commit frequency, diff churn, and test timing), ranks candidate seams, and guides a behaviour-preserving refactor plan.

## Follow-ups taken up
- `file-the-hosted-project-follow-up-alread-20261214`

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-15
- session: 573f846f-b505-4fee-b14a-a44e658cc890
- authority: Appprve
- base: 39cbb706631d61b250d72a5d9a98c663749f3fd9
- summary: Repeatable standards-alignment refactoring process for hosted projects using mechanical hotspot indicators
- status: wanted
- note:
