# Design: clean-planning-mapping

## Context

- **Base:** `main@5ecaeea7`, this change's merge-base. The planning ledger's
  checkpoint commit is `64424a6f` (set by A0). Drift `64424a6f..5ecaeea7` on
  the planning source set: none. One change archived in the range
  (`move-conversion-kit-checkpoint`, A0; no planning-source content) and one
  improvement capture commit (`area-based-test-selection`; unrelated).
- **Where the work is:** `roadmaps/action-framework-conversion/workspace/`
  (W). The planning ledger is `W/conversion/planning/ledger.md`, its
  distillation `W/conversion/planning/distillation.md`, the drafts under
  `W/drafts/`, the checker `W/bin/check-mapping.mjs`.
- **The settled text:** `drafts/settled-realization.md` in this change holds
  every edit verbatim, with OLD and NEW strings where a line is replaced, and
  ends with "Corrections settled at Plan Review round 1" (C1 to C5), which
  override the placement and note lines they name. The planner verified at
  initiation that each OLD anchor occurs where the text says: `planning.md` lines 186 and 250 both read "Nothing here starts
  implementation." and only the `change.propose` Purpose (line 250) changes;
  "the inventory is only an overview." occurs at line 259 (`what-solution`,
  the one to edit) and at line 498 (a fact Definition, untouched);
  `rules.md` has "No planning group." three times and only the one under
  `## review.isolation · Isolation` (line 712) changes; `frame.md` already
  has `## record-header · Record header` under `# Preamble` (line 34), and
  the new command of the same heading goes under `# Commands` between
  `plan-readiness` and `reviewer-dispatch`.
- **The audit items:** PA16, PA17, PA18 and PA29 are
  `W/conversion/propagation/audit.md` Part 5 items (lines 298 to 302).
  `audit-rerun.md` reuses those numbers for other items; its item for this
  work is PA35 (planning part) and its Part 2 bullet, and PA20, PA32 and
  PA33 stay open there. Both files are read, not edited.

## Goals and non-goals

- **Goal:** the planning mapping is clean. The ten PA16 rows sit in Part A
  groups with every condition either in `drafts/planning.md` or recorded as
  dropped with a reason; the 26 AU12 rows are cited in Part F; the Part B
  headings name current destinations; `command:record-header` is declared;
  the planning checker reports 0 warnings.
- **Non-goal:** new design, new rules, or edits to the frame and change
  ledgers, the roadmap, `framework.md`, the checker, or the audits.

## Credible baselines and what was kept

- **Simpler baseline (rejected):** add only the Part F citation lines and the
  G31 fix. The dry-run shows this alone reaches 0 warnings. It is rejected
  because the roadmap's proof requires the ten PA16 rows in Part A groups
  with their conditions placed or dropped, and because the Part B headings
  would keep naming retired destinations (PA18) and `record-header` would
  stay undeclared (PA29). The checker count is the symptom, not the outcome.
- **Kept, and why:**
  - **Three Part A groups rather than one.** G91, G92 and G93 are three
    steps of two actions; the distillation's rule is one group per element.
  - **Decision row R1221.** When R601c moves to `review-solution`,
    `review-meaning` has no row. The owner's 2026-10-26 decision (review as
    a step type) is its source, recorded as R1213 was for `review-intent`.
  - **The launch prompt as record.** R3 never got a prompt; the sitting's
    self-contained record keeps the propagation folder's pattern (R1, R2+R4)
    complete, even though no session is launched from it.
  - **The `record-header` command in two places.** `catalogue-additions.md`
    is where frame additions are declared; `drafts/frame.md` is what the
    checker and A4a read. Both are required by the existing pattern.
- **Removed:** live behaviour checks (the workspace is non-normative), work
  sittings and an independent audit (A0 needed one because it classified
  97 hunks; here every edit is settled text and the checker is the proof).

## Decisions

### D1. Models and sessions

- **Planner and presiding Stage 2:** this change's planner session
  (Claude Fable 5.1, medium).
- **Plan Review:** automatic from Initiate; this planner presiding; isolated
  Stage 1 at the host default `plan-reviewer` role.
- **Change Execute:** the worker default from `model-roles.yaml` in this
  change, `claude-bridge/claude-opus-5-5` at medium. The first-line tier
  (`claude-opus-5-5` at high) is used only with owner approval. Execute is
  mechanical: it applies `drafts/settled-realization.md` and returns any
  judgment it cannot apply to the planner through Change Update.
- **Change Review:** isolated Stage 1 on `claude-bridge/claude-fable-5-1`
  at high; this plan names that pair as the controlling plan for isolated
  review. The planner presides over Stage 2.
- **Change Complete:** worker default (Opus 5.5 medium).
- No work sittings. Sonnet 5.5 is never used. The owner is asked twice:
  to confirm the plan, and to accept the delivery and approve completion.

### D2. Order of application

Apply the settled realization in section order, checking after each group so
that a mis-anchored edit is found at once:

