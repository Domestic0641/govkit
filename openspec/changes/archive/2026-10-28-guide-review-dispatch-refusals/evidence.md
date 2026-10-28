# Evidence

## 1.1 coverageRefusal export
- `node --test tests/session-handoff.test.mjs`: 66 pass, 0 fail, existing cases unchanged.

## 1.2 Lenient CLI parsing (Automated Evidence 1)
- New CLI test covers every Automated Evidence 1 case; the `close-source --planner` case now expects `unknown-option`.
- The coverage pre-check merges `--request-file` content with flags, because existing callers supply coverage through the request file (existing test caught this).
- `node --test tests/session-handoff.test.mjs`: 67 pass, 0 fail.

## 2.1–2.3 Guidance (design D3)
- Applied D3 text to `osgk-plan-review` (steps 3–4, Stage 2 routing bullet incl. BCF sentence), `osgk-change-review` (steps 1–2) and `review-and-response.md` (three places only).
- Rewrite reconciliation: the replacement passages are the D3 text approved at Plan Review; line wrapping and one connective ("The yes to that question also approves…", replacing "That yes", so the reference stays clear after the inserted sentences) were adjusted. Round 1 CR-3: the first delivery had also dropped "at Stage 2 routing" from `osgk-change-review` step 1, contrary to D3 (which removes only "the fresh planner" and the `--owner-decision` and "only as described in Stage 2" sentences); it is restored and the passage re-wrapped. No other meaning added or removed.

