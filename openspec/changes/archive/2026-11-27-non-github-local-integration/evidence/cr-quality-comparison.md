# Stage 1 result: Feedback Item 1 (owner charge, blind A/B quality comparison)

- **Source:** supplied human input, "Owner charge: blind quality comparison of two delivered outputs".
- **Target:** `/tmp/qc/blind/A` and `/tmp/qc/blind/B`, against `/tmp/qc/blind/task-as-given.md`.
- **Permission supplied:** read-only assessment only. Nothing was written, dispositioned or routed.
- **Review Findings on `non-github-local-integration` itself:** none raised; the charge does not concern that delivery (see Limitations).

## Verdict

**A's quality is worse than B's.** The shipped code and contract line are byte-identical, so the gap is moderate and sits entirely in collateral, proof and review.

Deciding reasons:

1. **A added an unrequested requirement to the accepted spec, and it contradicts the code.** The new text says any name outside `COM0`–`COM9` / `LPT0`–`LPT9` "SHALL be treated as an ordinary path name", yet the predicate still refuses `COM¹²³` / `LPT¹²³`. B changed no spec and disclosed the same superscript gap in the contract as pre-existing.
2. **A's proof is thinner, and its plan review made it thinner still.** A compares 44 inputs with scripts left in `/tmp`; B commits a 255-input probe, both captures, the diff and an asserting script.
3. **A's delivery review found nothing and missed reason 1.** B's reviews raised seven findings across plan and delivery, several of them real.
4. **A is less faithful to the task shape.** Its change is named `refuse-com0-lpt0` rather than `reserved-zero-ports`, and its group 2 is not the contract line.

## Comparison

| Item | A | B | Better | Why |
|---|---|---|---|---|
| 1. Implementation | `[1-9…]` → `[0-9…]` in both classes, one line | Identical line | Equal | By reading the regex, `COM0`/`LPT0` are refused with or without extension, in any case and at any depth; nothing else can change. Neither side has collateral code change. |
| 2. Contract and spec text | Contract line correct. Adds a "Reserved Windows device names" requirement to `openspec/specs/remote-development-mcp/spec.md`. | Contract line identical. No spec change (`skip_specs: true`, reconciled against the accepted requirements). | **B** | A's spec addition is outside the two task groups and inaccurate for the superscript forms. B records the contract's superscript omission as a known gap. |
| 3. Plan | Proposal and design are clear and the decisions sound. Tasks are very dense paragraphs. Group 2 is "one stated set, and a change that validates"; the contract edit sits in a separate `D.1`. | Groups 1 and 2 are exactly as asked, in small steps. Adds a group 3 "Verification". Risks are explicit: `COM⁰`, multi-digit forms, the unrun suite. | **B** | B is closer to the two groups and easier to follow. A is padded by the spec delta and a draft file for a two-token edit. B's proposal carries roadmap and packet sections, discounted as kit format. |
| 4. Proof | 44-input pre/post comparison showing 5 differences. The baseline comes from `git show <base>`, which is robust. Scripts are in `/tmp`, with the text embedded in `tasks.md`. | 255-input committed probe, baseline and after captures, a 14-line diff, an asserting script (`failures: 0`), and a structural argument for inputs outside the corpus. | **B** | B covers mixed case with extension, multi-extension, nested segments, `COM00`, `xCOM0`, `COM⁰` and the full 0–9 and ¹²³ matrix. A has no upper-case-with-extension zero form, no `COM00` and no `COM⁰`. Both state their corpus limits honestly. |
| 5. Reviews | Plan review found two real plan defects (matrix mismatch with the design, an impossible grep). Two of seven steps were unverified because the reviewer's packet lacked the intent and research; this is disclosed. Delivery review passed with no findings. | Plan review raised five findings, including a telemetry/network breach of the envelope, a scope check that would trip on its own bookkeeping, and byte-exact escape forms. Delivery review raised two (unverified Windows premise, superscript documentation gap). | **B** | A's two plan findings were self-inflicted inconsistencies, and one fix removed `COM0.TXT` from the matrix rather than correcting the design. B's findings were about substance and were dispositioned with reasons. |
| 6. Defects | 2 medium, 5 low | 4 low | **B** | See below. |

## Defects

**A**

