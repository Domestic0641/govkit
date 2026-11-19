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
