# Evidence

## Tasks 1.1–1.3 (helper)

- `startProblems` (`paseo.mjs`) now refuses a missing `--approval` only for work starts, non-change starts, or when the setting is not `ask-on-escalation`; fix text per design D3.
- `approvalText(approval, setting, escalationApproval)` renders owner words as before, otherwise `no launch approval needed under <setting>[; escalation approval "<words>"][ (agent note: <note>)]`. `compose` passes `setting` (hoisted before first use; escalation approval arrives through `...options`) to lifecycle, return and non-change composers; the packet is recomposed after the setting loads. `composeWorkReturnPacket` uses the helper.
- `bin/session-handoff.mjs`: `--note` without `--approval` sets `fields.approval = { note }`; the two lifecycle `USAGE` lines show optional `--approval`. The CLI pre-check already passes `setting` to `startProblems`; no other change needed.
- Check: `node --test tests/session-handoff.test.mjs` → 118 pass, 1 fail (the test "missing approval is approval-missing…", which task 3.1 rewrites).

## Tasks 2.1–2.2 (standard)

- `harness-workspaces.md` "Confirm the launch": the "Every launch passes…" sentence is replaced by the `ask-on-escalation` rule (optional `--approval` for lifecycle starts, automatic provenance in the header, `--note` as agent note, owner words for non-change/work/`always-ask`, `approval-missing` meaning and when to ask).
- Step-4 lifecycle synopsis shows `[--approval "<owner words>"]`; non-change and `--work` synopses are unchanged (still required). No other edits.
- Check: `grep -n "Every launch passes" harness-workspaces.md` → no match.

## Task 3.1

- Rewrote "missing approval is…" (now "a lifecycle start needs no approval under ask-on-escalation…"): without `--approval` a lifecycle start launches with header `Launch approval: no launch approval needed under ask-on-escalation, for change demo`; with `--note "plan stable"` the header includes `(agent note: plan stable)`. `always-ask` assertions kept; the zero-launch check compares to the count taken before the `always-ask` calls. Test passes.

## Task 3.2

- Existing `approval-missing` assertions for work starts and non-change starts are kept. Added `assert.match` on the fix text ("existing request words or the recorded approval…") for the non-change refusal and the work CLI refusal. `node --test tests/session-handoff.test.mjs` → 119 pass.

## Task 3.3

- New test "the dagster-etl work form launches under ask-on-escalation on the job approval": `start --work --task-file --model --thinking --workspace --approval --work-id job-1` launches and the header starts `Work session approval: "job approved: nightly etl"`. Uses the stub's known pair (`claude-bridge/claude-opus-5-5`). 120 pass.

## Task 3.4

- New tests: named Initiate from another checkout without `--approval` launches, header has no `undefined`; planner return without approval reads `Return approval: no launch approval needed under ask-on-escalation`; `--tier first-line` lifecycle start without approval is refused `escalation-approval-required` and, with `--escalation-approval`, launches with the escalation words in the header; `--help` usage shows `[--approval` on the two lifecycle lines and keeps required `--approval` on the non-change and `--work` lines. `tests/session-handoff.test.mjs` → 123 pass, 0 fail.

## Task 3.5

- Existing `escalation-approval-required` and `always-external` tests are untouched: the test diff removes only lines from the task 3.1 test. All pass (123/0).

## Task 4.1 (earlier blocked attempt; superseded by the rerun below)

- `node --test tests/session-handoff.test.mjs` → 123 pass, 0 fail.
- `node --test tests/` is not a valid invocation on this Node (v22.23.3: "Cannot find module …/tests"); the equivalent glob `node --test "tests/*.test.mjs"` → 441 tests, 438 pass, 2 skipped, 1 file-level failure.
- The failure is `tests/agent-action-runtime.test.mjs`: `ERR_MODULE_NOT_FOUND: @earendil-works/pi-coding-agent`. `package.json` pins `0.84.4`, and this worktree has no `node_modules`. The file contains no reference to `session-handoff`, `approvalText` or `startProblems`.
- Diagnostic (outside the repository, in a throwaway copy, deleted afterwards): with the runtime's unpinned `pi-coding-agent` 1.5.0 symlinked in, the file runs and gives 117 pass / 11 fail; with this change's files reverted to `HEAD` it gives the same 117 / 11. So the result does not depend on this change; it also is not valid proof, because the pinned SDK is absent.
- Unmet condition: the pinned dependency is not installed. Installing it is software installation, which is outside this plan's grant (the plan has no effect envelope). Options: (a) owner or Plan Review approves `npm ci` in this worktree and the file is rerun; (b) Plan Review waives that one file for this change. Recommendation: (a), a local, lockfile-pinned install.

## Task 4.2

- `openspec validate honor-ask-on-escalation-launches --strict` → valid.

## Task 4.3

- `grep -n "Every launch passes" .openspec-kit/standards/harness-workspaces.md` → no match (exit 1).
- `session-handoff.mjs --help`: `[--approval …]` appears on the `start --entry <osgk-skill>` and named Initiate lines only. Non-change (`osgk-improvement-capture|osgk-roadmap-develop`) and `--work` lines keep `--approval` required; the `return` line was already optional.
- Standard "Confirm the launch" read against the spec delta: both say a lifecycle start under `ask-on-escalation` omits `--approval` and records automatic provenance; non-change, work and `always-ask` starts pass owner words; `approval-missing` points to the existing request or recorded approval and asks only when nothing covers the launch. They agree.
- Known limitation (design): under `always-ask`, `startProblems` still requires `ownerWords`, so the accepted scenario "Escalation approval also confirms the launch" (escalation approval alone permits a higher-tier launch) is not met by the helper's form check. This change leaves that path unchanged; report it as a candidate improvement.

