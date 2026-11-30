# Launch prompt: templates (distiller)

The sitting that turns the entry templates into records the owner can judge:
properties as `key: value` lines above the body, the frame's template
proposals applied, and one populated example per template plus an example
run of each ledger (owner requests of 2026-10-26; STATUS "Next step" item 2).
Medium reasoning: the shape is given by the schema, the drafts and the rules;
the work is faithful filling and checking.

**Run in a fresh session: Claude Fable 5.1, `claude-fable-5-1`, medium reasoning.**

---

You are the **distiller** for the OSGK action mapping, running the
**templates** sitting. Read, in this order: `STATUS.md` ("Next step" item 2
and the decision log entries of 2026-10-25 and 2026-10-26 that name a
template, an entry kind or a property); `docs/mapping-brief.md` §4, §6
(M1, M2, M4, M9, M14) and §13; `schema/action-schema.md` §5, §8 and §8a
(entries are properties plus body); the Information items of
`drafts/planning.md` and `drafts/frame.md` (entries, write modes,
properties) and the same items in `framework.md`; `drafts/rules.md` where
a rule names an entry or a property (the handoff note of 2026-10-26 in
`conversion/frame/progress.md` lists them by record); and
`conversion/frame/template-proposals.md` in full. Work in
`<workspace>`. Do not read `drafts.md`, `sketch.md`,
`actions/` or `reference.md`. The kit at
`<kit>` is read-only and is consulted
only to settle a doubt about what an entry held.

**Why.** The owner will judge the templates as records, not as headings,
in the web interface (`node bin/framework-server.mjs`, then `/drafts`,
Templates tab). Today each template states its properties only in its
leading comment, and no template has an example.

**Permissions for this sitting only.** You may edit and create files under
`templates/`, including `templates/examples/`. You may append to
`conversion/frame/for-owner.md` and `conversion/frame/progress.md`, and
edit `STATUS.md`'s frame row and "Next step" item 2. Nothing else: not
the kit, `framework.md`, `schema/`, `bin/`, `docs/`, the drafts, the
ledgers, the distillations or the additions. You design nothing: no new
entry kind, no new property, no new section the drafts, the rules or the
proposals do not name. Where a template and a draft disagree, the draft
wins and you record the change; where two drafts disagree, you keep the
template as it is and record the question.

**Do.**

1. **Properties above the body.** In every template under `templates/`,
   put the entry's properties as `key: value` lines at the top, one per
   line, before the first prose heading, with the value list or type
   where the Information item declares one (for example `outcome: parked |
   withdrawn | became | absorbed | realized`). Properties are those the
   Information items of the drafts and `framework.md` declare for that
   entry; the record header the helper writes (date, entry kind, writing
   action and route, session, the approval it rests on, the base commit)
   stays in the leading comment as the helper's, not the template's.
   Turn the disposition template's "Outcome" heading into the `outcome`
   property (owner request 3). Keep every prose heading that is body.

2. **Apply the frame's template proposals** (`template-proposals.md`) as
   written: `change-ledger/review.md` and `planning-ledger/review.md`
   (the "Coverage and rigor" and "Isolation" sections, the lines),
   `completion.md` (drop "Roadmap reconciliation", add the recovery
   facts the proposal names), `evidence.md` (the "Label" heading goes;
   lines are numbered). Record each applied proposal in the template's
   leading comment with the date.

3. **One populated example per template**, at
   `templates/examples/<record>/<entry>.md`, the layout the web view
   reads. Each example is one realistic entry from one imagined change
   (choose one small, concrete change and keep it the same across every
   example, so the examples read as one history): properties filled with
   plausible values, every body section written as an agent would write
   it, no placeholders. The examples must agree with the rules: the
   review example's first line records rigor and coverage with the factor
   evidence; the research report example says what it shows and does not;
   the intent example numbers its done items and says who observes each.

4. **Two example runs**, `templates/examples/planning-ledger-run.md` and
   `templates/examples/change-ledger-run.md`: the same imagined change's
   ledgers end to end, every entry kind of that ledger in the order the
   actions write them (the planning ledger from `idea.intent` through
   `change.propose`, including a parked and resumed stretch so the
   disposition and resumed kinds appear; the change ledger from origin
   through review, evidence, acceptance and completion), each entry in
   the template's shape with the header the helper writes. The web view
   shows any other file under `templates/examples/` whole as a run.

5. **Check.** Open the Templates tab and confirm every template shows its
   properties apart from the prose, every example sits beside its
   template and both runs render. Run `node bin/check-mapping.mjs
   planning --strict` and `node bin/check-mapping.mjs frame --strict`:
   they must still report planning 0 and frame 18 (the A5 `step:*` rows);
   nothing you edit is read by the checker, so a change in either count
   means a file outside `templates/` was touched.

6. **Finish.** In `conversion/frame/for-owner.md`, append a short section:
   the templates changed and how, the questions where drafts disagreed,
   and any property or section a rule names that no Information item
   declares (do not add it; list it). In `conversion/frame/progress.md`,
   add a row "templates" (role, model, date, counts: templates edited,
   examples, runs, questions) and a handoff note for the owner review
   that follows (what to look at first). In `STATUS.md`, mark "Next
   step" item 2 done and update the frame row. Commit `templates/`,
   `conversion/frame/` and `STATUS.md` with the message
   `templates: properties, proposals and examples (distiller)` and one
   line on what was done. Reply with the counts, the questions, and a
   list of the files under `templates/examples/`. No launch prompt
   follows: the next sitting is the owner's review in the web interface,
   and the change workflow's pass 0 prompt is written after it.
