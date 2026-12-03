# Tasks · change testing-standard

## Tests

Read with rule `verification.testing-standard` (this repository is at Growing, `docs/testing.md`).

- **Claim tests** (task 1.1, before the readiness code in task 1.2): in `.openspec-kit/bin/check-actions.mjs` group 20 (plan-readiness), beside the Execution direction cases. Medium: each builds a temporary repository with `scratchChange`.
  - A plan whose `tasks.md` has no `## Tests` section is refused with the one exact line of task 1.2.
  - A plan whose `## Tests` section is empty (the next heading follows it) is refused with the same line.
  - A plan whose section reads "None: <reason>" is ready.
  - A plan with a filled section is ready (the default fixture `TASKS_OK`, which gains a section).
- **Unit tests:** none expected; the readiness change is one condition in an existing check. If the executor adds a helper, its small test is the executor's.
- **Card text:** no new test. `check-framework.mjs` (placement tables, card weight, render) already covers the rule, the hooks and their trace rows.
- **Selection:** `node .openspec-kit/bin/check-all.mjs --changed` selects the checkers for each task's files.
- **Owner decisions:**
  - Raise the card-weight limits of the reference small change, measured with the drafts on 2026-12-03 at 486,049 bytes designed (limit 485,000) and 662,774 in full (limit 662,000). Proposed: 487,000 and 664,000 (Edit 10). Re-measured after the final wording in a trial apply (`node .openspec-kit/bin/render.mjs --sizes`): 486,158 designed and 662,883 in full, within the proposed limits.
  - No large test. No other limit or budget is raised.
- **Run budget:** about 5 minutes per `check-all --changed` run (check-actions about 170 s, check-framework about 35 s, plus the other selected checkers), three runs: estimated total 15 minutes.

## 1. Plan readiness checks the Tests section

- [ ] 1.1 Write the claim tests. In `.openspec-kit/bin/check-actions.mjs`, add a `## Tests` section with text to `TASKS_OK` (line 160) and, in group 20 after the Execution direction cases (about line 1821), the four cases the Tests section above lists: "absent" and "empty" each expect exactly the line `check 3: tasks.md has no "## Tests" section with text; name the tests that guard the design's claims, with their sizes and tasks, and anything that needs the owner's decision, or write "None" with the reason`; "None: no test changes" and the default fixture expect ready. Run `node .openspec-kit/bin/check-actions.mjs 20` on the current readiness code and record the failing output in this task's evidence entry before task 1.2 starts. Proof: the run shows exactly the "absent" and "empty" cases failing and every other case of group 20 passing; the output is in the evidence entry, done item 1. Depends on: none.
- [ ] 1.2 Make readiness refuse a plan with no Tests section. In `.openspec-kit/bin/lib/readiness.mjs`, check 3 (about line 134), push the exact line of task 1.1 when `tasks.md` exists and has no level-2 `## Tests` heading (case-insensitive, as `hasDirectionSection` reads its heading) followed by a non-blank line before the next heading of level 1 or 2. Then run `node .openspec-kit/bin/check-all.mjs --changed`, and where a fixture of another checker runs plan readiness on a plan with no Tests section (candidates: `check-actions.mjs` near lines 1834–1838, 2030–2056 and 2200; `check-interface.mjs` line 309; `check-session.mjs` line 1574; `check-execute.mjs` line 193; `tests/cutover-swap.test.mjs`), add `## Tests\n\nNone: fixture.\n` to that fixture's plan, changing nothing else. Proof: `node .openspec-kit/bin/check-actions.mjs 20` passes every case, and `node .openspec-kit/bin/check-all.mjs --changed` reports no problem, done item 1. Depends on: 1.1.

## 2. The rule, the card hooks and the guide

- [ ] 2.1 Apply the final wording. Run `./osgk apply-edits testing-standard`; it applies `drafts/framework-edits.md` (Edits 1 to 10: the rule `verification.testing-standard` in `.openspec-kit/framework.md`, the hooks on `change.write`, `review.planning` and `review.delivery`, `docs/testing.md`, `docs/documentation-map.md`, `.openspec-kit/trace/table/rules.md`, `.openspec-kit/trace/table/actions.md` and `.openspec-kit/docs/card-weight.md`). Apply the draft as written; a draft that does not apply stops the task. Proof: `apply-edits` reports every edit applied and `node .openspec-kit/bin/check-all.mjs --changed` reports no problem (check-framework with no FAIL line), done item 1. Depends on: 1.2.
- [ ] 2.2 Check the rule as installed. Run `./osgk rule verification.testing-standard` and `./osgk change.write --part 1` in the worktree. Proof: the rule prints whole with its three levels, and the `write-plan` step shows the Tests item and readiness check (3) with the Tests section, done item 1. Depends on: 2.1.

## 3. Live check

- [ ] 3.1 On the owner's yes at the time, with the count, model and cost cap stated: one fresh session on `claude-bridge/claude-sonnet-5-5` (medium), capped at $5, given only the installed rule (printed with `./osgk rule verification.testing-standard`) and the proposal and design of a small sample bug-fix change kept in `evidence/live-check/`, writes that plan's `## Tests` section. Record the section and the session's cost in `evidence/live-check.md`. Proof: the section names the fix's test with its size, in its own task before the code and shown failing on the old code; it lists no unit tests before the code; it says "None" for owner decisions; done item 1. Depends on: 2.1.

## 4. Follow-ups and the owner's acceptance

- [ ] 4.1 Add the follow-ups the design names, each `unconfirmed`, with `osgk follow-up add`: for idea coding-and-testing-standards, this repository's three practices not yet met (Start 7, the lowest runtime; Growing 2, selection proven on a sample of real changes; Growing 3, changed lines no test runs); and the dagster-etl item (repoint its links to the rule, retire "Ahead of the Kit until K11") for the owner's another-repository decision. Then check whether the kit covers two dagster-etl kit improvements that are not about testing (design, non-goals): K9, "a correction executor's return packet takes its review baseline from the last review checkpoint, not from its own session's start", and K10, "the practice archive and change.complete skip ignored, untracked files in a change folder (`__pycache__/`, `*.log`) or name them in a clear refusal, instead of failing setup"; search `.openspec-kit/framework.md` and `.openspec-kit/bin/` for each, record the passage or code that covers it, or add an `unconfirmed` follow-up for idea action-framework for each gap, and write the result in this task's evidence entry. Proof: `osgk follow-up list` shows the four follow-ups and any K9 or K10 gap, and the evidence entry names what covers each of K9 and K10 or the gap's follow-up, done item 1. Depends on: 2.1.
- [ ] 4.2 The owner reads the installed rule and this repository's level in `docs/testing.md`. Proof: the owner's acceptance entry. Owner observes: done item 1: the standard reads as policy for the people who oversee tests and as guidance an agent can follow, with three levels, their entry criteria and reasons. Depends on: 2.2, 3.1.
