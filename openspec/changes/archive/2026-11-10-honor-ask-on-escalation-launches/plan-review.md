# Plan Review: honor-ask-on-escalation-launches

## Round 1

- **Entry:** automatic, from Change Initiate (plan checkpoint `7576e001`).
- **Preflight:**
  - placement: `change/honor-ask-on-escalation-launches`, base `d359e0e3`, clean;
  - planning readiness: complete (`isPlanningComplete: true`, strict validation passes).
- **Practice archive (first run):** `specs-invalid` on `openspec/specs/governed-work/spec.md`. The modified requirement "The agent states the launch before it starts" was longer than 500 characters.
  - Disposition: plan defect. Bounded correction within the confirmed meaning, routed to Change Update in this session.
  - Correction (`05878251`): shortened the requirement to the four rules and moved the fix-text and header detail into the scenarios "Approval-missing points to existing words" and "Ask-on-escalation launches the default tier".
- **Practice archive (rerun on `05878251`):** `passed`.
- **Coverage:** new. **Rigor:** Focused, because the change alters launch-permission behavior. Stage 1 is isolated (automatic `new` Focused).
- **Isolated Stage 1:** reviewer `plan-reviewer`, default tier, `claude-bridge/claude-opus-5-5` / medium (host layer, `ask-on-escalation`). Reviewed at `6632a696`. Result usable, no flags. Six findings.
- **Stage 2 dispositions** (all accepted; bounded corrections within the confirmed meaning, applied through Change Update at `1c2f52c0`):
  - **F1, "never ask" too broad:** accepted. The owner's own words require approval for a session the agent starts on its own outside governed work. The fix text, spec and D3 now say to ask only when no request or recorded approval covers the launch.
  - **F2, named Initiate header `undefined`:** accepted. Named Initiate from another checkout is a lifecycle start, covered by the confirmed planning meaning (see the "Who approves" table). `approvalText` is setting-aware in every composer, and a test was added.
  - **F3, CLI `USAGE`:** accepted. The two lifecycle lines were added to D3, the Documentation Plan and tasks 1.3 and 4.3.
  - **F4, lost "default-tier" qualifier:** accepted and restored. The existing `always-ask` escalation-only mismatch is recorded in the design's "Known limitation" and kept out of scope (the owner said escalation is unchanged).
  - **F5, proof gaps:** accepted. Task 3.4 adds the planner return, the higher tier with and without escalation approval, named Initiate and usage.
  - **F6, provenance wording:** accepted. D2 reuses `no launch approval needed under <setting>`, shows the escalation words, and marks the note as an agent note.
  - Expected coverage of the next round: bounded.

## Round 2

- **Entry:** automatic, a bounded Change Update return at `1c2f52c0`. Context-integrated Stage 1, Focused rigor, re-inspecting the affected delta, D2, D3, "Known limitation", the Evidence and Acceptance Plan, and tasks 1.x, 2.1, 3.x and 4.3.
- **Preflight:** clean; strict validation passes; practice archive `passed`.
- **Stage 1:** no new findings. The corrections are consistent across proposal, design, delta and tasks; the requirement is 486 characters.
- **Acceptance preview:**
  - Automated Evidence: `node --test tests/session-handoff.test.mjs` and `node --test tests/`; `openspec validate --strict`; grep and side-by-side check of standard, spec and `USAGE`.
  - Agent-behavior proof: mechanical (helper tests plus text review). No live check is planned; the owner may waive this.
  - Human Acceptance: none beyond Change Review.
- **Result: stable.** Execution authority comes from the owner's confirmation of the planning meaning ("A sounds good…"), which covered Change Execute of the stable plan.

## Execute escalation: task 4.1, pinned dependency missing (not counted toward the round limit)

- **Source:** Change Execute escalation at `7341c767` (see `evidence.md`, "Escalation to Plan Review Stage 2"). The executor confirms it is not a safety escalation.
- **Blocker:** genuinely new. A fresh worktree has no `node_modules/`, so `tests/agent-action-runtime.test.mjs` cannot load the pinned `@earendil-works/pi-coding-agent` 0.84.4. The main checkout has that exact version installed from the same lockfile.
- **Disposition:** an environment-readiness gap in the plan, with protected meaning unchanged. Correction cycle 1 of 2 for this blocker:
  - task 4.0 runs a lockfile-exact local `npm ci`, with one retry;
  - design adds an "Effect envelope" section covering it.
- Option (b), waiving the test file, was rejected because a faithful proof is cheap. No owner question is needed: the confirmed plan is the authority.
- **Result:** stable. Change Execute resumes at task 4.0.
