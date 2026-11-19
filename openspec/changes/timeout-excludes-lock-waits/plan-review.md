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
