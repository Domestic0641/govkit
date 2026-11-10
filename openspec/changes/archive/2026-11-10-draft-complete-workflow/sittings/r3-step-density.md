# R3: complete workflow, step density restructure (owner feedback)

You restructure `change.complete`'s `archive-change` step so that it reads
more easily, on the owner's feedback of 2026-11-10. This is layout only:
nothing about what the action does may change. The orchestrator launches
this session on Claude Fable 5.2 medium (design D1).

The owner's words: "Agree with the recommendations. However, I don't want
to introduce risk of divergence from the current kit's behaviour. And keep
in mind we have a sperate roadmap item for comparing against existing
helpers and recognizing new helper opportunities."

## Your frame and limits

You are a work session inside the Execute stage of governed change
`draft-complete-workflow` (roadmap `action-framework-conversion`, item A1c).
Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target `draft-complete-workflow`,
  authorized entry `osgk-change-execute`. Provenance: the owner approved
  this correction and its execution at Plan Review
  (`openspec/changes/draft-complete-workflow/plan-review.md`, "Owner
  feedback FB1"). That approval covers this task text verbatim, as
  committed in this change at the checkpoint Plan Review presented, and
  its model pair. The owner waived a separate ask before each launch.
- **Do only this task.** Do not run the Execute workflow's own lifecycle:
  do not tick `tasks.md`, write the change's `evidence.md` or hand off to
  Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish. Never modify the kit's normative text, or
  anything under `openspec-kit2/`.
- **Layout only.** Every duty, condition, limit, exception and order keeps
  its words. Never drop, weaken, generalize, add or reword one. You may:
  - move a clause, or split a step's text between the new steps at a
    sentence or `;` boundary;
  - write the new steps' header lines (type, label, sentence) and their
    `Ref`, `Mutates` and `Blocked if` lines from the old step's entries;
    an entry that applies to two steps is repeated in each;
  - cite a new rule where its text was;
  - rewrite a reference so that it names the step or rule that now holds
    the text it referred to (for example "verified as before the archive"
    becoming "verified as `recovery.mechanical-resolution` requires");
  - write the two rules' Status, Applies, Intent and Kit source, and the
    provenance (Notes, mapping, distillation destinations, catalogue
    additions).

  If something cannot be placed without a change of meaning, leave it in
  the step it is in, say why in the handoff note, and go on. Do not ask.
- **No helpers.** Do not introduce, design, propose or cite any new
  command or helper. The link-helper candidate (Q6, T4, O7) stays as
  recorded, for the separate helper roadmap item.
- **Owner wording is exact** (design D4). A sentence that carries the
  owner's wording, or an answer of theirs (for example Q8's on the last
  pre-integration check), moves only whole and word for word. Never split
  or change it.
- **Committing.** Commit only on branch `change/draft-complete-workflow`.
  Do not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-complete-workflow/`. Run W's scripts
  from W. The kit is this worktree at base `d359e0e3`, read-only.
- **Read first:**
  1. `W/docs/mapping-brief.md`: §8, §9, "The compressed shape", then §13
     errata;
  2. `K/schema/action-schema.md`, with the rule format in its catalogue
     table;
  3. `C/design.md`, D4 ("Restructure on owner feedback (R3)") and D5;
  4. `C/plan-review.md`, "Owner feedback FB1";
  5. `W/conversion/complete/progress.md` and its latest handoff note.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

Then read `W/drafts/complete.md`, `W/drafts/complete.mapping.md`, and the
complete ledger, distillation and catalogue additions where they name
`archive-change`. For the rule format, read one drafted rule
(`evidence.live-behaviour-check` in `W/drafts/execute.md`) and
`recovery.bounded` in `K/framework.md`.

## The restructure

1. **Three steps.** Replace `archive-change` with three act steps, in this
   order, between `ready-to-archive` and `record-completion`:
   - `resolve-before-archive`: resolving a problem before the archive,
     that is the corrections a script proves mechanical and the one
     default update allowed before the archive;
   - `archive-change` (label kept): the one `openspec-archive` call; the
     comparison with the practice archive's saved result immediately after
     it, and the restoration of a divergence; the verification of the
     accepted-spec effects and the archive location; the warnings; the
     duplicate-scenario normalization;
   - `links-and-integration-check`: the precomputed link rewrites and
     their verification; the formatting corrections after the archive;
     strict validation and the focused document checks; the whole-diff
     inspection; the final-tree check and the one default update after
     the archive; and the pre-integration check on the integrated tree.

   The paragraph "For an archived change: …" goes, clause by clause, to
   the step each clause governs, keeping its opening words in each.
   `owner-acceptance`, `ready-to-archive` and `record-completion` do not
   change. Neither do the Records, Information, Commands or templates.
2. **Two rules.** Draft them under a new `# Rules` section of
   `W/drafts/complete.md`, after `# Actions` and before `# Information`, in
   `framework.md`'s rule format, with `Status: draft` and `Applies:
   pasted`, so the card shows them in full where they are cited:
   - `recovery.mechanical-resolution`: the text on resolving a problem
     without the owner because a script proves it mechanical. That covers
     the surplus terminal blank-line trim, the mechanical merge conflict
     and its default update by merge (never rebase), their verification,
     and "The classifier only classifies; it never authorizes a merge, and
     no other merge is added."
   - `recovery.spec-restoration`: the text on a divergence between the real
     specs after the archive and the practice archive's saved result. That
     covers the record, the regeneration, the replacement, restoration and
     removal limits, the two comparisons that must pass, and "A divergence
     is never called a formatting failure."

   The steps keep when each rule applies and how often: before the
   archive, at most once; immediately after the archive, before any
   correction, link rewrite or record; one default update after the
   archive. Each step cites its rule in its text and its `Ref`. A rule's
   Intent says only what its Statement says, in the "Encourage: …
   Prevent: …" form. Its Kit source names the distillation groups and
   rows, as other drafted items do.
3. **Routes and Notes.** In the `archived` and `blocked` routes' "Decided
   by", replace `archive-change` with the three steps in order. In the
   action's Notes and the file's opening paragraph, update only what names
   the steps, counts them, or says that no rule is drafted.
4. **Ledgers.**
   - Complete ledger: point each row whose destination is
     `action:change.complete/step:archive-change`, `…/blocked` or
     `…/mutates` at the step, field or rule (`rule:<id>`) that now holds
     its text. No row is added, deleted or renumbered.
   - **The label rule.** In any complete-ledger Note, and in the held
     rows below, where `archive-change` is named for a duty that now sits
     in `resolve-before-archive` or `links-and-integration-check`, replace
     that label with the new step's. Where it is named for the
     archived-change scope condition, name the three new steps. Where it
     is named for what stays in `archive-change` (the archive transaction,
     `openspec-archive`), leave it. Change nothing else in a Note, and no
     other cell.
   - Held rows of other ledgers, under the label rule:
     - change R438 and R444, and execute R249 and R255, name it for the
       pre-integration check;
     - change R446 and execute R257 name it for the scope condition;
     - frame R1481, R1611, R1672, R1711 and R1712 name it for the archive
       transaction, so they do not change.
5. **Provenance.**
   - Mapping: element tables for the three steps and the two rules, with
     their rows. Add a departure D7 recording the split and the rules (the
     owner's feedback, layout only, the schema rules touched). Update D1
     so that the card's two steps become six.
   - Distillation: where a group's destination names `archive-change`,
     name the step or rule that now holds it. A surviving statement
     changes only under the label rule, or where it lists the steps (the
     routes' "Decided by", departures D1 and D2).
   - Mapping and catalogue additions: the label rule applies to every
     place they name `archive-change`, the held-row table and the held
     items included. A held item's text changes in nothing else.
   - Catalogue additions: declare the two rules (`## rule:<id>`), with
     their groups and rows.
