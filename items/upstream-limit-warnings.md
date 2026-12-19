# Shift mechanical growth guards to warn earlier instead of blocking late

## Why
Mechanical guards for code line counts, kit-text byte limits, and per-file test runtimes currently stay silent during planning and execution, then hard-block delivery review or completion. Shifting them to warn earlier on touched files keeps the protection against unmitigated growth without interrupting workflow at the end of a change.

## What changes
- Task execution warns immediately after a passing proof when files touched by that task exceed code line limits, kit-text byte limits (over or under), or the per-file test time limit.
- Kit-text limit checks warn rather than fail when text was trimmed and limits can be lowered, while still blocking unapproved growth; planned kit-text growth already approved in the plan does not trigger a second completion stop.
- Code-surface line-limit warnings highlight newly-over touched files instead of burying them in repo-wide background noise.
- Slow test files over the per-file runtime limit warn during execution and auto-offer a follow-up at delivery review instead of bouncing the change back as a blocking finding.

## You will see
- A task that touches an over-limit code file, kit-text file, or slow test file prints a non-blocking warning in its task result immediately after proof passes.
- Trimming kit text without running `--lower`, or completing a change whose kit-text growth was already approved in the plan, no longer blocks delivery review or completion.
- A slow test file surfaces a warning and offered follow-up rather than halting delivery review.

## Not included
- Removing any of the three growth guards or raising existing limits in `code-limits.txt` or `text-limits.txt`.
- Splitting existing oversized modules or test files (covered by `split-oversized-bin-modules` and `split-oversized-test-files`).

## Depends on
none

## Priority
not applicable: no special ordering requested.

## Capability: kit-text

### Changed requirements

#### Requirement: Kit text cannot grow without the owner's yes (R2)
Each file of kit text, and the text each action shows at each stage, has a size limit that the project's check enforces against unapproved growth, warns on when text shrinks and can be lowered, and raises only on the owner's yes (recorded at plan approval or acceptance).

##### Scenario: Text over its limit
- WHEN a change makes a file of kit text, or what an action shows at a stage, larger than its limit
- THEN the project's check fails, naming the file or stage, its size and its limit

##### Scenario: Text gets smaller
- WHEN a change makes a file of kit text smaller
- THEN the project's check warns that its limit can be lowered to the new size instead of failing the check

##### Scenario: A limit is raised
- WHEN a change raises a limit
- THEN the owner is asked about it by name, with the old and the new size, and it is merged only on their yes (whether given at plan approval for planned growth or at acceptance for unplanned growth)

##### Scenario: A new file of kit text
- WHEN a change adds a card, rule, record template or standard
- THEN it has a limit, given with the owner's yes

## Capability: execution
No requirement changes: adding non-blocking post-task growth warnings on touched files fits within the existing execution loop (R7).

## Capability: review

### Changed requirements

#### Requirement: The delivery check shows what the tests cost (R9)
The delivery check reports the project's check time and each test file over its limit, warns during task execution when a touched test file exceeds its limit, and offers a follow-up at delivery review instead of blocking the pass.

##### Scenario: Each file is timed
- WHEN the project's check runs at a delivery and the project's test runner reports each file's time
- THEN the record gives each file over its limit with its time, and the check's time against the project's target

##### Scenario: The change's cost is shown
- WHEN the owner is asked to accept a change or is given the report of simple work
- THEN the text shows the check's time and how many seconds the change added or saved against the default branch

##### Scenario: A new or changed test file over its limit
- WHEN a test file the change added or changed is over its limit
- THEN a warning is shown during task execution when that file runs, and delivery review surfaces the warning and offers a follow-up rather than blocking the delivery pass

##### Scenario: An old file over its limit
- WHEN a test file the change did not add or change is over its limit
- THEN it is reported in the delivery check without blocking the delivery pass

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-19
- session: d9f105d8-d427-4eeb-8f5b-c2552cfe4c3a
- authority: 1
- base: 1c478b8c3e38e919f1c417da2cd61734d62abd4c
- summary: Shift mechanical growth guards (code-limits, text-limits, test file_limit) to warn earlier during execution instead of blocking delivery review or completion.
- status: wanted
- note:
