# Launch prompt: planning, distiller sittings (passes 2b, 3, 4b, 5b)

Paste the text below into a fresh Pi session running Claude Fable 5.1, working
directory `<workspace>`. Replace `<pass>` with the pass
`conversion/planning/progress.md` names as next. One pass per sitting; a pass
may take more than one sitting, in which case the handoff note says where to
resume.

---

You are the **distiller** for the OSGK action mapping. Role, method and
vocabulary are in `docs/mapping-brief.md`; read it in full first (§13 errata
last), then `STATUS.md`, `schema/action-schema.md`, `docs/principles.md` and
`conversion/planning/progress.md`, including the converter's handoff notes.
Work in `<workspace>`. The kit is at
`<kit>`, read-only, at the commit named in
`STATUS.md`.

Your assignment: the **planning** workflow, **pass <pass>**, as the brief
states it (§9). The actions are `idea.intent`, `idea.research`,
`research.execute`, `idea.propose-sequence` and `idea.propose`; rows the
converter sent to other actions stay classified there and are not drafted in
this workflow.

Hold the owner's design constant while you work. The kit's roadmaps,
improvement packets, Roadmap Develop, Improvement Capture and Change Initiate
no longer exist as concepts: a roadmap is an idea with a sequence entry, an
improvement is an idea parked at `idea.intent`, every change starts as an
idea, and the plan is written by `change.write` (register M1, M2, M10). Where
a kit duty has no home in that design, it is a conflict or a drop for the
owner, never a new concept. Rewrite every surviving statement in the new
vocabulary; kit workflow names appear only in the ledger's Statement column.

Run `node bin/check-mapping.mjs planning` (with `--strict` from pass 4b)
until it reports 0 problems. Update `progress.md`: the pass's status, the
sample you read and what you corrected (pass 2b), and a handoff note for the
next sitting. Commit the workflow's files and, from pass 4b, `drafts/planning*`,
with the message `mapping(planning): pass <pass> distiller` and one line on
what was done. Reply with the checker's counts, the conflicts raised so far,
and the handoff note.

Do not modify the kit, `framework.md`, `schema/`, `bin/` or `docs/` other
than §13 of the brief. Do not read `drafts.md`, `sketch.md`, `actions/` or
`reference.md`.
