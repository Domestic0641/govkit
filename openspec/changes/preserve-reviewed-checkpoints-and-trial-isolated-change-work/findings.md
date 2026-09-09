# Change Review Findings

## CR7-01: Lifecycle consumers omit required lineage invocation timing

- **Source:** External owner-operated Change Review Stage 1 at published
  checkpoint `3a21423039907a3d057d2b1d018a7eff070e3543`.
- **Assessment:** Confirmed blocking implementation underdelivery. Initiate,
  Plan Review, Update, Change Review, and Completion link Operations but do not
  consistently state when their lifecycle invokes it. Completion also lacks an
  ordered **A** -> **C** -> **M** integration and cleanup path.
- **Disposition:** Accepted. Add only lifecycle timing, inputs, consequences,
  authority, and stops; keep all common Git commands and predicates in
  Operations.
- **Route/status:** Owner approved bounded remediation through Plan Review ->
  Change Execute -> this Change Review. Open.

## CR7-02: Managed kernel weakened latest-frame selection

- **Source:** Same external Stage 1 packet.
- **Assessment:** Confirmed blocking regression. Removing `latest` from the
  managed kernel weakens Governance's current-frame selector and was not needed
  for Item 7.
- **Disposition:** Accepted. Restore `latest visible governed frame` in both
  synchronized copies without broader rewriting.
- **Route/status:** Bounded Execute remediation approved. Open.

## CR7-03: Plan Review delta carries contradictory first-plan scenarios

- **Source:** Same external Stage 1 packet; confirmed against the accepted and
  delta Plan Review specifications.
- **Assessment:** Confirmed protected-plan/specification defect. The stale
  generic scenario conflicts with the specific Verification-tier rule.
- **Disposition:** Accepted. Preserve the required scenario name but narrow its
  condition to higher-rigor first plans, eliminating the conflict while
  preserving the reviewed specific behavior and archive applicability.
- **Authority:** Owner approved the exact correction and Change Update -> Plan
  Review -> Change Execute -> Change Review sequence.
- **Route/status:** Change Update applied the plan correction; bounded Plan
  Review confirmed the corrected scenario is coherent and archive-applicable.
  Resolved in the plan; delivery remediation remains open under `CR7-01`,
  `CR7-02`, and `CR7-04`.

## CR7-04: Thin-consumer and exact-checkpoint evidence is incomplete

- **Source:** Same external Stage 1 packet.
- **Assessment:** Confirmed blocking proof defect. The focused test proves link
  presence but not lifecycle invocation, and the evidence record elevates that
  result while leaving final checks prospective.
- **Disposition:** Accepted. Strengthen the affected focused assertions, correct
  the claim, and record final results against the successor delivery checkpoint.
- **Route/status:** Bounded Execute remediation approved. Open.

## Combined impact

The accepted correction preserves the shared Operations architecture and adds
no registry, helper, controller, framework, permission, external effect, or
roadmap change. Existing Git fixture results remain reusable because their code
basis and assumptions do not change. Acceptance is blocked until all four
findings resolve and the two planned Human Acceptance observations are
presented after technical stability.

## Bounded Plan Review return

- **Baseline:** `b36580407e8a2015fec3563a1c2aae91aa273909`, the linked
  plan-correction successor to published delivery `3a21423`.
- **Coverage/rigor:** `bounded`; Focused; context-integrated Stage 1. Only the
  corrected Plan Review scenario, four remediation tasks, and their direct
  evidence consequences changed.
- **Archive applicability:** Passed. The `MODIFIED` requirement retains all
  nine accepted scenario names; `First complete plan arrives` now has a
  higher-rigor condition consistent with the existing simple and higher-rigor
  scenarios. Strict OpenSpec validation passes.
- **Minimum sufficiency:** The plan retains common Git mechanics in Operations
  and adds only lifecycle-local timing plus focused proof. No registry, helper,
  framework, new permission, external effect, or roadmap change is introduced.
- **Result:** Stable corrected plan. The owner-approved sequence supplies
  authority to continue to Change Execute remediation and then return here.
