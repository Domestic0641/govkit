Two launches, run in order, each a fresh session. Launch 2 starts only after
Launch 1 has committed. Written by sitting R1+R5 (`665226b`) from the owner's
scope for R2+R4 (STATUS "Next step").

Both launches read the audit as committed: `git show
3511abe:conversion/propagation/audit.md`. The working-tree copy of that file
has uncommitted changes that are not part of this work. Do not read it, edit
it or commit it. The audit's line numbers refer to the files at `72ee044`, and
R1+R5 has moved many of them since, so locate each place by its text.

## Launch 1: drafts, templates and the secondary set

Model: Claude Opus 5.5 (`claude-opus-5-5`), **medium** reasoning. Fresh
session.

```
You are the converter for the OSGK action mapping, running part 1 of
remediation sitting R2+R4 of the propagation audit. It covers hygiene in
the drafts and templates, and bringing the secondary documents up to the
current design. Fix only what is listed here. Work in
<workspace>. The kit is read-only.

The audit: read it with `git show 3511abe:conversion/propagation/audit.md`,
never the working-tree file. That file has uncommitted changes that are not
yours; leave it as it is and keep it out of your commit. The audit's line
numbers refer to commit 72ee044, so find each place by its text.

Read only:
- Audit Part 5: entries PA8, PA12, PA19, PA21, PA22, PA23 and PA24.
- Audit Part 1: the entries those items cite (headings "### #<n> · ...").
- Audit Part 3: the retired-term table rows those items cite.
- STATUS.md: the decision-log entries those Part 1 entries cite (search
  "2026-10-2"), and the last entry (remediation R1+R5, decisions A–G).
- The lines each item names in drafts/planning.md, drafts/frame.md,
  drafts/change.md, framework.md, schema/action-schema.md, templates/ and
  templates/examples/.
- docs/infrastructure-requirements.md §3 (3.1–3.10).
- docs/review-design.md.
- docs/principles.md.
- For PA22, the current design: framework.md's actions and Information
  catalogue, schema/action-schema.md §1–§8a, and docs/mapping-brief.md's
  register (M1–M16).
Do not read the whole STATUS log, drafts.md, sketch.md, actions/,
reference.md, the ledgers or the distillations.

Standing rules, from the owner's decisions:
- No dates, "(owner, ...)" attributions, draft tags, decision or group ids,
  schema section codes or "replaces/earlier" clauses in agent-read text.
  Agent-read text is Purpose, steps, routes, Records lines, rule Intent and
  Statement, catalogue Definition, Location, Write rules, Effects, entries,
  and the body text of templates. Provenance goes in Notes or Kit source
  (#30).
- framework.md keeps its old rule format: no Intent, no Statement style, no
  rigor-label changes. Its rules, Facts, Commands and preamble wait for the
  owner's adoption of the drafts; edit them only where an item below names
  them (decision A).
- framework.md Records lines are edited by hand only, and every bracketed
  condition stays. Move a schema code out of the parenthesis; keep the
  condition itself, word for word (decision C).
- Do not edit bin/. Change no ledger, distillation, mapping or for-owner
  file in this launch.

Apply:
1. PA8. drafts/planning.md, fact `sequence.item-status` (Definition): it is
   read at change.propose › single-change-or-sequence and at
   change.complete › owner-acceptance (the realized question), not at
   review.delivery.dispose. Brief M5 is already fixed (R1+R5).
2. PA12. drafts/planning.md, idea.propose-sequence's Purpose: "in the idea
   ledger", not "in the planning ledger". Check the whole file for other
   occurrences of "planning ledger" in agent-read text.
3. PA19.
   a. Remove the "replaces the `check-objective` step and its stop)" and
      "replaces the `check-solution` step)" clauses, and the stray ".;",
      from drafts/planning.md review-objective and review-solution. Move
      the history to the action's Notes if no Note says it already.
   b. Move the schema codes ("schema §5", "schema §11", "§11") out of
      Records lines and Statements. Places: framework.md (idea.intent,
      idea.propose-sequence and change.propose Records);
      drafts/planning.md (the same three); drafts/frame.md (the preamble
      topics: lines 7, 26 and 428 at the audit's commit); drafts/change.md
      (line 7 at the audit's commit). Each code goes to the action's Notes
      or the item's Kit source.
   c. Cut "(owner, 2026-10-27)" from templates/idea/intent.md and
      templates/idea/sequence.md body lines. Cut "(the step labels are
      review.planning's, owner 2026-10-27)" from the two example bodies
      (templates/examples/change-ledger/review.md and
      templates/examples/change-ledger-run.md). HTML header comments keep
      their provenance.
   d. Reword the kit-file-name clauses (the kit's "Documentation Plan",
      "Evidence and Acceptance" and similar history inside a Definition) in
      framework.md's `change` and `change-ledger` Definitions,
      drafts/planning.md's `change` Definition and drafts/frame.md's
      `change-ledger` Definition. The Definition says what is true now; the
      history goes to Kit source. Also fix the stray "entry;)" in the
      change-ledger Definitions ("per incoming finding;)").
4. PA21. "the Review on `write-meaning`" (or `develop-objective`,
   `write-sequence`) becomes "the `review-meaning` step" (or the matching
   review step) in drafts/planning.md idea.propose-sequence's Purpose,
   change.propose's Purpose and the idea.intent Context note, and in
   framework.md wherever it is agent-read text. Schema §5: "with a review
   step", where the text still treats Review as a step field. Dated Notes
   that record the history stay. If a place is already fixed, say so.
5. PA22. Rewrite docs/infrastructure-requirements.md §3 (3.1–3.10) in place
   to the current design: thirteen actions; the idea, research and
   idea-ledger records; change and change-ledger; entries numbered and
   headed by front matter; no parked state or resumption; review as a step
   type with the gate review actions and review.dispose; whole-action
   re-entry; the change folder created at change.propose; the branch and
   worktree at execution; the `sequence-status` helper (keep 3.9's
   paragraph on it).
   - Where §3 describes an infrastructure need, keep the need and state it
     in current terms.
   - Where it restates design that framework.md, the schema or the drafts
     now hold, point to them instead of restating.
   - Keep the E7 example record in 3.4 only if it is rewritten to the
     current record header (templates/change-ledger/review.md shows it);
     otherwise point to templates/examples/.
   - Put a dated note at the head of §3 saying what was rewritten and why
     (this is a design document, so dates are fine here).
   - Leave §1, §2 and §4 onward alone, except for references into §3 that
     the rewrite breaks.
6. PA23. docs/review-design.md: annotate D7, D10, D11, the sufficiency row
   (78 at the audit's commit) and §5 (85–92 at the audit's commit) as
   superseded by D11a and #22 (review.planning's six judgments; the
   execution approval at review.planning's last step), as D1 already is.
   D5 already has the round-limit stop (R1+R5).
7. PA24. docs/principles.md:
   - principle 15: record #2's settlement (the branch and worktree at
     execution).
   - principle 11: "Change Update" becomes the planner's re-entry
     (whole-action re-entry through review.dispose).
   - principle 13.2: the Stage 2 question is settled (review.dispose runs in
     the planner's session).
   - principle 16: "Purpose and inputs dropped" is out of date; Purpose is
     back.
   Each change carries a dated note.

Check:
- Before and after, run `node bin/check-mapping.mjs <w>` and `--strict` for
  planning, frame and change, saving each output with 2>&1. Expected
  unchanged: planning 0/0 with 26 warnings, frame 0 and strict 1 (R475b),
  change 0 and strict 23.
- Run the framework.md check: `node -e` importing load and check from
  bin/lib/framework.mjs. Expected: 0 problems.
- Then grep the edited files for "replaces the `check-", ".;", "entry;)",
  "planning ledger", "Review on `", "schema §" inside Records lines,
  "(owner, 2026-10-27)" outside HTML comments, "review.delivery.dispose",
  "Change Update", "parked", "resum", "planning-record", "review.plan\b"
  and "review.plan.dispose". Report every remaining hit and why it stays
  (history in Notes, Kit source, §13, dated notes, or a legitimate
  negative).

