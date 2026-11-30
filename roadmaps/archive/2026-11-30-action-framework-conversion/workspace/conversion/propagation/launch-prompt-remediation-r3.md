Remediation sitting R3 of the propagation audit, written as its record. R3
ran as governed change `clean-planning-mapping` (roadmap
action-framework-conversion, item A2). The planner (Claude Fable 5.1, medium)
settled the PA16 judgments at planning and the owner approved them on
2026-11-02. Change Execute (Claude Opus 5.5, medium) applied them. No session
was launched from this prompt: it is the sitting's self-contained record,
following the R1 and R2+R4 prompts. The governing text is
`openspec/changes/clean-planning-mapping/drafts/settled-realization.md` (§1
to §9 and its Plan Review round 1 corrections C1 to C5); the block below
condenses it.

Read the audit as committed: `git show
3511abe:conversion/propagation/audit.md`. The R2+R4 prompts warned that the
working-tree copy of that file carried uncommitted changes; at R3 (2026-11)
the working tree was clean, and the warning is kept only as the pattern's
history. The audit's line numbers refer to the files at `72ee044`, and later
sittings have moved many of them, so locate each place by its text.

## The sitting

Model: Claude Opus 5.5 (`claude-opus-5-5`), **medium** reasoning, as Change
Execute under the planner's settled text.

```
You are the converter for the OSGK action mapping, running remediation
sitting R3 of the propagation audit: clean the planning mapping. It covers
PA16 (ten planning rows held for review that now point at planning's own
review steps), PA17 (the 26 AU12 rows other ledgers hold for planning's
actions), PA18 (Part B headings naming retired destinations) and PA29 (the
undeclared `record-header` command). Fix only what is listed here. Work in
<workspace>. The kit is read-only. Rows are never deleted or renumbered.

The audit: read it with `git show 3511abe:conversion/propagation/audit.md`,
never the working-tree file. Read it as committed, as the earlier sittings
did. The audit's line numbers refer to commit 72ee044, so find each place by
its text.

Read only:
- Audit Part 5: PA16, PA17, PA18 and PA29. Audit Part 2: the planning
  entries they cite (the 26 AU12 rows, the ten rows held for review, the
  three rows at a retired step field, the Part B headings).
- conversion/planning/ledger.md: the rows named below.
- conversion/planning/distillation.md: Part A `### idea.propose-sequence`
  and `### change.propose`, Part B, Part E G86, G87 and G90, "Awaiting the
  owner" and Counts.
- drafts/planning.md: idea.propose-sequence and change.propose.
- drafts/rules.md: `planning.explore-stance` and `review.isolation`.
- drafts/frame.md: the `record-header` preamble topic, `# Commands` and the
  `reviewer` profile.
Do not read the whole STATUS log, the other ledgers beyond the rows Part F
cites, or the audit's other parts.

Standing rules, from the owner's decisions:
- The sequence self-check is never isolated; only review.planning and
  review.delivery carry Isolation (owner 2026-10-26).
- Every edited ledger row's Note gets a `prop:` or `; A2:` suffix.
- No new design. A row whose condition this text cannot place goes back to
  the planner; do not place it yourself.
- Do not edit bin/, the roadmap, framework.md or the audit files.

Apply:
1. conversion/planning/ledger.md.
   a. Re-point R140b, R944, R983 from
      `action:idea.propose-sequence/step:write-sequence/isolation` to
      `rule:review.isolation`; each Note gains the `prop:` note that the
      kit's roadmap-review isolation condition is dropped by the owner's
      2026-10-26 decision (G34).
   b. Re-point R601c from `action:change.propose/step:review-meaning` to
      `action:change.propose/step:review-solution` (G92).
   c. Append decision row R1221 after R1220 (`decision:M14`,
      `action:change.propose/step:review-meaning`): the post-write fidelity
      check on the proposal and design (G93).
   d. The nine review-sequence rows (R140c, R143, R144, R480, R483, R484,
      R953, R975, R1001) keep their destination; each Note gains
      `; A2: Part A G91`, and R480's also records its frozen-packet clause
      as dropped for the self-check.
