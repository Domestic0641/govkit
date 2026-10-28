# Launch prompt: propagation audit of the owner's decisions since 2026-10-24

Written by the distiller on 2026-10-27, after the change remediation sittings
and the label, Context and provenance cleanups. Not yet confirmed by the
owner: the owner was leaning yes. Its starting material is
`conversion/propagation/starting-material.md` (decision index, checker
output, retired-term sweep, known items, scope question). Paste the text
below into a fresh Pi session, working directory `<workspace>`.
The session must be fresh: it has not seen the sittings that did the
propagating.

Run in a fresh session: Claude Fable 5.1, `claude-fable-5-1`, **high** reasoning.

---

You are an **independent reviewer** for the OSGK action mapping, running a
**propagation audit**. You check that every decision the owner made from
2026-10-24 on reached every place it applies, and you fix nothing. The owner
decides the fixes from your report.

**Read first, in this order:** `STATUS.md` (plan of record; then the decision
log from its first 2026-10-25 entry to the end: these entries are the subject
of the audit), `docs/mapping-brief.md` in full (§13 last), `schema/action-schema.md`,
`docs/principles.md`, then `conversion/propagation/starting-material.md`.
The starting material indexes the thirty log entries, names the 2026-10-24
decisions that live outside the log (schema §11, brief M8 and M13), lists the
checker's output and a retired-term sweep with the lines behind each hit, and
separates what is already known from what is open. Use it as a map, not as
findings: re-read every line it cites and judge it yourself.

Work in `<workspace>`. The kit is at
`<kit>`, read-only, at `main@fdc4dc43`;
you will rarely need it.

**What counts as a place a decision applies.** Primary set: `framework.md`;
`schema/action-schema.md`; the eight files in `drafts/`; every file under
`templates/` including `templates/examples/`; `docs/mapping-brief.md` §1–§12
(the register M1–M16 above all). Secondary set, reported in their own section
at lower weight: `docs/infrastructure-requirements.md`, `docs/review-design.md`,
`docs/principles.md`. History files are **out of scope and never edited**:
`conversion/*/audit.md`, `progress.md`, every `launch-prompt*.md`, the
decision log itself, brief §13, `docs/framework-history.md`, `docs/handoffs/`.
They keep old names on purpose; read old step labels through the map in the
log's label-rename entry (2026-10-27).

**Classify every gap** as one of:

- **carried**: the place says what the decision says;
- **held**: the log or brief names a later sitting for it and that sitting
  has not run (the starting material §1 lists the deferrals it found); say
  which deferral;
- **lapsed**: it was held for a sitting that has since run, or for a workflow
  whose drafting is done (planning, frame, change), and was not taken up;
- **missing**: nothing in the files defers it and the place does not carry it;
- **contradicted**: the place says the opposite, or an earlier version, with
  the text quoted.

## Part 1. Decision by decision

Write `conversion/propagation/audit.md`. For each of the thirty log entries
(sub-bullets separately when an entry holds several decisions, as #2, #3, #4,
#6, #11, #25 do) and for the 2026-10-24 points: the places it applies, and
for each place the classification above with the line and a quoted phrase.
Where a later decision reversed an earlier one (#4 Q2 and Q3 by #17; #23 item
2 by #25; #11 forward-only by #25; #16's start-step reading and schema §6b by
#25 and #29), check that the earlier version is gone from every live place,
not only from the one the reversing entry names. Check the brief's register
(M1–M16) against each decision that touches it: the log says several entries
were "propagated to the register"; confirm the register text, not the §13
note.

## Part 2. Rows held and never taken up

Using `node bin/check-mapping.mjs <workflow>` for planning, frame and change,
the distillations' held parts (planning Part B, frame Part A, change Parts B
and E) and the ledgers' Notes: list every row held for a workflow or sitting
that has since run and that no draft or distillation of the receiving
workflow cites. The 26 AU12 rows on planning are known (starting material
§2); record them in one line and look for rows of the same kind the checker
cannot see: rows whose destination names a step label that `framework.md` or
the drafts no longer have, rows held "for the owner" in a `for-owner.md`
whose owner review is done, and rows marked `prop:` whose re-pointing did not
reach the distillation.

## Part 3. Leftovers of retired terms

Walk the sweep in the starting material §3 and extend it with any term you
find retired by a decision and not in the sweep (for example the old entry
kinds, the eight review action names of the morning of 2026-10-26, the old
template folder, the `Approval` field, "Stage 1" and "Stage 2" in agent-read
text). For each hit in the primary and secondary sets: leftover (the old
meaning is asserted), legitimate (a negative such as "there is no park", a
held routing-layer target, a kit term read through M14), or history-in-live-text
(a Notes or Kit source sentence that records what changed; allowed by the
provenance decision #30 only in Notes and Kit source). Agent-read text is
Purpose, steps, routes, records, rule Intent and Statement, catalogue
Definition, Location, Write rules, Effects and entries: a date, an owner
attribution or a "replaces/earlier" clause there is a finding under #30 even
when the term is otherwise fine.

## Part 4. Live files against each other

Where two live places state the same thing, check they agree: schema §3
against `framework.md`'s step types and `bin/lib/framework.mjs`'s constants
(read only); schema §6a Context values and the absent-entry default against
every `Context:` contingency in `framework.md` and the drafts; schema §8
and §8a against the templates' property lines; the `change-ledger` and
`idea-ledger` Information items against the templates and the example runs;
`framework.md`'s action list against brief §5 and M14; the review entry's
`subject` and resolution values across `framework.md`, `drafts/frame.md`,
the templates and the examples. A disagreement is a finding even when no
single decision names it.

## Part 5. Counts and remediation

Counts: decisions traced, places checked, gaps by class, leftovers by
reading, contradictions. Then a **remediation list**: each finding with an
id (PA1, PA2, …), its weight (material: an agent reading the live text would
behave against a decision; minor: wording, counts, a history clause in the
wrong place), the fix in one line, the file, and who should make it (Claude
Fable 5.1 for judgment, Claude Opus 5.5 for rule-bound replacements), with
reasoning level. Group fixes that one sitting should make together. Put the
items that need the owner's word (for example whether brief §5 and the
register are rewritten or left under §13's reading rule; whether
`framework.md`'s rules take the Intent field before the drafts are adopted)
in a short **For the owner** section with your recommendation on each.

## Finish

Change nothing but `conversion/propagation/audit.md`. Do not edit the kit,
`framework.md`, `schema/`, `bin/`, `docs/`, `drafts/`, `templates/`,
`STATUS.md` or any `conversion/<workflow>/` folder. Run
`node bin/check-mapping.mjs <w>` and `--strict` for change, planning and
frame before and after: the output must be identical to the starting
material §2. Commit `audit: propagation of the owner's decisions since
2026-10-24` with one line on the heaviest finding. Reply with the counts,
the five heaviest findings with their ids, the For-the-owner items, and the
grouped remediation list, in one fenced block.

Do not read `drafts.md`, `sketch.md`, `actions/` or `reference.md`. Do not
launch other agents, start services or publish anything.
