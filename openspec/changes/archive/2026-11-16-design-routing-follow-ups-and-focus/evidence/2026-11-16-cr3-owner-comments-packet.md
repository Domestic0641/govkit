# Owner-requested review: owner comments on the round 3 drafts, and the planner's responses

Change `design-routing-follow-ups-and-focus` (roadmap `action-framework-conversion`, item A6a). Change Review round 3 Stage 2 is stable with no blocking finding (`C/findings.md`, "Round 3"). Human Acceptance is on hold because the owner sent the comments below.

Short names:
- C = `openspec/changes/design-routing-follow-ups-and-focus/`
- W = `roadmaps/action-framework-conversion/workspace/`

The drafts under review:
- `W/drafts/routing.md`, especially lines 13–80, 115–300, 334–445, 548–623;
- `W/drafts/routing.mapping.md`;
- `W/conversion/routing/for-owner.md`.

The design is `C/design.md` D9 and D8. The confirmed meaning is `C/confirmed-meaning.md`. Prior review records:
- `C/findings.md`;
- `C/evidence/2026-11-16-cr2-owner-review-fable-high.md`;
- `C/evidence/2026-11-16-cr3-stage1-opus-high.md`.

## Your task

Review the owner's comments and the planner's responses independently. For each section, say whether you agree with the planner's response and recommendation, and give your own recommendation with evidence from the repository. Answer the owner's direct questions (Part C) explicitly.

The owner's governing preference: **the smallest, simplest solution, strongly supported by a helper.** The owner prefers to keep follow-ups in the context where they arose, if that is manageable. If it is not, explore a project follow-up list.

Label each recommendation as one of:
- (a) wording only, outside the always-on Statements;
- (b) a change to an always-on Statement, which needs live proof or a hold for A4b, under owner decision 4 (byte identity);
- (c) a design change to the follow-up mechanism.

Finally, recommend how to proceed under D8, which makes CR-R2 the last correction cycle:
- **A.** Split. Accept A6a except the follow-up mechanism, and redesign follow-ups in a new change.
- **B.** One more cycle in this change, which the owner would waive D8 for.
- **C.** Hold.
- Any better option.

## Part A. The owner's comments (2026-11-16, verbatim apart from obvious speech-to-text slips)

> A lot of times I may, um be in the middle of one change and then there's issues that come up. So then I might ask it to record what happened and assess what potential diagnosis and solution could be. And then save the improvement. So I know that the follow-up will be one line only, but it's important that whatever the evidence recorded include some analysis from that original context of the agent who experienced that issue Um I think that the later now thing, like yes, those are two options. It shouldn't ask for each and every time unless something is urgent. But it should say, I've identified this and saved it for later if it already, you know, it already has human approval for that. Or if it's something truly new and out of the blue, it should ask the human, may I note this issue for this, for X target so it can work on it later I can't understand at all I find the writing starting with the words later is the default. And then all the way down to, as the owner says, I find that writing would be hard to understand. I don't really know what it means Um it's important that there's an ability for hosted projects to open issue, open ideas in OSGK. That's a current functionality as well. Maybe that's treated the same way, a new idea is treated in that it has to be escalated at the time and not just noted as a finding I don't understand why the sentence, this paragraph is pasted with every action and is not in the instruction file so it applies inside actions means I don't understand what the sentence as the blocker entry of the default blocked route is not means Also the sentence the same holds for the entry that records a decision given before the close dot dot dot. What does that mean? Yeah, so basically like execution probably doesn't read well I mean during execution I think yeah it shouldn't read and view. It shouldn't read a new follow-up item. But essentially that needs to in either needs to trigger a plan review and disposition at the next opportunity or it should actually interrupt execution and open up a plan review. So just tell me what you think is appropriate. Probably the latter, but let me know In general, I find your use of the word lines confusing when you mean follow-up items, right? When you mean orphan lines, these are follow-up items that refer to ideas that no longer exist. Is that correct? So those really just need to be identified when we complete at certain moments when cleanup happens. So that would be like when we complete and merge a branch, a change branch. Or when we complete roadmap work or complete an idea when it's doing any kind of cleanup operation. If there's a follow-up for a new idea, then that could get considered during roadmap planning or planning of a new change if it's aligned as well What does it mean in the routing order messages when it says work it does not cover is routed before it is acted upon? Um, does routing dot feedback also need to say something about if it's feedback about a different a different target than it needs to be recorded as a follow-up item When routing dot working mode, the intent paragraph it it makes it sound like the only options are direct and governed When you say enter the latest admitted action in the target's workflow, I think it's important to clear like that there has to be the current session, not chronologically Yeah, once again, later or now, like this can't just be a continuous interruption. And the agent should use some judgment to determine like is this something that we should record like and should it just be recorded for later and it should just like maybe tell the owner that it's done that. But if something is much more urgent, like we have to merge ideas into a sequence, etc., like maybe we it asks whether to start it right away Um, regarding the new idea, like it should also confirm with the user when it makes the follow-up item that it should be for a new idea Is it going to be easy to have like looking at closed destinations? Is it going to be feasible to have a line follow a destination like that and have second or even third degree separation between the line and its target I'm clean up and I don't know like if if a follow-up item that's orphaned truly is no longer relevant and it it shouldn't be dropped by me noting it in an unrelated targets ledger. So there should be a way to cancel or remove a follow-up, orphan follow-up item directly if it's truly no longer relevant to any active ideas And do you really think like that we're going to have this very decentralized set of traces of lines and follow-up items that are all interlinked? Is this going to really be manageable or is it going to be impossible Does the session agent only write the session label once at the beginning when it first enters its mode and its target the governing frame, or does it continuously update it as it progresses through action

