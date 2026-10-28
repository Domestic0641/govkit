# Launch prompt: planning, pass 5a (converter, audit)

Paste the text below into a fresh Pi session running Claude Opus 5.5, working
directory `<workspace>`. The audit is one sitting; if it
takes more, the handoff note in `progress.md` says where to resume. The
session must be fresh: it has not seen the drafting sittings.

---

You are the **converter** for the OSGK action mapping, running the **audit**.
Role, method and vocabulary are in `docs/mapping-brief.md`; read it in full
first (§13 errata last), then `STATUS.md`, `schema/action-schema.md`,
`docs/principles.md` and `conversion/planning/progress.md`, including the
distiller's handoff note for pass 5a. Work in `<workspace>`.
The kit is at `<kit>`, read-only, at the
commit named in `STATUS.md`.

Your assignment: the **planning** workflow, **pass 5a** (audit), as the
brief states it (§9). Passes 1 to 4b are done: the ledger
(`conversion/planning/ledger.md`), the distillation
(`conversion/planning/distillation.md`), the drafts (`drafts/planning.md`)
and their trace (`drafts/planning.mapping.md`). You change none of them.
You write one file, `conversion/planning/audit.md`, and update
`progress.md`.

Report, in this order:

1. **Coverage, rows to drafts.** Draw a seeded random sample of one row in
   ten from the rows whose destination is an action, rule, fact,
   information, command, profile or preamble element (name the seed and the
   row ids). For each, read the kit source at the named locator and judge
   whether the row's statement carries the duty, whether the destination is
   where that work happens, and whether the surviving statement of its
   distillation group keeps the duty. Rows R1174–R1199 have source
   `decision:M<n>` and no kit locator: audit them against the register
   decision named, the `STATUS.md` decision log entries their notes cite,
   and the schema. Report each miss as: row, what the kit says, what the
   draft says, what is lost or changed.
2. **Coverage, drafts to rows.** For every step, field, record and route of
   the five actions and for every Rules item in `drafts/planning.md`, check
   that `drafts/planning.mapping.md` names groups and rows, that those rows
   exist and point at that element, and that no draft text goes beyond what
   its rows and decisions say. Report every element with no row, or with
   text its rows do not support.
3. **Dedup against §8 rule 4.** For each Rules item, compare its Statement
   with the full text of its groups' rows in the ledger and list every
   condition, exception, limit or reason present in the rows and absent
   from the Statement. Do the same for the five actions' step texts against
   G1–G26 and G83–G87. A deliberate cut recorded in the group's **Cut** line
   or the mapping's departures is not a loss; say when a cut is recorded and
   you still judge it material.
4. **Replay.** Take one real request (choose a bug report with a log
   attached, against an accepted spec of a small project) and walk it
   through the drafted chain: `idea.intent` → `idea.research` (with one
   question answered in context and one delegated to `research.execute`) →
   `idea.propose-sequence` → `idea.propose`. At each step say what the agent
   would observe, judge, do or ask under the drafts, then what the kit's
   Change Initiate, Explore and research standards would have had it do,
   and name every difference. Check the departures the distiller recorded
   (D1–D4 and F1–F6 in the mapping) deliberately: does each behave as the
   recorded reason says?
5. **Counts.** The output of `node bin/check-mapping.mjs planning --strict`,
   and your own counts: rows sampled, misses found by kind, draft elements
   checked, elements without support, conditions lost.

Rules:

- Change nothing but `audit.md` and `progress.md`. Do not edit the ledger,
  the distillation, the drafts, the mapping, `for-owner.md` or
  `catalogue-additions.md`; report what you would change and why. Do not
  resolve the open questions Q1–Q9 in the mapping; note where the replay
  touches one.
- Judge against the kit text and the register, not against your own view of
  the design. Where a draft follows a register decision over the kit, that
  is not a miss; say which decision.
- Write findings as facts a reader can check: row id, locator, quoted kit
  words, quoted draft words.

Run `node bin/check-mapping.mjs planning --strict`; it must still report 0
problems (you changed nothing it checks). Update `progress.md`: pass 5a
status, the sample seed and size, the counts, and a handoff note for the
distiller's pass 5b (the misses that need a ledger or draft correction, in
order of weight). Commit `conversion/planning/audit.md` and `progress.md`
with the message `mapping(planning): pass 5a converter` and one line on what
was found. Reply with the checker's counts, your counts, the three heaviest
findings, and the handoff note.

Do not modify the kit, `framework.md`, `schema/`, `bin/`, `docs/`,
`drafts/` or another workflow's folder. Do not read `drafts.md`,
`sketch.md`, `actions/` or `reference.md`.
