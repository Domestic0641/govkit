# Change Review: honor-ask-on-escalation-launches

## Round 1

- **Entry:** automatic, the Execute delivery return at `c99cbfeb` (14 of 14 tasks done). Placement verified, worktree clean.
- **Coverage and rigor:** coverage `new`. Rigor Focused, because the change alters launch-permission behavior.
- **Stage 1:** isolated `pi-reviewer` (`claude-bridge/claude-opus-5-5` / low, planner role, host layer), session `39cf6c40`, with baseline `5ed226ba`. The run was contained and the post-check completed. Its own limitation: it cannot detect pushes or writes outside the worktree. The result is usable.
- **Stage 2 dispositions:**
  - **F1, retained escalation scenario not met under `always-ask`:** the gap is real, but this change did not cause it.
    - The scenario "Escalation approval also confirms the launch" is in the accepted baseline spec (`5ed226ba`). OpenSpec requires a MODIFIED requirement to restate the requirement whole, so the delta repeats it unchanged.
    - Before this change, the baseline "Forms that need approval" scenario already refused every lifecycle start without `--approval`. That conflict was there already.
    - Narrowing the scenario would change accepted escalation meaning. The owner kept escalation unchanged, so neither remedy (a) nor (b) is in scope.
    - Disposition: no correction. The plan already records it as a known limitation, and it will be reported as a candidate improvement (restore the `always-ask` escalation-only path in `startProblems`).
  - **F2, `npm ci` added by Plan Review:**
    - Authority cited: the Plan Review skill's Execute-escalation rule, "Correct the plan yourself whenever protected meaning is preserved: task, setup or environment-readiness steps…".
    - The reviewer is right that this also added the plan's first effect-envelope entry, and the same rule says to ask the owner for effect-envelope changes. The install was lockfile-exact, local to this worktree, untracked and reversible (delete `node_modules/`).
    - Disposition: no further correction. **Owner acknowledgment is requested at acceptance.**
    - `npm audit` found 2 moderate and 2 high findings, all in the lockfile-pinned dev and test tree (`@earendil-works/pi-coding-agent`, which is direct, plus `brace-expansion`, `minimatch` and `undici`, which are transitive). They were used only for the local test run, and nothing is published. Out of scope.
  - **Minor, `tests/` vs `tests/*.test.mjs`:** the two forms are equivalent on Node 22, and the evidence explains this. Disposition: no correction.
- **Acceptance readiness:**
  - Automated Evidence:
    - `tests/session-handoff.test.mjs`: 123 pass;
    - full suite: 566 pass, 0 fail, 2 skipped;
    - strict validation: passes;
    - integration check: passes;
    - task 4.3 text check: passes.
  - Live agent-behavior check: not run. Proof was mechanical, and the owner waiver is pending.
  - Two live observations in this session support the change: the escalation return and the Execute relaunch both launched without `--approval` and recorded `no launch approval needed under ask-on-escalation`.
  - Human Acceptance: pending the owner.

## Human Acceptance

- **Owner answer:** "approve." This answered the three requests the planner presented as needed "to move to Change Complete".
- **Delivery acceptance:** passed, on the owner's explicit approval.
- **Local `npm ci` (F2):** acknowledged by the owner after the fact.
- **Live agent-behaviour check:** waived by the owner. The proof was mechanical: helper tests plus a text review. Recorded as waived, not passed.
- **Completion:** approved. Change Complete is launched with the worker role.
