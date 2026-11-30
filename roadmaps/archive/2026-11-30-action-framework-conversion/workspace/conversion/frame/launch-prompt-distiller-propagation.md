# Launch prompt: propagation of the owner's decisions of 2026-10-27 (distiller)

Run in a fresh session: Claude Fable 5.1, `claude-fable-5-1`, **high** reasoning.

---

You are the **distiller** for the OSGK action mapping, running the
**propagation** sitting for the owner's decisions of 2026-10-27. Read, in this
order: `STATUS.md` ("Next step" item 5 and every decision-log entry dated
2026-10-27); `conversion/frame/progress.md` (the five notes of 2026-10-27 and
the templates handoff of 2026-10-26); `conversion/frame/for-owner.md` (the
"Templates" section); `docs/mapping-brief.md` §4, §6 (M1, M2, M4, M14) and
§13; `schema/action-schema.md` §5, §6, §8, §8a and the preamble topics in
`framework.md` and `drafts/frame.md` (`record-header`); the planning actions
and the Information items in `framework.md` and `drafts/planning.md`;
`drafts/rules.md` items `review.rigor`, `review.correction-routing`,
`owner.authority`; `templates/` in full, including `templates/examples/`.
Work in `<workspace>`. Do not read `drafts.md`,
`sketch.md`, `actions/` or `reference.md`. The kit at
`<kit>` is read-only.

**Why.** The owner reviewed the templates in the web interface on 2026-10-27
and made nine decisions, recorded in the `STATUS.md` decision log and applied
to `templates/` only. `framework.md`, the schema, the drafts, the ledger and
the distillation still say the old things. The change workflow's pass 0
cannot start from a framework that contradicts the log.

**Permissions for this sitting.** You may edit `framework.md`,
`schema/action-schema.md`, `docs/mapping-brief.md` (§6 register entries and
a §13 erratum), `drafts/planning.md`, `drafts/planning.mapping.md`,
`drafts/frame.md`, `drafts/frame.mapping.md`, `drafts/rules.md`,
`drafts/rules.mapping.md`, `conversion/planning/ledger.md`,
`conversion/planning/distillation.md`, `conversion/frame/ledger.md`,
`conversion/frame/distillation.md`, `conversion/frame/catalogue-additions.md`,
`templates/` (including renaming and deleting files), `STATUS.md`,
`conversion/frame/for-owner.md` and `conversion/frame/progress.md`. Agent
wording in `framework.md` and the schema is marked draft and dated, as
before. You design nothing beyond what the decisions say; where a decision
leaves a choice open, take the distiller's recommendation recorded with it
and say so in `for-owner.md`. Do not edit `bin/`; if the parser or checker
cannot take a change (for example an entry id with a space, or a renamed
record id), record it as a tooling item and keep the old form in the file the
tool reads.

**The nine decisions (STATUS decision log, 2026-10-27), and where each lands.**

1. **No parked state, no resumption; Q3 closed as "no home".** Remove the
   park routes of `idea.intent`, `idea.research`, `idea.propose-sequence`
   and `change.propose` and the "approve and park" option; an action's
   terminal route commits its records and the owner returns when they
   choose; every action re-reads the idea's records on entry (the
   read-context steps already do). The disposition keeps `withdrawn`,
   `became`, `absorbed`, `realized`. Retire the `resumed` entry kind and
   template; remove the idea state property wherever it is named (the
   planning-ledger write rules, Q9). Schema §5: drop the parked example from
   the conditional-records text; §8a's example block uses another outcome.
   Ledger rows that fed the park routes and the parked disposition go
   `superseded:` with the decision named; register M2 and M4 amended.
2. **Corrections name their reach with the one layer vocabulary.** Retire
   the `re-scope` and `meaning reconfirmed` entry kinds and templates: a
   correction is a review line and `review.dispose`'s disposition names the
   layer (objective, research, sequence, meaning, plan, delivery). Planning-
   ledger write rules and `framework.md`'s Information item lose the two
   entries; `review.correction-routing` already carries the rule.
3. **Numbered entries and front-matter headers.** The preamble
   `record-header` (`framework.md`, `drafts/frame.md`) describes the header
   as a block of `key: value` lines, one record with the entry's declared
   properties: entry or version, kind, record, idea or change, action,
   route, date, session, source, purpose, authority, base, summary, then the
   declared properties; entries numbered chronologically within their
   ledger, artifact entries by version; the heading is number, kind, action
   and route. Sequence items carry their fields as `key: value` lines.
   Schema §8a says the same in one paragraph. The templates already have it.