## Same-context rewrite (writing targets)

- `harness-workspaces.md` "Confirm the launch" (reader: an agent deciding whether to pass `--approval`): materially simplified from one dense paragraph to three bullets (lifecycle under `ask-on-escalation`; non-change/work/`always-ask`; meaning of `approval-missing`); every condition, the header text, `--note` role and the ask-only-when-nothing-covers rule are kept.
- Step-4 synopsis and `USAGE` lines (commands): substantially retained; tokens and flags are exact, so wording stays as written.
- Helper fix text (`approval-missing`): substantially retained; the design D3 text is verbatim.

## Escalation to Plan Review Stage 2 (task 4.1, not a safety escalation)

- **Blocker:** the pinned `@earendil-works/pi-coding-agent` (0.84.4) is not installed in this worktree, so `tests/agent-action-runtime.test.mjs` cannot load. Task 4.1 asks for the full suite to pass.
- **Attempts:** no corrections to the blocker itself. Diagnostic only: a throwaway copy with the runtime's unpinned SDK (1.5.0) gives 117 pass / 11 fail both with and without this change, so the failure is independent of it but proves nothing about the pinned SDK. Installing the pinned dependency is outside the plan's grant (no effect envelope), so none was attempted.
- **Best explanation:** missing local dependency installation in a fresh worktree; not caused by this change (the file never references the session-handoff code).
- **Options:** (a) approve a local `npm ci` in this worktree, then rerun the suite; (b) waive the one file for this change and record "waived".
- **Recommendation:** (a).
- **State:** 12 of 13 tasks done. Task 4.1 is unticked; the other 438 tests in the suite pass and `tests/session-handoff.test.mjs` passes 123/0. No integration check has been run yet (it belongs with the final delivery checkpoint).

## Task 4.0

- `npm ci` in this worktree → added 128 packages; `node_modules/@earendil-works/pi-coding-agent` is 0.84.4 (pinned). `node_modules/` is git-ignored; `git status` clean. First attempt succeeded, no retry needed. `npm audit` reported 4 vulnerabilities; not acted on (outside plan).

## Task 4.1 (rerun after task 4.0)

- `node --test tests/session-handoff.test.mjs` → 123 pass, 0 fail.
- `node --test "tests/*.test.mjs"` (the glob equivalent of `tests/`; the bare directory form is not valid on Node 22) with the pinned SDK 0.84.4 installed → 568 tests, 566 pass, 0 fail, 2 skipped. `tests/agent-action-runtime.test.mjs` now loads and passes, so the earlier file-level failure was the missing dependency. Full log: /tmp/full-suite.log (not retained).
- The earlier escalation to Plan Review is resolved by the plan's added task 4.0.

## Pre-integration check

- `./osgk integration-check run` on the staged delivery (tree `ea1122da1e99d375b32ac1bbcb1e77d31724f042`, before this record): **pass**. Declaration `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`; command `["node","scripts/pre-integration-check.mjs"]`; exit 0; 178064 ms; mode=full, base `d359e0e3ef6d54e2e033919002478ecbdeea0a7f`; 568 tests, 566 pass, 0 fail, 2 skipped.

## Completion: practice archive and pre-integration check

- Roadmap Status edit: no-op. The proposal records the roadmap as a trace only ("The roadmap is not edited"), not as an origin item.
- Link inventory: the change has no repository-relative Markdown links or images, and nothing links to its active path. No rewrites.
- Practice archive (`openspec-archive-rehearsal.mjs --target-ref d359e0e3ef6d54e2e033919002478ecbdeea0a7f --run-integration-check`): `passed`. Whitespace findings: none. `specCombination` passed for `openspec/specs/governed-work/spec.md` (merged and expected digest `1d47c95e37d7269b710cd31028a93f224bfcd7fab0d1675dd2f76a44545f9aa0`).
- `integrationCheck`: **pass**, checked tree `6d8dae2145e50f1768ab630e3fdf98aedc488b37` on target commit `d359e0e3ef6d54e2e033919002478ecbdeea0a7f`. Declaration `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d` (from the target; the branch declaration is identical). 568 tests, 566 pass, 0 fail, 2 skipped.
- Owner waiver on record: live agent-behaviour check, **waived** (not passed).

## Completion: archive result

- `openspec-native.mjs archive honor-ask-on-escalation-launches --json --yes`: success, no warnings. Archived as `openspec/changes/archive/2026-11-10-honor-ask-on-escalation-launches`. Specs updated: `openspec/specs/governed-work/spec.md` (1 requirement modified: "The agent states the launch before it starts"; 0 added, removed or renamed).
- `--compare-synced` against the saved practice-archive JSON: `passed`, no divergence.
- `openspec validate --specs --strict`: 27 passed, 0 failed.
- The active change has no working copy; it exists only at the archive path.
- Strategy reconciliation: no origin roadmap item, no change to priority, sequence, dependency, boundary or objective. No Roadmap Develop input. Roadmaps are not edited.
- Candidate improvement (from Change Review F1, not acted on here): restore the `always-ask` escalation-only launch path in `startProblems`.
- Waived by the owner: live agent-behaviour check. Acknowledged: local `npm ci` (F2).
- Paseo workspace `wks_f52aa7084b1017b8` and its worktree are retained.