## Part B. The planner's responses and initial recommendations

1. **The confusing sentences, explained.** The planner recommends rewriting all five in plain words and moving reviewer-style remarks into Notes.
   - **`routing.md:28`, "Later is the default …":** "later" is itself the owner's decision. The note stays where it was written, and its destination finds it at its next action. For a new idea, "later" means "create this idea?" is asked at the close. "Now" means start now.
   - **`:42`, "pasted with every action … applies inside actions":** this is a reviewer note that leaked into the rule. The paragraph is loaded only while an action runs, not in the always-loaded instruction file.
   - **`:50`, "as the blocker entry of the default blocked route is not":** the follow-up record can arise in any action, so it is stated once in the preamble rather than in every action's Records, as the blocked entry already is.
   - **`:50`, "The same holds for …":** two more record kinds are also stated once and written only in the current target's ledger: a decision before the close, and an answer on an orphaned note.
   - **`:124`, "work it does not cover is routed before it is acted on":** a request outside the session's current work is first routed (another target, a switch, a new idea), not done in place.
2. **"Lines".** Use "follow-up" or "follow-up item" everywhere. The owner's reading of "orphaned" is correct: the destination will never be worked on (withdrawn or finished idea, archived change, renamed target, or a new idea never created).
3. **Evidence with analysis.** Every follow-up keeps its one-line summary plus a short analysis written at the time by the agent that saw it: what happened, likely cause, possible fix. Today's draft only points to "where the evidence is".
4. **"Later or now?" must not interrupt every time.**
   - Usually, note it and tell the owner ("Noted for idea X: …") without asking. The owner may reply "drop" or "now".
   - Ask first only for:
     - a new idea;
     - another repository, such as the kit;
     - something urgent or blocking;
     - merging or sequencing work.
   - A standing owner instruction ("note issues for X") counts as approval.
   - This changes confirmed outcome 2 ("asks 'later or now?'") and D9 approval model (a).
5. **Hosted projects raising ideas in OSGK.** This exists today: Improvement Capture writes a Governance Kit improvement from a hosted project, with approval and a publication decision (`.agents/skills/osgk-improvement-capture/SKILL.md` steps 9–11). The draft holds cross-repository notes (D9 item 9). Recommendation: treat it like a new idea. Ask at the time, then use the existing kit-improvement route, never a silent note.
6. **Follow-ups during execution.** Interrupt at the next safe point:
   1. The executor checks for new follow-ups for its change at each task boundary.
   2. If it finds one, it finishes the current task and checkpoints.
   3. It escalates to the planner for Plan Review, as escalations E1 and E2 did.

   Stopping mid-task risks half-done work. Waiting for the next review risks the change finishing without seeing the note.
