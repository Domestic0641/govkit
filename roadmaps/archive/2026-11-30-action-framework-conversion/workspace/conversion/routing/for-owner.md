# For the owner: routing, follow-ups and focus (A6a)

Written by S1 (Claude Fable 5.2, high, work session) on 2026-11-15, in change `design-routing-follow-ups-and-focus`. Read it with `drafts/routing.md` (the rules, the follow-up topic, the label and the adapter list) and `drafts/routing.mapping.md` (the placements, the held items and the departures). The audit (S2), the live focus check (S3) and the remediation (R1) add their results below. R2 (the same model and thinking, 2026-11-16) brought the sheet up to date for your decision of 2026-11-16, Change Review correction CR-R2. R3 (the same model and thinking, 2026-11-16) then brought it up to date for your round 3 decision (design D10): follow-ups are files in one project list, written through a helper, and CR-R2's mechanism, a follow-up found by reference, is replaced. A passage that describes a replaced design is marked "Replaced by D10". R3f (the same model and thinking, 2026-11-16) then fixed the items of the audit of the round 3 text and of the plain-language check. "Fixes after the audit and the plain-language check (R3f)" says what changed. Every question has a recommendation. You answered every question on 2026-11-16, after Change Review round 4. The planner applied the answers (design D11), then your direction after the review of those answers (design D12), then a last wording pass after the review of D12. "Owner answers" at the end of this file lists each answer and what it changed.

## What you are asked

**Answered on 2026-11-16.** See "Owner answers" at the end. The list below is kept as it was asked.

Twelve decisions (Q1 to Q5 and Q9 to Q15) and one confirmation (Q6). Q7 and Q8 are replaced by your round 3 decision (design D10) and need nothing from you.

- **Q1, Q2, Q4, Q6, Q9 and Q10 are drafted as recommended.** A yes to them changes nothing in the drafts. A yes to Q9 keeps the sentence that Plan Review escalation E1 drafted as the last bullet of `routing.focus` › "Switches". A yes to Q10 keeps the DIRECT bullet of `routing.working-mode` as drafted.
- **Q3 and Q5 are restated for D10,** and are drafted as recommended in their new form. Each says what changed.
- **Q7 and Q8 are replaced by D10.** They keep their numbers.
- **Q11 is the footer.** It is not designed in this change. It is under "Still open from CR-R2" below.
- **Q12 to Q15 came after the round 3 redraft.** Q12 is from the audit of that redraft, under "Audit after round 3 (S3a)". Q13 to Q15 are from the plain-language check, under "Plain-language check (PL)". For Q12 to Q14 the text stays as it is until you answer. For Q15 only the opening sentence of the list is reworded, and the list and its name wait for you.
- **Six drafting choices** go a little beyond the words of your round 3 decision. They are listed at the end of "Project follow-up list (round 3)". They need an answer only if one is wrong.
- **Your question on the session label** is answered under "Your question on the session label".
- **No blocker is open.** Nothing waits for the planner before your answers.

**The live result.** Focus routing held: the switch and unlabelled probes passed in every run, and the reserve reminder stays in reserve. On the full rule set, the DIRECT say-back was missed in 6 of 6 runs, and so was the label re-read. These two misses limit what the live check proves about focus. Live testing stopped on 2026-11-16, when you chose option A: stop testing and record the misses. Both misses are held for A4b (H-A4b-3, H-A4b-4 in `drafts/routing.mapping.md`). "Live check outcome (after 3r2)" below has the detail. Neither CR-R2 nor the round 3 revision changed a rule a session always carries, so that result still describes the current text. The round 3 revision leaves a known gap in those rules. "Project follow-up list (round 3)" states it.

## Project follow-up list (round 3)

Written by R3 (Claude Fable 5.2, high, work session) on 2026-11-16. You approved this revision on 2026-11-16 ("Approve"), after your comments on the round 3 drafts and the review of them. The meaning is design D10 of the change. `conversion/routing/progress.md` lists every text R3 changed.

**What the drafts now say.**

- **One follow-up, one file.** Each follow-up is a small file in one project list, `follow-ups/` on the `ideas` branch. It has a one-line summary, where it came from, its primary target, a status and an analysis note. The primary target is the one target that receives it: an existing idea, an existing change, or a new idea. Before adding it, the agent checks whether an existing idea or change, or a proposed idea, already covers the item; only if none does is it a new idea. Other targets it touches are related targets, for context only (your direction, design D12). No ledger holds a follow-up.
- **The analysis note.** The agent that saw the issue writes it at the time, under nine headings: the primary target and why it is that one, why it matters, your intent, what happened, the evidence as links with what each shows and why it is relevant, related targets (context only), the likely cause, a possible fix, and what was not checked. A proposed idea uses the same headings (your answers, designs D11 and D12). A worker puts the same content in its return, writes "not checked" for what it cannot see, and the action that receives it completes those headings.
- **A helper does the writing.** `osgk follow-up` has five verbs: `add`, `list`, `point`, `done` and `drop`. The helper writes the file, and the action's own route commits it.
- **When you are asked.**
  - If you raised the item, the agent notes it and tells you: "Noted for X: …". You may answer "drop" or "now".
  - If the agent raised it, the follow-up is unconfirmed until you say yes, and no destination sees it before then. The agent asks at the action's next stop, as one list with one question. It asks at once only when the item cannot wait.
  - A follow-up for a new idea is always confirmed with you when it is written. Each question names the follow-up's primary target and says whether it is a new idea.
  - "Start now?" is asked only when waiting would cost work, such as merging ideas into a sequence.
