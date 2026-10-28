# Launch prompt: change workflow, passes 2b, 3, 4a and 4b in one sitting (distiller)

This is the first of two sittings in the **compressed-pass trial** the owner
approved on 2026-10-27. The change workflow's six remaining sittings become
two: this one (passes 2b to 4b) and a fresh audit sitting
(`launch-prompt-converter-audit.md`: 5a, 5b and an assessment of what the
compression lost). Paste the text below into a fresh Pi session, working
directory `<workspace>`. If the sitting must stop early, the
handoff note in `conversion/change/progress.md` says which part is next, and
the same prompt serves the next sitting.

Run in a fresh session: Claude Fable 5.1, `claude-fable-5-1`, **high** reasoning.

---

You are the **distiller** for the OSGK action mapping. Role, method and
vocabulary are in `docs/mapping-brief.md`; read it in full first (§13 errata
last: the entries of 2026-10-26 and 2026-10-27 change what the earlier
sections say), then `STATUS.md` (plan of record and the decision-log entries
of 2026-10-26 and 2026-10-27), `schema/action-schema.md`,
`docs/principles.md` and `conversion/change/progress.md`, above all the
converter's handoff note and the trial note of 2026-10-27. Then read
`framework.md`'s `change.write`, `change.propose`, `change.execute`,
`review.planning`, `review.delivery` and `review.dispose` cards and its
`change` and `change-ledger` Information items; `drafts/frame.md`'s `change`,
`change-ledger`, `plan-readiness`, `openspec-preflight` and
`openspec-archive-rehearsal` items; `drafts/rules.md`; and
`conversion/planning/catalogue-additions.md` (G31, `command:change.write`).
Use `drafts/planning.md`, `drafts/planning.mapping.md` and
`conversion/planning/distillation.md` as the model for format and depth.
Work in `<workspace>`. The kit is at
`<kit>`, read-only, at `main@fdc4dc43`.

Your assignment: the **change** workflow, **passes 2b, 3, 4a and 4b**, as
the brief states each (§9), in one sitting and in that order. Pass 4a is
normally the converter's; in this trial you do it. The workflow's one action
is `change.write` (steps `does-the-written-plan`, `review-plan-fidelity`,
`does-the-approved-meaning`; route `plan-written`), drafted thinly in
`framework.md`. Rows the converter sent to `review.planning`,
`review.dispose`, `review.delivery` and `change.execute` stay classified
there and are not drafted here. The ledger has 673 rows; the checker reports
0 problems and 0 warnings; 2 rows are `review:`.