2. conversion/planning/distillation.md.
   a. G31's Rows gain R1220 (supersedes R75).
   b. Part A gains G91 (`review-sequence`, after G21) and G92
      (`review-solution`) and G93 (`review-meaning`), after G26, each with
      its surviving statement, rows and cut conditions.
   c. Part B: G28 moves to just before G34 under "Held for review"; the
      headings of G28 and G34 to G39 name current destinations; G34 keeps
      only the `rule:review.isolation` and `profile:reviewer` rows; G36 is
      empty; G37's rows are regrouped by current destination; the intro
      names the moves. G86 and G87 each gain a dated note on the retired
      name they quote.
   d. Part F, before "Awaiting the owner", cites the 26 AU12 rows by
      ledger and row number, each line saying absorbed or covered.
   e. Counts gains the A2 paragraph.
3. drafts/planning.md.
   a. `review-sequence`: the entry is readable to the owner and material
      another record owns is linked, not copied; Refs add
      `planning.explore-stance`, `planning.protected-meaning`,
      `docs.one-owner`.
   b. `review-solution`: "and no work absorbed from a later sequence item";
      Refs add `planning.minimum-sufficiency`, `planning.explore-stance`.
   c. `what-solution`: a conflict between what the project does and an
      accepted spec is surfaced for the owner, never settled silently.
   d. change.propose's Purpose: a request to build or fix authorizes
      planning only, and no project code is edited.
   e. Both actions' Notes record the A2 changes.
4. drafts/rules.md: `planning.explore-stance` "In a review" probes hidden
   coupling and reversibility (R483); `review.isolation`'s Kit source names
   planning G34 instead of "No planning group.". drafts/rules.mapping.md:
   a dated head line. drafts/frame.md: profile `reviewer`'s Kit source
   names planning G34 (R141).
5. drafts/planning.mapping.md: trace the review steps (`review-intent`,
   `review-sequence`, `review-solution`, `review-meaning`) and each
   action's `idea-ledger › review` record; a dated head paragraph.
6. PA29: declare `command:record-header` (helper) in
   conversion/frame/catalogue-additions.md and under `# Commands` in
   drafts/frame.md between `plan-readiness` and `reviewer-dispatch`; the
   preamble topic names "the `record-header` helper"; add its Commands row
   to drafts/frame.mapping.md.

Check:
- Before and after, run `node bin/check-mapping.mjs <w>` and `--strict` for
  planning, frame and change, saving each output with 2>&1. Expected after:
  planning 0 problems and 0 warnings, normal and strict; frame 0 and 36
  warnings (strict 1, R475b) and change 0 and 19 warnings (strict 23),
  unchanged, or each difference named by row.
- From openspec-kit2/: the framework.md check prints 0, and
  `node bin/check-server.mjs` reports 0 problems.
- grep the edited drafts for "replaces the `check-", ".;", "entry;)",
  "planning ledger", "Review on `", "schema §" inside Records lines,
  "(owner, 2026-" outside Notes, Kit source and HTML comments,
  "review.delivery.dispose", "Change Update", "parked", "resum",
  "planning-record", "review.plan\b", "review.plan.dispose",
  "review.sequence" and "review.meaning" in agent-read text. Report every
  hit and why it stays.
- `git diff --check` against the base.

Commit:
STATUS.md: mark R3 done in "Next step" with the checker result and this
prompt's path, and add a short "Remediation R3" section.
conversion/planning/progress.md: append the dated A2 entry with the checker
results before and after.
Commit the files in Apply 1 to 6 with STATUS.md, progress.md and this prompt
file (conversion/propagation/launch-prompt-remediation-r3.md). Reply with:
- the rows re-pointed and added, and the groups added or moved;
- the checker results, before and after;
- the remaining grep hits.
Do not launch agents, start services or publish.
```