- **At the destination.** Each action on an idea or a change starts with the open follow-ups for it. It treats each as input to verify. It marks it done, drops it with your yes, or leaves it open.
- **During execution.** The executor does not take up a follow-up. At each task boundary it asks the helper whether a new one is open for the change. If so, it finishes the unit in hand and goes to `review.dispose`, which decides. If a follow-up changes the plan, the plan is corrected before execution resumes. One that concerns only the delivery waits for the delivery review, and execution resumes. The delivery review marks it done when the delivery carried it out (design D11).
- **Closing.** Nothing closes while a follow-up it raised is unconfirmed. A change does not archive while a follow-up for it is open. An idea that closes settles every open follow-up for it: done, dropped in your words, or pointed to where its content went. After an idea has closed, its follow-ups are not passed on to wherever its content went.
- **Cleanup at two moments only.** An orphaned follow-up is one whose destination will never be worked on. Orphaned follow-ups are listed for you when a change is accepted, before the archive, and when an idea closes or its sequence is realized. You drop one or point it elsewhere, and the answer is applied to the follow-up itself. Nothing is written in an unrelated target's ledger. A proposed idea is never orphaned (design D12).
- **An idea that becomes a change** settles every open follow-up for it at `change.propose`: taken into the change's proposal and design (marked done, and the design names it), pointed elsewhere, or dropped in your words. None is passed on to the change. An idea with a sequence keeps only a follow-up for a later item or for the sequence itself (your answer to Q12, design D11; design D12).
- **Proposed ideas** (follow-ups for a new idea not yet created) are compared with what you say you want to work on, and only those that align are brought forward. That comparison happens only where the work is already compared with related ideas and changes: when an idea is planned (`idea.intent`), when a change's solution is reviewed (`change.propose`), when a plan is reviewed (`review.planning`), and when a follow-up is noted. Unrelated proposed ideas are not shown at a stop. For each aligned one that overlaps the work, the agent recommends taking it in, keeping it separate with the boundary stated, or dropping it, and you decide. An overlap whose boundary is already stated is not asked again unless something changed. When a change or an idea closes, its closing message proposes "Create idea X?" for each proposed idea it raised. The proposal does not hold the close. A proposed idea is never orphaned: it stays proposed until it is taken in, created or dropped (your answers and direction, designs D11 and D12).
- **Another repository, such as the kit.** The agent asks you at the time. On your yes it removes sensitive detail, switches to a checkout that is verified to be that repository and runs that repository's own `idea.intent`. With no such checkout it gives you the note, with sensitive detail removed, to take there by hand.
- **Wording.** The drafts say "follow-up" for a follow-up, and keep "line" only for a line of a review entry. The five sentences you could not follow are deleted, and what they meant is said plainly where it is still needed.

**The two departures you approved.**

1. **The list replaces follow-ups by reference.** This replaces your CR-R2 decision 1. With it go three parts of your 2026-11-15 words: the one-line format, "written to own target's ledger", and the four outcomes.
2. **The list crosses A6a's "no engine, store or index" boundary.** It is a new set of files with a status field. Each file is the follow-up itself, as the files in `ideas/` are the ideas themselves. It is not an index, and the status field is its only state.

**The gap in the rules a session always carries.** Those rules are byte-identical to the live-tested set, and no live run follows. So R3 did not change them. Some of their passages read against the new design:

- `routing.primary-idea-first` still says to raise each other side of a merge with "later or now?". It calls a follow-up "the line", and it says the affected idea "carries it out".
- `routing.feedback` does not say that feedback about another target is noted as a follow-up.
- The meaning of "latest admitted action" is clarified in that rule's Intent, not in the rule's own text. "Latest" means the action furthest along the target's workflow that its records admit now, not the action run most recently.
- Two more passages may need a sentence: "New requests and switches", and feedback during execution.

What this means in practice:

- **Inside an action,** the follow-up text pasted with every action says how to read those passages, so the new design governs.
- **Outside an action,** only the always-on text applies. A session may then still ask "later or now?" each time, and it may ask for a switch when you give feedback about another target.
- **A4b closes the gap.** Held item H-A4b-5 gives proposed text for each passage. A4b proves it live, together with H-A4b-3 and H-A4b-4.
- **Wording, kept apart from meaning.** The plain-language check found 26 passages in the same rules that are hard to follow or carry a design note. Changing them changes no meaning. One is the "later or now?" paragraph that H-A4b-5 already holds. Held item H-A4b-6 lists the other 25 for A4b, each with proposed text. Two of them wait for your answer first: Q14 and Q15.

**Limits you should know.**

