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

---

entry: 3
kind: evidence
record: plan-ledger
plan: upstream-limit-warnings
action: execute
route: delivered
date: 2026-12-19
session: 0ff1434e-4e12-4d48-8c7d-40067210126c
authority: none needed
base: 6b17c49c2
summary: Added the pure limit-warnings core, moved the code-boundaries line-limit check onto it with a baseline, and added its tests; the pinned command passes.
task: 1
outcome: done
worker: tasks-20261219040307 · claude-sonnet-5-5


## Done
- New `govkit/bin/lib/limit-warnings-core.mjs` (86 lines, imports only the pure `./test-times.mjs`): `parseCodeLimits`, `countLines`, `DEFAULT_CODE_LINE_LIMIT` (400), `checkCodeLines` ({newlyOver, grewOver, alreadyOver, stale, ordered}; no baseline means caps only, all in alreadyOver), `partitionLimitChanges` ({covered, uncovered} with reasons not approved / base moved / over the approved limit; non-raises ignored; null approval covers nothing), `extractProofFileTimes` (touched paths only; null for missing, unreadable or empty timing), `formatLimitWarnings`.
- `tests/govkit/code-boundaries.test.mjs`: the line-limit test now imports the core, reads the baseline from `GOVKIT_CODE_BASELINE` (JSON file of {path: lines}) or git merge-base with main (HEAD if no main) / `ls-tree`+`show`, falls back to caps-only without `.git`, and prints newly crossed, then grew, then already-over files.
- New `tests/govkit/limit-warnings.test.mjs`: 6 tests covering the core's behaviours listed in the task.

## Proof observed
- Command: node --test tests/govkit/limit-warnings.test.mjs tests/govkit/code-boundaries.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
Test shapes (argument objects, the `GOVKIT_CODE_BASELINE` JSON format, approval line shape {name, from, to}) were my choices, as the packet did not fix them. The red-then-green order was not run separately: the core and tests were written together; one test of mine had a wrong expected count that I corrected before the final green run.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The line-limits test only emits diagnostics (as before); it never fails. Against merge-base the worktree reports many already-over files, since limits in code-limits.txt are below current sizes on this branch's base.

---

entry: 4
kind: evidence
record: plan-ledger
plan: upstream-limit-warnings
action: execute
route: delivered
date: 2026-12-19
session: 0ff1434e-4e12-4d48-8c7d-40067210126c
authority: none needed
base: 6b17c49c2
summary: Task 2 done: text-limits --check now fails only on over, missing or stale; under only warns; --lower --check judges the post-lowering state.
task: 2
outcome: done
worker: tasks-20261219040430 · claude-sonnet-5-5


## Done
- `govkit/bin/lib/text-size-core.mjs`: added `isWithinLimits` and `hasShrinkWarnings`; kept `isClean`; `describe` marks under-limit lines "(warning, not blocking)" and says stale lines block.
- `govkit/bin/lib/text-size.mjs`: re-exports both.
- `govkit/bin/text-limits.mjs`: `--check` exits 1 unless `isWithinLimits(r)`; prints a non-blocking warning and exits 0 when only `under`; with `--lower --check` it judges `l.left` (over, missing) after lowering.
- `tests/govkit/text-limits.test.mjs`: project-check assertion uses `isWithinLimits`; unit assertions for the new predicates; the CLI test now checks over, missing and stale fail, under passes with a warning, `--lower --check` exits 0 and restores the list, and an over entry still fails after lowering. It was observed red first (missing export), then green.

## Proof observed
- Command: node --test tests/govkit/text-limits.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
no (the `under` wording keeps the existing "under its limit: name: size bytes, limit N" prefix so the existing assertion still matches).

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: upstream-limit-warnings
action: execute
route: delivered
date: 2026-12-19
session: 0ff1434e-4e12-4d48-8c7d-40067210126c
authority: none needed
base: 6b17c49c2
summary: Task 3: exact named kit-text limit changes are shown at plan approval and honoured at completion
task: 3
outcome: done
worker: tasks-20261219040552 · claude-sonnet-5-5


