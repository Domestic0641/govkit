# Plan Review

## Round 1

- **Entry:** automatic, from Change Initiate (owner plan confirmation "i approve." in Pi session `01a1694d`).
- **Plan checkpoint:** `ee28ea2a` (base `482dea2e`). An `initiate:` successor `ee28ea2a` shortened one amended requirement after the first archive rehearsal on `ff8146da` returned `specs-invalid` (merged requirement over 500 characters); no review had relied on `ff8146da`.
- **Readiness:** `isPlanningComplete: true`; strict validation passes; all four schema artifacts present.
- **Archive rehearsal (`--target-ref main`):** `passed`, no paths.
- **Coverage:** `new` (first plan). **Rigor:** Focused (helper code touching live session control and host safety; no private data or remote effects).
- **Stage 1:** isolated, local `pi-reviewer`, role `stage-1-plan-review` default tier (`claude-bridge/claude-opus-5-5` / `medium`) under `launch-approval: ask-on-escalation`.
- **Stage 1 result:** reviewer session `0b63d832` (`pi-reviewer`, observed pair matched), collected and ended; post-check `completed`. Seven findings, verbatim in the helper result; summary and dispositions below.

### Stage 2

All findings are accepted. Every correction stays inside the confirmed meaning: close a source only when its work ended at the handoff, never a planner awaiting a return, and stay within the confirmed envelope. They go to Change Update in this session, with no owner question.

1. **The close section would archive the change's planner** (blocking). *Accepted.* Under the current standard, the Initiate continuation is the producing planner, and it later launches Execute. The roadmap keeps that planner open until the change completes.
   - *Correction:* only a session the helper itself launched as this change's executor is closable. Its title starts with `OSGK osgk-change-execute <change> [`, and it runs in this change's workspace. At launch, the helper inspects the source agent and adds the close section only when the source is such an executor.
   - Initiate, planner and hand-started sources never get the section.
   - Affected: D2, the packet-marking requirement, task 3.1.
2. **`close-source` can archive any idle agent** (blocking). *Accepted.* `close-source` re-inspects the target and refuses with `close-source-not-executor` unless the target has the executor title for the change named by the current branch and its working directory is the current worktree. Affected: D3, the close requirement, task 3.2.
3. **Spec deltas contradict unchanged requirements** (blocking). *Accepted.*
   - Under correction 1, Initiate packets never carry the section, so "Initiate references its source session" is unchanged-compatible as recorded.
   - Fix the "Source agent is known" scenario.
   - Modify "One harness-neutral session-handoff helper performs launches" to list `close-source`.
   - Rename "exposes only start" to "exposes only start and close-source".
   - Restore "which reads only the provider inventory".
4. **Proposal promises a proof the design can't deliver** (nonblocking). *Accepted.* Correction 2 moves the guarantee into the helper: it refuses a planner by title. The proposal's automated case is restated as a refusal for a non-executor target.
5. **The real-use close proof has no feasible, authorized target** (blocking). *Accepted.*
   - Task 6.3 uses one scratch agent, started with an approved direct `paseo run` in this workspace. It has the executor title form with a `scratch` marker and the prompt "Reply only ready.". The Execute session runs `close-source` on it and records the process and `MemAvailable`. It counts within the three scratch agents.
   - Scratch work sessions from 6.2 are closed by the D4 means, not by `close-source`.
   - If this change's own Change Review → Change Complete launch happens later, it is recorded as a further observation, not as a required proof.
6. **Documentation plan misses passages** (nonblocking). *Accepted.* D5 and task 4.1 are extended to cover:
   - the operation list at `harness-workspaces.md` "The helper exposes …";
   - the step 4 packet description;
   - the existing test "Paseo exposes only start" in `tests/session-handoff.test.mjs`.

   The "no other rule changes" check is narrowed to rules outside D5.
7. **Missing config keys are handled inconsistently** (nonblocking). *Accepted.* Every key is required in the shipped file. Environment overrides are optional. A missing key is refused as `session-admission-config-invalid`.

**Minimum sufficiency:** the corrections add one inspect at launch and one at close, plus a title and working-directory check. They add no new state or component. The alternative, having `close-source` read the packet, was rejected because it would need the receiver to pass packet text.