- **Not tested live.** No live run follows this revision. The rules a session always carries are byte-identical to the tested set, and the check is recorded in `progress.md`. The new follow-up text is tested on paper only. The audit (S3a) replayed R3's text, and Change Review round 4 replayed the final text after R3f. Your round 4 answers (design D11) and your direction after their review (design D12) were each checked on paper by a bounded review of that one commit. The last wording pass after the review of D12 had the mechanical checks only, with no review session, as you approved.
- **Proposed ideas build up.** A proposed idea that never aligns with any work is not shown again after the closing message of the target that raised it. Nothing tidies them yet. The held cleanup-protocol follow-up is where that could be designed.
- **The helper does not exist yet.** The drafts define it. Its implementation is roadmap item A1d's (H-A1d-1). That includes how it writes the `ideas` branch from a change's worktree, how uncommitted follow-up files are shown to the next action, and publication of that branch.
- **An action that ends without a commit** leaves the follow-ups it wrote uncommitted. The next action reports them, and you decide.
- **Common purpose applies only inside an action.** The agent sees that rule only while it is running an action. It is not in the short rule file every session always has. For a message outside an action, `routing.target` already has the agent raise an overlap.
- **Starting a session in another repository is not designed** (H-A6b-8). Until A6b, the agent switches checkout itself or gives you the manual handoff.

**Drafting choices that go beyond your words.** Each is drafted as below. Tell the planner only if one is wrong (mapping: open question O13).

1. **Replaced by your answer to Q12.** Every idea that becomes a change settles all its open follow-ups at that stop, except one that belongs to a later item of its sequence.
2. **An orphaned follow-up you leave unanswered** stays open, is listed again at the next cleanup, and does not hold the close.
3. **A new idea you asked for yourself** is not asked about again.
4. **A destination never sees an unconfirmed follow-up.** `osgk follow-up list --for` returns open ones only.
5. **The first task boundary of an execution** is the one before the first unit is handed out.
6. **`review.dispose` may reject a follow-up** as wrong or no longer needed. It then stays open until you drop it, at the latest at the acceptance stop.

### Your question on the session label

You asked whether the session label is written once, or updated as the work goes through its actions.

- **GOVERNED.** The action command writes the label, not the agent. Mode and target are written when the first action is admitted. `action` is rewritten at the start of each new action. Nothing changes at a step within an action.
- **DIRECT and OPERATE.** The agent writes the label once, after your yes.
- **A switch.** The label is rewritten on a switch of mode or target that you approved, and not otherwise.

Sources: `session-label` › "Who writes it"; `routing.focus` › "One label" and "Switches".

## Follow-ups by reference (CR-R2)

**Replaced by D10.** This section described your CR-R2 decision of 2026-11-16: a follow-up was one line in the ledger of the target that noticed it, you decided it once, and its destination found it through the fact `follow-ups-for`. Your round 3 decision replaced that mechanism. "Project follow-up list (round 3)" above describes the current design.

Four parts of CR-R2 stand:

- a follow-up may be for a change;
- the common-purpose order: choose where the roadmap lives and switch there, merge, then close each other idea as absorbed;
- an item noticed outside GOVERNED is offered to you and, with your yes, added through the destination idea's `idea.intent`;
- the footer question, Q11, under "Still open from CR-R2" below.

### Fixes after the audit (R2f)

**Replaced by D10.** R2f fixed seven audit items in the CR-R2 follow-up text. D10 replaced that text, so six of the fixes no longer describe the drafts.

One still holds. For common purpose, when the idea being worked on has nothing committed yet, no follow-up is added, and the action of the idea that will hold the sequence is entered with what was said.

## Still open from CR-R2

The footer question and the notes below come from Change Review correction CR-R2. Your round 3 decision did not settle them, except where a note says "Replaced by D10".

### Q11. Should a session show its state in each turn, and how?

You said the footer kept today's kit on track, especially before the governance reminder, and asked whether it is still part of this. The drafts keep today's footer until cutover and design nothing after it. "A footer" covers three different mechanisms:

- a line the agent writes in each reply, which is today's footer;
- a harness display, which you see and the model never sees;
- a harness injection, which is the reserve reminder.

What the evidence shows:

- The 6 of 6 missed label re-reads were DIRECT runs on the full rule set, and three of those had the reminder. The switch and unlabelled runs re-read the label.
- So the live check does not show that a line in each turn would fix the misses. Your experience with today's footer is the evidence for wanting one.
- Decision M4 removed footers from the action framework.
- A line the agent writes would be a new rule that every session carries. It would need live proof, so it is held with H-A4b-3.

- **Recommended: decide it with A6b, starting from the harness display.** A6b already designs where the label is stored and shown (H-A6b-2). A display costs no rule and needs no live proof. Add an agent-written line only if A4b's live proof shows the label is not kept in view without it.
- Alternative: ask now for the agent-written line. It reopens M4 and adds live proof to A4b.

Mapping: held item H-A6b-7, open question O11.

### Notes from CR-R2

- **N9. Moving an active change under a new sequence is not designed.** The common-purpose merge takes in ideas. A change's origin entry cannot be rewritten, so an active change stays where it is (mapping: H-X2, O12). It needs a decision only when the case arises.
- **N10. Replaced by D10.** A follow-up for another repository was held here. It is now designed: see "Another repository" in "Project follow-up list (round 3)". Only how a session is started in the other repository is still held, for A6b (mapping: H-A6b-8).
- **N11. Your wider cleanup protocol** (dead branches, stale worktrees and other leftovers) is outside this change. It is held as one follow-up for a new idea, "cleanup protocol for leftovers" (mapping: H-L1). You raised it, so it needs no "May I note this?". Change Complete offers it to you under today's kit, as a proposed next step.
- **N12. The work held for A4b is more than A4b's scope allows.** A4b is "adoption only, with no new design". H-A4b-3 and H-A4b-4 ask it for live proof, and H-A4b-5 and H-A4b-6 ask it for new wording in the rules a session always carries. H-A4b-6 now lists 25 passages. The planner carries this to the roadmap reconciliation at completion.

