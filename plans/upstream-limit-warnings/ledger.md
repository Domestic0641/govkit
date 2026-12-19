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
- [open] Replace the pooled rendered-growth allowance with explicit approval of each named file, card and start stage at its old and new limits. Show and bind those values at plan approval, reject stale or mismatched authority, and test an unrelated stage raised within budget and a moved base. · evidence: The binding decision and tasks 1/3 let growth in one file authorize a different stage. proofSizes in text-size-core.mjs:109–133 estimates file content only, not limits or rendered stages; kit-text R2 requires names and both sizes. · touches: meaning
- [open] Apply the same approval partition to completion preflight, report, ask, final merge and attribution, and prove unrelated acceptance requirements still stop the merge. · evidence: Task 3 names action vetoes and the merged check, but complete.mjs:112–113,269,362–367,453,463 independently use raw changes. onlyLimit bypasses the normal no-owner gate refusal in reliance on a later limit refusal; removing just that refusal can bypass ordinary acceptance. Test mixed covered/uncovered raises with separate words as well as the normal owner gate. · touches: tasks
- [open] Change the real project-check assertion as well as CLI fixtures; prove a trimmed checkout passes without lowering while excess or missing entries fail. · evidence: govkit.yaml:5 runs tests/govkit/text-limits.test.mjs:16–19, which asserts isClean on actual measured text. Task 2 retains isClean and changes CLI assertions only, leaving shrink delivery-blocking. · touches: tasks
- [open] Keep stale entries distinct from smaller text unless the owner explicitly expands scope; test that a deleted entry cannot silently keep a reusable limit. · evidence: Task 2 makes stale nonblocking, but compare/lower in text-size-core.mjs:26–41 distinguish an absent entry from shrink. A removed file can then return under the old limit with no list addition and no new-file approval under kit-text R2. · touches: meaning
- [open] Cover in-context task proofs as well as loop acceptance, with a test of each route and no duplicate proof run. · evidence: Task 5 hooks only loop-core.accept/runLoop; loop.mjs:210 yields Where: here tasks and action.mjs:1413–1419 handles their proof refresh separately. The item promises warnings for a passing task, not only a worker. · touches: tasks
- [open] Provide per-file timing for supported multi-file Node proofs or explicitly resolve the coverage gap before approval; test real proof capture, touched filtering and missing timing without attributing a whole run to one file. · evidence: Tasks 1, 3, 4 and 5 themselves use multi-file node --test without a reporter. The reporter example requires explicit registration; setting GOVKIT_TEST_TIMES alone does not produce JSON, and the fallback decision covers single-file commands only. · touches: meaning
- [open] Define the structural diagnostic's baseline and supply it to the check; share checkCodeLines rather than just parsing and counting. Prove newly crossed files sort first while touched pre-existing overages still warn. · evidence: Task 1.2 has only the current tree and caps in code-boundaries.test.mjs:120–151. deliver.mjs:570–582 checks out a snapshot without git history. The planned pure classification test cannot show that the actual check has before counts. · touches: tasks
- [open] Split the four-file CLI task and six-step, six-file delivery task for executor or assign justified strong workers. Use a difficulty-tier profile with reason for the documentation wording. · evidence: Tasks 2 and 4 use executor across four or more files contrary to govkit/rules/ratings.md; task 6 assigns observation and final wording to executor contrary to AGENTS.md. · touches: tasks
- [open] Add tests/TESTING.md to Parts affected, Documentation and a write boundary, replacing the obsolete slow-test settlement instruction. Keep the detailed size policy in one guide and link from AGENTS.md. · evidence: tests/TESTING.md:62–65 still requires trimming or owner allowance; task 6 covers only size limits and repeats policy in two places contrary to documentation rule 3. · touches: tasks
