# Delivery findings

## Review Finding 1: Make guide publication conditional on a method-valid pair

- **Source:** Isolated Change Review Stage 1.
- **Severity:** Critical.
- **Concern:** The delta unconditionally requires the human guide to explain
  the paired method, while the reviewed design, tasks, and delivered evidence
  correctly prohibit publishing an invalid method as validated.
- **Evidence:** The first pair was invalid and the guide remained unchanged.
  Structural archive applicability passes, but delivery does not satisfy the
  unconditional guide sentence.
- **Disposition:** Accepted as a plan correction. Make guide publication
  explicitly conditional on a method-valid Phase 2 result. Preserve the
  natural-shadow workflow and do not publish the failed method as reusable.
- **Roadmap effect:** None.
- **Route:** Change Update, bounded Plan Review, Change Execute, then return to
  the originating Change Review.

## Review Finding 2: Qualify the CLI route before isolated dispatch

- **Source:** Isolated Change Review Stage 1 and owner Direction during
  presiding Stage 2.
- **Severity:** Critical.
- **Concern:** The scored generation began before the complete CLI/report path
  had demonstrated a readable output. Treatment then produced no readable
  JSON, and the frozen no-retry rule correctly made the pair invalid.
- **Owner Direction:** Split the protocol into two phases. Phase 1 runs the CLI
  directly in the cloned repository in the presiding context and inspects its
  output to ensure the route works. Only after Phase 1 passes may Phase 2
  dispatch isolated control and treatment agents to test accuracy and utility.
- **Disposition:** Accepted exactly. Phase 1 is setup/admission evidence, not a
  scored observation. It must validate the complete command, readable report
  schema and selected fields, exit/result status, and privacy-safe diagnostics
  against expected structural answers before assignments are frozen. A failure
  stops before isolated dispatch. A passing Phase 1 creates a new frozen
  Phase-2 generation identity; it does not validate accuracy or utility.
- **Roadmap effect:** None. Item 3's outcome and disposition set are unchanged.
- **Route:** Change Update, bounded Plan Review, Change Execute, then return to
  the originating Change Review.

## Review Finding 3: Preserve a checkable privacy-safe evidence trace

- **Source:** Isolated Change Review Stage 1.
- **Severity:** Critical.
- **Concern:** The evidence preserves narrative aggregates and command counts,
  but not enough exact privacy-safe arm, diagnostic, per-field utility, Fresh
  Reader, or validation detail to substantiate checked tasks 4.2, 4.4, 5.1,
  and 6.2.
- **Disposition:** Accepted as a plan correction. Reopen affected task-ledger
  work. Require a minimal privacy-safe record of each phase/run identity,
  command class and terminal status, safe error class, source categories,
  per-field accuracy and utility disposition, timing where observable,
  admission/exclusion decision, Fresh Reader packet/profile facts, exact
  validation commands, and limitations. Do not retain chain of thought,
  transcripts, secrets, private paths, or unrelated logs.
- **Existing evidence:** Preserve the invalid generation and all narrower
  supported catalog, generation, cleanup, and validation results. Mark missing
  arm-level details unverified or inadmissible rather than reconstructing them.
- **Roadmap effect:** None.
- **Route:** Change Update, bounded Plan Review, Change Execute, then return to
  the originating Change Review.

## Stage 2 result

The delivery is not acceptance-ready. The catalog rewrite and machine-contract
preservation pass, but the invalid experiment establishes neither packet
accuracy nor utility and qualifies no entry route. Human Acceptance must not
open. The owner-directed two-phase correction is exact enough for Change
Update and creates no strategic roadmap effect.
