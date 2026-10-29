# Action framework conversion: roadmap review

## Current baseline

The roadmap was confirmed, reviewed and published on 2026-10-28. Closed
episodes are in the [review history](review-history/README.md).

## B1 design inputs (2026-10-29)

- **Source:** the runtime's B1 run
  ([runtime-hand-rendered-card-run](../../openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run)),
  through the runtime roadmap's
  [B1 design inputs](../action-framework/b1-design-inputs.md).
- **Owner approval:** "Approve" (2026-10-28) for this follow-up. The owner
  then pointed out that the approval principle is not new: it is the
  existing `planning.protected-meaning` rule (and v1's planning standard).
  The revised strategy, approved with "Yes" (2026-10-29), adds no new
  principle.
- **Changes:**
  - **A3:** an "Input from B1" bullet: apply the existing protected-meaning
    rule to `idea.intent` (the decision boundary for objectives and one
    stop), plus the other A3 and A4a questions, including H7.
  - **A4a:** a note that its proof wording may change to the card the
    runtime's B1b accepts.
  - **A6:** a related-targets view as an input.
  - **Concurrency table:** B1b is added after B1.
- **Unchanged:** items, order, dependencies, boundaries and proofs. No
  improvement packets are used.
- **Review:** automatic entry, bounded coverage, Focused rigor in the same
  context.
  - **Stage 1:** (1) No redesign: each addition is an input or a note. (2)
    A3's boundary still sends questions needing new design to their owning
    item. (3) The wording matches the runtime roadmap's corrected principle.
    No findings.
  - **Stage 2:** Stable.

## Routing, session and scope correction (2026-10-28)

- **Owner direction and approval, given in conversation on 2026-10-28:**
  - Routing must be seamless from cutover, in the same context or a fresh
    one.
  - The per-turn binding exists to catch the owner redirecting outside the
    frame.
  - Session management should move from Paseo into Pi, as part of a general
    rule to move things upstream.
  - Escalation should climb to higher models with retries, and ask the owner
    beyond a set point.
  - The owner then approved all recommendations: "I agree with all of your
    recommendations. Please go ahead."
- **Base:** `main` at `8422cbb6`.
- **Changes:**
  - **Source direction:** the four points above are recorded.
  - **Principles:** a new principle, "Move things upstream", is added.
  - **Cutover line:** two items move before cutover:
    - automatic route launches through one launch interface, with the
      session metadata entry;
    - the per-message scope check.
  - **After cutover:** the list now reads:
    - the escalation ladder and inbox;
    - Pi-native session creation, only if B3 fails it;
    - the session graph and panel;
    - the isolated-review tuning.
  - **A6:** renamed, and it now has six parts:
    - the session metadata entry (a label, not a binding), alongside the
      session index and fork;
    - automatic route launches;
    - the per-message scope check, which replaces the integrity binding,
      with confirmation that admission covers its protection.
    A6 also gains a baseline input (today's handoff helper, model roles and
    Pi extension), a proof case for launch and scope, and a split rule in
    case it is too large for one change.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Focused.
  - **Isolation:** same context.
  - **Stage 1:**
    1. **Duplicated list.** The after-cutover list repeated the older one.
       **Corrected** to one list.
    2. **Consistency with the runtime roadmap.** The runtime roadmap's B3,
       R, C3 to C6 and cutover line must carry the matching changes. That is
       the next, separately committed correction under the same owner
       approval. Not a finding here.
    3. **Overlap.** The escalation ladder, inbox, graph and panel stay
       outside A6, as the revised owner-configured models roadmap's items.
       No finding.
  - **Stage 2:** Stable.
- **Validation:** the roadmap organization test, a local link check and
  `git diff --check`.

## A5 completion reconciliation (2026-10-28)

- **Owner direction and approval:** after Change Complete archived
  `bootstrap-openspec-kit2`, the owner said "Action those now" and, on the
  proposed edit set, "Approve". The approval covered publication to `main`
  after a stable review. It excluded the `osgk-design` prose in the
  owner-configured models roadmap, which is a separate collection.
- **Base:** `main` at `e628eea5`.
- **Changes (A5 and the draft paragraph only):**
  - **Outcome:** describes the sorted result and the read-only front end.
  - **Dependencies:** drops "the preparation in `osgk-design` is done".
  - **Boundaries:** states what happened: history kept as
    `archive/osgk-design`, service repointed, `osgk-design` deleted.
  - **Draft and handoff paragraph:** past tense, now at the workspace paths.
  - The Status line was set to Done by Change Complete.
- **Review (Verification, context-integrated):** each added fact was checked
  against the change's `evidence.md`, the `vps-infra` registration and the
  deleted source. Priorities, sequence, dependencies and other items are
  unchanged. No finding. Stage 2: stable.

This record grants no implementation, planning or other lifecycle authority.
