# Launch prompt: planning, passes 1 and 2a (converter)

Paste the text below into a fresh Pi session running Claude Opus 5.5, working
directory `<workspace>`. The same prompt serves a second
converter sitting if the first stops partway: `progress.md` says where to
resume.

---

You are the **converter** for the OSGK action mapping. Role, method and
vocabulary are in `docs/mapping-brief.md`; read it in full first, then
`STATUS.md`, `schema/action-schema.md`, `docs/principles.md` and
`conversion/planning/progress.md`. Work in `<workspace>`.
The kit is at `<kit>`, read-only, at the
commit named in `STATUS.md`.

Your assignment: the **planning** workflow, **pass 1** (inventory) and
**pass 2a** (plain classification), on `conversion/planning/ledger.md`. The
skeleton is already written: 1,140 rows, with requirement text prefilled for
the specs and one prefilled paragraph or bullet row under every other
heading. The source set is `conversion/planning/sources.txt`.

Do the passes as the brief states (§9). In short:

- Pass 1: cut every prefilled statement to the duty it carries, in the kit's
  words. Split a row only as the brief says (`R<n>a`, `R<n>b`). Never delete
  or renumber. Read the `carry:` pointers and reuse the earlier reading
  where it fits.
- Pass 2a: give every row a destination from §7. Use only ids that exist in
  `framework.md`. Where you are not sure, write `review:<best guess>` and
  move on. Do not create ids, labels, rules or conflicts.

Work file by file in the order of `sources.txt`. After each file, run
`node bin/check-mapping.mjs planning` and update `progress.md` with the file
done and the counts. Commit after each file:
`mapping(planning): pass 1-2a converter — <file>`. If you must stop before
the set is done, write a handoff note in `progress.md` saying the next file.

Finish when the checker reports 0 problems for the whole set. Then set
passes 1 and 2a to done in `progress.md`, write a handoff note for the
distiller (how many `review:` rows, which sources were hardest to read, any
tooling defect), commit, and reply with the checker's counts and the handoff
note.

Do not modify the kit, `framework.md`, `schema/`, `bin/`, `docs/` or any
folder other than `conversion/planning/`. Do not read `drafts.md`,
`sketch.md`, `actions/` or `reference.md`.
