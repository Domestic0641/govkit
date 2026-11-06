# Change Review findings

## Round 1

- **Entry:** automatic return from Change Execute at `c4d0f9d6`.
  Provenance: `automatic`.
- **Baseline:** trusted base `c23ca0ea02eb4785370dcad66d145261f2a29c8a`
  (`main`). Delivered tip `c4d0f9d6`. Branch
  `change/fix-session-launch-placement`, clean worktree.
- **Coverage:** `new`, the first complete delivery. Round 1 of the count;
  there is no earlier Change Review round.
- **Rigor factors:** placement and launch safety in the session helper, an
  agent-behaviour surface, and a waived live check (3.2) with one
  non-conforming observation.
- **Stage 1:** isolated and read-only, through the helper.
- **Stage 1 result:** isolated reviewer session `c55a4996`
  (`claude-bridge/claude-opus-5-5`, low), `review-collected`, validation clean,
  cleanup done. It reviewed `2104147e`, which is `c4d0f9d6` plus this
  preflight record only, so its note about the unconfirmed tip is resolved.

### Stage 2

- **Finding 1 (waiver went beyond the owner's condition): accepted.** The
  owner's waiver applied only "if it fails the same way". The blocker did not
  recur, so the waiver doesn't apply. Task 3.2 is unresolved and needs an owner
  decision.
- **Finding 2 (Run 2 stopped): accepted as a fixture issue, not a skill
  defect.** The Run 2 log (lines 108–139) shows the agent correctly asking
  the owner to confirm the standalone route and the planning meaning. Initiate
  requires that confirmation to come from the owner. A pre-agreement written
  into the prompt doesn't satisfy it. The check needs a scripted owner reply
  ("yes") in the same session, which is what Run 1 effectively had.
- **Finding 3 (no multi-worktree test): accepted.** Implementation
  correction: add one injected test expecting the existing `place()` refusal.
- **Finding 4 (AE6 record): accepted.** Implementation correction: name the
  pre-integration run (539 pass, 0 fail) as the AE6 proof.
- **Route:** Findings 3 and 4 go to a new executor. Task 3.2 waits for the
  owner.
- **Owner decision:** "Yes, you're gonna have to rerun it until it works,
  please."
  - Approved option (a) and the Finding 3 and 4 fixes.
  - Task 3.2 now needs a conforming pass on the `live-check` pair. The
    earlier waiver is withdrawn.
  - The owner lifted D5's 5-session and 1-hour limits. The 20-minute
    watchdog per session and the cleanup rules still apply.
  - Each new run must change something specific in response to the previous
    failure. A repeat of the same failure with no new fix stops and goes back
    to the owner.

## Round 2

- **Entry:** automatic return from executor `d45148ae` at `249d0735`.
  Coverage `bounded` (a delivery returned after review corrections). Stage 1
  ran in this session.
- **Checked here:**
  - `session-handoff` tests: 97 pass, 0 fail.
  - Strict validation passed.
  - The tasks diff: 3.2 is now a pass, not a waiver.
  - The new two-worktree test.
  - The Run 3 log and `evidence.md` §3.2.
  - No `osgk-livecheck` or `add-trial-note` Paseo projects or workspaces
    remain, and no `/tmp/osgk-livecheck*` files.
- **Findings 1–4:** resolved. Live Check 1 passed on the specified pair:
  started from `main`, the session landed in the change worktree.
- **Note (not a finding):** Run 3 used `--approval-source
  configured-role-default`. This is a free-text label that the helper doesn't
  check, and it was not changed by this change. The planning meaning was
  confirmed in the prompt, and the profile setting `ask-on-escalation` needed
  no extra yes.
- **Stage 2:** no open findings. **The delivery is ready for acceptance.**
- **Owner acceptance:** "Approve and complete" (Human Acceptance of the
  delivery at `3fae1930`, and the instruction to run Change Complete).