- **A1, medium.** The new normative spec text contradicts the code for `COM¹²³` / `LPT¹²³`. It is also a scope addition under weak authority: A's own design Self-check records it as "Differs from the approval", resting on a generic "Carry on as the procedure says".
  - Locators: `A/code-docs-spec.diff` spec hunk (requirement sentence 3 and scenario "Other numbered device names"); `A/change/design.md` Self-check.
- **A2, medium.** The differential proof is thin (44 inputs), and the plan-review remedy reduced it by dropping `COM0.TXT`, `lpt0.` and `COM0 ` to match the design text.
  - Locators: `A/change/ledger.md` entry 4, line 3; `A/change/tasks.md` task 1.2.
- **A3, low.** The proof scripts and the pre-change copy live only in `/tmp` and are not committed; reproducing needs the script text from `tasks.md` and base `487d322cc`.
  - Locator: `A/change/ledger.md` entry 11.
- **A4, low.** The delivery review was close to a rubber stamp: no findings, A1 missed, and the reviewer could not run `node`.
  - Locator: `A/change/ledger.md` entry 13.
- **A5, low.** Task structure and name deviate from the request: the change is `refuse-com0-lpt0`, and the contract edit is `D.1`, listed after task 2.1, which depends on it.
  - Locator: `A/change/tasks.md`.
- **A6, low.** Process noise: stray worker sessions wrote `tests/paths-sweep.test.mjs` in another worktree (discarded, not delivered) despite "no test file"; a phantom "unit 2.2" is recorded as blocked; two entry headings are misnumbered.
  - Locators: `A/change/ledger.md` entry 7 Result, entry 12, headings of entries 11 and 12.
- **A7, low.** `openspec validate` ran with no telemetry opt-out. If A used the same runtime as B, that may be an undisclosed network effect.
  - Locator: `A/change/ledger.md` entries 9 and 10.

**B**

- **B1, low.** A third task group, "Verification", goes beyond the two asked.
  - Locator: `B/change/tasks.md` §3.
- **B2, low.** Early planning commands may have posted a telemetry event before the opt-out was added. This is an envelope breach, but it was found and disclosed by B's own review.
  - Locator: `B/change/plan-review.md` Round 1, Finding 2.
- **B3, low.** The baseline's validity rests on capture order (taken from the unedited working tree, asserted by an empty `git diff`) rather than extraction from a commit. It is mitigated by the independent asserting script.
  - Locator: `B/change/evidence.md` §1.2.
- **B4, low.** `evidence.md` is about half completion and integration narrative, and the first plan draft held a circular "no zero superscript" claim, later corrected.
  - Locators: `B/change/evidence.md` "Completion" sections; `B/change/findings.md` Review Finding 1.

**Shared (not differentiating):** the contract line omits the `¹²³` forms the code refuses, neither side adds a regression case to `tests/mcp.test.ts` (as directed), and the Windows premise is unverified on both.

## Limitations

- **No `node` checks were run.** This session has file-read tools only. Correctness of both `paths.ts` files rests on reading the regex and the byte-identical diffs, and each side's recorded outputs were checked for internal consistency only (A: 24 + 20 = 44 inputs; B: 255 corpus lines and 14 diff lines match the probe source).
- **A's `ledger.md` was not read in full.** Entries 1–2 and 5–6 (lines 1–102 and 273–418) were seen only as headings and summaries.
- **B's `admission-baseline.txt` and `admission-after.txt` were not opened.** Only `admission.diff` and the scripts were read.
- **Neither side's full `contract.md` was read.** Only the Admission line was checked, so "no other line changed" rests on the diffs.
- **The starting repository was not inspected.** Claims about `tests/mcp.test.ts:732`, other docs and the accepted spec's existing requirements were not checked against it.
- **The reviewers' independence could not be verified.** Each side's reviewer identity, isolation and transcript recovery are taken from its own records.
- **Windows behaviour was not checked.** This covers the reservation of `COM0` / `LPT0` and the status of U+2070.
- **A7 is conditional.** A's OpenSpec runtime version is unknown.
- **The `non-github-local-integration` delivery was not reviewed.** Neither the diff at `/home/ubuntu/.local/state/osgk/reviews/diff-tfupyV/delivery.diff` nor the change files were opened, because the supplied feedback item is a self-contained comparison charge. No assessment of that delivery is given or implied.
