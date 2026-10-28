# Launch prompt: change workflow, audit, owner sheet and compression assessment (converter, fresh)

The second sitting of the **compressed-pass trial** (owner, 2026-10-27). It
follows `launch-prompt-distiller-2b-4b.md` and merges pass 5a (audit) and
pass 5b (the owner sheet), and adds an assessment of whether the compression
lost anything and what remediation is needed. Paste the text below into a
fresh Pi session, working directory `<workspace>`. The
session must be fresh: it has not seen the drafting sitting.

Run in a fresh session: Claude Opus 5.5, `claude-opus-5-5`, **high** reasoning.

---

You are the **converter** for the OSGK action mapping, running the **audit**
for the change workflow. Role, method and vocabulary are in
`docs/mapping-brief.md`; read it in full first (§13 errata last), then
`STATUS.md`, `schema/action-schema.md`, `docs/principles.md` and
`conversion/change/progress.md`, including the trial note and the
distiller's handoff note. Work in `<workspace>`. The kit
is at `<kit>`, read-only, at
`main@fdc4dc43`.

**The trial.** Normally six sittings follow passes 1 and 2a: 2b, 3, 4b and
5b by the distiller, 4a and 5a by the converter. In this trial one
distiller sitting did 2b, 3, 4a and 4b, and you do 5a and 5b. Your report
decides whether the trial is kept for the review, execute and complete
workflows. The work to audit: `conversion/change/ledger.md`,
`distillation.md`, `catalogue-additions.md`, `for-owner.md` (the
distiller's conflicts and notes), `drafts/change.md`,
`drafts/change.mapping.md`, and the sentences the change groups added to
`drafts/rules.md`.

## Part 1. Audit (pass 5a)

Write `conversion/change/audit.md`, in this order, as
`conversion/planning/audit.md` does:

1. **Coverage, rows to drafts.** A seeded random sample of one row in ten
   from the rows whose destination is an action, rule, fact, information,
   command, profile or preamble element (name the seed and the row ids).
   For each: does the statement carry the duty, is the destination where
   that work happens, does the surviving statement of its group keep the
   duty. Report each miss as row, kit words, draft words, what is lost.
2. **Coverage, drafts to rows.** Every step, field, record and route of
   `change.write`, every catalogue item in `drafts/change.md` and every rule
   sentence the change groups added: does the mapping name groups and rows
   that exist and point at it, and does any text go beyond them.
3. **Dedup (§8 rule 4).** For each group, the conditions, exceptions,
   limits and reasons in the rows that the draft or rule text drops. A cut
   recorded in the **Cut** line or the departures is not a loss unless you
   judge it material; say so.
4. **Replay.** Walk two requests through `change.write`: a first plan
   written from an approved proposal and design that changes one spec and
   one guide document; and a re-entry after `review.dispose` routes a
   correction that reaches the plan after two tasks were delivered. At each
   step say what the agent would do under the draft, what the kit's Change
   Initiate and Change Update would have had it do, and every difference.
   Check each recorded departure behaves as its reason says.
5. **Counts.** `node bin/check-mapping.mjs change --strict` and non-strict;
   your rows sampled, misses by kind, elements checked, elements without
   support, conditions lost.

## Part 2. Compression assessment

Add a section **Compression assessment** to `audit.md`. Judge, with row ids
and quoted text, whether each safeguard the skipped sittings gave was lost:

1. **The independent 2b check.** Draw a second seeded sample of one in
   twenty of the converter's unmarked rows that the distiller's sample did
   not cover, and read each against the kit. Count the misclassifications
   a separate 2b sitting would have caught. Check that the distiller's own
   sample is recorded with its seed and corrections and that it covered the
   named judgment calls.
2. **Distillation independent of the draft.** For every group behind a step
   of `change.write`, compare the surviving statement with its rows and with
   the draft text. Flag statements that follow the draft's wording or
   structure where the rows say something else or more.
3. **Catalogue items drafted by the distiller (normally 4a).** Every field
   filled and supported by its groups; nothing invented.
4. **Thinning across the sitting.** Compare the care of the later parts (4b,
   mapping, rule sentences) with the earlier (2b, 3): misses per part,
   unsupported elements per part, missing Cut lines or departures. Name any
   part that looks rushed.
5. **The owner sheet written by the auditor (normally the distiller's 5b).**
   Note anything you could not judge because you did not draft the work.

Compare your figures with the earlier full-process audits:
`conversion/planning/audit.md` (75 rows sampled, 1 miss, 1 destination
query; 84 elements checked, 2 without support, 3 light; 5 conditions lost)
and `conversion/frame/audit.md` (read its counts). Rates matter more than
totals; the change workflow is smaller.

Then give a **verdict**, one of:

- **Keep the trial** for review, execute and complete as it ran;
- **Keep it with adjustments** (name them: for example a short separate
  2b sample, or 4a back to the converter);
- **Revert** to the full passes, with the reason.

And a **remediation list**: each loss found, its weight (material or minor),
the fix (ledger, distillation, draft, rule or mapping), and who should make
it, with a model and reasoning level (Claude Fable 5.1 for judgment, Claude
Opus 5.5 for rule-bound corrections). If any item is material, write the
launch prompt for a short remediation sitting as
`conversion/change/launch-prompt-remediation.md` (model line directly before
the paste text). You make no fix yourself: the auditor stays independent.

## Part 3. Owner sheet (pass 5b)

Rewrite `conversion/change/for-owner.md` as the one-page sheet (about one
page, as `conversion/planning/for-owner.md`): conflicts with
recommendations; material drops and superseded rows the owner might want
back; departures; assumptions; open questions (and how R69i follows the owner's approval of front
matter on `proposal.md`, 2026-10-27); tooling
defects; counts; the compression verdict in two lines and whether
remediation is needed first. Keep every conflict and question the distiller
raised, in brief, with its row ids.

## Finish

Change nothing but `audit.md`, `for-owner.md`, `progress.md`, the optional
remediation prompt and, for the change row and next step only, `STATUS.md`.
Do not edit the ledger, the distillation, the drafts, the mapping or
`catalogue-additions.md`. `node bin/check-mapping.mjs change --strict` must
report what it reported before you started. Update `progress.md`: passes 5a
and 5b status (converter, Claude Opus 5.5, trial, date), the sample seeds,
the counts, the verdict and a handoff note (for the remediation sitting if
there is one, else for the owner review). Commit with
`mapping(change): audit and owner sheet (trial)` and one line on the
verdict. Reply with the checker's counts, your counts, the three heaviest
findings, the compression verdict with its figures beside the planning and
frame audits, the remediation list, and the handoff note, in one fenced
block.

Do not modify the kit, `framework.md`, `schema/`, `bin/`, `docs/`,
`drafts/`, `templates/` or another workflow's folder. Do not read
`drafts.md`, `sketch.md`, `actions/` or `reference.md`.
