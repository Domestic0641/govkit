# Launch prompt: frame, pass 4b (distiller)

Paste the text below into a fresh Pi session running Claude Fable 5.1
(`claude-fable-5-1`), working directory `<workspace>`. One
pass per sitting; if the pass takes more than one sitting, the handoff note in
`progress.md` says where to resume.

---

You are the **distiller** for the OSGK action mapping. Role, method and
vocabulary are in `docs/mapping-brief.md`; read it in full first (§13 errata
last). Then read `STATUS.md`, `schema/action-schema.md`, `docs/principles.md`,
`docs/review-design.md`, and `conversion/frame/progress.md`, including the
converter's pass 4a handoff and the owner decisions after pass 4a, both dated
2026-10-26. Then read `conversion/frame/for-owner.md`, especially "Owner
decisions", O1 to O6, A6, A7, T4 and T5. Work in
`<workspace>`. The kit is at
`<kit>`, read-only, at the commit named in
`STATUS.md`.

Your assignment: the **frame** workflow, **pass 4b**, as the brief states it
(§9). The frame workflow drafts no action, so this pass writes the Rules
items, the preamble topics and the mapping. It also closes what pass 4a left
open. `drafts/frame.md` already holds the 24 catalogue items from pass 4a
(Information, Facts, Commands, Profiles); keep them and their format.

## 1. Rules (G6 to G31)

Add a `# Rules` section to `drafts/frame.md`, before `# Information`, in
`framework.md`'s rule format (schema §8):

- **Complete items:** `build.coding` (G6), `docs.agent-instructions` (G7,
  Applies: kit maintenance only), and `review.isolation` (G28). For
  `review.isolation`, start from the draft `framework.md` carries, and add
  what G28 adds.
- **Addenda** to the 22 rules `drafts/planning.md` already carries (O4):
  only the added sentences, placed in the field they belong to, with
  `Kit source` naming the frame group and the planning group it adds to.
  Groups for the same rule (G12 to G14 `owner.authority`, G26 and G27
  `review.correction-routing`) make one addendum item.
- Check that the addenda carry the sentences pass 4a cut from the commands
  (the handoff's "Cuts that land on rules": G38, G39, G47). Where an addendum
  does not, add the sentence from the group's own rows. Where it cannot be
  added that way, record the gap.

## 2. Preamble (G55 to G57, and O1)

Add a `# Preamble` section with the three topics: `blocked-route` (G55, with
planning G80), `context-rules` (G56) and `record-header` (G57, with planning
G81). Write the planning topics as addenda, in the same way as the rules.
Take the field layout from `framework.md`'s preamble and from
`drafts/planning.md`.

**O1, owner decision.** The usable-or-unusable decision for an isolated
review's result goes either in the preamble or in text that shows up every
time an isolated reviewer is called. Draft it once:

- **Default:** as part of what `reviewer-dispatch` returns with the result
  and validation report, so it reaches the presiding agent only when the
  decision has to be made. Add it to that command's Effects in
  `drafts/frame.md`, saying the helper inserts it.
- **Fallback:** the preamble, if the schema gives a helper's returned text
  no way to carry agent-facing text.

Record which you chose and why in `for-owner.md` under **Assumptions**.

## 3. Close pass 4a's open points

- **Observers (T4, owner decision).** Every fact needs a lightweight,
  reliable, accurate mechanism; the owner has no preference which. For
  `git.changes` and `plan.progress`, choose the observer:
  - a fact every run needs is observed by the action command and pasted
    (schema §5);
  - a selective fact needs a named helper the step calls.

  Declare any new observing command in `catalogue-additions.md` (id,
  definition, rows), add its item to `drafts/frame.md`'s Commands, and fill
  the fact's `Observed by`. A helper the kit does not have says "to build"
  in its Definition. For `project.context` the observer is `project-context`
  (`drafts/planning.md`). Leave it empty unless `bin/` has been fixed to
  load every drafts file's commands; record which.
- **Stale names in `catalogue-additions.md`.** Bring the Kind and Use lines
  of `openspec-archive-rehearsal`, `plan-readiness`, `plan.artifacts` and
  `git.changes` in line with the retired review actions (2026-10-26). Use
  the names the drafts use.
- **Template proposals (owner decision).** Do not edit `templates/`. In
  `for-owner.md`, under a new heading **Template proposals**, give the exact
  wording to add or remove in:
  - `templates/change-ledger/review.md`: the round number within the count,
    the reviewer selection chain (selection source; selected, requested and
    actual pair), the validation report and the usable-or-unusable decision,
    as G52 lists them;
  - `completion.md`: drop "Roadmap reconciliation" (M4 derives it); add the
    recovery facts G53 lists;
  - `evidence.md`: replace "Label" with the stable number (D3).

  Say for each whether a property is needed. Under A7 the round number is
  body text.
- The remaining points in the 4a handoff (`integrate-paths`; the
  containment limits under Effects; `user-selected`'s Model): confirm them,
  or correct the item and say why.

## 4. Mapping

Write `drafts/frame.mapping.md`. For each preamble topic, rule item and
catalogue item in `drafts/frame.md`, give a table from every field to its
groups and rows. Then list every departure from the kit with its reason
(D2, D3 and any new one), and the open questions. Follow
`drafts/planning.mapping.md`'s layout where it fits; there are no action
tables.

## Rules

- Use the surviving statements' wording; shorten only by cutting. Keep every
  condition. Kit workflow names (Stage 1, Plan Review, Change Review, Change
  Update, Preflight and so on) do not appear in the drafts.
- Mark every item `Status: draft`.
- Do not draft from the held groups G1 to G5. Do not edit
  `drafts/planning.md` or another workflow's folder.
- Hold the owner's design constant. A kit duty with no home in the design is
  a conflict `C<n>` or a drop for the owner, never a new concept.

## Checker

Run `node bin/check-mapping.mjs frame --strict` until the only problems
left are the 27 a trial run reported before this pass, all on rows held for
other workflows:

- 18 `step:*` placeholders on `change.write` and `change.execute` rows
  (R475b, R707–R712, R714–R719, R721, R722, R724, R734, R736). They are
  held for the change workflow, which labels the documentation drafting
  step (A5). Do not invent labels.
- 9 `change.execute/route:blocked` rows (R1196–R1198, R1206, R1234, R1235,
  R1238, R1239, R2011b). Every action has the preamble's default `blocked`
  route (schema §6), but the checker looks only for explicit routes. Record
  this as a tooling defect, T6.

Any other problem is yours to fix. If `bin/` has been fixed by the time you
run the checker, report the lower count. Also run the non-strict checker and
read its warnings.

## Finish

Update `progress.md` with the pass 4b status, the items drafted, the O1 and
observer choices, and a handoff note for the pass 5a auditor (a fresh
converter). Update the frame row of `STATUS.md`'s workflow table and its
"Next step". Commit `conversion/frame/`, `drafts/frame*` and `STATUS.md`
with the message `mapping(frame): pass 4b distiller` and one line on what was
done. Reply with:

- the checker's counts, strict and non-strict;
- the items drafted;
- the template proposals in brief;
- the handoff note.

Do not modify the kit, `framework.md`, `schema/`, `bin/`, `templates/`, or
`docs/` other than §13 of the brief. Do not read `drafts.md`, `sketch.md`,
`actions/` or `reference.md`.