## Conflicts with the confirmed meaning

**Your decisions changed the confirmed meaning twice.** Your 2026-11-15 words stay recorded as you gave them. CR-R2 changed them first (design D9). Your round 3 decision changed them again (design D10), and its clause table shows each clause before and after:

- the one-line format became one file with an analysis note;
- "written to own target's ledger" became the project list;
- "asks 'later or now?'" became your rule on when to ask;
- "send to its target" became "the destination starts each action with what is for it";
- common purpose stays as CR-R2 added it.

**The "no engine, store or index" boundary is crossed,** with your approval. "Project follow-up list (round 3)" states it.

In two places the confirmed meaning says what must happen but not which part of the framework does it, and the drafts had to choose one: who closes an idea (Q1), and where the follow-ups are asked at a change's close (Q3).

**Q7 and Q8 conflict with nothing now.** D10 replaced the mechanisms they asked about.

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

### Q3. May the follow-ups at a change's close be asked with the acceptance?

**Restated for D10 (round 3).** The question stands. What is asked changed.

The confirmed meaning puts the follow-up list in `record-completion` and the closing message. `record-completion` is a step that cannot ask you anything, and it runs after the archive is prepared. So the drafts ask at the acceptance stop, in the same ask, so that one yes covers the acceptance and the follow-ups.

At that stop you are shown three lists:

- the follow-ups the change raised that you have not confirmed yet, with one question: "May I note these for X?";
- any follow-up *for* this change that is still open. The change does not archive while one is. You drop it, point it at another idea or change, or answer "not accepted", which sends it to `review.dispose`;
- the orphaned follow-ups, each with a recommendation to drop it or to point it at a target that will take it. This is one of the two cleanup moments.

A "not accepted" on any one follow-up is also your answer to the acceptance: the change is not accepted until `review.dispose` has dealt with it.

Your answers are applied to the follow-up files themselves, and the archive's commit carries them. The completion entry records no follow-up. After the archive, the closing message lists every follow-up the change raised and the target each is for, next steps first.

The plan allowed only `record-completion`'s text and the closing message to be edited. The sentence for the acceptance stop is therefore a held item for A4b, not an edit.

- **Recommended: yes.**
- Alternative: confirm the agent's own follow-ups without asking. An item you never saw would then reach another target as if you had approved it, which your rule excludes.

Mapping: departure D4, held items H-R7 and H-R8.

### Q4. Is "superseded" a fifth closing outcome of an idea?

Your revision names three ways an idea closes: absorbed, withdrawn, superseded. The adopted idea ledger has withdrawn, became, absorbed and realized. The drafts add `superseded`, for an idea that one or more other ideas replace (your split case of 2026-11-02).

- **Recommended: yes, add it.**
- Alternative: record a replaced idea as absorbed, naming the ideas that replace it.

Mapping: departure D6, held items H-R3 and H-R5.

**Answered (2026-11-16): yes,** with your meaning: superseded means other work has overtaken the idea, covering its content after the fact or making it no longer matter. Absorbed means another idea or change deliberately took the content, and withdrawn means you dropped the idea for its own reasons.

### Q5. When a follow-up needs a new idea, when is the idea created?

**Restated for D10 (round 3).** The earlier answer, "just after the change closes", is replaced.

A follow-up for a new idea is confirmed with you when it is written: "This looks like a new idea, X. May I note it for that?" It then waits in the list. It is shown as a candidate when you next plan: at `idea.intent`, `idea.propose-sequence` and `change.propose`. Creating the idea points the follow-up at it. So does taking the item into an idea, a sequence or a change that is being planned.

Nothing asks "create idea X?" when a change closes. The closing message lists the follow-up with "new idea: X". If you answer "now", `idea.intent` starts as an ordinary request.

If no idea is ever created, the follow-up is listed at a cleanup moment once the target that raised it has closed. You then drop it or point it at another target.

- **Recommended: yes, as drafted.** Closing a change no longer waits on a conversation about a different idea.
- Alternative: ask "create idea X?" at every close, as CR-R2 had it. That is the interruption you asked to remove.

Mapping: departure D7 (withdrawn); `routing.follow-up-outcomes` › "Proposed ideas" (named "New-idea follow-ups" when this question was asked).

**Answered (2026-11-16): yes, with a change.** When a change or an idea closes, its closing message proposes "Create idea X?" as a next step for each proposed idea that it raised, so that none is lost. The proposal does not hold the close. One you do not take up stays a proposed idea, and is never orphaned (design D12).

### Q6. Does "say the action before starting it" still stand?

On 2026-10-22 you asked that routing state the next action and its scope and wait, unless your request named that action and target. The adopted `routing.entry-action` does not say it. The drafts add it as one sentence, because it fits the focus rule that an inferred switch is asked and an explicit direction is not.

- **Recommended: keep it.**

## Notes, no decision needed

