# For the owner

Work session S4 wrote this sheet on 2026-11-17 to list what needed your answer before the mechanics inventory could close. Work session F1 brought it up to date on 2026-11-17, after your answer, and work session F2 corrected it the same day, after Change Review (J34 to J38). Each item gives its question number (Q) in the planner's brief, `brief.md`, which has the full evidence. The decisions themselves, word for word, are in `decisions.md`.

## What was counted

The inventory (roadmap item A1d) lists every fixed procedure that the new design spells out in prose, and every check, hook and rule that today's kit holds only in code. Each needs a home in the new design. A **home** is where a thing lives in v2: for example a rule, a helper command, a check the runtime makes, or nothing (a drop). `homes.md` gives the home of every row.

- 1017 things need a home. The audit added 19 to the 998 that S4 counted.
  - 243 reads and writes spelled out in the design's steps;
  - 48 facts the steps need;
  - 249 checks and rules in today's code;
  - 57 parts of the Pi extension or of the Paseo code;
  - 417 test behaviours;
  - 3 small code exports.
- Every one now has a home. None is undecided.
- Of the 249 checks and rules in today's code, 165 are kept and 84 are dropped.
- Of the 57 extension and Paseo parts, 30 are kept and 27 are dropped or retired.
- Of the 417 test behaviours, 223 are covered by a kept home, 86 retire with their code, and 108 are gaps: behaviours that a test checks and the v2 design text does not yet cover. Of the gaps, 57 are behaviours v2 keeps, covered only by held text until A4b adopts it, and 51 are tests of this repository's own tooling, which the design does not describe.
- 78 pieces of draft design text are **held**: text that A4b adopts into the design (`drafts/mechanics.mapping.md`). 10 more were withdrawn, because they gave no text to adopt.

## What you were asked

This part restates the questions for a later reader. The text you answered is in `decisions.md`, second part, under "The question put to the owner".

Three kinds of item needed you:

- A **drop**: the thing is not carried into v2. Only you can approve a drop.
- A **gap**: a part of today's code fits none of the nine operations of the new session interface, `osgk session`. The session design (roadmap item A6b) would have to take it back.
- A **conflict**: the new design and today's code say different things.

Two questions were not asked, because your earlier directions settle them:

- **Q1. The session binding and the instructions sent with each message.** What goes: the check, on every message, that the conversation is still inside the confirmed scope, and the reminder within a turn. Your direction of 2026-11-15, "No per-message hook", says that it replaces the scope check of 2026-10-28. That check stays as a fixed rule the agent applies.
- **Q3. The footer at the end of each reply.** What goes: the footer check. Decision M4 of the execute draft removed footers. On 2026-11-16 you left the question of a reply line to the session design, which decided on no written line unless A4b's live test shows one is needed.

Sixteen questions were asked, each with its options. Where the question as put to you named a loss, the item below gives it. Under the recommendation put to you, Q4, Q8, Q10, Q11 and Q17 lose nothing, and their items say so.

**Drops**