6. **The restructure table.** Write `W/conversion/complete/restructure.md`.
   It lists every clause of the old `change.complete` text that no longer
   appears word for word, and every new clause, compared as design D4
   says. Give each its counterpart and one class:
   - **a, layout line:** a step header, a field line, or a citation of a
     rule;
   - **b, reference:** a reference rewritten to name the step or rule that
     now holds its text;
   - **c, provenance:** the Notes, the opening paragraph, or a rule's
     Intent or Kit source.

   Any other difference is not allowed: leave that text where it was
   ("Layout only" above). You may check with a script of your own
   under the system temporary directory; do not commit it. Also record
   the procedure words per step before and after, counted as the
   orchestrator's feedback did.
7. **Checks.** Run `node bin/check-mapping.mjs complete` and `--strict`:
   both at 0 problems.

Commit `draft-complete-workflow: R3 split archive-change`, then
`draft-complete-workflow: R3 rules`, then the ledger and provenance
commits as you need them.

## Finish

- **The checks.** `complete`, normal and strict, 0 problems. The other
  ledgers must report design D6's problem counts: planning 7 and 7, frame
  16 and 16, change 0 and 0, review 0 and 0, execute 0 and 0. If one does
  not, fix the complete draft or the cells this task permits, not another
  ledger. `git diff --quiet d359e0e3 -- openspec-kit2/` must exit 0.
- **for-owner.md.** Update D1's line. Add a short section, "Step
  restructure (your feedback, 2026-11-10)": what moved where, that it is
  layout only, and where the table is. Leave the questions and answers as
  they are.
- **progress.md.** Add R3's row to the pass table (model and level,
  commits) and a handoff note for the owner's read.
- **STATUS.** Update the complete row and its next step.
- **Commit** `draft-complete-workflow: R3 done`, and reply with the
  steps, the rules, the rows re-pointed, the table's counts by class, the
  words per step, the checker's counts and the handoff note, in one
  fenced block.

You may modify only:

- `W/drafts/complete.md` and `W/drafts/complete.mapping.md`;
- `W/conversion/complete/`: in `ledger.md` only the cells named above,
  plus `distillation.md`, `catalogue-additions.md`, `progress.md`,
  `for-owner.md`, and the new `restructure.md`;
- the Note cells of R438, R444 and R446 in
  `W/conversion/change/ledger.md`, and of R249, R255 and R257 in
  `W/conversion/execute/ledger.md`;
- the complete row and next step of `W/STATUS.md`.

Do not modify `W/conversion/complete/audit.md` or `sources.txt`, anything
under `openspec-kit2/`, `W/bin/`, `W/docs/`, `W/history/`, `W/drafts/templates/`,
`W/drafts/review.md`, `W/drafts/review.mapping.md`, `W/drafts/execute.md`,
`W/drafts/execute.mapping.md`, or any other file of another workflow's
folder.
