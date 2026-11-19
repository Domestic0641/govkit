# Plan Review: timeout-excludes-lock-waits

## Round 1 (automatic from Change Initiate)

- **Entry provenance:** automatic, from Change Initiate.
- **Baseline:** the `initiate:` commit `b80b37c4`.
- **Practice archive at that commit:** `specs-invalid`. Three requirements in
  the `project-integration-check` delta were over 500 characters. This was a
  plan defect. Bounded corrections `update:` (two commits) shortened the
  requirements without changing their meaning. The rerun at `b43d7a63`
  returned `passed`.
- **Coverage:** `new`.
- **Rigor:** Focused. The change touches the Kit runtime helper and the
  lifecycle skills.
- **Stage 1:** isolated, run by `pi-reviewer` with
  claude-bridge/claude-opus-5-5 at high (requested and observed match;
  session 8ceadb2f). The result was usable: markers and limitations were
  present and validation found no problems.

### Stage 2 dispositions

All corrections preserve the confirmed protected meaning. They implement the
approved outcome (waits excluded, Complete disposes of large tests,
`timed-out` routes like `fail`) and add no outcome, boundary or effect
envelope. Coverage of the correction: `bounded`.

| Finding | Disposition | Correction |
| --- | --- | --- |
| RF1: a wait in progress is not excluded | Accepted | The wait file gains an in-progress marker (`waiting-since <epoch-ms>`) that the runner writes before it blocks. The Kit adds the elapsed part. The file is written atomically (temporary file, then rename). Add a mid-wait test. Correct the Risks text. |
| RF2: disposal conflicts with the completion contract | Accepted | Add a `change-completion` delta that names disposal as an authorized completion effect, performed in checkpoint **C** (step 10). The commit that held each test is **A**. Update the step-10 effect list and the reconciliation. |
| RF3: change-completion routes only `fail` | Accepted | MODIFIED versions of the two change-completion failure requirements add `timed-out`. |
| RF4: "no Kit workflow checks it" | Accepted | MODIFIED test-suite-contract enforcement requirement, and the standard's sentence names the one exception. |
| RF5: requirements placed in the wrong capability | Accepted | Move the runner requirement to a `repository-test-limits` delta. Keep the wait-file guidance only in the standard's pre-integration section; the lock section is unchanged. |
| RF6: tests leak waits into the real file | Accepted | Task 4.2: test helpers strip `OSGK_LOCK_WAIT_FILE` and pass an explicit env to `runTests`. |
| RF7: proof, tasks and paths do not match | Accepted | Align AE-1, AE-2 and task 4.1 (no "keeps raising" case; test 601). The proof for the rehearsal claim is the code reading at `openspec-archive-rehearsal.mjs:470-481`, recorded in evidence. Name the existing assertions to update. Remove `scripts/test-rules.mjs` from "What changes". |
| RF8: the dagster-etl premise is unchecked | Accepted (wording) | Mark the premise as unverified. The upgrade notes also name a third route: shorten the check or move large tests to a slow lane. The owner's supersession stands. |

Limitations noted and not acted on:

- `openspec-kit2/framework.md` is non-normative and stays out of scope.
- The D3 340 s claim is reworded to cite only the archived run times.

**Route:** bounded Change Update in this session, then Plan Review round 2
(context-integrated).

## Round 2 (automatic, after the bounded Change Update)

- **Baseline:** 5fe24633e, which includes the `update:`
  commits after round 1.
- **Coverage and rigor:** bounded, Focused. Stage 1 ran context-integrated in
  this session; no helper call.
- **Practice archive:** the first run after the update returned
  `specs-invalid`. Two added requirements were over 500 characters. Both
  were shortened, and the `repository-test-limits` change became an ADDED
  requirement. The final run returned `passed`. Strict validation passes.
- **Stage 1 check of each round 1 correction:**
  - **RF1:** D1 and D2, the wait-file requirement's "Wait in progress"
    scenario, AE-1, AE-3 and tasks 1.2 and 2.1 agree on the marker and on
    atomic writes. The Risks text is corrected.
  - **RF2:** the change-completion delta names disposal. D5 places it in
    **C**, with **A** as the holding commit. Task 3.2 updates step 10.
  - **RF3:** both failing-check requirements name `timed-out` and have
    scenarios for it.
  - **RF4:** the enforcement requirement is modified and task 3.1 edits the
    standard's sentence.
  - **RF5:** the runner requirement is now in `repository-test-limits`, and
    the lock section is unchanged.
  - **RF6:** task 4.2 strips the variable and passes an explicit env.
  - **RF7:** AE-1, AE-2 and task 4.1 agree. The rehearsal proof is a code
    reading (task 1.5). The existing assertions are named.
    `scripts/test-rules.mjs` is removed from the plan.
  - **RF8:** the premise is marked unverified, and the third route is in
    task 3.4 and Human Acceptance 1.
- **New defects:** none found. Change Boundaries reapplication is not
  triggered: the corrections restore the confirmed meaning and add no
  outcome.
- **Acceptance preview:**
  - AE-1 to AE-4 are planned as automated evidence.
  - Live checks:
    - the disposal live check is waived by the owner (B);
    - the `timed-out` wording needs none (meaning-neutral);
    - the standard's text is checked by review.
  - HA-1 needs the owner to read the upgrade notes.
- **Result:** **stable.** Confirmed execution authority is in the proposal
  ("Confirmed planning meaning", owner "Approve" on 2026-11-19).

## Round 3 (from Change Review round 1)

- **Entry:** Change Review round 1 Stage 2 (see `findings.md`). This starts a
  new count.
- **Corrections:** bounded. They preserve the confirmed meaning that Change
  Complete deletes unplanned large tests and records the holding commit.
  - **RF1:** disposal moves before the practice archive.
  - **RF2:** disposal now also removes the deleted file's own entries, and
    the plan names its allowed large test with a fixed proposal line.
  - **RF3:** the re-arm delay is clamped (implementation only).
  - **RF4:** the D4 wording is fixed, and two docs get wording fixes.
  - Task section 6 was added for the executor.
- **Stage 1 (context-integrated):** D5, the change-completion and
  test-suite-contract scenarios and task 6 agree. The practice archive and
  strict validation are rerun below.
- **Result:** stable. A new executor is started for task section 6.