STATUS.md: no decision-log entry; there is no new owner decision. In
"Next step" › "Propagation remediation (current)", mark R2+R4 part 1 done
with the commit, and leave part 2 (PA14) as next.
Commit "remediation R2+R4 part 1: drafts, templates and secondary documents
(converter)". Reply with:
- edit counts per file;
- any item already fixed or not applied, and why;
- the checker results;
- the remaining grep hits.
Do not launch agents, start services or publish.
```

## Launch 2: PA14, the catalogue merges

Model: Claude Opus 5.5 (`claude-opus-5-5`), **high** reasoning. Fresh
session. After Launch 1's commit.

```
You are the distiller for the OSGK action mapping, running part 2 of
remediation sitting R2+R4 of the propagation audit. Your job is PA14: merge
the duplicated and addendum catalogue items in the drafts into whole items,
one file each, as the rules merge did for the rules. Fix only what is
listed here. Work in <workspace>. The kit is read-only.

The audit: read it with `git show 3511abe:conversion/propagation/audit.md`,
never the working-tree file. That file has uncommitted changes that are not
yours; leave it as it is and keep it out of your commit. The audit's line
numbers refer to commit 72ee044, so find each place by its text.

Read only:
- Audit Part 5: PA14. Audit Part 1: the #14 entry ("No addenda; whole
  rules"). Audit Part 2: the rows PA14 cites.