7. **Orphan cleanup.**
   - **When:** identify orphaned follow-ups only at cleanup moments: completing and merging a change, completing an idea or roadmap work, and any cleanup operation. Not at every action start, as the draft does.
   - **How:** cancel an orphaned follow-up directly on the follow-up itself, not by writing into an unrelated target's ledger.
   - **New-idea follow-ups** are also considered in roadmap planning or when planning an aligned change.
8. **Manageability (the planner doubts the current design).**
   - **The current design:**
     - notes live in every target's ledger;
     - they are found by reading every idea, every change branch (including unmerged ones) and every archive;
     - they follow closed ideas over two or three hops.
   - **Its problems:**
     - It is feasible only once helper A1d exists.
     - It is error-prone for an agent by hand.
     - Reading unmerged branches is fragile.
     - A cancel has no natural home.
   - **The planner's proposal: one project follow-up list.**
     - **Storage:** one small file per follow-up in a `follow-ups/` folder on the `ideas` branch. Separate files avoid merge conflicts.
     - **Contents:** a one-line summary, the analysis, where it came from, where it is for, and a status (open, taken, done, dropped).
     - **Finding:** a target finds its follow-ups by reading one folder.
     - **Closing an idea:** the closing action re-points the idea's open follow-ups to where its content went, so no hops are followed.
     - **Cleanup:** it lists follow-ups whose destination is gone and cancels any directly.
     - **The cost:** it gives up "nothing outside a target's own records". The list belongs to the project, not to a target.
9. **Smaller points.**
   - **`routing.feedback`:** feedback about a different target should be recorded as a follow-up for that target. Not said today.
   - **`routing.working-mode` Intent:** name all four modes.
   - **"Latest admitted action":** this means the step the target's current state admits, not the most recent session. Reword it as "the action the target's current state admits".
   - **New idea:** confirm with the owner when writing a follow-up for a new idea.
   - **The session label:**
     - mode and target are written on entry and rewritten only on an approved switch;
     - `action` is rewritten at each action start;
     - steps within an action do not update it.
   - **Caveat:** the `routing.feedback` and "latest admitted action" changes fall in always-on Statements, which owner decision 4 locks byte-identical.
10. **How to proceed.** The planner leans towards A (split). It gives the follow-up redesign a clean plan, avoids a fourth correction loop, and nothing in A6a is adopted before A4b anyway.

## Part C. The owner's direct questions for you (2026-11-16, verbatim)

> Question for the reviewer. Regarding number three, should the analysis live in the evidence packet? I see value in making sure the agent has the evidence and analysis. Receive the item, but also making sure that the ledger stays clean and short. Regarding number four, the agent should ask any time that it is generating a follow-up. Item for another idea that I haven't asked. If I say something and it notes that it's a follow-up item, then it can just let me know. Regarding number six, should the process be that sorry, regarding number five, should the process be that the agent actually switches to the kit repo? And routes the idea. To the correct target and direction. Or should there be like an external follow-up ledger or something that they can write to in OSGK? The insertion number eight needs to be reviewed by Fable 5.2, and we need to get a recommendation. I like the idea of preserving the follow-ups in context where they came up. And having this, but if that's not feasible from a managerial perspective, then I like the idea. Then we may need to explore a follow-up list for the project, but the important thing. is to have the smallest possible solution, which is simplest. strongly supported a helper.

**The planner's reading of Part C:**
- **Q-3.** Should the analysis live in a separate evidence packet or file, so that the receiving agent gets the analysis while the ledger entry stays clean and short?
- **Q-4, the owner's rule.** The agent asks whenever it generates a follow-up for another idea that the owner did not ask for. When the owner said it and the agent records it as a follow-up, the agent just tells the owner. Assess this rule and how to state it.
- **Q-5.** For a kit idea, should the agent switch to the kit repository and route the idea to the right target there? Or should OSGK have an external follow-up ledger, or an intake that hosted projects write to?
- **Q-8.** Give a recommendation:
  - Is in-context follow-ups, the current design, manageable when supported by a helper?
  - If not, what is the smallest, simplest alternative, such as the project list in Part B item 8, or something smaller?
  - Which is easier for a helper to support?
