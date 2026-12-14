# The kit's decisions are tested in memory; real git only where needed

## Why
Most of the kit's logic is mixed with file and git work in large functions and duplicated across module boundaries, so even a test of one decision has to build a scratch repository. Over half the cases in the six slowest files test pure decisions a plain function could answer in milliseconds.

## Contributes to
- review: the check stays short as the kit grows, because most tests run in memory and each decision or format boundary has one owner.
- Objective: Cost and Self-improvement: a clean, modular kit that is cheaper to change, faster to check, and less prone to cross-file regressions.

## What changes
- The kit's pure decisions and formatters (routing, draft rendering, hand-over packets, completion reports, and check/review decisions) are plain functions with file and git work at the edges.
- Duplicated boundaries found in recent audits (such as separate draft builders, three close-after-filing paths, and repeated check-reuse notices) are collapsed to one owner per concern.
- Pure-decision tests in the slowest suites run in memory; tests with a real repository remain only for merges, branches, worktrees, and clones.
- The work proceeds seam by seam, starting with the highest-payoff packet, draft, report, and routing seams, while the kit behaves exactly as before.

## Why this is the least
Separating the pure decisions and collapsing the duplicated seams that slow tests check, area by area, cuts check time and coupling without a risky whole-kit rewrite.

## You will see
- The project check time falling significantly in the delivery report, with far fewer tests creating scratch git repositories.
- Single-owner modules for draft rendering, hand-over packets, completion reports, and check/filing boundaries, with no change in what the kit does or prints.

## Not included
- A big-bang rewrite of the whole kit in one change.
- Hosted projects' own codebases (covered by their own items once the standard and pattern are proven here).

## Depends on
- `small-tests-by-default`: the plain-function rule comes first, so reworked code and new code follow it.
- `code-design-and-test-separation-standard`: the full code-design and test-separation standard sets the review bar before the seam-by-seam refactor begins.

## Capability: review
No requirement changes: the kit's code and tests are restructured; what the kit does is unchanged.

## Follow-ups taken up
- the-close-after-a-filing-exists-in-three-20261214
- the-sentence-that-says-a-check-is-reused-20261214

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
- summary: The kit's decisions are tested in memory with single-owner seams, keeping real git only for merges, branches, worktrees and clones
- status: wanted
- note:
