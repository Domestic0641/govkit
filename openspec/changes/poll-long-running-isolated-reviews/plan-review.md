# Plan Review

## Round 1

- **Entry:** automatic, from Change Initiate.
- **Checkpoint:** `change/poll-long-running-isolated-reviews@be539816e72922783e86d039e8510cee650b3b6e`, base `3cbdd96e`.
- **Readiness:** `isPlanningComplete: true`; strict validation passes.
- **Practice archive:** first run `specs-invalid` (requirement text over 500
  characters in the modified "The local reviewer runs one bounded session").
  Corrected before review by moving the polling rule into the new requirement
  "A running local review is polled until it ends" (commit `be539816e`).
  Rerun: `passed`.
- **Coverage:** new. **Rigor:** Focused (helper code, review behaviour, agent
  instructions). **Stage 1:** isolated, local `pi-reviewer`, plan-reviewer
  role default pair `claude-bridge/claude-opus-5-5` / medium (model-role,
  ask-on-escalation).
