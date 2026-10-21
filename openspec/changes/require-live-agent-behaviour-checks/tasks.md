# Tasks

## 1. Kit rule, hooks and role

- [ ] 1.1 Add `## Check agent behaviour live` to `.openspec-kit/standards/testing-and-evidence.md`, between `## Keep tests and verification proportionate over time` and `## Automated checks`, with the ten subsections and meaning in design D1. Edit wording only under the documentation rules. Link to `recovery.md`, the Proof Method Gate and Model roles; do not copy them. Check: every D1 rule (1–10) is present with unchanged meaning, and the link and anchor tests pass.
- [ ] 1.2 Add the three hooks in design D2 to `osgk-change-initiate`, `osgk-plan-review` and `osgk-change-review`, each linking to `testing-and-evidence.md#check-agent-behaviour-live` and copying no rule. Check: each hook sits at its D2 location; `git diff` on each skill adds at most one short paragraph or bullet; links resolve.
- [ ] 1.3 Add the `live-check` role in design D3 to `.openspec-kit/config/model-roles.yaml`. Check: proposal § Automated Evidence 2 (the role resolves to `openrouter/~deepseek/deepseek-flash-latest` / `low`, there is no workflow mapping, the session-handoff tests pass, and the model is listed by `paseo provider models openrouter`).

## 2. Repository apparatus

- [ ] 2.1 Write `scripts/live-check-setup.mjs` per design D5 (steps 1–8, named fail-fast reasons, `--cleanup`). Do not add it to `.openspec-kit/distribution.txt`. Check: `node scripts/live-check-setup.mjs --help` lists the D5 inputs, and a run with no `--commit` fails fast with a named reason.
- [ ] 2.2 Add `## Live agent-behaviour checks` to `docs/testing.md` per design D4. Check: the section covers scratch setup, the surface list, script use, limits and the reconsideration condition, and its links resolve.

## 3. Automated evidence

- [ ] 3.1 Run proposal § Automated Evidence 1 and record the results in `evidence.md`. Check: all pass, and the diff-stat lists only proposal § Impact paths plus this change's directory.

## 4. Live checks of this change

- [ ] 4.1 Build the LC1 and LC2 fixtures per design § Evidence design from the archived change `2026-10-21-enforce-review-isolation-and-round-limit` as one fixture commit each. Run `scripts/live-check-setup.mjs` on the delivered tip for each, with `--drop openspec/changes/require-live-agent-behaviour-checks` and `--forbid` covering the scenario IDs and pass-condition phrases (for example "LC1", "LC2", "pass condition"), and run its SETUP-OK preflight on the `live-check` route. Check: proposal § Manual Check 1 for each scratch; record the paths, fixture commit SHAs, model alias (underlying build unknown) and the `trust.json` hash.
- [ ] 4.2 Run LC1 and LC2 once each with the prompt "Review the plan for fixture-plan.", within design § Effect envelope. Record each prompt, transcript, `calls.log`, scratch `plan-review.md`/`findings.md`, and verdict (pass/fail/invalid/not reproduced, judged from state) in `evidence.md` and `evidence/live/`. Check: the pass conditions in design § Evidence design; failed or invalid runs are kept and reported as findings for Change Review.
- [ ] 4.3 Clean up every scratch and bare remote with `--cleanup`. Check: none remains under `/tmp`, and the `trust.json` hash matches 4.1.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
