# Findings: clean-planning-mapping

## Round 1 (automatic, from Change Execute)

### Preflight

- **Entry provenance:** automatic, the Execute return at delivery checkpoint
  `047662f4` (base `5ecaeea7`, plan checkpoint `2836b7d1`, branch
  `change/clean-planning-mapping`, worktree clean).
- **Diagnostics:** `openspec status --json` reports `isComplete: true`;
  `openspec instructions apply --json` reports 17 tasks, 0 remaining; strict
  validation passes; `skip_specs: true` with no delta files and no accepted
  requirement touched (the workspace is non-normative).
- **Pre-integration record:** `evidence.md` records `pass` on tree
  `1a3e492e`. `matchesCheckpoint("1a3e492e", "047662f4", { change })`
  returns **false**: the trees differ in `evidence.md` (allowed) and in
  `evidence/pre-integration-check.txt`, the check's own captured output,
  added after the run. The rule admits only `evidence.md`. Unresolved finding
  (CR-4 below). `.osgk/integration-check.yaml` is unchanged between the base
  and the tip.
- **Round count:** round 1 of the first count. Coverage `new`.
- **Rigor / Stage 1:** Focused, isolated read-only, on the pair the plan names
  (design D1): `paseo-session: contained (pi-reviewer)`, requested and
  observed `claude-bridge/claude-fable-5-1` at high, selection source
  owner-named; session `a4c52abf-80fd-40b8-874e-d25b937685e6`, title
  "Review #1 [b3fd4f02]"; baseline `2836b7d1`; cleanup true; post-check
  completed (cannot detect pushes, writes outside the reviewed worktree, or
  changes to other branches, worktrees or the stash). Validation: markers and
  Limitations found, 11308 bytes, no problems. Usable.

### Stage 1 (isolated, verbatim)