- **Q2. Today's frame confirmation command.** The session label takes the frame's place in v2. Should its own machinery be dropped, and should its checks that the target exists and has not changed, and its five recovery classes, be kept? The recovery classes (`retry-safe`, `re-establish`, `new-session`, `owner-action`, `stop`) tell an agent how to recover from a failure. Options: keep the target checks and the classes, or drop the classes too. Lost in either case: the checks of mode, entry and provenance, which v2 does not have.
- **Q4. How the target is found from the checkout.** The new admission check still has to find the target's folders and branches across every worktree. Should that code be kept there, or dropped with the frame? Lost under the recommendation: nothing. Only the table that maps an entry to a target kind goes, because v2 has no entries.
- **Q5. The progress guidance.** Three sentences are added to the prompt at each agent start, asking for brief progress updates during long tool work. Options: keep them as a fixed rule in the instruction file, or drop them. The hook that adds them goes in either case.
- **Q6. The kit's Pi extension.** Options: keep its entry and its checks of the Pi version and of its own files, or drop them. The label still needs a kit extension. Separately: should the kit's replacement Bash tool go? It does more than serve the confirmation. It refuses two Bash calls at once, refuses when Pi's settings cannot be read, and adds details to an aborted or timed-out call. Lost if it goes: those refusals, and the kit's own wording of those failures. Pi's own Bash tool would take over. The alternative is a kit Bash tool, which would be a hook on every tool call.
- **Q7. The safety checks of today's action runtime.** These cover paths, schemas, the list of facts, platform path forms, records and templates. Options: keep the 26 that apply to any action and drop the 4 that serve only the frame confirmation; or keep only the path and platform checks.
- **Q8. The kit installer and updater.** The design does not mention installation, but v2 still has to be installed and upgraded. Keep it as a kit helper outside the actions, or drop it? Lost under the recommendation: nothing.
- **Q9. The pinned OpenSpec version.** Keep the private store and the pinned entry, behind the OpenSpec preflight command, or drop them? Separately, the hook that sends an `openspec` typed by hand to the pinned version goes with the Bash tool. Lost: an agent that types `openspec` by hand gets whatever is installed on the machine.
- **Q10. Line endings.** The practice archive reads Windows line endings as Unix ones, and stops on a file that mixes them. Keep or drop? Lost under the recommendation: nothing.
- **Q11. Local residue.** One file that nothing uses, with its five tests. Keep or drop? Lost under the recommendation: nothing.
- **Q17. The extension's entry, imports and project check.** Keep, with the project check moved to the command that already runs it outside Pi, or drop? Lost under the recommendation: nothing.
- **Q18. Today's session helper and its Paseo parts.** The checks cover the launcher, the session title, the model pair, the workspace and the packet. The session design says that the Paseo adapter is built from today's helper. Keep them, behind `osgk session` and the Paseo adapter, or drop them? Two fixed texts that only name Paseo would be retired either way.
- **Q13, the host limit.** Today the Paseo code runs only on this Linux host. Keep that refusal in the adapter, or drop it?

**Gaps for the session design**

- **Q12. Parts of the Pi extension that act on every model request or tool call.** Return them to the session design, or let each follow the decision on its own code (Q1, Q2, Q5, Q6)? Returning them would reopen "No per-message hook".
- **Q13. Paseo parts with no matching session operation:** making a workspace, recording the session's reference, showing model pairs, and resuming a poll. Return them to the session design, or place each one where the design already covers it in other words?

**Conflicts**

- **Q14. Finding sessions by Paseo label, or from commits.** Today the kit finds a change's planner by its Paseo label in the same folder. The design finds sessions from the target's commits and never reads a label as the record. Which wins? Lost if the design wins: today's label lookup as the record.
- **Q15. Who protects Paseo workspaces at cleanup.** The cleanup command names Paseo, while another passage says nothing in the design depends on Paseo. Who keeps the check?
- **Q16. Saved review state.** Today the reviewer dispatch saves state so that a timed-out review can be polled again. The design keeps no store of sessions. Which wins? Lost if the design wins: resuming a timed-out review wait from a saved file.

## What is not known

- The minimum Pi version for v2. Today's kit needs 0.84.4 (Q6).
- Which of today's runtime checks the runtime work will reuse (Q7).
- Whether this roadmap builds the installer (Q8).
- Whether a review that outlives its ten-minute wait can be found again from the records. That is proved when the adapter is built (Q16).
- How the follow-up helper writes a file for a branch that is not checked out. Whoever builds the helper decides (J24).
- Whether the reserve reminder is needed. A4b's long-session proof decides (J1).

## The planner's recommendations

The planner wrote these on 2026-11-17. Each id is a judgment in `decisions.md`. For Q2 and Q4 to Q18, the recommendation stands only with your answer.