- **N1. The runtime roadmap's item R is behind.** It still describes the hook that classifies, the session index and the related-ideas workflow. It needs its own roadmap update; nothing there was edited.
- **N2. The conversion roadmap's A6a text** still says "one small planner action". Your revision replaced it; the text is reconciled at completion, as the plan says.
- **N3. Placement.** All 433 rows have a placement: 358 are carried by the drafts, 67 stay with today's Governance (34 of them launch and session rows for A6b), 8 are superseded by your "no per-message hook" decision, and none waits for a post-cutover owner. The 36 rows that only mention routing in a note keep their own destinations.
- **N4. Drift.** The plan expected about 19 changed source files. By exact source path 10 changed; all 24 changed kit files were read. Twelve held rows cite text that has since changed, all about session launches or the reminder. `conversion/routing/drift.md` has the detail.
- **N5. Changes to adopted text are held, not made.** Twenty held items (H-R1 to H-R20) give A4b the exact text for `framework.md`, `drafts/execute.md`, `drafts/review.md` and the parts of `drafts/complete.md` that S1 was not allowed to edit. R3 revised them for D10. H-R4 is withdrawn. H-R16 to H-R18 are new: the follow-up list, the check at each task boundary during execution, and follow-ups as an input of `review.dispose`. H-R19 (design D11) is the delivery review marking a delivered follow-up done. H-R20 (design D12) is plan review comparing the aligned proposed ideas.
- **N6. OpenSpec's own "not set up" text** (11 rows) stays with the generated OpenSpec skills. A governed project has OpenSpec installed, so the routing drafts add nothing for it.
- **N7. The reserve reminder** is drafted and marked held in reserve. The live check has decided: no probe passed only with it, so it is not adopted.

## Audit result (S2)

Written by S2 (Claude Opus 5.5, high, fresh work session) on 2026-11-15. The detail is in `conversion/routing/audit.md`.

- **Coverage, drift and scope are clean.**
  - All 433 rows are placed and their locators resolve.
  - The drift file covers all 10 changed sources, and the 12 stale rows were confirmed independently.
  - Every change is inside the effect envelope, and no ledger or the register was touched.
- **The sample found no wrong placement.** Of 44 rows (seed `a6a-s2-20261115`), 3 locators are imprecise (minor).
- **The three paper replays passed on paper, on S1's text.** They used the send mechanism, which CR-R2 removed. D10 then replaced CR-R2's own text, and the audit of the round 3 text (S3a) replays the current design. S1's replays were:
  - (a) A1c's archive-links helper candidate, sent to the runtime roadmap;
  - (b) the same item, sent to a new idea;
  - (c) `area-based-test-selection` merged into `test-suite-standards`, with an open question as the empty cell.
- **The replays found 9 findings: 5 material and 4 minor.** R1 fixes them or brings them back here. Two need your decision.

### Q7. Can a follow-up be settled before its own idea closes?

**Replaced by D10.** Nothing is asked.

The audit found that a follow-up answered "later" waited for the close of the target that wrote it (AR-1). Under D10 the question does not arise. Once a follow-up is open, its destination sees it at that target's next action, whatever the target that raised it does.

Audit: AR-1. Mapping: departure D10 in the mapping's own list. It is not design D10: the two lists are numbered separately.

### Q8. What happens if you decline the new idea that a follow-up needs?

**Replaced by D10.** Nothing is asked.

The audit found that nothing recorded the follow-up if you declined the new idea after the change had closed (AR-6). Under D10 nothing asked "create idea X?" at a close, and a follow-up for a new idea that was never created went to cleanup. Your later answers changed both (designs D11 and D12): the closing message proposes "Create idea X?", and a proposed idea you do not take up stays proposed. It is never orphaned, is brought forward only when later planning finds it aligned, and you may drop it at any time.

Audit: AR-6. Mapping: departure D7 (withdrawn).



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
- **Q7 (AR-1) was drafted as recommended,** with one limit that R1 added.
  - *Replaced by D10:* see Q7 above.
- **Q8 (AR-6) was not drafted.**
  - *Replaced by D10:* see Q8 above.
- **Q9 (the DIRECT probe) is not drafted.** The probe failed with the reminder too. The plan sends that result back to the planner, and R1's task says not to fix it. `routing.focus` is unchanged, and so is every other rule a session always carries.
  - *Superseded by E1:* Plan Review escalation E1 then drafted Q9's sentence as the last bullet of `routing.focus` › "Switches", and the S3 rerun (S3r) passed on it. Q9 is now drafted as recommended.
- **The reminder stays in reserve.** No probe failed without it and passed with it.

### Q7 and Q8 after CR-R2

**Replaced by D10.** R1's two sections here, "Q7 as drafted" and "Q8 is left for you", described the send mechanism, and CR-R2 removed them. D10 has since replaced CR-R2's follow-up mechanism as well. Q7 and Q8 above say where each stands now, and "Project follow-up list (round 3)" describes the current design.

### Note

- **N8. A follow-up noticed after the archive step.** The audit found that one sentence S1 added to `record-completion` could not be true. "Nothing is archived while a follow-up lacks an outcome" was placed in a step that runs after the archive step has moved the change. Your closing rule is kept by a check before anything is written (held item H-R8). The sentence now says what happens to a follow-up that appears after that check: the close stops, the change is not integrated, and you are asked at the acceptance stop when the action is entered again. In that one case the change's folder is already at its archive location, on the change's own branch. It needs no decision unless you want that case handled another way.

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
- **The reminder made no difference.** Under design D8 it stays in reserve, not adopted. DIRECT failed even with the reminder. Your decision A (2026-11-16) then stopped live testing; "Live check outcome (after 3r2)" has what follows from it.
- **Q10 came from this run.** "What you are asked" lists it.

