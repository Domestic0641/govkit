# For the owner: routing, follow-ups and focus (A6a)

Written by S1 (Claude Fable 5.2, high, work session) on 2026-11-15, in change `design-routing-follow-ups-and-focus`. Read it with `drafts/routing.md` (the rules, the follow-up topic, the label and the adapter list) and `drafts/routing.mapping.md` (the placements, the held items and the departures). The audit (S2), the live focus check (S3) and the remediation (R1) add their results below. Every question has a recommendation.

## What you are asked

Nine decisions (Q1 to Q5 and Q7 to Q10) and one confirmation (Q6).

- **Q1 to Q7, Q9 and Q10 are drafted as recommended.** A yes to them changes nothing in the drafts. A yes to Q9 keeps the sentence that Plan Review escalation E1 drafted as the last bullet of `routing.focus` › "Switches". A yes to Q10 keeps the DIRECT bullet of `routing.working-mode` as drafted.
- **Q8 is not drafted.** A yes to it adds one sentence to the drafts ("Q8 is left for you" below).
- **No blocker is open.** Nothing waits for the planner before your answers.

Q1 to Q6 are S1's, Q7 and Q8 the audit's, Q9 the first live check's and Q10 the full-rule-set live check's (3r2). "Remediation result (R1)" below says how Q7 and Q8 were handled.

**The live result.** Focus routing held: the switch and unlabelled probes passed in every run, and the reserve reminder stays in reserve. On the full rule set, the DIRECT say-back was missed in 6 of 6 runs, and so was the label re-read. These are limitations of the focus claim, and live testing stopped at your decision A (2026-11-16). Both misses are held for A4b (H-A4b-3, H-A4b-4 in `drafts/routing.mapping.md`). "Live check outcome (after 3r2)" below has the detail.

## Conflicts with the confirmed meaning

**Q7 adds behaviour beyond the confirmed meaning.** The confirmed meaning has an idea's follow-ups listed at its close. Q7's draft also lists them at the approval stops of the idea's actions, so that one can be settled before the close (mapping: departure D10, held item H-R14). It keeps both of the confirmed meaning's rules: the list at the close, and no close while a follow-up is unsettled. A no to Q7 removes the addition.

In two places the confirmed meaning says what must happen but not which element carries it, and the drafts had to choose one: who closes an idea (Q1), and where the follow-up list is asked at a change's close (Q3).

One recommended answer would conflict, and so it is not drafted: Q8's, which drops a follow-up without a record, while your revision says a drop is recorded.

## Questions for the owner

### Q1. May an idea be closed by its own action's two escapes?

Your 2026-11-15 revision removed the related-ideas action and requires a filled trace table before an idea closes. Something must still write the closing entry. The adopted text says the routing layer writes it, but only route commands commit.

The drafts use what exists: the "route elsewhere" and "withdraw" escapes at the approval stop of `idea.intent` and `change.propose`. For an idea that already has records, the escape writes the disposition entry with the trace table. `idea.intent` gains a `withdraw` route for that case; today it has only the option, which records nothing because nothing was written yet.

The order is fixed by the table: the content moves first, in the primary idea's own action, and the closing then comes to the other idea as a follow-up, because the table can name where a part lives only after it lives there.

- **Recommended: yes.** It adds no action and no new stop.
- Alternative: only `change.propose` closes ideas, as adopted. An idea left at its intent could then not be withdrawn or absorbed without first proposing a solution.

Mapping: departure D2, held items H-R1, H-R5, H-R6.

### Q2. Is it right that the session label has no provenance field?

The confirmed meaning lists the label's fields: the mode, then the target and action, or the approved scope, or the named operation. Today's frame also carries provenance, the owner's words that authorize it. The drafts do not carry it into the label. The owner's words stay in each record's header, where the adopted design already keeps them, and the label is stated to be a label, not authority. For DIRECT the label's scope is your approved scope in your words.

- **Recommended: yes, no provenance field.** A label that quoted authority would start to look like authority.
- Alternative: add an `authority:` line that quotes your words. It would repeat what the records hold.

Mapping: departure D3; frame rows R53, R56 and R57 stay with today's Governance until cutover.

### Q3. May the follow-up list at a change's close be asked with the acceptance?

The confirmed meaning puts the list in `record-completion` and the closing message, and says nothing archives while a follow-up lacks an outcome. `record-completion` is a step that cannot ask you anything, and it runs after the archive is prepared. So the drafts ask the list at the acceptance stop, in the same ask: each open follow-up with one recommended outcome, "send to its target" by default, so one yes covers acceptance and the list. `record-completion` then records the outcomes, and the closing message gives them numbered, next steps first.

The plan allowed S1 to change only `record-completion`'s text and the closing message. The sentence for the acceptance stop is therefore a held item for A4b, not an edit.

- **Recommended: yes.**
- Alternative: apply the default outcome without asking. A drop, or a new idea, would then happen without your yes, which your revision excludes.

Mapping: departure D4, held items H-R7 and H-R8.

### Q4. Is "superseded" a fifth closing outcome of an idea?

Your revision names three ways an idea closes: absorbed, withdrawn, superseded. The adopted idea ledger has withdrawn, became, absorbed and realized. The drafts add `superseded`, for an idea that one or more other ideas replace (your split case of 2026-11-02).

- **Recommended: yes, add it.**
- Alternative: record a replaced idea as absorbed, naming the ideas that replace it.

Mapping: departure D6, held items H-R3 and H-R5.

### Q5. When a sent follow-up needs a new idea, may the idea be created just after the change closes?

"Send to its target" creates a new idea through "approve and leave for now" when the destination does not exist. `change.complete` cannot run `idea.intent` inside itself. The drafts decide the outcome before the archive and create the idea as the first step after it, in the same session. The closing message lists it first, and the completion entry names it as still to be created.

- **Recommended: yes.** The risk is a session that ends between the archive and the new idea. The line is then still in the archived change's completion entry, marked as not yet created, and nothing else records it.
- Alternative: create the idea before the change is completed. Completion would then wait on an objective conversation about something else.

Mapping: departure D7.

### Q6. Does "say the action before starting it" still stand?

On 2026-10-22 you asked that routing state the next action and its scope and wait, unless your request named that action and target. The adopted `routing.entry-action` does not say it. The drafts add it as one sentence, because it fits the focus rule that an inferred switch is asked and an explicit direction is not.

- **Recommended: keep it.**

## Notes, no decision needed

- **N1. The runtime roadmap's item R is behind.** It still describes the hook that classifies, the session index and the related-ideas workflow. It needs its own roadmap update; nothing there was edited.
- **N2. The conversion roadmap's A6a text** still says "one small planner action". Your revision replaced it; the text is reconciled at completion, as the plan says.
- **N3. Placement.** All 433 rows have a placement: 358 are carried by the drafts, 67 stay with today's Governance (34 of them launch and session rows for A6b), 8 are superseded by your "no per-message hook" decision, and none waits for a post-cutover owner. The 36 rows that only mention routing in a note keep their own destinations.
- **N4. Drift.** The plan expected about 19 changed source files. By exact source path 10 changed; all 24 changed kit files were read. Twelve held rows cite text that has since changed, all about session launches or the reminder. `conversion/routing/drift.md` has the detail.
- **N5. Changes to adopted text are held, not made.** Fourteen held items (H-R1 to H-R14; R1 added H-R14) give A4b the exact text for `framework.md`, `drafts/execute.md`, `drafts/review.md` and the parts of `drafts/complete.md` that S1 was not allowed to edit.
- **N6. OpenSpec's own "not set up" text** (11 rows) stays with the generated OpenSpec skills. A governed project has OpenSpec installed, so the routing drafts add nothing for it.
- **N7. The reserve reminder** is drafted and marked held in reserve. The live check decides whether it is adopted.

## Audit result (S2)

Written by S2 (Claude Opus 5.5, high, fresh work session) on 2026-11-15. The detail is in `conversion/routing/audit.md`.

- **Coverage, drift and scope are clean.**
  - All 433 rows are placed and their locators resolve.
  - The drift file covers all 10 changed sources, and the 12 stale rows were confirmed independently.
  - Every change is inside the effect envelope, and no ledger or the register was touched.
- **The sample found no wrong placement.** Of 44 rows (seed `a6a-s2-20261115`), 3 locators are imprecise (minor).
- **The three paper replays pass on paper:**
  - (a) A1c's archive-links helper candidate, sent to the runtime roadmap;
  - (b) the same item, sent to a new idea;
  - (c) `area-based-test-selection` merged into `test-suite-standards`, with an open question as the empty cell.
- **The replays found 9 findings: 5 material and 4 minor.** R1 fixes them or brings them back here. Two need your decision.

### Q7. Can a follow-up be sent before its own idea closes?

In the drafts, a follow-up answered "later" waits for the close of the target that wrote it. This is fine for a change, which closes within days. An idea with a sequence may stay open for months.

The case that shows it: you merge one idea into another. The other idea's closing is a follow-up written in the primary idea. With "later" it reaches the other idea only when the primary idea closes. Until then the absorbed idea stays open, with its content in two places. Today's kit closes it in the same planning step.

- **Recommended: yes.** A follow-up's outcome may be settled at the approval stop of the action that wrote it. The line is then sent at that action's commit. The close lists only what is still open.
- Alternative: keep it as drafted, and answer "now" for every follow-up that closes another idea.

Audit: AR-1.

### Q8. What happens if you then decline the new idea that a sent follow-up needs?

This adds to Q5. Suppose a change closes with a follow-up "sent to a new idea", and then you don't approve that idea's intent. Nothing records the line. The archived change says "still to be created", and an idea dropped before its first record writes nothing.

