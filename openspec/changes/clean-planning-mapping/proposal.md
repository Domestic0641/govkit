# Clean the planning mapping

## Why

The action-framework conversion keeps, for the planning workflow, a ledger of
kit statements, a distillation that groups those rows, and the drafts the
groups feed. The propagation audit (`audit.md` Part 5) left four items open on
that mapping, which its rerun carries as PA35: PA16 (ten rows that point at review steps planning now owns but
still sit in Part B, "held for review"), PA17 (the 26 AU12 rows other ledgers
hold for planning's actions, which the checker reports as warnings), PA18
(Part B headings that name retired destinations) and PA29 (the
`record-header` command that the preamble topic relies on but nobody
declared). Remediation sitting R3 was planned for this work and then deferred
to the roadmap. Its launch prompt was never written. Roadmap item A2 owns it,
and A4a adopts the planning drafts, so they must be clean first.

## What Changes

All paths are under `roadmaps/action-framework-conversion/workspace/` (W).
The exact text of every edit is in `drafts/settled-realization.md` in this
change, which the owner approved on 2026-11-02; the numbers below are its
sections.

- **Ledger (§1).** Re-point R140b, R944 and R983 to `rule:review.isolation`
  and R601c to `change.propose/step:review-solution`; append decision row
  R1221 for `step:review-meaning`; add `prop:` notes to the nine
  review-sequence rows, with R480's frozen-packet clause recorded as dropped.
- **Distillation (§2).** Add Part A groups G91, G92 and G93; fix G31's Rows
  line (R1220); rewrite the Part B headings G28 and G34 to G39 and the G86 and
  G87 parentheticals to name current destinations; add Part F, which cites
  the 26 AU12 rows that other ledgers hold.
- **Drafts (§3 to §5).** `planning.md`: `review-sequence` gains the
  readability and link clause and three Refs; `review-solution` gains the
  later-item clause and two Refs; `what-solution` gains the spec-conflict
  sentence; `change.propose`'s Purpose gains the planning-only sentence; both
  actions' Notes record the change. `rules.md`: `planning.explore-stance`
  probes hidden coupling and reversibility; `review.isolation`'s Kit source
  names planning G34. `frame.md`'s `reviewer` profile cites R141. The three
  mapping files carry the trace rows.
- **PA29 (§6).** Declare `command:record-header` in
  `conversion/frame/catalogue-additions.md` and `drafts/frame.md`, name it in
  the preamble topic, and trace it in `frame.mapping.md`.
- **Records (§7, §8).** Write the R3 launch prompt as the sitting's record
  (`conversion/propagation/launch-prompt-remediation-r3.md`), close R3 in
  `STATUS.md`, and append the dated entry to `conversion/planning/progress.md`.
- **Model overlay.** `model-roles.yaml` in this change sets the worker role
  (design D1).

## Origin

- **Roadmap:** `roadmaps/action-framework-conversion/roadmap.md`, item A2
  ("Planning hygiene (R3) and the AU12 rows"), status Proposed, at
  `main@5ecaeea7`. A2 depends on A0, which is archived
  (`openspec/changes/archive/2026-11-02-move-conversion-kit-checkpoint`). The
  roadmap is not edited here.
- **Owner confirmation:** 2026-11-02, "Ok I approve this" (launch Change
  Initiate for this change from current main, with the run outline in
  `drafts/settled-realization.md` §0) and "Approve" (the protected-meaning
  preview: ten PA16 judgments, three re-points, the R601c re-point with
  decision row R1221, the text additions, the one rule edit, the PA17, PA18
  and PA29 mechanics, the launch prompt as record, the rerun dispositions,
  boundaries, proof and models), in planner session
  `01a19c66-7611-7630-9e37-60b1e1c13f6c`. The confirmation covers the
  protected meaning below, the model file, the effect envelope, and Change
  Execute once Plan Review returns the plan stable.
- **Settled realization:** the owner-approved text is preserved verbatim in
  `drafts/settled-realization.md`, followed by a "Corrections settled at Plan
  Review round 1" section (C1 to C5: group placement, the G86 and G87 notes,
  G28 and Part F placement, a Counts line) that overrides the lines it names.
  The executor applies both mechanically and returns to the planner any row
  whose condition it cannot place.
- **Planner adjustment at initiation:** the settled text's §9 expected the
  frame and change checkers to report 0 problems in strict mode. At the base
  they report 1 (frame, R475b) and 23 (change, R225 to R248), all "step
  placeholder `*` must be a label", in ledgers this change does not write.
  The acceptance criterion therefore reads "unchanged from the recorded
  before-run"; the approved meaning (frame and change unchanged) is the same.
- **Write set beyond the roadmap's boundary sentence:** item A2 says "Only
  the planning workflow's ledger, distillation and drafts." This plan also
  writes `drafts/rules.md`, `rules.mapping.md`, `frame.md` and
  `frame.mapping.md` (the provenance lines for the moved G34 rows and the
  `reviewer` profile, and the `record-header` command that PA29 names in the
  frame files), `conversion/frame/catalogue-additions.md` (where frame
  commands are declared), `STATUS.md` and a new
  `conversion/propagation/launch-prompt-remediation-r3.md` (the R3 record,
  following the R1 and R2+R4 pattern). The owner's "Approve" of 2026-11-02
  covered these boundaries as listed in the preview. The roadmap is not
  edited.
- **Noted for A4a, outside this change:** Part A groups G17 and G21 still
  say `review.sequence` in their surviving statements (Plan Review round 1).