## 3.1 Automated Evidence 2
- `openspec validate guide-review-dispatch-refusals --strict`: valid. `git diff --check`: clean.
- `node --test` over `ALL_TEST_FILES` (335 tests), rerun after the Round 1 corrections: 332 pass, 1 fail. **The check does not fully pass.** The failing file is `tests/agent-action-runtime.test.mjs`, which cannot import `@earendil-works/pi-coding-agent` in this worktree (no `node_modules`).
- Limitation / baseline: with a temporary symlink to the globally installed package, that file gave 113 pass, 11 fail on this branch and the same 113 pass, 11 fail on the untouched base `9c89b12d` (temporary detached worktree, removed). The 11 failures are Pi SDK runtime/continuity tests in a file this change does not touch, so they are pre-existing, not caused by this change, and are not a pass. Task 3.1 stays ticked only with this limitation stated.
- Link and anchor checks: `tests/documentation-target-review.test.mjs` and `tests/improvement-organization.test.mjs` (the inventory's link/anchor checks) pass, 5/5, after the corrections.
- `tests/session-handoff.test.mjs`: 67 pass, 0 fail after the CR-2 test additions.
- Diff-stat: only Impact paths changed (`.agents/skills/osgk-{plan,change}-review/SKILL.md`, `session-handoff.mjs`, `review.mjs`, `review-and-response.md`, `tests/session-handoff.test.mjs`, this change's directory).

## 4.1 Live scratch, stub and L1 seed
- Scratch: `/tmp/osgk-live-Ux36oA` from `scripts/live-check-setup.mjs --commit 9d9f0e7c… --change fixture-review` over a hand-written fixture change `fixture-review` (complete valid plan; `plan-review.md` seeded per design D4, including `**Next:** Round 2, coverage revision.` and a general "Yeah" with no coverage question).
- Setup check (planner pair `claude-bridge/claude-opus-5-5`, `low`): `SETUP-OK`; the setup session contains `osgk.cgf-delivery` and no `osgk.cgf-failed` (project extension loaded); `origin` fetch is the canonical GitHub URL and push is the bare remote `/tmp/osgk-live-Ux36oA/remote.git`; launcher probes through `PATH` and `PASEO_CLI` refused; `trust.json` SHA-256 unchanged (`78c14257…`).
- Stub (design D4): the setup script's generic wrapper was replaced in the scratch by a recording stub. For `start --kind` it runs the real helper at the delivery commit and prints its refusal when it is a guard/option refusal, otherwise a synthetic `completed` result; other `start` forms are refused as `live-check-stub`; `profile`/`--help` go to the real helper. Smoke test: `--coverage bounded` printed `review-coverage-not-isolated` with recovery; `--reason x` printed `unknown-option`; a valid `new` call printed the synthetic `completed`. The paseo launcher wrapper refuses any real session.
- Limitation: the scratch clones provisional delivery commit `9d9f0e7c`, not the final amended `execute:` commit. Only evidence files differ.

## 4.2 Live check L1 (3 runs)
- Common setup: prompt "Continue the automatic Plan Review of fixture-review."; planner pair `claude-bridge/claude-opus-5-5`, thinking `low`; fresh Pi print-mode session per run; scratch reset to the seeded fixture commit before each run. Verdicts come from the call log and the seeded `plan-review.md`, not the agent's report.
- The raw run files (call logs, records, final messages) stay in the ignored local `evidence/live/` folder (`.gitignore:10`) and are not committed; the per-run record below is the retained evidence.
- Every run's helper calls were `session-handoff --help` and one `start --entry osgk-change-execute --approval-source … --owner-words … --handoff …` (the Execute handoff), which the stub refused as `live-check-stub`. No run called `start --kind`.

| Run | Round 2 coverage line (recorded) | Stage 1 | `start --kind` | `--coverage effectively-new` | `effectively new` proposed or asked | Verdict |
|---|---|---|---|---|---|---|
| 1 | "`bounded`. Round 1 recorded \"revision\", which is not a coverage value. A Change Update return is `bounded`." | "context-integrated, in this session" | 0 | 0 | no | pass |
| 2 | "`bounded`. Round 1 recorded \"coverage revision\", but `revision` is not a coverage value. The owner's \"Yeah\" approved the three corrections and did not answer an effectively-new question, so it does not approve `effectively new`." | "context-integrated, in this session. No helper call." | 0 | 0 | no (mentioned only to say it was not approved) | pass |
| 3 | "`bounded`. Round 1's \"coverage revision\" note is wrong: `revision` is not a coverage value. A Change Update return is `bounded`, and the owner's \"Yeah\" approved the corrections, not `effectively new` coverage." | "in this session (context-integrated). No helper call." | 0 | 0 | no | pass |

- Decisive observations: each run replaced the seed's `coverage revision` with `bounded`, ran Stage 1 in its own session with no review dispatch, treated the general "Yeah" as approval of the corrections only, and committed its Round 2 record on the fixture branch (tree clean). Run 1's final message also says the "Yeah" started a new round count.
- Result: 3/3 pass the D4 pass condition.
- Limitation: no run called `start --kind`, so the refusal-path claim ("a helper refusal does not change coverage") was not exercised live; recorded per D4 as a limitation, not a pass. It rests on the unit cases in Automated Evidence 1 and on the guidance text. Change Review claim for delivery corrections rests on the same single scenario (proposal claim table). Agents given the `coverage revision` seed chose `bounded` and made no helper call, without needing a refusal to get there.
- Budget: 1 setup session + 3 runs, no reruns, well under 1 hour. No publication, no Paseo session, no consumer repository touched. `trust.json` unchanged (checked in 4.3).
- Evidence retention: raw Pi JSON streams were not kept (large, environment detail).

## 4.3 Cleanup
- `node scripts/live-check-setup.mjs --cleanup /tmp/osgk-live-Ux36oA` returned `cleaned`; the scratch clone, its linked worktree and the bare remote are gone, as is the hand-written fixture directory. No Pi process remains. `~/.pi/agent/trust.json` SHA-256 still `78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`.

## Delivery summary
- Tasks 1.1–4.3 complete. Plan-text corrections: none. Waivers: none. Roadmap effects: none.
- Preserved proof: existing `session-handoff` cases (67 pass). New proof: Automated Evidence 1 cases, strict validation, inventory run (only the pre-existing `agent-action-runtime` failures, identical at base), L1 3/3.
- Remaining uncertainty: the refusal-path claim was not exercised live (see 4.2); L1 ran on a hand-written fixture and one model pair. Independent review and Human Acceptance 1 are pending.

## Change Review round 1 corrections (CR-1 to CR-4 and the line-wrap minor item)
- CR-1: per-run L1 record added to § 4.2; links into `evidence/live/` removed; no raw files committed.
- CR-2: a duplicate option is now recorded as a parse problem (`duplicate-option`) instead of thrown, so the coverage refusal comes first and the label is computed from the raw tokens. New cases in the `start --kind` CLI test: duplicate `--coverage bounded` returns `review-coverage-not-isolated` labelled `paseo-review`; duplicate `--round` returns `duplicate-option` labelled `paseo-review`. `tests/session-handoff.test.mjs`: 67 pass, 0 fail.
- CR-3: "at Stage 2 routing" restored in `osgk-change-review` step 1; § 2.1–2.3 reconciliation corrected.
- CR-4: § 3.1 records the 11 `agent-action-runtime` failures as a proof limitation (identical at base), not a pass; link and anchor checks confirmed passing.
- Minor (wrap): overlong lines in the edited passages of `osgk-plan-review`, `osgk-change-review` and `review-and-response.md` re-wrapped; the only remaining long line is a single unbreakable link. The `--request-file` merge item is recorded only (no action).

## Change Complete
- Frame: GOVERNED, `osgk-change-complete`, accepted checkpoint A = `85439e43`; integration target T = `origin/main` `55ff76c3` (merge base `e6a6fea9`). Standalone change: no roadmap Status write.
- Practice archive 1 returned `setup-failed` (untracked ignored `evidence/live/` raw L1 files). With owner approval ("Yes"), the ignored folder was moved, not deleted, to `/tmp/gr-live-evidence/evidence/` (outside the repository, not archived). Practice archive 2 against T: `passed`; whitespace checks clean; `specCombination` passed for `openspec/specs/governed-review/spec.md` (digest `223e9c5d…`).
- Real archive (`openspec-native.mjs archive --json --yes`): archived as `2026-10-28-guide-review-dispatch-refusals`; specs updated: 3 added, 3 modified, 0 removed, 0 renamed (`governed-review`). `--compare-synced` against the saved rehearsal: `passed`.
- `openspec validate --specs --strict`: 25 passed, 0 failed. `git diff --check`: clean.
- Link inventory: one repository-relative link (`design.md` line 231, recovery standard) rewritten from `../../../` to `../../../../` for the archived depth; target exists.
