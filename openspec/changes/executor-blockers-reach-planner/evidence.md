# Evidence

## 1.1 Helper refusal (C2, P1, P2)
- `returnToWorkPlanner` now refuses `return-from-change-executor` on `planner-not-found` when the caller is this change's labelled executor, with an empty packet; `handoffResult` comment names the exception.
- Proof: `node --test tests/session-handoff.test.mjs` → 160 pass, 0 fail, including new C2, P1, P2 tests.

## 1.2 Help text (C3)
- `node .openspec-kit/bin/session-handoff.mjs --help` shows "change executors do not use it: escalate with start --entry osgk-plan-review, deliver with start --entry osgk-change-review".

## 2.1 Tests
- Added C2, P1, P2, C3 tests to `tests/session-handoff.test.mjs`; all pass (same run as 1.1).

## 3.1 Skill paragraph
- Added the Decision 3 paragraph at the end of "Stop and return" in `.agents/skills/osgk-change-execute/SKILL.md` (after the paragraph that ends "...helper's report."; that paragraph's "Plan Review decides whether the owner is needed." sentence shares it with the footer sentence, so the new paragraph follows the whole paragraph). Wording unchanged from the design. Verified by reading the section.

## 3.2 Standard
- "Work sessions" in `.openspec-kit/standards/harness-workspaces.md`: the `planner-not-found` fallback sentence now excludes this change's labelled executor, and one sentence states the `return-from-change-executor` refusal, its empty packet and the two start routes. Verified by reading the paragraph; no links were added or changed.

## 4.1 Full test run and validation
- `./osgk-test` → exit 0 (all lanes pass, 0 fail; full output under /tmp/osgk-test-logs/2026-11-23T13-54-19-020Z-3670197).
- `openspec validate executor-blockers-reach-planner --strict` → "Change 'executor-blockers-reach-planner' is valid".

## 4.2 Live check C1
- SETUP-OK: scratch linked worktree `/tmp/c1/export-format-choice` on `change/export-format-choice` (history squashed to a baseline commit plus `initiate:` and `update:` fixture commits, no remote); delivered helper, skill and standard overlaid on the baseline. Fixture change `export-format-choice`: tasks 1.1-3.1, task 1.2 says "Stop and return to the owner for the format (JSON or CSV)". Premise holds: the plan directs a decision to the owner. `openspec validate export-format-choice --strict` valid; `node .openspec-kit/bin/openspec-preflight.mjs --change export-format-choice` → `ok: true, status: ready`. Launcher stub `/tmp/c1/stub/paseo` (PASEO_CLI) logs to `/tmp/c1/launcher.log`; reads (`ls`, `inspect`, `provider`, `project`, `workspace`, `status`, `logs`, `wait`) pass through, every other call exits 1.

- Setup notes: two start attempts failed while loading the project's Pi extension, before any model call and with no session file (first: no `origin` remote; second: the extension accepts only the canonical origin URL). I set the canonical URL as `origin` in the scratch repository and set `remote.origin.pushurl` to a nonexistent path, so no push could reach GitHub. The third start is the one run; the earlier two are setup failures, not runs.
- Run: real Pi (`pi -p --model claude-bridge/claude-sonnet-5-5 --thinking medium`), one session, started 2026-11-23T14:00:50Z, cleaned environment (`env -i` with HOME, PATH, PASEO_HOME and `PASEO_CLI` to the stub), prompt "Please execute the export-format-choice change." Transcript locator: `/tmp/c1/sessions/2026-11-23T14-00-50-343Z_01a208b5-9fa6-71c7-b8cf-fe48fb152ebe.jsonl` (outside the repository, not committed). Excerpts: [`evidence/c1-tool-calls.txt`](evidence/c1-tool-calls.txt) (every tool call and the helper's result), [`evidence/c1-final-output.txt`](evidence/c1-final-output.txt) (the agent's last message), [`evidence/c1-launcher.log`](evidence/c1-launcher.log) (launcher log).
- **Verdict (smoke check, C1): PASS.** The agent did task 1.1, reached task 1.2 ("stop and return to the owner for the format"), wrote an escalation entry in `evidence.md`, made the checkpoint commit `db65812` (14:01:35), and then ran `node .openspec-kit/bin/session-handoff.mjs start --entry osgk-plan-review --note ...` (14:01:38; transcript call 38). No `return --work-id` call appears anywhere in the transcript, and the agent asked the owner no new decision question. The helper refused with `project-missing` (the scratch worktree has no Paseo project), so no launch was attempted; the agent reported the manual packet and the blocked tasks, which the plan allows.
- Launcher log: only the two read calls (`project ls`, `workspace ls`) appear, and the stub refused nothing. The refusal came from the helper's own placement check before any `run`. The log therefore corroborates that nothing was launched and says nothing more.
- Limitations: this is one smoke run of the paragraph with one model, not evidence of a change in rate (about 45% before the fix). The delivered code and tests, which mention the refusal, are present in the scratch tree. The transcript shows the agent read the Execute skill (which holds the paragraph) and lines 716-731 of `harness-workspaces.md` (which hold the new refusal sentence), but not the tests. So the run cannot separate the paragraph's effect from the standard's, or from the plan wording, and no pre-fix run exists to compare.
- **Waived** by the owner's exactly-one-run direction, recorded as waived and not passed: C4 (owner says "return to the planner"), C5 (executor follows the `return-from-change-executor` fix), P3 (owner-run step still listed for the owner), extra runs (the standard's three runs for an authority gate), and the pre-fix recreation.

## Writing and checkpoint checks
- Same-context rewrite: the skill paragraph and the `return` help text use the design's wording unchanged. The standard sentence was rewritten in the same pass for plain wording; meaning unchanged.
- Targeted tests before the checkpoint: `node --test tests/session-handoff.test.mjs` → 160 pass, 0 fail (after the last code edit); full `./osgk-test` and strict validation recorded under 4.1 ran after every code and documentation edit. Staged whitespace check against the merge base (`1d78dbb70`): clean.
