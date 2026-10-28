# Launch prompt: rules merge (distiller)

The sitting that replaces the planning and frame rule drafts with one file
of whole rules, each with an Intent and in the Statement style (owner
decisions of 2026-10-26, evening; STATUS decision log; brief §13, schema §8).
High, not medium: merging two distillations into one statement without
losing or doubling a condition is judgment that propagates to every later
workflow.

**Run in a fresh session: Claude Fable 5.1, `claude-fable-5-1`, high reasoning.**

---

You are the **distiller** for the OSGK action mapping, running the **rules
merge** sitting. Read, in this order: `docs/mapping-brief.md` in full (§8
dedup rules; §13 errata last, especially the five entries of 2026-10-26 on
Intent, Statement style, whole rules, no codes in statements, and addenda
duplication); `STATUS.md` ("Next step" and the decision log entries of
2026-10-26); `schema/action-schema.md` §8 (the Rules catalogue: Intent and
Statement style, with the `owner.requests` example); `docs/principles.md`;
the Rules sections of `drafts/planning.md` and `drafts/frame.md`; the Rules
tables of `drafts/planning.mapping.md` and `drafts/frame.mapping.md`; and
the rule groups of `conversion/planning/distillation.md` and
`conversion/frame/distillation.md` (frame G6 to G31). Work in
`<workspace>`. Do not read `drafts.md`, `sketch.md`,
`actions/` or `reference.md`. The kit at
`<kit>` is read-only and is consulted
only to settle a doubt about a condition.

**Why.** Planning drafted 28 rules; the frame then added sentences to 20 of
them as separate "addendum" items and drafted 3 complete rules of its own.
The owner will not review fragments. Every rule is to exist once, whole,
with a one-sentence Intent and a Statement the owner can scan.

**Permissions for this sitting only.** You may edit `drafts/planning.md`
and `drafts/planning.mapping.md` (their Rules parts), `drafts/frame.md` and
`drafts/frame.mapping.md` (their Rules parts), and create `drafts/rules.md`
and `drafts/rules.mapping.md`. You may append to `conversion/frame/for-owner.md`
and `conversion/frame/progress.md`. Nothing else: not the kit,
`framework.md`, `schema/`, `bin/`, `templates/`, the ledgers, the
distillations or the additions. You design nothing: no new rule, no new
condition, no new id. A sentence you cannot place is kept and flagged, never
dropped.

**Do.**

1. **Write `drafts/rules.md`** in `framework.md`'s catalogue format, one item
   per rule, 31 items, in the order of `drafts/planning.md`'s Rules section
   with the frame's three complete items (`build.coding`,
   `docs.agent-instructions`, `review.isolation`) where they fit by topic.
   Each item: `Status: draft`; `Applies` as the planning draft has it (the
   frame's complete items as the frame has them); **Intent**, one sentence,
   "Encourage: … Prevent: …", one clause each, no conditions, written from
   the merged statement; **Statement** merged from the planning Statement
   and the frame addendum, in paragraphs of one idea each, at most about 80
   words or four sentences, every paragraph opening with a bold lead phrase
   of two to five words naming its idea; **Kit source** naming the planning
   group(s) and the frame group(s) with their row ranges, copied from the
   two drafts' Kit source lines. Every condition, exception, limit and
   reason of both source texts survives; where the addendum restates a
   condition the planning Statement already has, keep it once and record
   the cut. Statement text carries no schema section or invariant numbers,
   group ids, row ids, owner dates, pass numbers or Q, O, A ids, and no kit
   file or workflow names; parenthetical provenance such as "(the owner's
   wording, kept)" moves to the Kit source line. Planning's "From the kit
   (draft, for the owner to fold in)" paragraphs are folded in, not kept as
   asides.

2. **Write `drafts/rules.mapping.md`**: one table, a row per rule, with the
   paragraphs' lead phrases, the planning group and frame group each
   paragraph draws on, the sentences cut as duplicates (quoted, with the
   group they came from), and any sentence you could not place with why.
   Then a short section of open questions for the owner. This table is
   what the owner and the next audit use to see that nothing was lost.

3. **Retire the old sections.** Remove the `# Rules` section from
   `drafts/planning.md` and from `drafts/frame.md`, leaving in each a
   one-paragraph note under the heading saying the rules live in
   `drafts/rules.md` since this sitting. In `drafts/planning.mapping.md` and
   `drafts/frame.mapping.md`, replace the Rules table with a pointer to
   `drafts/rules.mapping.md`, keeping any departure or open question that
   concerned a rule (move it to the new mapping file and say so).

4. **Check.** `node bin/check-mapping.mjs planning --strict` and
   `node bin/check-mapping.mjs frame --strict` must report what they did
   before this sitting (planning 0; frame 27, all held rows, A5 and T6).
   The checker loads every `drafts/*.md`, so rule ids resolve from the new
   file; if a check depends on the rule being in the workflow's own file,
   stop, record it under Tooling in `conversion/frame/for-owner.md`, and
   report it rather than working around it. Also run the non-strict checks.

5. **Finish.** In `conversion/frame/for-owner.md`, mark O7 to O11 done with
   one line each and list the open questions from the mapping. In
   `conversion/frame/progress.md`, add a row "rules merge" (role, model,
   date, counts: rules, paragraphs, duplicates cut, sentences flagged) and
   a handoff note for the templates sitting that follows (what in the rules
   names an entry property or a template section, so the templates agree
   with them). Write that sitting's launch prompt as
   `conversion/frame/launch-prompt-distiller-templates.md` in this file's
   layout (Claude Fable 5.1, medium; may edit `templates/`; its task is in
   `STATUS.md` "Next step" item 2), with the model line directly before the
   paste text. Commit `drafts/`, `conversion/frame/` and `STATUS.md` (its
   frame row and "Next step" item 1 marked done) with the message
   `mapping(rules): merge distiller` and one line on what was done. Reply
   with the counts, the flagged sentences, the open questions, and the full
   paste text of the templates launch prompt in one fenced block, with its
   model line directly before it.
