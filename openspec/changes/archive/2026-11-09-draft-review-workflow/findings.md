# Findings: draft-review-workflow

W is `roadmaps/action-framework-conversion/workspace/`, C is this change
folder.

## Change Review round 1

### Preflight

- **Entry:** automatic, the Change Execute return (delivery checkpoint
  `7bc6081a`, `execute:`; tasks 1.1 to 7.2 complete). Provenance:
  `automatic`.
- **Placement:** branch `change/draft-review-workflow`, merge base
  `9fd9aedd` (equal to `main`), tip `7bc6081a`, worktree clean; this
  planner session.
- **Diagnostics:** OpenSpec preflight `ok`, `ready`, 1.14.1;
  `openspec status` planning complete; `openspec instructions apply`
  `all_done`, 14 of 14 tasks; `openspec validate --strict` valid;
  `git diff --check` against the merge base clean.
- **Pre-integration record:** `pass`, tree `d97321a4`;
  `matchesCheckpoint(d97321a4, 7bc6081a, {change})` returns `true`.
  `.osgk/integration-check.yaml` unchanged from base.
- **`skip_specs`:** `true`, as Plan Review approved. Delivery writes only
  the conversion workspace and this change folder, so no accepted
  requirement or scenario is affected.
- **Count and coverage:** round 1 of the first count (no earlier
  `findings.md`); coverage `new` (first complete delivery); rigor Focused.
- **Stage 1:** isolated, read-only. `session-handoff.mjs start --kind
  change --coverage new --round 1` first refused with
  `review-identity-missing` (no `--baseline`; nothing launched); the
  corrected command added `--baseline 098fc54e`, the approved-plan
  commit. Session `bf9d7cc6-424e-4f23-9494-d8e3ba2d9e57`, provider
  `pi-reviewer`, `claude-bridge/claude-opus-5-5` high, requested equal to
  observed (planner role, change layer). Validation: markers and
  Limitations found, 9,857 bytes, no problems. Cleanup `true`, post-check
  `completed`.

### Stage 1 result (summary)

The reviewer confirmed boundaries, checker results, items 7, 11, 30 and
43 (a), the documentation-family scenarios, the `plan-faithful` wording,
item 29's authority and the sitting records. It raised four findings,
CR1 to CR4, and these limitations: it ran no commands and relied on
recorded outputs; it did not read the ledger, distillation, catalogue
additions, `sources.txt`, audit parts 1 to 4, the run examples or the
kit sources, relying on S3's audit for those; R2's additions (after S3's
audit) were checked for fidelity to the owner's words only, not for
soundness.