## Done
- `govkit/bin/lib/text-size.mjs`: `projectedLimits(repo, ref, rows)` copies the kit at `ref` into a temp folder, applies the plan's add/remove `Kit text proof` rows, measures every `file`, `card` and `start` entry before and after, and returns `{raised: [{name, from, to}], added: [{name, size}], removed: [{name, limit}]}` against the limit lists at `ref`.
- `govkit/bin/lib/plan-state.mjs`: `fillApproval` appends the exact projected raises/additions/removals (`from` -> `to`) to `## Shown to the owner` and records them as `kit text limit: <name> <from|new> -> <to> bytes` lines in `## Approved`. `approvedKitGrowth(repo, plan, ledgerEntries)` returns `{ownerWords, limits}` only from the latest approval entry that holds owner words and matches the current plan Meaning digest. Added `limitCoverage` and `limitsOf`.
- `govkit/bin/lib/complete.mjs`: coverage applied in preflight (`evaluateCompletionGates` / `textLimitRaiseRequested` and `onlyLimit`), `## Kit text limits` start display, `limit-raised` stop, report, completion body, and autoReport lines. Covered entries are attributed to plan-approval owner words and uncovered ones to completion `--owner` words.
- `govkit/bin/lib/action.mjs`: `hasGate7Veto` and `onlyLimitSimple` use `limitCoverage`, so covered raises give no Gate 7 limit veto while ordinary acceptance requirements still stop.
- `govkit/bin/lib/text-size-core.mjs`: exported existing `clean` and `findSpan` (no logic change) for `projectedLimits` reuse.
- `tests/govkit-slow/complete-merge.test.mjs`: four new `limit:` tests verified red then green (69/69 passing across `complete-merge.test.mjs`, `gates-core.test.mjs`, `advance.test.mjs`).