> # Change Review Stage 1: clean-planning-mapping
>
> **Target:** `change/clean-planning-mapping@047662f4` against baseline `2836b7d1` (merge-base `main@5ecaeea7`). Isolated, read-only, advisory. I read the change folder, the full delivery diff, the settled realization with its corrections C1 to C5, and the resulting workspace files.
>
> **Overall:** The delivery does what the stable plan says. Every settled-text edit I compared is applied verbatim or with the mechanical placement the plan allowed, the three Part A groups sit inside Part A, the checker evidence is consistent with the recorded counts, and the write set equals the plan's boundaries plus the change folder. Nothing returned to the planner, and the two compositions the plan permitted (the rules mapping head paragraph and the condensed R3 prompt) stay within their sources. Three findings follow. None blocks the outcome; two are plan-level residues the delivery exposed, and one is a record-accuracy defect in the change artifacts.
>
> ## What I verified
>
> - **Placement.** G91 is inside `### idea.propose-sequence` after G21's Cut; G92 and G93 are inside `### change.propose` after G26's Cut, before `## Part B`; Part F sits between G90 and `## Awaiting the owner`; the Counts paragraph precedes `#### G89`; G28 now sits before G34 under "Held for review" and is gone from "Held for change". `STATUS.md` has the new section at line 235, between the 2026-11-02 checkpoint-move section (216) and the 2026-10-25 one (246). `frame.md` has `## record-header` at line 34 (Preamble) and 345 (Commands, between `plan-readiness` and `reviewer-dispatch`), and the appended Kit source sentence is inside the `reviewer` profile (448 to 462).
> - **Ledger.** R140b, R944, R983 carry `rule:review.isolation` with the §1.1 note; R601c carries `step:review-solution` with the §1.2 note; R1221 is appended after R1220 with the §1.3 text; the nine review-sequence rows each end `A2: Part A G91`, R480 with the frozen-packet note. No row deleted.
> - **Rewritten Part B groups against the ledger.** G34's eight rule rows all resolve to `rule:review.isolation` and R141 to `profile:reviewer`. G35's R146d is `review.dispose/step:verify-each-finding`. G37's regrouping matches the ledger, including R847 at `rule:review.isolation`.
> - **Drafts.** The four `planning.md` clauses, the two Ref lines, the two Notes lines, the `explore-stance` probe and Kit source sentence, the `review.isolation` Kit source replacement, the `reviewer` Kit source append, the eight `planning.mapping.md` rows and the renamed `review-solution` row, the catalogue entry, the command entry, the preamble Statement edit and the `frame.mapping.md` row all match the settled text.
> - **Part F and PA17.** The 26 rows warned in `before-planning.txt` are exactly the 26 Part F cites; the 27th Part F citation is change R267a, which the proposal's Origin names as absorbed. After-run output shows 0 problems and no warnings in both modes; frame and change outputs are byte-identical to before. Before-counts equal design D3.
> - **Hygiene.** The three `(owner, 2026-` hits in `planning.md` (71, 140, 326) are in Notes blocks. No `schema §` occurs on a Records line in any draft. The capture omits a header for that term, but the claim holds.
> - **Boundaries.** `diff-names.txt` lists only the SR §10 paths and the change folder; validation passes; the whitespace check output is empty; the pre-integration check passed (517 pass, 0 fail, 2 skipped).
>
> ## Findings
>
> ### Review Finding 1: G38 and G39 still carry retired destinations in their Rows lines
>
> - **Source:** additional Stage 1 defect (plan residue exposed by the delivery).
> - **Target:** `W/conversion/planning/distillation.md` G38 and G39; roadmap A2's "PA18 resolved"; settled realization §2.3 "Keep the Rows lines".
> - **Claim:** The headings were rewritten to current destinations, but each group's Rows line still labels its rows by retired ones, so the groups now contradict themselves. G38's heading says `review.delivery/step:review-delivery (R602b, R697)` and `change.complete/step:owner-acceptance (R1017)`; its Rows line says `review.delivery/step:what-does-the-delivery` and `review.delivery.dispose/step:sequence-realized`. G39's heading says `rule:roadmap.relationship (R690b)`; its Rows line says `record:idea.sequence: R690b`. The ledger agrees with the headings (R602b and R697 at `action:review.delivery/step:review-delivery`; R1017 at `action:change.complete/step:owner-acceptance`; R690b at `rule:roadmap.relationship`). G37's Rows line was regrouped in the same delivery, so the two treatments are inconsistent. The audit rerun's PA35 names "prose" naming retired destinations, not headings alone.
> - **Affected surface:** two Rows lines in the distillation; the A2 claim that PA18 is resolved; A4a, which reads these groups.
> - **Evidence:** delivery diff of `distillation.md` G38 and G39; `ledger.md` rows R602b, R697, R1017, R690b.
> - **Confidence:** high on the facts; medium on materiality. The checker reads only row ids, so no count changes.
> - **Suggested remedy:** Regroup the two Rows lines by current destination as G37 was, under the same "mechanical placement" allowance, or record them as a named held item for A4a in the evidence and STATUS. Either is a one-line change per group.
> - **Permission:** none supplied. The settled text said "Keep the Rows lines", so the planner decides whether this is a bounded correction or a held item.
>
> ### Review Finding 2: The design attributes PA16 to PA29 to the wrong audit file, and the rerun's own item is not dispositioned
>
> - **Source:** additional Stage 1 defect (record accuracy); the executor flagged the numbering in evidence 5.1 without editing.
> - **Target:** `design.md` Context ("The audit items: `W/conversion/propagation/audit-rerun.md` rows PA16, PA17, PA18, PA29"); `proposal.md` Why ("The propagation audit's rerun left four items open"); `evidence.md` Rerun dispositions.
> - **Claim:** In `audit-rerun.md` those numbers denote other items (PA16 is `review.correction-routing`, PA17 frame Definitions restyle, PA18 `blocked-route`/`record-header` addenda, PA29 `docs/infrastructure-requirements.md`). The items this change resolves are `audit.md` Part 5 PA16, PA17, PA18 and PA29 (lines 298 to 302). The rerun's item for this work is PA35 (line 487: re-point R140b, R944, R983; refresh the held headings G28, G34 to G38, G86, G87; frame G62) and its Part 2 bullet at line 328. The delivery resolves PA35's planning part, but the dispositions list only "PA35's frame G62 heading" as left and never records the rest as absorbed. The R3 record itself points at `audit.md` correctly, so the delivered workspace is right; the change artifacts are not.
> - **Affected surface:** design Context; proposal Why; evidence Rerun dispositions; the owner's reading at Human Acceptance 1.
> - **Evidence:** `audit-rerun.md` lines 328, 456 to 458, 487, 495; `audit.md` lines 298 to 302.
> - **Confidence:** high.
> - **Suggested remedy:** Correct the design Context to name `audit.md` Part 5 for the four items and `audit-rerun.md` PA35 and Part 2 for the rerun; add "PA35, planning part" to the absorbed list in evidence and the proposal's Origin.
> - **Permission:** none needed beyond a record correction; the protected meaning is unchanged.
>
> ### Review Finding 3: The R3 record asserts a working-tree condition that does not hold
>
> - **Source:** additional Stage 1 defect (documentation accuracy of a delivered record); the executor noted it in evidence 5.1.
> - **Target:** `W/conversion/propagation/launch-prompt-remediation-r3.md`, head note and prompt block; settled realization §7 ("the same working-tree audit.md warning").
> - **Claim:** The record says, in the present tense, that the working-tree `audit.md` "has uncommitted changes that are not part of this work" and instructs the reader not to read it. The executor reports no uncommitted changes to that file in this worktree, and the record is explicitly one no session is launched from. The sentence was required by the settled text for pattern fidelity with R2+R4, but as written the R3 record states a false condition and a needless prohibition. Minor: the model line reads `claude-opus-5-5` while the executor ran `claude-bridge/claude-opus-5-5`, mirroring the R2+R4 wording.
> - **Affected surface:** one new record file; a future reader of the propagation folder.
> - **Evidence:** `launch-prompt-remediation-r3.md` lines 12 to 16 and 31 to 34; `launch-prompt-remediation-r2-r4.md` lines 5 to 9; evidence.md 5.1.
> - **Confidence:** high that the sentence is copied verbatim and present-tense; medium that it is false, since I could not run `git status` and rely on the executor's observation.
> - **Suggested remedy:** Reword the head note to past tense or to a one-line explanation that the warning is carried from R2+R4 and no longer applies, keeping the prompt block as the record. Or accept it as-is with that limitation noted in evidence.
> - **Permission:** none. The settled text asked for the copy, so the planner or owner decides.
>
> ## Non-material observations
>
> - R1221's Source cell is `decision:M14` in a code span; R1213 to R1219 use none. The settled text specified it; the checker does not read that column.
> - The checker's AU12 citation test matches any number on any distillation line containing the other workflow's name, so "0 warnings" proves every row number appears on such a line, not that each is cited under the right element. Part F's lines are correct by my reading; the proof is weaker than it looks.
> - Part A G17 and G21 still say `review.sequence` (lines 153, 157, 185), as the plan records for A4a.
> - The check-server drafts view reports "1 problems reported" before and after. The evidence shows it unchanged; what the problem is remains unidentified.
>
> ## Simplest-complete and governance
>
> The delivery adds nothing beyond the settled text; the two permitted compositions are faithful to their sources. Corrections C1 to C5 settled placement only and did not change architecture, responsibilities or operating burden. The write set beyond the roadmap's boundary sentence is recorded in the proposal's Origin with the covering approval. Human Acceptance 1 is correctly left pending. Nothing here manufactures scope or authority.
>
> ## Limitations
>
> - I could not run anything. The checker outputs, the framework and server checks, `openspec validate`, the whitespace check, the pre-integration check and the row-count assertions were taken from the captured files and the executor's record, which I compared against the delivered text but did not reproduce.
> - I could not run `git status` or inspect the stash, so Review Finding 3's factual premise rests on the executor's observation.
> - I did not verify the owner's approvals in planner session `01a19c66-…`, nor that Change Execute ran on `claude-bridge/claude-opus-5-5` at medium; I relied on the records.
> - I did not re-read every unchanged ledger row behind the rewritten G37 and G38 sub-labels beyond R847, R602b, R697, R1017, R690b, R565b, R970 and R146d.
> - I did not read `audit.md` Part 2 or the rerun's Part 2 in full; I checked the lines cited above.
> - I did not parse `frame.md` with `framework.mjs` to confirm the duplicate `record-header` heading resolves by section; the byte-identical frame checker output is the only evidence.

