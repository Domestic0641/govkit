# Findings: timeout-excludes-lock-waits

## Change Review round 1

- **Delivery:** `48d9a197`.
- **Baseline:** `4af3ce1c`.
- **Provenance:** automatic.
- **Coverage and rigor:** `new`, Focused.
- **Stage 1:** isolated, run by `pi-reviewer` with
  claude-bridge/claude-opus-5-5 at high (session result usable).

| Finding | Disposition | Route |
| --- | --- | --- |
| RF1: disposal in **C** defeats step-11 reuse and hides failures until after the archive | Accepted. A plan defect in D5's placement. | Plan Review round 3, then Change Update: disposal moves before the practice archive (task 6.1). |
| RF2: references to deleted tests are not handled; no format for naming an allowed large test | Accepted. A plan defect, fixed within the confirmed meaning. | Change Update: remove the file's own entries; add an `Allowed large test: <path>` proposal line (tasks 6.1 and 6.2). |
| RF3: the re-arm can become a tight loop | Accepted. An implementation defect. | Execute task 6.3. |
| RF4: the D4 contradiction and two stale doc sentences | Accepted. | D4 was fixed in Change Update; the docs go to Execute task 6.4. |

The limitations are noted. Human Acceptance 1 is still pending with the
owner.

## Change Review round 2

- **Delivery:** `f5d1108d` (tasks 6.1-6.5).
- **Baseline:** `824ce3fb`.
- **Provenance:** automatic.
- **Coverage and rigor:** `bounded`, Focused. Stage 1 ran context-integrated.
- **Stage 1 check of each round 1 finding:**
  - **RF1:** disposal now sits in step 5, before the practice archive, as one
    commit on **A**. Step 10 names that commit, and the "do not depend"
    claim is removed.
  - **RF2:** size and limits entries are removed, and plans name an allowed
    test with `Allowed large test: <path>`, in both the skill and the
    standard.
  - **RF3:** the re-arm delay is clamped to between 1000 and 2147483647 ms,
    with a test that the executor mutation-checked.
  - **RF4:** both doc sentences are corrected.
- **Independent rerun:**
  - `node --test tests/integration-check.test.mjs tests/host-test-lock.test.mjs`:
    34 pass, 0 fail.
  - Strict validation: valid.
  - `git diff --check` against the merge base: clean.
- **New findings:** none.
- **Acceptance preview:**
  - AE-1 to AE-4 are satisfied (evidence.md, plus this rerun).
  - Live checks: the disposal check is waived by the owner (B); the
    `timed-out` wording needs none, because it is meaning-neutral.
  - The full declared check runs at Change Complete.
  - **HA-1 (the upgrade notes are actionable) is pending with the owner.**
- **Result:** delivery verified; acceptance awaits HA-1.

## Acceptance

- **Human Acceptance 1:** accepted by the owner on 2026-11-19 ("Appprve and
  complete"), after reading the upgrade notes.
- **Change Review:** accepted at `f5d1108d` (record commit follows).
- **Owner direction:** complete the change.
