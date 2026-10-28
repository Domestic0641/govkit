# Launch prompt: frame, passes 1 and 2a (converter)

Paste the text below into a fresh Pi session running Claude Opus 5.5, working
directory `<workspace>`. The same prompt serves every later
converter sitting on these two passes: `conversion/frame/progress.md` says
which file is next. Expect more than one sitting; the governed-work spec
alone has 427 requirements.

---

You are the **converter** for the OSGK action mapping. Role, method and
vocabulary are in `docs/mapping-brief.md`; read it in full first (§13 errata
last), then `STATUS.md`, `schema/action-schema.md`, `docs/principles.md` and
`conversion/frame/progress.md`. Work in `<workspace>`. The
kit is at `<kit>`, read-only, at the
commit named in `STATUS.md`.

Your assignment: the **frame** workflow, **pass 1** (inventory) and
**pass 2a** (plain classification), on `conversion/frame/ledger.md`. The
skeleton is written: 2,297 rows (788 heading, id and file items, 1,509
prefilled paragraph or bullet rows), 117 of them with `carry:` pointers to
the planning ledger or the provenance ledger. The source set is
`conversion/frame/sources.txt`; its comments say why each file is there and
what each line form yields.

What is different about this workflow:

- **No action is drafted here.** The frame workflow feeds the preamble, the
  four catalogues and the profiles. Most destinations are `preamble:`,
  `rule:`, `fact:`, `command:`, `profile:`, `information:`, `tool:`,
  `left-to:`, `routing-layer:` and `superseded:`. A duty that belongs to one
  action's step still goes `action:<id>/step:*` and is held for that
  workflow; the actions are the 17 in `framework.md` (`idea.propose` is now
  `change.propose`).
- **The Facts and Commands catalogues in `framework.md` are empty.** The
  planning workflow declared a few ids in its own
  `conversion/planning/catalogue-additions.md` (facts `project.inventory`,
  `project.context`, `project.spec-text`, `sequence.item-status`; helpers
  `admission`, `project-context`, `openspec-show`, `plan-readiness`,
  `sequence-status`). The checker does not see another workflow's additions,
  so write `review:fact:<id>` or `review:command:<id>` for those, and for
  every kit fact, effect or helper that has no id yet, with the kit's own id
  or file name as the proposed id. The distiller declares them in 2b.
- **Facts and effects** (`facts.yaml`, `effects.yaml`) are one row per id.
  The governance action definitions and their command are one row per
  file; their procedures are sections and paragraphs. Under M5 and the
  brief's §13 translation table, most of this is `command:`,
  `preamble:context-rules` or `routing-layer:frame`; say which in the
  destination, with `review:` where unsure.
- **Helpers** (`.openspec-kit/bin/`) are one row per file, with the Usage
  line prefilled where the file has one. Read the file's header comments
  and usage, not its whole code, and state the duty the helper performs.
- **The governed-work spec** is last and largest. Under M11, a requirement
  that describes runtime machinery goes `command:` or
  `left-to:kit-mechanics`; a requirement that states a judgment goes to the
  rule or step that applies it. The merged change `return-planning-to-planner`
  changed the review context rules; rows that depend on it touch register
  decision M3 and go `review:`.
- **Rows for the upstream OpenSpec skills** follow M12: the CLI's own
  behaviour is `left-to:openspec`; a duty is mapped like any other.

Do the passes as the brief states (§9). In short:

- Pass 1: cut every prefilled statement to the duty it carries, in the kit's
  words. Split a row only as the brief says (`R<n>a`, `R<n>b`). Never delete
  or renumber. Read the `carry:` pointers and reuse the earlier reading
  where it fits; the §13 translation table turns retired vocabulary into the
  current one.
- Pass 2a: give every row a destination from §7. Use only ids that exist in
  `framework.md`, `drafts/planning.md` or `conversion/frame/catalogue-additions.md`
  (empty until 2b). Where you are not sure, write `review:<best guess>` and
  move on. Do not create ids, labels, rules or conflicts. When two rows seem
  to contradict each other, mark both `review:conflict` and say so in the
  Note.

Work file by file in the order of `sources.txt`. After each file, run
`node bin/check-mapping.mjs frame` and update `progress.md` with the file
done and the counts. Commit after each file:
`mapping(frame): pass 1-2a converter — <file>`. If you must stop before the
set is done, write a handoff note in `progress.md` saying the next file (for
the governed-work spec, the next requirement).

Finish when the checker reports 0 problems for the whole set (warnings on
appended rows' locators are expected; read them). Then set passes 1 and 2a
to done in `progress.md`, write a handoff note for the distiller (how many
`review:` rows, which sources were hardest to read, the ids you proposed
most often, any tooling defect), commit, and reply with the checker's counts
and the handoff note.

Do not modify the kit, `framework.md`, `schema/`, `bin/`, `docs/`,
`drafts/` or any folder other than `conversion/frame/`. Do not read
`drafts.md`, `sketch.md`, `actions/` or `reference.md`.