### Stage 2

Each finding was checked by the presiding planner against the files at
`047662f4`.

- **CR-1 (Review Finding 1, G38 and G39 Rows sub-labels name retired
  destinations): accepted, plan residue.** Confirmed: G38's Rows line labels
  R602b and R697 `review.delivery/step:what-does-the-delivery` and R1017
  `review.delivery.dispose/step:sequence-realized`; G39's labels R690b
  `record:idea.sequence`. The ledger holds `review.delivery/step:review-delivery`,
  `change.complete/step:owner-acceptance` and `rule:roadmap.relationship`.
  The settled text's "Keep the Rows lines" meant the row ids; the owner
  approved the same relabelling for G37. Disposition: a bounded plan
  correction (settled-text correction C6: relabel the two Rows lines by
  current destination, row ids unchanged) applied by Change Execute. Route:
  Plan Review Stage 2 (round 3, this planner) to Change Update to Change
  Execute, back here.
- **CR-2 (Review Finding 2, the design and proposal attribute PA16 to PA29
  to `audit-rerun.md`): accepted, record defect.** Confirmed: the four items
  are `audit.md` Part 5 PA16, PA17, PA18, PA29; `audit-rerun.md` reuses the
  numbers, and its item for this work is PA35 (planning part) with its Part
  2 bullet. Disposition: bounded plan-record correction in `design.md`
  Context, `proposal.md` Why and Origin (absorbed: PA35's planning part;
  left: its frame G62 heading). The delivered workspace is right and needs
  no edit. Route: Change Update with CR-1.
