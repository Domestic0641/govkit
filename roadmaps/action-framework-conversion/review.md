# Action framework conversion: roadmap review

## Current baseline

The roadmap was confirmed, reviewed and published on 2026-10-28. That
episode, with the owner's confirmation, the standards check and the
improvement scan, is in the
[review history](review-history/2026-10-28-initial-roadmap-review.md).

## A4a proof correction (2026-10-28)

- **Origin:** Finding 2 of the `action-framework` runtime roadmap's review.
  A4a's proof said the runtime's first card run (B1) uses `idea.intent` as
  adopted in A4a. This roadmap's concurrency table runs B1 straight after
  A5, so B1 runs before A4a exists.
- **Owner approval:** given in conversation on 2026-10-28 ("Yes, do the
  correction").
- **Base:** `main` at `1bbcf4b8ea53`.
- **Correction:** A4a's primary real-use proof is now this: the runtime's
  renderer (C1) renders `idea.intent` from the adopted text and reproduces
  the card that B1 ran on the draft. Nothing else changed.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Verification, in the same context.
  - **Result:** The new line agrees with the concurrency table, with the
    runtime roadmap's B1 and C1, and with the principle that the runtime
    builds only from adopted text. No other finding. Stable.
- **Validation:** the roadmap organization test, a local link check and
  `git diff --check`.

This record grants no implementation, planning or other lifecycle authority.