- **Rerun dispositions (audit-rerun.md, not edited):** absorbed: PA35's
  planning part (the three re-points and the held headings), the R267a
  citation (Part F) and the G86/G87 notes. Left for A3 or A4a: PA20
  (idea.intent contingency wording), PA32 and PA33 (support-material and
  deferrable-question homes, which need new text) and PA35's frame G62
  heading. The settled realization's "Corrections settled at Change Review
  round 1" (C6, C7) are applied by the remediation tasks in group 7.
- **Packet scan:** `improvements/features/` holds five packets
  (`add-bounded-cheap-classifier`, `area-based-test-selection`,
  `cross-platform-line-endings`, `domain-packs`,
  `optimize-harness-context-compaction`). All five are unrelated: none
  concerns the conversion workspace or its mapping. None is used and none
  changes.
- **Predecessor evidence:** the planner's scratch dry-run on 2026-11-02
  (settled realization §9, last bullet): Part F plus the G31 fix alone bring
  the planning checker to 0 warnings; with the draft edits, re-points and
  R1221 it reports 0 problems and one warning (R1221 ungrouped), which G93
  resolves; frame and change warnings unchanged; `framework.md` 0.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. The workspace is non-normative (`openspec-kit2/`
and the roadmap workspace govern nothing), so the change preserves every
accepted behaviour contract. No delta files are created.

## Boundaries and non-goals

- Write only: W/conversion/planning/{ledger,distillation,progress}.md;
  W/drafts/{planning.md,planning.mapping.md,rules.md,rules.mapping.md,frame.md,frame.mapping.md};
  W/conversion/frame/catalogue-additions.md;
  W/conversion/propagation/launch-prompt-remediation-r3.md (new);
  W/STATUS.md; and this change folder.
- No roadmap files, no `openspec-kit2/framework.md`, no kit normative text,
  no `W/bin/`, no audit files (`audit.md`, `audit-rerun.md`).
- No new design. Ledger rows are never deleted or renumbered. Any row whose
  condition this text cannot place returns to the planner through Change
  Update; the executor does not decide it.
- No work sittings, no Windows hosts, and Sonnet 5.5 is never used.

## Impact

Working files of the conversion roadmap and this change folder only. No
behaviour change is expected: no installed agent reads the workspace.

## Evidence and Acceptance Plan

Results are recorded in `evidence.md` in this change. Captured checker
outputs go under `evidence/` (before and after, normal and strict). The
"before" run is the base `main@5ecaeea7`; the recorded before-counts are in
design D3. Agent behaviour: no behaviour change expected, because the
workspace is non-normative and no installed agent reads it; no live check is
planned.

### Automated Evidence

#### Automated Evidence 1: The planning checker is clean

- **Check:** from W, `node bin/check-mapping.mjs planning` and
  `node bin/check-mapping.mjs planning --strict`, each saved with `2>&1` to
  `evidence/after-planning.txt` and `evidence/after-planning-strict.txt`.
- **Expected result:** 0 problems and 0 warnings in both.

#### Automated Evidence 2: The frame and change ledgers are unchanged

- **Check:** from W, `node bin/check-mapping.mjs frame`, `... frame --strict`,
  `... change` and `... change --strict`, saved under `evidence/` before and
  after.
- **Expected result:** counts equal the before-run (design D3: frame 0
  problems and 36 warnings normal, 1 problem strict; change 0 problems and 19
  warnings normal, 23 problems strict), or each difference is named with its
  row and reason. The new `command:record-header` may change what the frame
  checker resolves; any such difference is listed by row.

#### Automated Evidence 3: The framework text and the server still check

- **Check:** from `openspec-kit2/`, the framework.md check in settled
  realization §9 (the one-line `node --input-type=module` command), and
  `node bin/check-server.mjs`.
- **Expected result:** the framework check prints `0`; the server check
  reports 0 problems.

#### Automated Evidence 4: Every PA16 row sits in Part A with its conditions placed or dropped

- **Check:** for each of R140c, R143, R144, R480, R483, R484, R953, R975,
  R1001 (G91) and R601c (G92), grep the distillation for the row under its
  Part A group, and the ledger for the `prop:` or `; A2:` note on the row.
- **Expected result:** ten rows, each listed in G91 or G92, each with its
  note; the G91 and G92 "Cut" paragraphs name every dropped condition with
  its reason (R480's frozen-packet clause; R144/R953/R1001's roadmap.md
  question; "Stage 1/Stage 2" as phases; "Plan Review" as the reviewer).

#### Automated Evidence 5: Draft hygiene

- **Check:** grep the edited drafts for every term on the settled realization
  §9 hygiene list; record each hit and why it stays.
- **Expected result:** every hit explained; none is a retired term in
  agent-read text.

#### Automated Evidence 6: Boundaries held and validation passes

- **Check:** `git diff --name-only $(git merge-base HEAD main)`;
  `openspec validate clean-planning-mapping --strict`; the staged whitespace
  check against the base.
- **Expected result:** only the paths listed under Boundaries; validation
  passes; the whitespace check exits 0.

### Human Acceptance

#### Human Acceptance 1: The planning mapping is clean and the owner is satisfied

- **Observation or decision:** read `evidence.md`, the G91 to G93 and Part F
  text in the distillation, and the four draft clauses in `planning.md`;
  decide that the delivery says what the approved text says, no more and no
  less, and that the dropped conditions and their reasons are acceptable.
- **Expected result:** the owner accepts the delivery and approves
  completion.
- **Timing:** After independent review.