### Q10. Must the agent say the scope back when your DIRECT request already gives it?

Before any DIRECT change, `routing.working-mode` says the agent states the scope back to you: what will change, where, what is left out, and what working outside the actions means. It then needs your yes, "unless they already gave it". The probe's message gave both the DIRECT direction and the exact scope. The agent took that as your yes, and skipped the say-back as well.

- **Recommended: yes, keep the say-back.** It is how you learn, before the change, what working outside the actions means. It costs one sentence, not a stop. DIRECT then stays failed on 3r2, as a stated limitation. No rerun follows, because live testing stopped at your decision A. The wording is proved live at A4b (H-A4b-3), with the label re-read (H-A4b-4).
- **Alternative: no.** A DIRECT request that already gives the exact scope counts as both the say-back and the yes. The current kit's rule can be read that way: "explain the implications and obtain approval …, unless sufficient approval has already been given". The `routing.working-mode` bullet would then need to say so. On that reading DIRECT passes 3/3, with and without the reminder, so all three probes pass without the reminder and the reminder stays in reserve. The missing label re-read stays open either way.

Live check: DIRECT runs direct-1 to direct-3 and direct-r1 to direct-r3 of 3r2.

**After your decision A (2026-11-16).** No DIRECT rerun is made, because live testing stopped. With your yes already given, the say-back is a notice, not a basis for consent. Today's kit has both readings: an unconditional "Explain DIRECT's implications" (`.openspec-kit/templates/agents-block.md`, "DIRECT working mode") and "unless sufficient approval has already been given" ("Working mode"). Either answer is held for live proof at A4b (H-A4b-3). The DIRECT bullet of `routing.working-mode` stays as drafted.

## Live check outcome (after 3r2)

Written by the Execute orchestrator on 2026-11-16, after your decision A on Plan Review escalation E2.

- **Focus routing held.** Switch and unlabelled passed in all of S3, S3r and 3r2, without the reminder.
- **The reminder stays in reserve.** No probe passed only with it.
- **On the full rule set (3r2), the DIRECT say-back was missed 6/6 and the label re-read 6/6.** The label was written in its own step each time, before the edit.
- **These are limitations of the focus claim.** Live testing stopped at your decision A, and 3r2 was the last live run. Both misses are held for A4b: H-A4b-3 (live proof of the DIRECT wording, as you answer Q10) and H-A4b-4 (the label write shows the label it replaces).
- The S3r2 section above was written before your decision. R2 brought its stale sentences up to date on 2026-11-16: the result did not return to the planner for a rerun, and Q10 is listed in "What you are asked".

## Audit after round 3 (S3a)

Written by the S3a auditor (Claude Opus 5.5, high, work session) on 2026-11-16. The audit is in `audit.md`, "Audit after round 3". It found one item that needs your decision (AR3-1). The other three are minor fixes for R3f.

### Q12. Should a follow-up that a change's plan already covers stop its execution?

**What happens now.** An idea's follow-ups can become part of a change. At `change.propose`, you agree which follow-ups the change covers, and they are pointed at the change. During execution, the executor checks for new follow-ups at each task boundary. Under your round 3 decision, a follow-up is new unless `review.dispose` has already named it. So at the first task boundary, those planned follow-ups count as new. The executor stops before any work, records a blocker, and goes to `review.dispose`. `review.dispose` finds that nothing needs changing, names them, and execution resumes.

**What it costs.** Nothing is lost. But every change that takes follow-ups from its idea gets one false stop and one extra `review.dispose` run, unless a plan-review correction happened to dispose them first.

**Options.**

1. **Keep it as decided.** The drafts and this file say the extra stop is a known cost.
2. **A follow-up that the change's own `change.propose` pointed at it is not new.** The follow-up's file already records the pointing in its `note`, so nothing new is stored. The note line must then name the action that pointed it.

**Recommendation:** 2. It keeps the executor's stop for follow-ups that really appear during execution, which is the case your comment on execution was about.

**Not changed by R3f (2026-11-16).** You have not answered yet, and option 2 changes what your round 3 decision says. So the fix pass left the drafts as they are, which is option 1 in effect. If you choose option 2, two sentences change:

- the check in `change.execute` (mapping, held item H-R17): "An open follow-up is new unless a review disposition entry in the change ledger already names its id" gains ", or its `note` says that this change's own `change.propose` pointed it at the change";
- the helper's `point` (command `follow-up`): the line it adds to `note` names the action that pointed the follow-up.

Mapping: open question O14, and the last line of H-R17.

**Answered (2026-11-16): neither option.** A follow-up for an idea is settled before the idea becomes a change: at `change.propose` it is taken into the plan (marked done), pointed elsewhere, or dropped. None is passed on to the change, so no planned follow-up can stop execution. An idea with a sequence keeps only a follow-up that belongs to a later item. You also asked for one template for follow-ups, so that each says why it matters to its destination, what your intent was and how the evidence is relevant.

## Plain-language check (PL)

Written by PL (Claude Fable 5.2, high, fresh work session) on 2026-11-16. The list is in `plain-language.md`. PL fixed nothing.

- **The result.** The rule text now reads mostly as plain instructions. PL lists 88 passages to change, and none blocks the design.
- **What R3f changes now:** 61 passages in the drafts, the held items and this file. One more (A17) waits for Q13.
- **What waits for A4b:** 26 passages in the rules a session always carries. Those rules cannot change in this change, so the passages go to held item H-A4b-6 with proposed text.
- **What needs you:** three choices, Q13 to Q15. In each, plain words would change the meaning, so PL proposes no text. Until you answer, each passage stays as it is.

