# Action framework runtime: roadmap review

## Current baseline

The roadmap was confirmed, reviewed and published on 2026-10-28. Closed
episodes are in the [review history](review-history/README.md).

## Routing, session and scope correction (2026-10-28)

- **Owner direction and approval:** given in conversation on 2026-10-28.
  - Routing must be seamless from cutover.
  - A per-message scope check replaces the integrity binding.
  - Session management moves upstream into Pi.
  - The escalation ladder comes after cutover.
  - The owner then said: "I agree with all of your recommendations. Please
    go ahead."
- **Base:** `main` at `ec105fad`, which includes the matching conversion A6
  correction.
- **Changes:**
  - **Source direction:** the owner direction above is recorded.
  - **Principles:** a new principle, "Move things upstream".
  - **Cutover line:** automatic route handoffs and the scope check are added
    as needed before cutover. The escalation ladder, the inbox and
    conditional Pi-native creation are added to the after-cutover list.
  - **B3:** adds the Pi-native creation test. Its result chooses the launch
    backend.
  - **C3 to C6:**
    - Every route hands off automatically through today's `session-launch`.
    - The proofs include no manual handoff step.
  - **R:** now builds five parts. The two new parts are the launch interface
    and the per-message scope check. It also gains:
    - a matching proof;
    - a split rule in case it is too large for one change.
  - **C7:** automatic handoffs must need no more owner steps than v1's.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Focused, in the same context.
  - **Stage 1:**
    1. **Building before A6 is adopted.** C3 to C6 hand off before
       conversion A4b adopts A6's launch design. This keeps the rule that
       the runtime builds only from adopted text, because they use the
       current kit's existing `session-launch` helper as it is. R later
       moves them behind A6's interface without changing the routes. No
       finding.
    2. **Consistency with the conversion roadmap.** B3's fallback, R's five
       parts and the after-cutover list match conversion A6 and its cutover
       line at `ec105fad`. No finding.
    3. **Promotion rule.** v1's automatic handoffs are the baseline, so
       seamless routing is part of the cutover bar, not an extra. No
       finding.
  - **Stage 2:** Stable.
- **Validation:** the roadmap organization test, a local link check and
  `git diff --check`.

This record grants no implementation, planning or other lifecycle authority.
