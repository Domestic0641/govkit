# Plan Review

## Round 1 — automatic entry from Change Initiate

- **Entry provenance:** automatic, from Change Initiate's `initiate:`
  checkpoint `a9d457e84df6d804cf43d3d66583780c09a8daa8` on
  `change/return-planning-to-planner`, base `main`
  `74e199188af8b5742f9e0a2ed1d76c42c84b92ee`, clean worktree.
- **Complete-plan readiness:** passed. Status reports
  `isPlanningComplete: true`; proposal, design, five capability deltas and
  `tasks.md` (16 open tasks) exist; `openspec validate --strict` passed.
- **Practice archive:** `specs-invalid`. Paths:
  `openspec/specs/{change-execution,change-review,governed-work,plan-review}/spec.md`.
  Detail: seven merged requirements over the 500-character body limit
  (governed-work 372, 417, 418; plan-review 101, 102; change-execution 77;
  change-review 35). `main`'s specs have no such issues, so all seven come
  from this change's MODIFIED blocks.
- **Stage 2 disposition (PR1-1, plan defect, blocking-now):** the archive
  would fail strict validation. Correction within protected meaning, routed
  to Change Update in this session; expected coverage `bounded`. Edit: shorten
  each body to 500 characters or less by moving detail into scenarios; the
  requirement meaning is unchanged. No owner question.
- **Change Update result:** the seven bodies were shortened; four scenarios
  were added that carry the moved detail ("Helper addresses a session it did
  not start", "Close the change's planner", "Correction size decides the
  session", "The planner takes the escalation"). `openspec validate --strict`
  passed.

## Round 2 — isolated Stage 1 (coverage `new`, Focused)

- **Stage 1:** `paseo-session: contained (pi-reviewer)`, session
  `14cb8e58-dfcb-4bfe-b8a6-b05b9c7fcf0a`, requested and observed
  `claude-bridge/claude-opus-5-5` medium, at checkpoint `ee34f8c1`. Cleanup
  done and repository post-check completed. The post-check cannot detect
  pushes or writes outside the worktree. Nine findings and a Limitations
  section; validation found no problems.
- **Stage 2 dispositions:** every finding is accepted as a plan defect
  within protected meaning. They are routed to Change Update in this session
  as one `bounded` correction. No owner question is needed: each fix
  carries out direction the owner already gave or removes an internal
  contradiction.
  - **F1 (blocking):** added MODIFIED blocks for "Fresh sessions are
    offered…", "A planner session continues the recorded review", "Change
    Update stays in the confirming session" (with the D3 exception) and
    "Change Review after Execute moves to a planner session…".
  - **F2 (blocking):** `osgk-change-update` joins the planner role in the
    managed `model-roles.yaml`, which is now in Impact, the tasks and the
    envelope. Under `always-ask`, D3 records `launch-statement-yes`.
  - **F3 (blocking):** the return route runs after the identity,
    checkpoint, worktree and workspace checks and before memory admission.
    Step 0 sets how each `launch-approval` value applies. The header becomes
    `Return approval:`. A governed-work scenario and tests were added.
  - **F4 (blocking):** abandonment is no longer a SHALL in the requirement
    body. It is a scenario plus a documented command, because no
    abandonment workflow exists; the risk is recorded in the design.
  - **F5:** added the scratch overlay for the owner's cheap pair, a second
    planted gap, the verbatim feedback that triggers scenario 4, and an
    Initiate start through one owner-approved direct `paseo run`, so that
    scenario 1 tests `mark-planner`. That `paseo run` stays inside the
    approved scratch proof, but it will be asked for before it runs.
  - **F6:** the lookup returns every label match, and D2 classifies the
    cwd, so `planner-wrong-worktree` can now happen. A scenario was added.
  - **F7:** restored "after its correction cycles" as a scenario, and
    restored "Execution SHALL NOT return a decision to the owner directly".
    This corrects Round 1's claim that meaning was unchanged.
  - **F8:** named the Change Update eligibility passage and both
    harness-workspaces sentences in the tasks and the Documentation Plan.
  - **F9:** renamed the two requirements with RENAMED blocks, and renamed
    the parameter to `paseoLabels`.
- **Next round:** coverage `effectively-new` for the governed-work delta,
  which gained four MODIFIED requirements, so Round 3 uses isolated Stage 1.
