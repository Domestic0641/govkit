# Launch prompt: frame, pass 4a (converter)

Paste the text below into a fresh Pi session running Claude Opus 5.5, working
directory `<workspace>`. One pass per sitting; if the pass
takes more than one sitting, the handoff note in `progress.md` says where to
resume.

---

You are the **converter** for the OSGK action mapping. Role, method and
vocabulary are in `docs/mapping-brief.md`; read it in full first (§13 errata
last), then `STATUS.md`, `schema/action-schema.md`, `docs/principles.md` and
`conversion/frame/progress.md`, including the distiller's handoff note for
pass 4a dated 2026-10-26. Work in `<workspace>`. The kit is
at `<kit>`, read-only, at the commit named
in `STATUS.md`.

Your assignment: the **frame** workflow, **pass 4a** (catalogue drafts), as
the brief states it (§9). Passes 1 to 3 are done; the distillation is in
`conversion/frame/distillation.md`, the ids in
`conversion/frame/catalogue-additions.md`. The frame workflow drafts no
action: it feeds the preamble, the catalogues and the profiles.

Write `drafts/frame.md` in `framework.md`'s catalogue format (see the
Information, Facts, Commands and Profiles sections at the end of
`framework.md` for the field layout; schema §8 for the fields). Draft only
from these distillation groups, every field filled, `Kit source` naming the
groups:

- **Facts:** G32 `git.changes`, G33 `plan.artifacts`, G34 `plan.progress`
  (complete items); G35 `project.context` as an addendum to the item in
  `drafts/planning.md` (the added Definition sentences; Observed by and Use
  unchanged).
- **Commands:** G36 to G48, thirteen items. Each group's surviving statement
  is the definition in `catalogue-additions.md` plus what the group says the
  rows add; the Kind is in the additions. For `admission`, `openspec-show`
  and `plan-readiness` the frame additions' definition is complete (it
  contains the planning text).
- **Information:** `change` from G49 (tasks entry), G50 (specs entry) and
  G51 (the artifact and its templates), as an item carrying the specs and
  tasks entries and a Definition line that the proposal and design entries
  are drafted in `drafts/planning.md`; `change-ledger` from G52 (review
  entry) and G53 (evidence, acceptance and completion entries; write rules),
  complete, with the five entries `framework.md` lists and the review
  entry's properties (subject, coverage, rigor, result, execution-approved);
  `research` from G54 as an addendum.
- **Profiles:** G58 `planner` as an addendum carrying the Model field; G59
  `worker`, G60 `reviewer`, G61 `user-selected` as complete items.

Rules:

- Do not draft rules, the preamble or actions; that is pass 4b.
- Do not draft from the held groups G1 to G5, and do not edit
  `drafts/planning.md`.
- Keep the entry lists and templates the framework's Information items
  already have; add the Definition and Write rules from the groups. The
  round number within a review count is body text in the review entry's
  first section; if you find the template needs it as a property, declare it
  and record the choice in `for-owner.md` under **Assumptions**.
- Use the surviving statements' wording; shorten only by cutting. Keep every
  condition. Kit workflow names do not appear in the drafts.
- Mark every item `Status: draft`.
- Do not change the ledger, `distillation.md` or `catalogue-additions.md`.
  If a group's statement does not fit a field, record it in `for-owner.md`
  under **Tooling** or **Assumptions** and make the narrowest reasonable
  choice.

Run `node bin/check-mapping.mjs frame` (without `--strict`; strict mode
starts at pass 4b) until it reports 0 problems; read the warnings. Update
`progress.md`: pass 4a status, the items drafted, and a handoff note for the
distiller (anything a group left unclear, any field you could not fill from
its rows). Commit `conversion/frame/` and `drafts/frame.md` with the message
`mapping(frame): pass 4a converter` and one line on what was done. Reply with
the checker's counts, the list of items drafted, and the handoff note.

Do not modify the kit, `framework.md`, `schema/`, `bin/`, `docs/` or another
workflow's folder. Do not read `drafts.md`, `sketch.md`, `actions/` or
`reference.md`.
