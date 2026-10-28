# Action framework conversion: roadmap review

## Current baseline

The roadmap was confirmed, reviewed and published on 2026-10-28. Closed
episodes are in the [review history](review-history/README.md).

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

This record grants no implementation, planning or other lifecycle authority.
