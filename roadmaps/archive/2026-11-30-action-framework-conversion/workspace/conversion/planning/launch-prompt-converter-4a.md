# Launch prompt: planning, pass 4a (converter)

Paste the text below into a fresh Pi session running Claude Opus 5.5, working
directory `<workspace>`. One pass per sitting; if the pass
takes more than one sitting, the handoff note in `progress.md` says where to
resume.

---

You are the **converter** for the OSGK action mapping. Role, method and
vocabulary are in `docs/mapping-brief.md`; read it in full first (§13 errata
last), then `STATUS.md`, `schema/action-schema.md`, `docs/principles.md` and
`conversion/planning/progress.md`, including the distiller's handoff note for
pass 4a. Work in `<workspace>`. The kit is at
`<kit>`, read-only, at the commit named in
`STATUS.md`.

Your assignment: the **planning** workflow, **pass 4a** (catalogue drafts),
as the brief states it (§9). Passes 1 to 3 are done; the distillation is in
`conversion/planning/distillation.md`, the new ids in
`conversion/planning/catalogue-additions.md`.

Write `drafts/planning.md` in `framework.md`'s catalogue format (see the
Information, Facts, Commands and Profiles sections at the end of
`framework.md` for the field layout; schema §8 for the fields). Draft only
from these distillation groups, every field filled, `Kit source` naming the
groups:

- **Facts:** G71 (`project.context`); `project.inventory` and
  `project.spec-text` from `catalogue-additions.md`, whose rows sit in G4
  and G22.
- **Commands:** G72 (`admission`); `project-context` and `openspec-show`
  from `catalogue-additions.md`, rows in G4 and G22.
- **Information:** G73 (`research`); G74, G75 and G76 (`idea`: intent entry,
  sequence entry, write rules); G77 (`change`: proposal and design entries
  only, with a note that specs and tasks are the change workflow's); G78
  (`planning-ledger`).
- **Profile:** G82 (`planner`).

Rules:

- Do not draft rules or actions; that is pass 4b.
- Do not draft from the held groups G27 to G39. `command:change.write` (G31)
  and `command:plan-readiness` (G32) belong to the change workflow, as do the
  `change › specs` and `tasks` entries (G33).
- Keep the entry lists and templates the framework's Information items
  already have; add the Definition and Write rules from the groups. Declare
  on the entries the properties the groups imply (schema §8a):
  `planning-ledger › disposition`: outcome (parked | withdrawn | became |
  absorbed | realized), target; `idea › sequence`: per item a status (not
  started | proposed | underway | delivered | dropped); `research › report`:
  kind (answered | supplied), outcome (answered | stopped at the budget |
  blocked).
- Use the surviving statements' wording; shorten only by cutting. Keep every
  condition. Kit workflow names do not appear in the drafts.
- Mark every item `Status: draft`.
- Do not change the ledger, `distillation.md` or `catalogue-additions.md`.
  If a group's statement does not fit a field, record it in `for-owner.md`
  under **Tooling** or **Assumptions** and make the narrowest reasonable
  choice.

Run `node bin/check-mapping.mjs planning` (without `--strict`; strict mode
starts at pass 4b) until it reports 0 problems; read the warnings. Update
`progress.md`: pass 4a status, the items drafted, and a handoff note for the
distiller (anything a group left unclear, any field you could not fill from
its rows). Commit `conversion/planning/` and `drafts/planning.md` with the
message `mapping(planning): pass 4a converter` and one line on what was
done. Reply with the checker's counts, the list of items drafted, and the
handoff note.

Do not modify the kit, `framework.md`, `schema/`, `bin/`, `docs/` or another
workflow's folder. Do not read `drafts.md`, `sketch.md`, `actions/` or
`reference.md`.