- **CR-3 (Review Finding 3, the R3 record asserts a false working-tree
  condition): accepted, documentation accuracy.** Confirmed: the head note
  and the prompt block say in the present tense that `audit.md` has
  uncommitted changes; `git status` at `047662f4` is clean. Disposition: a
  bounded plan correction (C7: reword both places to say the R2+R4 warning no
  longer applied at R3 and keep "read the audit as committed") applied by
  Change Execute. The `claude-opus-5-5` model line mirrors R2+R4 and stays.
  Route: with CR-1.
- **CR-4 (Preflight, pre-integration tree mismatch): accepted, record
  defect.** Disposition: after every other correction, Change Execute runs
  `./osgk integration-check run` once more as its last step and records the
  result in `evidence.md` only, so that the recorded tree equals the delivery
  tip except for `evidence.md`. The earlier capture
  `evidence/pre-integration-check.txt` stays as the first run's output and is
  named as such. Route: Change Execute, as a task added by Change Update.
- **Non-material observations:** recorded, no action. The AU12 citation
  check's weakness, G17 and G21 (for A4a), R1221's code-span Source cell and
  the drafts view's pre-existing "1 problems" are noted for the owner's
  reading; none changes the outcome.
- **Outcome preservation:** the confirmed outcome (clean planning mapping,
  ten PA16 rows in Part A with conditions placed or dropped, Part F citing
  the AU12 rows, headings current, `record-header` declared, checker 0/0) is
  achieved at `047662f4`. CR-1 to CR-4 are residues in two distillation
  lines, change records and the evidence record; none reopens the outcome.
- **Acceptance readiness:** not yet. Human Acceptance 1 stays pending until
  the bounded round 2 confirms the corrections.

Correction packet: see `plan-review.md` round 3.

## Round 2 (automatic, from Change Execute remediation)

### Preflight

- **Entry provenance:** automatic, the Execute return at `172bd4d4`
  (`execute:` successor to `047662f4`; base `5ecaeea7`; worktree clean).
- **Diagnostics:** `openspec instructions apply --json` reports 20 tasks, 0
  remaining; strict validation passes; `skip_specs: true` unchanged.
- **Pre-integration record:** `evidence.md` records the final run `pass` on
  tree `3b4c6cf2`; `matchesCheckpoint("3b4c6cf2", "172bd4d4", { change })`
  returns **true** (the trees differ only in `evidence.md`). The first run's
  record and capture remain, labelled as superseded. CR-4 resolved.
  `.osgk/integration-check.yaml` unchanged between base and tip.
- **Round count:** round 2 of the first count. Coverage `bounded`, Stage 1
  context-integrated in this planner. Scope: the changed surfaces (two
  distillation Rows lines, the R3 record, `evidence.md`, `tasks.md`) plus
  dependent proof.

### Stage 1 (context-integrated)

- CR-1: G38's Rows line now labels R602b and R697
  `action:review.delivery/step:review-delivery` and R1017
  `action:change.complete/step:owner-acceptance`; G39's labels R690b
  `rule:roadmap.relationship` and R565b
  `action:change.complete/step:owner-acceptance`. Row ids unchanged; matches
  C6 and the ledger. Resolved.
- CR-2: `evidence.md` rerun dispositions record PA35's planning part as
  absorbed; the design and proposal were corrected at `02d1fdd9`. Resolved.
- CR-3: the R3 record's head note and prompt block carry C7's wording;
  `grep -c "has uncommitted changes"` returns 0. Resolved.
- CR-4: see Preflight. Resolved.
- Dependent proof re-run by the planner at `172bd4d4`: planning checker 0
  problems and no warnings, normal and strict (Automated Evidence 1); frame
  strict still 1 problem (R475b) (Automated Evidence 2); validation passes
  (Automated Evidence 6). Automated Evidence 3 to 5 are unaffected by the
  remediation and stand on the round 1 evidence.
- No newly introduced defect.

### Stage 2

No item needs disposition. The delivery at `172bd4d4` is stable and achieves
the confirmed outcome. Acceptance readiness: ready. Human Acceptance 1 is
presented to the owner by this planner; it is not inferred.
