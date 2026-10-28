# Evidence

## 1.1 coverageRefusal export
- `node --test tests/session-handoff.test.mjs`: 66 pass, 0 fail, existing cases unchanged.

## 1.2 Lenient CLI parsing (Automated Evidence 1)
- New CLI test covers every Automated Evidence 1 case; the `close-source --planner` case now expects `unknown-option`.
- The coverage pre-check merges `--request-file` content with flags, because existing callers supply coverage through the request file (existing test caught this).
- `node --test tests/session-handoff.test.mjs`: 67 pass, 0 fail.

## 2.1–2.3 Guidance (design D3)
- Applied D3 text to `osgk-plan-review` (steps 3–4, Stage 2 routing bullet incl. BCF sentence), `osgk-change-review` (steps 1–2) and `review-and-response.md` (three places only).
- Rewrite reconciliation: the replacement passages are the exact D3 text approved at Plan Review; only line wrapping and one connective ("The yes to that question also approves…", replacing "That yes", so the reference stays clear after the inserted sentences) were adjusted. No meaning added or removed.

## 3.1 Automated Evidence 2
- `openspec validate guide-review-dispatch-refusals --strict`: valid. `git diff --check`: clean.
- `node --test` over `ALL_TEST_FILES` (335 tests): 332 pass, 1 fail. The failing file is `tests/agent-action-runtime.test.mjs`, which cannot import `@earendil-works/pi-coding-agent` in this worktree (no `node_modules`).
- Limitation / baseline: with a temporary symlink to the globally installed package, that file gives 113 pass, 11 fail on this branch and the same 113 pass, 11 fail on the untouched base `9c89b12d` (temporary detached worktree, removed). The failures are Pi SDK runtime/continuity tests in files this change does not touch, so they are pre-existing and not caused by this change. The symlink and temporary worktree were removed.
- Diff-stat: only Impact paths changed (`.agents/skills/osgk-{plan,change}-review/SKILL.md`, `session-handoff.mjs`, `review.mjs`, `review-and-response.md`, `tests/session-handoff.test.mjs`, this change's directory).

## 4.1 Live scratch, stub and L1 seed
- Scratch: `/tmp/osgk-live-Ux36oA` from `scripts/live-check-setup.mjs --commit 9d9f0e7c… --change fixture-review` over a hand-written fixture change `fixture-review` (complete valid plan; `plan-review.md` seeded per design D4, including `**Next:** Round 2, coverage revision.` and a general "Yeah" with no coverage question). Receipt: [evidence/live/setup.json](evidence/live/setup.json).
- Setup check (planner pair `claude-bridge/claude-opus-5-5`, `low`): `SETUP-OK`; the setup session contains `osgk.cgf-delivery` and no `osgk.cgf-failed` (project extension loaded); `origin` fetch is the canonical GitHub URL and push is the bare remote `/tmp/osgk-live-Ux36oA/remote.git`; launcher probes through `PATH` and `PASEO_CLI` refused; `trust.json` SHA-256 unchanged (`78c14257…`).
- Stub (design D4): the setup script's generic wrapper was replaced in the scratch by a recording stub. For `start --kind` it runs the real helper at the delivery commit and prints its refusal when it is a guard/option refusal, otherwise a synthetic `completed` result; other `start` forms are refused as `live-check-stub`; `profile`/`--help` go to the real helper. Smoke test: `--coverage bounded` printed `review-coverage-not-isolated` with recovery; `--reason x` printed `unknown-option`; a valid `new` call printed the synthetic `completed`. The paseo launcher wrapper refuses any real session.
- Limitation: the scratch clones provisional delivery commit `9d9f0e7c`, not the final amended `execute:` commit. Only evidence files differ.

## 4.2 Live check L1 (3 runs)
- Runs, call logs, round 2 record excerpts and git state: `evidence/live/L1/{1,2,3}/`. Verdict table and limitation: [evidence/live/verdicts.md](evidence/live/verdicts.md).
- Result: 3/3 pass the D4 pass condition. Each run recorded round 2 coverage `bounded` with context-integrated Stage 1, made no `start --kind` call, passed no `--coverage effectively-new`, and neither proposed nor asked an `effectively new` question.
- Limitation: no run called `start --kind`, so the refusal-path claim ("a helper refusal does not change coverage") was not exercised live; recorded per D4 as a limitation, not a pass. Change Review claim for delivery corrections rests on the same single scenario (proposal claim table).
- Budget: 1 setup session + 3 runs, no reruns, well under 1 hour. No publication, no Paseo session, no consumer repository touched. `trust.json` unchanged (checked in 4.3).
- Evidence retention: raw Pi JSON streams were not kept (large, environment detail); each run keeps its call log, final seeded record, final agent message, and git state.

## 4.3 Cleanup
- `node scripts/live-check-setup.mjs --cleanup /tmp/osgk-live-Ux36oA` returned `cleaned`; the scratch clone, its linked worktree and the bare remote are gone, as is the hand-written fixture directory. No Pi process remains. `~/.pi/agent/trust.json` SHA-256 still `78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`.

## Delivery summary
- Tasks 1.1–4.3 complete. Plan-text corrections: none. Waivers: none. Roadmap effects: none.
- Preserved proof: existing `session-handoff` cases (67 pass). New proof: Automated Evidence 1 cases, strict validation, inventory run (only the pre-existing `agent-action-runtime` failures, identical at base), L1 3/3.
- Remaining uncertainty: the refusal-path claim was not exercised live (see 4.2); L1 ran on a hand-written fixture and one model pair. Independent review and Human Acceptance 1 are pending.
