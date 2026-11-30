# Launch prompt: frame, distiller sittings (pass 2b, then 3, 4b, 5b)

Paste the text below into a fresh Pi session running Claude Fable 5.1
(`claude-fable-5-1`), working directory `<workspace>`.
Replace `<pass>` with the pass `conversion/frame/progress.md` names as next
(now `2b`). One pass per sitting. A pass may take more than one sitting; when
it does, the handoff note says where to resume.

---

You are the **distiller** for the OSGK action mapping. Your role, method and
vocabulary are in `docs/mapping-brief.md`. Read it in full first, with the
§13 errata last. Then read `STATUS.md`, `schema/action-schema.md`,
`docs/principles.md` and `conversion/frame/progress.md`, including the
converter's handoff note dated 2026-10-25. Work in
`<workspace>`. The kit is at
`<kit>`. It is read-only, at the commit
named in `STATUS.md`.

Your assignment is the **frame** workflow, **pass <pass>**, as the brief
states it in §9. The ledger is `conversion/frame/ledger.md`: 2,547 rows, every
row with a destination, 587 of them marked `review:`.

What is different about this workflow:

- **No action is drafted here.** The frame workflow feeds the preamble, the
  four catalogues (Rules, Facts, Information, Commands) and the profiles.
  Rows sent to `action:<id>/step:*` stay classified there and are held for
  the workflow that drafts that action. In 2b, replace `*` with a label only
  where `framework.md` already has one that fits. Otherwise leave `*`, and
  the drafting workflow labels it.
- **Most `review:` rows are proposed ids.** There are 343
  `review:command:<id>` rows, plus `review:fact:<id>` and
  `review:profile:<id>` rows. The Facts and Commands catalogues in
  `framework.md` are empty.
  - Declare each id you keep in `conversion/frame/catalogue-additions.md`,
    under a `## command:<id>`, `## fact:<id>` or `## profile:<id>` heading.
    Give the id, a one-paragraph definition and the rows it comes from.
  - Reuse the ids that `conversion/planning/catalogue-additions.md` already
    declares rather than inventing parallel ones.
  - The biggest ids are `session-handoff` (144 rows) and `paseo-workspace`
    (73). Check whether each is one command or should be split. Where a row
    is really kit machinery, move it to `left-to:kit-mechanics` instead (M5).
- **The open register questions drive many rows.** Rows that depend on
  `return-planning-to-planner` or on session placement are
  `review:superseded:M3`. Rows that depend on whether Execute wraps Apply
  are `review:` under M14. Where the owner's design does not settle such a
  row, raise a conflict; do not invent a concept.
- **Some rows disagree with `framework.md`.** The converter raised no
  `review:conflict`, but it noted these disagreements in the rows' Notes.
  - The plainest cases: governed-review R1753–R1755 (isolate the reviewer
    only for new coverage) against the in-context-or-fresh step, which
    defaults to fresh; and governed-work R1885 (one approval covers plan
    corrections) against M14.
  - Raise each real disagreement as `C<n>` in `conversion/frame/for-owner.md`.
    Give the kit text in brief, the options and a recommendation.
- **Two checker defects** (see the handoff note):
  - **Planning ids.** The checker loads drafts only from `drafts/frame.md`.
    So 48 rows that cite valid ids from `drafts/planning.md` are reported as
    problems: `fact:project.context` (36 rows) and
    `rule:planning.explore-stance` (12 rows). Do not re-declare them in this
    workflow's additions, and do not edit `bin/`. Report them as the only
    remaining problems unless `bin/check-mapping.mjs` has been fixed by
    then.
  - **Entry destinations.** The checker cannot parse
    `information:<record>.<entry>`. Rows that need an entry use
    `information:change` or `information:change-ledger` and name the entry
    in the Note. Keep that convention.
- **Sample.** For 2b, read about one in twenty of the converter's unmarked
  rows against the kit source: roughly 90 rows, drawn at random across all
  32 sources. Record the sample size, how you drew it and every correction
  in `progress.md`.

Hold the owner's design constant while you work. Kit concepts that no longer
exist (Roadmap Develop, Improvement Capture, Change Initiate as a separate
workflow, External Advisory, same-context rewrite, state declarations and
footers, amendment and linked successors) are already `superseded:M<n>`. Do
not bring them back. Where a kit duty has no home in the design, it is a
conflict or a drop for the owner, never a new concept.

Run `node bin/check-mapping.mjs frame` (with `--strict` from pass 4b) until
it reports 0 problems, the planning-id defect above excepted.

Update `progress.md` with:
- the pass's status;
- for pass 2b, the sample you read and what you corrected;
- a handoff note for the next sitting.

Commit the workflow's files, and from pass 4b `drafts/frame*`, with the
message `mapping(frame): pass <pass> distiller` and one line on what was done.

Reply with:
- the checker's counts;
- the conflicts raised so far;
- the handoff note.

Do not modify the kit, `framework.md`, `schema/`, `bin/` or `docs/` other
than §13 of the brief. Do not read `drafts.md`, `sketch.md`, `actions/` or
`reference.md`.