The trial saves sittings, not care. What the separate sittings used to give
you, you must now give yourself: **finish and commit each part before you
start the next, and in passes 3 and 4b read the rows, not your own earlier
text.** The fresh audit after you will check exactly that (see "What the
audit will check" below).

## Part 1. Pass 2b (classify the rest)

- **The two `review:` rows.** R11 proposes `command:change.write` (R115
  names it as its alternative): refine the planning additions' G31 for this
  workflow and declare it in `conversion/change/catalogue-additions.md`, or
  choose another destination. R69i is the owner topic **front matter on
  `proposal.md`**, which the owner approved on 2026-10-27 (`STATUS.md`
  decision log): the proposal carries `change`, `idea`, `item` and
  `summary` as front matter in place of the kit's origin section and
  roadmap trace. Classify R69i accordingly (the proposal is
  `change.propose`'s, M1); carrying the decision into `framework.md`, the
  planning draft and `templates/` is not this sitting's. The other two
  items approved the same day (support-material wording; the intent summary
  names capabilities) were touched by no row; check that in your sample.
- **The `*` placeholders.** The 17 `action:change.write/step:*` rows
  (R304–R309, R311–R316, R318, R319, R321, R331, R333) are the drafting of
  the documents: the documentation decision, drafting from the execution
  path, the preserved drafts, the related-document set. Give them a step
  label (the planning 2b note proposed `plan-documentation`) or place them
  on an existing step. The frame ledger's own 17 rows (frame R707–R736) wait
  for the same label; re-pointing them is yours only with the owner's leave
  (frame A5), so note it in `for-owner.md` rather than edit the frame
  ledger. The 23 `action:change.execute/step:*` rows (R225–R235, R237–R248:
  running and reporting an experiment) are held for the execute workflow;
  label them only where an existing `change.execute` step plainly fits, and
  otherwise leave them held and say so.
- **`preamble:open-items`.** 11 rows (R9c R14b R29a R41a R42f R43a R84b R95b
  R104a R108a R126a) use this topic for the correction packet and "confirm
  the Records the items do not touch" (schema §6b; STATUS "the preamble's
  open-items fact"). Confirm it or move the rows.
- **Declarations** in `conversion/change/catalogue-additions.md` (id,
  one-paragraph definition, the rows it comes from). The experiment run
  record (helper H11, provenance L225, L226) has no command id; it belongs
  to execution, so declare it only if a `change.write` row needs it.
- **Conflicts** `C<n>` in `conversion/change/for-owner.md` (kit text in
  brief, options, recommendation) only where two kit statements contradict
  each other or a kit duty has no home in the owner's design. A register
  decision that wins is `superseded:M<n>`, not a conflict.
- **The sample.** Draw a seeded random sample of about one row in twenty of
  the converter's unmarked rows (exclude `out-of-scope:split` parents and
  heading rows) and read each against the kit source. Record the seed, the
  row ids and every correction in `progress.md`. Separately, check the
  judgment calls the converter named (R86b, R100a, R100b, R101b, R103a,
  R136a, R137, R138). The documentation and `openspec-update-change` rows
  reuse the frame's reading one for one; sample them like the rest.

Checker: `node bin/check-mapping.mjs change`, 0 problems. Commit
`mapping(change): pass 2b distiller (trial)`.

## Part 2. Pass 3 (distil)

Write `conversion/change/distillation.md` under §8, in the planning
distillation's format. Every row with an action, rule, fact, information,
command, profile or preamble destination is in exactly one group; rows held
for other workflows (`review.*`, `change.execute`, `change.propose`,
`idea.*`) are grouped as held, as planning did. Groups that add to a rule
already in `drafts/rules.md` name that rule; their surviving statement is
only what the rule does not already say. Record every cut in the group's
**Cut** line. Checker 0 problems. Commit `mapping(change): pass 3 distiller
(trial)`.

## Part 3. Pass 4a (catalogue drafts)

Write `drafts/change.md` with the catalogue items the groups call for, in
`framework.md`'s catalogue format, every field filled, `Kit source` naming
the groups, `Status: draft`. Expect few: `command:change.write` and any
other declared command; the `change` Information item's `specs` and `tasks`
entries (the proposal and design entries are planning's, in
`drafts/planning.md`; do not edit that file, say in the mapping what this
workflow adds). Use the surviving statements' wording; shorten only by
cutting; keep every condition; no kit workflow names. Commit
`mapping(change): pass 4a distiller (trial)`.

## Part 4. Pass 4b (action draft and mapping)

- Write `change.write` in `drafts/change.md` in `framework.md`'s action
  format (schema §10 is the worked example), starting from the thin card in
  `framework.md`: every step, field, record and route, the drafting step
  you labelled in Part 1, re-entry with the open items (schema §6b; the
  task ledger only moves forward), and the `plan-written` route with its
  command. Do not edit `framework.md`.
- **Rules.** Add the sentences the groups contribute directly to the shared
  items in `drafts/rules.md` (no addenda; owner 2026-10-26), each item's Kit
  source naming the change group; keep the Intent field and the
  lead-phrase Statement style (schema §8).
- Write `drafts/change.mapping.md`: for the action, a table from every step,
  field, record and route to its groups and rows; the same for each
  catalogue item and each rule sentence you added; every departure from the
  kit with its reason; open questions.
- Checker `node bin/check-mapping.mjs change --strict` must pass, except
  rows held for other workflows (list them and why). Also run it
  non-strict, and run `planning` and `frame` to confirm they are unchanged
  (planning 0, frame 18). Commit `mapping(change): pass 4b distiller
  (trial)`.

## What the audit will check

A fresh converter will audit this work and judge whether the compression
lost anything. It will look for: rows whose classification only the skipped
separate 2b would have caught; surviving statements that echo the draft
rather than the rows; conditions present in the rows and absent from the
draft or rules; catalogue fields not supported by their groups; and parts
done more thinly late in the sitting than early. Make that easy: in
`progress.md`, give each part its own status line, counts and time order,
and say plainly anything you shortened or left for the audit.

## Finish

Update `progress.md`: one status line per pass (2b, 3, 4a, 4b, each
"done (distiller, Claude Fable 5.1, trial, date)"), the sample record, and a
handoff note for the auditor (the departures, the open questions, the
groups you found hardest, anything you would have checked with another
sitting). Update the change row of `STATUS.md`'s workflow table and its
"Next step" (next: the audit sitting, `launch-prompt-converter-audit.md`).
Reply with the checker's counts (strict and non-strict), the conflicts
raised, the sample result, the items and action drafted, and the handoff
note, in one fenced block.

You may modify only `conversion/change/`, `drafts/change.md`,
`drafts/change.mapping.md`, `drafts/rules.md`, `drafts/rules.mapping.md`
(to point at the change groups) and, for the status row and next step only,
`STATUS.md`. Do not modify the kit, `framework.md`, `schema/`, `bin/`,
`docs/`, `templates/`, other drafts or another workflow's folder. Do not
read `drafts.md`, `sketch.md`, `actions/` or `reference.md`.
