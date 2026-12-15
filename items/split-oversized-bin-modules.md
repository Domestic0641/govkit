# Split oversized govkit library modules along clear responsibility boundaries

## Why
Several core library modules exceed 900 to 2,200 lines and mix unrelated concerns such as CLI orchestration, worker and planner lifecycles, background check execution, and pure parsing. This makes changes slow to navigate and hard to review safely.

## Contributes to
- review: Aligns overgrown library modules with the code-design standard's single-owner and thin-shell rules.
- Objective: Cost and Self-improvement — makes future changes cheaper to plan, implement, and review in isolation.

## What changes
- Top-level route handling and CLI helpers are separated into focused, single-purpose modules.
- Worker hand-over lifecycle, loop evidence helpers, and planner session management live in separate modules with clear boundaries.
- Read-only delivery readiness queries are separated from detached background-check execution and wakeup management.
- Pure requirements, item, plan, and owner-ask logic are split into domain-focused pure modules.

## Why this is the least
Splitting these four largest mixed-concern modules is the least that removes the main navigation and coupling bottlenecks without touching well-sized modules.

## You will see
- No library module bundles unrelated lifecycle or routing concerns, and ratcheted file-size limits are lowered accordingly.
- The full govkit test suite and structural boundary checks pass with unchanged behaviour.

## Not included
- Changing any CLI flags, output formats, or governance rules.
- Restructuring the test suite (handled in `deduplicate-test-helpers` and `split-oversized-test-files`).

## Depends on
- untangle-bin-lib-cycles: Import cycles must be removed and guarded before splitting the coupled orchestrator modules.

## Capability: review
No requirement changes: aligns overgrown library modules with `review` R11 and `code-design.md` Rules 1–4.

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-15
- session: 845bf8ae-a35e-4552-8dcb-85586dbb026b
- authority: Yes
- base: 3445e4a0411600ccc6e3359e4da74f1c069e5556
- summary: Split oversized govkit library modules along clear responsibility boundaries
- status: wanted