- STATUS.md: the decision-log entries for #14 (2026-10-26, "no addenda; the
  owner reviews whole"), #25 (2026-10-27, AU2, AU3, AU5) and the last two
  entries (remediation R1+R5 and anything after it).
- The items to merge, in full, in drafts/frame.md, drafts/planning.md and
  drafts/change.md:
  - the `change` item (three copies: drafts/planning.md, drafts/frame.md and
    drafts/change.md);
  - `admission` and `openspec-show` (planning and frame);
  - the five addenda: `blocked-route`, `record-header`, `research`,
    `project.context`, `planner`, and the items they add to.
- The mapping files drafts/frame.mapping.md, drafts/planning.mapping.md and
  drafts/change.mapping.md, as far as needed to re-point the rows behind
  those items.
- How the rules merge recorded itself: the head of drafts/rules.md and of
  drafts/rules.mapping.md.
- framework.md, only for the matching catalogue items (it is not edited
  here).
Do not read the ledgers or distillations beyond the rows the mapping names,
nor the whole STATUS log, drafts.md, sketch.md, actions/ or reference.md.

Apply:
1. The `change` item. There are three copies. drafts/change.md's is the
   newest; drafts/planning.md's holds the proposal and design entries
   (planning G77); drafts/frame.md's is the one the audit names. Make one
   whole item in drafts/change.md:
   - Carry in every condition the other two hold that it lacks. R1+R5 added
     the tasks entry's two writers to the frame's copy, and the change draft
     already states them.
   - Retire the other two copies, each with a one-line pointer.
   If the proposal and design text clearly belongs with the planning
   actions, say so in your reply rather than splitting the item.
2. `admission` and `openspec-show`. Keep one copy of each, in the file whose
   workflow owns the item (the frame, unless the planning copy is the fuller
   one). Merge the conditions and retire the other copy with a pointer.
3. The five addenda (drafts/frame.md's items marked "(addendum)":
   `blocked-route`, `record-header`, `research`, `project.context`,
   `planner`). Each one's Kit source names the group it adds to. Merge each
   with the item it adds to into a whole item in one file, the item's home
   file. The item it adds to is the matching draft item, or, where no draft
   holds one (the preamble topics), the text in framework.md that the group
   fed. framework.md is not edited, so the whole item is written in the
   draft. Merge as the rules were merged: one Definition or Statement, with
   conditions deduplicated and none dropped. Where two texts conflict, keep
   both, mark it "conflict, for the owner" in the item's Kit source, and say so in your
   reply. Do not choose.
4. Mapping. Re-point every mapping row whose destination text moved. The
   destination id stays the same unless an item was renamed. Record the
   merge at the head of each mapping file touched, as
   drafts/rules.mapping.md does.

Standing rules:
- No dates, owner tags, draft tags, group ids, schema codes or
  "replaces/earlier" clauses in agent-read text (Definition, Statement,
  Location, Write rules, Effects, entries). Provenance goes in Kit source or
  Notes.
- framework.md is not edited (decision A: it waits for the owner's adoption
  of the drafts).
- Do not edit bin/. Change no ledger, distillation or for-owner file.

Check:
- Before and after, run `node bin/check-mapping.mjs <w>` and `--strict` for
  planning, frame and change, with 2>&1. Before should be planning 0/0 with
  26 warnings, frame 0 and strict 1, change 0 and strict 23. Explain every
  difference after: a moved item can change what the checker resolves. No
  new non-strict problem is acceptable.
- Run the framework.md check: expected 0 problems, unchanged.
- grep the three drafts for each merged item's heading. Each item must have
  exactly one live definition; the rest are pointers.

Then write the launch prompt for sitting R3 at
conversion/propagation/launch-prompt-remediation-r3.md (Claude Opus 5.5,
high; the owner's choice).
- Scope: PA16, PA17 (the 26 AU12 planning rows), PA18 and PA29, from the
  committed audit. PA28 is already done (R1+R5).
- Model it on this prompt and on
  conversion/propagation/launch-prompt-remediation-r2-r4.md, and include
  the same warning about the working-tree audit.md.

STATUS.md: no decision-log entry. In "Next step" › "Propagation remediation
(current)", mark R2+R4 done and point R3 at its prompt.
Commit "remediation R2+R4 part 2: catalogue merges (distiller)". Reply with:
- the items merged and retired, and the file that now holds each;
- any conflict left for the owner;
- the mapping rows re-pointed (count per file);
- the checker results, before and after;
- the R3 prompt's path.
Do not launch agents, start services or publish.
```