- **CR1.** Held item H-K8 goes beyond the wording the owner approved:
  "grouped into one" (approved: "may be grouped"), "run in parallel" and
  "the executor … does not re-split them" (not approved; they decide
  execute behaviour, A1b's).
- **CR2.** The "Continue" messages that resumed S2 and S3 are attributed
  to the owner only "presumably".
- **CR3.** Contradictions in held text and examples: the reach lists, the
  idea-ledger disposition template's comment against its header, and the
  disposition example's summary and comment against its Route and Round
  sections.
- **CR4.** `for-owner.md` still opens with the pre-answer position ("a yes
  changes nothing"; question 1 "Drafted as (a), marked pending").

### Stage 2 (presiding planner)

Each finding was checked against the files at `7bc6081a`.

| Label | Disposition | Class and reach | Evidence |
|---|---|---|---|
| CR1 | Accept. H-K8 (`drafts/review.mapping.md` line 140) says "small related tasks are grouped into one", "Independent tasks are marked so and run in parallel" and "the executor chooses the sessions and does not re-split them". The approved sentences (`for-owner.md`, Owner answers, question 1) say "Tasks that can run independently are marked so, and dependent ones are in order. Small related tasks may be grouped." and nothing about parallel runs or re-splitting. G8's row (line 17) also drops "may". Remedy: align H-K8 and G8's summary with the approved sentences; check H-K6 and H-K7 the same way. With that, "as approved" in `evidence.md` 6.2, HANDOFF and STATUS becomes true. | fidelity; delivery | mapping lines 17, 140; for-owner Owner answers 1 |
| CR2 | Accept. Not a draft defect: a gap in the run's authority record. Needs the owner's word: did they send the "Continue" messages to S2 (`5f074735…`) and S3 (`c4d93026…`, twice)? Record the answer in `evidence.md` 3.1 and 4.2, or record the messages as unattributed with that limitation. | record; owner fact | evidence 3.1, 4.2, Deviations 1 |
| CR3 | Accept, narrowed. Confirmed: the idea-ledger disposition template's comment lists `plan | delivery` while its header (line 17) and the idea-ledger item allow only `objective | research | sequence | meaning | none`; the example's summary says "execution stopped at d8e4f21" while its Route section says no execution was live; its comment calls entry 8 "a second delivery review" while its Round section calls it the first review of the complete delivery. Narrowed: the Write rules (`drafts/review.md` lines 310, 359; held H-I2, H-I4) list the per-line layer, where `none` does not apply; the gap is that neither says the entry's `reach` is the earliest accepted line's layer or `none` when every line was rejected or overtaken (the `resume` route sets `none`). Remedy: those clarifications, mechanical. | fidelity; delivery | templates and example lines cited above |
| CR4 | Accept. `for-owner.md` line 16 ("a yes changes nothing") and line 86 ("Drafted as (a), marked pending") are untrue after the owner's answers, and Human Acceptance 1 sends the owner to this sheet. Remedy: one line under the opening saying the questions are kept as asked and the Owner answers at the end supersede them. | fidelity; delivery | for-owner lines 16, 86 |

- **Roadmap:** none.
- **Plan:** no plan defect in the drafts' meaning. The plan gives Change
  Review corrections no writer: drafts are written only by sittings, each
  from an approved task file, and the confirmed meaning allows zero to two
  remediation sessions, both used (R1, R2).
- **Owner decision needed:** (1) CR2's attribution; (2) who makes the
  corrections for CR1, CR3 and CR4. Recommended: a new Change Execute
  session (worker role, Opus 5.5 high) makes these text corrections
  itself, inside the change's Boundaries, launching no sitting; it reruns
  the checkers, the K checks, validation and the pre-integration check,
  then returns here for a bounded round 2. Alternative: a correction
  sitting with its own task file, through Change Update and Plan Review
  first.
- **Acceptance:** not ready; Human Acceptance 1 stays pending.

### Owner decision (2026-11-09)

- **Owner's words:** "Approve . I sent the continue messages"
- **CR2:** resolved. The owner sent the "Continue" messages that resumed
  S2 and S3 (both S3 resumptions). Recorded in `evidence.md`, Change
  Review round 1. No correction remains.
- **Corrections:** approved as recommended. A new Change Execute session
  (worker role, `claude-bridge/claude-opus-5-5` high) makes the CR1, CR3
  and CR4 corrections itself, inside the change's Boundaries, launching no
  sitting.

### Correction handoff to Change Execute

Delivery baseline `7bc6081a`; review record `43683917` and this entry.
Implementation-only; no plan, task file, design or proposal changes.

- **CR1.** In `W/drafts/review.mapping.md`:
  - H-K8's exact text: replace "Independent tasks are marked so and run
    in parallel; dependent tasks are in order; small related tasks are
    grouped into one. The writer sizes the tasks; the executor chooses
    the sessions and does not re-split them." with the approved
    sentences: "Tasks that can run independently are marked so, and
    dependent ones are in order. Small related tasks may be grouped."
    Keep its first two sentences and its parenthesis.
  - G8's row (line 17): "small related tasks grouped" becomes "small
    related tasks may be grouped".
  - Check H-K6 and H-K7 against `for-owner.md` › Owner answers, question
    1, the same way: they may restate only what the approved proposal
    says. Correct any clause that goes further, and record each change.
- **CR3.**
  - `W/drafts/templates/idea-ledger/review-disposition.md` line 1: the
    reach list in the comment becomes `objective | research | sequence |
    meaning | none`, as the header.
  - `W/drafts/review.md`, the two "Review disposition entry" Write rules
    (lines 310 and 359) and their held items H-I2 and H-I4: add that the
    entry's `reach` is the earliest layer any accepted line reaches, or
    `none` when every line was rejected or overtaken.
  - `W/drafts/templates/examples/change-ledger/review-disposition.md`:
    the summary (line 17) must agree with the Route section (no
    execution was live, so nothing was stopped), and the comment (line
    3) must call entry 8 the first review of the complete delivery, as
    the Round section does.
- **CR4.** `W/conversion/review/for-owner.md`: one line after the opening
  paragraph (line 16): the questions are kept as asked; the Owner answers
  at the end supersede them, and question 1 was not drafted as (a).
- **Preserved:** everything else in the delivery.
- **Checks after:** review checker 0 problems and 0 warnings, normal and
  strict; planning, frame and change equal to D6 (change warnings 25);
  `git diff --quiet 9fd9aedd -- openspec-kit2/` exit 0;
  `check-framework.mjs` 41 `ok`; `check-server.mjs` 0 problems, 4 draft
  actions; `openspec validate --strict`; whitespace against the merge
  base; a fresh pre-integration check recorded in `evidence.md`.
- **Records:** the correction and its checks go in `evidence.md`; the
  delivery returns to this planner for Change Review round 2 (bounded).

## Change Review round 2

### Preflight

- **Entry:** automatic, the Change Execute correction return (checkpoint
  `911b5649`, `execute: … corrections CR1 CR3 CR4`). Provenance:
  `automatic`.
- **Placement:** branch `change/draft-review-workflow`, merge base
  `9fd9aedd`, tip `911b5649`, worktree clean.
- **Diagnostics:** `openspec instructions apply` `all_done`, 14 of 14;
  `openspec validate --strict` valid; `git diff --check` against the merge
  base clean; `.osgk/integration-check.yaml` unchanged.
- **Count and coverage:** round 2 of the first count; `bounded` (a
  correction that replaces neither the result nor its framing); Stage 1 in
  this session, no helper call. Scope: the changed surfaces and dependent
  proof.

### Stage 1 (context-integrated)

- **CR1:** H-K8 now carries the approved sentences; G8's row, the
  `review.planning` notes (`drafts/review.md` line 102) and G8's departure
  in `distillation.md` now say "may be grouped". The two extra places carry
  the same dropped word and are within CR1's remedy. No file states "run
  in parallel", "re-split" or "grouped into one". H-K6 unchanged, faithful.
  H-K7 omits "and changes no meaning", as Execute noted: not a defect,
  since the adopted `review-plan-fidelity` already requires the specs and
  tasks to carry the proposal and design "no more and no less", which is
  that condition.
- **CR3:** the idea-ledger template comment's reach list equals its
  header; both Write rules state the entry's `reach`, including `none`;
  H-I2 and H-I4 take their text from `drafts/review.md`; the example's
  summary and comment agree with its Route and Round sections. Resolved.
- **CR4:** the superseding line is in `for-owner.md` after the opening
  paragraph. Resolved.
- **Checks:** Execute's recorded outputs in `evidence/cr1/` (review 0/0
  both modes; others equal to D6; K checks; validation; whitespace) are
  consistent with the diff, which touches no checker input beyond the six
  W files.
- **CR5 (new).** The recorded pre-integration `pass` (tree `703bf9c3`) does
  not match the checkpoint: `matchesCheckpoint(703bf9c3, 911b5649,
  {change})` returns `false`. `git diff --stat 703bf9c3 911b5649^{tree}`
  shows `evidence.md` (excluded) and
  `evidence/cr1/pre-integration-check.txt` (46 lines, the check's own
  output log, added after the run). Nothing else differs.

### Stage 2 (presiding planner)

| Label | Disposition | Class and reach |
|---|---|---|
| CR1, CR3, CR4 | Resolved by `911b5649`. | — |
| H-K7 note | No finding (reason above). | — |
| CR5 | Accept. Under the review rule a mismatched record is unresolved unless the owner waives it. The only difference is the check's own output log, so the checked delivery is the delivered one. Options: (1) owner waiver, recorded as waived, not passed; Change Complete's gate runs the check again in any case. (2) A new Execute correction removes `evidence/cr1/pre-integration-check.txt` (its summary is already in `evidence.md`), then round 3. | record; delivery |

- **Batch:** CR5 is this count's one introduced defect batch.
- **Recommended:** option 1.
- **Acceptance:** ready once CR5 is waived; Human Acceptance 1 pending.

### Owner decision (2026-11-09)

- **Owner's words:** "Okay, I mean I reviewed it. I reviewed the drops. They look good. Um and I do waive the um I waive the um CR5."
- **CR5:** **waived**, not passed. The recorded pre-integration pass (tree
  `703bf9c3`) differs from delivery `911b5649` only by its own output
  log `evidence/cr1/pre-integration-check.txt` (and the excluded
  `evidence.md`). Change Complete's gate runs the check again.
- **Stage 2:** stable. No open finding. Acceptance ready; Human
  Acceptance 1 recorded in `evidence.md`.
