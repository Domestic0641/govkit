# Split kit logic into zero-I/O pure cores with mechanical guards

## Why
The kit's main library modules remain overgrown mixed files where pure decisions sit alongside git, filesystem, and subprocess calls, so nothing mechanically stops I/O from creeping back into decision logic.

## Contributes to
- review: Makes the kit's own code follow `code-design.md` with single-owner pure cores and fast mechanical structural checks in the check lane.
- Objective: Keeps govkit reliable, maintainable, and fast to change as the kit grows.

## What changes
- All pure decision and text-composition logic across the kit's library modules lives in dedicated zero-I/O core modules, separate from thin git, filesystem, and subprocess shells.
- Overgrown mixed library modules shrink substantially as pure logic moves into their dedicated cores.
- Fast structural tests in the project check lane mechanically enforce zero I/O imports in pure cores, ban cross-test imports, and ratchet file-size limits.
- Kit behaviour, outputs, and requirements remain completely unchanged.

## Why this is the least
Extracting pure functions inside mixed files leaves the shells overgrown and cannot be guarded by an import check; moving them into zero-I/O core modules with mechanical structural tests is the least that makes the boundary durable.

## You will see
- Pure core modules have zero filesystem, git, or subprocess imports, enforced automatically by the project check.
- The overgrown mixed library files are visibly smaller, and the full project check passes with identical kit behaviour.

## Not included
- Converting the remaining 41 test files or adding template-repo snapshot copying to get the suite under two minutes (`fast-test-suite-under-2m`).
- Packaging the refactoring workflow for hosted projects (`hosted-project-refactor-process`).

## Depends on
none

## Capability: review
No requirement changes: code is restructured into zero-I/O pure cores and thin I/O shells with structural tests in the check lane while kit behaviour stays identical.

## Follow-ups taken up
- `extract-dedicated-zero-i-o-core-mjs-modu-20261214`
- `dedicated-zero-i-o-core-mjs-modules-with-20261214`
- `consider-dedicated-zero-i-o-core-mjs-mod-20261214`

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
- summary: Split kit logic into zero-I/O pure cores with mechanical structural guards in the check lane
- status: wanted
- note:
