# For the owner: routing, follow-ups and focus (A6a)

Written by S1 (Claude Fable 5.2, high, work session) on 2026-11-15, in change `design-routing-follow-ups-and-focus`. Read it with `drafts/routing.md` (the rules, the follow-up topic, the label and the adapter list) and `drafts/routing.mapping.md` (the placements, the held items and the departures). The audit (S2) and the live focus check (S3) add their results below. Every question has a recommendation.

## What you are asked

Five decisions (Q1 to Q5) and one confirmation (Q6). None blocks the audit or the live check. Each is drafted as recommended, so a "yes to all" changes nothing in the drafts.

## Conflicts with the confirmed meaning

None in substance. In two places the confirmed meaning says what must happen but not which element carries it, and the drafts had to choose one: who closes an idea (Q1), and where the follow-up list is asked at a change's close (Q3).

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
- **N5. Changes to adopted text are held, not made.** Thirteen held items (H-R1 to H-R13) give A4b the exact text for `framework.md`, `drafts/execute.md`, `drafts/review.md` and the parts of `drafts/complete.md` that S1 was not allowed to edit.
- **N6. OpenSpec's own "not set up" text** (11 rows) stays with the generated OpenSpec skills. A governed project has OpenSpec installed, so the routing drafts add nothing for it.
- **N7. The reserve reminder** is drafted and marked held in reserve. The live check decides whether it is adopted.

## Audit result (S2)

Not yet run.

## Live check result (S3)

Not yet run.

## Owner answers

