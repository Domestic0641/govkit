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

## Round 2

- **Entry:** Change Update return, `eb62d623`, which corrects round 1 findings 1–7.
- **Coverage:** `bounded`. **Rigor:** Focused. Stage 1 ran in this session.
- **Readiness:** `isPlanningComplete: true`; strict validation passes.
- **Archive rehearsal (`--target-ref main`):** `passed`. The RENAMED and MODIFIED requirements apply cleanly.
- **Stage 1 (bounded):** each correction was checked against its finding.
  - D2 limits the close section to the executor title from `buildTitle`.
  - D3 step 4 re-checks title and working directory in the helper.
  - The spec adds an executor-only marking requirement with planner and executor scenarios, a not-executor refusal scenario, the operation list in the harness-neutral helper requirement, the RENAMED Paseo-implementation requirement with the profile clause restored, and the corrected packet scenario.
  - D5 and task 4.1 cover both operation sentences and the step 4 packet text.
  - Task 3.2 names the existing test update.
  - D1 requires every key.
  - Task 6.3 names a bounded scratch proof target with a fixed marker inside the three-agent envelope.

  No stale wording remains (`grep` for the removed phrases). No new defect was found.
- **Stage 2:** no item needs disposition.
- **Result: stable.**

### Acceptance preview

- **Automated evidence 1:** unit cases for admission (three triggers, admit, Linux-only skip, override, malformed or missing key, unreadable), the gate on both start paths, executor-only packet marking, `close-source` (closed, self, unknown, archived, not-executor, still running, ambiguous), and the updated operations test.
- **Automated evidence 2:** strict validation, full `node --test tests/`, `git diff --check`, and the diff-stat path check.
- **Real-use 1:** stop plus archive ends the Pi process and returns memory (D4).
- **Real-use 2:** a forced-reserve refusal and a normal admission on this host.
- **Real-use 3:** `close-source` closes an executor-titled scratch agent and memory is returned; a planner-titled agent is refused.
- **Human acceptance 1:** the owner accepts the real-use proof. It is not inferred.

**Execution authority:** the owner's plan confirmation ("i approve.", Pi session `01a1694d`) also confirmed Change Execute after a stable Plan Review.

## Round 3 — Change Execute escalation: remove the session-cap trigger

- **Entry:** automatic, from Change Execute (`1e435cf5`, `evidence.md` § "Escalation to Plan Review Stage 2: remove the session-cap trigger"). Delivered work at `a716c55f`. This escalation round is not counted toward the review-round limit. The blocker is new; it does not recur from an earlier one.
- **Blocker:** with 22 open agents and a default cap of 10, every launch was refused even though memory was sufficient. Tasks 6.1 and 6.2 could not run.
- **Assessment:** the cap is protected meaning (proposal items 1–2, D1, D5, risks, spec requirement and scenario, task 6.1). Removing it is a protected-meaning correction. The owner confirmed it: "approve removing the cap. update the plan." That confirmation also confirms execution.
- **Minimum sufficiency:** the corrected baseline keeps two memory triggers, reserve and pressure. It removes the cap setting, the environment variable, the agent count (`ls --json`), the cap scenario and its tests, and the 10-vs-20 rollout risk. `close-source` stays: it frees memory, which the reserve trigger measures. Nothing new is added except the removal task 2.4.
- **Change Update (same session):**
  - Proposal: two triggers, memory-only statement, cap added as a rejected alternative, automated-evidence cases, rollout and Documentation Plan settings count.
  - Design: D1 settings table, validation, measurements and refusal; D5 subsection content; evidence design admission step; risks; specification impact.
  - Delta spec: the admission requirement drops the cap and adds "SHALL NOT limit or count the number of sessions". "Session cap reached" is replaced by "Many sessions open but memory sufficient", and "Agent list unreadable" by "Available memory unreadable".
  - Tasks: new 2.4 removes the delivered cap code, config, tests and docs and reruns 5.1. 6.1 is withdrawn.
- **Preflight on the corrected plan:** `isPlanningComplete: true`; strict validation passes. Archive rehearsal (`--target-ref main`): `passed` with `--preserved-evidence` for the immutable captured outputs `evidence/1.1-run.txt`, `1.1-stop-archive.txt`, `5.1-full-tests.txt` and `6.3-run.txt` (raw command output with trailing whitespace from table columns). Without those flags the raw result is `whitespace-failed`, and only those four captured outputs are flagged.
- **Stage 1 (bounded, this session):** a `grep` shows no remaining cap wording except the rejected alternative and the history note. The effect envelope is unchanged: 2.4 writes only paths already listed.
- **Result: stable.**

### Acceptance preview (changes from round 2)

- **Automated evidence 1:** admission cases are now reserve, pressure, admit with many agents open and no `ls` call, `MemAvailable` unreadable, and no cap key read. The other cases are unchanged.
- **Real-use 2:** the normal admission launch proceeds without archiving agents.
- The other labels are unchanged. Human acceptance is not inferred.

**Execution authority:** the owner's confirmation of this correction ("approve removing the cap. update the plan.") and the original "i approve." confirmation.
