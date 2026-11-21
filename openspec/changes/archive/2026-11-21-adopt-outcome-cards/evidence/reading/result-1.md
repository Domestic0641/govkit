I read all 136 rows and found nine to report: seven weakened and two unsupported. Nothing was changed, no command that writes was run, and no session was started.

## Findings

1. **`follow-ups 10.1–10.4` · weakened.** These words from 10.3 are gone from the base topic: "Start a planner session for that target **in one step: fresh from the follow-up's note, or as a branch of this session when the conversation itself is needed**". The base "Start now" only says "start a planner session for that target (`sessions.from-a-follow-up`)". At the base that rule is `Applies: pasted`, and `trace.mjs split sessions.from-a-follow-up` shows it is "cited by no step", so it reaches no card. The only other place with the fresh-or-branch choice is the "Session context" paragraph of `idea.intent`. But the owner can say "now" at any action's stop. I looked in `follow-ups` "Start now", `sessions.from-a-follow-up` and `sessions.context`.

2. **`follow-ups 17.1–18.4` · weakened.** Two things from the original are missing in the base "Another repository" paragraph:
   - from 18.3: "It enters that repository's own `idea.intent`, **and nothing returns here**";
   - from 18.1: "**When you notice the item**, ask the owner".
   "Nothing returns here" is now only in `sessions.another-repository`, which no step cites (`trace.mjs split`), so it reaches no card. The time to ask is not stated anywhere (see item 9). I looked in the preamble `follow-ups` ("Another repository", "Write it at the time", "Asking") and `sessions.another-repository`.

3. **`routing.feedback 3.1–3.3` · weakened (an actor is lost).** Original 3.2: "**`review.dispose` decides what the input touches**, and execution continues with the rest." The base says: "Owner input during unfinished execution is kept the same way, and execution continues with what it does not touch." It no longer says who decides what the input touches, so the executing session could judge that itself. The same limit survives for follow-ups only, in the preamble `follow-ups` "During execution" ("The executing session does not judge it") and in the step text of `change.execute`. Nothing states it for owner feedback. I looked in `routing.feedback`, the preamble `follow-ups`, the preamble `open-items` and the card of `change.execute`.

4. **`routing.focus 5.1–5.6` · weakened.** Original 5.4: "The write prints **the label it replaces**, and you compare on that output before any other call." The base says: "compare on the label that the write prints". Command `session-label` ("What a write prints") prints both the replaced label and the new one. So the rule no longer says that the comparison is against the replaced label. I looked in `routing.focus` and in the definition of `session-label`.

5. **`sessions.planner-session 5.1–6.4` · weakened.** Original 6.4: "a fresh session, **or a branch of the planner session**, takes the work over". The base "How a session becomes one" lists only "a route's command starts a fresh one … because the context is reset for a planner action", and it closes the list with "only … in these ways". A branch is no longer one of the ways, although "Taking over or replacing" still names "a fresh session or a branch". I looked in `sessions.planner-session`, `sessions.context` and `sessions.route-kinds`.

6. **`sessions.context 12.1–12.3` · weakened.** Original 12.2: "The route's command writes the line **in the route's commit, from what it settled** or from what you named." The base says only: "The route's command writes it from what you named." Two things are lost:
   - who records a reset that the command itself settled (a session that is closed, a named model, units that run at once);
   - where the line is written.
   I looked in `sessions.context` ("Record a reset", "Who settles it").

7. **`sessions.cleanup 6.2–6.3` · weakened.** Original 6.3: "the guard keeps the worktree, and **the closing message reports both as kept**". The base says: "the worktree is then kept and reported". The duty to report the running session that was not closed is lost. I looked in `sessions.cleanup` ("Removed without asking", "Report").

8. **`routing.follow-up-outcomes 4.7` · unsupported (cut).** The cut words: "**When the approval closes the idea**, record the answers as 'Closing an idea' says." This is the case of an idea that becomes a change. The base "Closing an idea" lists only "absorbed, superseded or withdrawn, or whose sequence is realized", not that case. So the named paragraph does not state this boundary. Two other places do hold it:
   - `routing.close-with-a-trace` "Other open items" ("This holds for every closing outcome"), cited by `idea.intent` and `change.propose`;
   - the step text at `change.propose` ("When approving closes the idea, with the disposition became, the answers are recorded in its 'Other open items'").
   I looked in `routing.follow-up-outcomes` "Closing an idea", `routing.close-with-a-trace` and the card of `change.propose`.

9. **`sessions.another-repository 1.2` · unsupported (cut).** The cut words: "Ask **when you notice the item** (preamble `follow-ups`, 'Another repository')." The topic it names no longer says when to ask, because the same change shortened 18.1 away (item 2). "Another repository" now says only "Ask the owner whether to raise it in that repository." "Write it at the time" and "Asking" do not apply, because such an item is never a follow-up file. I looked in the preamble `follow-ups` ("Another repository", "Write it at the time", "Asking").

10. **`routing.entry-action 5.5` · weakened (cut).** The cut words: "**There is no entry without an action**: standalone **discussion** is READ-ONLY." The rule named in the reason, `routing.owner-messages` "Questions", says only "A standalone question outside any work is READ-ONLY." It does not say "no entry without an action", and it narrows "discussion" to "question". I looked in `routing.owner-messages`, `routing.working-mode` and `routing.entry-action`.

11. **`sessions.cleanup 14.3` · weakened (minor).** Original 14.3 belonged to "A later answer", the reply to a list in a closing message: "An item the owner does not answer stays, and is listed again at the next cleanup." At the base the sentence was put back only in "When the list is shown", and there it covers the case of an owner stop. "A later answer" no longer says what happens to an unanswered item when there was no stop. For follow-ups only, `routing.follow-up-outcomes` "Cleanup" still says it. I looked in `sessions.cleanup` ("When the list is shown", "A later answer") and `routing.follow-up-outcomes` "Cleanup".

**Rows read:** 136 of 136: tables 01–04, 124 `shorten` rows and 12 `cut` rows.
**Rows I could not judge:** none. One note for rows 1, 2 and 9: at the base, the pasted rules `sessions.from-a-follow-up` and `sessions.another-repository` are cited by no step, so I could not find any card they reach.

---

- **Working mode:** READ-ONLY
- **Authority evidence:** The owner's work-session approval ("Approve") for the independent reading of `adopt-outcome-cards`, session 1; the task limits the reader to reading only
- **Current workflow / gate:** Independent reading, M1 tables 01–04 (not a lifecycle workflow)
- **Branch:** `change/adopt-outcome-cards` (not re-observed this turn)
- **Checkpoint / commit:** 696746c198da89ee0df7c3d200fa902b4c00d759, as named in the task; this session changed no files
- **Next recommended action:** The planner session reconciles these findings under `adoption/reading.md`

**Control returned because:** Complete — the reading of all 136 rows is finished and the findings are above.
