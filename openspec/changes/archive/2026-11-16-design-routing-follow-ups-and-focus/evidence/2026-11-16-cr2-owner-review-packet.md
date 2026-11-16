# Owner-requested review: Change Review round 2 findings and the owner's follow-up feedback

Change: design-routing-follow-ups-and-focus. Delivery tip 79343dd3, review record 6cb42c18 (`C/findings.md`, "Round 2").
Owner request (2026-11-16): "I want you to route all of these findings and feedback items to Fable High, Fable 5.2 High for review."

Review every item below against the delivered drafts (`W/drafts/routing.md`, `W/drafts/routing.mapping.md`, `W/drafts/complete.md`, `W/conversion/routing/for-owner.md`), the confirmed meaning (`C/confirmed-meaning.md`) and the design (`C/design.md`). For each item, say whether you agree, what is wrong or missing, and what you recommend. Read-only: do not edit anything.

## A. Round 2 findings (planner Stage 1 and Stage 2)

- **CR5.** The pre-integration record (§11.3 of `C/evidence.md`) passed on tree `beeb64d6`, but `matchesCheckpoint(beeb64d6, 79343dd3)` is false. The only difference outside `evidence.md` is the tick on tasks 7.4 and 7.5 in `C/tasks.md`. Planner recommendation: owner waiver, recorded as "waived", not "passed"; Change Complete reruns the check on the final tree.
- **CR6.** The mapping's "Open questions" has no O10 for Q10; `for-owner.md` has Q10 in full. Accepted, nonblocking, no correction.
- **CR7.** Q10's original "Recommended" bullet still mentions a DIRECT rerun; the decision-A paragraph after it supersedes it. Accepted, nonblocking, no correction.
- **CR3 paper replays (a)-(c)** on the final text were run by the planner and passed (see `C/findings.md`). Check them.

## B. Owner feedback after reading the drafts (owner's points, then the planner's assessment)

1. **Automatic surfacing.** Owner: a follow-up recorded in an idea or change ledger and not yet actioned should appear automatically, as a potential finding to disposition, when work starts on the change or idea it pertains to. Planner: the draft surfaces only lines *sent* to an idea (preamble `open-items`); unsent lines never reach their destination, and a change cannot be a destination.
2. **Approval.** Owner: follow-ups, like findings or feedback, should be reviewed and dispositioned, and shared with the owner for approval, because they trigger work elsewhere. Planner: the draft writes lines without approval and asks the owner only for the outcome (send/start/drop); if lines surface automatically, approval should move to when the line is written ("record this for X: later or now?").
3. **OPERATE knowledge capture.** Owner: an operating mode may have its own capture mechanism (example: lessons-learned capture in the owner's ETL project); a defect in a capability being operated in a hosted project should become an idea in that project, or go to an existing idea. Planner: the draft's "Outside GOVERNED" paragraph covers this only briefly; add a sentence separating the project's own capture from defects/enhancements, which go to a new or existing idea.
4. **Resolution of the original.** Owner: when a follow-up referencing another target is taken up and resolved there, how is the original marked complete? Owner, later: maybe it need not be marked; it is received and dispositioned by the other target.
5. **Consolidation.** Owner: when several ideas or changes are interlinked and serve a common purpose, the agent should recommend consolidating them into one larger idea with a sequence (one roadmap); the owner has found this pattern works well. Planner: `routing.primary-idea-first` handles existing sequences but never recommends creating one.
6. **Footer.** Owner: the footer kept OSGK on track, especially before the governance reminder. Is it still part of this? Planner: the drafts keep today's footer only until cutover (line 539) and say nothing after; kit2 plans an undesigned "automatic status". Planner recommends an adapter item: a footer rendered from the session label each turn, details held for A6b. It notes the live check found the label was not re-read in 6/6 runs.

## C. The owner's proposed simplification (replacing "send to its target")

Owner's words, condensed: "do we need to be able to send a finding to another idea or change? Or is it sufficient to just have a follow-up that's linked to it and then it will see it automatically ... the sending mechanism is a little bit overcomplicated ... just have the follow-ups noted and pointing to the other change, and in the end, it can offer to route to whatever those ideas are ... without actively sending them ... maybe we don't even need to mark them resolved because they'll be received and then they'll be dispositioned by the other change. And the agent can encourage whatever actions are needed, like work on two different ideas at the same time or make a roadmap ... when I'm working on a lot of different changes or outcomes that are all linked to a similar theme or larger purpose, it's better to have them in one roadmap." Then: "the only issue here with that is if it needs to be a new idea, then it has to be sent."

Planner's restatement, put to the owner for approval (not yet approved):

1. **Replace "send to its target."** A follow-up is one line in the current target's ledger, naming where it belongs (an existing idea, an existing change, or a new idea), with its evidence link. Nothing is copied. At the start of any action on an idea or change, the agent collects every open line from any ledger that names it and dispositions each like a finding (applied, overtaken with reason, left open, or dropped with the owner's yes). A line is open until its destination dispositions it; the sender is never updated. At the close the agent only offers next steps (start now, in parallel, or later). Interlinked work: recommend one idea with a sequence. Removes: the *send to its target* outcome, destination-ledger copies, the `from` property, `sent` in `outcome`, much of H-R6/H-R8/H-R13.
2. **Lines for a new idea.** At the close (or earlier on "now") the agent asks "create idea X for these?"; one yes creates it through `idea.intent`'s "approve and leave for now", its intent linking the lines (no copy), after which they behave like any other line. A no drops the line in the owner's words or leaves it open. This replaces Q8.
3. **Approve each line when it is written.**

Planner-identified gaps: a destination since closed (follow its disposition to the replacing idea; unreachable lines return to the owner); cost of scanning every ledger including archived changes and the `ideas` branch (a new read-only fact, probably with A6b). Planner's routing plan: Change Update recording the new owner decision beside the 2026-11-15 one (confirmed-meaning.md untouched), Plan Review, one Execute pass rewriting the follow-up parts of `routing.md`, the mapping, held rows and `for-owner.md` (plus the OPERATE sentence and footer adapter item), then Change Review round 3 with replays rerun; no live test, since the focus rules do not change. Alternative: accept the current drafts and leave the redesign to A4b (planner does not recommend it).

## Questions for you

1. Are CR5-CR7 and the replays correctly assessed?
2. For each owner point in B and the proposal in C: is the planner's assessment right, is the simplification sound and complete against the confirmed meaning's other outcomes (trace table, closing rule, `open-items`, change-complete acceptance, workers' returns), and what does it break or leave undefined?
3. Is point 3 (approve each line when written) right, given lines now reach other targets without a send step? What does it cost in practice?
4. Is a change-scope correction now the right route, versus deferring to A4b or a separate change? Is the scope proportionate?
5. Anything the planner missed.