4. **`planning-ledger` becomes `idea-ledger`.** The record id, every
   `planning-ledger ›` reference in actions, routes, facts and rules, the
   templates folder (`templates/planning-ledger/` → `templates/idea-ledger/`,
   with the examples folder), the Information item's Location text, the
   ledger rows' destinations (`information:planning-ledger` →
   `information:idea-ledger`, one replace, as the `change.propose` rename
   was done), the distillation and the mapping files. Keep `--strict`
   matching.
5. **The intent carries the idea's current summary.** Declare a fact
   (`idea.summary`, observed by `idea › intent.summary`, Use selective)
   read by `idea.intent`'s read-context step and named in the routing
   layer's related-targets note; the Information item `idea` declares the
   `summary` property on the intent and says it names the capabilities or
   specs the objective concerns; the overlap check runs at two layers
   (objective at `idea.intent`, solution at `change.propose`'s
   review-solution step): add that sentence to both steps.
6. **`assessment` is `research assessment`.** Rename the entry kind in the
   Information item, the actions' routes and Records, and the template file.
   Apply the owner's question with the distiller's recommendation: the
   research assessment is `idea.research`'s review step (`review-research`
   absorbs `assess`): one line per question, a round that comes back
   incomplete is a corrected line and another round within the round limit,
   "objective in question" is an open line whose reach is the objective and
   goes to `review.dispose`, which routes it to `idea.intent`; the research
   assessment entry's Result, Spot checks and Contradictions become that
   entry's lines and Limitations. Retire the separate entry kind and
   template; revise the Q1 decision of 2026-10-25 in the register (M14) and
   `change.propose`'s "objective in question" sentence. If the owner has
   said otherwise at launch, keep the entry and make its Result a property.
7. **The change-ledger review's `subject` names the records reviewed**, one
   or more of intent, research, proposal and design, specs and tasks,
   implementation. Replace the values in the Information item and wherever
   `subject: plan` or `delivery` appears in actions and rules.
8. **Short rigor labels, defined.** `review.rigor` and the review templates
   use Verification, Focused, Deep, Adversarial, each defined as the
   change-ledger review template now defines them; the long phrases go.
9. **`review.plan` is a series of judgments across the whole plan;
   `change.write` keeps the fidelity review.** Rename the action
   `review.planning` (the subject is the whole chain, not the plan file);
   replace `review-chain` and `review-plan` by one review step per judgment
   as the example entry `templates/examples/change-ledger/review.md` lists
   them (six, in that order), each with its Of, Against and Ref; the
   execution approval step stays last. Re-point the frame ledger rows on
   `review.plan › review-chain` and `review-plan` to the judgment steps
   (pass 4c's method: one replace per label, `prop:` in the Note), and the
   distillation G62.

**Pending the owner at launch** (apply only if the owner's launch message
confirms; otherwise list in `for-owner.md`): the support-material wording
(files beside the artifact, named from a report or evidence entry, sanitized,
advisory, read by nothing); front matter on `proposal.md` (change, idea,
item, summary; OpenSpec 1.8.0 tolerates it, tested 2026-10-27); the
intent summary naming capabilities (decision 5 assumes yes).

**Templates and examples.** Rename the folder; delete `resumed.md`,
`re-scope.md`, `meaning-reconfirmed.md`, `assessment.md` and their examples;
rewrite the planning-ledger run, the idea run, the research run and the
timeline without the parked stretch: the owner approves the meaning on
2026-11-05 and starts now, or the history is shortened to one pass (your
choice; keep the examples one history). Renumber the entries. The example
`review.planning` entry's step labels become the framework's.

**Check.** `node bin/check-mapping.mjs planning --strict` and `frame
--strict` report planning 0 and frame 18 at the end; the web view
(`/drafts`, Templates tab) shows every remaining template with its example
and the runs; `framework.md` loads in the editor with no new problems.

**Finish.** `for-owner.md`: a short section listing each decision, where it
landed, the choices you made and the pending items. `progress.md`: a row
"propagation" and a handoff note for the change workflow's pass 0.
`STATUS.md`: item 5 done, the frame row and the decision-log entries marked
"propagated". Commit everything with the message `propagate: owner decisions
of 2026-10-27 (distiller)`. Then write the change workflow's pass 0 launch
prompt as `conversion/change/launch-prompt-distiller-0.md` (Claude Fable
5.1, medium; `sources.txt` from the kit's change-write sources) and paste it
in the reply.