1. Baseline: run the checkers before any edit and save the outputs.
2. Ledger (§1) and distillation (§2): the planning checker should then
   report 0 problems and 0 warnings, because Part F and G31 clear the AU12
   warnings and G91 to G93 group the moved and new rows.
3. Drafts (§3 to §5): the planning checker stays at 0/0; the rules and
   frame checkers are unchanged.
4. PA29 (§6): the frame checker may resolve the new command; any count
   change is named by row.
5. Records (§7, §8): prose only; no checker effect.
6. Verification (§9) and `evidence.md`.

### D3. Recorded before-counts

Measured by the planner at the base, from W:

| Checker | Normal | Strict |
| --- | --- | --- |
| planning | 0 problems, 27 warnings | 0 problems, 27 warnings |
| frame | 0 problems, 36 warnings | 1 problem (R475b: step placeholder), 36 warnings |
| change | 0 problems, 19 warnings | 23 problems (R225 to R248: step placeholder), 19 warnings |

The 27 planning warnings are the 26 AU12 rows plus R1220 (ungrouped until
G31 cites it). The strict problems in frame and change are pre-existing
placeholder rows in ledgers this change does not write; the acceptance
criterion is "unchanged", not "0".

### D4. What the executor returns rather than decides

- A ledger row whose OLD text or destination does not match the settled
  text.
- A distillation group or heading the settled text names that is not where
  it says.
- A hygiene hit (§9) that looks like a retired term in agent-read text and
  is not explained by the settled text.
- Any checker difference in frame or change that the new command does not
  explain.

Each goes back to the planner as a Change Update question; the executor does
not place a row by its own judgment.

### D5. Model overlay

`model-roles.yaml` in this change sets the worker role as in D1. Planner and
plan-reviewer inherit host defaults. The change review pair is named in D1,
not in the overlay, because the overlay has no reviewer role for Change
Review Stage 1.

## Risks and trade-offs

- **An OLD anchor is slightly different from the file.** Mitigated by the
  planner's anchor check (Context) and by D4: the executor returns it rather
  than approximating.
- **The duplicate `record-header` heading in `frame.md`.** The preamble topic
  and the command share a heading text under different `#` sections. The
  checker resolves by section; if it does not, the difference is named in
  Automated Evidence 2 and returned to the planner.
- **The hygiene grep has many hits.** Most are in Notes, Kit source lines or
  HTML comments, where retired names are allowed as history. Each hit is
  listed with its reason, as R2+R4 did.

## Effect envelope

Local delivery only. All work is on this VPS in this worktree: editing the
listed workspace files and this change folder, running the checker scripts
in `W/bin/` and `openspec-kit2/bin/` (read-only Node scripts, seconds each),
`openspec validate`, and git. No remote hosts, no installs, no paid model
calls by delivery itself, no publication beyond the `balanced` policy's
required checkpoints.

## Documentation Plan

| ID | Target | Change | Draft locator |
| --- | --- | --- | --- |
| DP-1 | `W/conversion/planning/ledger.md` | Four re-points, nine notes, one appended decision row R1221 | settled realization §1 (full text) |
| DP-2 | `W/conversion/planning/distillation.md` | G31 fix; new G91 to G93 inside Part A; Part B heading rewrites, G28 move and intro sentence; new Part F before "Awaiting the owner"; one Counts paragraph | settled realization §2 (full text of every new or replaced line) as overridden by corrections C1 to C5 |
| DP-3 | `W/drafts/planning.md` | Four clause edits and two Notes lines | settled realization §3 (OLD and NEW strings) |
| DP-4 | `W/drafts/rules.md`, `W/drafts/rules.mapping.md`, `W/drafts/frame.md` (profile `reviewer`) | One rule edit, one Kit source replacement, one dated mapping line, one Kit source append | settled realization §4 |
| DP-5 | `W/drafts/planning.mapping.md` | Trace rows for the review steps and review records; dated head paragraph | settled realization §5 |
| DP-6 | `W/conversion/frame/catalogue-additions.md`, `W/drafts/frame.md` (Commands and preamble), `W/drafts/frame.mapping.md` | `command:record-header` declared, inserted, named and traced | settled realization §6 (full text) |
| DP-7 | `W/conversion/propagation/launch-prompt-remediation-r3.md` (new) | The R3 sitting's record, in the shape of `launch-prompt-remediation-r2-r4.md` | settled realization §7 (shape and required parts; the executor condenses §1 to §6 and §9 into the prompt block) |
| DP-8 | `W/STATUS.md` | R3 line closed; new "Remediation R3" section of five to eight lines | settled realization §8 |
| DP-9 | `W/conversion/planning/progress.md` | Dated A2 entry | settled realization §8 |
| DP-10 | `openspec/changes/clean-planning-mapping/evidence.md` | Results for Automated Evidence 1 to 6 and the human acceptance entry | proposal, Evidence and Acceptance Plan |

All targets except DP-10 are non-normative working files. The draft
`drafts/settled-realization.md` is the governing text for DP-1 to DP-9;
permitted changes at execution are mechanical placement and the condensation
DP-7 names. Anything else returns to the planner (D4).