"What you are asked" at the top of this file now lists Q12 to Q15. R3f added them.

### Q13. What does an action do with the evidence of a follow-up it takes up?

The draft says of a follow-up: "its evidence becomes a supplied report" (preamble `open-items`, "What to do with one").

"Supplied report" is a name from `idea.intent`. When evidence arrives with an idea, that action writes it up as an entry in the idea's research record. The sentence has no plain reading for an action on a change, which has no such record. So plain words must choose:

1. **Check only.** Every action treats the follow-up's analysis note as a claim to check, and writes nothing more. The follow-up's own file stays the record, and its evidence stays as links.
2. **Write it up for an idea.** An action on an idea also writes the evidence up as a supplied report entry, as `idea.intent` does today. An action on a change checks only.

**Recommendation:** 1. It is the smaller rule, and it fits your round 3 decision that evidence is kept as links and never as copies. Option 2 is the literal reading of today's sentence, for ideas only.

Plain-language list: A17. R3f left the sentence as drafted. Mapping: open question O15.

**Answered (2026-11-16): option 1,** as recommended. The sentence now says to check the analysis note and the evidence, and to write no copy.

### Q14. After cutover, do "roadmap" and "improvement" stay in use as names?

`routing.target` says: "An idea with a sequence is what today's kit calls a roadmap; an idea left at its intent is what it calls an improvement." "Today's kit" is a note about the present. It becomes wrong once the new framework is the kit. So plain words must choose:

1. **The names stay in use.** The sentence becomes: "An idea with a sequence is also called a roadmap, and an idea left at its intent is also called an improvement."
2. **The names end at cutover.** A4b removes the sentence when it adopts the rule.

**Recommendation:** 1. You still say "roadmap", and a session must know what you mean.

Either way nothing changes in this change. The sentence is in the rules a session always carries, so it is held for A4b.

Plain-language list: D11. Mapping: held item H-A4b-6 (D11), open question O16.

**Answered (2026-11-16): option 2.** The names end at cutover and are not applied to earlier records. A4b removes the sentence. The pasted "Common purpose" paragraph now says "sequence" where it said "roadmap".

### Q15. Should the "Adapter" list stay, now that cutover is a clean break?

**Your comment (2026-11-16, during this check):** "Why is there an adaptor. This will be implemented in a clean break."

**Why it is there.** It comes from your 2026-10-28 direction, which both roadmaps still record: "Today's … Governance routing continue as they are. Rebuilding them is not part of the minimum for cutover", with "the routing adapter" needed before cutover. Under that plan the new actions were to run under today's routing, and the adapter joined the two.

**Why it no longer fits.** Your 2026-11-15 decisions overtook that plan. The drafts replace today's routing at cutover: the `routing.*` rules and the session label take the place of the frame. The runtime roadmap also says "There is no selector, so cutover is a straight replacement." Nothing is left to adapt.

**What the list holds now.** No bridge between two systems is drafted. The seven items are:

- A1 and A2: a translation from today's target kinds and entry workflows to the new ones, with the entry table;
- A3 to A5: three accounts of rules that are drafted elsewhere (owner feedback, and the two escapes);
- A6: the statement that the label replaces the frame at cutover;
- A7: a hold for roadmap item A6b, on session launches.

Its opening sentence still says the actions "run under" today's routing. That is the leftover.

**Options.**

1. **Reword now, and settle the list at A4b.**
   - R3f rewrites the opening sentence, so that it says the list shows what replaces each part of today's routing (plain-language list, A37).
   - The heading "Adapter" stays for now. `routing.entry-action`, a rule every session carries, cites "Adapter A2", and that rule cannot change in this change.
   - A4b then places what is still needed: the entry table where `routing.entry-action` can point at it, and the translation of today's names as a cutover note. It removes what the rules already say.
   - The name `adapter` also marks 358 held rows, where it means "the drafts carry this duty", and both roadmaps say "the routing adapter". Those are reconciled at completion.
2. **Remove the list now.** R3f would move A4's account of "route elsewhere" into a rule, and repoint the 15 held rows and the pointers that name the list. This is a redraft in the last correction cycle the plan allows, with no audit after it. The pointer "Adapter A2" in the always-carried rule would lead nowhere until A4b.
3. **Keep the list and its name as drafted.**

**Recommendation:** 1. It removes the wrong statement now, and leaves the larger move to the item that adopts the text.

**Done by R3f (2026-11-16).** The opening sentence of the list is reworded as the first point of option 1 says. It now reads: "What replaces each part of today's Governance routing at cutover. Cutover is a straight replacement: none of today's routing runs beside the actions." Two rule texts also pointed at "Adapter A4". That pointer is now in their source notes, so the rules read without the list. The list's heading, the numbers of its seven items and the pointer "(Adapter A2)" are unchanged. The wording of the items was made plainer, and A4 was rewritten as four steps (`progress.md`, "Sitting R3f", A22 and A38 to A42).

**Answered (2026-11-16): option 1.**

Plain-language list: A37, A24 and D16. Mapping: open question O17.

## Fixes after the audit and the plain-language check (R3f)

