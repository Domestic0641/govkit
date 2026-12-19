# Plan ledger: upstream-limit-warnings
phase1-ratings: risk=middle openness=low reach=high

---

entry: 1
kind: plan-review
record: plan-ledger
plan: upstream-limit-warnings
action: plan-review
route: findings
date: 2026-12-19
session: 0ff1434e-4e12-4d48-8c7d-40067210126c
authority: none needed
base: 5b5859046
summary: Plan needs corrections to approval scope, completion gates, project checks, proof warnings and task assignments.
reviewer: independent · openai-codex/gpt-6.3-astra
level: review
meaning-unchanged: yes

## Checked
Commit 5b5859046: packet parts 1–3, purposes and current requirements for kit-text, execution and review, upstream-limit-warnings item and plan, seam and regression research (#435, #436), supplied standards, AGENTS.md, ratings rule, govkit.yaml, text-size-core, plan-state, complete, action, deliver, deliver-core, loop, loop-core, test-times, reporter example, code-boundaries and text-limits tests, tests/TESTING.md. Static review; no tests run.

## Judgment
Findings. Middle risk and high reach fit a reversible but consequential guard change across shared gates. Low openness fits the requested outcomes; the proposed transferable approval budget is not one of them. Strong profiles for shared contracts, completion and proof capture are justified. The delivery task exceeds both step and file prompts; proof capture exceeds the file prompt but has one end-to-end result and a strong worker. No clear 60k-token task from the named inputs. No external research due.

## Findings
- [corrected] Replace the pooled rendered-growth allowance with explicit approval of each named file, card and start stage at its old and new limits. Show and bind those values at plan approval, reject stale or mismatched authority, and test an unrelated stage raised within budget and a moved base. · evidence: The binding decision and tasks 1/3 let growth in one file authorize a different stage. proofSizes in text-size-core.mjs:109–133 estimates file content only, not limits or rendered stages; kit-text R2 requires names and both sizes. · touches: meaning · why: Replaced pooled budget with exact projected file/card/start limit projection (projectedLimits), plan-approval display/binding, and exact name/from/to partitionLimitChanges with moved-base and stale-authority rejection.
- [corrected] Apply the same approval partition to completion preflight, report, ask, final merge and attribution, and prove unrelated acceptance requirements still stop the merge. · evidence: Task 3 names action vetoes and the merged check, but complete.mjs:112–113,269,362–367,453,463 independently use raw changes. onlyLimit bypasses the normal no-owner gate refusal in reliance on a later limit refusal; removing just that refusal can bypass ordinary acceptance. Test mixed covered/uncovered raises with separate words as well as the normal owner gate. · touches: tasks · why: Applied partitionLimitChanges across all complete.mjs seams (preflight, start, report, ask, onlyLimit, merge, attribution) and action.mjs Gate 7, with tests for mixed raises and ordinary acceptance gates.
- [corrected] Change the real project-check assertion as well as CLI fixtures; prove a trimmed checkout passes without lowering while excess or missing entries fail. · evidence: govkit.yaml:5 runs tests/govkit/text-limits.test.mjs:16–19, which asserts isClean on actual measured text. Task 2 retains isClean and changes CLI assertions only, leaving shrink delivery-blocking. · touches: tasks · why: Task 2.4 now updates tests/govkit/text-limits.test.mjs:16-19 project-check assertion to isWithinLimits and verifies trimmed checkout passes while over/missing/stale fail.
- [corrected] Keep stale entries distinct from smaller text unless the owner explicitly expands scope; test that a deleted entry cannot silently keep a reusable limit. · evidence: Task 2 makes stale nonblocking, but compare/lower in text-size-core.mjs:26–41 distinguish an absent entry from shrink. A removed file can then return under the old limit with no list addition and no new-file approval under kit-text R2. · touches: meaning · why: Kept stale entries blocking in isWithinLimits (!over && !missing && !stale) so only under warns and deleted files cannot keep reusable limits; added explicit stale-failure test.
- [corrected] Cover in-context task proofs as well as loop acceptance, with a test of each route and no duplicate proof run. · evidence: Task 5 hooks only loop-core.accept/runLoop; loop.mjs:210 yields Where: here tasks and action.mjs:1413–1419 handles their proof refresh separately. The item promises warnings for a passing task, not only a worker. · touches: tasks · why: Task 5.5 and 5.6 now wire post-proof warnings into action.mjs for Where: here task proof filing without duplicating proof runs and test both loop and Where: here routes.
- [corrected] Provide per-file timing for supported multi-file Node proofs or explicitly resolve the coverage gap before approval; test real proof capture, touched filtering and missing timing without attributing a whole run to one file. · evidence: Tasks 1, 3, 4 and 5 themselves use multi-file node --test without a reporter. The reporter example requires explicit registration; setting GOVKIT_TEST_TIMES alone does not produce JSON, and the fallback decision covers single-file commands only. · touches: meaning · why: worktreeProof now attaches govkit/examples/test-times.mjs alongside TAP stdout for simple node --test commands (single and multi-file) and returns null without false attribution when reporter output is absent.
- [corrected] Define the structural diagnostic's baseline and supply it to the check; share checkCodeLines rather than just parsing and counting. Prove newly crossed files sort first while touched pre-existing overages still warn. · evidence: Task 1.2 has only the current tree and caps in code-boundaries.test.mjs:120–151. deliver.mjs:570–582 checks out a snapshot without git history. The planned pure classification test cannot show that the actual check has before counts. · touches: tasks · why: Task 1.2 shares checkCodeLines in code-boundaries.test.mjs with GOVKIT_CODE_BASELINE (supplied by deliver.mjs in Task 4.2) / git baseline, sorting newly-crossed files first while touched pre-existing overages still warn.
- [corrected] Split the four-file CLI task and six-step, six-file delivery task for executor or assign justified strong workers. Use a difficulty-tier profile with reason for the documentation wording. · evidence: Tasks 2 and 4 use executor across four or more files contrary to govkit/rules/ratings.md; task 6 assigns observation and final wording to executor contrary to AGENTS.md. · touches: tasks · why: Assigned justified strong-executor to Tasks 2 and 4 (4+ files) and low.planner with reason to Task 6 (documentation wording).
- [corrected] Add tests/TESTING.md to Parts affected, Documentation and a write boundary, replacing the obsolete slow-test settlement instruction. Keep the detailed size policy in one guide and link from AGENTS.md. · evidence: tests/TESTING.md:62–65 still requires trimming or owner allowance; task 6 covers only size limits and repeats policy in two places contrary to documentation rule 3. · touches: tasks · why: Added tests/TESTING.md to Parts affected, Documentation, and Task 6 (replacing lines 62-65 slow-test settlement); kept detailed size policy in govkit/docs/placement.md with link from AGENTS.md.

---

entry: 2
kind: approval
record: plan-ledger
plan: upstream-limit-warnings
action: planning
route: plan approved
date: 2026-12-19
session: 0ff1434e-4e12-4d48-8c7d-40067210126c
authority: Yes
base: a99a75dd5
summary: Extract a shared pure warning module (`limit-warnings-core.mjs`) and thin I/O adapter (`limit-warnings.mjs`) so both worker-loop and in-context (`Where: here`) 
approved: meaning
checked: 2026-12-19T04:00:28.008Z
recorded: 2026-12-19T04:02:49.582Z


## Approved
artifact: plans/upstream-limit-warnings/change.md @ a99a75dd5
intent: sha256:7eeadae1996b856beeaa01e8b2a789a6dc226ac0203922086aa75f717656d996
ratings: sha256:cd3c5ff7736fff9b2b3816e3e3865796a0efcdd9eda7e00199a14966a95c1cc3
plan.meaning: sha256:0bf31286cca3db055104f99e33d159193605e093f542eb63fb4d48e1738088c7
plan.exceptions: sha256:68d35650b7b5ef89e3825a479b721207d5d380d993cd52d6338c0f3e07a926a6
plan.tasks: sha256:23a5fc7190ec18c5d9a2a299268880d54c7c86904d32fce11c70741eb1f1f13c
## Shown to the owner
### How it will be built

- Extract a shared pure warning module (`limit-warnings-core.mjs`) and thin I/O adapter (`limit-warnings.mjs`) so both worker-loop and in-context (`Where: here`) passing tasks print non-blocking warnings immediately after proof passes when touched files newly cross code line limits, change kit-text byte limits (over or under), or exceed the per-file test time limit.
- Change `text-limits.mjs --check` and the real project-check assertion in `tests/govkit/text-limits.test.mjs` to warn and exit 0 when kit text shrinks (`under`), while still failing on `over`, `missing`, and `stale` entries; bind exact named `file`, `card`, and `start` limits at plan approval so plan-approved growth completes without a second completion stop while unplanned, excess, or moved-base raises still stop.
- Remove the delivery-review `slow-file` hard-stop so new or changed slow test files warn during execution and auto-offer a deduplicated follow-up at delivery review instead of blocking `passed`, while keeping functional test failures and hangs as hard blocks.
- Keep all existing limits unchanged and leave splitting oversized modules or test files to their own items (`split-oversized-bin-modules`, `split-oversized-test-files`).

### Simpler alternatives considered

- Reusing `code-boundaries.test.mjs` TAP output by running it after every task: rejected because it scans the entire repository, produces noisy pre-existing overages, and couples execution to a test file instead of a shared pure library module.
- Suppressing slow-file blocking only in `action.mjs` without updating `deliver.mjs` / `deliver-core.mjs`: rejected because `deliver-core.mjs` would still inject slow files into the delivery-review draft's `## Findings` and `offerSlow` would fail to auto-offer follow-ups for new or changed slow files.

### Not included

- Removing any of the three growth guards or raising existing limits in `tests/govkit/code-limits.txt`, `govkit/text-limits.txt`, or `govkit/start-limits.txt`.
- Splitting existing oversized modules or test files (covered by `split-oversized-bin-modules` and `split-oversized-test-files`).
- Editing kit-text cards, rules, records, or standards (no kit-text files are modified).

### Risks and assumptions

- Assumes: `tests/govkit/code-limits.txt` and `govkit/text-limits.txt` are optional in hosted projects that install govkit, so `limit-warnings.mjs` silently skips any check whose limit file is absent (checked: `text-size-core.mjs` treats missing lists as null and `code-limits.txt` exists only in this repo)
- Risk: `change/verification-hardening-and-research-citations` is open on a sibling branch and also edits `action.mjs`, `deliver.mjs`, `deliver-core.mjs`, and `loop.mjs` → keeping our edits to those shared files thin and localized minimizes merge conflicts; rebase before merge if it lands first.
- Risk: Relaxing `text-limits.mjs --check` on shrink could let limits drift above actual sizes if authors forget `--lower` → non-blocking warnings print on every task pass and `--check` run with the exact `--lower` command, while unapproved growth, missing entries, and stale entries still hard-fail.

### Execution exceptions

- task 6: (antigravity, gemini-4-neon, low) — final wording for documentation, AGENTS.md, and tests/TESTING.md per AGENTS.md

Workers: 0 executor, 5 strong-executor
- task 1: strong-executor — defines the shared pure warning, baseline comparison, and exact approval-partitioning contracts consumed across completion, delivery, loop, and structural tests
- task 2: strong-executor — updates text-size predicates, CLI exit-code handling, and real project-check assertion across four files while keeping stale entries blocking
- task 3: strong-executor — binds exact named file/card/start limits across plan approval, completion preflight/report/ask/merge, and Gate 7 seams
- task 4: strong-executor — removes slow-file blocking across six tightly coupled delivery, action, and fast/slow test files while preserving failure and hang stops
- task 5: strong-executor — integrates new I/O adapter with real multi-file Node reporter capture in `worktreeProof` and both loop and `Where: here` reporting paths
- Exception: task 6 on low.planner (antigravity, gemini-4-neon, low) — final wording for documentation, AGENTS.md, and tests/TESTING.md per AGENTS.md

### The ratings

- Risk: middle: Relaxes late hard-stops for kit-text shrink, plan-approved kit-text raises, and slow test files while preserving hard blocks on unapproved growth, test failures, and hangs
- Openness: low: Exact three guards, failure/warning modes, and post-proof execution warning behavior are settled by the item
- Reach: high: Touches core govkit library modules (action, complete, deliver, deliver-core, loop, loop-core, text-size-core), new shared warning modules, code-boundaries check, and kit-text R2 + review R9

After your yes: it is built and checked, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What the review found

A fresh reviewer reviewed this plan before you were asked. It raised 9 points; what was done about each is below, and the plan above is the plan as it now stands.

1. Found: Replace the pooled rendered-growth allowance with explicit approval of each named file, card and start stage at its old and new limits. Show and bind those values at plan approval, reject stale or mismatched authority, and test an unrelated stage raised within budget and a moved base.
   Corrected: Replaced pooled budget with exact projected file/card/start limit projection (projectedLimits), plan-approval display/binding, and exact name/from/to partitionLimitChanges with moved-base and stale-authority rejection.
2. Found: Apply the same approval partition to completion preflight, report, ask, final merge and attribution, and prove unrelated acceptance requirements still stop the merge.
   Corrected: Applied partitionLimitChanges across all complete.mjs seams (preflight, start, report, ask, onlyLimit, merge, attribution) and action.mjs Gate 7, with tests for mixed raises and ordinary acceptance gates.
3. Found: Change the real project-check assertion as well as CLI fixtures; prove a trimmed checkout passes without lowering while excess or missing entries fail.
   Corrected: Task 2.4 now updates tests/govkit/text-limits.test.mjs:16-19 project-check assertion to isWithinLimits and verifies trimmed checkout passes while over/missing/stale fail.
4. Found: Keep stale entries distinct from smaller text unless the owner explicitly expands scope; test that a deleted entry cannot silently keep a reusable limit.
   Corrected: Kept stale entries blocking in isWithinLimits (!over && !missing && !stale) so only under warns and deleted files cannot keep reusable limits; added explicit stale-failure test.
5. Found: Cover in-context task proofs as well as loop acceptance, with a test of each route and no duplicate proof run.
   Corrected: Task 5.5 and 5.6 now wire post-proof warnings into action.mjs for Where: here task proof filing without duplicating proof runs and test both loop and Where: here routes.
6. Found: Provide per-file timing for supported multi-file Node proofs or explicitly resolve the coverage gap before approval; test real proof capture, touched filtering and missing timing without attributing a whole run to one file.
   Corrected: worktreeProof now attaches govkit/examples/test-times.mjs alongside TAP stdout for simple node --test commands (single and multi-file) and returns null without false attribution when reporter output is absent.
7. Found: Define the structural diagnostic's baseline and supply it to the check; share checkCodeLines rather than just parsing and counting. Prove newly crossed files sort first while touched pre-existing overages still warn.
   Corrected: Task 1.2 shares checkCodeLines in code-boundaries.test.mjs with GOVKIT_CODE_BASELINE (supplied by deliver.mjs in Task 4.2) / git baseline, sorting newly-crossed files first while touched pre-existing overages still warn.
8. Found: Split the four-file CLI task and six-step, six-file delivery task for executor or assign justified strong workers. Use a difficulty-tier profile with reason for the documentation wording.
   Corrected: Assigned justified strong-executor to Tasks 2 and 4 (4+ files) and low.planner with reason to Task 6 (documentation wording).
9. Found: Add tests/TESTING.md to Parts affected, Documentation and a write boundary, replacing the obsolete slow-test settlement instruction. Keep the detailed size policy in one guide and link from AGENTS.md.
   Corrected: Added tests/TESTING.md to Parts affected, Documentation, and Task 6 (replacing lines 62-65 slow-test settlement); kept detailed size policy in govkit/docs/placement.md with link from AGENTS.md.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built next, then checked, and you are asked to accept it.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): it is built now, then checked, and you are asked to accept it.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped, and its plan and its review with it.

Say yes to approve and begin.
## What changed
first approval, on the plan as reviewed