## Proof observed
- Command: node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit/gates-core.test.mjs tests/govkit/advance.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
- Exported existing `clean` and `findSpan` in `govkit/bin/lib/text-size-core.mjs` (already in `Parts affected` and Task 2's `Write:` list) so `projectedLimits` reuses them without duplication.
- Tests build the approval entry by hand rather than through `fillApproval`, because the test repository holds no full kit to project against. Removed lines are never treated as covered and still need completion owner words.

## Actions that needed a yes
none

## What could be improved
- Add a test for `projectedLimits` and `fillApproval` projection against a fixture holding a real kit copy, and show projected limits in `planShown` (`ask-composer.mjs`) before the owner's yes.

## Findings
- [note] Extra file: `govkit/bin/lib/text-size-core.mjs` was edited outside Task 3's Write (already in Parts affected and Task 2), only to export existing `clean` and `findSpan` for reuse.

---

entry: 6
kind: evidence
record: plan-ledger
plan: upstream-limit-warnings
action: execute
route: delivered
date: 2026-12-19
session: 0ff1434e-4e12-4d48-8c7d-40067210126c
authority: none needed
base: 6b17c49c2
summary: Slow new or changed test files now warn and are offered as one deduplicated follow-up, and no longer block delivery-review; the delivery-check snapshot gets GOVKIT_CODE_BASELINE.
task: 4
outcome: done
worker: tasks-20261219042142 · claude-sonnet-5-5


## Done
- 4.1 `govkit/bin/lib/test-times.mjs`: added `slowFollowUp(o, plan, limit)` returning summary/why/seen for any over-limit file (new, changed or old), with `seen` saying whether the change added, changed or did not touch it.
- 4.2 `govkit/bin/lib/deliver.mjs`: `openLines` is no longer populated (stays `[]`); `offerSlow` now offers one deduplicated follow-up for every file in `dc.over`; the project check now gets `GOVKIT_CODE_BASELINE`, a JSON file `{path: lines}` of line counts at `base` for the touched (added or changed) `.js`/`.mjs` files, next to `GOVKIT_TEST_TIMES`.
- 4.3 `govkit/bin/lib/deliver-core.mjs`: `fillDelivery` no longer writes slow-file lines into `## Findings`; they stay in the Mechanical check text.
- 4.4 `govkit/bin/lib/action.mjs`: removed the `slow-file` refusal on `passed` and the `findings` slow-line injection (normal and simple paths); dropped the unused imports.
- 4.5 `tests/govkit/delivery-results.test.mjs`: added a test that a slow new file shows in the check output with empty `openLines`, and that the follow-up wording differs by touched or old.
- 4.6 `tests/govkit-slow/deliver-times.test.mjs`: rewrote the slow-file tests. A new or changed slow file now takes `passed` on the normal and simple paths with one follow-up, offered once. A failing project check still fails and `passed` is refused. Run red before the code change (5 failures), green after.

## Proof observed
- Command: node --test tests/govkit/test-times.test.mjs tests/govkit/delivery-results.test.mjs tests/govkit-slow/deliver-times.test.mjs
- Expected: passes with 0 failures.

Observed: 54 passed, 0 failed. `tests/govkit/code-boundaries.test.mjs` (not part of the proof) also passes, with warnings only.

## Differs from the task
No. One test uses route `passed` where a draft once used `findings`: `findings` now correctly needs a real open finding. A hang is covered by the existing `timing: a covered allowance cannot excuse a check stopped at its ceiling` test; the new failure test covers a failing check.

## Actions that needed a yes
none

## What could be improved
- `deliverCheck` still takes a `today` argument that nothing in it uses now, and `openLines`/`unsettled`/`slowLine`/`permissionOf` in `test-times.mjs` have no production caller left (only tests): remove them and the saved `openLines` field in a later cleanup, with the owner's yes on the requirement. deliver.mjs and test-times.mjs also grew past their code-limits.txt lines (warning only).

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: upstream-limit-warnings
action: execute
route: delivered
date: 2026-12-19
session: 0ff1434e-4e12-4d48-8c7d-40067210126c
authority: none needed
base: 6b17c49c2
summary: Passing loop tasks and the in-context delivered route now print non-blocking limit warnings (newly over code files, kit text over/under/missing/stale, touched slow test files from real per-file timings); two new tests were red without the wiring and green with it.
task: 5
outcome: done
worker: tasks-20261219042538 · claude-sonnet-5-5


## Done
- 5.1 `govkit/bin/lib/limit-warnings.mjs` (new): `collectPostProofWarnings(repo, {changed, baseline, proof, config})` returns the warning lines (header first) or `[]`. It reads the touched `govkit/bin/**/*.mjs` files against `tests/govkit/code-limits.txt` and the baseline line counts (a ref, a Map or an object), and the touched kit-text files against `govkit/text-limits.txt` (over, under, missing, stale), via `measure`/`readList`/`compare`. It reads the per-file proof timings of touched or verified files against `config.times.fileLimit` only when `perFileApplies(level)` holds. Each part is read apart and skipped cleanly when its limit file or timing is absent. The decisions stay in the existing `limit-warnings-core.mjs`.
- 5.2 `govkit/bin/lib/deliver.mjs`: `worktreeProof` now gives each command a temporary `GOVKIT_TEST_TIMES` file (one per command, cleaned in `finally`). New exported `withTimesReporter` adds `--test-reporter=tap` to stdout plus `govkit/examples/test-times.mjs` for a simple `node --test ...` command that has no `--test-reporter` and no shell syntax. `worktreeProof` returns `times` (`{total: null, files}`, or `null` when no reporter JSON was written, so whole-run time is never given to a file). `refreshStaleProofs` now keeps each refreshed proof's `times` in its result rows.
- 5.3 `govkit/bin/lib/loop-core.mjs`: `accept` calls `loop.policy?.postProofWarnings(loop, rec, {changed, proof})` (a throw gives no warnings, never a block), attaches `warnings` to the accepted result and `at.warnings` to the attempt when non-empty; `runLoop` prints each warning line right after the task-passed line.
- 5.4 `govkit/bin/lib/loop.mjs`: `executionPolicy.postProofWarnings` wires `collectPostProofWarnings` (baseline `HEAD`, config read at `trustRef`).
- 5.5 `govkit/bin/lib/action.mjs`: on the `execute delivered` route with `Where: here` tasks, the warnings are collected from the dirty tree and from the times of the proofs `refreshStaleProofs` already runs for the route (nothing runs twice), and appended to the route output; a failure to collect gives none.
- 5.6 `tests/govkit/loop.test.mjs`: three new tests. (a) a loop task passes with a newly over code file, kit text over and under, and only the touched slow test file timed from a real two-file `node --test` run (the untouched slow file is not named; the attempt record keeps the warnings). (b) `worktreeProof` gives `times: null` for a command with no reporter, and `total: null` with a per-file row for a timed one. (c) the real `execute delivered` route with a worker task and a `Where: here` task prints the code and timing warnings, still reaches `next: delivery-review`, and the counted proof file ran exactly once.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs
- Expected: passes with 0 failures.

Observed: 86 tests, 86 passed, 0 failed. Red-then-green: with the `postProofWarnings` policy key renamed the loop test failed; with the route's `lines.push(...postWarnings)` removed the in-context test failed; both pass restored.

## Differs from the task
- The in-context (`Where: here`) route has no proof of its own to time, since the planner runs that proof by hand; its timings come from the earlier worker tasks' proofs that `refreshStaleProofs` already runs at `execute delivered`, so the in-context test uses a worker task plus a `Where: here` task.
- The kit-text over/under check is tested on the loop route only (the in-context fixture does not copy the kit); both routes call the same `collectPostProofWarnings`.
- The tests clear `NODE_TEST_CONTEXT` around the real proof runs, since a nested `node --test` is otherwise skipped as recursive; they sleep 1.3 s of real time because `check.file_limit` must be a whole number of seconds.
- Test imports were widened in `tests/govkit/loop.test.mjs` (`fixtures.mjs`, `flow.mjs`, `records.mjs`, `start`), all in the Write file.

## Actions that needed a yes
none

## What could be improved
- `govkit/bin/lib/action.mjs`, `deliver.mjs`, `loop.mjs` and `loop-core.mjs` are over their ratcheted lines in `tests/govkit/code-limits.txt` (they warn only); the new wiring adds a few lines to each. A tidy extraction of the `execute delivered` refresh block in `action.mjs` would help.

## Findings
- [note] Files other than the Write list were already modified in the worktree by other tasks (`deliver.mjs`, `action.mjs`); only the task 5 hunks were added to them.
- [note] The kit-text check runs `measure` (renders every card), about a second, but only when a touched path is kit text.

---

entry: 8
kind: evidence
record: plan-ledger
plan: upstream-limit-warnings
action: execute
route: delivered
date: 2026-12-19
session: 0ff1434e-4e12-4d48-8c7d-40067210126c
authority: none needed
base: 6b17c49c2
summary: updated size-limit and slow-test documentation in placement.md, AGENTS.md, and tests/TESTING.md
task: 6
outcome: done
worker: tasks-20261219043220 · gemini-4-neon

## Done
- `govkit/docs/placement.md` (reader: whoever edits kit text; point: single maintained source for size-limit policy): updated "The size limits" to state that `node govkit/bin/text-limits.mjs --check` fails on over/missing/stale entries and warns without failing on under-limit entries (suggesting `--lower`), and that exact named raises or new lines approved at plan approval merge without a second completion stop while unplanned raises, raises above the approved size, and removed lines still ask at completion.
- `AGENTS.md` (reader: agents working in this repository; point: point to the single source for size-limit policy): shortened the `govkit/text-limits.txt` bullet under "Editing the kit" to point to `govkit/docs/placement.md` ("The size limits") instead of repeating the policy.
- `tests/TESTING.md` (reader: contributors and agents running or changing tests in this repository; point: current slow-test limit handling): replaced the obsolete "Limits list" settlement instruction (lines 62–65) with the non-blocking execution warning and delivery-review auto-offered follow-up behavior for every file over the limit (new, changed, or old).

## Proof observed
- Command: node govkit/bin/text-limits.mjs --check
- Expected: exits 0 and all three documents accurately match implemented R2 and R9 behavior without duplicating policy.
- Observed: exited 0 with all kit text entries within their limits; checked `govkit/docs/placement.md`, `AGENTS.md`, and `tests/TESTING.md` against `govkit/bin/text-limits.mjs`, `govkit/bin/lib/complete.mjs`, and `govkit/bin/lib/deliver.mjs`.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none