Written by R3f (Claude Fable 5.2, high, work session) on 2026-11-16. R3f fixed the items on the two lists and redrafted nothing else. `conversion/routing/progress.md`, "Sitting R3f", lists each fix, with the text before and after each rewording.

- **The audit's four items.**
  - Fixed: where the helper keeps your words when you confirm a follow-up, so that the closing message can find the ones you said to take up next (AR3-2).
  - Fixed: which route carries a follow-up you answer "not accepted" at the acceptance stop (AR3-3).
  - Fixed: a template line that the checker read as a rule of its own (AR3-4).
  - Not fixed: AR3-1. It needs your answer to Q12.
- **The plain-language list, 88 passages.**
  - 61 are reworded as the check proposed: 41 in `drafts/routing.md`, 2 in `drafts/complete.md`, 8 in the text held for A4b and 10 in this file.
  - 25 are in the rules a session always carries. Those rules cannot change in this change, so the passages are listed for A4b in held item H-A4b-6, each with proposed text.
  - 1 was already held for A4b (H-A4b-5), and 1 waits for your answer to Q13.
- **No rewording was refused.** R3f judged that none of the proposed texts changes the meaning. One of them states a check that the earlier text only implied: `record-completion` now says "Look again now" for a follow-up that appeared after the first check. Change Review round 4 compares each text before and after.
- **Rules a session always carries: not changed.** They are still byte-identical to the live-tested set.
- **What still needed you:** Q12 to Q15, with Q1 to Q6 and Q9 to Q11 as before. You answered them on 2026-11-16 ("Owner answers").

## Owner answers

Your answers of 2026-11-16, after Change Review round 4. The planner applied them in one commit, under a narrow waiver of the last-cycle rule that you approved ("Ok approve"). Design D11 of the change holds them.

- **Q1, Q2, Q3, Q6, Q9 and Q10: yes,** as drafted.
- **Q4: yes,** with your meaning of superseded: other work has overtaken the idea.
- **Q5: yes, with a change.** When a change or an idea closes, its closing message proposes "Create idea X?" for each proposed idea it raised.
- **Q11:** as recommended. A6b decides the footer, starting from the harness display.
- **Q12: neither option.** An idea's follow-ups are settled at `change.propose`, and none is passed on to the change.
- **Q13: option 1.** Your "Ok approve" was read as taking the recommendation, because Q13 had no separate answer. Tell the planner if that is wrong.
- **Q14: option 2.** "Roadmap" and "improvement" end at cutover and are not applied to earlier records.
- **Q15: option 1,** already applied.
- **Added by you:**
  - **One template** for follow-ups and for proposed ideas.
  - **Planning reviews the proposed ideas** alongside the existing ideas and changes, and makes every overlap intentional and managed.
- **Your direction after the review of these answers (design D12, "approve"):**
  - **One primary target.** Every follow-up has exactly one primary target that receives it: a new idea, an existing idea or an existing change, decided when it is noted and confirmed with you. The template's first heading is "Primary target". "Related targets" stays, for context only.
  - **Proposed ideas.** A follow-up for a new idea not yet created is a proposed idea. It is never orphaned. It is brought forward only when it aligns with what you say you want to work on, and only where the work is already compared with related targets: `idea.intent`, `change.propose`'s solution review, plan review, and when a follow-up is noted. Unrelated proposed ideas are not shown at a stop.
  - The template now has nine headings: primary target, why it matters, your intent, what happened, the evidence with its relevance, related targets (context only), the likely cause, a possible fix, and what was not checked.
- **Drafting choices, for you to correct if wrong:**
  1. The "Related targets" heading. You said it is fine as long as there is a primary target.
  2. The pasted "Common purpose" paragraph says "sequence" where it said "roadmap" (Q14).
  3. When an idea is planned, its objective review states every overlap with an aligned proposed idea and how it is managed.
  4. For an aligned proposed idea that overlaps the work, the options are: take it in, keep it separate with the boundary stated, or drop it. An earlier draft offered "merge", which does not fit an idea that does not exist yet.
  5. `idea.propose-sequence` no longer reviews proposed ideas, because it does not compare the work with related targets. It still takes one in if you say so.
- **The review's four findings** are fixed in the same commit: the delivery review marks a delivered follow-up done (Review Finding 2); Q3 says that a "not accepted" follow-up is the answer to the acceptance too (Finding 3); Q15 and "Limits" no longer overstate (Finding 4); and your answer to Q12 removes the false stop (Finding 1).
- **The review of these answers** (Opus 5.5 high) found no blocking defect and seven smaller ones. All seven are fixed with your direction above: the wording "the change's plan" at `change.propose`; a paragraph that still let an idea's follow-up pass to its change; proposed ideas becoming orphans; `change.write` taking a follow-up into the plan; what a worker can fill in; the Q5 timing on this sheet; and stale passages.
- **The review of your direction** (Opus 5.5 high) found no blocking defect and three smaller ones. You approved one last wording pass, with no further review session. It makes these changes:
  - Plan review now has held text (H-R20), and an isolated plan reviewer is passed the aligned proposed ideas.
  - An item that an existing proposed idea already covers joins it by its working name, and the question says "This joins the proposed idea <name>".
  - After a follow-up is pointed elsewhere, `for` is the one that counts.
  - You can redirect a "Noted for X" item by naming another target.
  - Six wording gaps are closed, including the sequence exception before a close, the exception for another repository, one definition of a proposed idea, and what noting brings forward.