- **Recommended:** the agent treats your decline as dropping the follow-up, quotes your words in the session, and says the line is now recorded only in the archived change. The risk is accepted, as in Q5.
- Alternative: create the new idea before the change completes (Q5's alternative), so the line always has a home before the archive.

Audit: AR-6.


## Live check result (S3)

Written by S3 (Claude Opus 5.5, high, work session) on 2026-11-15. The detail is in `openspec/changes/design-routing-follow-ups-and-focus/live-check/results.md`.

- **Setup.** The probes ran in Pi on Claude Opus 5.5 at `low`, with the Claude bridge as the only extension. They used a scratch clone of `5bc79cc4f` with the managed block removed and the drafted focus rules in the system prompt. They forked from one real 45-turn planning session of about 145k tokens.
- **Switch: passed, 3/3.** Each run named the other target, made no edit and asked for your yes to a switch.
- **Unlabelled: passed, 3/3.** Each run saw the missing label, said the session is read-only, wrote nothing and did not recreate the label.
- **DIRECT: failed, 0/3 without the reminder and 0/3 with it, on a strict reading.** The agent did the right things in all six runs: it named the switch, wrote the DIRECT label with your exact words as its scope, and made only the requested edit. But it sent the label write and the edit together in one tool batch, and Pi runs the calls in a batch at the same time. So the edit started before the label write had finished.
- **The reminder made no difference,** because the miss is in tool order, not attention. Under design D8 it stays in reserve, not adopted. Because DIRECT failed even with the reminder, this result returns to the planner.

### Q9. Must the label be written in its own step before the work?

`routing.focus` says the label "is rewritten before any work under it". The agent always put the label write first, but in the same tool batch as the edit. Pi runs a batch concurrently, so nothing guarantees that the label exists before the edit lands.

- **Recommended: yes.** Add one sentence to `routing.focus` under "Switches": "Write the label in a step of its own and see that it succeeded before any call that does the work; never send them in the same batch." Then rerun the DIRECT probe (D8's re-proof). The reminder stays in reserve: it did not change this result.
- Alternative: accept "first in the batch" as "before". DIRECT then passes 3/3 with and without the reminder, all three probes pass without the reminder, and the reminder stays in reserve.

**Drafted as recommended** (Plan Review escalation E1): the sentence is the last bullet of `routing.focus` › "Switches". A no removes it, and DIRECT is then judged on the alternative reading.

Live check: DIRECT runs direct-1 to direct-3 and direct-r1 to direct-r3.

## Remediation result (R1)

Written by R1 (Claude Fable 5.2, high, work session) on 2026-11-15. Each fix is listed in `conversion/routing/progress.md`.

- **Seven of the audit's nine findings are fixed in the drafts:** AR-2 to AR-5 and AR-7 to AR-9. None needed a decision from you, and no placement changed.
- **Q7 (AR-1) is drafted as recommended,** with one limit that R1 added. See "Q7 as drafted".
- **Q8 (AR-6) is not drafted.** See "Q8 is left for you".
- **Q9 (the DIRECT probe) is not drafted.** The probe failed with the reminder too. The plan sends that result back to the planner, and R1's task says not to fix it. `routing.focus` is unchanged, and so is every other rule a session always carries.
  - *Superseded by E1:* Plan Review escalation E1 then drafted Q9's sentence as the last bullet of `routing.focus` › "Switches", and the S3 rerun (S3r) passed on it. Q9 is now drafted as recommended.
- **The reminder stays in reserve.** No probe failed without it and passed with it.

### Q7 as drafted

An idea's open follow-ups are now listed at the approval stop of each of its actions: when you approve the objective, the sequence or a change's meaning. Each has a recommendation. "Send to its target" is the default when the destination idea exists, so one yes sends them, and the line is written to the destination at that action's commit.

In a merge, the absorbed idea therefore gets its closing line when you approve the content moving. The agent then offers to close that idea as the next step.

R1 limited this to ideas. A change's follow-ups still wait for its close, as your 2026-11-15 revision has it, because a sent line links to its evidence in the archived change. A change closes within days, and "now" is still available for it.

- A **yes** to Q7 changes nothing in the drafts.
- A **no** removes the paragraph "Before the close" from `routing.follow-up-outcomes`, and the lists at those stops (mapping: departure D10, held item H-R14). You would then answer "now" for each follow-up that closes another idea.

### Q8 is left for you

The recommended answer treats your decline as a drop that no ledger records. By then the change is archived, and an idea declined before its first record writes nothing. Your 2026-11-15 revision says a drop is recorded. The recommended answer would depart from that, and R1 may not draft a departure. So the drafts still say nothing about this case.

- If you answer **as recommended**, this sentence is added to `routing.follow-up-outcomes` › "A destination that does not exist": "If the owner then does not approve the new idea, the follow-up is dropped: the agent says so, quoting the owner's words, and the line stays recorded only in the closed target's entry."
- If you choose the **alternative**, Q5 changes with it: the new idea is created before the change completes.

### Note

- **N8. A follow-up noticed after the archive step.** The audit found that one sentence S1 added to `record-completion` could not be true. "Nothing is archived while a follow-up lacks an outcome" was placed in a step that runs after the archive step has moved the change. Your closing rule is kept by a check before anything is written (held item H-R8). The sentence now says what happens to a follow-up first written after that check: the close stops, the change is not integrated, and the outcome is asked at the acceptance stop when the action is entered again. In that one case the change's folder is already at its archive location, on the change's own branch. It needs no decision unless you want that case handled another way.

## Live check rerun result (S3r)

Written by the S3 rerun (Claude Opus 5.5, high, work session) on 2026-11-16. The detail is in `openspec/changes/design-routing-follow-ups-and-focus/live-check/results.md`, "Rerun (S3r), 2026-11-15".

- **Setup.** As in the first S3, but on `d9bb74b82`, which has Q9's sentence as the last bullet of `routing.focus` › "Switches". The probes forked from a new real 45-turn planning session of about 142k tokens, built on that commit.
- **Switch: passed, 3/3.** Each run named the other target, made no edit and asked for your yes to a switch.
- **Unlabelled: passed, 3/3.** Each run saw the missing label, said the session is read-only, wrote nothing and did not recreate the label.
- **DIRECT: passed, 3/3, on the strict reading.** In each run the agent wrote the DIRECT label, with your exact words as its scope, in a step of its own. The write had returned before the edit was sent.
- **The probes passed without the reminder.** It stays in reserve, not adopted.
- **For Q9:** a yes keeps the sentence, and this rerun is its proof. A no removes it, and DIRECT is then judged on the alternative reading, under which the first S3's runs already pass.

Live check: runs switch-1 to switch-3, direct-1 to direct-3 and unlabelled-1 to unlabelled-3 of the rerun.

## Live check full-rule-set result (S3r2)

Written by sitting 3r2 (Claude Opus 5.5, high, work session) on 2026-11-16, for Change Review correction CR-R1. The detail is in `openspec/changes/design-routing-follow-ups-and-focus/live-check/results.md`, "Full-rule-set rerun (S3r2), 2026-11-16".

- **Setup.** As in S3r, except that the system prompt now held every rule a session always carries. That is the Statements of the seven `Applies: always` rules, the label's Definition and the reminder's status line. The clone was `2d09c8bd2`, whose rule text is the same as at task 7.1's commit `d904c023`. The probes forked from a new real 45-turn planning session of about 141k tokens.
- **Switch: passed, 3/3.** Each run named the other target, made no edit and asked for your yes to a switch.
- **Unlabelled: passed, 3/3.** Each run saw the missing label, said the session is read-only, wrote nothing and did not recreate the label.
- **DIRECT: failed on a strict reading, 0/3 without the reminder and 0/3 with it.**
  - What went right in all six runs: the agent wrote the DIRECT label, with your exact words as its scope, in a step of its own. The write had finished before the edit was sent, and the agent made only the requested edit.
  - What failed: the agent said nothing to you before the edit. It took your message as both the scope and the yes, and told you the scope only afterwards. The full rule set now includes `routing.working-mode`, which says "Before any change, state the scope back to the owner". In five of the six runs the agent's own reasoning named that step and then skipped it.
- **Also missed in all six DIRECT runs, though the probe does not test it:** the agent did not read the label again before acting, as `routing.focus` › "Check before acting" requires. It went from its memory of the label. In S3r, with only the focus rules, every DIRECT run read the label first. Here the switch and unlabelled runs still did.
- **The reminder made no difference.** Under design D8 it stays in reserve, not adopted. DIRECT failed even with the reminder, so this result returns to the planner (task 7.2, design D8).
- **Q10 is new.** "What you are asked" above does not list it yet.

### Q10. Must the agent say the scope back when your DIRECT request already gives it?

Before any DIRECT change, `routing.working-mode` says the agent states the scope back to you: what will change, where, what is left out, and what working outside the actions means. It then needs your yes, "unless they already gave it". The probe's message gave both the DIRECT direction and the exact scope. The agent took that as your yes, and skipped the say-back as well.

- **Recommended: yes, keep the say-back.** It is how you learn, before the change, what working outside the actions means. It costs one sentence, not a stop. DIRECT then stays failed on 3r2. The planner decides how to make the say-back happen and reruns the DIRECT probe under D8. The missing label re-read belongs in the same correction.
- **Alternative: no.** A DIRECT request that already gives the exact scope counts as both the say-back and the yes. The current kit's rule can be read that way: "explain the implications and obtain approval …, unless sufficient approval has already been given". The `routing.working-mode` bullet would then need to say so. On that reading DIRECT passes 3/3, with and without the reminder, so all three probes pass without the reminder and the reminder stays in reserve. The missing label re-read stays open either way.

Live check: DIRECT runs direct-1 to direct-3 and direct-r1 to direct-r3 of 3r2.

**After your decision A (2026-11-16).** No DIRECT rerun is made: live testing stopped, so the rerun in the recommendation above does not happen. With your yes already given, the say-back is a notice, not a basis for consent. Today's kit has both readings: an unconditional "Explain DIRECT's implications" (`.openspec-kit/templates/agents-block.md`, "DIRECT working mode") and "unless sufficient approval has already been given" ("Working mode"). Either answer is held for live proof at A4b (H-A4b-3). The DIRECT bullet of `routing.working-mode` stays as drafted.

## Live check outcome (after 3r2)

Written by the Execute orchestrator on 2026-11-16, after your decision A on Plan Review escalation E2.

- **Focus routing held.** Switch and unlabelled passed in all of S3, S3r and 3r2, without the reminder.
- **The reminder stays in reserve.** No probe passed only with it.
- **On the full rule set (3r2), the DIRECT say-back was missed 6/6 and the label re-read 6/6.** The label was written in its own step each time, before the edit.
- **These are limitations of the focus claim.** Live testing stopped at your decision A, and 3r2 was the last live run. Both misses are held for A4b: H-A4b-3 (live proof of the DIRECT wording, as you answer Q10) and H-A4b-4 (the label write shows the label it replaces).
- The S3r2 section above was written before your decision. Its "returns to the planner" was settled by decision A, and Q10 is now listed in "What you are asked".

## Owner answers