- **J1 (Q1):** drop, settled by your direction of 2026-11-15. The per-message scope check is not lost: it is the rule `routing.focus`, "Check before acting".
- **J2 (Q2):** drop the confirmation's own machinery. Keep the target checks in the admission check. Keep the five recovery classes, returned by every `osgk` command that refuses, which is new in v2.
- **J3 (Q3):** drop, settled by decision M4 of the execute draft and the session design's decision on a reply line.
- **J4 (Q4):** keep finding the target, inside the admission check. Drop only the table that maps an entry to a target kind.
- **J5 (Q5):** keep the three sentences as a fixed rule in the instruction file. Drop the hook that adds them.
- **J6 (Q6):** keep the extension's entry and its checks of the Pi version and its own files, as the Pi adapter's compatibility check. Drop the replacement Bash tool.
- **J7 (Q7):** keep 26 checks as checks the runtime makes. Drop the 4 that serve only the frame confirmation.
- **J8 (Q8):** keep the installer and updater, as a kit helper outside the actions.
- **J9 (Q9):** keep the private store and the pinned entry behind the OpenSpec preflight command. Drop the hook in Bash.
- **J10 (Q10):** keep, in the practice archive.
- **J11 (Q11):** drop.
- **J12 (Q12):** return nothing to the session design. Each part follows the decision on its code.
- **J13 (Q13):** return nothing to the session design. The design covers each part in other words: `start` refuses when memory is short, a session on another host is a limit, and the session layouts say when a workspace is made.
- **J14 (Q14):** the design wins. Sessions are found from the target's commits; a Paseo label only lists candidates.
- **J15 (Q15):** no real conflict. The cleanup command keeps the check, and the Paseo adapter supplies the list of workspaces.
- **J16 (Q16):** the design wins. The saved state files go, and waiting again for a reviewer uses the session's reference.
- **J17 (Q17):** keep. The project check moves to the command that already runs it outside Pi.
- **J18 (Q18):** keep, behind `osgk session` and the Paseo adapter. Retire the two fixed texts that only name Paseo.

The planner decided the rest without you, because none of it is a drop, a gap or a conflict. J19 to J25 place each step's reads and writes. J26 to J28 name the observer of each fact. J29 to J31 have the tests follow their code. J32 sets the state of each helper: two new helpers are added, one that reads a target's records at a named commit and one that lists a change's links for the archive, and four other proposed helpers are not added. J33 confirms the rows that had only one possible home. All 60 audit items were accepted, two of them in part (AU1 to AU60).

After Change Review, the planner added J34 to J38, the second part of `decisions.md`. They correct this sheet, the held text and the record of what you were asked. They change no home and needed no answer from you.

## Your answers

You answered on 2026-11-17. Your whole reply, word for word:

> Appprve all

Your reply answers every question asked and accepts the planner's recommendation for each:

- **OA2 (Q2):** "Appprve all". Accepts J2.
- **OA4 (Q4):** "Appprve all". Accepts J4.
- **OA5 (Q5):** "Appprve all". Accepts J5.
- **OA6 (Q6):** "Appprve all". Accepts J6.
- **OA7 (Q7):** "Appprve all". Accepts J7.
- **OA8 (Q8):** "Appprve all". Accepts J8.
- **OA9 (Q9):** "Appprve all". Accepts J9.
- **OA10 (Q10):** "Appprve all". Accepts J10.
- **OA11 (Q11):** "Appprve all". Accepts J11.
- **OA12 (Q12):** "Appprve all". Accepts J12.
- **OA13 (Q13):** "Appprve all". Accepts J13.
- **OA14 (Q14):** "Appprve all". Accepts J14.
- **OA15 (Q15):** "Appprve all". Accepts J15.
- **OA16 (Q16):** "Appprve all". Accepts J16.
- **OA17 (Q17):** "Appprve all". Accepts J17.
- **OA18 (Q18):** "Appprve all". Accepts J18.

Q1 and Q3 were not asked. J1 and J3 decide them from your earlier directions.

## Still open

No row is waiting for a decision, and no point about the held text is open (J35, J36).

One point is yours to decide when you accept the change (J37):

- **The cost record in the replay.** The roadmap's proof says that every step done by hand in the replayed completion run maps to a helper or H item. Three replay rows do not: reading what the session cost record must hold (RP10), and computing turn, cache and output totals with a throwaway script (RP16, RP17). They were a task of that one change, `draft-execute-workflow`. The v2 design has no cost record, so no step, helper or H item carries them, and none was added. The rest of that work, finding each session's own file from its reference (RP12, RP13, RP15), is carried by `osgk session` `read`. For a Paseo agent no code of today's kit does it, so the Paseo adapter's `read` must. You can accept this narrowing of the proof, or ask for a helper that totals a session's cost.
