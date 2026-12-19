entry: 1
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: Yeah, that's fine. Agree. (Before it, on the compatibility item: 'Yeah, I think two items, two wanted items, should not touch the same requirement. That makes that reasonable.')
base: 7e630ff63
summary: The capability wanted-items and its first two items: a stale item is shown as stale in every list; the wanted items must be compatible for planning to end.
concerns: capability wanted-items (purpose, new); items stale-shown-in-lists and wanted-items-compatible (new)

## Approved
- The purpose of the capability `wanted-items`, new.
- The item `stale-shown-in-lists`, new.
- The item `wanted-items-compatible`, new.

## How it was worked out
The request, in the owner's words: "`govkit items` (and the item lists in
`status` and the planning inputs) shows a wanted item as ready when it is
stale, that is, when a requirement it changes or removes has changed since
the item was approved. `govkit open` refuses such an item. The list should
say so."

Settled in the conversation:

- The planner proposed, and the owner agreed ("agree w the other points"),
  that a list calls an item stale in every case where `govkit open` refuses
  it as stale; that every list is covered, not only the three the request
  names; and that a stale item is left out of the lists of ready items.
- The owner added: "when an item depends on a stale requirement that should
  be caught at the same planning session that modifed the rquirement... to
  exit planning we shoul dhave no stale items. that hsould be checked in
  review as well."
- The planner reported that requirements change only at completion, so
  planning changes none, and asked what the addition should mean. The owner
  answered: "i undersatnd that the requirements dont actualyl change until
  completion BUT all items new/removed/modified requirements should be
  compattible with each other. IF they were to all be merged, it should not
  conflict. that should be a condition of planning. stale items would be a
  result of failed planning or direct edits and should still be identified
  for remediation."
- From that answer the planner made the second item: the wanted items must
  be compatible, as a condition of planning and of the plan review. The
  planner proposed, as the least that is sufficient, that two wanted items
  may not touch the same requirement at all, and that a stale item also
  fails the condition; the owner saw both in the item's text at the
  approval.
- The planner's first purpose for `wanted-items` described how the commands
  show and guard item states. The owner corrected it: the capability is
  about identifying future new and changed capabilities and requirements,
  scoping them into pieces deliverable in one change, and their
  dependencies and sequence, "to provide an overall strategic framework for
  planning and managing work"; its success is that "the owner has a clear
  view of forward planning for the project and how the capabilities will be
  added and developed over time". The purpose was rewritten from those
  words; the how stays in the requirements.
- The owner asked for only the capability this request needs, not a
  division of the whole kit.

## Research relied on
- Report 2: one function builds every item list and never asks whether an
  item is stale, so one requirement covers every list; and an item goes
  stale only when the default branch moves, and no check compares wanted
  items with each other, which is why compatibility is an item of its own.

## Capabilities and overlaps
Both requirements are about the set of wanted items and its states, which
is what `wanted-items` covers; no other capability exists. The two items
are kept apart at this boundary: `stale-shown-in-lists` shows a stale item;
`wanted-items-compatible` keeps items from going stale and makes planning
settle one. No other item and no open plan exists.

## Why these items
`stale-shown-in-lists` is the request: the lists and `govkit open` must
agree. `wanted-items-compatible` is the owner's addition: it removes the
cause the planning can foresee. Each can be delivered, proved and accepted
without the other, so they are two.

## What comes next
Neither item depends on the other. The planner recommended
`stale-shown-in-lists` first, as the small change this trial is for; the
owner's choice is in the authority line of this entry.

## Follow-ups read
Three are open, all raised by this planning against the kit itself and for
a capability that does not exist yet; each is left:
- `two-govkit-draft-calls-run-at-the-same-t-20261204`: left.
- `the-planning-card-s-scope-step-asks-for-20261204`: left.
- `small-unclear-points-met-in-planning-s-i-20261204`: left.

---

entry: 2
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: I approve what you've proposed now with the reduced scope.
base: 7e630ff63
summary: The item stale-shown-in-lists reduced to the least that is sufficient: stale replaces ready only.
concerns: capability wanted-items; item stale-shown-in-lists (changed)

## Approved
- The item `stale-shown-in-lists`, changed: the scenario "When a stale item
  is also waiting on another item, or in progress in a plan, then the list
  shows both facts" is removed, and Leaves out says so.

## How it was worked out
At the approval of the meaning the owner asked: "But the agent will be
consuming this list, like not me, right? Do you do a minimum sufficiency
pass?" The planner had not, and made one against the request. It found the
scenario above beyond the request, which is about an item wrongly shown as
ready: a waiting item cannot be opened anyway, and an item in progress is
caught by completion's own check. The planner proposed removing it, with
four parts of the proposed meaning (tests through every list, a timing
measure, a documentation sentence, and part of the budget). The owner
approved the reduced scope.

## Research relied on
- Report 2: one function builds every item list, so the remaining five
  scenarios still cover every list.

## Capabilities and overlaps
Unchanged: the requirement stays in `wanted-items`; the boundary with the
item `wanted-items-compatible` is unchanged. No open plan.

## Why these items
Unchanged. The item is smaller, not divided.

## What comes next
`stale-shown-in-lists` is planned now, alone, in the plan
`stale-item-in-lists`. `wanted-items-compatible` stays wanted.

## Follow-ups read
Eight follow-ups exist, all raised in this planning against the kit itself
and for a capability that does not exist yet; none bears on this item, and
each is left: the six open ones (three of them raised by the owner at this
approval) and the two still offered.

---

entry: 3
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-04
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: Approve
base: b80a089d0
summary: Two new capabilities (owner-approvals, work-contexts) and three items: owner-side-of-planning, approved-is-shown, fresh-workers-do-the-work.
concerns: owner-approvals, work-contexts

## Approved
New purposes: `owner-approvals`, `work-contexts`. New items:
`owner-side-of-planning`, `approved-is-shown`, `fresh-workers-do-the-work`.
The owner approved this summary, as shown (they asked not to approve the
full record text: "I don't need to approve the complete text of the
capability and item records"):

**1. The owner's side of planning** · capability **owner-approvals** (new)
Planning stops you only to settle something unclear or to approve. Each approval is a plain summary like this one: every item's overview with its capability highlighted, what a yes sets going and what was cut. The summary is recorded with your approval, and the records are written to match it. A new capability is proposed only when no existing one's purpose fits. "Approve and plan now" carries straight on to the plan, and one small item is one stop. "Measured by" says what you'll see, never which tests, so a test fix is not a change of meaning. Constitution clause 9 changes from "exact text" to "a plain summary".

**2. Approved means shown** · capability **owner-approvals**
The kit refuses to record your approval if any draft changed after the check I ran just before asking you, or if I ran no check at all.

**3. Fresh workers by default** · capability **work-contexts** (new)
Tasks and both reviews go to a fresh worker, except a small, bounded, low-risk edit, which the planner may do and review itself, saying why it qualifies. Constitution clauses 13 and 14 change to match. Finer criteria and model choice are left to a later item on model selection and context management.

**New capability owner-approvals:** how the kit asks you to decide and what it records as your decision. Items 1 and 2 belong here: both are about the moment you decide.
**New capability work-contexts:** what the planning session does itself and what goes to a fresh worker. Item 3 belongs here. The only existing capability, wanted-items, is about the forward plan, so neither fits there.

## How it was worked out
The request, in the owner's words: "Three things, as one change. (1) The
planning and execute cards, for the owner's side: [...] (2) What is recorded
as approved is what the owner was shown [...] (3) Plan review and delivery
review are made by a fresh worker by default [...]" (the full request is in
the start record). The owner also directed, in the same message: take up
the open follow-ups that fit; take the two approval follow-ups into one
item; for the implementation-corrections follow-up, the cause is an
implementation promise written into the protected meaning, not a missing
route. No say-back stop was made: the request was clear. The planner
proposed the three items along the request's three parts, moving
in-context execution into `fresh-workers-do-the-work`. The owner asked
for research and a criterion for in-context work, for capabilities to be
shown with each item and why, and for summary-level approval; then
directed: "For now the default behaviour shoukd be fresh review and fresh
worker except for small bounded low risk edits." Finer criteria were left
to a later item on model selection and context management.

## Research relied on
#4 (answering question #3): every surface for the request; in particular that "approve and plan
now" has no route, that `--check` stores nothing and nothing compares a
draft with its last check, and that the review default sits in clause 13,
the independent-review rule, the plan line and `needs-independent`.

## Capabilities and overlaps
The kit had no capability for its own working, so two are proposed, only
those the request needs. Asking, presenting and recording approvals belong
to `owner-approvals`; where tasks and reviews run belongs to
`work-contexts`. Overlap with the wanted item `wanted-items-compatible`:
none; it touches only `wanted-items`. No open plans.

## Why these items
`owner-side-of-planning` is how the owner is asked, and is card text with
one route. `approved-is-shown` is a guard in the command that the owner can
see refuse; it stands alone. `fresh-workers-do-the-work` changes who does
the work and the reviews, and the constitution with it. Each can be
accepted without the others; merging any two would join a wording change
to a command guard or to a change of the constitution.

## What comes next
Nothing depends on anything. The owner answered "Approve". The three are
planned together now, as one change, under the owner's opening direction
for this trial: "You are the planning session for one change" and "Three
things, as one change". The follow-up offered for a later item on model
selection and context management was not yet answered; it is not filed.

## Follow-ups read
Taken up by `owner-side-of-planning`: what-the-owner-is-asked-to-approve-shoul-20261204
and the-proposed-capabilities-and-wanted-ite-20261204 (the two approval
follow-ups, as one item), planning-stops-to-say-the-request-back-o-20261204,
the-planning-card-s-scope-step-asks-for-20261204,
approve-and-plan-now-has-no-route-of-its-20261204 (its card-reprint half
was done directly on 2026-12-04), minimum-sufficiency-is-always-considered-20261204,
the-kit-should-tell-an-implementation-co-20261204 (with the cause the
review found). Taken up by `approved-is-shown`:
text-recorded-as-approved-was-not-the-te-20261204. Taken up by
`fresh-workers-do-the-work`: the-execute-card-and-the-plan-s-where-li-20261204,
reviews-made-by-the-plan-s-author-in-its-20261204. Left, as not asked for:
the other 13 open follow-ups.

---

entry: 4
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: Appprve (to both decisions as shown: the constitution wording for clauses 11, 12 and 13, and the four items, approve and plan now); confirmed: Yes
base: e858f17f6
summary: Four items in owner-approvals and work-contexts, to be delivered together: the shown summary is checked, corrections cost what they are worth, the delivery review observes each proof, and two card rules (one-word asks; tasks written from the code); with clauses 11, 12 and 13 of the constitution reworded so re-reviews are made in the planner's context.
concerns: owner-approvals, work-contexts, constitution; items shown-summary-checked, corrections-cost-their-worth, proofs-observed-by-review, asks-and-task-writing

## Approved
- Item `shown-summary-checked` (new): changes owner-approvals R6.
- Item `corrections-cost-their-worth` (new): changes work-contexts R1; adds "A correction goes only as far back as it must" to work-contexts.
- Item `proofs-observed-by-review` (new): adds "The delivery review observes each proof" to work-contexts.
- Item `asks-and-task-writing` (new): adds "Every ask can be answered with one word" to owner-approvals and "Tasks are written from the code they change" to work-contexts.
- Constitution, clauses 11 and 12: their last sentence "It is made by a fresh worker, unless the change is a small, bounded, low-risk edit." becomes "Its first review is made by a fresh worker, unless the change is a small, bounded, low-risk edit; a re-review of corrections is made in the planner's context." Clause 13: "reviews by a fresh worker" becomes "first reviews by a fresh worker".
No purpose is new or changed.

## Shown to the owner
**Four items, one change.** All in the existing capabilities owner-approvals and work-contexts.

**1. The summary you approve is the one checked**
- I write the whole approval, this summary included, before asking you.
- The check prints the summary as the text I must show you.
- If I change a word afterwards, the kit refuses to record your yes.
- After you answer, only your words are added, with the time the check ran.

**2. Corrections cost what they are worth**
- First reviews: a fresh worker, except for the smallest changes (as now).
- The planner decides what each finding touches and writes why.
- A planning record correction that leaves the meaning alone (an implementation or wording detail): the planner makes it, no stop for you.
- A small delivery defect: the planner fixes it; a bigger one goes to a worker. No plan review, no stop.
- Re-reviews: in the planner's own context, on the earlier findings and what changed.
- A fresh review again only if more than half the approved meaning is replaced.
- Anything that changes the meaning still comes to you.

**3. The delivery review observes each proof**
- The first delivery review runs each task's proof once and records the command, exit code and last lines.
- A failing proof is a finding.
- Guardrail: each proof is one named test or one short check. The plan review rejects a whole suite or long job, and any run is stopped at two minutes.
- The kit itself runs nothing new.

**4. Two card rules**
- Every ask: the options, one recommended, and "Say yes to …". One decision per yes; at completion one yes accepts, merges and keeps the offered follow-ups.
- The planner reads the code a task changes before writing it. That step is printed where tasks are written.

**Left out** (their follow-ups stay open)
- A guard on the acceptance at completion
- Resuming the earlier reviewer; the kit running proofs itself
- A separate re-send record (none is needed now)
- Counting review rounds by command
- Filing your proposals without offering them back
- Faster tests

**Decision 1: the constitution.** Clauses 11 and 12 say every review is by a fresh worker. Proposed:
- 11 and 12: "Its first review is made by a fresh worker, unless the change is a small, bounded, low-risk edit; a re-review of corrections is made in the planner's context."
- 13: "first reviews by a fresh worker".

Options: accept (recommended) / reword / keep fresh re-reviews. Say yes to make this wording a task of this change.

**Decision 2: the items.** Options: approve and plan now (recommended) / approve and stop / revise / withdraw. Say yes to record the four items and go on to the plan's meaning, which I will bring back with a budget.

## How it was worked out
The request, in the owner's words: "(1) The summary the owner is shown is what the guard protects: the check fingerprints the 'Shown to the owner' summary and prints it as the text to put to the owner, before the owner is asked; the route compares it; only the owner's words are written afterwards; the record says when the check ran. (2) Corrections cost what they are worth: a small correction after a delivery review goes to the executor and is checked without a new full plan review; a re-review continues the earlier reviewer where the host allows it; a re-send of corrected tasks is recorded as a re-send, never as an approval of the meaning. (3) The command runs each handed task's proof and writes the command, its exit code and its last lines into the evidence, so a proof is observed and not typed; a delivery review is told the proofs were run and does not run them again. (4) Two card rules: every ask to the owner lays out the options, recommends one, and says what a one-word yes will do, one decision per yes, and at completion the yes covers the merge and all offered follow-ups; and the planner reads the code its tasks change before it writes them, with the step that says so printed where the tasks are written."
A first proposal followed the request as written. The owner then directed a simpler form, in their words: "Small delivery corrections should be done in context by planner ... the planner should be able to do a quick plan review or deliver review in context to resolve simple findings"; "initial review (plan and delivery) should be isolated; plan corrections that don't change protected meaning should be done by planner directly w no stop; simple implementation corrections can be done in context by planner; same rule as execution generally; re-review should be in context unless the finding results in a substantial change to protected meaning (effectively new)"; "Should change review be responsible to gathering and verifying evidence that tasks were successfully delivered?"; "Principle of proportionality must apply"; "First reviews not isolated for the smallest changes either"; "which agent determines whether it changes the plan or just implementation defect? Takes judgment". The planner proposed the simpler form (re-reviews in context; the delivery review runs each proof; resume, the re-send record and command-run proofs dropped; the planning session settles each finding's scope) and the owner answered "Yes". The owner then added: "plan correction in general to any of the planning records may not require approval if it doesn't impact the protected meaning. Ie it is a implementation detail or a wording detail" and "there needs to be guardrail so the commands are small and fast. Can't spend hours running long commands/ tests." Both were folded into items corrections-cost-their-worth and proofs-observed-by-review; the two-minute limit is the planner's proposal. The owner's point that text shown to them should be brief paragraphs or bullets was filed as follow-up text-shown-to-the-owner-is-structured-in-20261205 and applied to this summary. No Fable design worker was used: the owner's points settle the design and the first plan review checks it.

## Research relied on
- #6 (answering #5): the approval's summary is fingerprinted nowhere (shown-summary-checked); a delivery correction cannot reach execute without a change to the delivery-review card, to how the next action is read after findings, and to the check that the plan was not written after its review (corrections-cost-their-worth); write-tasks is printed after approve-and-plan-now and in the open-stage card, and the check of an early Meaning ends in a refusal message where it could be printed (asks-and-task-writing). Its findings on Paseo resume and on reading a command from the Proof line are no longer relied on: the simpler form drops both.
- #4 is partly out of date (the check now stores fingerprints); nothing here rests on it.

## Capabilities and overlaps
- owner-approvals holds what is asked of the owner and recorded as approved: the checked summary and the one-word ask.
- work-contexts holds who does the work and how it is checked: corrections and re-reviews, the delivery review's proof runs, and reading the code before writing tasks.
- The constitution's review clauses (11, 12, 13) say every review is by a fresh worker; item corrections-cost-their-worth needs re-reviews in the planner's context, so the wording change is put to the owner as its own decision.
- Overlap with the kit since 2026-12-05 (bounded re-review packets, the free re-send of tasks, packet length): taken in as existing behaviour; not planned again.
- Overlap with the follow-up "a change to the constitution that the request did not name": this change follows it, putting the constitution change as its own line.
- No open plan.

## Why these items
- shown-summary-checked: without it the guard protects text the owner is not shown (finding 1).
- corrections-cost-their-worth: without it a two-line fix costs a plan review, owner stops and a full fresh re-review (finding 7).
- proofs-observed-by-review: without it evidence can record a check that never ran (finding 2), and reviewers re-run the suite without recording it as the proof (finding 9).
- asks-and-task-writing: without it asks carry two decisions under one yes (findings 3, 12) and tasks reach review unread (finding 7).
No two can be one: each changes a different guarantee and can be accepted on its own; the owner chose to deliver them together.

## What comes next
No item depends on another. The owner asked for the four as one change. Recommended: approve and plan now, opening one change for all four items, because they share the files they change (action.mjs, the planning, execute and delivery-review cards) and the owner wants them together.

## Follow-ups read
- the-summary-the-owner-is-shown-is-finger-20261205: taken up (shown-summary-checked)
- the-intent-approval-entry-s-what-comes-n-20261204: taken up (shown-summary-checked)
- the-last-line-govkit-open-prints-names-t-20261205: taken up (shown-summary-checked)
- delivery-review-findings-that-need-only-20261205: taken up (corrections-cost-their-worth)
- a-re-review-is-bounded-to-what-changed-o-20261205: taken up (corrections-cost-their-worth)
- a-re-review-resumes-the-first-reviewer-s-20261205: taken up (corrections-cost-their-worth: re-reviews are made in the planner's context instead)
- a-plan-review-s-findings-on-the-tasks-al-20261204: taken up (corrections-cost-their-worth)
- a-re-send-of-corrected-tasks-is-recorded-20261205: taken up (corrections-cost-their-worth: a re-send already records no approval); its budget-stop part is left
- the-command-runs-each-handed-task-s-proo-20261205: taken up (proofs-observed-by-review: the delivery review runs each proof, not the command)
- every-ask-to-the-owner-lays-out-the-opti-20261205: taken up (asks-and-task-writing)
- before-a-plan-goes-to-its-review-the-pla-20261205: taken up (asks-and-task-writing)
- when-an-item-is-approved-the-route-marks-20261205: left
- the-execute-card-and-the-testing-standar-20261205: left
- tasks-that-write-cards-rules-the-constit-20261205: left
- once-work-starts-on-a-change-the-plannin-20261205: left
- hand-and-route-need-no-start-taken-only-20261205: left
- govkit-status-prints-cost-by-session-wit-20261205: left
- govkit-plan-md-decisions-list-line-175-s-20261205: left
- command-ergonomics-met-in-the-second-tri-20261205: left
- a-worker-s-packet-is-read-once-split-or-20261205: left
- a-review-entry-is-short-it-leads-with-it-20261205: left
- a-change-to-the-constitution-that-the-re-20261205: left
- two-things-the-old-kit-showed-the-owner-20261204: left
- the-readme-docs-github-workflow-and-agen-20261204: left
- the-project-has-overall-objectives-that-20261204: left
- the-meaning-stage-steps-print-only-after-20261204: left
- the-kit-s-cost-line-reports-under-half-t-20261204: left
- the-kit-reports-for-each-change-its-true-20261204: left
- small-unclear-points-met-in-planning-s-m-20261204: left
- small-unclear-points-met-in-planning-s-i-20261204: left
- small-robustness-defects-found-by-readin-20261204: left
- one-change-made-two-paseo-workspaces-of-20261204: left
- hand-over-and-cost-recording-work-only-u-20261204: left
- govkit-hand-wait-printed-cost-0-for-a-re-20261204: left
- govkit-docs-hand-over-md-still-says-the-20261204: left
- execution-is-slow-because-the-tests-a-ta-20261204: left
- completion-lists-what-is-left-behind-20261204: left
- a-research-worker-s-report-took-answers-20261204: left
- a-long-wait-for-the-owner-s-acceptance-e-20261204: left
- a-later-item-on-model-selection-and-cont-20261204: left
- a-handed-worker-commits-nothing-and-a-ro-20261204: left

---

entry: 5
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: Yes.
base: 0fb24c318
summary: The approval ask is composed by the command, in plain headings, from the items and the plan (owner-approvals R1 changed)
concerns: owner-approvals; item intent-ask-composed
checked: 2026-12-05T11:33:41.699Z
recorded: 2026-12-05T11:33:46.126Z

## Approved
- item `intent-ask-composed` (new), changing owner-approvals R1.

## Shown to the owner
### Item 1 of 1: The approval ask is composed by the command, in plain headings, from the items and the plan
Capability: owner-approvals (existing)
Depends on: nothing

Why: When the owner is asked to approve the intent, the agent today writes the summary by hand, a second text beside the items that can drift from them. The text put to the owner is also hard to read: it carries record file names and section names, and the recommendation of what comes next sits before the plan it refers to. The owner wants the command to compose the ask from the items and the plan, under plain headings, with what a yes does at the end.

What changes:
- At the intent, the command composes the text put to the owner: for each item, a block headed with its number and title, giving its capability (new or existing), what it depends on, its Why, What changes and Not included. A new capability is explained once, before the items.
- The text ends with what a yes does: the items recorded, their order, and the recommendation of what comes next, in the agent's words.
- When one small item is asked together with its plan, the item comes first, then how it will be built (the plan's summary bullets, what changes where and how it is reviewed), then what a yes does, once.
- No record file names or section names such as "Executive summary" are printed; the agent writes no summary of its own, and what is recorded as shown is what the command printed.

Not included:
- Asking the intent and the meaning in one route for one small item: that stays the follow-up `for-one-small-item-the-intent-and-the-me-20261205`.
- Showing an item's requirements and scenarios in the ask; the owner may ask for the full text, as now.
- What the plan's summary says: the plan file keeps its sections; only the way the ask prints them changes.

## How it was worked out
The request, in the owner's words: "When the owner is asked to approve the intent (the wanted items), the command composes the text to put to the owner from the items themselves: each item's title, its Why, What changes and Not included, and the recommendation of what comes next. The agent no longer writes a second summary by hand, and what is recorded as shown is what the command printed." The request was clear, so no question was asked. Proposed: one item changing owner-approvals R1, with the capability marked new or existing so that R1's "capability highlighted" still holds. Shown the first ask, the owner said: "You don't need to print executive summmary in the text shown the user . That should be on the artifact. The way this was presented was a bit confusing. Is there a way we can use clearer language and geaigns." Asked about several items, the layout was given for them too; the owner chose to widen the item to the layout of the whole ask ("A").

## Research relied on
- #8: the plan's approval is already filled by the command from the plan, and the check's fingerprints already cover the item, purpose and approval drafts a composed summary is built from, so only a fill beside it is needed.

## Capabilities and overlaps
R1 of owner-approvals already says what the intent ask holds; this changes how it is produced, so it belongs there. Overlaps: the wanted item `wanted-items-compatible` touches wanted-items only, none here. The follow-up on one route for one small item is kept apart: it changes routes, not the text.

## Why these items
One item: the composed ask is one outcome the owner would accept on its own.

## What comes next
Nothing depends on anything. Recommended: approve and plan now; it is one small item, so the meaning is put in the same ask.

## Follow-ups read
- for-one-small-item-the-intent-and-the-me-20261205: left; a route change, wider than this item.
- the other open and offered follow-ups: not applicable.

---

entry: 6
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-05
session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
authority: Yes
base: 2213544e5
summary: The kit itself stops a third correction round since the owner's last answer and asks the owner.
concerns: review (R8, After two rounds of findings the owner is asked); item third-round-stopped-by-command
checked: 2026-12-05T22:43:48.812Z
recorded: 2026-12-05T22:43:53.253Z

## Approved
- item third-round-stopped-by-command

## Shown to the owner
### Item 1 of 1: The kit stops a third correction round and asks the owner

- Capability: review (existing)
- Depends on: nothing

**Contributes to**

- review: the limit on correction rounds is held by the kit's command, so a review loop cannot run on without the owner.
- Objective: Owner's time and Cost: the owner does not have to watch the agent to stop a loop of corrections, and a change that keeps failing comes back to the owner before it costs more rounds.

**Why**

After two rounds of review findings since your last answer, the agent should stop and come back to you, but only a written rule says so. In an unattended run nothing stops the agent from correcting and re-reviewing a third, fourth or fifth time.

**What changes**

- After a third review with findings since your last recorded answer, the kit refuses to send the work back for another correction until you have answered.
- The count is read from the change's own record of reviews and of your answers; no separate counter is kept that could drift.
- Plan reviews and delivery reviews count together: two rounds on the plan and one on the delivery make three.
- Your answer at that stop is recorded with the change, and the count starts again from it.

**You will see**

- When it happens, the agent stops and shows you what keeps failing and why, and asks how to go on, instead of starting another round.
- The change's record shows your answer at that stop, in your words.

**Not included**

- A finding raised by a worker while doing the tasks, or a blocker, is not a round; only reviews that send the work back count.
- No change to how findings are raised, settled or reviewed.
- No limit on how often you may let the work go on after you have answered.

### If you say yes

- The wanted item is recorded: item 1, The kit stops a third correction round and asks the owner (third-round-stopped-by-command).

Recommended next step: Plan and build third-round-stopped-by-command now; it depends on nothing. The plan's meaning is drafted with it, so the intent and the plan are put to you as one decision.
## How it was worked out
The request: "After two rounds of findings since my last answer, the kit itself must stop a third round and send the change back to me. Today that rests only on the agent following a rule. A command should count the rounds from the plan's ledger, with no separate counter." It takes up the open follow-up on counting correction rounds. The request was clear, so no question was asked first. The planner proposed one item changing the existing requirement, and assumed, for the owner to correct: plan and delivery reviews count together; only reviews that send work back count, not a worker's finding or a blocker; the owner's answer at the stop is recorded with the change so the count restarts. The owner ruled out a separate counter in the request.

## Research relied on
- #9: the plan ledger alone gives the count (review entries with route findings after the last entry holding the owner's words), and no correction route records an owner's answer today, so the item asks for the answer to be recorded with the change.

## Capabilities and overlaps
- review (existing): its purpose covers how written work is checked before it is relied on, and the requirement "After two rounds of findings the owner is asked" (R8) already lives there; the item changes it in place, filed by its THEN (the owner is asked when review rounds run on). It leaves out how findings are raised or settled.
- owner-approvals is not touched: the stop is not a new kind of approval but the existing ask of R8.
- Overlaps: the wanted item wanted-items-compatible touches planning only; none found with it. No open plans.

## Why these items
One item: the owner wants one outcome, the limit held by the kit rather than by the agent, and the count, the stop and the recorded answer cannot be accepted apart.

## What comes next
Plan and build third-round-stopped-by-command now; it depends on nothing. The plan's meaning is drafted with it, so the intent and the plan are put to you as one decision.

## Follow-ups read
- a-command-counts-correction-rounds-since-20261205: taken up by third-round-stopped-by-command.
- the-execute-card-and-the-testing-standar-20261205, tasks-that-write-cards-rules-the-constit-20261205, once-work-starts-on-a-change-the-plannin-20261205, govkit-docs-hand-over-md-still-says-the-20261204, a-later-item-on-model-selection-and-cont-20261204: left (execution, not this request).
- show-the-wanted-items-as-one-dependency-20261205: left (planning, not this request).
- one-call-that-answers-several-sections-o-20261205, govkit-plan-md-decisions-list-line-175-s-20261205, fold-the-constitution-into-the-capabilit-20261205, command-ergonomics-met-in-the-second-tri-20261205, a-change-to-the-constitution-that-the-re-20261205, two-things-the-old-kit-showed-the-owner-20261204, the-readme-docs-github-workflow-and-agen-20261204, the-project-has-overall-objectives-that-20261204, the-meaning-stage-steps-print-only-after-20261204, small-unclear-points-met-in-planning-s-m-20261204, small-unclear-points-met-in-planning-s-i-20261204, small-robustness-defects-found-by-readin-20261204, one-change-made-two-paseo-workspaces-of-20261204, hand-over-and-cost-recording-work-only-u-20261204, execution-is-slow-because-the-tests-a-ta-20261204, completion-lists-what-is-left-behind-20261204, a-long-wait-for-the-owner-s-acceptance-e-20261204, a-handed-worker-commits-nothing-and-a-ro-20261204: left (other work, not this request).

---

entry: 7
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: Yes
base: 1d5d5fef0
summary: Two new capabilities, distribution and project-processes, and three wanted items: release, install and update; the move from the old kit; a project's own governed process.
concerns: release-install-update (distribution); move-from-old-kit (distribution); project-defined-processes (project-processes); purpose distribution; purpose project-processes
checked: 2026-12-06T02:42:39.665Z
recorded: 2026-12-06T02:45:29.719Z

## Approved
- purpose distribution
- purpose project-processes
- item release-install-update
- item move-from-old-kit
- item project-defined-processes

## Shown to the owner
### New capability: distribution

How govkit gets into a project and is kept current there: cutting a release, installing it, updating it, and the one-time move of a project from the old kit.

### New capability: project-processes

How a project adds its own repeatable, governed process on top of the kit, such as a data change that follows fixed steps.

### Item 1 of 3: The kit can be released, installed in a project and updated

- Capability: distribution (new)
- Depends on: nothing

**Contributes to**

- distribution: gives the capability its first three parts: a release, an install and an update.
- Objective: Cost and Owner's time: one command brings a project onto the kit or up to date, with no hand work.

**Why**

govkit runs only in the repository that builds it. No other project can use it, and nothing would carry its improvements to a project that did.

**What changes**

- A release of the kit is a version tag, cut with one command after the kit's own check has passed.
- One command installs a release into a project: the kit's files, a command to run it, and the kit's rules in the project's agent instructions.
- One command updates a project to a later release.
- The kit's files and the project's files are kept apart: an install or an update never changes the project's own settings, requirements, records or instructions.
- A kit file edited inside a project stops the update, which says which file.

**You will see**

- A test project with no kit: after one command it runs `govkit status`, and a small change can be taken through it.
- After a new release, one command in that project brings it to the new version, and the project's own files are unchanged.
- Edit a kit file in the project and run the update: it refuses and names the file.

**Not included**

- Moving a project from the old kit (the item move-from-old-kit).
- A project's own processes on top of the kit (the item project-defined-processes).
- A signed bundle or a release page: a release is a tag.
- A documentation map: a project that wants one keeps its own.
- Rewriting the README and the old documents of this repository beyond what explains install and update.

### Item 2 of 3: A project on the old kit is moved to govkit

- Capability: distribution (new)
- Depends on: item 1

**Contributes to**

- distribution: adds the one-time move from the old kit.
- Objective: Outcome and Owner's time: every project runs on one kit, and nothing the owner decided in the old one is lost.

**Why**

Five projects run on the old kit. Their specs, roadmaps and improvement proposals are in its layout, which govkit does not read.

**What changes**

- One guided process moves a project from the old kit to govkit, proven first on the smallest project.
- The project's specs become capabilities with requirements; where they are better grouped differently, the regrouping is proposed and the owner approves it.
- Specs that look out of date are pointed out for the owner to keep, correct or drop.
- Finished work stays as history; unfinished roadmap items and open proposals are offered as wanted items or follow-ups.
- The project's own instructions are kept.

**You will see**

- test-offload moved first: `govkit status` lists its capabilities, and its history is still there.
- For each project, one ask listing the proposed capabilities, the specs flagged as out of date, and what is offered as wanted.

**Not included**

- Adapting dagster-etl's own ETL process: that is dagster-etl's own work once it is on govkit.
- Converting archived changes, finished roadmaps or closed proposals: they are kept as they are.
- Finishing changes that are in flight under the old kit: they finish there first.

### Item 3 of 3: A project can define its own governed process on the kit

- Capability: project-processes (new)
- Depends on: item 1

**Contributes to**

- project-processes: is the capability's first item.
- Objective: Outcome: a project's own repeatable work runs with the same control as a change to the project.

**Why**

A project such as dagster-etl has repeatable work of its own, like a data change with fixed steps. Today it needs a separate toolkit, because a project can add rules to the kit's cards but not a process of its own.

**What changes**

- A project can declare a process of its own: its steps, what each must record, and where it stops for the owner.
- The kit runs that process with the same guarantees as its own actions.
- A project's process adds to the kit and never changes the kit's own parts.
- An update of the kit says whether a project's process still fits.

**You will see**

- A sample project that declares one small process, started and finished through the kit's commands, with its records complete.

**Not included**

- Moving dagster-etl's ETL change onto it: that is dagster-etl's own work.
- The design: how a process is declared is decided when this item is planned.

### If you say yes

- The wanted items are recorded, in this order: item 1, The kit can be released, installed in a project and updated (release-install-update); item 2, A project on the old kit is moved to govkit (move-from-old-kit); item 3, A project can define its own governed process on the kit (project-defined-processes).
- New capabilities recorded: distribution, project-processes.

Recommended next step: Work on release-install-update next: the other two depend on it, and nothing depends on anything else. Then move-from-old-kit, starting with test-offload. The owner said dagster-etl matters most; it moves last because it is the largest and has a change in flight.
## How it was worked out
The owner asked for a reusable command to push a release and install or upgrade it in a hosted project, confirmed boundaries between kit and project files (asking whether the doc map is still needed), a one-time upgrade of the projects on the old kit, and in the end for hosted projects to build their own governed processes, with dagster-etl the most important and the hardest.
Proposed and settled, in the owner's words: "1A" the kit is copied into each project with a record, and an update refuses on a locally edited kit file; "2A" a release is a version tag, not a signed bundle; "3yes" the split between kit files and project files, with no doc map from the kit; on moving old material, "there may need to be a consolidation /reorganization in some cases. Also in dagster some may be out of date", so the move proposes regrouping and points out stale specs for the owner; "5A" dagster-etl moves like the others with its ETL toolkit beside the kit, and its own processes come later.
Ruled out: one shared copy of the kit on the machine; the old kit's release bundle; building project-defined processes before dagster-etl moves.

## Research relied on
- 11 (report on questions 1 to 3): the old kit's record-and-refuse update never drifted in five projects, which shaped item 1; all five projects are at one version with no local kit edits and four changes in flight, which shaped item 2; the doc map was a project-owned optional file; dagster-etl's ETL toolkit calls the old kit in two places only, and govkit cannot add an action, which made a project's own process a separate item.

## Capabilities and overlaps
- distribution (new): how the kit gets into a project and stays current. No existing capability covers it: the eight are about what the kit does once it runs. It is a concern that holds across stages, and answers one question. It leaves out what the kit does once installed.
- project-processes (new): how a project adds its own governed process. It is not distribution (a different question, and it changes for different reasons) and not one of the five stages. It leaves out the kit's own actions.
- The move from the old kit sits in distribution: it is the one-time way a project gets the kit.
- Overlaps: the open follow-up on the README and old documents is kept apart (item 1 writes only what explains install and update). The follow-up on hand-over working only under Paseo or pi is kept apart: it is about hosts, not installing. No open plan.

## Why these items
- release-install-update: nothing else can happen without it; the owner can accept it alone on a test project.
- move-from-old-kit: a different outcome (existing projects carried over), accepted project by project; it needs item 1 and cannot be part of it, since item 1 is useful for a new project without it.
- project-defined-processes: a different capability and the largest open design; it must not hold back the move.
Adapting dagster-etl's own process is not an item here: it is that project's work.

## What comes next
Work on release-install-update next: the other two depend on it, and nothing depends on anything else. Then move-from-old-kit, starting with test-offload. The owner said dagster-etl matters most; it moves last because it is the largest and has a change in flight.

## Follow-ups read
- govkit-can-be-installed-in-and-updated-i-20261205 (offered): taken up by release-install-update.
- the-readme-docs-github-workflow-and-agen-20261204: left; only the install and update text is written by item 1.
- hand-over-and-cost-recording-work-only-u-20261204: left; about hosts.
- the others open: not applicable to these two capabilities.


---

entry: 8
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: Approve
base: f024ec231
summary: One wanted item: the owner chooses each role's model and effort for the host, a project, one change or one hand-over.
concerns: model-selection (model-selection, execution); purpose model-selection
checked: 2026-12-06T13:53:58.913Z
recorded: 2026-12-06T13:57:02.247Z

## Approved
- purpose model-selection
- item model-selection

## Shown to the owner
### New capability: model-selection

Which model and effort each piece of work runs on, in every phase (research, plan review, the tasks, delivery review, live checks), and how the owner chooses them.

### Item 1 of 1: The owner chooses each role's model for host, project or change

- Capability: model-selection (new), execution (existing)
- Depends on: nothing

**Contributes to**

- model-selection: says which model each piece of work runs on in every phase, and lets the owner choose it.
- execution: its sentence on models moves to model-selection, so it is said once.
- Objective: Outcome and Cost: the owner puts the right model on each job for the project's risk and budget, without the agent guessing.

**Why**

Every worker and reviewer runs on the model the kit's own file names, the same in every project; a project that edits that file is refused its next update. The owner cannot pick a model for one project or one change, or switch mid-change, without editing the kit.

**What changes**

- The owner can name a model and effort for any role (worker, plan reviewer, delivery reviewer, live check, planner) for every project on this host, for one project, or for one change.
- The narrower choice wins: one change over the project, the project over the host, the host over the kit's defaults.
- At any time the owner can say "use this model for this one" and that one hand-over runs on it, or "for the rest of this change", and every later hand-over of that role in the change does.
- A project's choice lives in its own settings, so updating the kit keeps it.
- The owner can ask which model each role will use and be told where each choice came from.

**You will see**

- Asking which models apply lists each role with its model, effort and where it was set.
- After naming a different model for a review, the review's record shows that model.
- A project that sets its own worker model is updated to a later release without a refusal.

**Not included**

- Choosing a model automatically by how hard or risky the work is.
- The model of the planning session itself: it is the owner's own session, which the kit does not start.
- What stays in the planning session's context and what goes to a fresh worker (kept as a follow-up).
- Carrying old-kit model files of hosted projects into govkit (the move from the old kit, as a follow-up).
- The old kit's three tiers per role (first-line, extraordinary): each role has one model and effort.

### If you say yes

- The wanted item is recorded: item 1, The owner chooses each role's model for host, project or change (model-selection).
- New capability recorded: model-selection.

Recommended next step: Plan and build this item now: it depends on nothing, and the owner asked for it directly. Recommended: approve the item and the plan together.
## How it was worked out
The request: "host and project level model selection", grouped by the owner as "A project chooses its models": models set at the host, the project and one change, and the owner can name a different model for any role at any time; the follow-up quotes "the user should be able to say at any time if it wants to use a different model for any purpose". The request was clear, so no question was asked first. Proposed: one item with four levels (host, project, change, one hand-over), model and effort chosen separately, and a command that shows what applies. The owner corrected the capability: not execution but a new concern for every phase, named model-selection ("Use model-selection").

## Research relied on
- #15: hand-overs read only the kit's own role file; the old kit merged kit, host, project and change layers; the project's settings file refuses unknown keys today; the old kit's host file differs from govkit's defaults, so it is not reused.

## Capabilities and overlaps
- model-selection (new, a concern): which model and effort each piece of work runs on and who chooses it holds at every stage (research in planning, plan review, the tasks, delivery review, live checks), so by the rule's first test it is a concern, not a stage; no existing concern (authority, owner-approvals, records, research) answers that question. It leaves out who does the work and in which context, which stays in execution. The owner named it: "Use model-selection", after first placing it in execution was judged wrong ("it has to do with the selection of models for each phase").
- execution (existing, changed): R1's scenario "Which model does the work" moves to model-selection, so it is said once; R1 otherwise stands.
- distribution (existing, not changed): its R4 already keeps the project's settings through an update, which covers the project's model choice.
- Overlap with the open plan move-from-old-kit: it carries old settings into the project's settings file. Kept apart: that plan carries no model settings; carrying old-kit model files across is offered as a follow-up.

## Why these items
One item: the four levels are one outcome (the owner picks the model for any work), and none is worth accepting alone; the owner grouped them as one.

## What comes next
Plan and build this item now: it depends on nothing, and the owner asked for it directly. Recommended: approve the item and the plan together.

## Follow-ups read
- a-project-cannot-choose-its-own-models-w-20261206: taken up by model-selection.
- model-selection-at-host-project-and-chan-20261206: taken up by model-selection.
- a-later-item-on-model-selection-and-cont-20261204: taken up by model-selection for which model each role uses; its part on what stays in the planning session's context stays open.
- tasks-that-write-cards-rules-the-constit-20261205: left; once this lands it can be met by naming a model for one hand-over, but its own ask (a rule for document tasks) is separate.
- the-execute-card-and-the-testing-standar-20261205, once-work-starts-on-a-change-the-plannin-20261205: left, not about models.
- The follow-ups for distribution (release tag, launcher on update, find every hosted project, hosted project filing for govkit): left, not about models.

---

entry: 9
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: Yes
base: f024ec231
summary: Two items: one command updates every project on this host (found under ~/Dev and in Paseo), committing and merging into open changes, with the launcher refresh, leftover-branch and second-tag fixes; and a project files follow-ups for the kit straight into the kit.
concerns: projects-stay-current (distribution); kit-follow-ups-from-projects (planning)
checked: 2026-12-06T13:58:09.465Z
recorded: 2026-12-06T13:59:42.414Z

## Approved
- item projects-stay-current
- item kit-follow-ups-from-projects

## Shown to the owner
### Item 1 of 2: A project files follow-ups for the kit straight into the kit

- Capability: planning (existing)
- Depends on: nothing

**Contributes to**

- planning: every opportunity to improve the kit that is noticed in a project is offered to the owner in the kit's own follow-ups, where planning for the kit reads them.
- Objective: Owner's time: improvements to the kit found in projects reach the kit's list without the owner carrying them across.

**Why**

An agent working in a project meets defects and awkward spots in the kit, but its follow-ups go to that project's own records, where nobody working on the kit reads them, so the improvement is lost.

**What changes**

- An agent in a project can mark a follow-up as being for the kit, and it is written straight into the kit's own follow-ups on this host, offered to the owner like any other.
- Each such follow-up names the project it came from.
- When the kit's checkout cannot be found on this host, the command refuses and says why; nothing is kept in the project instead.

**You will see**

- A follow-up filed for the kit in a scratch project appears at once in the kit's follow-up list, as offered, naming that project.
- With the kit's checkout absent, the same command refuses and says where it looked.

**Not included**

- Filing from another machine, or as a GitHub issue (a follow-up for later, when a project lives elsewhere).
- Updating projects: that is the item projects-stay-current.

### Item 2 of 2: Every project on this host stays current with the kit

- Capability: distribution (existing)
- Depends on: nothing

**Contributes to**

- distribution: keeps every project on this host current with the latest release in one step, its open changes included.
- Objective: Owner's time: one command replaces a visit to each project and a merge into each open change.

**Why**

Each project is updated by hand, one at a time, and the update refuses while a change is open, so a project with work in progress stays on the old kit.

**What changes**

- One command, run in the kit's repository, finds every project that uses govkit under `~/Dev` or registered in Paseo (or under a folder the owner names), updates each to the latest release, and prints one line per project: its old and new version, the change branches it brought up to date, and anything it could not do and why.
- An update now goes ahead while a change is open: it commits the new kit on the project's main branch and merges that into each open change branch. A change whose merge would conflict, that has uncommitted edits, or where Paseo shows an agent working, is skipped and reported, and a later run catches it up; it is pushed only where the project's publication setting already allows pushing.
- An update also brings the project's launcher to the release's, and an old leftover change branch (already merged, or not a govkit plan) no longer blocks it.
- Cutting a release refuses when the commit already holds a release, instead of giving the same code two version numbers.

**You will see**

- On scratch projects: one run updates them all, commits on each main, merges into their open change branches, and reports a conflict it left alone.
- A second release on the same commit is refused and names the tag already there.

**Not included**

- Projects that exist only on GitHub and are not checked out on this host: they are not found or changed (a follow-up, if wanted later).
- Resolving a conflicting merge: it is reported for someone to resolve in that change.
- Pushing where a project's publication setting is manual.
- A project filing follow-ups for the kit: that is the item kit-follow-ups-from-projects.

### If you say yes

- The wanted items are recorded, in this order: item 1, A project files follow-ups for the kit straight into the kit (kit-follow-ups-from-projects); item 2, Every project on this host stays current with the kit (projects-stay-current).

Recommended next step: Plan both items now, in this one plan (the owner chose one plan): neither depends on anything or on the other, and the update item is needed as soon as a second project is on govkit.
## How it was worked out
The owner grouped five follow-ups as one item, "Projects stay current with the kit, and report back to it", in their words: "command to identify all gk hosted projects on this host or even in GitHub , upgrade them all at once and merge upgraded main to their active chnage branches" and "Hosted probers need a way to file follow up's not only for them leaves but for govkit too"; also the launcher refresh, the leftover-branch refusal and the second-tag refusal. Settled with the owner: projects only on GitHub are left out ("1a"); the update commits on the default branch, merges into open change branches, pushes only when the publication policy is not manual, and leaves a conflicting merge undone and reported ("2A"); a change with uncommitted edits or an agent working in it (seen through Paseo) is skipped and reported rather than refusing the whole update, and a later run catches it up (the owner asked "should it warn me or refuse?", then chose "A"); the sweep searches ~/Dev by default and also the projects Paseo lists ("3a, but can it also look at all paseo projects", then "1a"); a follow-up for the kit is written straight into the kit on this host rather than collected by the sweep or sent as a GitHub issue ("can they write directly to govkit?", then "2a"; GitHub issues were weighed at the owner's question and left for when a project lives elsewhere); and the follow-up part is its own item under planning, not distribution ("Don't want to combine the upgrade / distribution vaiablotoy w the follow up capability", then "a": two items in this plan).

## Research relied on
- 15 (note): the release's own apply code runs the update, so the new update behaviour must live there to reach installed projects; apply refuses on every local change branch, commits nothing and never rewrites an existing launcher; release does not look for a tag already on the commit; follow-ups live only on the project's records branch.
- Read in this action, not an entry: `paseo project ls` lists ten registered projects, all under ~/Dev but one registered at `/`; the kit's GitHub repository is private with issues enabled.

## Capabilities and overlaps
- distribution (existing): how govkit gets into a project and is kept current there. The sweep, the update's commit, merge, launcher and leftover-branch behaviour (R3 and the new sweep requirement) and the second-tag refusal (R1) all keep projects current. It leaves out follow-ups, at the owner's word.
- planning (existing): already holds R5, every opportunity to improve is offered as a follow-up; a follow-up for the kit filed from a project is where such an opportunity is offered, so its requirement goes there, filed by its THEN (the kit's follow-ups gain an offered entry).
- Overlap with the open plan move-from-old-kit (distribution): kept apart. It moves test-offload off the old kit with its own skill and does not change the update or release code; this plan changes those. Its leftover branch in test-offload is the case the leftover-branch scenario covers.
- Between the two items: none; the sweep no longer collects follow-ups.

## Why these items
- projects-stay-current: one outcome, every project on this host kept current in one step; the sweep depends on the update committing, merging and ignoring leftover branches, and the launcher and second-tag fixes are part of a release reaching projects whole.
- kit-follow-ups-from-projects: a separate outcome in another capability, at the owner's word; it can be accepted on its own.

## What comes next
Plan both items now, in this one plan (the owner chose one plan): neither depends on anything or on the other, and the update item is needed as soon as a second project is on govkit.

## Follow-ups read
- one-command-finds-every-project-hosted-o-20261206: taken up by projects-stay-current (GitHub-only projects left out, at the owner's word).
- an-update-leaves-the-project-s-launcher-20261206: taken up by projects-stay-current.
- govkit-update-refuses-on-any-local-chang-20261206: taken up by projects-stay-current.
- release-does-not-refuse-a-second-tag-on-20261206: taken up by projects-stay-current.
- a-hosted-project-can-file-a-follow-up-fo-20261206: taken up by kit-follow-ups-from-projects.
- a-project-cannot-choose-its-own-models-w-20261206: left; it is about model settings, not keeping a project current.
- Open follow-ups for planning: left; none is about follow-ups filed from a project.

---

entry: 10
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: Ok yes
base: fd81684ec
summary: A new capability, proportion, and two items: work is rated for risk, uncertainty and reach and the ratings decide its steps; each role runs on a profile the ratings pick.
concerns: work-is-rated (proportion, authority, review, research, owner-approvals, completion); profiles-follow-the-ratings (model-selection); purpose proportion
checked: 2026-12-07T01:35:05.489Z
recorded: 2026-12-07T01:35:09.212Z

## Approved
- purpose proportion
- item work-is-rated
- item profiles-follow-the-ratings

## Shown to the owner
### New capability: proportion

How much process a piece of work gets. Each piece of work is rated for risk, uncertainty and reach, and the ratings decide which steps are done, where the owner is asked, what is researched, who reviews, and what the records hold.

### Item 1 of 2: The process a piece of work gets follows three ratings

- Capability: proportion (new), authority (existing), review (existing), research (existing), owner-approvals (existing), completion (existing)
- Depends on: nothing

**Contributes to**

- proportion: gives the kit its one way of rating work and says what the ratings decide.
- authority: direct work becomes the simple path inside the kit, so all directed work is rated and recorded.
- review: a plan is reviewed because of its ratings, not at a level chosen apart; simple work has no plan review.
- research: the repository and the project's own evidence are always covered in full; anything beyond follows the ratings.
- owner-approvals: the owner is asked once before anything is built, after the plan's review, and earlier only when what is wanted is not settled.
- completion: simple work is merged on the yes to its one ask and ends with a report.
- Objective: Cost and the owner's time: simple work carries no step that finds nothing, and the owner approves a plan once, after its review. Outcome: care goes where a mistake would cost most.

**Why**

Work today is either "governed", carrying every stop and review even when little is at stake, or "direct", which leaves no record and runs out of the owner's sight. Which of the two a piece of work gets is decided by habit, and how hard it is reviewed and researched by a separate guess each time.

**What changes**

- Every piece of work is rated low, middle or high for risk (can it be undone, would we know at once, who and what is affected), uncertainty (how much is still to be decided) and reach (how many parts in use it touches that depend on each other). You see the ratings and their reasons in the first ask.
- Work that is low on risk and uncertainty, and low or middle on reach, takes the simple path: one ask with what is wanted and the tasks, no plan review, a check of the result, and a report at the end. This replaces direct work, and it leaves a record: your words, the ratings, the parts affected, the tasks, the evidence, the check and the cost.
- All other work has its plan reviewed by a fresh reviewer before you are asked. You approve what is wanted and the reviewed plan in one ask, and accept the change at the end. You are asked earlier only when what is wanted needs settling first.
- The affected parts of the repository are always found and listed, and the evidence the project already holds (logs, measurements, check results) is always read. Outside sources and new experiments are used only when both uncertainty and risk are middle or high.
- The agent raises a rating when a fact calls for it and tells you; only you lower one. The agent is shown only the steps and record sections that the ratings call for.

**You will see**

- The first ask about any work shows three ratings with a line of reason each, and the path it will take.
- A simple piece of work goes from your one yes to a report, with its worker visible and its cost counted, and no plan review or acceptance ask in between.
- For other work, the first ask for approval already holds what the plan's review found.

**Not included**

- Which model each role runs on: the item `profiles-follow-the-ratings`.
- A yes for particular risky actions (deleting, publishing, writing into another project, host actions): kept as the follow-up on risky effects.
- Work whose result a person reads or uses, and its proof: kept as a follow-up.
- The strategy layer and the self-improvement loop.
- How many tests a project runs for a change.

### Item 2 of 2: Each role runs on a profile the ratings pick

- Capability: model-selection (existing)
- Depends on: item 1

**Contributes to**

- model-selection: the model a role runs on follows the work's ratings, through profiles the owner sets.
- Objective: Cost: each piece of work is planned, reviewed and carried out on the cheapest profile that is safe for it. Outcome: the strongest profiles go to the work whose ratings call for them.

**Why**

Each role runs on one model whatever the work: an obvious fix and a rewrite of the rules get the same planner and the same reviewer. Most direct work was planned on the strongest model, though by its ratings only a quarter of it needed that.

**What changes**

- The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model and an effort that you set for the host or for a project; the kit ships defaults.
- A project says which profile leads its work, that is, rates it and works out with you what is wanted. The kit's default is the strong planner, and no project may set an executor profile. This repository sets an architect.
- The planner of each piece of work is picked from its uncertainty and reach once what is wanted is settled: an executor when both are low, up to the strong architect when both are high or the work is wording that carries meaning.
- A plan is reviewed on the normal architect, or on the strong architect when any rating is high, and never on a weaker profile than its planner's. The delivery is checked on the planner's profile.
- Each task runs on the executor, on the cheap executor when the plan marks it as mechanical, and on the normal planner when the plan marks it as needing judgment. A model you name yourself still wins over every pick.

**You will see**

- Asking which models a change uses names each role's profile, its model and the rating that picked it.
- Simple, low-reach work is planned and carried out by one executor session, and work on the rules is planned on the strong architect, without your saying so each time.

**Not included**

- The kit starting the leading session itself: it stays the session you open, and the kit says which profile the project asks for it.
- Choosing a model by the kind of file a task writes.
- Any change to how you choose a model for a host, a project, a change or one hand-over.

### If you say yes

- The wanted items are recorded, in this order: item 1, The process a piece of work gets follows three ratings (work-is-rated); item 2, Each role runs on a profile the ratings pick (profiles-follow-the-ratings).
- New capability recorded: proportion.

Recommended next step: Plan `work-is-rated` first, alone: it is the large one, and it changes the cards, the records and the routes. `profiles-follow-the-ratings` depends on it and is small; plan it as its own change once the first is merged, so each change stays readable. The owner has said that removing wasted steps and making direct work visible matter most.
## How it was worked out
The owner asked for "one single set of criteria", decided up front and revisited when needed, to replace the split between governed and direct work and the separate choices of review level, research depth and model. It was worked out in conversation on 2026-12-06 and 12-07:
- Three factors, each low, middle or high. The owner: "The factors look good." The third was renamed from size: "Prefer reach and not spread". Stakes were added to risk: "Does risk also have to do with stakes - who and what could be impacted ?"
- The four adjustments from the research ("2 yes"): risk asks whether a mistake can be undone and would be noticed; a change to a check, a guard, a requirement or a rule is at least middle; reach counts dependent parts in use, not lines; the affected parts are listed.
- No count of stops and no named levels. The owner: "I don't think that there's like different numbers of stops. I don't think that's what makes for good governance. It's defining like what needs a stop and what steps we can skip in terms of reviews." A governance level is "just another decision among the other".
- The simple path: "Only low uncertainty, low risk , and low to medium reach tasks shoukd take the light route (one stop , no review)"; "the simple path, it should have the simplest record keeping. So, you know, just a list of affected paths, no other research, and just the list of tasks".
- When the owner approves: "Yes to the plan can happen after the review where the review is necessary. Where the item definition and plan are both clear then a single stop after rvejw is fine." Uncertain work may first settle the item with questions.
- Research: "External Research shoukd be a function of uncertainty and risk"; "the full scope of all impacted repo surfaces must always be explored and listed"; the lowest tier "should include logs and telemetry and relevant evidence generated by the repo itself But not devising new mechanisms or experiments".
- Models: "The models shoudk be associated with profile names that are configurable", six profiles named by the owner; the planner "decided by reach and uncertainty"; the lead "has to vary with the scope and complexity of the Project The very minimum, you know, we would want to see a planner, not Sonnet, maybe even a strong planner"; the delivery check on the planner's profile, and for high risk "let's do it and fresh".
- Uncertainty is rated again once the item is confirmed: "once you've confirmed the item, that's where the uncertainty is less. And so then maybe ... we can choose a lower model to write the plan."
- Deferred by the owner: a fourth consideration for work a person reads or uses ("let's defer this to a future item").
- Not said by the owner in so many words, and put as the planner's recommendation: that simple work ends with a report and no acceptance ask (the owner's last answer was "Yes" to a message that recommended it), and that the profile "strong planner" names a stronger setting than "normal planner" (the owner's list gave the same model for both).

## Research relied on
The note drafted with this intent (the next research entry): outside practice supports the three factors and no more than three tiers; on our own thirteen pieces of work seams between parts predicted mistakes and line counts did not, which made reach the third factor and the list of affected parts universal; silent failures were under-rated, which gave risk its second question; the plan-review and planning replays shaped which profile reviews and which plans.

## Capabilities and overlaps
- proportion (new): how much process a piece of work gets. No existing capability answers that question; today its pieces are said four times over (review R3 and the levels of R2, research R3, owner-approvals R8, authority R4's direct work) and would change together. It holds the factors, how they are rated and rated again, and what they decide; it leaves out what each step is.
- authority R4 (changed): when the kit applies is authority's question; direct work becomes the simple path.
- review R1, R2, R4 (changed), R3 (removed): what a review reads and judges stays in review; how hard is no longer chosen there.
- research R3 (changed): what research always covers stays in research; how far beyond is decided in proportion and only named here.
- owner-approvals R1, R4, R8 (changed): where and how the owner is asked.
- completion R1 (changed): what lets a change reach the default branch.
- model-selection (added): which profile a role runs on is the model question, so the picks live there, not in proportion.
- Overlaps: the follow-up on two tracks and the follow-up on direct work's workers are taken up. The follow-up on risky effects named one by one and "approve but hold" is kept apart: it is about particular actions, not ratings. The follow-up on work a person reads or uses is kept apart by the owner's word. The wanted items `wanted-items-compatible` and `project-defined-processes` do not touch these requirements.

## Why these items
- `work-is-rated`: the ratings and the steps they decide are one outcome; ratings that decided nothing would not be worth accepting alone, and the steps cannot follow ratings that do not exist.
- `profiles-follow-the-ratings`: which model does the work is a separate outcome the owner can accept or leave on its own, and it can be built after the first without touching it.

## What comes next
Plan `work-is-rated` first, alone: it is the large one, and it changes the cards, the records and the routes. `profiles-follow-the-ratings` depends on it and is small; plan it as its own change once the first is merged, so each change stays readable. The owner has said that removing wasted steps and making direct work visible matter most.

## Follow-ups read
Read: the open follow-ups for authority, review, research, owner-approvals, completion, model-selection, execution and planning.
- taken up by `work-is-rated`: two-tracks-in-one-framework-governed-wor-20261206; direct-work-and-strategy-work-start-thei-20261206.
- left, related: two-things-the-old-kit-showed-the-owner-20261204 (risky effects, approve but hold); work-whose-result-a-person-reads-or-uses-20261206; tasks-that-write-cards-rules-the-constit-20261205 and a-later-item-on-model-selection-and-cont-20261204 (partly answered by `profiles-follow-the-ratings`, the rest left); the-meaning-stage-steps-print-only-after-20261204 (the plan for `work-is-rated` should read it); the-live-check-has-no-fixed-default-mode-20261206.
- the others: not applicable to these items.


---

entry: 11
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: Yes
base: fd81684ec
summary: The two items revised before planning: approval stays before review, the second factor is openness of the problem, a requirement change is rated on its own, one planner picked from openness and reach, the reviewer one profile above the planner.
concerns: work-is-rated (proportion, authority, review, research, owner-approvals, completion); profiles-follow-the-ratings (model-selection); purpose proportion
checked: 2026-12-07T05:03:05.584Z
recorded: 2026-12-07T05:03:09.431Z

## Approved
- purpose proportion
- item work-is-rated
- item profiles-follow-the-ratings

## Shown to the owner
### Item 1 of 2: The process a piece of work gets follows three ratings

- Capability: proportion (existing), authority (existing), review (existing), research (existing), owner-approvals (existing), completion (existing)
- Depends on: nothing

**Contributes to**

- proportion: gives the kit its one way of rating work and says what the ratings decide.
- authority: direct work becomes the simple path inside the kit, so all directed work is rated and recorded.
- review: a plan is reviewed because of its ratings, not at a level chosen apart; simple work has no plan review.
- research: the repository and the project's own evidence are always covered in full; anything beyond follows the ratings.
- owner-approvals: the ask shows the ratings and what follows from them; simple work is asked once.
- completion: simple work is merged on the yes to its one ask and ends with a report.
- Objective: Cost and the owner's time: simple work carries no step that finds nothing. Outcome: care goes where a mistake, or a missed gain, would cost most.

**Why**

Work today is either "governed", carrying every stop and review even when little is at stake, or "direct", which leaves no record and runs out of the owner's sight. Which of the two a piece of work gets is decided by habit, and how hard it is reviewed and researched by a separate guess each time.

**What changes**

- Every piece of work is rated low, middle or high for risk (can it be undone, would we know at once, how much the project's objectives stand to gain or lose), openness (how many workable answers the problem allows, as you bring it) and reach (how many parts in use it touches that depend on each other). A requirement change is rated like any other work.
- The ratings are a first guess when planning begins and firm at the ask, which shows them with their reasons and what follows from them. After your yes the agent may raise one and tells you; only you lower one.
- Work that is low on risk and openness, and low or middle on reach, takes the simple path: one ask, no plan review, a check of the result, and a report at the end. Its plan opens with what is wanted, including the exact text of any requirement it changes, then the parts affected and the tasks. This replaces direct work, and it leaves a record.
- All other work goes as today: you approve what is wanted and the plan, a fresh reviewer then reviews the plan, and you accept the change at the end. On an open problem the reviewer is also asked whether a better way exists.
- The affected parts of the repository are always found and listed, and the evidence the project already holds (logs, measurements, check results) is always read. Outside sources and new experiments are used only when both openness and risk are middle or high. The agent is shown only the steps and record sections that the ratings call for.

**You will see**

- Every ask shows three ratings with a line of reason each, and what follows after your yes: the path, whether the plan is reviewed, and how the result is checked.
- A simple piece of work goes from your one yes to a report, with its worker visible and its cost counted, and no plan review or acceptance ask in between.
- The card and the record drafts an agent is given for simple work are visibly shorter than those for other work.

**Not included**

- Which model each role runs on: the item `profiles-follow-the-ratings`.
- Moving the plan's review before your approval: you approve first, as today.
- Wanted items folded into plans for work beyond the simple path: kept as a follow-up.
- A yes for particular risky actions (deleting, publishing, writing into another project, host actions): kept as the follow-up on risky effects.
- Work whose result a person reads or uses, and its proof: kept as a follow-up.
- The strategy layer and the self-improvement loop.

### Item 2 of 2: Each role runs on a profile the ratings pick

- Capability: model-selection (existing)
- Depends on: item 1

**Contributes to**

- model-selection: the model a role runs on follows the work's ratings, through profiles the owner sets.
- Objective: Cost: each piece of work is planned, reviewed and carried out on the cheapest profile that is safe for it. Outcome: the strongest profiles go to the work whose ratings call for them.

**Why**

Each role runs on one model whatever the work: an obvious fix and a rewrite of the rules get the same planner and the same reviewer. Most direct work was planned on the strongest model, though by its ratings only a quarter of it needed that.

**What changes**

- The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model and an effort that you set for the host or for a project; the kit ships defaults.
- Each project sets the profile that takes in new requests, by how complex the project is. This repository sets an architect; the kit's default is the strong planner.
- Intake gives the first-look ratings, and the work then goes to the planner they call for, picked from openness and reach: the normal planner for the simplest work, the strong architect when both are high, the strong planner in between. An executor never plans. One planner writes what is wanted and the plan; when the ratings call for the intake's own profile, the same session carries on.
- A plan is reviewed one step above its planner, in a fresh session: the strong planner reviews the normal planner's plan, the normal architect the strong planner's, and the strong architect an architect's.
- The delivery is checked on the planner's profile. Each task runs on the executor, on the cheap executor when the plan marks it as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name another profile for a task, with its reason. A model you name yourself still wins over every pick.

**You will see**

- Asking which models a change uses names each role's profile, its model and what picked it.
- A session that is on a weaker profile than the ratings call for is told so and stops to ask you; one on a stronger profile is told that the work can go to a cheaper planner.

**Not included**

- Risk picking the planner: risk decides how the plan and the result are checked, not who writes the plan.
- A separate writer for what is wanted and for the plan.
- Profiles for work a person reads or uses, such as documentation and interfaces: stronger models, models that can see, and a person's review of mock-ups or drafts are kept as a follow-up.
- Any change to how you choose a model for a host, a project, a change or one hand-over.

### If you say yes

- The wanted items are recorded, in this order: item 1, The process a piece of work gets follows three ratings (work-is-rated); item 2, Each role runs on a profile the ratings pick (profiles-follow-the-ratings).

Recommended next step: Plan `work-is-rated` first, alone. With approval kept before review it is much smaller than first thought: the ratings replace the review level, and the simple path is added. `profiles-follow-the-ratings` depends on it; plan it as its own change once the first is merged.
## How it was worked out
A revision of the intent approved on 2026-12-07 ("Ok yes"), made before any plan was written. The owner's questions after that approval changed it:
- Approval stays before review: "Does it make more sense to keep approval before review given that the fast path will not have a review". The plan's review is a step the simple path skips; nothing exists before the owner's yes, as before.
- A requirement change is rated on its own: "I thought we agreed that some direct work shoudk be able to change requirements. Doesn't each requirement be assessed for its own risks". Only a weakened check or guard is at least middle.
- The simple path's plan opens with what is wanted: "Shoukd items just be the first section of what ultimately becomes the plan?" Done for the simple path; for other work it is a follow-up.
- The second factor is openness, of the problem: "uncertainty is not about the level of certainty that we have in the plan. It's about the open-endedness of the problem"; "openness should just stay ... about the problem, the initial problem and not about the specific way of building it".
- When the ratings are made: a quick first assessment "when the agent initially enters planning just based on what the information the agent has received", and before the approval "it should say based on this approval ... we are or not going to a review".
- Risk includes the project's objectives, both ways: "it can impact directly the objectives of the project"; "It's also a risk of not being successful in meeting the objective".
- An open problem that is otherwise simple gets "a simple review", not an adversarial one.
- Models: risk does not pick the planner ("I don't think that risk does and have to decide which model we use to plan"); no separate writer of the item and of the plan ("we're adding so much complication"); an executor never plans ("simple pass, I don't think it should ever be planned by an executor"); the reviewer is "relative to who the planner is" (Opus low is reviewed by Opus medium, "Fable Lowe can be the reviewer of Opus Medium", Fable by Fable medium); "Project sets its strategic planning setting based on the overall complexity of the project ... just for like intake of initial ideas. Those ideas could end up being very simple and then it it goes to a lower setting."
- The owner's "Yes" (2026-12-07) was to revising both items to this design.
- Still the planner's reading, not the owner's exact words: that simple work ends with a report and no acceptance ask; that "strong planner" names a stronger setting than "normal planner".

## Research relied on
Entry 18 (note): the three factors and what our own record showed, as before. Entry 19 and the report drafted with this intent (the surfaces): the review level is read in about 30 places, and moving the review before the owner's approval would rework about 14 guards and need a branch before the owner's yes; that cost against a small gain is why approval stays first.

## Capabilities and overlaps
- proportion (new, purpose reworded for the factor's new name): how much process a piece of work gets. It holds the factors, when they are rated, and what they decide; it leaves out what each step is.
- authority R4 (changed): direct work becomes the simple path.
- review R1, R2, R4 (changed), R3 (removed): what a review reads and judges stays in review; how hard is no longer chosen there.
- research R3 (changed): what research always covers stays in research; how far beyond is decided in proportion and only named here.
- owner-approvals R1, R8 (changed): what an ask shows, and where the owner is asked. R4 is no longer changed.
- completion R1 (changed): what lets a change reach the default branch.
- model-selection (added): which profile a role runs on.
- Overlaps: as before. New follow-up kept apart: a wanted item as the first section of its plan for all work.

## Why these items
- `work-is-rated`: the ratings and the steps they decide are one outcome; ratings that decided nothing would not be worth accepting alone.
- `profiles-follow-the-ratings`: which model does the work is a separate outcome the owner can accept or leave on its own, built after the first.

## What comes next
Plan `work-is-rated` first, alone. With approval kept before review it is much smaller than first thought: the ratings replace the review level, and the simple path is added. `profiles-follow-the-ratings` depends on it; plan it as its own change once the first is merged.

## Follow-ups read
As at the first approval. Added since: a-wanted-item-is-the-first-section-of-it-20261207 (left: the rest of what the simple path starts) and a-change-s-workspace-is-made-at-its-firs-20261207 (left, for execution).


---

entry: 12
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-07
session: 01a24ee6-9b4a-7048-a281-1d091c70d1a8
authority: First look is an educated guess based on the human intent and the context of the repo and history and follow Ups. The userntitnent is often highly surmisable. Appprve
base: fd81684ec
summary: One scenario of work-is-rated reworded on the owner's word: the first look is an educated guess from the owner's intent and the repository, its history and its follow-ups.
concerns: work-is-rated (proportion, authority, review, research, owner-approvals, completion)
checked: 2026-12-07T05:20:54.884Z
recorded: 2026-12-07T05:23:27.517Z

## Approved
- item work-is-rated

## Shown to the owner
### Item 1 of 1: The process a piece of work gets follows three ratings

- Capability: proportion (existing), authority (existing), review (existing), research (existing), owner-approvals (existing), completion (existing)
- Depends on: nothing

**Contributes to**

- proportion: gives the kit its one way of rating work and says what the ratings decide.
- authority: direct work becomes the simple path inside the kit, so all directed work is rated and recorded.
- review: a plan is reviewed because of its ratings, not at a level chosen apart; simple work has no plan review.
- research: the repository and the project's own evidence are always covered in full; anything beyond follows the ratings.
- owner-approvals: the ask shows the ratings and what follows from them; simple work is asked once.
- completion: simple work is merged on the yes to its one ask and ends with a report.
- Objective: Cost and the owner's time: simple work carries no step that finds nothing. Outcome: care goes where a mistake, or a missed gain, would cost most.

**Why**

Work today is either "governed", carrying every stop and review even when little is at stake, or "direct", which leaves no record and runs out of the owner's sight. Which of the two a piece of work gets is decided by habit, and how hard it is reviewed and researched by a separate guess each time.

**What changes**

- Every piece of work is rated low, middle or high for risk (can it be undone, would we know at once, how much the project's objectives stand to gain or lose), openness (how many workable answers the problem allows, as you bring it) and reach (how many parts in use it touches that depend on each other). A requirement change is rated like any other work.
- The ratings are an educated first guess when planning begins, from your intent and what the repository, its history and its follow-ups show, and firm at the ask, which shows them with their reasons and what follows from them. After your yes the agent may raise one and tells you; only you lower one.
- Work that is low on risk and openness, and low or middle on reach, takes the simple path: one ask, no plan review, a check of the result, and a report at the end. Its plan opens with what is wanted, including the exact text of any requirement it changes, then the parts affected and the tasks. This replaces direct work, and it leaves a record.
- All other work goes as today: you approve what is wanted and the plan, a fresh reviewer then reviews the plan, and you accept the change at the end. On an open problem the reviewer is also asked whether a better way exists.
- The affected parts of the repository are always found and listed, and the evidence the project already holds (logs, measurements, check results) is always read. Outside sources and new experiments are used only when both openness and risk are middle or high. The agent is shown only the steps and record sections that the ratings call for.

**You will see**

- Every ask shows three ratings with a line of reason each, and what follows after your yes: the path, whether the plan is reviewed, and how the result is checked.
- A simple piece of work goes from your one yes to a report, with its worker visible and its cost counted, and no plan review or acceptance ask in between.
- The card and the record drafts an agent is given for simple work are visibly shorter than those for other work.

**Not included**

- Which model each role runs on: the item `profiles-follow-the-ratings`.
- Moving the plan's review before your approval: you approve first, as today.
- Wanted items folded into plans for work beyond the simple path: kept as a follow-up.
- A yes for particular risky actions (deleting, publishing, writing into another project, host actions): kept as the follow-up on risky effects.
- Work whose result a person reads or uses, and its proof: kept as a follow-up.
- The strategy layer and the self-improvement loop.

### If you say yes

- The wanted item is recorded: item 1, The process a piece of work gets follows three ratings (work-is-rated).

Recommended next step: The plan `levels` for `work-is-rated`, whose meaning the owner approved in the same answer; `profiles-follow-the-ratings` after it, as its own change.
## How it was worked out
One scenario of the item `work-is-rated` is reworded on the owner's word, given with their approval of the plan's meaning (2026-12-07): "First look is an educated guess based on the human intent and the context of the repo and history and follow Ups. The userntitnent is often highly surmisable." The scenario "The first look" said the work is rated "from the request alone"; it now says from the owner's intent, as far as it can be surmised, and from what the repository, its history and its follow-ups show. The matching bullet under What changes is reworded the same way. Nothing else in the item changes.

## Research relied on
none needed: a rewording the owner dictated; entries 18 and 20 stand as before.

## Capabilities and overlaps
Unchanged: the scenario stays in proportion, in the requirement "A rating follows the facts". No overlap found.

## Why these items
Unchanged: `work-is-rated` is the one item changed, by one scenario.

## What comes next
The plan `levels` for `work-is-rated`, whose meaning the owner approved in the same answer; `profiles-follow-the-ratings` after it, as its own change.

## Follow-ups read
As at the last approval; added since: when-the-session-that-takes-in-a-request-20261207 (left, for planning).


---

entry: 13
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: Yes - agree w skipping second fresh review. [then, to the one-engine change put as option A, and adding:] And the policy Shoud live in a doc .. the decisions and rationale for how work is rated and what it means for govnernave . A
base: 7f9e67dfd
summary: The item work-is-rated and the purpose of completion revised after the plan review: every piece of work has an item, which may change no requirement; operational and read-only work need no plan; the simple ask shows why the work is the least that does it; the first ask shows the first-look ratings.
concerns: work-is-rated (proportion, authority, review, research, owner-approvals, planning, completion); purpose completion
checked: 2026-12-07T12:28:58.434Z
recorded: 2026-12-07T12:29:07.864Z

## Approved
- purpose completion
- item work-is-rated

## Shown to the owner
### Item 1 of 1: The process a piece of work gets follows three ratings

- Capability: proportion (existing), authority (existing), review (existing), research (existing), owner-approvals (existing), planning (existing), completion (existing)
- Depends on: nothing

**Contributes to**

- proportion: gives the kit its one way of rating work and says what the ratings decide.
- authority: direct work becomes the simple path inside the kit, so all directed work is rated and recorded.
- review: a plan is reviewed because of its ratings, not at a level chosen apart; simple work has no plan review.
- research: the repository and the project's own evidence are always covered in full; anything beyond follows the ratings.
- owner-approvals: the ask shows the ratings and what follows from them; simple work is asked once.
- completion: simple work is merged on the yes to its one ask and ends with a report.
- planning: an item may change no requirement, so every piece of work has an item.
- Objective: Cost and the owner's time: simple work carries no step that finds nothing. Outcome: care goes where a mistake, or a missed gain, would cost most.

**Why**

Work today is either "governed", carrying every stop and review even when little is at stake, or "direct", which leaves no record and runs out of the owner's sight. Which of the two a piece of work gets is decided by habit, and how hard it is reviewed and researched by a separate guess each time.

**What changes**

- Every piece of work is rated low, middle or high for risk (can it be undone, would we know at once, how much the project's objectives stand to gain or lose), openness (how many workable answers the problem allows, as you bring it) and reach (how many parts in use it touches that depend on each other). A requirement change is rated like any other work.
- The ratings are an educated first guess when planning begins, from your intent and what the repository, its history and its follow-ups show, and firm at the ask, which shows them with their reasons and what follows from them. After your yes the agent may raise one and tells you; only you lower one.
- Work that is low on risk and openness, and low or middle on reach, takes the simple path: one ask, no plan review, a check of the result, and a report at the end. Its ask shows the item (what is wanted, the exact text of any requirement it changes, and why this is the least that does it), the parts affected and the tasks. This replaces direct work, and it leaves a record. Every piece of work has an item, on either path; an item may change no requirement.
- Operational work, which uses what the project can already do (cutting a release, moving a project), and read-only work, which reads, analyses or answers and changes nothing, need no plan.
- All other work goes as today: you approve what is wanted and the plan, a fresh reviewer then reviews the plan, and you accept the change at the end. On an open problem the reviewer is also asked whether a better way exists.
- The affected parts of the repository are always found and listed, and the evidence the project already holds (logs, measurements, check results) is always read. Outside sources and new experiments are used only when both openness and risk are middle or high. The agent is shown only the steps and record sections that the ratings call for.

**You will see**

- Every ask shows three ratings with a line of reason each, and what follows after your yes: the path, whether the plan is reviewed, and how the result is checked.
- A simple piece of work goes from your one yes to a report, with its worker visible and its cost counted, and no plan review or acceptance ask in between.
- The card and the record drafts an agent is given for simple work are visibly shorter than those for other work.

**Not included**

- Which model each role runs on: the item `profiles-follow-the-ratings`.
- Moving the plan's review before your approval: you approve first, as today.
- Wanted items folded into plans, as the first section of the plan: kept as a follow-up. Every piece of work has an item and a plan.
- A yes for particular risky actions (deleting, publishing, writing into another project, host actions): kept as the follow-up on risky effects.
- Work whose result a person reads or uses, and its proof: kept as a follow-up.
- The strategy layer and the self-improvement loop.

### If you say yes

- The wanted item is recorded: item 1, The process a piece of work gets follows three ratings (work-is-rated).

Recommended next step: The plan `levels` for `work-is-rated`, with its revised meaning put to the owner in the same ask; `profiles-follow-the-ratings` after it, as its own change. No release of the kit between the two.
## How it was worked out
The plan review of `levels` (plan-ledger entry 2) returned 16 open findings; seven touch the purpose, the item or the meaning. The planner put eight recommendations to the owner, who answered "Approve all" (2026-12-07). The planner then proposed to replace the first two (a plan with no item for larger work; an item rated simple) by one rule: every piece of work has an item, on both paths, and an item may hold no requirement change. The owner asked whether plans and items eventually merge (yes: kept as a follow-up) and answered "Yes ." What the revision holds:
- every piece of work that changes the project has an item; an item may change no requirement (planning, "A wanted item is one outcome", one scenario added);
- the path follows the ratings alone; on the simple path the one ask shows the item, the parts affected and the tasks;
- the item holds one line on why it is the least that does what is wanted, shown in the ask;
- when simple work changes a requirement, the check of the delivery judges whether each scenario is shown by evidence (completion, "The owner accepts what they can observe");
- the purpose of completion is reworded as the owner approved: "until the owner has accepted it, or, for simple work, approved it beforehand and its check has passed";
- operational work and read-only work, in the owner's terms, are done on the owner's word with no item and no plan (authority, R4 renamed "Work that changes the project goes through the kit");
- the ask about what is wanted shows the first-look ratings in one line;
- the owner naming the simple path is recorded as the reason for the path and leaves the ratings as rated;
- the simple ask says that a yes also merges and publishes as the project's policy says.
Ruled out by the owner earlier and unchanged: named levels, review before approval, a budget stop.

## Research relied on
- 18: three factors and the simple path; unchanged.
- 20: the repository surfaces; it showed that an item must hold a requirement block (the item check), which this revision changes.
No new research: the revision answers the review's findings, each with its evidence in the plan-ledger entry 2.

## Capabilities and overlaps
Existing capabilities only. The new scenario "An item that changes no requirement" belongs to planning, whose purpose covers the wanted items. "Simple work that changes a requirement" belongs to completion, whose requirement on acceptance says who judges the scenarios. Operational and read-only work belong to authority, which says what goes through the kit. The first-look line and the simple ask's last line belong to owner-approvals. Overlap: the follow-up `a-wanted-item-is-the-first-section-of-it-20261207` (items folded into plans) is kept apart; this revision is a step toward it and does not merge the two records.

## Why these items
Unchanged: `work-is-rated` is one outcome, the single scheme by which work is rated and the ratings decide the steps. The revision adds no item.

## What comes next
The plan `levels` for `work-is-rated`, with its revised meaning put to the owner in the same ask; `profiles-follow-the-ratings` after it, as its own change. No release of the kit between the two.

## Follow-ups read
As at the last approval. For planning, now among the item's capabilities: a-wanted-item-is-the-first-section-of-it-20261207 (left: this item is a step toward it), a-plan-s-scenario-table-needs-a-row-for-20261207 (left), the-planner-is-shown-for-each-file-a-tas-20261207 (left), when-the-session-that-takes-in-a-request-20261207 (left), work-whose-result-a-person-reads-or-uses-20261206 (left), show-the-wanted-items-as-one-dependency-20261205 (left), a-follow-up-filed-from-a-project-the-lis-20261206 (not applicable). For owner-approvals: count-how-often-a-plan-review-sends-an-a-20261207 (left). For completion: completion-s-not-accepted-route-refuses-20261206 (not applicable).

---

entry: 14
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: approve.
base: fb10024f2
summary: Wanted: risky actions named one by one for the owner's yes, and approved work that can be held
concerns: risky-actions-need-a-yes (authority, owner-approvals)
checked: 2026-12-07T19:16:33.519Z
recorded: 2026-12-07T19:17:11.594Z

## Approved
- item risky-actions-need-a-yes

## Shown to the owner
First look (a first guess): risk high, openness high, reach high.

### Item 1 of 1: Risky actions are named for a yes, and approved work can wait

- Capability: authority (existing), owner-approvals (existing)
- Depends on: nothing

**Contributes to**

- authority: the actions an agent may never take without the owner's words are listed, and one not approved stops the work.
- owner-approvals: the plan ask names each such action and ends with one recommended choice, and the owner can approve a plan and hold it.
- Objective: Outcome and Owner's time: the agent does only what the owner approved, and the owner need not watch the work to catch a risky step.

**Why**

Today an approved plan can delete, publish, write into another project or act on a Windows host with nothing naming it for the owner, and a yes always starts the build at once. dagster-etl, which touches production data and Windows hosts, waits for this before it moves to govkit.

**What changes**

- A fixed list of actions always needs the owner's yes, whatever the ratings: deleting or overwriting anything outside the change's own branch (changing live or production data included); writing into another project; pushing or publishing; installing software; any action on a Windows host; changing production systems or tools that other people use. A project may add to it, never remove from it.
- Every plan ask, simple work included, names each such action the work needs, one line each with what, where and why, or says there are none; the owner's yes covers those and nothing else.
- An action on the list that the approval does not name stops the work before it is taken, and the owner is asked about that one action alone.
- The plan ask ends with one recommended choice, approve and begin, that a yes follows, then the others: approve and hold, revise, withdraw.
- Held work is planned and reviewed and then waits; nothing is built until the owner says to go ahead.

**You will see**

- A plan ask with its numbered actions block and its closing choice, as in the sample approved on 7 December.
- Work stopped before an action on the list that the plan did not name, with an ask about that one action.
- Work you approved and held waiting, shown as held, and starting when you say to go ahead.

**Not included**

- Stopping the agent technically (a sandbox or blocking commands): the list is enforced by the plan, the ask, the worker's instructions and the review, as every other rule of the kit is.
- The host's Windows approval prompt that does not recognise govkit changes: its own follow-up.
- The merge and push the kit already does under the project's publishing setting: that setting stays the owner's standing yes.
- Which model each role runs on: the item `profiles-follow-the-ratings`.

### If you say yes

- The wanted item is recorded: item 1, Risky actions are named for a yes, and approved work can wait (risky-actions-need-a-yes).

Recommended next step: Plan this item now in the same session ("approve and plan now"): dagster-etl's move waits on it. It depends on nothing; `profiles-follow-the-ratings` is planned elsewhere and will move main once.
## How it was worked out
The request, from the owner's earlier words: "Other stops are certain mutations and host actions" (2026-12-06 22:59); "really risky work the agent may stop and identify certain risks" (23:45); the follow-up on risky effects and approve-but-hold, kept with "Yes to both".
Settled in this conversation (2026-12-07):
- The list. The planner proposed the five shown candidates plus "changing live or production data". The owner: "chaing live or production data is under the category of dleeting/overwriting outside the branch. Changing production systems or tools that other users use." So the sixth line is changing production systems or tools that other people use, and live data sits under deleting or overwriting. A project adds, never removes; the kit's merge and push under the publishing setting is not on the list (proposed, not corrected).
- Where the actions appear: their own numbered block before "If you say yes"; a later unapproved action is a new stop. The owner: "aciton list is fine."
- Simple work may carry listed actions in its one ask, the report listing those taken. The owner: "simple work yes".
- Hold. The planner first proposed a "yes, hold" line, then, when asked why, a hold on the owner's word with no line in the ask. The owner: "hold can be offered as an option (do you approve the plan and begin execution now? (recommmendeD). other options: appovea nd hold, withdraw, etc.. helpful to have one recommended path that i can follow witha  yes and then the other options listed."
- The sample plan ask with its actions block and closing choice was shown; the owner chose "A" (draft the item from it).

## Research relied on
- #21: the old kit's effect envelope and "plan only" hold, govkit's lack of both, and outside practice (a fixed always-ask list a project adds to; apply only what was approved; a gate apart from the plan) shaped the list, the later stop and the hold after review.

## Capabilities and overlaps
- authority (existing): its purpose is what the agent may do without asking; the list of actions that always need a yes, the later stop and the check of what was done are about that.
- owner-approvals (existing): what the ask shows and its closing choice change R1; the extra stop changes R8's sentence only, naming the authority requirement rather than restating it; holding approved work is how the owner's approval is given, so it is added here.
- Overlap with `profiles-follow-the-ratings` (open in another session, model-selection): kept apart; this item touches no model choice.
- Overlap with the follow-up on the host's Windows approval prompt (distribution): kept apart, as its own follow-up.

## Why these items
One item: the list, the ask that names its actions and the hold are one change to what the owner approves and when work may go on; the owner wants both before dagster-etl moves, and the hold rides on the same closing choice, so neither is useful delivered alone.

## What comes next
Plan this item now in the same session ("approve and plan now"): dagster-etl's move waits on it. It depends on nothing; `profiles-follow-the-ratings` is planned elsewhere and will move main once.

## Follow-ups read
- two-things-the-old-kit-showed-the-owner-20261204: taken up by risky-actions-need-a-yes.
- windows-change-approval-does-not-recogni-20261207: left (distribution, the host's prompt).
- the-one-ask-for-simple-work-is-long-for-20261207: left; this item adds a block to that ask, which the plan keeps to one line when there are no actions.
- what-the-agent-says-to-the-owner-at-the-20261207, count-how-often-a-plan-review-sends-an-a-20261207, a-change-to-the-constitution-that-the-re-20261205: left, not touched by this item.

---

entry: 15
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-07
session: 01a251a3-e522-769a-8c3d-d91576811339
authority: approve. [to: the item and plan shown above, with the two changed scenarios, the strong planner at Opus medium, this repository's intake at Fable 5.2 low, and the Haiku against Sonnet comparison] (given at govkit open on 2026-12-07; the recorded yes was lost by a restart of planning, and the owner said to reuse these words: "yes to both. this is a series defect.")
base: fb10024f2
summary: Two scenarios of the item on profiles are changed: a stronger session offers the cheaper planner at its next ask, and a fresh check of a delivery is at least on the strong planner.
concerns: profiles-follow-the-ratings (model-selection)
checked: 2026-12-07T19:24:05.534Z
recorded: 2026-12-07T19:24:11.694Z

## Approved
- item profiles-follow-the-ratings

## Shown to the owner
### Item 1 of 1: Each role runs on a profile the ratings pick

- Capability: model-selection (existing)
- Depends on: work-is-rated

**Contributes to**

- model-selection: the model a role runs on follows the work's ratings, through profiles the owner sets.
- Objective: Cost: each piece of work is planned, reviewed and carried out on the cheapest profile that is safe for it. Outcome: the strongest profiles go to the work whose ratings call for them.

**Why**

Each role runs on one model whatever the work: an obvious fix and a rewrite of the rules get the same planner and the same reviewer. Most direct work was planned on the strongest model, though by its ratings only a quarter of it needed that.

**What changes**

- The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model and an effort that you set for the host or for a project; the kit ships defaults.
- Each project sets the profile that takes in new requests, by how complex the project is. This repository sets an architect; the kit's default is the strong planner.
- Intake gives the first-look ratings, and the work then goes to the planner they call for, picked from openness and reach: the normal planner for the simplest work, the strong architect when both are high, the strong planner in between. An executor never plans. One planner writes what is wanted and the plan; when the ratings call for the intake's own profile, the same session carries on.
- A plan is reviewed one step above its planner, in a fresh session: the strong planner reviews the normal planner's plan, the normal architect the strong planner's, and the strong architect an architect's.
- The delivery is checked on the planner's profile; a fresh session that checks it is at least on the strong planner. Each task runs on the executor, on the cheap executor when the plan marks it as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name another profile for a task, with its reason. A model you name yourself still wins over every pick.

**You will see**

- Asking which models a change uses names each role's profile, its model and what picked it.
- A session that is on a weaker profile than the ratings call for is told so and stops to ask you; one on a stronger profile is told that the work can go to a cheaper planner, goes on, and offers you the cheaper planner at its next ask.

**Not included**

- Risk picking the planner: risk decides how the plan and the result are checked, not who writes the plan.
- A separate writer for what is wanted and for the plan.
- Profiles for work a person reads or uses, such as documentation and interfaces: stronger models, models that can see, and a person's review of mock-ups or drafts are kept as a follow-up.
- Any change to how you choose a model for a host, a project, a change or one hand-over.

### If you say yes

- The wanted item is recorded: item 1, Each role runs on a profile the ratings pick (profiles-follow-the-ratings).

Recommended next step: Build this item now, by the plan `profiles`. It depends on `work-is-rated`, which is delivered. Session orchestration comes next, as the owner said.
## How it was worked out
The item was approved earlier today. While its plan was put to the owner, the owner said of a session stronger than needed: "when a profile stronger than needeed is selected, at the next normal governed stop teh agent should stop and suggest the lower model is selected or dispatched to continue... along with whatever other approval it is asking for." The scenario "A session on a stronger profile" is changed to say so. The owner also asked whether outside research should check the principles, and said "openness is high because the criteria themeslves are extremly undefined"; a research worker then read the evidence (entry 22). It contradicts one cell: a fresh check of a delivery at low effort. The scenario "The check of the delivery" is changed so that a fresh session for it is never weaker than the strong planner. The owner ruled out a project setting for the lowest planner: "no we dont need to name a lowest model for planning just the intake model. the palnning model is asigned bsaed on therating."

## Research relied on
Entry 22: a reviewer on Opus at low effort accepted two in three wrong patches, and nearly all of the gain came from low to medium, so a fresh check of a delivery is not left on the normal planner. Entry 18: the same step on our own replay of a plan review.

## Capabilities and overlaps
Both scenarios stay in the requirement "The ratings pick each role's profile" of the existing capability model-selection: each says which model a role runs on. No new capability. Overlap: the new follow-up on session orchestration will build on the hand-on of planning; kept apart, since this item only says that the offer is made and that the work can be handed on.

## Why these items
One item, unchanged in what it is for: each role runs on the profile the ratings pick. The two changed scenarios are part of that one outcome.

## What comes next
Build this item now, by the plan `profiles`. It depends on `work-is-rated`, which is delivered. Session orchestration comes next, as the owner said.

## Follow-ups read
- the-live-check-has-no-fixed-default-mode-20261206: left. The live check stays a role with its own model, outside the profiles.
- a-relative-xdg-config-home-is-silently-i-20261206: left. It concerns which host file is read, not what picks a model.
- a-model-named-for-one-hand-over-is-recor-20261206: left. How a hand-over's own model is recorded is not changed.

---

entry: 16
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: yes [to: approve the item and plan shown before, with the changes described: changing the session's model offered first, no plan review at low effort, the changed model-selection requirement, the exception to the ownership rule, where a session stands, the answer holding for the profile called for, and the planner's own fixes; a fresh review on Fable 5.2 medium follows]
base: c026880d9
summary: The item is revised after the plan review: no plan review at low effort, a changed requirement on the owner's choice, where a session stands, and changing the session's model first
concerns: profiles-follow-the-ratings (model-selection)
checked: 2026-12-07T19:38:57.924Z
recorded: 2026-12-07T19:39:58.372Z

## Approved
- item profiles-follow-the-ratings

## Shown to the owner
### Item 1 of 1: Each role runs on a profile the ratings pick

- Capability: model-selection (existing)
- Depends on: work-is-rated

**Contributes to**

- model-selection: the model a role runs on follows the work's ratings, through profiles the owner sets.
- Objective: Cost: each piece of work is planned, reviewed and carried out on the cheapest profile that is safe for it. Outcome: the strongest profiles go to the work whose ratings call for them.

**Why**

Each role runs on one model whatever the work: an obvious fix and a rewrite of the rules get the same planner and the same reviewer. Most direct work was planned on the strongest model, though by its ratings only a quarter of it needed that.

**What changes**

- The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model and an effort that you set for the host or for a project; the kit ships defaults.
- Each project sets the profile that takes in new requests, by how complex the project is. This repository sets an architect; the kit's default is the strong planner.
- Intake gives the first-look ratings, and the work then goes to the planner they call for, picked from openness and reach: the normal planner for the simplest work, the strong architect when both are high, the strong planner in between. An executor never plans. One planner writes what is wanted and the plan; when the ratings call for the intake's own profile, the same session carries on.
- A plan is reviewed in a fresh session that is never at low effort by default: the strong planner reviews the normal planner's plan, and the strong architect reviews every other plan. The normal architect takes in and plans work; it reviews nothing.
- The delivery is checked on the planner's profile; a fresh session that checks it is at least on the strong planner. Each task runs on the executor, on the cheap executor when the plan marks it as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name another profile for a task, with its reason. A model you name yourself still wins over every pick.
- The requirement that you choose each role's model now says what happens when you chose nothing: the role runs on the profile the ratings pick, and on the kit's default for the role only when the work has no ratings.
- The always-on rule that the session that starts planning owns the change to the end gets one exception: planning handed on with the kit's command, after which the new session owns the change.

**You will see**

- Asking which models a change uses names each role's profile, its model and what picked it.
- A session that is on a weaker profile than the ratings call for is told so and stops to ask you; one on a stronger profile is told that the work can go to a cheaper planner, goes on, and offers you the cheaper planner at its next ask. In both cases the first thing offered is to change the model of the session you are in, which the agent does itself where the host lets it, so nothing learned is lost.
- If a rating is raised after you answered, and the work then calls for a stronger profile than the one you answered for, you are asked again.

**Not included**

- Risk picking the planner: risk decides how the plan and the result are checked, not who writes the plan.
- A separate writer for what is wanted and for the plan.
- Profiles for work a person reads or uses, such as documentation and interfaces: stronger models, models that can see, and a person's review of mock-ups or drafts are kept as a follow-up.
- Any change to how you choose a model for a host, a project, a change or one hand-over: only what happens when you chose nothing changes.

### If you say yes

- The wanted item is recorded: item 1, Each role runs on a profile the ratings pick (profiles-follow-the-ratings).

Recommended next step: Build this item now, by the plan `profiles`, after a second review on the strong architect. It depends on `work-is-rated`, which is delivered. Session orchestration comes next, as the owner said.
## How it was worked out
The item was approved and its plan went to a fresh review, which sent it back with twelve findings. Four were put to the owner in one ask, with the fixes proposed: no plan review at low effort (a normal planner's plan reviewed by the strong planner, every other by the strong architect); the requirement on the owner's own choice and the always-on rule on who owns a change both changed to stay true; a session at a higher effort counted as at least its profile; and the owner's answer to a weaker session holding only for the profile called for when it was given. The owner answered "yes". The owner also chose to switch the planning session to Fable 5.2 at medium effort, and after seeing it done said: "VERY interesting that you are able to chnage the model mid session. that should be standard practice i had no idea this was even possible." The item now offers changing the session's model first, made by the agent itself where the host lets it.

## Research relied on
Entry 18: on our own replay of a plan review the reviewer's model found eight of eight known faults at medium effort and five at low, so no plan review runs at low effort. Entry 23: low effort is unsafe for a review that is the gate, and nothing shows that the effort set reaches the model, which the plan now checks first. Entry 24: a session's model and effort can be read from the launcher, which is how the kit says where a session stands.

## Capabilities and overlaps
The changed requirement (R1) and the added one both stay in the existing capability model-selection: each says which model a role runs on. R1 is changed only in what happens when the owner chose nothing. The always-on rule on who owns a change is a rule, not a requirement, and no requirement states it; the requirement that a worker returns to the planning session (execution R6) covers tasks, research and reviews and is untouched. Overlap: the follow-up on session orchestration builds on the hand-on of planning; kept apart, since this item only makes the hand-on possible. Two follow-ups are taken in: the one-way hand-on of planning, and a task's model named with the planner's own reason.

## Why these items
One item, unchanged in what it is for: each role runs on the profile the ratings pick. The changed scenarios, the two added ones and the changed requirement are all needed for that one outcome to be true and safe.

## What comes next
Build this item now, by the plan `profiles`, after a second review on the strong architect. It depends on `work-is-rated`, which is delivered. Session orchestration comes next, as the owner said.

## Follow-ups read
- when-the-session-that-takes-in-a-request-20261207: taken up by profiles-follow-the-ratings. Planning is handed on one way, with a brief, and the first session steps back.
- setting-a-model-for-one-task-takes-the-p-20261207: taken up by profiles-follow-the-ratings. A task's profile is named in the plan with the planner's reason.
- when-risk-is-rated-high-the-plan-s-revie-20261207: left. Only a normal planner's plan now has a reviewer below the strongest; whether high risk should lift it stays open.
- test-the-profile-rules-by-replaying-fini-20261207: left. The paired replay stays a later measurement.
- the-live-check-has-no-fixed-default-mode-20261206: left. The live check stays a role with its own model, outside the profiles.
- a-relative-xdg-config-home-is-silently-i-20261206: left. It concerns which host file is read, not what picks a model.
- a-model-named-for-one-hand-over-is-recor-20261206: left. How a hand-over's own model is recorded is not changed.

---

entry: 17
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: approve and begin.
base: 9a836be87
summary: This repository's settings name the normal architect as its intake profile
concerns: this-repository-takes-requests-in-on-the-normal-architect (model-selection)
checked: 2026-12-07T22:40:53.784Z
recorded: 2026-12-07T22:41:37.831Z

## Approved
- item this-repository-takes-requests-in-on-the-normal-architect

## Shown to the owner
First look (a first guess): risk low, openness low, reach low.

### Item 1 of 1: This repository takes requests in on the normal architect

- Capability: model-selection (existing)
- Depends on: profiles-follow-the-ratings

**Contributes to**

- model-selection: this repository names the profile that takes in its new requests, as the kit lets every project do.
- Objective: Outcome: requests in this repository are taken in and first rated on a profile fit for work on rules and requirements.

**Why**

This repository's work is mostly rules and requirements, yet a new request here is compared with the kit's default intake profile, the strong planner. The setting could not be part of the profiles change, because the kit that governed it did not yet know the setting.

**What changes**

- This repository's settings name the normal architect as the profile that takes in new requests.
- A session that starts planning here is told so, and where it stands against that profile.
- This repository's own rules say that the settings name the intake profile.

**You will see**

- Starting planning for a new request here names the normal architect as the profile this project takes requests in on.

**Not included**

- Any change to the kit, to the six profiles or to the rule that picks.
- Any change to this host's settings.

### If you say yes

- The wanted item is recorded: item 1, This repository takes requests in on the normal architect (this-repository-takes-requests-in-on-the-normal-architect).
## What it serves
model-selection: this repository names the profile that takes in its requests.
- when-risk-is-rated-high-the-plan-s-revie-20261207: left. It concerns the kit, not this repository's own setting.
- the-planning-card-does-not-say-which-id-20261207: left. It concerns the kit, not this repository's own setting.
- the-capability-table-in-govkit-design-md-20261207: left. It concerns the kit, not this repository's own setting.
- test-the-profile-rules-by-replaying-fini-20261207: left. It concerns the kit, not this repository's own setting.
- setting-a-model-for-one-task-takes-the-p-20261207: left. It concerns the kit, not this repository's own setting.
- planning-can-be-handed-on-only-from-insi-20261207: left. It concerns the kit, not this repository's own setting.
- paseo-inspect-json-keys-model-thinking-a-20261207: left. It concerns the kit, not this repository's own setting.
- govkit-models-and-the-session-reading-de-20261207: left. It concerns the kit, not this repository's own setting.
- after-the-first-look-two-outputs-still-n-20261207: left. It concerns the kit, not this repository's own setting.
- the-live-check-has-no-fixed-default-mode-20261206: left. It concerns the kit, not this repository's own setting.
- a-relative-xdg-config-home-is-silently-i-20261206: left. It concerns the kit, not this repository's own setting.
- a-model-named-for-one-hand-over-is-recor-20261206: left. It concerns the kit, not this repository's own setting.


---

entry: 18
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-07
session: 01a252d7-566e-703e-9dd1-8a58d1ad8e66
authority: Yes to all
base: e86f4b1b0
summary: Wanted: small faults in what cards, templates and commands print are fixed
concerns: card-faults (planning, records)
checked: 2026-12-07T23:33:59.200Z
recorded: 2026-12-07T23:38:48.287Z

## Approved
- item card-faults

## Shown to the owner
First look (a first guess): risk low, openness low, reach middle.

### Item 1 of 1: Small faults in what cards, templates and commands print are fixed

- Capability: planning (existing), records (existing)
- Depends on: nothing

**Contributes to**

- planning: the planning card, the plan template and the rating command say what is true and what to do next, so an agent on the simple path is not refused or misled.
- records: what the kit fills into an evidence entry and into the report of simple work is accepted as written and reads once.
- Objective: Cost: an agent spends fewer commands and retries on each change. Owner's time: fewer wrong readings for the owner to catch.

**Why**

Trial runs and log reviews found small faults in what the kit prints: a broken sentence on the planning card, lines that are noise or name a plan that does not exist, messages that leave out the next step, and two stale texts. Each cost an agent a wrong reading or extra commands.

**What changes**

- The planning card prints whole and in its place the instruction to put offered follow-ups to the owner at the first ask. A step that is due prints without its condition line, and the line naming the steps left out names the first look when no plan exists yet.
- For simple work the plan draft's task says it is done by a worker, and the template's guidance says simple work is never done in the planning session.
- The rating command says to start planning again when the first look makes the work simple.
- Naming an item that is drafted and not yet submitted is refused with the words that it must be submitted first.
- The summary the kit writes for a task's evidence holds no angle brackets, so it is not refused as unfilled; the report of simple work names each task once; this repository's rules no longer give a count of the capabilities.

**You will see**

- The planning card for a new request shows the follow-ups instruction as part of the ask of its first stop, and no step shows a condition line once the ratings are known.
- The report at the end of this change names each task once.

**Not included**

- Anchors for middle and high in the ratings rule, the meaning steps printing only after the change is open, and the purpose approval on a fresh install: each needs a decision of the owner's first, and stays an open follow-up.
- A check of a card step's options against its ask: the mismatch it named is already corrected, and such a check could only compare wording.
- The notice printed twelve times: the command prints it once for each run, on its normal output; the twelve were twelve runs.
- A word from the rating command that the ask must be checked again after a rating changes: it already says so.
- The reviewer line of the ratings rule, already rewritten by the profiles change; and the words "at any level" in the review requirement, which still hold for plans from before the ratings.

### If you say yes

- The wanted item is recorded: item 1, Small faults in what cards, templates and commands print are fixed (card-faults).
## What it serves
planning and records: what the planning card, the plan template and the commands print is true and says the next step.
Open follow-ups for planning:
- the-planning-card-s-also-at-this-stop-li-20261207, the-when-line-prints-under-a-step-on-the-20261207, the-card-line-not-due-for-this-work-left-20261207, on-the-simple-path-the-plan-draft-s-task-20261207, stale-texts-after-levels-the-where-here-20261207, two-small-faults-from-the-fourth-scratch-20261207, govkit-level-could-say-when-a-first-look-20261207: taken up by the item.
- a-govkit-level-change-by-the-owner-after-20261207: left; the rating command already says to check again, so the owner is asked to close it.
- a-way-for-a-scratch-project-to-be-given-20261207: left; it needs a decision of the owner's.
- when-the-session-that-takes-in-a-request-20261207, the-planner-is-shown-for-each-file-a-tas-20261207, the-plan-check-in-record-submit-record-c-20261207, make-the-record-check-s-rows-plangap-ana-20261207, a-wanted-item-is-the-first-section-of-it-20261207, a-planning-hand-over-can-open-with-a-ver-20261207, a-plan-s-scenario-table-needs-a-row-for-20261207, a-plan-has-no-command-to-add-or-revise-o-20261207, a-follow-up-can-be-merged-into-another-i-20261207, work-whose-result-a-person-reads-or-uses-20261206, a-follow-up-filed-from-a-project-the-lis-20261206, show-the-wanted-items-as-one-dependency-20261205: not applicable; each is other work, not a fault in a printed text.
Open follow-ups for records:
- the-agent-writes-a-placeholder-looking-s-20261207: taken up by the item.
- the-options-line-of-a-card-step-is-not-c-20261207: left; the mismatch it named is corrected and a check could only compare wording, so the owner is asked to close it.
- small-faults-in-what-the-commands-print-20261207: left; its first fault was not found in the kit (the notice prints once for each run), its other three are other work.
- the-guide-what-every-record-asks-has-no-20261207, the-cost-measure-gives-a-change-s-own-sh-20261207, govkit-trace-md-and-govkit-needs-md-are-20261207, govkit-docs-example-agent-run-md-still-s-20261207, case-tests-pin-prose-headings-of-rules-t-20261207, a-session-s-use-is-recorded-under-one-mo-20261207, follow-up-add-warns-about-similar-follow-20261206: not applicable; other work.
Left from other capabilities, named in the request: the-ratings-rule-gives-no-anchor-for-mid-20261207 and the-meaning-stage-steps-print-only-after-20261204; each needs a decision of the owner's.

---

entry: 19
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Appprbe
base: 9a836be87
summary: A new capability, sessions, and four wanted items: results that come back by themselves with finished sessions closed, scratch runs that leave nothing behind, one place and one owning session for each piece of work, and simple work approved by its item alone
concerns: sessions-run-themselves (sessions); work-has-one-place-and-owner (sessions, model-selection, owner-approvals, execution, research); scratch-runs-leave-nothing (sessions); simple-work-approved-by-its-item (owner-approvals, proportion, review); purpose sessions
checked: 2026-12-08T00:00:08.178Z
recorded: 2026-12-08T00:01:47.842Z

## Approved
- purpose sessions
- item sessions-run-themselves
- item work-has-one-place-and-owner
- item scratch-runs-leave-nothing
- item simple-work-approved-by-its-item

## Shown to the owner
First look (a first guess): risk middle, openness high, reach high.

### New capability: sessions

Which sessions exist for a piece of work, where each sits and what it is called, how work passes from one to another and comes back, and when each is closed.

### Item 1 of 4: A worker's result comes back by itself and its session is closed

- Capability: sessions (new)
- Depends on: nothing

**Contributes to**

- sessions: work passes to a worker and comes back without anyone waiting or prompting, and a finished session is closed.
- Objective: Owner's time: you can talk to the session that handed work on while the worker runs, and you never have to nudge it. Outcome: a result cannot be lost between a worker and the session that asked for it.

**Why**

Today the planner waits for each worker, so you wait too and see nothing, and every finished worker's session stays open: one change left about twenty. In the old kit, returns that depended on a session noticing a message came late or were missed.

**What changes**

- A session that hands work on says the worker's name and how long it should take, and is free at once; you can talk to it while the worker runs.
- When a worker stops for any reason, its result is taken into the records by a program, with no model in the loop, and the session that handed the work on is told and carries on by itself. The notice waits behind your conversation and never interrupts it, and it is repeated until that session has picked the result up.
- A result that cannot be delivered is kept and shown first by every kit command for that change.
- Where only one thing can follow a step, that step starts it: the plan's review, and a fresh review of the delivery when one is due. Tasks are still handed by the planner's own command.
- A finished worker's session is closed when its result is taken in; a failed one stays open so that you can see what went wrong. At acceptance or withdrawal everything the change started is closed.
- The kit reaches every host through one set of operations. A host that lacks one, such as sending a message to a session, keeps working as it does today.

**You will see**

- While a worker runs you can ask its planner a question and get an answer; when the worker ends the planner goes on without a word from you.
- In a change's workspace, at most the planner and the one worker that is out are open.
- Before you accept: counted live runs of a worker that crashes, one that is interrupted, a planner in conversation with you, a planner that is closed, and the host restarted.

**Not included**

- Several workers out for one change at the same time.
- Tasks started by a route without the planner's command.
- New adapters for other hosts; only the seam and a test that every adapter must pass.
- An inbox and an escalation ladder beyond "a blocked worker wakes the session that handed it the work".

### Item 2 of 4: A scratch run leaves nothing behind in the host's lists

- Capability: sessions (new)
- Depends on: item 1

**Contributes to**

- sessions: what the kit starts for a scratch run is hidden while it runs and gone when it ends.
- Objective: Owner's time: you clear nothing up by hand after a live check or a trial.

**Why**

Live checks, trials and replays start agents in throwaway folders, and the host makes a project and a workspace for each. After the recent changes you deleted more than ten by hand.

**What changes**

- The kit has one way to start a scratch session in a throwaway folder. It is hidden from the host's lists of sessions and workspaces while it runs.
- When the run ends, also when it fails, its sessions are closed and its project and workspace are removed; its log is kept with the change.
- The rules for live checks and the instructions a worker gets say to use this way, and never to start an agent in a new folder by hand.

**You will see**

- After a change with live checks, the host's lists of projects and workspaces hold nothing the checks made.
- The planner names a scratch run and says how to show it while it runs.

**Not included**

- Building the throwaway project itself with one command (the scratch-trial tool, an open follow-up).
- Removing what earlier runs left behind.

### Item 3 of 4: Every piece of work has one place and one owning session

- Capability: sessions (new), model-selection (existing), owner-approvals (existing), execution (existing), research (existing)
- Depends on: item 1

**Contributes to**

- sessions: each piece of work has one place and one session that owns it, named so that you can find it.
- model-selection: the planner of a change is started on the profile its ratings call for, in place of a session being asked to switch.
- owner-approvals: your yes to what is wanted is also the moment the work moves to its planner.
- execution: a change has its own folder from the moment its planner starts.
- research: a session that plans has the repository read by a research worker, within a set limit on what it reads itself.
- Objective: Owner's time: you know where to go for each piece of work and do not have to watch sessions to keep them apart. Cost: the session you talk to stays small, and the plan is written on the cheapest profile that is safe for it.

**Why**

Today a change's planner sits in the main workspace while its workers sit in the change's, and nothing says which session owns what. You have to look for where to go to steer a piece of work.

**What changes**

- A session in the project's main workspace is a main session, for any purpose. It is named `main`, then a keyword for its topic, which changes as the topic changes; while it scopes a change the kit sets the keyword to that change.
- A main session takes in a request, has a research worker gather the facts, and shows you the item: what is wanted. It does not write the plan.
- At your yes the work moves to one planner session, started by the kit in a workspace named for the change, on the profile the ratings call for: a cheaper one for simple work. That planner owns the change to its end, you hear from it there, and the main session writes nothing more for it.
- Only the smallest work, one bounded edit whose lines or files the request names, is done by the main session itself.
- Any session that plans reads only a small, set amount of the repository by itself (three files unless the project sets another number) and hands the rest to a research worker, unless the question needs judgment or is too small to be worth handing on. The first look is given without reading code.
- An item and its plan are no longer approved in one stop.
- Every session of a change sits in that change's workspace, named by its role and then the change.
- A host without workspaces or session names works as it does today.

**You will see**

- In Paseo: your main session in the main workspace, and for each change one workspace named for it that holds `planning · <change>` and its workers.
- After your yes to what is wanted, the main session says where the planner is and steps back.

**Not included**

- Deciding what to work on and in which order (the strategy capability); a main session is only where requests come in.
- An inbox of what waits for you, and escalation from a planner to a main session: kept as the open follow-up, for the strategy work.
- A limit on how many main sessions are open; two on the same topic carry the same name.
- Moving a running session between workspaces.
- A notice to the main session when a change is merged; you hear from the planner in the change's workspace.
- Counting what a session read before it handed research on.

### Item 4 of 4: Simple work is approved by its item alone

- Capability: owner-approvals (existing), proportion (existing), review (existing)
- Depends on: item 3

**Contributes to**

- owner-approvals: the one ask for simple work is the item, with everything a yes covers.
- proportion: simple work keeps one ask, and its tasks are written after it.
- review: the tasks of simple work are judged by the check of the delivery.
- Objective: Owner's time: a shorter ask that holds only what you decide. Cost: the plan of simple work is written by the cheaper planner, not by the session you talk to.

**Why**

For simple work you are shown the item and its plan in one ask. You need the item to know what you are deciding; the task list adds length to a decision that has no design choice left in it, and it is the reason a strong session writes a plan a cheaper one could write.

**What changes**

- For simple work you are asked once, on the item: what is wanted, why it is the least, the exact wording of any requirement it adds, changes or removes, the parts it affects, the three ratings and any action that needs your yes.
- The tasks are written after your yes by the change's planner and are not put to you.
- The planner stays within the parts you were shown: before it changes any other part, the work stops and you are asked.
- If writing the tasks shows a choice of design, or that the work is not simple, the rating is raised and the plan comes to you as for any other work.

**You will see**

- The ask for a small fix holds no task list.
- The report at the end names the tasks that were done.

**Not included**

- Any change to what is asked for work beyond the simple path.
- A review of the tasks of simple work before they are built: nobody sees them before the build, and the check of the delivery reads the result against the item and the tasks.

### If you say yes

- The wanted items are recorded, in this order: item 1, A worker's result comes back by itself and its session is closed (sessions-run-themselves); item 2, A scratch run leaves nothing behind in the host's lists (scratch-runs-leave-nothing); item 3, Every piece of work has one place and one owning session (work-has-one-place-and-owner); item 4, Simple work is approved by its item alone (simple-work-approved-by-its-item).
- New capability recorded: sessions.

Recommended next step: Plan all four items now, in one change named session-orchestration, built in this order: the return and closing first, then scratch runs, then places and owners, then the ask for simple work. One change, because they share the code that starts and closes sessions and one set of live trials, and four changes would ask you to approve and accept four times. work-has-one-place-and-owner and scratch-runs-leave-nothing each depend on sessions-run-themselves, which depends on nothing; simple-work-approved-by-its-item depends on work-has-one-place-and-owner. What the owner said matters most: a return that is mechanical and cannot be missed, proved by testing.
## How it was worked out
The request: the open follow-up on session orchestration, in the owner's words: "agree with doing session orchestration as a next follow on item."; "I don't like when you run a subagent but I am waiting the whole time and have no visibility."; "scratch sessions eg live checks should NOT clutter paseo as new workspaces. or if that is necessary they should be removed. after recent changes i had 10+ paseo projects/workspaces i had to manually delete."

Settled in conversation on 2026-12-07:
- Where a change's planner starts. Proposed: at the request, or at the first hand-over, or as today. The owner: "scoping the item(s) can happen in strategy. but once i give my yes to mvoe to planning it should shift to the planner."; "the moment i give a clear directon to work on a change it shuold move over. you decid e where that belongs."; and, relayed by the main session, "ideally the strategy session would dispatch a researcher to gather the info then present me the item or item/plan combo and upon my yes would either execute directly or start a planner to execute". Settled: the session that takes the request in writes what is wanted from a research worker's report; the move is at the owner's yes to what is wanted, or at once for an item already wanted. This changes two things approved with the change profiles: one planner writing both what is wanted and the plan, and carrying on in the same session after "approve and plan now".
- Simple work. First settled as staying with the session that took it in ("2) A"). Then changed by the owner: "I still want to delegate to a cheaper planner. Unless you can prove to me that it's not wasteful."; "For simple work, the item approval is enough. And maybe there is no need for a plan approval."; "The main session can dispatch the planner to the branch session, the workspace, and then I can receive its messages from there. We don't need to have a message returned to the main session."; "it should be, there should be no design decisions that need to be resolved following that."; "this is a a stronger pattern than saying, oh, combine the pro pro the plan and the item and one stop. Like it that just seems messy." On seeing the real ask of the change intake-setting with and without its task list, the owner chose to drop the task list and bind the planner to the parts shown ("A"). Settled: simple work is approved by its item alone and moves to a cheaper planner at that yes; only the smallest bounded edit stays with the main session; an item and its plan are no longer approved in one stop.
- Reading by the session that plans. The owner, relayed by the main session, on the follow-up about fact-finding: "I think that that rule is intended like if the planner already has read all the code, then of course don't do research, but that shouldn't be the case because it shouldn't be reading code usually on its own, right? it's like a very small amount." Settled: a set limit, three files unless the project sets another.
- The return: a program takes the result in and tells the handing session ("A sounds good but will need testing to avoid issues... ideally it should be a mechanical return that is impossible to miss or break and rqureing no reasonign."). The owner asked that the plan's reviewer "focus on this design and what proof is needed it works adn what alternatives exist that shuold also be considered".
- Escalation and an inbox are left out ("A - escalation would be to the strategy session i think. but we can address that later as part of the strategy layer.").
- Scratch sessions are covered ("5) A").
- Steps start the reviews that must follow them; tasks stay the planner's command ("please go with A").
- Sessions in the main workspace are for any purpose and are named main with a keyword ("or just call it \"main\" ... so it is clear it is for any purpose whatever."; "maybe it can generate a keyword to track it with that can be updated as we move through difeent topics?"; "a").
- One engine and one adapter per host: asked by the owner; taken as a requirement that every host is reached through the same operations, with no new adapters built.
Ruled out by the owner: the strategy capability itself (deciding what to work on) is planned later.

## Research relied on
- Entry 30 (report, answers questions 27 to 29). It shaped the intent in five ways: the host gives no proof that a message was read, so a return is only safe when a program takes the result in and the notice is repeated until the handing session's next command; a message to a busy session waits for the turn to end, and to an idle one starts a turn; an interrupted worker looks finished to the host, so the result file decides; closing a session keeps its log and it can be revived, so closing at once is safe; deleting a project leaves running agents behind, so sessions are closed first. It also showed the old kit lost a return that was delivered between two turns, and that nothing in the kit today waits, notifies or closes by itself.
- Entry 6 (report): a re-review can resume the earlier reviewer under Paseo; confirmed again by entry 30, so closing a reviewer does not prevent a second review.
- Entry 24 (note): a fresh session matters more for a review than a different model; unchanged by this intent.
Not tried in entry 30 and left to the plan's live proof: the host restarted, a person typing into the recipient's turn, a worker stopped at a permission question.

## Capabilities and overlaps
- sessions (new): which sessions exist, where and named what, how work passes between them and comes back, and when each is closed. It is a concern that holds at every stage (research, the reviews and the tasks all hand over), no existing purpose covers it, and its requirements share one vocabulary (session, workspace, hand-over, host). It leaves out which model a session runs on (model-selection) and what a worker returns (execution, "A worker returns its result and commits nothing", which stays where it is).
- model-selection (existing): the scenario "One planner" of "The ratings pick each role's profile" changes, because it says who writes what on which profile.
- owner-approvals (existing): in "Planning stops only where a decision is needed" the scenario "Approve and plan now" changes and "One small item" goes, because they say what follows the owner's yes; in "An approval is a plain summary" the scenario "Simple work to approve" changes, because it says what the ask holds.
- proportion (existing): the scenario "Simple work" of "The ratings decide which steps are done" changes, because it says what the simple path consists of.
- review (existing): the scenario "Tasks on the simple path" changes, because it said the owner sees the tasks.
- execution (existing): "A change's work is kept on its own branch" gains a scenario, because the planner's folder exists before the plan is approved.
- research (existing): one added requirement on how much of the repository a session that plans reads itself.
Overlaps:
- The open plan intake-setting (item this-repository-takes-requests-in-on-the-normal-architect) changes a setting of this repository and no requirement text these items change: kept apart; the boundary is that it sets which profile takes requests in, and these items say what that session does.
- wanted-items-compatible and project-defined-processes: none found.
- The strategy capability (follow-up a-capability-for-strategy-deciding-what-20261207): kept apart; a main session here is only where requests come in.

## Why these items
- sessions-run-themselves: the return, closing and the host operations. It is the part the owner cannot work around (waiting with no view, twenty open sessions) and everything else rests on it.
- work-has-one-place-and-owner: where sessions sit, what they are called and who owns a change. The owner could accept it on its own; it is apart because it changes who writes what is wanted, which the owner approved differently on the same day.
- scratch-runs-leave-nothing: scratch runs. It is apart because it concerns sessions outside any change's flow and can be accepted or refused without touching the other two.
- simple-work-approved-by-its-item: what the one ask for simple work holds. It is apart because it changes what the owner is shown, which they could accept or refuse while keeping the rest.
No two can be one: each is observed by different scenarios.

## What comes next
Plan all four items now, in one change named session-orchestration, built in this order: the return and closing first, then scratch runs, then places and owners, then the ask for simple work. One change, because they share the code that starts and closes sessions and one set of live trials, and four changes would ask you to approve and accept four times. work-has-one-place-and-owner and scratch-runs-leave-nothing each depend on sessions-run-themselves, which depends on nothing; simple-work-approved-by-its-item depends on work-has-one-place-and-owner. What the owner said matters most: a return that is mechanical and cannot be missed, proved by testing.

## Follow-ups read
- session-orchestration-one-strategy-sessi-20261207: taken up (all three items).
- scratch-sessions-live-checks-scratch-tri-20261207: taken up (scratch-runs-leave-nothing).
- when-the-session-that-takes-in-a-request-20261207: taken up (work-has-one-place-and-owner).
- a-planner-hands-fact-finding-to-the-chea-20261207: taken up (work-has-one-place-and-owner).
- the-one-ask-for-simple-work-is-long-for-20261207: left; the ask loses its task list, and what it says twice is not touched.
- an-escalation-ladder-and-an-inbox-where-20261207: left, by the owner's word; a blocked worker waking the session that handed it the work is covered.
- a-capability-for-strategy-deciding-what-20261207: left; planned later by the owner.
- the-scratch-trial-becomes-a-tool-one-com-20261207: left; only starting and removing a scratch session is taken here.
- hand-over-and-cost-recording-work-only-u-20261204: left; the one set of host operations makes another host an adapter, and none is built.
- planning-can-be-handed-on-only-from-insi-20261207, the-planning-card-does-not-say-which-id-20261207, a-worker-s-result-with-one-blank-line-to-20261207, a-session-s-use-is-recorded-under-one-mo-20261207, the-cost-measure-gives-a-change-s-own-sh-20261207, a-long-wait-for-the-owner-s-acceptance-e-20261204: left; each touches the hand-over and is read again when the plan is written.
- The other open follow-ups concern other capabilities: not applicable.


---

entry: 20
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Yes
base: 8bde219f4
summary: One scenario of the item sessions-run-themselves is corrected: held work still has its plan reviewed, as the requirement on held work already says
concerns: sessions-run-themselves (sessions)
checked: 2026-12-08T00:31:19.429Z
recorded: 2026-12-08T00:31:26.108Z

## Approved
- item sessions-run-themselves

## Shown to the owner
First look (a first guess): risk middle, openness high, reach high.

### Item 1 of 1: A worker's result comes back by itself and its session is closed

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: work passes to a worker and comes back without anyone waiting or prompting, and a finished session is closed.
- Objective: Owner's time: you can talk to the session that handed work on while the worker runs, and you never have to nudge it. Outcome: a result cannot be lost between a worker and the session that asked for it.

**Why**

Today the planner waits for each worker, so you wait too and see nothing, and every finished worker's session stays open: one change left about twenty. In the old kit, returns that depended on a session noticing a message came late or were missed.

**What changes**

- A session that hands work on says the worker's name and how long it should take, and is free at once; you can talk to it while the worker runs.
- When a worker stops for any reason, its result is taken into the records by a program, with no model in the loop, and the session that handed the work on is told and carries on by itself. The notice waits behind your conversation and never interrupts it, and it is repeated until that session has picked the result up.
- A result that cannot be delivered is kept and shown first by every kit command for that change.
- Where only one thing can follow a step, that step starts it: the plan's review, and a fresh review of the delivery when one is due. Tasks are still handed by the planner's own command.
- A finished worker's session is closed when its result is taken in; a failed one stays open so that you can see what went wrong. At acceptance or withdrawal everything the change started is closed.
- The kit reaches every host through one set of operations. A host that lacks one, such as sending a message to a session, keeps working as it does today.

**You will see**

- While a worker runs you can ask its planner a question and get an answer; when the worker ends the planner goes on without a word from you.
- In a change's workspace, at most the planner and the one worker that is out are open.
- Before you accept: counted live runs of a worker that crashes, one that is interrupted, a planner in conversation with you, a planner that is closed, and the host restarted.

**Not included**

- Several workers out for one change at the same time.
- Tasks started by a route without the planner's command.
- New adapters for other hosts; only the seam and a test that every adapter must pass.
- An inbox and an escalation ladder beyond "a blocked worker wakes the session that handed it the work".

### If you say yes

- The wanted item is recorded: item 1, A worker's result comes back by itself and its session is closed (sessions-run-themselves).

Recommended next step: Build sessions-run-themselves now, as the change session-orchestration. The other three items stay wanted and are planned after it is delivered: scratch-runs-leave-nothing and work-has-one-place-and-owner each depend on it, and simple-work-approved-by-its-item depends on work-has-one-place-and-owner. The owner said the return matters most.
## How it was worked out
The owner approved four items on 2026-12-08 ("Appprbe"). Writing the plan for the first, the planner found that one scenario it had written, "Held work: no step starts anything", contradicts the requirement "Approved work can be held" (owner-approvals), under which held work beyond the simple path still has its tasks written and its plan reviewed. The scenario is corrected to say that the plan's review is still started and nothing that builds is started. Nothing else in the item changes. The planner also found that the kit plans an item only when the items it depends on are delivered, so the four items cannot be one change as it had recommended; this change delivers the first item, and the other three stay wanted.

## Research relied on
none needed: the correction follows from the text of the requirement "Approved work can be held" in capabilities/owner-approvals.md; entry 30 stands for the item as before.

## Capabilities and overlaps
sessions (new, approved): unchanged. The corrected scenario stays in the requirement "A step starts the hand-over that must follow it"; it names what the owner-approvals requirement on held work already says and does not restate it. Overlaps: none found.

## Why these items
The same four items; only one scenario of sessions-run-themselves changes.

## What comes next
Build sessions-run-themselves now, as the change session-orchestration. The other three items stay wanted and are planned after it is delivered: scratch-runs-leave-nothing and work-has-one-place-and-owner each depend on it, and simple-work-approved-by-its-item depends on work-has-one-place-and-owner. The owner said the return matters most.

## Follow-ups read
As read at the first approval; nothing new bears on the correction.


---

entry: 21
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: Approve
base: 8bde219f4
summary: One item wanted: the move reads specs with divider lines and lets go of branches that hold nothing, changing the move requirement of distribution
concerns: move-helper-reads-dividers-and-empty-branches (distribution)
checked: 2026-12-08T03:35:49.946Z
recorded: 2026-12-08T03:35:58.586Z

## Approved
- item move-helper-reads-dividers-and-empty-branches

## Shown to the owner
First look (a first guess): risk high, openness middle, reach low.

### Item 1 of 1: The move reads specs with dividers and lets go of empty branches

- Capability: distribution (existing)
- Depends on: nothing

**Contributes to**

- distribution: the one-time move of a project from the old kit stops only for what the owner really has to decide, not for a divider line or a branch that holds nothing.
- Objective: Owner's time: the owner is not asked to repair specs or to approve deleting a branch when nothing is at stake; Outcome: a branch with real work is still never deleted.

**Why**

The move refuses a spec because of a `---` divider line between requirements, which stops five specs in dagster-etl. It also counts a branch that holds only a merge of the main branch as unfinished work, which stopped the move of adr-production with a message that names no way out.

**What changes**

- A `---` divider line standing on its own after a scenario no longer makes a spec unreadable. It is left out of the capability the move writes, and nothing else about the spec changes.
- Every other line the move cannot read today is still refused: requirement text inside a scenario, an `- **OR**` line, headings that are not requirements or scenarios.
- A branch counts as unfinished only when it holds work the main branch lacks. The test is a trial merge: if merging the branch into the main branch would change nothing, the branch holds nothing. Such a branch is treated like a merged one everywhere: not listed as in flight, deleted at the finish, its last commit given in the report so it can be made again.
- When the trial merge would change something, would conflict, or cannot be run, the branch counts as holding work and stays with the owner, as today.
- The refusal for a branch that holds work says how much it holds and names every way out: finish it under the old kit, park it with the owner's words, or delete it on the owner's yes if they say nothing in it is wanted.

**You will see**

- The survey of dagster-etl no longer lists dagster-cli-operations, dax-concurrent-extraction, dax-query-component and sync-parallelization as unreadable, and lists only the `- **OR**` line for file-resolver-sharepoint. The other three unreadable specs are listed as before.
- The survey of adr-production shows the branch `change/glossary-file-name-matching` as holding nothing the main branch lacks, and no longer as a change in flight.
- The survey of dagster-etl still shows its two branches with real work (report-only-ci, naming-valuation-dashboard-release) as unfinished.

**Not included**

- Any other unreadable line: requirement text inside a scenario, an `- **OR**` line, other headings. They stay refusals, for the owner to decide in the project.
- Other divider forms (`***`, `___`), and a `---` in the middle of a scenario's lines or of a requirement's text: none exists in the projects to move, and they are read as today.
- Any edit in dagster-etl or adr-production, and running their moves: this changes the helper only.
- The other open follow-ups about the move.

### If you say yes

- The wanted item is recorded: item 1, The move reads specs with dividers and lets go of empty branches (move-helper-reads-dividers-and-empty-branches).

Recommended next step: Build this item now: two moves wait on it (dagster-etl and adr-production). It depends on nothing, and nothing depends on it.
## How it was worked out
The owner approved ("Approve") this ask: "Teach the helper to skip `---` dividers, which clears five specs without touching the project. … plan the helper fix through the kit, together with the merge-only branch fault." Two faults of the move helper were named: a `---` divider inside a scenario makes a spec unreadable, and the open follow-up on a branch holding only a merge commit. The request ruled out the other unreadable lines and the move's other follow-ups. Proposed from the research and not yet discussed with the owner: the divider is skipped only where it stands alone after a scenario; a branch holds nothing when a trial merge would change nothing, which also frees squash-merged and rebased branches; a doubt counts as work; the refusal names three ways out. The research showed that skipping dividers clears four of the five specs, the fifth keeping one `- **OR**` line; the ask says so.

## Research relied on
- 36: the divider fault sits in one place and a skip there changes nothing written; four specs clear and file-resolver-sharepoint keeps one line; the trial merge is the only test tried that never called real work "nothing", and it frees exactly the adr-production branch in the two projects.

## Capabilities and overlaps
distribution, existing: its purpose names the one-time move from the old kit, and the move requirement (R5) is where what the move stops for is said; the three new scenarios state what the move does with a branch and a spec, which is that requirement's subject, and no other capability has the same WHEN. No new capability. Overlaps: none found with a wanted item; the open plan session-orchestration changes no file of the move.

## Why these items
One item: both faults stop a real move today, sit in the same helper and requirement, and are checked by the same surveys; apart they would be two rounds of the same files. It is one outcome: the move stops only for what the owner has to decide.

## What comes next
Build this item now: two moves wait on it (dagster-etl and adr-production). It depends on nothing, and nothing depends on it.

## Follow-ups read
- the-move-helper-treats-a-branch-holding-20261207: taken up by move-helper-reads-dividers-and-empty-branches.
- every other open follow-up for distribution (a-change-to-the-move-helper-landed-while-20261207, follow-ups-filed-by-the-move-are-labelle-20261207, the-move-s-survey-could-list-every-place-20261206, the-move-from-the-old-kit-carries-a-proj-20261206, finish-gives-no-account-of-what-it-alrea-20261206, when-the-fifth-project-has-moved-from-th-20261206, windows-change-approval-does-not-recogni-20261207, project-check-runs-without-installed-dep-20261207, a-project-updated-to-a-release-that-know-20261207, git-store-mjs-and-install-mjs-now-import-20261206, the-project-settings-reader-has-no-test-20261206, an-update-skips-a-project-whose-main-che-20261206): left; the owner said nothing else from the move's open follow-ups joins this change, and the rest are not about the move.

---

entry: 22
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Appprve
base: b32e5d2cf
summary: The item sessions-run-themselves is revised after the plan review and on the owner's direction: the host's own finish notice is the normal way back, a timed check by the handing session is the net, and the expected time comes from recorded times
concerns: sessions-run-themselves (sessions)
checked: 2026-12-08T03:34:21.546Z
recorded: 2026-12-08T03:37:15.356Z

## Approved
- item sessions-run-themselves

## Shown to the owner
### Item 1 of 1: A worker's result comes back by itself and its session is closed

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: work passes to a worker and comes back without anyone waiting or prompting, and a finished session is closed.
- Objective: Owner's time: you can talk to the session that handed work on while the worker runs, and you never have to nudge it. Outcome: a result cannot be lost between a worker and the session that asked for it.

**Why**

Today the planner waits for each worker, so you wait too and see nothing, and every finished worker's session stays open: one change left about twenty. The times a planner gives for a worker are guesses, often many times too long.

**What changes**

- A session that hands work on says the worker's name and how long it should take, and is free at once; you can talk to it while the worker runs. The time is taken from how long earlier workers of that kind really took.
- The normal way back is the host's own finish notice: when a worker finishes, fails or is stopped, the host tells the session that handed the work on, within seconds, and nothing is asked of the worker. That session then runs one command, which files the result, closes the worker's session and prints what the worker found.
- If no result has been filed when the expected time has passed, the host wakes the handing session and it checks the worker with the same command: a finished result is filed, a worker that stopped without one is recorded as failed, and for one still running the session sees how long it has run and its last lines, and either says when to check again or stops it. A next check is always set, and after a set number of checks the only choices left are to stop the worker or to tell you.
- A notice or a check that reaches a session while a question to you is open changes nothing in that question: the session files the result, asks nothing new and repeats its question.
- A session cannot record the end of a step while a worker it handed for that step is out.
- Where only one thing can follow a step, that step starts it: the plan's review, and a fresh review of the delivery when one is due. Tasks are still handed by the planner's own command.
- A finished worker's session is closed when its result is filed; a failed one stays open so that you can see what went wrong. At acceptance or withdrawal everything the change started is closed.
- The kit reaches every host through one set of operations. A host that lacks one, such as the finish notice, keeps working as it does today.

**You will see**

- While a worker runs you can ask its planner a question and get an answer; when the worker ends the planner goes on without a word from you.
- The time a planner gives you for a worker is close to what it takes.
- In a change's workspace a worker shows under the planner that started it, and at most the planner and the one worker that is out are open.
- Before you accept: counted live runs of a worker that finishes, one that crashes, one whose notice is lost, one that hangs, a planner in conversation with you, a planner with a question to you open, a planner that is closed, and the host restarted.

**Not included**

- Several workers out for one change at the same time.
- Tasks started by a route without the planner's command.
- New adapters for other hosts; only the seam and a test that every adapter must pass.
- An inbox and an escalation ladder beyond "a blocked worker wakes the session that handed it the work".

### If you say yes

- The wanted item is recorded: item 1, A worker's result comes back by itself and its session is closed (sessions-run-themselves).

Recommended next step: Build sessions-run-themselves as the change session-orchestration, with the revised plan. The other three items stay wanted.
## How it was worked out
The plan review of 2026-12-08 (plan ledger, entry 2) returned eleven findings on the first plan, which had a watcher program file each result. A revised plan was put to the owner, who directed otherwise: "the worker returns a message to the planner as the normal route . If that doesn't happen for whatever reason within a specific time period, then the planner should check on it . Also the estimated time should be realistic and based on evidence . Your estimates are normally 10x too long". He then asked for "an independent comparison and review of the original plan vs this version" (a fresh session compared four versions and favoured the message and the check, with holes to close), asked "Should we consider a different insfratruxutre for delegates sessions that must return ?", and on the proposal of a live trial of three ways said: "Proceed . I don't want to settle for awkward work around". The trial (research, question 2) showed that Paseo's own finish notice can be asked for by the kit and reaches the handing session within seconds of a worker finishing, failing or being stopped. Put to the owner as option A (the finish notice as the way back, Paseo's timer for a worker that overruns), he chose it: "A". The item now says that. From the comparison it takes: a next check is always set, waiting has an end, and how each result came back is recorded. Kept from the plan review: what a session does when told of a result with an ask open (finding 8), and no step recorded while a worker is out (finding 4).

## Research relied on
- The report on question 2: a plain program can start a Paseo session with the finish notice; the notice reached the handing session 1 to 2 seconds after the worker ended, in each of three kinds of end, also into a running turn; a closed handing session gets none. So the notice can be the normal way back and a timed check is still needed.
- Entry 34: Paseo's heartbeat starts a turn in an idle session on the minute, loses a firing that meets a running turn, ends when the session is closed and is kept in a file across a restart (the last read from its source). So the timed check can rest on it, and it must repeat.
- Entry 30: an interrupted worker looks finished to the host, so the result file decides.
- The ten hand-overs recorded on this change: workers were back within 2 to 20 minutes against estimates of 20 minutes to 2 hours, which is why the expected time is to be measured.

## Capabilities and overlaps
sessions (existing since the first approval): the requirement "A worker's result comes back without the owner acting" is rewritten with its scenarios, and two scenarios (the expected time, a step recorded while a worker is out) join "A hand-over does not hold the session that makes it", because they say what a session may do and tell the owner while a worker is out. No other capability changes. Overlaps: none found.

## Why these items
The same item; no item is added.

## What comes next
Build sessions-run-themselves as the change session-orchestration, with the revised plan. The other three items stay wanted.

## Follow-ups read
As read at the first approval. The follow-up the reviewer offered (the-live-check-standard-asks-that-a-live-20261208) is put to the owner with this ask.


---

entry: 23
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: Yes
base: 467f2aec0
summary: The item is revised after the plan review: a branch that holds nothing is renamed and kept, and the move's report asks the owner which to keep
concerns: move-helper-reads-dividers-and-empty-branches (distribution)
checked: 2026-12-08T03:43:01.152Z
recorded: 2026-12-08T03:45:43.418Z

## Approved
- item move-helper-reads-dividers-and-empty-branches

## Shown to the owner
### Item 1 of 1: The move reads specs with dividers and lets go of empty branches

- Capability: distribution (existing)
- Depends on: nothing

**Contributes to**

- distribution: the one-time move of a project from the old kit stops only for what the owner really has to decide, not for a divider line or a branch that holds nothing.
- Objective: Owner's time: the owner is not asked to repair specs or to settle a branch before the move when nothing is at stake; Outcome: no branch with commits is deleted without the owner's yes.

**Why**

The move refuses a spec because of a `---` divider line between requirements, which stops five specs in dagster-etl. It also counts a branch that holds only a merge of the main branch as unfinished work, which stopped the move of adr-production with a message that names no way out.

**What changes**

- A `---` divider line standing on its own after a scenario no longer makes a spec unreadable. It is left out of the capability the move writes, and nothing else about the spec changes.
- Every other line the move cannot read today is still refused: requirement text inside a scenario, an `- **OR**` line, headings that are not requirements or scenarios.
- A branch counts as unfinished only when it holds work the main branch lacks. The test is a trial merge: if merging the branch into the main branch would change nothing, the branch holds nothing. Such a branch is not listed as in flight and does not stop the move. It is renamed and kept like a branch with work, and after the move the report asks the owner which of these to keep; the rest are deleted on that yes.
- When the trial merge would change something, would conflict, or cannot be run, the branch counts as holding work and stays with the owner, as today.
- The refusal for a branch that holds work says how much it holds and names every way out: finish it under the old kit, park it with the owner's words, or delete it on the owner's yes if they say nothing in it is wanted.

**You will see**

- The survey of dagster-etl no longer lists dagster-cli-operations, dax-concurrent-extraction, dax-query-component and sync-parallelization as unreadable, and lists only the `- **OR**` line for file-resolver-sharepoint. The other three unreadable specs are listed as before.
- The survey of adr-production shows the branch `change/glossary-file-name-matching` as holding nothing the main branch lacks, and no longer as a change in flight.
- The survey of dagster-etl still shows its two branches with real work (report-only-ci, naming-valuation-dashboard-release) as unfinished.

**Not included**

- Any other unreadable line: requirement text inside a scenario, an `- **OR**` line, other headings. They stay refusals, for the owner to decide in the project.
- Other divider forms (`***`, `___`), and a `---` in the middle of a scenario's lines or of a requirement's text: none exists in the projects to move, and they are read as today.
- Any edit in dagster-etl or adr-production, and running their moves: this changes the helper only.
- The other open follow-ups about the move.

### If you say yes

- The wanted item is recorded: item 1, The move reads specs with dividers and lets go of empty branches (move-helper-reads-dividers-and-empty-branches).

Recommended next step: Build this item now, as approved; it depends on nothing.
## How it was worked out
The plan review found that a branch deleted for holding nothing could be made again only until git prunes it (about two weeks). Offered: rename and keep such branches (recommended), state the limit, or keep the tips under hidden names. The owner answered: "2 rename then but also post upgrade ask user which to keep". The item now renames and keeps such branches, and the report asks which to keep.

## Research relied on
- 36: unchanged; the trial merge stays the test. The plan review (finding 2.2) supplied the pruning fact.

## Capabilities and overlaps
distribution, existing, as approved: only one scenario of the move requirement (R5) changes. None found beyond the first approval.

## Why these items
One item, as approved; the revision changes what happens to an empty branch, not the outcome.

## What comes next
Build this item now, as approved; it depends on nothing.

## Follow-ups read
- the-move-helper-treats-a-branch-holding-20261207: taken up by move-helper-reads-dividers-and-empty-branches, as before.

---

entry: 24
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Yes
base: 8670f5417
summary: The item sessions-run-themselves is revised after the second plan review: a step given up stops its worker, a next check always lies ahead and waiting ends by time, the session that takes a change over files its results, and the time the owner is told is the usual time
concerns: sessions-run-themselves (sessions)
checked: 2026-12-08T04:05:28.617Z
recorded: 2026-12-08T04:05:34.293Z

## Approved
- item sessions-run-themselves

## Shown to the owner
### Item 1 of 1: A worker's result comes back by itself and its session is closed

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: work passes to a worker and comes back without anyone waiting or prompting, and a finished session is closed.
- Objective: Owner's time: you can talk to the session that handed work on while the worker runs, and you never have to nudge it. Outcome: a result cannot be lost between a worker and the session that asked for it.

**Why**

Today the planner waits for each worker, so you wait too and see nothing, and every finished worker's session stays open: one change left about twenty. The times a planner gives for a worker are guesses, often many times too long.

**What changes**

- A session that hands work on says the worker's name and how long it should take, and is free at once; you can talk to it while the worker runs. The time is the usual time earlier workers of that kind really took.
- The normal way back is the host's own finish notice: when a worker finishes, fails or is stopped, the host tells the session that handed the work on, within seconds, and nothing is asked of the worker. That session then runs one command, which files the result, closes the worker's session and prints what the worker found.
- If no result has been filed when twice the expected time has passed, the host wakes the handing session and it checks the worker with the same command: a finished result is filed, a worker that stopped without one is recorded as failed, and for one still running the session sees how long it has run and its last lines, and either says when to check again or stops it. While a worker is out a next check always lies ahead, and when the worker has been out an hour past the first check the only choices left are to stop it or to tell you.
- A notice or a check that reaches a session while a question to you is open changes nothing in that question: the session files the result, asks nothing new and repeats its question.
- A session cannot record the end of a step while a worker it handed for that step is out. A step that is given up (blocked, findings to settle, or the work withdrawn) stops the worker first.
- What to do when the host says a worker has ended is in the rules every session always has loaded: run the one command before anything else.
- Where only one thing can follow a step, that step starts it: the plan's review, and a fresh review of the delivery when one is due. Tasks are still handed by the planner's own command.
- A finished worker's session is closed when its result is filed; a failed one stays open so that you can see what went wrong. At acceptance or withdrawal everything the change started is closed.
- The kit reaches every host through one set of operations. A host that lacks one, such as the finish notice, keeps working as it does today.

**You will see**

- While a worker runs you can ask its planner a question and get an answer; when the worker ends the planner goes on without a word from you.
- The time a planner gives you for a worker is close to what it takes.
- In a change's workspace a worker shows under the planner that started it, and at most the planner and the one worker that is out are open.
- Before you accept: counted live runs of a worker that finishes, one that crashes, one whose notice is lost, one that hangs, a planner in conversation with you, a planner with a question to you open, a planner that is closed, and the host restarted.

**Not included**

- Several workers out for one change at the same time.
- Tasks started by a route without the planner's command.
- New adapters for other hosts; only the seam and a test that every adapter must pass.
- An inbox and an escalation ladder beyond "a blocked worker wakes the session that handed it the work".

### If you say yes

- The wanted item is recorded: item 1, A worker's result comes back by itself and its session is closed (sessions-run-themselves).

Recommended next step: Build sessions-run-themselves as the change session-orchestration, with the corrected plan. The other three items stay wanted.
## How it was worked out
The plan review of 2026-12-08 on the plan approved with "Appprve" returned nine findings (plan ledger, the entry with route findings). Four touch the item: a next check was not always set and the limit counted commands (1); who may file was decided by the session's id alone (3); blocked, findings and withdrawn passed while a worker was out, against the item's own scenario (4); one number served as the time the owner is told and as the moment of the first check (5). On finding 2 (a worker started with the notice is its planner's child, which the kit avoids today) the owner decided: "Children are fine .", "Because I never have to interact w them". Research then showed that a detached worker gives no notice and what a wake-up of a planner costs. The item keeps its five requirements; scenarios are added (a step given up while its worker is out; a command from outside the handing session) and reworded (the expected time; no result by the expected time; the session does not say when to check again; a check meets a running turn; the handing session cannot be reached; how it came back is recorded).

## Research relied on
- The report on a worker as its planner's child and on what a wake-up costs (committed with this route): a worker detached after its start gives no notice; a child goes on when its planner is stopped or deleted; a wake-up of a planner of this project costs a median of 26 cents while its cache holds and a median of 2.77 dollars after about an hour idle. So workers stay children, and the first check is set later than the time the owner is told.
- Entry 39: a heartbeat firing that meets a running turn is dropped and used up. So a next check is set whenever a check finds a worker out and none ahead.
- Entry 40: the notice's text is Paseo's and names no command; a closed handing session gets none. So what to do on the notice goes into the always-on rules, and a session that takes a change over files.

## Capabilities and overlaps
sessions (existing since the first approval): the two added scenarios belong where they are because one says what a session may do while a worker is out ("A hand-over does not hold the session that makes it") and the other who may file a result ("A worker's result comes back without the owner acting"). No other capability changes. Overlaps: the always-on rule 6 ("One planning session owns a change", authority) already says a new session takes over from the records; the item's scenario for a closed handing session now agrees with it.

## Why these items
The same item; no item is added.

## What comes next
Build sessions-run-themselves as the change session-orchestration, with the corrected plan. The other three items stay wanted.

## Follow-ups read
As read at the first approval. Filed since and kept open by the owner ("Yes"): ask-paseo-s-makers-for-a-finish-notice-o-20261208, the-live-check-standard-says-the-real-ag-20261208, the-live-check-standard-asks-that-a-live-20261208, open-ended-exploration-needs-its-own-way-20261208. None is taken into this item.

---

entry: 25
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Yes to all
base: 6f2bd9a32
summary: A worker that is out shows in the host as one worker under its planner and one named timer, in place of seven timers and no worker
concerns: workers-out-are-visible (sessions)
checked: 2026-12-08T14:16:25.894Z
recorded: 2026-12-08T14:26:44.165Z

## Approved
- item workers-out-are-visible

## Shown to the owner
First look (a first guess): risk low, openness low, reach low.

### Item 1 of 1: A worker that is out shows as one worker and one timer

- Capability: sessions (existing)
- Depends on: sessions-run-themselves

**Contributes to**

- sessions: what the host shows for a worker that is out is the worker and one timed check, named so that you can read them.
- Objective: Owner's time: you see what is running at a glance and do not have to ask the planner.

**Why**

While a worker is out, Paseo's app shows seven timers with names like `govkit-research-20261208140022-3` under its planner and does not show the worker at all, so you cannot see what is running.

**What changes**

- A running worker shows in Paseo's app under the planner that handed it the work, and leaves when its result is filed.
- Each worker that is out has one timer line, not seven, named `check`, then the kind of work, then the change.
- The timed check keeps its times: first at twice the expected time, then every ten minutes, ending an hour after the first.
- Moving the next check, stopping a worker and ending a change leave no timer behind, as now.

**You will see**

- In Paseo's app, under a planner whose worker is out: the worker by its name, and one line `check · research · <the change>` in place of seven.
- After the result is filed: neither.

**Not included**

- Hiding the timer: Paseo lists every active timer of a session, and nothing in its code leaves one out.
- Any change to when a check comes or to what the planner does at one.
- Workers started the old way, without the finish notice, on a host that cannot tell a session.

### If you say yes

- The wanted item is recorded: item 1, A worker that is out shows as one worker and one timer (workers-out-are-visible).
## What it serves
sessions: what the host shows for a worker that is out. Open follow-ups for sessions, read: none is taken up; when-govkit-open-and-the-route-that-star-20261208, status-shows-whole-minutes-only-a-hand-o-20261208, the-text-a-worker-that-is-out-is-the-sam-20261208, govkit-design-md-what-the-kit-does-not-g-20261208, ask-paseo-s-makers-for-a-finish-notice-o-20261208 and a-service-call-that-fails-with-no-error-20261208 are left: none concerns the timers or the listing of a worker.

---

entry: 26
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: Approve
base: 6f2bd9a32
summary: The item work-has-one-place-and-owner is corrected: simple work keeps the simple path's asks, the swapped follow-up is named, and the end of a change keeps the planner and its workspace
concerns: work-has-one-place-and-owner (sessions, model-selection, owner-approvals, execution, research)
checked: 2026-12-08T14:45:20.585Z
recorded: 2026-12-08T14:45:25.428Z

## Approved
- item work-has-one-place-and-owner

## Shown to the owner
First look (a first guess): risk middle, openness middle, reach high.

### Item 1 of 1: Every piece of work has one place and one owning session

- Capability: sessions (existing), model-selection (existing), owner-approvals (existing), execution (existing), research (existing)
- Depends on: sessions-run-themselves

**Contributes to**

- sessions: each piece of work has one place and one session that owns it, named so that you can find it.
- model-selection: the planner of a change is started on the profile its ratings call for, in place of a session being asked to switch.
- owner-approvals: your yes to what is wanted is also the moment the work moves to its planner.
- execution: a change has its own folder from the moment its planner starts.
- research: a session that plans has the repository read by a research worker, within a set limit on what it reads itself.
- Objective: Owner's time: you know where to go for each piece of work and do not have to watch sessions to keep them apart. Cost: the session you talk to stays small, and the plan is written on the cheapest profile that is safe for it.

**Why**

Today a change's planner sits in the main workspace while its workers sit in the change's, and nothing says which session owns what. You have to look for where to go to steer a piece of work.

**What changes**

- A session in the project's main workspace is a main session, for any purpose. It is named `main`, then a keyword for its topic, which changes as the topic changes; while it scopes a change the kit sets the keyword to that change.
- A main session takes in a request, has a research worker gather the facts, and shows you the item: what is wanted. It does not write the plan.
- At your yes the work moves to one planner session, started by the kit in a workspace named for the change, on the profile the ratings call for: a cheaper one for simple work. That planner owns the change to its end, you hear from it there, and the main session writes nothing more for it.
- Only the smallest work, one bounded edit whose lines or files the request names, is done by the main session itself.
- Any session that plans reads only a small, set amount of the repository by itself (three files unless the project sets another number) and hands the rest to a research worker, unless the question needs judgment or is too small to be worth handing on. The first look is given without reading code.
- An item and its plan are no longer approved in one stop.
- Every session of a change sits in that change's workspace, named by its role and then the change.
- When a change ends, its workers are closed and its folder removed; its planner and its workspace stay for you to read and close, since closing the workspace would cut the planner off mid-reply.
- A host without workspaces or session names works as it does today.

**You will see**

- In Paseo: your main session in the main workspace, and for each change one workspace named for it that holds `planning · <change>` and its workers.
- After your yes to what is wanted, the main session says where the planner is and steps back.

**Not included**

- Deciding what to work on and in which order (the strategy capability); a main session is only where requests come in.
- An inbox of what waits for you, and escalation from a planner to a main session: kept as the open follow-up, for the strategy work.
- A limit on how many main sessions are open; two on the same topic carry the same name.
- Moving a running session between workspaces.
- A notice to the main session when a change is merged; you hear from the planner in the change's workspace.
- Counting what a session read before it handed research on.

### If you say yes

- The wanted item is recorded: item 1, Every piece of work has one place and one owning session (work-has-one-place-and-owner).

Recommended next step: Plan this item now; then simple-work-approved-by-its-item, which depends on it.
## How it was worked out
The owner approved the item ("Appprbe") and said "Yes start it" to plan it next. While the plan was drafted three corrections came up: the Simple work scenario said "no further ask", which only the later item simple-work-approved-by-its-item makes true; the item's follow-up list still named the follow-up the owner swapped out ("Swap it"); and research showed that closing a change's workspace closes the planner sitting in it mid-reply, so the existing requirement on closing finished sessions is reworded to keep the planner and its workspace for the owner.

## Research relied on
- #46: closing a workspace closes every session in it at once, mid-turn too; a removed folder leaves its session open and readable.

## Capabilities and overlaps
All three corrections stay in capabilities the item already touches (sessions, owner-approvals through the simple path). The overlap with simple-work-approved-by-its-item is kept apart: that item removes the simple path's plan ask; this one leaves it.

## Why these items
One item, already approved; it is corrected, not split.

## What comes next
Plan this item now; then simple-work-approved-by-its-item, which depends on it.

## Follow-ups read
a-planner-reads-only-a-very-small-amount-20261208: taken up by work-has-one-place-and-owner (replaces a-planner-hands-fact-finding-to-the-chea-20261207). Others for sessions and research: left.

---

entry: 27
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: approve.
base: 5e472d2f5
summary: The item work-has-one-place-and-owner revised after the plan review: simple work stays with the main session, the lockout lifts, the done planner can answer, the main session is not compared at the yes
concerns: work-has-one-place-and-owner (sessions, model-selection, owner-approvals, execution, research)
checked: 2026-12-08T16:09:56.425Z
recorded: 2026-12-08T16:10:53.986Z

## Approved
- item work-has-one-place-and-owner

## Shown to the owner
### Item 1 of 1: Every piece of work has one place and one owning session

- Capability: sessions (existing), model-selection (existing), owner-approvals (existing), execution (existing), research (existing)
- Depends on: sessions-run-themselves

**Contributes to**

- sessions: each piece of work has one place and one session that owns it, named so that you can find it.
- model-selection: the planner of a change is started on the profile its ratings call for, in place of a session being asked to switch.
- owner-approvals: your yes to what is wanted is also the moment the work moves to its planner.
- execution: a change has its own folder from the moment its planner starts.
- research: a session that plans has the repository read by a research worker, within a set limit on what it reads itself.
- Objective: Owner's time: you know where to go for each piece of work and do not have to watch sessions to keep them apart. Cost: the session you talk to stays small, and the plan is written on the cheapest profile that is safe for it.

**Why**

Today a change's planner sits in the main workspace while its workers sit in the change's, and nothing says which session owns what. You have to look for where to go to steer a piece of work.

**What changes**

- A session in the project's main workspace is a main session, for any purpose. It is named `main`, then a keyword for its topic, which changes as the topic changes; while it scopes a change the kit sets the keyword to that change.
- A main session takes in a request, has a research worker gather the facts, and shows you the item: what is wanted. It does not write the plan.
- At your yes the work moves to one planner session, started by the kit in a workspace named for the change, on the profile the ratings call for. That planner owns the change to its end, you hear from it there, and the kit refuses the main session's writes for that change while the planner is there.
- Simple work, the smallest edits included, stays as today: the main session plans it, asks you once for the item and its plan together, and carries it to its end. Moving simple work to its own planner comes with `simple-work-approved-by-its-item`.
- Any session that plans reads only a small, set amount of the repository by itself (three files unless the project sets another number) and hands the rest to a research worker, unless the question needs judgment or is too small to be worth handing on. The first look is given without reading code.
- Every session of a change sits in that change's workspace, named by its role and then the change.
- When a change ends, its workers are closed and its folder removed, and an empty folder is put back in its place so that its planner can still answer you; the planner and its workspace stay for you to read, talk to and close, since closing the workspace would cut the planner off mid-reply.
- A host without workspaces or session names works as it does today.

**You will see**

- In Paseo: your main session in the main workspace, and for each change one workspace named for it that holds `planning · <change>` and its workers.
- After your yes to what is wanted, the main session says where the planner is and steps back.

**Not included**

- Deciding what to work on and in which order (the strategy capability); a main session is only where requests come in.
- An inbox of what waits for you, and escalation from a planner to a main session: kept as the open follow-up, for the strategy work.
- A limit on how many main sessions are open; two on the same topic carry the same name.
- Moving a running session between workspaces.
- A notice to the main session when a change is merged; you hear from the planner in the change's workspace.
- Counting what a session read before it handed research on.

### If you say yes

- The wanted item is recorded: item 1, Every piece of work has one place and one owning session (work-has-one-place-and-owner).

Recommended next step: Build this item now, through the revised plan; it depends on `sessions-run-themselves`, delivered. `simple-work-approved-by-its-item` follows it. This change is accepted after `one-readable-timer` is merged.
## How it was worked out
The item was approved earlier ("Approve"). The plan review found it made the approval requirements untrue for simple work, gave the smallest work no path, could lock the main session out, left the finished planner unable to answer, and stopped the main session over the planner's model. The owner answered: simple work stays with the main session and its one ask (1 A); the folder is made again empty so the finished planner can still answer, since they will talk to it about follow-ups (2 A); the refusal lifts once the planner's session is gone (3 A); only the session that writes the plan is compared with its profile (4 A).

## Research relied on
- `#48`: Paseo cannot move a running session; a child in another workspace is listed like any session.
- `#49`: a session whose folder was removed and made again takes its next turn (trial A4); closing a workspace cuts its sessions off mid-turn.
- The report on where the stage of a change is read (filed with this revision): a branch made at the yes needs its own reading.

## Capabilities and overlaps
Unchanged from the first approval: the requirements stay in sessions, model-selection, owner-approvals, execution and research. The new scenario on the session that handed a change on belongs to sessions, beside the others on who owns a piece of work. Simple work is kept apart from `simple-work-approved-by-its-item`, which moves it to its own planner later.

## Why these items
One item, as approved: one place and one owner per change is one outcome.

## What comes next
Build this item now, through the revised plan; it depends on `sessions-run-themselves`, delivered. `simple-work-approved-by-its-item` follows it. This change is accepted after `one-readable-timer` is merged.

## Follow-ups read
session-orchestration-one-strategy-sessi-20261207, when-the-session-that-takes-in-a-request-20261207, a-planner-reads-only-a-very-small-amount-20261208: taken up by work-has-one-place-and-owner, as before. Others for sessions, model-selection, owner-approvals, execution and research: left.

---

entry: 28
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: i think first look is just the asessement at the item stage. its not different. approve and begin
base: 97855b5a1
summary: The item work-has-one-place-and-owner gains the planner's model at the item ask; the first look is never a stop of its own
concerns: work-has-one-place-and-owner (sessions, model-selection, owner-approvals, execution, research)
checked: 2026-12-08T17:07:47.598Z
recorded: 2026-12-08T17:08:39.562Z

## Approved
- item work-has-one-place-and-owner

## Shown to the owner
### Item 1 of 1: Every piece of work has one place and one owning session

- Capability: sessions (existing), model-selection (existing), owner-approvals (existing), execution (existing), research (existing)
- Depends on: sessions-run-themselves

**Contributes to**

- sessions: each piece of work has one place and one session that owns it, named so that you can find it.
- model-selection: the planner of a change is started on the profile its ratings call for, in place of a session being asked to switch.
- owner-approvals: your yes to what is wanted is also the moment the work moves to its planner.
- execution: a change has its own folder from the moment its planner starts.
- research: a session that plans has the repository read by a research worker, within a set limit on what it reads itself.
- Objective: Owner's time: you know where to go for each piece of work and do not have to watch sessions to keep them apart. Cost: the session you talk to stays small, and the plan is written on the cheapest profile that is safe for it.

**Why**

Today a change's planner sits in the main workspace while its workers sit in the change's, and nothing says which session owns what. You have to look for where to go to steer a piece of work.

**What changes**

- A session in the project's main workspace is a main session, for any purpose. It is named `main`, then a keyword for its topic, which changes as the topic changes; while it scopes a change the kit sets the keyword to that change.
- A main session takes in a request, has a research worker gather the facts, and shows you the item: what is wanted. It does not write the plan.
- At your yes the work moves to one planner session, started by the kit in a workspace named for the change, on the profile the ratings call for. That planner owns the change to its end, you hear from it there, and the kit refuses the main session's writes for that change while the planner is there.
- The item ask says which model the planner will be started on and why, beside the choice whether to begin planning. The first look is part of working out the item and is never a stop of its own.
- Simple work, the smallest edits included, stays as today: the main session plans it, asks you once for the item and its plan together, and carries it to its end. Moving simple work to its own planner comes with `simple-work-approved-by-its-item`.
- Any session that plans reads only a small, set amount of the repository by itself (three files unless the project sets another number) and hands the rest to a research worker, unless the question needs judgment or is too small to be worth handing on. The first look is given without reading code.
- Every session of a change sits in that change's workspace, named by its role and then the change.
- When a change ends, its workers are closed and its folder removed, and an empty folder is put back in its place so that its planner can still answer you; the planner and its workspace stay for you to read, talk to and close, since closing the workspace would cut the planner off mid-reply.
- A host without workspaces or session names works as it does today.

**You will see**

- In Paseo: your main session in the main workspace, and for each change one workspace named for it that holds `planning · <change>` and its workers.
- After your yes to what is wanted, the main session says where the planner is and steps back.

**Not included**

- Deciding what to work on and in which order (the strategy capability); a main session is only where requests come in.
- An inbox of what waits for you, and escalation from a planner to a main session: kept as the open follow-up, for the strategy work.
- A limit on how many main sessions are open; two on the same topic carry the same name.
- Moving a running session between workspaces.
- A notice to the main session when a change is merged; you hear from the planner in the change's workspace.
- Counting what a session read before it handed research on.

### If you say yes

- The wanted item is recorded: item 1, Every piece of work has one place and one owning session (work-has-one-place-and-owner).

Recommended next step: Finish this change: tasks 4, 5 and 10, then the documents, then the delivery check. `simple-work-approved-by-its-item` follows it.
## How it was worked out
After task 8 the owner set out the shape they want: item definition is the main session's first step, deciding the item or sequence of items, with a recommended model and an ask whether to begin planning; they asked whether the first look is a separate stop. It is not meant to be; a leftover message made it one. The owner chose to fix that in this change and to show the planner's model at the item ask ("a and a").

## Research relied on
none needed: the composed item ask is in `plan.mjs` `intentParts` and the first-look message in `level.mjs` `setFirstLook`, both named by task 8's findings.

## Capabilities and overlaps
The new scenario belongs to model-selection's requirement that the ratings pick each role's profile, beside "One planner". It overlaps `simple-work-approved-by-its-item`, which reworks the same ask: kept apart, that item builds on this line.

## Why these items
One item, as approved.

## What comes next
Finish this change: tasks 4, 5 and 10, then the documents, then the delivery check. `simple-work-approved-by-its-item` follows it.

## Follow-ups read
session-orchestration-one-strategy-sessi-20261207, when-the-session-that-takes-in-a-request-20261207, a-planner-reads-only-a-very-small-amount-20261208: taken up by work-has-one-place-and-owner, as before. Others for sessions, model-selection, owner-approvals, execution and research: left.

---

entry: 29
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a256a3-306d-75a2-8824-1aecb8c8d934
authority: approve and begin.
base: b59c31deb
summary: One item wanted: no line of a card is lost before the agent, with one added requirement in records
concerns: card-lines-kept (records)
checked: 2026-12-08T17:19:27.827Z
recorded: 2026-12-08T20:09:15.146Z

## Approved
- item card-lines-kept

## Shown to the owner
First look (a first guess): risk low, openness middle, reach middle.

### Item 1 of 1: No line of a card is lost before the agent

- Capability: records (existing)
- Depends on: nothing

**Contributes to**

- records: the command gives an action its card whole, so what the kit's text says is what the agent is told.
- Objective: Outcome ("the agent builds what the owner wants, only that"): a rule written in a card governs the agent only if the agent is shown it.

**Why**

Four lines written in two cards never reach an agent, and nothing reports it. The worker is not told to stop before an action that needs the owner's yes, how to run a task's proof, or to run no test in a review; the executor is not told that a returned action not approved goes back to the planner.

**What changes**

- Every line written in a card's step is shown to the agent on the printed card and in a worker's packet.
- The check of the cards refuses a card with a step line it would not show, and names the card, the step and the line.
- The four lines lost today (one on the execute card, three on the worker card) reach the agent, with their wording kept.
- The check goes by the form of a line, never by its words.

**You will see**

- The printed execute card holds the line on a returned action not approved, and the printed worker card and a worker's packet hold the three lines on actions, proofs and reviews.
- A card given a step line that is not a known field is refused by the check of the cards, with the step named.

**Not included**

- The planning card's "Also at this stop:" line: it was repaired on 2026-12-07 and prints whole; this item does not touch the planning card.
- Lines of the Records and Routes sections of a card: none is lost today, and the request is about step lines.
- Cards already installed in other projects: they get the repair with their next update.

Planner: when you say yes, it starts on the strong-planner (claude-bridge/claude-opus-5-5 · medium), picked by the ratings: openness middle, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, No line of a card is lost before the agent (card-lines-kept).

Recommended next step: Work on this item now: it is small, it depends on nothing, and today a worker is not told to stop before an action that needs the owner's yes. The owner called it the most harmful of the open faults.
## How it was worked out
The owner's request, as handed to this session: "Start batches A and B now, each as its own planning session through the kit.", batch A being "the dropped card lines. It is the most harmful and it is small." Wanted: no card line can be lost silently (the cards' check refuses a step line that is not a known field, or the reader keeps it), and the lost lines reach the agent as written; checks are structural, never matching of prose words. The research (report 54) changed two points of the request as it was handed over: the planning card's "Also at this stop:" line was already repaired on 2026-12-07 and is left out, and three more lines are lost on the worker card, which are taken in. Proposed to the owner in the one ask: one item with one added requirement. Nothing has been ruled out by the owner yet.

## Research relied on
- 54: exactly four step lines are lost today (execute.md:17, worker.md:23-25) and nothing reports them; the check sees only what the reader kept, so a guarantee needs the reader to note what it does not keep. It ruled the planning card out of the item (its line prints whole).

## Capabilities and overlaps
- records (existing): the new requirement "A card reaches the agent whole" is about what the command gives an action when it begins, which is where records already says the command gives an action its inputs from the repository and prints what each record asks (R1, R2). It holds at every stage, so it is a concern and not a stage; its THEN is about what is printed and what is refused. No other capability speaks of the cards, and no scenario elsewhere has the same WHEN (searched `capabilities/` for "card": none). A new capability for one requirement is not justified.
- Overlap with the open plan one-place-and-owner: kept apart. The boundary: this item changes the card reader and its check, the execute card, the worker card, their tests and one row of the trace table; it does not touch the planning card, the completion card or the card printer, which that plan edits. In the one shared test file its test is added at the end, away from the lines that plan changes.
- Overlap with other wanted items: none found.

## Why these items
One item: the check that refuses a lost line and the repair of the four lines lost today cannot be delivered apart, since the check alone would refuse the kit as it stands, and the repair alone leaves the fault open. It is one outcome the owner would accept on its own: no line of a card is lost before the agent.

## What comes next
Work on this item now: it is small, it depends on nothing, and today a worker is not told to stop before an action that needs the owner's yes. The owner called it the most harmful of the open faults.

## Follow-ups read
- a-line-of-a-card-s-step-that-starts-with-20261208: taken up by card-lines-kept.
- two-plan-written-commits-for-change-tags-20261208: left; about counting worker results, not cards.
- the-guide-what-every-record-asks-has-no-20261207: left; about a generator for a guide.
- the-cost-measure-gives-a-change-s-own-sh-20261207: left; about the cost measure.
- small-faults-in-what-the-commands-print-20261207: left; about command messages.
- govkit-trace-md-and-govkit-needs-md-are-20261207: left; a check of the trace table is its own work, and this item only adds its one row by hand.
- govkit-docs-example-agent-run-md-still-s-20261207: left; a captured run.
- case-tests-pin-prose-headings-of-rules-t-20261207: left; about other tests, though this item adds none of that kind.
- a-session-s-use-is-recorded-under-one-mo-20261207: left; about usage records.
- follow-up-add-warns-about-similar-follow-20261206: left; about the follow-up command.

---

entry: 30
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a256a3-4264-702e-be97-0c2f3f083619
authority: yes to all.
base: b59c31deb
summary: One item wanted: four small faults of the move helper put right (the push rule in its guide, the account a failed finish gives, the label of its follow-ups, the refusal table)
concerns: move-helper-small-faults (distribution)
checked: 2026-12-08T17:19:27.907Z
recorded: 2026-12-08T20:09:53.121Z

## Approved
- item move-helper-small-faults

## Shown to the owner
First look (a first guess): risk high, openness low, reach low.

### Item 1 of 1: Four small faults of the move helper put right

- Capability: distribution (existing)
- Depends on: nothing

**Contributes to**

- distribution: a move that breaks at its last step tells the owner where the project stands, so nothing the owner decided is lost or left to be worked out.
- Objective: Owner's time: the owner does not have to watch a move or reconstruct what it did; and Outcome: a moving session does only what the owner's words cover.

**Why**

A move session once pushed without words naming the push, and the guide never said it must ask. When the finish step fails half-way it says nothing of what it already did, its follow-ups are labelled as if no one knew where they came from, and the guide's table of refusals has gaps.

**What changes**

- The move's guide says that pushing anything the move made (the project's main branch or its records) needs the owner's own words naming that push, each time.
- When the finish step fails after it has changed something, it says which changes were made (the commit on the move's branch, the purposes, each follow-up, each branch deleted or renamed, the working folder removed) and how to undo them.
- Follow-ups the move files say they were seen in the move, not in "direct work".
- Every refusal the helper can give has a row in the guide's table, the refusal for a change called finished that is still in flight among them; a check keeps the table and the helper in step.
- A move that has been applied and not yet finished goes on as before: the finish step makes the same checks and refuses nothing new.

**You will see**

- A finish step made to fail in a test, whose refusal lists what was done before it failed.
- `govkit follow-up list` in a moved project showing the move's follow-ups as seen in the move.
- The guide's table, with a row for every refusal, and its sentence on pushing.

**Not included**

- Running the finish step a second time to pick up where it stopped: after a failure the move is undone and started again, as after a failed apply.
- Any push made by the helper itself: it still pushes nothing.
- A row in the table for every single problem a refused proposal can list: the helper's own message lists them.
- Relabelling follow-ups that earlier moves already filed.

Planner: when you say yes, it starts on the normal-planner (claude-bridge/claude-opus-5-5 · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Four small faults of the move helper put right (move-helper-small-faults).

Recommended next step: Build this item now: nothing depends on anything, and the move of dagster-etl will reach the finish step. For that move, once this is merged: the finish step checks the same things as today and refuses nothing new; its follow-ups will read "seen in move-from-old-kit", and if it fails part-way it will say what it did.
## How it was worked out
The request reached this session as a hand-over. It quotes the owner as saying "yes to all" to an ask that held "Start batches A and B now, each as its own planning session through the kit", batch B being described to the owner as: "The skill says a push needs your words. The finish step accounts for what it did when it fails. Its follow-ups are no longer labelled 'direct work'. The refusal table is completed." The four are open follow-ups. Proposed here and not yet seen by the owner: the label becomes the skill's name; a failed finish reports and stops, and is not made resumable; nothing new is checked at finish, so that a move in flight is not refused; the table gets every missing refusal code and a check, where the follow-up named one.

## Research relied on
- 53 and 54 (this change's question and its report): where each fault sits; that the helper never pushes; that the finish step re-runs every proposal check and compares the whole survey, which ruled out any new check or survey field; that the label is checked nowhere.
- 36: read only for the refusal lines it names; its line numbers are stale.

## Capabilities and overlaps
One existing capability, distribution: its requirement for the move (R5) is where what a move guarantees the owner is stated, and the new scenario's THEN is a thing the move does. The push rule is already a requirement of authority (R5 there) and is not repeated as a requirement; the guide only says it. The label and the table change no requirement. Overlap with the open plan one-place-and-owner: none found; it changes neither the move skill nor its tests nor distribution, and this change edits nothing in the library folder it changes.

## Why these items
One item: the four faults are in one skill, each too small to accept on its own, and the owner asked for them as one batch.

## What comes next
Build this item now: nothing depends on anything, and the move of dagster-etl will reach the finish step. For that move, once this is merged: the finish step checks the same things as today and refuses nothing new; its follow-ups will read "seen in move-from-old-kit", and if it fails part-way it will say what it did.

## Follow-ups read
- a-move-session-pushed-twice-without-an-a-20261207: taken up by move-helper-small-faults
- finish-gives-no-account-of-what-it-alrea-20261206: taken up by move-helper-small-faults
- follow-ups-filed-by-the-move-are-labelle-20261207: taken up by move-helper-small-faults
- the-skill-md-error-table-row-for-check-r-20261208: taken up by move-helper-small-faults
- a-change-to-the-move-helper-landed-while-20261207: left; this change answers its last clause for itself (the move in flight is named in the ask) and nothing more of it
- every other open follow-up: not applicable to this item

---

entry: 31
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: approve.
base: d01ba68fb
summary: The item on simple work is widened into one item on the whole shape: one first ask for all work, then four ways through by the ratings (done in place, simple with its own planner, a plan asked before its review when it has a design choice, a plan asked after its review when it has none)
concerns: simple-work-approved-by-its-item (proportion, owner-approvals, review, sessions, model-selection, execution, planning)
checked: 2026-12-08T21:18:55.169Z
recorded: 2026-12-08T21:24:54.962Z

## Approved
- item simple-work-approved-by-its-item

## Shown to the owner
First look (a first guess): risk middle, openness low, reach middle.

### Item 1 of 1: The ratings decide where you are asked and who plans the work

- Capability: proportion (existing), owner-approvals (existing), review (existing), sessions (existing), model-selection (existing), execution (existing), planning (existing)
- Depends on: work-has-one-place-and-owner

**Contributes to**

- proportion: the ratings give one of four ways through, each with its own stops, planner and check.
- owner-approvals: the first ask says which way the work will go and what follows your yes; an ask on a plan leads with the decisions that are yours.
- review: tasks of simple work are judged by the check of the delivery; work done in place is checked by the session that did it and by the kit; a plan with no design choice is reviewed before you see it.
- sessions: simple work gets a planner of its own, and only work done in place stays with the session you talk to.
- model-selection: the planner of simple work runs on the cheaper profile its ratings pick.
- execution: the plan of simple work is committed on your yes to what is wanted, and a plan reviewed before your yes is committed for its review.
- planning: a no to a plan removes everything written for it, its branch included.
- Objective: Owner's time: one stop for simple work and no second look at a plan the review then changes. Cost: the cheaper planner plans simple work, and the smallest work starts no other session at all.

**Why**

Today simple work is put to you with a task list you do not need, and larger work with a plan no reviewer has read, which the review then often changes. The session you talk to, the costliest one, plans all simple work, and even a two-line edit goes through a plan, a worker and a review.

**What changes**

- **Every piece of work starts with one ask about what is wanted**: the item or items, their order, and for the one to begin on, which of the four ways below its ratings give and when you will next hear of it.
- **Work small enough to do in place** (all three ratings low; it changes only wording in a document or the value of a setting, in one or two files of the kinds the project lists as safe to edit in place; it changes no requirement and no code; one look or one command shows it is right): after your yes the session you are talking to makes the edit itself, checks it, merges it and reports, showing you the change itself. No planner, no tasks, no worker, no reviewer.
- **Other simple work** (risk and openness low, reach low or middle): at your yes the kit starts a planner on the cheaper profile. It lists the parts affected, sets the ratings firm, writes the tasks, hands them to a worker, checks the delivery itself, merges and reports. You are not shown the tasks and not asked again unless the work is blocked.
- **Work beyond simple that has a design choice** (openness middle or high): the planner asks you before the plan is reviewed, and the ask starts with the decisions that are yours, each with its options and a recommendation. After your yes the plan is reviewed and built, and you are asked again only if the review changes what you approved, and to accept the change at the end.
- **Work beyond simple with no design choice** (openness low; its risk or reach is what puts it beyond simple): the planner writes the plan and its tasks and a fresh reviewer reviews it first. You are asked once, on the reviewed plan, and told what the review found and what was corrected. You accept the change at the end.
- **A plan of simple work that goes outside its item comes back to you**: if the planner finds the work needs something the item does not say, or something it lists as not included, nothing is built and the plan is put to you for approval.
- **Work that turns out bigger than it was rated** moves up: work in place that needs a third file, code or a requirement goes to a planner as simple work, and you are told; simple work whose ratings rise takes the way its new ratings give, so you are asked about its plan before anything more is built.
- The kit itself checks the edit before it merges it as "done in place": a change that touches a requirement, a file outside the project's list, or more than two files is refused and goes to a planner.

**You will see**

- The first ask names the way the work will go ("done here", "planned and built with no further ask", "you are asked about its design before the review", "you are asked once on the reviewed plan").
- For a small fix: no task list in the ask, and a report at the end that names the tasks done.
- For a two-line edit: the report shows the change itself and the result of its check.
- For larger work with no design choice: one ask on a plan that says what the review found.

**Not included**

- Any change to the acceptance at the end of work beyond simple.
- Any change to how work is rated, or to the three ratings themselves.
- A list of the parts affected in the ask for simple work: the planner lists them after your yes, and the ratings and what the item says are what bound the work.
- A second pair of eyes on work done in place: its narrow test and the report that shows the change stand in for one.
- Skipping the item for the smallest work: it still has one, so every change can be traced to your yes.

Planner: when you say yes, it starts on the normal-planner (claude-bridge/claude-fable-5-2 · medium), picked by the ratings: openness low, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, The ratings decide where you are asked and who plans the work (simple-work-approved-by-its-item).

Recommended next step: Plan this item now, in this session, which the owner named as its planner. It depends on work-has-one-place-and-owner, which is delivered. It is rated high for risk, openness and reach, so its plan is put to the owner before its review, here in the same ask as the item, because the change already has its place. The owner said what matters most: the fewest stops, each at the level of detail the work needs.
## How it was worked out
The owner was asked to approve the plan for the item as first approved (simple work asked on its item alone) and chose to revise instead. Their words: "can you confirm the overall shape and how the decisions are made using the three factors. main session: identifies wanted item(s) and their order, asks for approval to record them and to begin planning the next one. (approval 1). extremely simple work (1-2 small doc or setting updates): done in context within main session. simple work: goes right to a planner, who writes the plan, skips review, and dispatches worker, and then planner reviews the work in its own context and provides a report of completion. (no more stops unless blocked). other work: opens a new planner; if there are design decisions that the user needs to weigh into, then it asks the owner for decisions / direction on those decisions before review, after which there is no further stop unless review changes protected meaning; if there are no substantial design decisions (low openness), the plan goes right to review and then the owner approves the reviewed plan. this ensures the user approves the plan at the level of detail required in the fewest possible stops based on criteria of openness, reach and risk." Then: "extremely simple work - i am saying it should happen in main context. who reviews it - that's what i meant [the planner reviews simple work in its own context]. yes acceptance at the end stays [for other work]. how does the agent decide what's extremely simple vs simple. ... i'd rather plan this change as part of this larger requirement."

Settled by those words: the smallest work is done by the session the owner talks to; simple work goes to a planner at the yes to what is wanted and that planner checks the delivery in its own context; acceptance at the end stays for work beyond simple; the stop on a plan falls before its review when openness is middle or high and after it when openness is low; the whole shape is planned as one change.

Proposed here and put to the owner in this ask, not yet answered:
- The test for work done in place. The owner asked how the agent tells it from simple work. Proposed: all three ratings low; only wording in a document or the value of a setting, in one or two files of kinds the project lists; no requirement and no code; one look or one command shows it right. The kit checks the change against that test before it merges it. The earlier planner had proposed a test by the session's judgment alone; the outside look (below) is why a list and a check by the kit were added.
- Who checks work done in place: the session that did it, with the project's check, and the report shows the owner the change itself. No second session.
- The ask for simple work no longer lists the parts affected, which the item as first approved had in it: the planner lists them after the yes, since the main session reads no code. The ratings and what the item says bound the work instead.
- Simple work whose ratings rise is asked about its plan before more is built (today the owner is only told and accepts at the end), because the owner has not approved a plan for it.
- A plan reviewed before the yes is committed on the change's branch for its review, and a no removes the branch. Two requirements that say nothing is committed before the owner approves a plan are reworded for it.

Ruled out by the owner: dropping the acceptance at the end; keeping this item narrow and planning the rest apart.

## Research relied on
- Report 62 (the simple ask, its check and its fingerprint): the tasks are part of what the yes covers today only through the whole-plan fingerprint, and no planner is started for simple work; both can change without touching larger work.
- Report 63 (the widened shape in the code and the project's records; it stopped at its budget: the first three points were read closely, the ask's composition, the tests and the texts only counted; reports 65 and 66 then read those): a merge with no change branch does not exist, so work done in place keeps a branch; reviewing a plan before the yes means committing the plan and its review before the yes, which is why the execution and planning requirements are reworded; of 15 plans that had a plan review, 10 came back to the owner for a second approval after its findings, and the main session spent 79% and nearly 100% of the cost of the two simple changes on record. The owner was told that this report stopped at its budget.
- Report 66 (the texts that state today's shape): three more requirements had to be rewritten so that none is left untrue: who reviews a delivery, what a plan review reads, and the profile of the check of a delivery.
- Report 64 (established practice, a short look at six schemes): the lowest tier is set by a closed list of kinds of change or a mechanical proof that the change is harmless, checked by something other than the author, and never by size alone; where the author alone decides, problems sit unnoticed. That shaped the test for work done in place (a list the project holds, checked by the kit, and a report that shows the change). The sources support asking before a design review when choices are open; they do not settle asking after the review when none is open, which rests on the owner's proposal and the 10 of 15 above.

## Capabilities and overlaps
All seven capabilities exist; none is new.
- proportion: which path the ratings give, when the ratings are firm and what each path records are its question ("how much process does this work get").
- owner-approvals: what each ask holds, and what holding means for simple work.
- review: what is checked on each path and by whom.
- sessions: which session owns simple work and work done in place.
- model-selection: which work gets a planner and so a profile.
- execution: what may be committed on the change's branch before the owner's yes.
- planning: what a no to a plan removes.
The path itself is said once, in proportion; the others name it.

Overlaps:
- The follow-up on asking either before or after the plan review (planning-takes-one-of-two-paths-an-optio-20261208): taken in.
- The open plans card-lines-kept and move-helper-small-faults: kept apart. They change the card reader, two cards' lines and the move helper; this item changes no requirement they touch. Both are at their delivery review and will merge first; this change's plan is written on the code as it then stands.
- The wanted item wanted-items-compatible (planning): kept apart; it adds a check on the set of items and touches none of these requirements.
- The follow-up on the offer of a cheaper planner being a second ask (model-selection) and the one on a planner switching to the cheaper profile after the first look (sessions): left; they concern the offer, not the path.

## Why these items
One item. The owner described one outcome: they approve each piece of work at the level of detail it needs, in the fewest stops its ratings allow. The four ways through are cases of one rule in one requirement (the ratings decide which steps are done), and three items would each have to rewrite that same requirement. The owner also said to plan it as one change. The item keeps its name, since the change is named for it; its title and text are replaced.

## What comes next
Plan this item now, in this session, which the owner named as its planner. It depends on work-has-one-place-and-owner, which is delivered. It is rated high for risk, openness and reach, so its plan is put to the owner before its review, here in the same ask as the item, because the change already has its place. The owner said what matters most: the fewest stops, each at the level of detail the work needs.

## Follow-ups read
- planning-takes-one-of-two-paths-an-optio-20261208 (owner-approvals): taken up by this item.
- the-offer-of-a-cheaper-planner-is-put-as-20261208 (model-selection): left; it is about the offer at an ask, not the path.
- a-planner-on-a-stronger-profile-than-the-20261208 (sessions): left, for the same reason.
- record-submit-checks-a-plan-s-scenario-t-20261208 (planning): left; it is a fault this change's own planning will meet, not part of what is wanted.
- a-research-worker-s-valid-result-is-refu-20261208 (sessions): left; met twice more here. The cause was seen: at the stage before the plan is approved, the take-in looks for the planning session's start in the main folder and not in the change's folder.
- each-task-s-proof-covers-only-its-own-fi-20261208, the-live-check-standard-asks-that-a-live-20261208 (planning) and the other open follow-ups for these capabilities: not applicable to what is wanted here.

---

entry: 32
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: approve.
base: 70515ce8a
summary: The item's rewrite of when nothing of a plan is built is made true of simple work, and its test for work done in place shuts out an edit to the list, the check or the publishing setting, after the plan review
concerns: simple-work-approved-by-its-item (proportion, owner-approvals, review, sessions, model-selection, execution, planning)
checked: 2026-12-08T21:36:38.556Z
recorded: 2026-12-08T21:38:50.395Z

## Approved
- item simple-work-approved-by-its-item

## Shown to the owner
### Item 1 of 1: The ratings decide where you are asked and who plans the work

- Capability: proportion (existing), owner-approvals (existing), review (existing), sessions (existing), model-selection (existing), execution (existing), planning (existing)
- Depends on: work-has-one-place-and-owner

**Contributes to**

- proportion: the ratings give one of four ways through, each with its own stops, planner and check.
- owner-approvals: the first ask says which way the work will go and what follows your yes; an ask on a plan leads with the decisions that are yours.
- review: tasks of simple work are judged by the check of the delivery; work done in place is checked by the session that did it and by the kit; a plan with no design choice is reviewed before you see it.
- sessions: simple work gets a planner of its own, and only work done in place stays with the session you talk to.
- model-selection: the planner of simple work runs on the cheaper profile its ratings pick.
- execution: the plan of simple work is committed on your yes to what is wanted, and a plan reviewed before your yes is committed for its review.
- planning: a no to a plan removes everything written for it, its branch included.
- Objective: Owner's time: one stop for simple work and no second look at a plan the review then changes. Cost: the cheaper planner plans simple work, and the smallest work starts no other session at all.

**Why**

Today simple work is put to you with a task list you do not need, and larger work with a plan no reviewer has read, which the review then often changes. The session you talk to, the costliest one, plans all simple work, and even a two-line edit goes through a plan, a worker and a review.

**What changes**

- **Every piece of work starts with one ask about what is wanted**: the item or items, their order, and for the one to begin on, which of the four ways below its ratings give and when you will next hear of it.
- **Work small enough to do in place** (all three ratings low; it changes only wording in a document or the value of a setting, in one or two files of the kinds the project lists as safe to edit in place; it changes no requirement and no code, and not the list itself, the project's check or its publishing setting; one look or one command shows it is right): after your yes the session you are talking to makes the edit itself, checks it, merges it and reports, showing you the change itself. No planner, no tasks, no worker, no reviewer.
- **Other simple work** (risk and openness low, reach low or middle): at your yes the kit starts a planner on the cheaper profile. It lists the parts affected, sets the ratings firm, writes the tasks, hands them to a worker, checks the delivery itself, merges and reports. You are not shown the tasks and not asked again unless the work is blocked.
- **Work beyond simple that has a design choice** (openness middle or high): the planner asks you before the plan is reviewed, and the ask starts with the decisions that are yours, each with its options and a recommendation. After your yes the plan is reviewed and built, and you are asked again only if the review changes what you approved, and to accept the change at the end.
- **Work beyond simple with no design choice** (openness low; its risk or reach is what puts it beyond simple): the planner writes the plan and its tasks and a fresh reviewer reviews it first. You are asked once, on the reviewed plan, and told what the review found and what was corrected. You accept the change at the end.
- **A plan of simple work that goes outside its item comes back to you**: if the planner finds the work needs something the item does not say, or something it lists as not included, nothing is built and the plan is put to you for approval.
- **Work that turns out bigger than it was rated** moves up: work in place that needs a third file, code or a requirement goes to a planner as simple work, and you are told; simple work whose ratings rise takes the way its new ratings give, so you are asked about its plan before anything more is built.
- The kit itself checks the edit before it merges it as "done in place": a change that touches a requirement, a file outside the project's list, or more than two files is refused and goes to a planner.

**You will see**

- The first ask names the way the work will go ("done here", "planned and built with no further ask", "you are asked about its design before the review", "you are asked once on the reviewed plan").
- For a small fix: no task list in the ask, and a report at the end that names the tasks done.
- For a two-line edit: the report shows the change itself and the result of its check.
- For larger work with no design choice: one ask on a plan that says what the review found.

**Not included**

- Any change to the acceptance at the end of work beyond simple.
- Any change to how work is rated, or to the three ratings themselves.
- A list of the parts affected in the ask for simple work: the planner lists them after your yes, and the ratings and what the item says are what bound the work.
- A second pair of eyes on work done in place: its narrow test and the report that shows the change stand in for one.
- Skipping the item for the smallest work: it still has one, so every change can be traced to your yes.

### If you say yes

- The wanted item is recorded: item 1, The ratings decide where you are asked and who plans the work (simple-work-approved-by-its-item).

Recommended next step: Go on with this change: the corrected plan is checked by its planner against the findings, then built. Nothing else depends on it.
## How it was worked out
The owner approved the item and its plan ("approve."). The plan review then found two things in the item (its findings 2.9 and 2.1): the rewritten planning requirement said nothing is built until the owner approves a plan, which is untrue of simple work, whose plan the owner is never asked about; and the test for work done in place let an edit of a setting change the list of safe files itself, the project's check or its publishing setting. The item is corrected for both and for nothing else. Nothing was ruled out by the owner in this round.

## Research relied on
- Report 64: in the outside schemes the list that sets the lowest tier is owned apart from the one making the change, and the proposer cannot approve; that is why an edit to the list or to a guard is shut out.
- The plan review of this change (entry 2 in the plan's ledger), findings 2.1 and 2.9.

## Capabilities and overlaps
No capability is added and no requirement moves. The two edits are in planning (when nothing of a plan is built) and proportion (the test for work done in place and what the kit checks), where those requirements already are. Overlaps: none new; the open plan card-lines-kept is kept apart as before.

## Why these items
One item, as approved; this is a correction of its text.

## What comes next
Go on with this change: the corrected plan is checked by its planner against the findings, then built. Nothing else depends on it.

## Follow-ups read
- planning-takes-one-of-two-paths-an-optio-20261208 (owner-approvals): taken up by this item, as before.
- a-change-that-adds-a-setting-cannot-use-20261208 (planning): left; the plan review filed it, and this change now works round it by a follow-up of its own.
- the other open follow-ups for these capabilities: not applicable to these two edits.

---

entry: 33
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-08
session: 01a253d9-deb3-7229-aeb3-acea6359ccb8
authority: approve.
base: cd68e245b
summary: The move carries every history file into the project, whatever its ignore rules
concerns: move-keeps-ignored-files (distribution)
checked: 2026-12-08T22:54:00.553Z
recorded: 2026-12-08T22:55:21.358Z

## Approved
- item move-keeps-ignored-files

## Shown to the owner
First look (a first guess): risk low, openness low, reach low.

### Item 1 of 1: The move carries every history file, whatever the ignore rules

- Capability: distribution (existing)
- Depends on: nothing

**Contributes to**

- distribution: a project on the old kit can be moved to govkit even when its own ignore rules match the history folder or files in it.
- Objective: Outcome — the move delivers the project the owner approved, with its history whole, without the owner changing the project's own ignore rules.

**Why**

The move of dagster-etl stopped before committing: that project ignores a folder named history for its own runtime files, so none of the 4,376 old-kit files moved under history were taken in. Any project with such a rule cannot be moved today.

**What changes**

- Every file the old kit's folders hold in the project's history arrives under history, tracked and byte for byte the same, even when the project's ignore rules would match it.
- The project's ignore rules are not changed by the move.
- Files in those folders that were never tracked stay untracked, as today.

**You will see**

- The dagster-etl move finishes, and its move branch holds all 4,376 history files.
- A test of the move with an ignore rule for history passes.

**Not included**

- It does not change the project's ignore rules or the line-ending check the move already makes.
- It does not change how the move reads specs, groups capabilities or treats branches.

### If you say yes

- The wanted item is recorded: item 1, The move carries every history file, whatever the ignore rules (move-keeps-ignored-files).
## What it serves
distribution: a project on the old kit can be moved to govkit even when its ignore rules match the history folder.
- the-skill-md-error-table-row-for-check-r-20261208: left (another part of the refusal table)
- release-when-the-kit-s-check-fails-name-20261208: not applicable
- windows-change-approval-does-not-recogni-20261207: not applicable
- project-check-runs-without-installed-dep-20261207: not applicable
- follow-ups-filed-by-the-move-are-labelle-20261207: left (labels, not the files moved)
- a-project-updated-to-a-release-that-know-20261207: not applicable
- a-change-to-the-move-helper-landed-while-20261207: left; no move is in flight now (the dagster-etl move was undone before this change), so this change cannot alter one
- when-the-fifth-project-has-moved-from-th-20261206: not applicable
- the-project-settings-reader-has-no-test-20261206: not applicable
- the-move-s-survey-could-list-every-place-20261206: not applicable
- the-move-from-the-old-kit-carries-a-proj-20261206: not applicable
- git-store-mjs-and-install-mjs-now-import-20261206: not applicable
- finish-gives-no-account-of-what-it-alrea-20261206: not applicable (done by an earlier change; this one keeps the refusal before the commit)
- an-update-skips-a-project-whose-main-che-20261206: not applicable

---

entry: 34
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
authority: A [to: approve this item now and plan it; then this session scopes the SDK sequence as its own planning]
base: aab88376a
summary: One wanted item in sessions: a project's own tool hands work to a worker through the kit, outside any plan, with the Paseo 0.20 start repaired alongside
concerns: general-hand-over (sessions)
checked: 2026-12-09T02:00:01.892Z
recorded: 2026-12-09T02:11:46.330Z

## Approved
- item general-hand-over

## Shown to the owner
First look (a first guess): risk middle, openness high, reach middle.

### Item 1 of 1: A project's tool can hand work to a worker through the kit

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: work handed on by a project's own tool comes back to the session that handed it, as the kit's own hand-overs do.
- Objective: Cost: one way of starting and watching workers serves the kit and the projects' own tools, so it is built and repaired once, with an interface chosen as the first piece of a kit projects build their own agent tools on.

**Why**

dagster-etl's data-change tool lost its way to start workers and reviewers when the old kit was removed. The owner wants it to reuse how govkit starts and watches workers, not keep a second copy of that code.

**What changes**

- A project's own tool can start a worker on instructions it supplies, in a folder and on a model and effort it names, outside any govkit plan.
- The session that ran the tool is told when the worker ends, and is woken to check it if it has not ended by twice the expected time, as with the kit's own hand-overs.
- The worker's result lands in a file the tool names, with a line of what the worker cost; the worker's session is then closed.
- The kit writes nothing into its own records for such a hand-over; the tool keeps its own records and approvals.
- The hand-over is a documented interface, the first piece of a kit projects build their own agent tools on: a project's code can rely on it from one release to the next, and a change to it is announced in the release.
- A worker can again be started through Paseo 0.20, which today refuses the kit's start.

**You will see**

- From a scratch folder, with no govkit plan, one command starts a worker on a short instructions file; the session that ran it is told when it ends, the result file holds the worker's answer and the command prints its cost.
- The same on a host without Paseo: the command says it cannot be told and names the command that waits for the worker.

**Not included**

- A worktree on a branch the tool names (such as `project/<name>`): dagster-etl already makes its own worktree; the hand-over opens the host's workspace for whatever folder it is given.
- The old kit's planner mark and launch-approval setting: nothing replaces them, as govkit tells the handing session directly and the owner's approval stays in the tool's own records.
- dagster-etl's tool adopting the command: that is dagster-etl's own work, after a release.
- Checking the content of the result: the tool judges its own result.
- The rest of a kit for projects' own agent tools (a project's own governed process, more hosts, several workers at once): recorded as a follow-up to scope as a whole later.

Planner: when you say yes, it starts on the strong-planner (claude-bridge/claude-opus-5-5 · medium), picked by the ratings: openness high, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, A project's tool can hand work to a worker through the kit (general-hand-over).

Recommended next step: Plan general-hand-over now. It depends on nothing; the open change simple-work-approved-by-its-item does not need to finish first. dagster-etl's tool can adopt the command once a release with it is cut and installed there, which is dagster-etl's own work.
## How it was worked out
The owner, in the dagster-etl main session on 2026-12-08: "can we have etl change reuse govkit mechanics? the way that govkti orcehstrates workers?", choosing "A" (reuse in three steps: repair dagster-etl's checks, done; add a general hand-over to govkit, this work; dagster-etl's tool adopts it, later); on 2026-12-09: "Start both please". Proposed from the research: a hand-over outside any plan that reuses the kit's start, finish notice, timed check, cost line and close and writes nothing into govkit's records; no worktree command, since dagster-etl already makes its project/<name> worktree; no counterpart of the old planner mark or launch-approval setting; on a host without Paseo, the same wait as the kit's own hand-overs. The Paseo 0.20 start fault is taken in because the new command starts workers through the same code. Asked how this relates to the owner's idea of making the kit an SDK projects build agentic apps on (action framework and session orchestration), the owner chose "A": keep this item small but build it as the SDK's first piece, a documented interface kept across releases, and record the SDK as its own follow-up (an-sdk-projects-use-to-build-their-own-a-20261209) to scope as a whole later. Ruled out: scoping the SDK first, and merging this item with project-defined-processes.


## Research relied on
- 71 (this action's report): the launcher is already shaped for any caller, but the plan-bound hand-over ties its start, take-in and close to an open plan, so the plan-free one is built beside it; dagster-etl needs a card, folder, model, result file, notice and close, keeps its own records and approvals, and already makes its own worktree; the open change shares only the planner functions of the hand-over code.
- 40 and 42: the finish notice reaches the handing session 1-2 s after a worker ends, and needs no plan.


## Capabilities and overlaps
- sessions (existing): the requirement says how work passes to a worker and comes back to the session that handed it, which is this capability's purpose; it is filed by its THEN (the handing session is told and the result comes back). project-processes was considered: it is about a project declaring a governed process of its own, which this item does not do.
- The SDK idea: sent on as the follow-up an-sdk-projects-use-to-build-their-own-a-20261209, on the owner's "A".
- Item project-defined-processes: kept apart. It declares a whole governed process; this item gives only the hand-over a project's tool or such a process could call.
- Open plan simple-work-approved-by-its-item: kept apart. The boundary: this item adds its own code beside the plan-bound hand-over and changes the launcher's start; that plan changes the planner start and planner brief in the hand-over code and the command list; the two meet only in the command list, a textual merge.


## Why these items
One item: the hand-over and the Paseo 0.20 repair are one outcome for the owner, since the hand-over cannot be shown working on this host without the repair. A worktree command was left out as not needed.


## What comes next
Plan general-hand-over now. It depends on nothing; the open change simple-work-approved-by-its-item does not need to finish first. dagster-etl's tool can adopt the command once a release with it is cut and installed there, which is dagster-etl's own work.


## Follow-ups read
- an-sdk-projects-use-to-build-their-own-a-20261209: left; recorded in this action, to be scoped as a whole later; this item is its first piece.
- a-general-hand-over-a-project-s-own-tool-20261208: taken up by general-hand-over.
- worker-launch-fails-with-paseo-0-20-it-p-20261209: taken up by general-hand-over (same start code).
- for-simple-work-main-session-executor-me-20261208: left; the open change simple-work-approved-by-its-item covers it only in part (it starts a planner for simple work, not an executor as a sub-agent without a workspace).
- hand-over-and-cost-recording-work-only-u-20261204: left; the new command runs under the same two launchers.
- the-kit-omits-the-background-mark-so-a-w-20261208: left; touches the same start code, a separate choice.
- when-govkit-open-and-the-route-that-star-20261208, the-text-a-worker-that-is-out-is-the-sam-20261208, status-shows-whole-minutes-only-a-hand-o-20261208, several-research-workers-can-be-out-for-20261208, govkit-design-md-what-the-kit-does-not-g-20261208, ask-paseo-s-makers-for-a-finish-notice-o-20261208, a-service-call-that-fails-with-no-error-20261208, a-research-worker-s-valid-result-is-refu-20261208, a-planner-whose-change-was-withdrawn-is-20261208, a-planner-on-a-stronger-profile-than-the-20261208, a-later-kit-command-closes-the-workspace-20261208: left; about the kit's own plan-bound sessions, not this item.


---

entry: 35
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-09
session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
authority: Yes [to: approve and stop; and record the settings-typo follow-up]
base: aab88376a
summary: The SDK sequence: general-hand-over (approved, in planning), then a new item public-interface in distribution, then project-defined-processes, now made to wait on public-interface; no new capability
concerns: public-interface (distribution); project-defined-processes (project-processes)
checked: 2026-12-09T02:20:47.692Z
recorded: 2026-12-09T02:23:12.493Z

## Approved
- item public-interface
- item project-defined-processes

## Shown to the owner
First look (a first guess): risk middle, openness high, reach high.

### Item 1 of 2: A project can rely on the kit's public parts across releases

- Capability: distribution (existing)
- Depends on: general-hand-over

**Contributes to**

- distribution: a project kept current with the kit keeps working, because what it builds on is named and its changes are announced.
- Objective: Owner's time: an update of the kit does not break a project's own tool in ways the owner has to chase.

**Why**

A project's own tool can soon call the kit, but nothing says which of the kit's commands, files and layouts a project may build on, its documentation does not ship with a release, and a release does not say what changed. A project cannot tell whether an update will break its tool.

**What changes**

- The kit lists its public parts (the commands, files and folder layouts a project's own code may use), each marked stable or trial; everything else is internal.
- Every release holds the documentation of its public parts, and the commands a project's code calls can give their answer in a form a program reads.
- Every release says what changed in its public parts and what a project must do; a stable part is changed only with that notice.
- A test that ships with the kit checks the public parts, so a project and the kit can both see that they still hold.

**You will see**

- The list of public parts and their documentation inside an installed release, in a project's folder.
- A release whose notes name a change to a public part and what a project must do.
- The shipped test run in a project, passing.

**Not included**

- A project's own governed process: the item project-defined-processes, which comes after this.
- Hosts beyond Paseo and pi, several workers out at once, an inbox for the owner, a shipped trial tool: kept as follow-ups until a project asks for them.
- Making the kit's internal code a library: the public parts are commands, files and layouts.

### Item 2 of 2: A project can define its own governed process on the kit

- Capability: project-processes (existing)
- Depends on: release-install-update, item 1

**Contributes to**

- project-processes: is the capability's first item.
- Objective: Outcome: a project's own repeatable work runs with the same control as a change to the project.

**Why**

A project such as dagster-etl has repeatable work of its own, like a data change with fixed steps. Today it needs a separate toolkit, because a project can add rules to the kit's cards but not a process of its own.

**What changes**

- A project can declare a process of its own: its steps, what each must record, and where it stops for the owner.
- The kit runs that process with the same guarantees as its own actions.
- A project's process adds to the kit and never changes the kit's own parts.
- An update of the kit says whether a project's process still fits.

**You will see**

- A sample project that declares one small process, started and finished through the kit's commands, with its records complete.

**Not included**

- Moving dagster-etl's ETL change onto it: that is dagster-etl's own work.
- The design: how a process is declared is decided when this item is planned.

Planner: when you say yes, it starts on the strong-architect (claude-bridge/claude-fable-5-2 · medium), picked by the ratings: openness high, reach high (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, A project can rely on the kit's public parts across releases (public-interface); item 2, A project can define its own governed process on the kit (project-defined-processes).

Recommended next step: Approve and stop: nothing to plan now. general-hand-over is in planning; public-interface depends on it and is best planned once the hand-over's form is settled, then project-defined-processes. The owner said the SDK should be scoped as a whole, and dagster-etl's wait on the hand-over is what matters first.
## How it was worked out
While scoping general-hand-over on 2026-12-09 the owner asked: "Can you consider how this relates to other items and follow ups . For example, the idea of making the kit an sdk that projects can use to build agentic apps using the action framework model inckudifn session orchestration", chose "A" (keep general-hand-over small but build it as the SDK's first piece; record the SDK as a follow-up), then asked "Why not the sequence toward the sdk idea" and chose "A": approve general-hand-over and plan it, then scope the SDK sequence here, as its own intent, expected as a new capability with ordered items with project-defined-processes placed in it. The research found that the three halves already have homes: the hand-over in sessions, the promise that a project's code keeps working across releases in distribution, a project's own process in project-processes; so no new capability is proposed, and the sequence is three items in order. Machine-readable output for the commands a project's code calls was folded into public-interface. Left as follow-ups, since no project asks for them: hosts beyond Paseo and pi, several workers at once, an inbox, a shipped trial tool, authority by surface.


## Research relied on
- 75 (this action's report): the card format, checker and renderer are separable but running an action is tied to govkit's plans and five fixed actions; the launcher is caller-shaped; no documentation, test or release note ships in a release, so general-hand-over's promise of a documented interface kept across releases has no home; only dagster-etl is waiting, and only on the hand-over; outside SDKs grew the run loop first, declared workflows later, and keep one stable layer with marked trial and internal parts, warning against a wide first surface.
- 71: the plan-free hand-over is built beside the plan-bound one.
- 13: the old kit's domain-packs idea (a core plus packs that add and never edit, a pinned core version), left at its intent and not taken up in govkit.


## Capabilities and overlaps
- distribution (existing) holds public-interface: its THEN is about what a project sees after an update (its code still works, or the release says what to do), which is the capability's purpose, "kept current there". It leaves out how a part is used (sessions, project-processes).
- project-processes (existing, purpose approved 2026-12-06) keeps project-defined-processes; its scope already says a project adds its own steps, records and routes and never changes the kit's five actions.
- sessions (existing) holds general-hand-over, approved and in planning; not changed here.
- No new capability: test 3 of the capabilities rule files each requirement by its THEN, and each THEN fits one of these three; a capability for "the SDK" would hold no requirement of its own.
- Overlap with general-hand-over: kept apart. Its item promises its own command is documented, kept across releases and announced when changed; public-interface makes that hold for every public part, with the list, the shipped documentation and test, and the release notice. The boundary: general-hand-over documents and announces its own command in whatever way its plan settles; public-interface makes the general mechanism and lists the hand-over in it. public-interface depends on general-hand-over.
- Overlap with project-defined-processes: kept apart, now ordered after public-interface (its Depends on gains public-interface).
- Open plan simple-work-approved-by-its-item: none; it does not touch release, install or the public parts.


## Why these items
- general-hand-over (approved): the orchestration half, what dagster-etl waits for.
- public-interface (new): makes the promise that a project's code can rely on the kit hold for every public part; neither other item does this, and without it each new public part is a one-off promise.
- project-defined-processes (existing, changed only in what it depends on): the action-framework half; it is a second, larger public surface, so it comes after the promise exists.
Three outcomes the owner can accept one at a time; joining any two would make one change carry two unrelated risks.


## What comes next
Approve and stop: nothing to plan now. general-hand-over is in planning; public-interface depends on it and is best planned once the hand-over's form is settled, then project-defined-processes. The owner said the SDK should be scoped as a whole, and dagster-etl's wait on the hand-over is what matters first.


## Follow-ups read
- an-sdk-projects-use-to-build-their-own-a-20261209: taken up by public-interface (its scope now lives in the sequence of three items).
- a-project-updated-to-a-release-that-know-20261207: left; it bears on public-interface (an older kit refuses newer settings keys) and its planning should read it.
- windows-change-approval-does-not-recogni-20261207: left; a host extension reads the kit's plan folder layout, which public-interface may list as a public part.
- the-skill-md-error-table-row-for-check-r-20261208, release-when-the-kit-s-check-fails-name-20261208, project-check-runs-without-installed-dep-20261207, follow-ups-filed-by-the-move-are-labelle-20261207, a-change-to-the-move-helper-landed-while-20261207, when-the-fifth-project-has-moved-from-th-20261206, the-project-settings-reader-has-no-test-20261206, the-move-s-survey-could-list-every-place-20261206, the-move-from-the-old-kit-carries-a-proj-20261206, git-store-mjs-and-install-mjs-now-import-20261206, finish-gives-no-account-of-what-it-alrea-20261206, an-update-skips-a-project-whose-main-che-20261206: left; about the move, the release check or the update's own workings, not the public parts.
- several-research-workers-can-be-out-for-20261208, hand-over-and-cost-recording-work-only-u-20261204, an-escalation-ladder-and-an-inbox-where-20261207, the-scratch-trial-becomes-a-tool-one-com-20261207, for-simple-work-main-session-executor-me-20261208, a-code-design-standard-ownership-of-stat-20261207: left as later SDK pieces; no project asks for them now.


---

entry: 36
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-09
session: 01a25892-7c2a-769f-982f-7a4750b69cc9
authority: Yes
base: aab88376a
summary: A new item narrows this change to the launcher repair for Paseo 0.20; the general hand-over item stays wanted for the wider toolkit planning
concerns: launcher-shows-paseo-errors (sessions)
checked: 2026-12-09T03:15:40.676Z
recorded: 2026-12-09T03:18:17.762Z

## Approved
- item launcher-shows-paseo-errors

## Shown to the owner
First look (a first guess): risk middle, openness high, reach middle.

### Item 1 of 1: Workers start on Paseo 0.20, and a failed start says why

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: every hand-over reaches Paseo through its current option, and a start Paseo refuses is reported with Paseo's own reason.
- Objective: Owner's time: a failed start says what to fix, instead of the owner or an agent starting the worker by hand.

**Why**

On this host the kit's worker start can fail with only Paseo's deprecation warning as the reason, so the real cause is hidden and workers are started by hand. The kit also still uses the option Paseo has deprecated.

**What changes**

- The kit starts workers through Paseo's current option, so Paseo prints no deprecation warning.
- When Paseo refuses to start a worker, the kit reports Paseo's own reason (such as a model not found), not its warning or workspace note.
- Everything else about starting a worker stays as it is.

**You will see**

- A hand-over on this host starts its worker and prints no Paseo warning.
- A hand-over asked to use a model the host does not offer fails with Paseo's own message naming the model.

**Not included**

- The general hand-over for a project's own tool (item general-hand-over): it stays wanted, for the planning of the wider toolkit, with etl-change as its first user.
- The background mark of a workspace (open follow-up the-kit-omits-the-background-mark-so-a-w-20261208).

Planner: when you say yes, it starts on the strong-planner (claude-bridge/claude-opus-5-5 · low), picked by the ratings: openness high, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Workers start on Paseo 0.20, and a failed start says why (launcher-shows-paseo-errors).

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## What it serves
sessions: a start the host refuses is reported with the host's own reason, and starts use Paseo's current option.
- worker-launch-fails-with-paseo-0-20-it-p-20261209: taken up by launcher-shows-paseo-errors.
- the-kit-omits-the-background-mark-so-a-w-20261208: left; a workspace flag, not this item.
- at-the-meaning-stage-a-planner-in-the-ch-20261209: left; offered to the owner, not this item.

---

entry: 37
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258bc-93b8-71b7-b9bf-d8c8e380cfd2
authority: Yes
base: 8e9f17b27
summary: Three one-line rules of this project in its settings: a plan that changes kit text proves each sentence and the least growth, and both reviews check it
concerns: kit-text-changes-are-proved (planning)
checked: 2026-12-09T03:22:55.304Z
recorded: 2026-12-09T03:30:48.149Z

## Approved
- item kit-text-changes-are-proved

## Shown to the owner
First look (a first guess): risk low, openness low, reach low.

### Item 1 of 1: Every change to the kit's text is proved against its principles

- Capability: planning (existing)
- Depends on: nothing

**Contributes to**

- planning: a plan that edits the kit's own text carries the proof that the text belongs where it is put and is as short as it can be.
- Objective: Cost and Self-improvement. Text that agents must read is kept small, and each change leaves the kit no heavier than it must be.

**Why**

The kit's cards and rules have grown fast: the planning card went from 8 KB to 33 KB in five days. Nothing made a planner show that new text could not have been a command or a record instead, or that it added as little as possible.

**What changes**

- At the start of planning, in this project only, the planner is told: a plan that adds or changes text in a card, a rule, a template or a standard proves, sentence by sentence, that no command and no record can hold it, gives each file's size before and after, and shows that the total growth is the smallest that serves the item, naming what was removed to pay for it.
- At the start of a plan review and of a delivery review, in this project only, the reviewer is told: check each row of that proof against the placement guide; growth that a command or a record could hold is a finding.
- These are three one-line rules of this project's own, in its settings. No other project receives them.

**Why this is the least that does it**

Three lines in one settings file, using what the kit already offers for a project's own rules. Anything smaller would leave the reviews without the instruction, so the proof would be written and never checked.

**You will see**

- The three lines in the project's settings file.
- The next time planning or a review starts here, the line printed under the project's own rules for that action.

**Not included**

- Any measured size limit or refusal by a command: that is the work kit-text-principles, now being researched.
- A required section in the plan record with sizes the command fills in: also kit-text-principles.
- Trimming the planning card.
- Any change to a requirement, a card, a rule or the placement guide.

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Every change to the kit's text is proved against its principles (kit-text-changes-are-proved).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

How it goes: as work small enough to do in place. This session makes the edit itself, on a branch of its own. The edit is checked against the files the project lists as safe to edit in place, the project's check is run, and it is merged and published as the project's policy says, with no further ask. You are next told when it is merged, in a report that shows the change.
## Actions that need a yes
none known

## What it serves
planning: how a plan that delivers an item is written; here, what a plan that edits the kit's own text must show.

Open follow-ups for planning, read (titles and first lines):
- the-messages-of-the-mark-show-the-look-i-20261208: not applicable, it concerns other parts of planning than the proof for kit text
- the-live-check-standard-asks-that-a-live-20261208: not applicable, it concerns other parts of planning than the proof for kit text
- record-submit-checks-a-plan-s-scenario-t-20261208: not applicable, it concerns other parts of planning than the proof for kit text
- each-task-s-proof-covers-only-its-own-fi-20261208: not applicable, it concerns other parts of planning than the proof for kit text
- a-test-for-the-two-10-2-items-that-have-20261208: not applicable, it concerns other parts of planning than the proof for kit text
- a-change-that-adds-a-setting-cannot-use-20261208: not applicable, it concerns other parts of planning than the proof for kit text
- the-planner-is-shown-for-each-file-a-tas-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- the-plan-check-in-record-submit-record-c-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- stale-texts-after-levels-the-where-here-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- on-the-simple-path-the-plan-draft-s-task-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- make-the-record-check-s-rows-plangap-ana-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- a-way-for-a-scratch-project-to-be-given-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- a-wanted-item-is-the-first-section-of-it-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- a-planning-hand-over-can-open-with-a-ver-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- a-plan-s-scenario-table-needs-a-row-for-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- a-plan-has-no-command-to-add-or-revise-o-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- a-follow-up-can-be-merged-into-another-i-20261207: not applicable, it concerns other parts of planning than the proof for kit text
- work-whose-result-a-person-reads-or-uses-20261206: not applicable, it concerns other parts of planning than the proof for kit text
- a-follow-up-filed-from-a-project-the-lis-20261206: not applicable, it concerns other parts of planning than the proof for kit text
- show-the-wanted-items-as-one-dependency-20261205: not applicable, it concerns other parts of planning than the proof for kit text

---

entry: 38
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-09
session: 01a258bc-93b8-71b7-b9bf-d8c8e380cfd2
authority: Yes
base: f6d63824d
summary: Several research workers can be out for one change at once, each on its own questions; tasks and reviews stay one at a time
concerns: research-workers-run-side-by-side (sessions)
checked: 2026-12-09T04:02:11.446Z
recorded: 2026-12-09T04:04:28.407Z

## Approved
- item research-workers-run-side-by-side

## Shown to the owner
First look (a first guess): risk middle, openness low, reach middle.

### Item 1 of 1: Several research workers can be out for one change at once

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: work handed to workers comes back whole when several are out for one change at once.
- Objective: Cost and Owner's time: research finishes sooner, so the owner waits less for a plan, at the same cost.

**Why**

A planner can have only one worker out for a change, so independent research questions are answered one after another. The audit of the kit's text, six questions, would take six hours in a row instead of one or two side by side.

**What changes**

- A planner can hand research questions to a second or third worker while the first is still out, each on its own questions.
- A question already held by a worker that is still out cannot be handed to another.
- Every report that comes back is kept, even when two come back together; none is lost or mixed into another.
- Each worker's check timer says which questions it holds, so the owner can tell them apart in the app.
- Tasks and reviews still run one worker at a time, and none starts while research is out, nor research while they are.

**You will see**

- Two research workers for one change shown as out at once in the app, each with its own timer named by its questions.
- Both reports in the change's research when both have come back.

**Not included**

- Tasks or reviews run side by side.
- A limit on how many research workers may be out at once.
- Handing several workers in one command.

Planner: when you say yes, it starts on the normal-planner (claude-bridge/claude-opus-5-5 · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Several research workers can be out for one change at once (research-workers-run-side-by-side).

Recommended next step: Work on this item now: it shortens the audit of kit text, which the owner has asked for. It depends on nothing. Its plan is reviewed by a fresh reviewer before the owner approves it.

How it goes: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner, 2026-12-09: "Can we make a quick change to allow multiple research workers at once. This was a kit regression." The old kit did run research and tasks side by side; govkit left it out on purpose on 2026-12-04 (PLAN step 7f, "One worker at a time for a change") and the owner asked again on 2026-12-08 ("can a planning or main session dispatch multipel conurrent workers?", answered "A": research first). The scope is research only, as that follow-up proposed.

## Research relied on
- The research report for question 1 of this plan (research-20261209035322): one gate refuses any second worker; results are appended to one draft with no lock over the file (a loss is possible when two take-ins run in two processes); nothing marks a question as handed; each worker already has its own timer, but all share one name; tasks share one folder and reviews one slot, so they cannot run side by side safely; no requirement says one at a time.

## Capabilities and overlaps
sessions: how work passes to workers and comes back; the new requirement is about workers out at once, so it belongs there, beside "A worker that is out can be seen" (R6) and "One session owns a piece of work at a time" (R9), which it leaves true. research: its requirement on handing questions to a worker (R4) stays true. Overlap: the open plan kit-text-principles hands research and will benefit; kept apart. general-hand-over (merged) is untouched.

## Why these items
One item: research side by side is one outcome the owner can accept on its own. Tasks side by side is a separate, larger outcome, left to a later item if wanted.

## What comes next
Work on this item now: it shortens the audit of kit text, which the owner has asked for. It depends on nothing. Its plan is reviewed by a fresh reviewer before the owner approves it.

## Follow-ups read
- several-research-workers-can-be-out-for-20261208: taken up by research-workers-run-side-by-side.
- only-one-research-worker-can-be-out-for-20261209: taken up by research-workers-run-side-by-side.
- Other open follow-ups for sessions: left; none bears on workers out at once.

---

entry: 39
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258ea-2891-7389-a047-b58d16c08701
authority: Yes and keep the follow ups
base: f6d63824d
summary: Three wanted items for test cost: the kit suite back in its limits, small tests by default, and the kit logic tested in memory
concerns: kit-suite-within-budget (review); small-tests-by-default (review); kit-logic-testable-in-memory (review)
checked: 2026-12-09T04:39:55.711Z
recorded: 2026-12-09T04:41:27.672Z

## Approved
- item kit-suite-within-budget
- item small-tests-by-default
- item kit-logic-testable-in-memory

## Shown to the owner
First look (a first guess): risk middle, openness middle, reach middle.

### Item 1 of 3: The kit's own tests run within the limits its guide already sets

- Capability: review (existing)
- Depends on: nothing

**Contributes to**

- review: the check the delivery review runs is short again, so a change is not held up waiting for it.
- Objective: Cost and Owner's time: every change pays the check, so a shorter one saves on every change (priority 1).

**Why**

The kit's check takes 6 to 8 minutes on every change, against its guide's 3 minutes and 1 minute per file; six files are over. Most of the time is the same scratch repository rebuilt for each test, real waits, and cases that only check wording.

**What changes**

- A costly starting state is built once per run and copied for each test, instead of rebuilt each time.
- Tests no longer wait on the real clock.
- Tests that only check the exact wording of cards or messages, and cases that repeat another's proof, are removed; every behaviour that had a test still has one.
- The settings and the testing guide give the same time limits.
- Files whose tests truly need real merges and clones, and still exceed their limit, are put to you with their times: trim them, or allow them over the limit.

**You will see**

- The report of this change gives the check's time and each file's time against the limits.
- A list of the tests removed and, for each, the test that still covers its behaviour.

**Not included**

- Reworking the kit's code so tests run in memory: the item `kit-logic-testable-in-memory`.
- New rules or checks for how tests are written: the item `small-tests-by-default`.
- Test suites of hosted projects.

### Item 2 of 3: New tests are small by default; the check flags those that aren't

- Capability: review (existing)
- Depends on: item 1

**Contributes to**

- review: the delivery check reports what each test file costs, so a slow new test is seen and settled at review instead of later.
- Objective: Self-improvement and Cost: test suites stay proportional in every project on the kit (priority 1).

**Why**

The testing standard already asks for small tests, but nothing checks it, it says nothing about how code should be shaped so a small test is possible, and agents copy the nearest existing test. So every change adds slow tests, here and in projects like dagster-etl.

**What changes**

- The delivery check reports each test file's time against its limit, where the project's test runner gives it, and the report to you shows how much time the change added or saved.
- A new or changed test file over its limit is a point the reviewer must settle, not only a note for later.
- The testing standard gains three short rules: a decision that can be a plain function is one, with file, git and clock work kept at the edge; a test does not sleep on the real clock; a test that needs a real repository or service says why. Wording that repeats them is removed, so the standard does not grow on balance.
- Agents get a working example and a helper to copy for the cheap kind of test.

**You will see**

- In the report of a change: the check's time, the seconds added or saved, and any file over its limit.
- The testing standard no longer than before, with the three rules in it.

**Not included**

- Failing or stopping a change for being over a time limit: it is settled at review.
- Choosing tests by which files changed, or new test lanes.
- Reworking existing code or tests to the new rules: the items `kit-suite-within-budget` and `kit-logic-testable-in-memory`.
- Code-quality rules beyond what makes tests small (size of files, layering).

### Item 3 of 3: The kit's decisions are tested in memory; real git only where needed

- Capability: review (existing)
- Depends on: item 2

**Contributes to**

- review: the check stays short as the kit grows, because most tests run in memory.
- Objective: Cost and Self-improvement: a clean, modular kit that is cheaper to change and test (priority 1, code quality).

**Why**

Most of the kit's logic is mixed with file and git work in very large functions, so even a test of one decision has to build a whole scratch repository. About half the cases in the six slowest files test a decision a plain function could answer in milliseconds.

**What changes**

- The kit's decisions (what to route, what to refuse, what packet or report to write) are plain functions, with file and git work at the edges.
- Their tests run in memory; tests with a real repository remain only for merges, branches, worktrees and clones.
- The work goes area by area, starting with the hand-over packets and the completion report, which the research found cheapest to separate.
- The kit behaves exactly as before.

**You will see**

- The check's time falling in each change's report, and the number of tests that build a repository going down.
- No change in what the kit does or prints.

**Not included**

- A rewrite of the whole kit in one change.
- Hosted projects' code: their own items, once this shows the pattern works.

Planner: when you say yes, it starts on the strong-planner (claude-bridge/claude-opus-5-5 · medium), picked by the ratings: openness middle, reach middle (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, The kit's own tests run within the limits its guide already sets (kit-suite-within-budget); item 2, New tests are small by default; the check flags those that aren't (small-tests-by-default); item 3, The kit's decisions are tested in memory; real git only where needed (kit-logic-testable-in-memory).

Recommended next step: Plan `kit-suite-within-budget` now: it is cheap, needs no code change, and depends on nothing. Then `small-tests-by-default` (after it, from a clean baseline), then `kit-logic-testable-in-memory` (after the rule on where decisions live). The owner said tests and code quality are priority 1, and asked for the smallest set of rules.

How item 1 goes, the one to begin on: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner's request (strategy session, 9 Dec): priority 1 is "rules/governance of code quality and structure and tests … test suites that are proportional, lightweight and don't grow out of hand and break my workflow", a priority for govkit itself and for projects like dagster-etl. Of the proposed order the owner chose step 2: "Ok start 2". A first draft of three items (a new budget rule, the suite cut back, a fast lane) was dropped after the owner asked whether the testing standard already covers it: it does (levels, lanes, per-file and run limits, owner decides limits), and workers already run only their task's tests. The owner asked whether the slowness comes from the code's structure and how to get agents to write small tests, and approved redrafting as: the suite back in its limits, guardrails so new tests stay small, the code reworked for in-memory tests ("Okay, I approve that, but please do a little bit more research … we want the smallest possible set of rules").

## Research relied on
- First report on test-budget (questions 1 to 3): 32 files, 750 cases, 805 s file by file, six files over the guide's 60 s; settings 300 s against the guide's 180 s; most time is repeated repository setup and real sleeps.
- Second report on test-budget (questions 4 to 6): about 105 of 188 cases in the six slowest files test a decision a plain function could answer; a snapshot of one helper cut one file by 26%; the plain-logic plan reader runs 169 cases in 0.5 s; the standard has no rule on code structure and its small-test, wording and fixture paragraphs are not enforced; agent tool guidance and one study favour short rule files plus checks run by a command. This shaped the three items and the three-rule limit.

## Capabilities and overlaps
- review (existing): it holds the delivery check and the project's check (R4); the test-cost report belongs beside them. No new capability.
- The one added requirement touches no requirement another wanted item changes. The kit-text proof (kit-text-changes-are-proved, in progress) governs the size of card and standard text; small-tests-by-default must pass it for the standard's three rules: kept apart. Test rules for hosted projects beyond the report are left for later.

## Why these items
- kit-suite-within-budget: removes the waste in the kit's own tests with helper changes only; changes no requirement.
- small-tests-by-default: stops the waste returning in every project, by a check and three short rules; it adds the requirement.
- kit-logic-testable-in-memory: the larger code-quality rework; it changes code, not tests or rules. Each is one outcome the owner would accept on its own.

## What comes next
Plan `kit-suite-within-budget` now: it is cheap, needs no code change, and depends on nothing. Then `small-tests-by-default` (after it, from a clean baseline), then `kit-logic-testable-in-memory` (after the rule on where decisions live). The owner said tests and code quality are priority 1, and asked for the smallest set of rules.

## Follow-ups read
- Taken up: the four "check ran long" follow-ups, case-tests-pin-prose-headings-of-rules-t-20261207 and the two "proof ran long" follow-ups (kit-suite-within-budget); the-testing-standard-is-distilled-what-t-20261207 and the-everyday-test-run-was-over-its-180-s-20261207 (small-tests-by-default).
- Left: at-delivery-a-task-s-proof-is-not-run-on-20261209, the-testing-standard-says-agents-never-r-20261208, a-project-s-slow-lane-runs-apart-from-th-20261206, each-task-s-proof-covers-only-its-own-fi-20261208 (who runs which tests and the slow lane; later work). Other open follow-ups for review are not about test cost: not applicable.

---

entry: 40
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258bc-93b8-71b7-b9bf-d8c8e380cfd2
authority: A
base: 8e9f17b27
summary: The principles of kit text bind and its size can only fall without the owner's yes; plans prove new text; the cards, rules and templates are trimmed to what the audit kept; starts show only what their stage needs
concerns: kit-text-principles-bind (kit-text); kit-text-changes-show-proof (kit-text); cards-trimmed (kit-text); rules-trimmed (kit-text); templates-trimmed (kit-text); starts-show-only-what-is-needed (kit-text); purpose kit-text
checked: 2026-12-09T04:59:46.250Z
recorded: 2026-12-09T04:59:52.008Z

## Approved
- purpose kit-text
- item kit-text-principles-bind
- item kit-text-changes-show-proof
- item cards-trimmed
- item rules-trimmed
- item templates-trimmed
- item starts-show-only-what-is-needed

## Shown to the owner
First look (a first guess): risk middle, openness middle, reach middle.

### New capability: kit-text

The text the kit gives an agent to read (its cards, rules, record templates, standards and the rules every session loads): where each sentence lives and how much of it there is.

### Item 1 of 6: The principles of kit text bind, and it cannot grow without your yes

- Capability: kit-text (new)
- Depends on: nothing

**Contributes to**

- kit-text: the principles become requirements, and a size limit holds each file and what each stage shows.
- Objective: Cost and Outcome: every session reads less, and an agent follows a text it can hold whole.

**Why**

The seven principles of where kit text lives bind nothing today, and the cards and rules alone grew from 29 KB to 96 KB in six days. The audit found that only about 40% of the kit's 175 KB of text has a reason to be where it is.

**What changes**

- The seven principles are requirements of the kit, so a sentence that breaks one is a finding at any review.
- Each card, rule, record template and standard, and the text each action shows at each stage, has a recorded size limit, and the project's check fails when a change goes over it.
- A limit can only fall: a change that makes text smaller lowers its limit, and a raise is put to you by name, with the old and new size, and merged only on your yes.
- A new file of kit text comes with its limit, given with your yes.

**You will see**

- A change that adds a paragraph to a card without lowering anything else fails the project's check, naming the card, its size and its limit.
- An ask that raises a limit names the file and both sizes.

**Not included**

- Trimming the text: the three trim items do that and lower the limits.
- Counting tokens: limits are in bytes, as vendors count.
- The text that commands print.

### Item 2 of 6: The six cards hold only what the audit kept

- Capability: kit-text (new)
- Depends on: item 1

**Contributes to**

- kit-text: the cards meet the principles, and their limits fall to the new sizes.
- Objective: Cost and Outcome: each action's card is a third of its size, holding only judgment that action needs.

**Why**

The six cards are 60 KB, and the audit found about 37 KB of it says what a command already does, repeats a rule, or has no reason; the same "worker that is out" block is pasted into four cards.

**What changes**

- Each card keeps only the sentences the audit kept; the planning card goes from about 33 KB to about 11 KB, the other five from about 27 KB to about 11 KB.
- The "worker that is out" text lives once, in a shared rule, instead of in four cards.
- Sentences that say what a command does go, and where the audit found the command does not yet say it, the command is made to say it first.
- Kept sentences with no evidence found are listed in the plan for you to keep or cut.

**You will see**

- The planning card at about 11 KB, and each other card at under half its size.
- An action run end to end on the trimmed cards, its records complete.

**Not included**

- A change to what the kit requires: only where each sentence lives, and whether it is needed.
- The text that commands print.

### Item 3 of 6: A plan that changes kit text shows its proof

- Capability: kit-text (new)
- Depends on: item 1

**Contributes to**

- kit-text: each change to kit text carries its proof, checked by the kit and shown to the owner.
- Objective: Owner's time and Outcome: you see the growth in the ask instead of finding it later.

**Why**

Nine plans changed kit text and none showed where each new sentence belongs; the three reviews that looked at placement approved text a command or a rule already held. Today's local rule asks for the proof in words only, and nothing checks it is there.

**What changes**

- A plan whose tasks change kit text has a section that gives each added or changed sentence, its place by the principles, and why no command or record can hold it.
- The kit fills in each file's size before and after, and the total growth, so the planner does not count it.
- The plan check refuses such a plan when the section is missing or a file it changes has no row.
- Your ask to approve the plan shows the total growth and what was removed to pay for it.
- The plan review and delivery review check the proof, replacing today's local rule.

**You will see**

- In the ask for a plan that edits a card: one line with the total growth and the files it changes, with their sizes before and after.
- A plan that edits a card with no proof is refused before it reaches you.

**Not included**

- A proof for text that commands print.
- Judging the proof by command: the reviewers judge it.

### Item 4 of 6: The rules and standards hold only what the audit kept

- Capability: kit-text (new)
- Depends on: item 1

**Contributes to**

- kit-text: the rules and standards meet the principles, and their limits fall to the new sizes.
- Objective: Cost: every session loads about half as much before it starts.

**Why**

The five shared rules keep only 23% of their text by the audit, and the ratings rule is mostly planning's text that a command already prints. The rules every session loads are 9.7 KB, of which 5.2 KB has a reason.

**What changes**

- The shared rules go from about 30 KB to about 7 KB, the ratings rule from about 16 KB to under 3 KB.
- The rules every session loads go from about 9.7 KB to about 5.2 KB, and this repository's own rules from about 8.8 KB to about 3.6 KB, with its out-of-date map of the standards corrected.
- The testing standard keeps what the audit kept, and the testing-guide template moves from the standards to the templates.
- Kept sentences with no evidence found are listed in the plan for you to keep or cut.

**You will see**

- The rules every session loads at about 5 KB, and the ratings rule at under 3 KB.
- A change run end to end on the trimmed rules, its records complete.

**Not included**

- A change to what the kit requires: only where each sentence lives, and whether it is needed.
- The text that commands print.

### Item 5 of 6: The start of an action shows only what its stage needs

- Capability: kit-text (new)
- Depends on: item 1

**Contributes to**

- kit-text: what an action shows at each stage is held to what that stage needs.
- Objective: Cost: each start costs a fraction of what it does today.

**Why**

A first start of planning prints about 109 KB, of which the card is 24 KB; the rest is every open follow-up (45 KB) and every research summary (28 KB), whatever the request is about.

**What changes**

- The start shows the follow-ups and research of the capabilities the request touches, and counts the rest, which can be fetched by one command.
- The start shows only the inputs its stage reads; the rest is named in one line each.
- The limit on what each stage shows falls to the new size.

**You will see**

- The first start of planning at a fraction of 109 KB for a request about one capability.
- A follow-up or research entry that the start did not print, fetched by one command.

**Not included**

- What the commands print outside the start of an action.

### Item 6 of 6: The record templates hold only what the audit kept

- Capability: kit-text (new)
- Depends on: item 1

**Contributes to**

- kit-text: the templates meet the principles, and their limits fall to the new sizes.
- Objective: Cost and Outcome: an agent filling a record reads only what it must judge.

**Why**

The record templates are 53 KB; the audit found half of it describes what the commands write, and two lines ("not applicable" and what a reviewer says) are copied 8 and 6 times.

**What changes**

- The plan template goes from about 12 KB to about 6 KB, the plan ledger from about 19 KB to about 9 KB, the other templates from about 22 KB to about 9 KB.
- The lines repeated across sections are said once for all templates.
- Text no agent is ever shown (outside the part a command prints) goes to the design notes or is cut.
- Kept sentences with no evidence found are listed in the plan for you to keep or cut.

**You will see**

- The plan template at about 6 KB and the plan ledger at about 9 KB.
- A change run end to end on the trimmed templates, its records complete.

**Not included**

- A change to what the kit requires: only where each sentence lives, and whether it is needed.
- The text that commands print.

Planner: when you say yes, it starts on the strong-planner (claude-bridge/claude-opus-5-5 · medium), picked by the ratings: openness middle, reach middle (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, The principles of kit text bind, and it cannot grow without your yes (kit-text-principles-bind); item 2, The six cards hold only what the audit kept (cards-trimmed); item 3, A plan that changes kit text shows its proof (kit-text-changes-show-proof); item 4, The rules and standards hold only what the audit kept (rules-trimmed); item 5, The start of an action shows only what its stage needs (starts-show-only-what-is-needed); item 6, The record templates hold only what the audit kept (templates-trimmed).
- New capability recorded: kit-text.

Recommended next step: Work on kit-text-principles-bind first: every other item depends on it, and without it the trims grow back. Then the three trims, which can be planned side by side, then the proof, then the start. The owner said the kit's quality and growth matter most, ahead of the strategy layer.

How item 1 goes, the one to begin on: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner set two priorities on 2026-12-09: governance of the kit's own quality and growth, and self-improvement. The growth assessment found the cards grew from 18 KB to 58 KB and the founding principles were made non-binding on 5 December. The owner chose a local rule now (merged as kit-text-proof-rule) and a durable guard after. The owner then asked (2026-12-09): "I want every commit that modified agent facing rules or instructions or cards to be audited. Every new line will need to be retroactively justified in relation to the principles", for every surviving sentence, the original text included, with the audit done before the items are put. The audit's verdicts shaped the three trim items and their sizes.

## Research relied on
- Question 1 (repository surfaces): no principle binds; the 350 B summary limit is a comment; a first planning start prints about 109 KB (follow-ups 45 KB, research 28 KB); the "worker that is out" block is in four cards; a change cannot use a setting it adds, so limits start in a kit-owned file read by a test.
- Questions 2 and 3 (external practice): a ratchet is a figure that can only fall, which the change cannot regenerate, and whose raise needs a reason a person reads; vendors limit bytes, not tokens; size alone is not shown to hurt compliance, instruction count is.
- Questions 4 to 9 (the audit, every surviving sentence): of about 175 KB of kit text, about 69 KB (39%) has a reason where it is; the planning card keeps 35%, the other cards 40%, the shared rules 23%, the always rules and standards 48%, the templates about half; none of nine plans had a per-sentence placement table and the three reviews that spoke of placement approved misplaced text. This shaped the trim items and the limit's need for a check that does not rest on reviewers.

## Capabilities and overlaps
kit-text (new): what the kit gives an agent to read, where each sentence lives and how much there is. No existing capability fits: records covers what actions write down, proportion how much process work gets, and planning how work is planned; the principles hold at every stage, so kit-text is a concern. It leaves out the content of any one card or rule (that belongs to the capability it serves) and the messages commands print. records' requirement that a card reaches the agent whole (R5) stays there and stays true. Overlap with the local rule in the settings (kit-text-proof-rule): kit-text-changes-show-proof replaces it. No open plan touches kit text.

## Why these items
- kit-text-principles-bind: the guard; without it every trim grows back, as the audit shows.
- kit-text-changes-show-proof: the limit stops growth but cannot tell needed text from misplaced; the proof lets a reviewer judge, and it replaces the local rule.
- cards-trimmed, rules-trimmed, templates-trimmed: three trims, one per kind of text, each a change the owner can accept and a reviewer can read whole; one trim of 175 KB would be too large to review.
- starts-show-only-what-is-needed: most of what an action's start prints is not kit text at all but inputs; it needs its own research.
No two can be one: the guard and the proof are different checks, and each trim and the start stand alone once the guard is in.

## What comes next
Work on kit-text-principles-bind first: every other item depends on it, and without it the trims grow back. Then the three trims, which can be planned side by side, then the proof, then the start. The owner said the kit's quality and growth matter most, ahead of the strategy layer.

## Follow-ups read
- the-text-a-worker-that-is-out-is-the-sam-20261208: taken up by cards-trimmed.
- a-change-that-adds-a-setting-cannot-use-20261208: left; the limits avoid it by living in a kit-owned file.
- Other open follow-ups for records and planning: left; none bears on where kit text lives or its size.

---

entry: 41
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: Yes
base: 542fe7692
summary: Item kit-text-changes-show-proof widened: the kit-text requirements are served whenever a plan changes kit text, whatever its capability
concerns: kit-text-changes-show-proof (kit-text)
checked: 2026-12-09T06:07:01.838Z
recorded: 2026-12-09T06:08:37.501Z

## Approved
- item kit-text-changes-show-proof

## Shown to the owner
First look (a first guess): risk middle, openness middle, reach middle.

### Item 1 of 1: A plan that changes kit text shows its proof

- Capability: kit-text (existing)
- Depends on: kit-text-principles-bind

**Contributes to**

- kit-text: each change to kit text carries its proof, checked by the kit and shown to the owner.
- Objective: Owner's time and Outcome: you see the growth in the ask instead of finding it later.

**Why**

Nine plans changed kit text with no proof of where each new sentence belongs, and the reviews approved text a command or a rule already held. Most were filed under other capabilities, so the kit-text requirements never reached them, and today's local rule asks for the proof in words that nothing checks.

**What changes**

- A plan whose tasks change kit text has a section that gives each added or changed sentence, its place by the principles, and why no command or record can hold it.
- The kit fills in each file's size before and after, and the total growth, so the planner does not count it.
- The plan check refuses such a plan when the section is missing or a file it changes has no row.
- Your ask to approve the plan shows the total growth and what was removed to pay for it.
- Whenever a plan changes kit text, whatever capability its items belong to, the kit gives the kit-text requirements to its planner, its task workers and both reviewers.
- The plan review and delivery review check the proof, replacing today's local rules in this repository's settings.

**You will see**

- In the ask for a plan that edits a card: one line with the total growth and the files it changes, with their sizes before and after.
- A plan that edits a card with no proof is refused before it reaches you.
- A plan filed under any capability that edits a card is planned, built and reviewed with the kit-text requirements in front of each session.

**Not included**

- A proof for text that commands print.
- Judging the proof by command: the reviewers judge it.
- A general setting for any project to serve its own rules by the files a plan touches.

Planner: when you say yes, it starts on the strong-planner (claude-bridge/claude-opus-5-5 · medium), picked by the ratings: openness middle, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, A plan that changes kit text shows its proof (kit-text-changes-show-proof).

Recommended next step: Work on kit-text-changes-show-proof now; its dependency kit-text-principles-bind is delivered.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
After accepting kit-text-principles the owner said: "Any chnage that modifies kit instructions should be required to read the principles and prove they followed them. How is that delivered here or by the next items". They chose "1": accept, merge, keep the follow-ups, and widen this item so the principles are served whenever kit text is touched. The item gains a second requirement: whoever plans, builds or reviews a change to kit text is given the kit-text requirements, whatever capability the change is filed under. A general project setting of rules by file, which the owner suggested as one way, is put to them as the decision on the plan.

## Research relied on
- #113: the kit can tell from a plan's parts and steps that it changes kit text; requirements are served today only by the items' capabilities, and project rules do not reach fresh reviewers or task workers.
- #105: nine plans changed kit text under other capabilities with no per-sentence proof.

## Capabilities and overlaps
Both requirements are in kit-text (existing): their THEN is about kit text and who sees its requirements. No overlap with the open plan test-budget, which changes only tests and the test guide.

## Why these items
One item: the proof and serving the requirements are one outcome, a change to kit text that is planned and reviewed against the principles; neither alone delivers it.

## What comes next
Work on kit-text-changes-show-proof now; its dependency kit-text-principles-bind is delivered.

## Follow-ups read
- widen-the-item-kit-text-changes-show-pro-20261209: taken up by kit-text-changes-show-proof.
- this-repository-s-own-rules-in-govkit-ya-20261209: taken up by kit-text-changes-show-proof (the local rules are removed).

---

entry: 42
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: Yes
base: 955314299
summary: the item gains the requirement that the testing standard binds at review
concerns: small-tests-by-default (review)
checked: 2026-12-09T13:28:04.354Z
recorded: 2026-12-09T13:29:10.320Z

## Approved
- item small-tests-by-default

## Shown to the owner
### Item 1 of 1: New tests are small by default; the check flags those that aren't

- Capability: review (existing)
- Depends on: kit-suite-within-budget

**Contributes to**

- review: the delivery check reports what each test file costs, so a slow new test is seen and settled at review instead of later.
- Objective: Self-improvement and Cost: test suites stay proportional in every project on the kit (priority 1).

**Why**

The testing standard already asks for small tests, but nothing checks it, it says nothing about how code should be shaped so a small test is possible, and agents copy the nearest existing test. So every change adds slow tests, here and in projects like dagster-etl.

**What changes**

- The delivery check reports each test file's time against its limit, where the project's test runner gives it, and the report to you shows how much time the change added or saved.
- A new or changed test file over its limit is a point the reviewer must settle, not only a note for later.
- The testing standard gains three short rules: a decision that can be a plain function is one, with file, git and clock work kept at the edge; a test does not sleep on the real clock; a test that needs a real repository or service says why. Wording that repeats them is removed, so the standard does not grow on balance.
- The testing standard says which of its paragraphs bind: its base rules at every level, and each level's own rules once the project is at that level; a test that breaks one is a finding of the review that reads it, on every path.
- The project's level is a setting. While a project at Start keeps its whole run under a small kit-wide figure (60 s, set in one place and adjustable per project), its tests' time is not managed; when the run is over the figure for its level in three recorded changes in a row, the change recommends moving up, and you decide.
- Agents get a working example and a helper to copy for the cheap kind of test.

**You will see**

- In the report of a change: the check's time, the number of tests, the seconds and tests added or saved, any file over its limit, and a recommendation to move up a level when the runs call for it.
- The testing standard no longer than before, with the three rules in it and a line saying which paragraphs bind.

**Not included**

- Failing or stopping a change for being over a time limit: it is settled at review.
- Choosing tests by which files changed, or new test lanes.
- Reworking existing code or tests to the new rules: the items `kit-suite-within-budget` and `kit-logic-testable-in-memory`.
- Code-quality rules beyond what makes tests small (size of files, layering).

### If you say yes

- The wanted item is recorded: item 1, New tests are small by default; the check flags those that aren't (small-tests-by-default).

Recommended next step: - Recommended: this item, small-tests-by-default, revised and re-approved, then a fresh plan review on the strong architect, as the owner asked. It depends on kit-suite-within-budget, which is done.
## Actions that need a yes
none known

## How it was worked out
- The owner asked whether the testing standards will bind from now on, since they had not before; they were told that only the per-file time limit would, and that the follow-up this item took up (the-testing-standard-is-distilled-what-t-20261207) asked for the standard to be sorted into what is enforced, measured or guidance.
- The owner chose "A and be sure to send to strong architect for review of those decisions": the sorting joins this item, and the fresh plan review runs on the strong architect.
- Proposed and kept: a breach of a binding paragraph is a finding of the review that reads it, on simple work too.
- The owner asked whether the ladder of levels is kept, and chose that the project's own level binds (base rules always, each level's rules from that level).
- The owner asked that the change recommend a level move, since a person may not think to; the number of tests was proposed as a second trigger and set aside by the owner ("the total number of tests maybe is less important"), so it is shown only.
- The owner asked for a small kit-wide Start figure under which time is not managed, and chose 60 s: "A for now. And this should be configurable easily so we can adjust the default if needed" (one constant in the kit, and a project setting).

## Research relied on
- `#119`: the testing standard's paragraphs and size, and that it is handed to both reviewers but no card asks whether a test keeps it.

## Capabilities and overlaps
- review (existing): both requirements are about what the reviews and the delivery check see and settle; the new one says what a reviewer must raise.
- Overlap with the item rules-trimmed: kept apart; it trims text the audit marked, this item says which paragraphs bind. Overlap with the documentation standard: sent on as a follow-up.

## Why these items
- One item: making the standard bind and making its time limit bind are the same outcome, a testing standard that counts at review, and the owner chose to keep them together.

## What comes next
- Recommended: this item, small-tests-by-default, revised and re-approved, then a fresh plan review on the strong architect, as the owner asked. It depends on kit-suite-within-budget, which is done.

## Follow-ups read
- the-testing-standard-is-distilled-what-t-20261207: taken up by small-tests-by-default (now in full: what binds, with plan fields and a level notice decided against)
- the-everyday-test-run-was-over-its-180-s-20261207: taken up by small-tests-by-default


---

entry: 43
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: Yes
base: af549e8a7
summary: The three trims (cards, rules, record templates) go as one change; the lighter starts wait for them, and the rules trim waits for the testing standard change
concerns: starts-show-only-what-is-needed (kit-text); rules-trimmed (kit-text)
checked: 2026-12-09T13:45:11.014Z
recorded: 2026-12-09T13:47:29.492Z

## Approved
- item starts-show-only-what-is-needed
- item rules-trimmed

## Shown to the owner
First look (a first guess): risk middle, openness low, reach high.

### Item 1 of 2: The rules and standards hold only what the audit kept

- Capability: kit-text (existing)
- Depends on: kit-text-principles-bind, small-tests-by-default

**Contributes to**

- kit-text: the rules and standards meet the principles, and their limits fall to the new sizes.
- Objective: Cost: every session loads about half as much before it starts.

**Why**

The five shared rules keep only 23% of their text by the audit, and the ratings rule is mostly planning's text that a command already prints. The rules every session loads are 9.7 KB, of which 5.2 KB has a reason.

**What changes**

- The shared rules go from about 30 KB to about 7 KB, the ratings rule from about 16 KB to under 3 KB.
- The rules every session loads go from about 9.7 KB to about 5.2 KB, and this repository's own rules from about 8.8 KB to about 3.6 KB, with its out-of-date map of the standards corrected.
- The testing standard keeps what the audit kept, and the testing-guide template moves from the standards to the templates.
- Kept sentences with no evidence found are listed in the plan for you to keep or cut.

**You will see**

- The rules every session loads at about 5 KB, and the ratings rule at under 3 KB.
- A change run end to end on the trimmed rules, its records complete.

**Not included**

- A change to what the kit requires: only where each sentence lives, and whether it is needed.
- The text that commands print.

### Item 2 of 2: The start of an action shows only what its stage needs

- Capability: kit-text (existing)
- Depends on: kit-text-principles-bind, cards-trimmed, item 1, templates-trimmed

**Contributes to**

- kit-text: what an action shows at each stage is held to what that stage needs.
- Objective: Cost: each start costs a fraction of what it does today.

**Why**

A first start of planning prints about 109 KB, of which the card is 24 KB; the rest is every open follow-up (45 KB) and every research summary (28 KB), whatever the request is about.

**What changes**

- The start shows the follow-ups and research of the capabilities the request touches, and counts the rest, which can be fetched by one command.
- The start shows only the inputs its stage reads; the rest is named in one line each.
- The limit on what each stage shows falls to the new size.

**You will see**

- The first start of planning at a fraction of 109 KB for a request about one capability.
- A follow-up or research entry that the start did not print, fetched by one command.

**Not included**

- What the commands print outside the start of an action.

Planner: when you say yes, it starts on the strong-planner (claude-bridge/claude-opus-5-5 · medium), picked by the ratings: openness low, reach high (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, The rules and standards hold only what the audit kept (rules-trimmed); item 2, The start of an action shows only what its stage needs (starts-show-only-what-is-needed).

Recommended next step: Plan the three trims now, as one change for cards-trimmed, rules-trimmed and templates-trimmed: they cut most of what every session reads. Their planner starts once the testing standard change (small-tests-by-default, now being built) is merged, since the rules trim waits on it. Then starts-show-only-what-is-needed, which now waits on the three trims. The owner said what matters: the instructions made shorter, the trims first.

How item 1 goes, the one to begin on: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked for the work "making the kit's instructions shorter", assuming the four items go together. Proposed: no item needs another of the four, but the three text trims (cards-trimmed, rules-trimmed, templates-trimmed) are the same job from the same audit and move text between each other (the "worker that is out" text leaves four cards for one shared rule), so they go as one change; the lighter starts (starts-show-only-what-is-needed) is code with a new requirement and goes as its own change after them. Ruled out by the owner's choice: all four in one change, and one trim at a time. The owner chose "1" and asked: "Please record the items accurately so that the next item and the shorter start item are accurately reflect the decision."

## Research relied on
- 105 to 110: the sentence-by-sentence audits of the cards, rules, always-loaded rules, standards and templates; the three trims carry out their verdicts, and the starts item's sizes are what is left after them. Several are flagged older than their sources; the change's planner re-checks them against the text on main.
- 119: the open change small-tests-by-default is editing the testing standard, which rules-trimmed also cuts.

## Capabilities and overlaps
- kit-text, existing: all four items serve it; no requirement changes here.
- Overlap with the open plan small-tests-by-default (the testing standard): kept apart in order; rules-trimmed now depends on it, so the trim cuts the standard as that change leaves it.
- Overlap of the three trims with one another: taken in, as one change.
- Overlap of the starts item with the trims: kept apart in order; it now depends on the three trims, since the cards, rules and templates are part of what a start prints and its sizes and limits are set once, after them.

## Why these items
No new item. The four stay separate items, each an outcome the owner would accept alone; the decision is the grouping and the order. The three trims are delivered by one plan that names all three; the starts item is planned after them.

## What comes next
Plan the three trims now, as one change for cards-trimmed, rules-trimmed and templates-trimmed: they cut most of what every session reads. Their planner starts once the testing standard change (small-tests-by-default, now being built) is merged, since the rules trim waits on it. Then starts-show-only-what-is-needed, which now waits on the three trims. The owner said what matters: the instructions made shorter, the trims first.

## Follow-ups read
- widen-the-item-kit-text-changes-show-pro-20261209: delivered by kit-text-changes-show-proof (accepted today); to be set done.
- this-repository-s-own-rules-in-govkit-ya-20261209: delivered by kit-text-changes-show-proof; to be set done.
- the-kit-text-requirements-reach-the-plan-20261209: left; it is about when the planner is given the requirements, not about the text.
- the-ask-on-a-kit-text-plan-counts-growth-20261209: left; it changes how growth is counted, not the text.
- govkit-design-md-how-guidance-is-deliver-20261209-2: left; the design notes are not kit text.
- count-a-removal-s-words-the-same-way-as-20261209: left; it changes the counting code.
- the-text-a-worker-that-is-out-is-the-sam-20261208: already taken up by cards-trimmed.

---

entry: 44
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-09
session: unknown
authority: yes
base: 7651c2aee
summary: Intent for antigravity-paseo-support: Antigravity works alongside Pi through Paseo.
concerns: antigravity-paseo-support (model-selection, sessions)
checked: 2026-12-09T21:53:01.283Z
recorded: 2026-12-09T21:54:06.451Z

## Approved
- item antigravity-paseo-support

## Shown to the owner
First look (a first guess): risk middle, openness middle, reach middle.

### Item 1 of 1: Antigravity works alongside Pi through Paseo

- Capability: model-selection (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- model-selection: Lets the owner choose the Paseo provider alongside model and effort for any profile, role, change or hand-over, and matches the running session by both provider and model.
- sessions: Identifies sessions running under Antigravity (or other Paseo providers) instead of recording them as unknown.
- Objective: Outcome and Cost — lets the owner run govkit sessions and roles on Antigravity models alongside Pi without breaking existing Pi setups or misidentifying a session's capability.

**Why**

Today govkit treats Pi as the only Paseo provider across profiles, host/project/change settings and CLI options, ignores the provider when matching the running session against profiles, and records Antigravity sessions as `unknown`. As a result, Antigravity sessions and workers cannot be configured or recognised cleanly alongside Pi.

**What changes**

- Profiles and role choices at every level (kit, host, project, change and single hand-over) can name a Paseo provider (such as `antigravity` or `pi`) alongside model and effort, defaulting to `pi` when omitted so existing Pi setups keep working unchanged.
- Listing models, setting a role's choice for a change, and overriding a single hand-over all support naming the provider, and model availability checks verify the model against the chosen provider on the host.
- Comparing the running session against profiles reads the session's provider, model and effort from Paseo (or from Pi's environment with provider `pi`) and matches a profile only when both provider and model match.
- Kit commands run inside an Antigravity session (or another Paseo provider without a Pi session id) record that session's id rather than `unknown`.

**You will see**

- Configuring a profile or role with provider `antigravity` (in host, project, change or hand-over settings) shows `antigravity` in `govkit models` and starts Paseo workers on Antigravity, while configs without a provider keep using `pi`.
- Running govkit inside an Antigravity Paseo session recognises its session id (no longer `unknown`) and matches its provider, model and effort against configured profiles.
- Existing Pi-only configs and tests continue to pass unchanged, and new tests cover provider configuration, CLI options, provider-and-model matching and Antigravity session ids.

**Not included**

- Changing the kit's built-in default models or profiles from Pi to Antigravity (built-in defaults remain Pi; Antigravity is opted into via host, project, change or hand-over settings).
- Standalone Antigravity CLI launching outside Paseo (the plain `cli` fallback launcher remains Pi-only).
- Pricing table or cost-estimation changes for Antigravity models.

### If you say yes

- The wanted item is recorded: item 1, Antigravity works alongside Pi through Paseo (antigravity-paseo-support).

Recommended next step: Work on `antigravity-paseo-support` next. It depends on nothing, and nothing else depends on it. The owner specifically asked to get Antigravity working alongside Pi in govkit now.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked to "get Antigravity working alongside Pi in govkit (core Paseo support: configurable provider across profiles/roles/config/CLI, recognizing Antigravity session IDs in sessionOf, matching provider+model in sessionNow/placeSession, and updating specs/tests)", working through govkit in this single session without subagents or workers (`GOVKIT_LAUNCHER=none`), starting with planning to scope what is wanted and ask before writing code. The owner chose to carry on planning on Gemini 4 Neon (medium) when stopped for the unrecognised session profile.

## Research relied on
- Entry 120 (research note drafted in this action): verified in code and live Paseo 0.20 that `startWorker` and `hasModel` already pass `provider` to Paseo, while `models.mjs`, `config.mjs`, `hand.mjs`, and `govkit.mjs` lack configurable `provider`/`--provider`, `sessionOf` ignores `ANTIGRAVITY_CONVERSATION_ID`/`PASEO_AGENT_ID`, and `sessionNow`/`placeSession` ignore `Provider` (which can collide across providers).

## Capabilities and overlaps
- `model-selection` (existing): covers choosing provider, model and effort per profile/role/change/hand-over and comparing the running session's provider, model and effort against profiles (changes together with model and effort; THEN is about model/profile selection and session standing). Leaves out session identity recording.
- `sessions` (existing): covers identifying the running session across Paseo providers (`ANTIGRAVITY_CONVERSATION_ID` / `PASEO_AGENT_ID` fallback in `sessionOf`) under R5 (host operations). Leaves out model/profile configuration and standing.
- Overlap with `general-hand-over` (wanted item, touches `sessions`): kept apart. `general-hand-over` adds a plan-free hand-over command; `antigravity-paseo-support` adds configurable Paseo provider support to `models`, `config`, `launch`, `hand` and CLI, which `general-hand-over` can reuse once delivered.
- Overlap with `scratch-runs-leave-nothing` (wanted item, touches `sessions`): none found.

## Why these items
One item (`antigravity-paseo-support`) delivers the single outcome the owner wants and would accept on its own: Antigravity working alongside Pi through Paseo. Splitting config/CLI, session matching, or session ID recognition would leave Antigravity half-supported and not independently acceptable.

## What comes next
Work on `antigravity-paseo-support` next. It depends on nothing, and nothing else depends on it. The owner specifically asked to get Antigravity working alongside Pi in govkit now.

## Follow-ups read
- `model-selection` open follow-ups (`the-ask-about-what-is-wanted-still-adds-20261209`, `keep-the-offer-of-a-cheaper-model-out-of-20261209`, `the-offer-of-a-cheaper-planner-is-put-as-20261208`, `when-risk-is-rated-high-the-plan-s-revie-20261207`, `the-planning-card-does-not-say-which-id-20261207`, `the-capability-table-in-govkit-design-md-20261207`, `test-the-profile-rules-by-replaying-fini-20261207`, `setting-a-model-for-one-task-takes-the-p-20261207`, `govkit-models-and-the-session-reading-de-20261207`, `after-the-first-look-two-outputs-still-n-20261207`, `the-live-check-has-no-fixed-default-mode-20261206`, `a-relative-xdg-config-home-is-silently-i-20261206`, `a-model-named-for-one-hand-over-is-recor-20261206`): all left — unrelated to adding configurable Paseo provider support (note: `govkit-models-and-the-session-reading-de-20261207` is about a live contract test for `paseo inspect` keys; we will test `Provider`/`Model`/`Thinking` in unit tests and leave a live contract test separate).
- `sessions` open follow-ups (`when-a-hand-run-paseo-run-is-made-from-i-20261209`, `the-thrown-error-for-a-refused-start-rea-20261209`, `the-start-of-a-delivery-review-runs-ever-20261209`, `at-the-meaning-stage-a-planner-in-the-ch-20261209`, `any-session-can-start-the-planning-of-th-20261209`, `a-research-result-handed-by-a-planner-at-20261209`, `when-govkit-open-and-the-route-that-star-20261208`, `the-kit-omits-the-background-mark-so-a-w-20261208`, `status-shows-whole-minutes-only-a-hand-o-20261208`, `govkit-design-md-what-the-kit-does-not-g-20261208`, `ask-paseo-s-makers-for-a-finish-notice-o-20261208`, `a-service-call-that-fails-with-no-error-20261208`, `a-research-worker-s-valid-result-is-refu-20261208`, `a-planner-whose-change-was-withdrawn-is-20261208`, `a-planner-on-a-stronger-profile-than-the-20261208`, `a-later-kit-command-closes-the-workspace-20261208`): all left — unrelated to Antigravity provider support and session ID recognition.

---

entry: 45
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-10
session: d8259f38-e420-4b7f-9075-28332328839f
authority: Yes
base: 5bf23eda1
summary: Intent for profile-sets: Named profile sets and one-command switching.
concerns: profile-sets (model-selection)
checked: 2026-12-10T02:05:45.871Z
recorded: 2026-12-10T02:07:44.776Z

## Approved
- item profile-sets

## Shown to the owner
First look (a first guess): risk low, openness low, reach low.

### Item 1 of 1: Named profile sets and one-command switching

- Capability: model-selection (existing)
- Depends on: nothing

**Contributes to**

- model-selection: Lets the owner keep named profile sets (such as `anthropic` and `antigravity`) side by side and switch the active set in one command without losing either configuration.
- Objective: Owner's time and Cost — makes switching providers when usage limits hit a one-command operation instead of manual YAML editing.

**Why**

Today the host and project settings hold only one flat `profiles:` table, so switching between providers (for example from Anthropic/Pi to Antigravity when usage runs out, and back) requires overwriting or commenting out `~/.config/govkit/model-roles.yaml` by hand.

**What changes**

- Host and project settings can define named profile sets (under `profile_sets:`), each mapping any of the six profiles to a provider, model and effort, plus an `active_set:` setting that chooses which set is active (leaving plain `profiles:` working unchanged when no active set is named, or letting `profiles:` layer on top).
- One command (`govkit models use <set>` or `govkit models use default` to clear the active set) updates `active_set` in the host's model-roles file and confirms the new active set, refusing an unknown set name.
- Listing models (`govkit models`) shows the active profile set when one is in use, and refuses a malformed `profile_sets` block or an `active_set` that names a set not defined at that level.

**Why this is the least that does it**

Named `profile_sets`, an `active_set` selector, and `govkit models use <set>` are the minimum needed to keep multiple provider tables side by side and flip between them in one command; omitting the switch command would still force hand-editing YAML.

**You will see**

- Defining `profile_sets` (e.g. `antigravity` and `anthropic`) in `~/.config/govkit/model-roles.yaml` and running `govkit models use antigravity` switches every project on the host to that set, shown in `govkit models`.
- Running `govkit models use default` (or `govkit models use anthropic`) switches back immediately, and passing an unknown set name is refused without changing the file.

**Not included**

- Automatic fallback when a provider hits a rate limit or quota error at runtime.
- Per-change `active_set` overrides on the records branch (`govkit models set` already covers per-change role overrides).

**Changed requirement, in model-selection**

#### Requirement: The ratings pick each role's profile (R2)
Each role in a piece of work runs on one of six named profiles, picked by the work's ratings, and the owner sets the provider, model and effort each profile names.

##### Scenario: The profiles
- WHEN the kit is used in a project
- THEN it offers six profiles, from weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect and strong architect, each naming a provider (defaulting to `pi`), a model and an effort that the owner can set for the host or for the project

##### Scenario: Named profile sets
- WHEN the host or project settings define `profile_sets` and name an `active_set`
- THEN the active set's profiles apply at that level (with any top-level `profiles` entries at that level layered on top), `govkit models` names the active set, and an `active_set` that names no defined set is refused

##### Scenario: Switching the active profile set
- WHEN the owner runs `govkit models use <set>` (or `govkit models use default` to clear it)
- THEN the host's `model-roles.yaml` is updated to that `active_set` (or cleared on `default`) and the new active set is reported; an unknown set name is refused and the file is left unchanged

##### Scenario: Intake
- WHEN a session takes in a new request
- THEN the kit tells it which profile the project names for intake, the strong planner unless the project names another, and the session gives the first-look ratings

##### Scenario: The planner
- WHEN the first-look ratings are given
- THEN the planner is picked from the ratings for openness and reach: the normal planner when both are low or when one is middle and the other low, the strong architect when both are high, and the strong planner otherwise; an executor profile never plans

##### Scenario: One planner
- WHEN a piece of work is planned
- THEN the session that took in the request writes what is wanted, and one planner, started on the profile the ratings call for, writes the plan and owns the change from then on; the session that took in the request is not compared with the planner's profile; simple work small enough to do in place has no planner and is done by the session that took it in

##### Scenario: The planner at the item ask
- WHEN the owner is asked to approve what is wanted for work that will go to a planner, on a host that can start one
- THEN the ask names the profile the planner will be started on, the provider, model and effort it names, and the ratings that picked it, beside the choice whether to begin planning

##### Scenario: A session on a weaker profile
- WHEN the session at work is on a weaker profile than the ratings call for
- THEN the kit says so and the agent stops and asks the owner: change the session's model, hand the work to a new session on the profile called for, or carry on; the owner's choice is recorded
- THEN that choice holds for the profile the ratings called for when it was made; when a rating is raised and a stronger profile is called for, the owner is asked again

##### Scenario: Where a session stands
- WHEN the kit compares the session at work with a profile
- THEN it reads the session's provider, model and effort (from Paseo when running under Paseo, else from Pi's environment with provider `pi`); a session counts as at least a profile only when both its provider and its model match that profile's provider and model at that profile's effort or a higher one; a session whose provider and model no profile names counts as weaker; a session whose model cannot be read is told which profile is called for and is not stopped

##### Scenario: Changing the session's model
- WHEN the owner chooses to change the session's model
- THEN the agent changes it itself where the host lets it, the session carries on with what it has learned, and the kit says which profile the session is on afterwards

##### Scenario: A session on a stronger profile
- WHEN the session at work is on a stronger profile than the ratings call for
- THEN the kit says which profile the work can go to, the work does not stop for it, and the next ask put to the owner also offers to change the session's model or to hand the work to a new session on that profile

##### Scenario: The plan's reviewer
- WHEN a plan is reviewed
- THEN the reviewer is a fresh session on the strong planner for a plan the ratings give to the normal planner, and on the strong architect for every other plan

##### Scenario: The check of the delivery
- WHEN a delivery is checked
- THEN the check runs on the planner's profile, whether in the planner's own context or in a fresh session; a fresh session for it is never on a weaker profile than the strong planner; work done in place is checked by the session that did it, on the profile it is on

##### Scenario: A task
- WHEN a task is handed to a worker
- THEN it runs on the executor, on the cheap executor when the plan marks the task as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name any other profile for a task, with a line of reason

##### Scenario: The owner's own choice
- WHEN the owner has named a provider, model or effort for a role, for the change or for one hand-over
- THEN that choice is used, and no pick replaces it

##### Scenario: Which profile applies
- WHEN the owner asks which models a change uses
- THEN the kit names each role's profile, the provider, model and effort it names, and the rating or the choice that picked it

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Named profile sets and one-command switching (profile-sets).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## What it serves
- `model-selection` (existing): lets the owner keep named profile sets side by side and switch the active set in one command.
- `support-per-provider-profile-sets-and-an-20261210`: taken up by `profile-sets`.
- Other open `model-selection` follow-ups (`the-ask-about-what-is-wanted-still-adds-20261209`, `keep-the-offer-of-a-cheaper-model-out-of-20261209`, `the-offer-of-a-cheaper-planner-is-put-as-20261208`, `when-risk-is-rated-high-the-plan-s-revie-20261207`, `the-planning-card-does-not-say-which-id-20261207`, `the-capability-table-in-govkit-design-md-20261207`, `test-the-profile-rules-by-replaying-fini-20261207`, `setting-a-model-for-one-task-takes-the-p-20261207`, `govkit-models-and-the-session-reading-de-20261207`, `after-the-first-look-two-outputs-still-n-20261207`, `the-live-check-has-no-fixed-default-mode-20261206`, `a-relative-xdg-config-home-is-silently-i-20261206`, `a-model-named-for-one-hand-over-is-recor-20261206`): left — unrelated to named profile sets.

---

entry: 46
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-10
session: 7c7d76a9-2881-4e5f-b00d-41a038202192
authority: i approve this. use deepseek provider but sounds good.
base: 781201562
summary: Approve three planning redesign items and defer card/template trims until they land
concerns: two-phase-path-driven-planning (planning, proportion, model-selection, research); phase-one-follow-up-hygiene (planning); completed-session-starts-planning (sessions); cards-trimmed (kit-text); templates-trimmed (kit-text)
checked: 2026-12-10T16:01:50.446Z
recorded: 2026-12-10T16:21:23.501Z

## Approved
- item two-phase-path-driven-planning
- item phase-one-follow-up-hygiene
- item completed-session-starts-planning
- item cards-trimmed
- item templates-trimmed

## Shown to the owner
First look (a first guess): risk middle, openness middle, reach high.

### Item 1 of 5: Planning runs in two code-rendered phases driven by ratings

- Capability: planning (existing), proportion (existing), model-selection (existing), research (existing)
- Depends on: nothing

**Contributes to**

- planning: establishes a clear two-phase planning workflow where item shaping and ordering happen on every path before path-specific planning begins.
- proportion: removes upfront first-look guessing and makes code enforce all four paths, including re-rendering the card whenever ratings change the path.
- model-selection: shifts intake rating to the end of Phase 1, right before the planner is picked and started.
- research: removes the upfront first-look rule while keeping the reading limit before research hand-over.
- Objective: Owner's time and Outcome: every change starts with well-situated, ordered items and only the stops and steps its ratings actually call for.

**Why**

The planning card has grown to 21 steps full of path-branching prose, opens with a blind first-look rating before reading context, and hides item shaping and ordering on simple work. As a result, agents skip sequencing items cleanly and must interpret path rules by hand instead of having the kit enforce them.

**What changes**

- Planning splits into two code-rendered phases in one concise card: Phase 1 (situate the request, research proportionally, shape and order items, rate what starts now, and stop for owner approval) runs on every path, with no upfront first-look step.
- Phase 2 renders only the steps, routes, and record sections for the recorded path (in-place, simple, review-first, or ask-first), and removes path-branching prose from the card's purpose and steps.
- When a rating changes during planning and switches the path, the rating command immediately prints the re-rendered Phase 2 card for the new path and updates the required plan sections.
- A planner in Phase 2 can revise its own item draft without leaving the Phase 2 card, and the record check validates the plan against the drafted item revision.
- When the owner approves a sequence of items and picks the first to work on now, the whole sequence is recorded as wanted items.

**You will see**

- Starting planning shows a short Phase 1 card with no first-look step, and item shaping and ordering appear even for simple work.
- Approving items on the in-place path prints only the single edit-and-close step; simple work never sees the in-place step; beyond-simple paths see only their own stop order.
- Raising a rating mid-planning prints the re-rendered Phase 2 card for the new path immediately.

**Not included**

- Follow-up merging, duplicate warnings, and Phase 1 follow-up cleanup commands (separate item: `phase-one-follow-up-hygiene`).
- Running Phase 1 planning from a completed change's leftover session (separate item: `completed-session-starts-planning`).
- Trimming the other five cards and the remaining templates from the kit-text audit (`cards-trimmed`, `templates-trimmed`).

### Item 2 of 5: Follow-ups are leveraged, merged and cleaned up in Phase 1

- Capability: planning (existing)
- Depends on: item 1

**Contributes to**

- planning: makes follow-ups a first-class input to Phase 1 on every path and adds merge, duplicate-warning, and cleanup support at the single Phase 1 stop.
- Objective: Self-improvement and Owner's time: noticed improvements reliably feed new items and duplicates are cleaned up without extra owner stops.

**Why**

Today, follow-ups are skipped on simple and in-place work, there is no way to merge duplicate follow-ups into one, and open follow-ups pile up instead of actively feeding and cleaning up the planning queue.

**What changes**

- Phase 1 planning always reads and accounts for open follow-ups on every path (including simple and in-place work), pulling relevant ones into the proposed items and order.
- A follow-up can be merged into another follow-up, recording where it went and preserving what it added on the kept follow-up.
- Adding a follow-up warns when a similar open follow-up already exists, and a follow-up raised by the owner keeps its owner-raised mark.
- Offered follow-ups and duplicate or obsolete open follow-ups are put to the owner for keep, merge, or drop in the same Phase 1 approval stop.

**You will see**

- Every Phase 1 approval accounts for open follow-ups, even for simple or in-place work, and bundles keep/merge/drop recommendations into the same ask.
- Merging a duplicate follow-up records its target and folds its extra detail into the kept follow-up.
- Adding a follow-up similar to an existing open one prints a warning naming the similar follow-up.

**Not included**

- Filtering which follow-ups `start` prints by capability or on-demand fetching (already covered by `starts-show-only-what-is-needed`).
- Project-local custom follow-up kinds (`project-local-kinds-of-follow-up-for-exa-20261209`).

### Item 3 of 5: The six cards hold only what the audit kept

- Capability: kit-text (existing)
- Depends on: kit-text-principles-bind, item 1, item 2

**Contributes to**

- kit-text: the cards meet the principles, and their limits fall to the new sizes.
- Objective: Cost and Outcome: each action's card is a third of its size, holding only judgment that action needs.

**Why**

The six cards are 60 KB, and the audit found about 37 KB of it says what a command already does, repeats a rule, or has no reason; the same "worker that is out" block is pasted into four cards.

**What changes**

- Each card keeps only the sentences the audit kept; the planning card goes from about 33 KB to about 11 KB, the other five from about 27 KB to about 11 KB.
- The "worker that is out" text lives once, in a shared rule, instead of in four cards.
- Sentences that say what a command does go, and where the audit found the command does not yet say it, the command is made to say it first.
- Kept sentences with no evidence found are listed in the plan for you to keep or cut.

**You will see**

- The planning card at about 11 KB, and each other card at under half its size.
- An action run end to end on the trimmed cards, its records complete.

**Not included**

- A change to what the kit requires: only where each sentence lives, and whether it is needed.
- The text that commands print.

### Item 4 of 5: A completed change session can plan the next item

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: lets a finished change's session run Phase 1 planning and hand off the chosen item to a new planning workspace.
- Objective: Owner's time: the owner can roll straight from completing one item into planning the next in the same conversation.

**Why**

After a change finishes, its session is stranded in an emptied folder and cannot rename itself or hand off research cleanly, forcing the owner to switch back to a main workspace session to plan the next item.

**What changes**

- A session that just completed a change can run Phase 1 planning (taking in a new request, researching, and getting item and sequence approval) without switching back to a main workspace session.
- Research workers started during Phase 1 from a completed change's session run in the project's primary checkout rather than the emptied folder of the finished change.
- Once the owner approves an item and chooses to work on it now, the kit hands Phase 2 off to a fresh planner in the new change's own workspace (or runs in-place from the primary checkout when rated in-place).
- The leftover session's name updates cleanly to reflect the new Phase 1 planning topic.

**You will see**

- In a session whose change was just accepted, starting planning for a new request or the next wanted item works directly without asking you to switch to the main workspace.
- Any Phase 1 research worker starts cleanly against the repository, and approving an item to build opens a new planning workspace for that change.

**Not included**

- Allowing an active, unfinished change's session to take in unrelated requests while its own change is still in progress.
- Automatic closing of idle finished workspaces (`a-later-kit-command-closes-the-workspace-20261208`).

### Item 5 of 5: The record templates hold only what the audit kept

- Capability: kit-text (existing)
- Depends on: kit-text-principles-bind, item 1, item 2

**Contributes to**

- kit-text: the templates meet the principles, and their limits fall to the new sizes.
- Objective: Cost and Outcome: an agent filling a record reads only what it must judge.

**Why**

The record templates are 53 KB; the audit found half of it describes what the commands write, and two lines ("not applicable" and what a reviewer says) are copied 8 and 6 times.

**What changes**

- The plan template goes from about 12 KB to about 6 KB, the plan ledger from about 19 KB to about 9 KB, the other templates from about 22 KB to about 9 KB.
- The lines repeated across sections are said once for all templates.
- Text no agent is ever shown (outside the part a command prints) goes to the design notes or is cut.
- Kept sentences with no evidence found are listed in the plan for you to keep or cut.

**You will see**

- The plan template at about 6 KB and the plan ledger at about 9 KB.
- A change run end to end on the trimmed templates, its records complete.

**Not included**

- A change to what the kit requires: only where each sentence lives, and whether it is needed.
- The text that commands print.

Planner: when you say yes, it starts on the strong-planner (antigravity · gemini-4-neon · medium), picked by the ratings: openness middle, reach high (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, Planning runs in two code-rendered phases driven by ratings (two-phase-path-driven-planning); item 2, Follow-ups are leveraged, merged and cleaned up in Phase 1 (phase-one-follow-up-hygiene); item 3, The six cards hold only what the audit kept (cards-trimmed); item 4, A completed change session can plan the next item (completed-session-starts-planning); item 5, The record templates hold only what the audit kept (templates-trimmed).

Recommended next step: Start with `two-phase-path-driven-planning` (no dependencies). Next, do `phase-one-follow-up-hygiene` (depends on `two-phase-path-driven-planning`) and `completed-session-starts-planning` (no dependencies; can run in parallel or right after). Once `two-phase-path-driven-planning` and `phase-one-follow-up-hygiene` are delivered, `cards-trimmed` and `templates-trimmed` become ready, followed by `starts-show-only-what-is-needed`. The owner prioritized fixing the planning card's structure, path enforcement, follow-up handling, and session continuation before trimming the cards.

How item 1 goes, the one to begin on: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner noted that the planning card has grown too long and drifted from its core function: it puts an upfront first-look step first, spells out all four paths in prose, hides item shaping and ordering on simple work, under-emphasizes follow-ups, and forces a finished change's session back to the main workspace to plan the next item. Through discussion, the owner settled four points:
1. Keep one planning card rendered by code in two phases (Phase 1: decide what is wanted, leverage and clean up follow-ups, order items, rate what starts now, universal stop; Phase 2: path-specific card in the change's own workspace or 1-step in-place), while letting a Phase 2 planner revise its own item without leaving the card.
2. Drop upfront `first-look`; determine ratings at the end of Phase 1 once items are shaped, enforce all four paths in code, and have `govkit level` immediately re-render and print the Phase 2 card whenever a rating change switches the path.
3. Make follow-ups a first-class part of Phase 1 on every path, including merging, duplicate warnings, and cleanup at the same Phase 1 stop.
4. Let a completed change's leftover session run Phase 1 planning and hand off the chosen item to a new planning workspace, and hold `cards-trimmed` and `templates-trimmed` until the planning redesign lands.

## Research relied on
- `#122` (answering `#121`): mapped every affected capability requirement (`planning`, `proportion`, `model-selection`, `research`, `sessions`), code surface (`render.mjs`, `action.mjs`, `level.mjs`, `plan.mjs`, `follow-up.mjs`, `record-cmd.mjs`, `complete.mjs`, `launch.mjs`, `hand.mjs`, `target.mjs`), card/template `When:` conditions, overlapping wanted items (`cards-trimmed`, `templates-trimmed`, `starts-show-only-what-is-needed`, `wanted-items-compatible`), and open follow-ups; confirmed that deterministic phase/path state in code with progressive disclosure is established practice.

## Capabilities and overlaps
- `planning` (existing): covers how work is planned, wanted items, their order, and follow-ups. Gets the new two-phase planning requirement (`two-phase-path-driven-planning`) and updated R5 for Phase 1 follow-up hygiene (`phase-one-follow-up-hygiene`).
- `proportion` (existing): covers ratings and how ratings decide steps and paths. Gets updated R2 (ratings at end of Phase 1, no upfront first-look) and R3 (code-enforced paths and live re-render on level change).
- `model-selection` (existing): covers how ratings pick profiles. Gets updated R2 (`Intake` and `The planner` scenarios aligned with end-of-Phase-1 rating).
- `research` (existing): covers research and the planner's reading limit. Gets updated R4 (removes the upfront `first-look` scenario while keeping the reading limit).
- `sessions` (existing): covers session naming, workspaces, and ownership. Gets updated R7, R8, R9 so completed change sessions can run Phase 1 and hand off Phase 2 to the new change's workspace.
- `kit-text` (existing): `cards-trimmed` and `templates-trimmed` overlap directly with `planning.md` and the plan/approval templates; both are updated to depend on `two-phase-path-driven-planning` and `phase-one-follow-up-hygiene` so trimming happens once on the redesigned files.
- `wanted-items-compatible` (existing ready item): kept apart; our three new items touch disjoint requirements so all wanted items remain compatible.
- `starts-show-only-what-is-needed` (existing waiting item): kept apart; already waits on `cards-trimmed` and `templates-trimmed` and complements Phase 1 follow-up hygiene by scoping start inputs.

## Why these items
- `two-phase-path-driven-planning`: one outcome—planning becomes two code-rendered phases with no upfront first-look, path-driven rendering/checks, and live re-render on level change. Dropping first-look, fixing `When:` conditions, and rendering the two phases all touch the same card and state machine and cannot be cleanly delivered apart.
- `phase-one-follow-up-hygiene`: one outcome—follow-ups become a first-class input and cleanup pass in Phase 1 on every path, with merge and duplicate-warning commands. Separate from the card/path engine because it owns `follow-up.mjs` and `planning` R5 and can be accepted on its own.
- `completed-session-starts-planning`: one outcome—a completed change's session can run Phase 1 planning and hand off the chosen item to a new planning workspace. Fully independent of the planning card and follow-up changes, touching only `sessions` and session/hand-off plumbing.
- `cards-trimmed` and `templates-trimmed` (updated): existing items updated only to depend on `two-phase-path-driven-planning` and `phase-one-follow-up-hygiene` so the audit trims run after the planning card and templates are reshaped.

## What comes next
Start with `two-phase-path-driven-planning` (no dependencies). Next, do `phase-one-follow-up-hygiene` (depends on `two-phase-path-driven-planning`) and `completed-session-starts-planning` (no dependencies; can run in parallel or right after). Once `two-phase-path-driven-planning` and `phase-one-follow-up-hygiene` are delivered, `cards-trimmed` and `templates-trimmed` become ready, followed by `starts-show-only-what-is-needed`. The owner prioritized fixing the planning card's structure, path enforcement, follow-up handling, and session continuation before trimming the cards.

## Follow-ups read
- Taken up by `two-phase-path-driven-planning`: `the-first-look-only-asks-whether-the-req-20261208`, `addition-to-the-first-look-follow-up-the-20261208`, `the-first-look-takes-one-reason-for-all-20261207`, `the-mark-of-work-done-in-place-is-not-ch-20261209`, `after-the-first-look-two-outputs-still-n-20261207`, `planning-takes-one-of-two-paths-an-optio-20261208`, `on-the-simple-path-the-plan-draft-s-task-20261207`, `record-submit-checks-a-plan-s-scenario-t-20261208`, `at-meaning-the-planning-card-s-route-lis-20261208`, `when-the-owner-approves-the-first-item-o-20261209`.
- Taken up by `phase-one-follow-up-hygiene`: `a-follow-up-can-be-merged-into-another-i-20261207`, `follow-up-add-warns-about-similar-follow-20261206`, `a-follow-up-the-owner-raised-is-marked-a-20261209`.
- Taken up by `completed-session-starts-planning`: `any-session-can-start-the-planning-of-th-20261209`, `after-completion-the-done-planner-cannot-20261209`, `when-a-hand-run-paseo-run-is-made-from-i-20261209`.
- Left open (separate scope / not applicable to this redesign): other open follow-ups for `planning`, `proportion`, `sessions`, `model-selection`, `research`, and `kit-text` (such as dependency graph display, live-check cost caps, test-file pin lists, task-editing commands, background check runs, and auto-closing idle finished workspaces).

---

entry: 47
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: approve.
base: 781201562
summary: Revise two-phase-path-driven-planning to align owner-approvals R1 with end-of-Phase-1 ratings
concerns: two-phase-path-driven-planning (planning, proportion, model-selection, research, owner-approvals)
checked: 2026-12-10T16:43:18.461Z
recorded: 2026-12-10T16:43:34.315Z

## Approved
- item two-phase-path-driven-planning

## Shown to the owner
First look (a first guess): risk middle, openness middle, reach high.

### Item 1 of 1: Planning runs in two code-rendered phases driven by ratings

- Capability: planning (existing), proportion (existing), model-selection (existing), research (existing), owner-approvals (existing)
- Depends on: nothing

**Contributes to**

- planning: establishes a clear two-phase planning workflow where item shaping and ordering happen on every path before path-specific planning begins.
- proportion: removes upfront first-look guessing and makes code enforce all four paths, including re-rendering the card whenever ratings change the path.
- model-selection: shifts intake rating to the end of Phase 1, right before the planner is picked and started.
- research: removes the upfront first-look rule while keeping the reading limit before research hand-over.
- owner-approvals: updates the intent and simple-work ask summaries to show the end-of-Phase-1 ratings for what starts now (each with its reason) instead of upfront first-look ratings.
- Objective: Owner's time and Outcome: every change starts with well-situated, ordered items and only the stops and steps its ratings actually call for.

**Why**

The planning card has grown to 21 steps full of path-branching prose, opens with a blind first-look rating before reading context, and hides item shaping and ordering on simple work. As a result, agents skip sequencing items cleanly and must interpret path rules by hand instead of having the kit enforce them.

**What changes**

- Planning splits into two code-rendered phases in one concise card: Phase 1 (situate the request, research proportionally, shape and order items, rate what starts now, and stop for owner approval) runs on every path, with no upfront first-look step.
- Phase 2 renders only the steps, routes, and record sections for the recorded path (in-place, simple, review-first, or ask-first), and removes path-branching prose from the card's purpose and steps.
- When a rating changes during planning and switches the path, the rating command immediately prints the re-rendered Phase 2 card for the new path and updates the required plan sections.
- A planner in Phase 2 can revise its own item draft without leaving the Phase 2 card, and the record check validates the plan against the drafted item revision.
- When the owner approves a sequence of items and picks the first to work on now, the whole sequence is recorded as wanted items.

**You will see**

- Starting planning shows a short Phase 1 card with no first-look step, and item shaping and ordering appear even for simple work.
- Approving items on the in-place path prints only the single edit-and-close step; simple work never sees the in-place step; beyond-simple paths see only their own stop order.
- Raising a rating mid-planning prints the re-rendered Phase 2 card for the new path immediately.

**Not included**

- Follow-up merging, duplicate warnings, and Phase 1 follow-up cleanup commands (separate item: `phase-one-follow-up-hygiene`).
- Running Phase 1 planning from a completed change's leftover session (separate item: `completed-session-starts-planning`).
- Trimming the other five cards and the remaining templates from the kit-text audit (`cards-trimmed`, `templates-trimmed`).

Planner: when you say yes, it starts on the strong-planner (antigravity · gemini-4-neon · medium), picked by the ratings: openness middle, reach high (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Planning runs in two code-rendered phases driven by ratings (two-phase-path-driven-planning).

Recommended next step: Build `two-phase-path-driven-planning` now with this plan; the rest of the approved sequence (`phase-one-follow-up-hygiene`, `completed-session-starts-planning`, `cards-trimmed`, `templates-trimmed`) remains wanted in its approved order.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
During Phase 2 planning of `two-phase-path-driven-planning`, research report #126 found that `capabilities/owner-approvals.md` R1 ("An approval is a plain summary") still names "first-look ratings" in its two intent-ask scenarios (`An intent to approve` and `Simple work to approve`). Because this item removes the upfront first-look and rates what starts now at the end of Phase 1 (each rating with its own line of reason), `two-phase-path-driven-planning` is revised to include that two-scenario update to `owner-approvals` R1 so no unnamed requirement is made untrue.

## Research relied on
- #126: identified the two `first-look ratings` references in `capabilities/owner-approvals.md` lines 10 and 34 not yet covered by the item.
- #127: confirmed `plan.mjs` `intentShown` currently prints ratings without per-factor reasons and needs to show end-of-Phase-1 ratings with reasons.

## Capabilities and overlaps
- `owner-approvals` (existing): covers what the owner is shown at approval stops. Updating R1's two intent-ask scenarios belongs here (by its THEN: what the ask summary shows) and keeps `owner-approvals` consistent with `proportion` R2 and `planning`. No overlap with other wanted items (`phase-one-follow-up-hygiene`, `completed-session-starts-planning`, `cards-trimmed`, `templates-trimmed` do not touch `owner-approvals` R1).

## Why these items
`two-phase-path-driven-planning` is the single item removing upfront first-look; updating `owner-approvals` R1 belongs in the same item so the requirements stay true at merge.

## What comes next
Build `two-phase-path-driven-planning` now with this plan; the rest of the approved sequence (`phase-one-follow-up-hygiene`, `completed-session-starts-planning`, `cards-trimmed`, `templates-trimmed`) remains wanted in its approved order.

## Follow-ups read
No new follow-ups beyond those already read at intent approval (`the-first-look-takes-one-reason-for-all-20261207` is already taken up by `two-phase-path-driven-planning`).

---

entry: 48
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-10
session: a3ff4e65-e517-40f3-a2bc-f8826a00db7e
authority: a
base: 781201562
summary: Approve two ordered items for atomic task slicing and a visible Paseo mechanical execution loop with bounded retry and one-step executor escalation.
concerns: atomic-task-slicing (planning); mechanical-execution-loop (execution, sessions)
checked: 2026-12-10T21:47:44.486Z
recorded: 2026-12-10T22:03:48.090Z

## Approved
- item atomic-task-slicing
- item mechanical-execution-loop

## Shown to the owner
First look (a first guess): risk middle, openness high, reach middle.

### Item 1 of 2: Small, self-contained tasks for cheap executors

- Capability: planning (existing)
- Depends on: two-phase-path-driven-planning

**Contributes to**

- planning: Ensures tasks are scoped as small, self-contained behaviors with explicit write boundaries and direct proofs so cheap executors succeed on the first try.
- Objective: Cost and Owner's time — lowers execution cost and eliminates unnecessary planner wake-ups by making tasks fit cheap models cleanly.

**Why**

Cheap executors currently stop halfway or return partial results when handed wide multi-file tasks or test-only units that hit bugs outside their allowed files. Each partial return wakes the expensive planning agent to re-slice and re-dispatch.

**What changes**

- Tasks that change behavior with a direct test pair the code change and its direct test in the same unit unless the plan states why they must stay separate.
- Each task lists the exact files the worker is allowed to edit separately from the files it only reads, so write boundaries can be checked mechanically.
- Tasks scoped to one small behavior with a short command proof and no judgment or final wording are marked eligible for cheap mechanical execution; exceptions state why they are excluded.

**You will see**

- New plans list allowed edit files separately from read files on each task and pair code changes with their direct tests by default.
- Eligible tasks are clearly marked for cheap mechanical execution, while tasks needing judgment or wider scope state their reason.

**Not included**

- A hard-coded numerical file-count cap per task (to be evaluated after piloting).
- The mechanical execution loop runner itself (covered by the dependent item `mechanical-execution-loop`).
- Changes to how delivery review or owner acceptance work.

### Item 2 of 2: Mechanical execution loop for cheap executors

- Capability: execution (existing), sessions (existing)
- Depends on: item 1

**Contributes to**

- execution: Runs eligible tasks serially through a deterministic, code-owned loop that checks write boundaries, runs proofs, handles bounded retries and one-step model escalation, and stops only on genuine blockers.
- sessions: Runs the loop as a visible Paseo background task with visible worker sessions and live status monitoring, keeping the planning agent asleep until a blocker occurs or all tasks finish.
- Objective: Cost and Owner's time — shifts routine task execution and proof verification out of the planning agent onto cheap executors, maximizing small subscriptions.

**Why**

During execution, the planning agent currently acts as a token-heavy loop—waking up after every worker finishes to check results, handle partial failures, and dispatch the next task. This burns frontier quota on routine execution.

**What changes**

- Eligible tasks run serially in a code-owned mechanical loop launched as a visible Paseo background task after the planner's turn ends, with each worker session also visible and live status monitorable.
- Each worker receives only its task scope, allowed edit files, read files, and proof command—not the full plan, ledger, or conversation history.
- After each attempt, code verifies that only allowed files were changed and runs the task's approved proof command itself rather than trusting the worker's claim.
- On an in-scope proof failure, the loop runs at most one automatic retry on the cheap executor with bounded failure output; if the cheap executor is still blocked or fails in scope, the loop escalates one step to the standard executor profile automatically.
- The loop stops, preserves the failed state for diagnosis without advancing, and wakes the planning agent once only when a genuine blocker occurs (escalated attempt fails, out-of-scope edit, dirty workspace, timeout, or spec/authority question) or when all eligible tasks finish.

**You will see**

- When execution starts on eligible tasks, the planner's turn ends and a visible Paseo background task runs the loop, with each worker session visible and status monitorable.
- Routine passes, single retries, and one-step executor escalations complete without waking the planning agent; every attempt is recorded in the plan ledger.
- Genuine blockers stop the loop cleanly and wake the planning agent once with the recorded diff, failure output, and reason.

**Not included**

- Parallel workers editing the same workspace simultaneously.
- Escalation beyond the standard executor profile (e.g., auto-promoting to an architect or changing approved scope).
- A general-purpose software factory or SDK for outside projects.
- Changes to independent delivery review or owner acceptance gates.

Planner: when you say yes, it starts on the strong-planner (antigravity · gemini-4-neon · medium), picked by the ratings: openness high, reach middle (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, Small, self-contained tasks for cheap executors (atomic-task-slicing); item 2, Mechanical execution loop for cheap executors (mechanical-execution-loop).

Recommended next step: Wait for `two-phase-path-driven-planning` (currently in delivery review) to merge, then start with `atomic-task-slicing`, followed by `mechanical-execution-loop`. Because both items wait on `two-phase-path-driven-planning`, the recommendation is to approve and record both items now (stop here until `planning-redesign` lands), or start planning `atomic-task-slicing` immediately if you want to prepare it in parallel.

How item 1 goes, the one to begin on: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked to push more work safely to cheap executors (haiku/terra class) with tighter atomic task slicing and a minimal mechanical execution loop that dispatches atomic tasks, runs proof commands deterministically, handles bounded retries, and only wakes the planning agent when genuinely blocked.

In conversation, the owner settled:
- Keep everything in the existing capabilities (`planning`, `execution`, `sessions`) as two ordered items (`atomic-task-slicing`, then `mechanical-execution-loop`), scheduled after `two-phase-path-driven-planning` merges.
- For `atomic-task-slicing`: pair code and direct test by default, separate allowed edit files from read files, and mark eligibility for cheap mechanical execution, with no hard-coded file-count cap yet.
- For `mechanical-execution-loop`: run as a visible Paseo background task after the planner's turn ends, with visible worker sessions and live status monitoring; allow automatic one-step escalation from the cheap executor (haiku/terra) to the standard executor (sonnet/sol) when blocked or failing in scope, while still stopping for the planner on genuine blockers (out-of-scope edits, spec/authority questions, dirty workspace, or escalated failure).

## Research relied on
- Entry 129 (report answering questions 1 and 2): surveyed `planning-redesign` and other recent plan ledgers, mapped all affected capabilities, cards, and code seams (`plan.mjs`, `hand.mjs`, `deliver.mjs`, `launch.mjs`), and reviewed established practice (Anthropic's *Building effective agents*, Aider's test-fix loop, and *Super Simple Software Factory*). Shaped the two-item split, the strict write-boundary and code-owned proof check, and the ordering after `two-phase-path-driven-planning`.

## Capabilities and overlaps
- `planning` (existing): covers how tasks are sliced, scoped, and marked eligible for cheap execution.
- `execution` (existing): covers the serial, code-owned execution loop, minimal packets, mechanical diff/proof checks, bounded retry, one-step executor escalation, and blocker stops.
- `sessions` (existing): covers running the loop as a visible Paseo background task with visible worker sessions, status monitoring, and waking the planner only at completion or blockers.
- Overlaps: `two-phase-path-driven-planning` (open plan `planning-redesign`) touches the same planning, action, and hand-over surfaces; kept apart by making `atomic-task-slicing` depend on `two-phase-path-driven-planning`. `general-hand-over` (ready item) is for outside-plan project tools; kept apart as a separate boundary.

## Why these items
Two items are the fewest that let the owner get value and pilot atomic task slicing immediately (Item 1) before building the mechanical background loop (Item 2) that depends on that stricter task contract. Combining them would delay the slicing improvements and make the change much larger and riskier.

## What comes next
Wait for `two-phase-path-driven-planning` (currently in delivery review) to merge, then start with `atomic-task-slicing`, followed by `mechanical-execution-loop`. Because both items wait on `two-phase-path-driven-planning`, the recommendation is to approve and record both items now (stop here until `planning-redesign` lands), or start planning `atomic-task-slicing` immediately if you want to prepare it in parallel.

## Follow-ups read
Open follow-ups for `planning`, `execution`, and `sessions` (including escalation ladder/inbox, worker return formatting, re-handing delivered tasks, and showing pinning tests) were reviewed in research entry 129 and left separate so this first slice stays minimal and focused.

---

entry: 49
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-10
session: d7615447-bcf5-4e23-8fa7-56a3d4f4fd99
authority: approve.
base: 70d902fc3
summary: Drop the dependency on phase-one-follow-up-hygiene from cards-trimmed and start planning cards-trimmed
concerns: cards-trimmed (kit-text)
checked: 2026-12-10T22:30:41.245Z
recorded: 2026-12-10T22:32:25.426Z

## Approved
- item cards-trimmed

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Trims all six action cards that govern every agent stage; cutting needed guidance could cause actions to drift, though changes are reversible and checked.
- Openness: middle: Audit reports 105 and 106 give sentence verdicts, but kept sentences with no evidence need owner choices and moving shared text / command messages involves design judgment.
- Reach: high: Touches all six cards, a shared rule, commands that print missing guidance, text-limits.txt, and tests across the kit.

### Item 1 of 1: The six cards hold only what the audit kept

- Capability: kit-text (existing)
- Depends on: kit-text-principles-bind, two-phase-path-driven-planning

**Contributes to**

- kit-text: the cards meet the principles, and their limits fall to the new sizes.
- Objective: Cost and Outcome: each action's card is a third of its size, holding only judgment that action needs.

**Why**

The six cards are 60 KB, and the audit found about 37 KB of it says what a command already does, repeats a rule, or has no reason; the same "worker that is out" block is pasted into four cards.

**What changes**

- Each card keeps only the sentences the audit kept; the planning card goes from about 33 KB to about 11 KB, the other five from about 27 KB to about 11 KB.
- The "worker that is out" text lives once, in a shared rule, instead of in four cards.
- Sentences that say what a command does go, and where the audit found the command does not yet say it, the command is made to say it first.
- Kept sentences with no evidence found are listed in the plan for you to keep or cut.

**You will see**

- The planning card at about 11 KB, and each other card at under half its size.
- An action run end to end on the trimmed cards, its records complete.

**Not included**

- A change to what the kit requires: only where each sentence lives, and whether it is needed.
- The text that commands print.

Planner: when you say yes, it starts on the strong-planner (antigravity · gemini-4-neon · medium), picked by the ratings: openness middle, reach high (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, The six cards hold only what the audit kept (cards-trimmed).

Recommended next step: Start `cards-trimmed` now. Its remaining dependencies (`kit-text-principles-bind` and `two-phase-path-driven-planning`) are already delivered, and the owner explicitly chose to drop the dependency on `phase-one-follow-up-hygiene` to trim the six cards now.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked to "work on cards trimmed." Because `cards-trimmed` was waiting on `phase-one-follow-up-hygiene`, the owner was offered three options: start `phase-one-follow-up-hygiene` first, work on `rules-trimmed`, or drop the dependency on `phase-one-follow-up-hygiene` and trim the six cards now. The owner chose option C: drop the dependency on `phase-one-follow-up-hygiene` and start `cards-trimmed` now.

## Research relied on
- 105: Sentence-by-sentence audit of the planning card showing what can be kept, cut, or moved.
- 106: Sentence-by-sentence audit of the other five cards showing what can be kept, cut, or moved, including the repeated "worker that is out" block.

## Capabilities and overlaps
- `kit-text` (existing): covers where each sentence of kit text lives and its size limits; leaves out the requirements of other capabilities. `cards-trimmed` changes no requirements and carries out the audit verdicts on the six cards.
- Overlap with `phase-one-follow-up-hygiene`: kept apart; `phase-one-follow-up-hygiene` will update Phase 1 follow-up steps in the planning card later when it is built.
- Overlap with `rules-trimmed`, `templates-trimmed`, and `starts-show-only-what-is-needed`: kept apart; `cards-trimmed` covers only the six action cards (plus moving the repeated "worker that is out" block to a shared rule).

## Why these items
`cards-trimmed` is an existing wanted item; only its dependency on `phase-one-follow-up-hygiene` is removed so it can start now as the owner chose.

## What comes next
Start `cards-trimmed` now. Its remaining dependencies (`kit-text-principles-bind` and `two-phase-path-driven-planning`) are already delivered, and the owner explicitly chose to drop the dependency on `phase-one-follow-up-hygiene` to trim the six cards now.

## Follow-ups read
- `govkit-bin-text-limits-mjs-exits-0-even-20261210`: left (about `text-limits.mjs` exit code, outside card trimming).
- `the-plan-check-could-list-every-size-lim-20261209`: left (about plan check output, outside card trimming).
- `the-kit-text-requirements-reach-the-plan-20261209`: left (about when kit-text requirements are printed, outside card trimming).
- `the-ask-on-a-kit-text-plan-counts-growth-20261209`: left (about growth counting in plan asks, outside card trimming).
- `govkit-design-md-how-guidance-is-deliver-20261209-2`: left (about `govkit/design.md`, outside card trimming).
- `count-a-removal-s-words-the-same-way-as-20261209`: left (about word counting for removed quoted blocks, outside card trimming).

---

entry: 50
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-11
session: 01a26344-3664-7418-acb3-7f1119cac740
authority: Yes
base: 4e8488ecd
summary: Approve the standalone wording fix for the stale roadmap reference
concerns: stale-roadmap-reference (planning)
checked: 2026-12-11T04:04:41.472Z
recorded: 2026-12-11T04:04:46.912Z

## Approved
- item stale-roadmap-reference

## Shown to the owner
### Ratings for what starts now

- Risk: low: One documentation reference; no runtime effects.
- Openness: low: Use the existing live queue command as agreed.
- Reach: low: One instruction in one repository file.

### Item 1 of 1: Point new sessions to the live work queue

- Capability: planning (existing)
- Depends on: nothing

**Contributes to**

- planning: tells new sessions where to find the current work queue.
- Objective: Owner's time — avoids confusion about where the next work is listed.

**Why**

The repository instructions point new sessions to a roadmap file that was removed, wasting time on a lookup that cannot succeed.

**What changes**

- The repository's startup instructions point to the existing command that shows the live queue.
- The instructions no longer ask agents to read or update the removed roadmap.
- All other instructions stay as they are.

**Why this is the least that does it**

Replace the stale startup instruction rather than restoring a second source of work status.

**You will see**

- A new session can find the live work queue from the repository instructions.

**Not included**

- Changes to commands, requirements, queue ordering, or session handoff.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Point new sessions to the live work queue (stale-roadmap-reference).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Start the standalone wording fix now; it has no dependencies.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
The owner asked "Ok can u fix it too" after identifying the stale instruction, and answered "Yes" to the standalone wording fix on the simple path.

## Research relied on
none needed: the stale local reference and live queue command were verified directly.

## Capabilities and overlaps
Existing planning capability: the startup instruction points to the existing queue; no requirement changes. Keep the broader rules cleanup and completed-session handoff separate.

## Why these items
One item corrects one stale instruction.

## What comes next
Start the standalone wording fix now; it has no dependencies.

## Follow-ups read
No follow-up is taken up by this wording correction.

---

entry: 51
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-11
session: 01a26344-3664-7418-acb3-7f1119cac740
authority: Yes
base: 4e8488ecd
summary: Take up the separate research-filing workspace fix
concerns: research-filing-workspace (sessions)
checked: 2026-12-11T04:13:39.585Z
recorded: 2026-12-11T04:13:50.584Z

## Approved
- item research-filing-workspace

## Shown to the owner
### Ratings for what starts now

- Risk: low: Localized checkout lookup repair, preserving the matching-action guard; test with isolated drafts.
- Openness: low: The hand-over must use the same started action location as planning; no new behavior to choose.
- Reach: low: One local hand-over lookup and a targeted regression test.

### Item 1 of 1: File research in the planner’s change workspace

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: returns research to the change workspace where its planner is already working.
- Objective: Owner's time — prevents planning from getting stuck waiting for a report that already arrived.

**Why**

Before a plan is approved, Govkit can reject a valid worker report because it looks for the planning record in the main checkout rather than the change workspace. Restarting planning does not fix this.

**What changes**

- A valid research report for a change whose planner has started work before plan approval is taken into that change's planning drafts.
- Research started from the main checkout before a change exists continues to file as before.
- Filing still refuses a report if the matching action really is not started.

**Why this is the least that does it**

Correct where Govkit looks for the started action without changing how workers launch or which reports it accepts.

**You will see**

- A targeted regression check shows a finished report being taken into the change workspace before plan approval, without restarting planning.

**Not included**

- Changing session placement, relaxing report validation, or editing the blocked change's drafts manually.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, File research in the planner’s change workspace (research-filing-workspace).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Fix report filing first, then return to the blocked finished-conversation change. This fix has no dependencies.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
The owner reported that a valid report could not be filed and restarting planning did not help, then answered "Yes" to taking up a separate research-filing fix first.

## Research relied on
none needed: both existing follow-ups record the same failure and the local take-in code confirms the wrong checkout selection.

## Capabilities and overlaps
Existing sessions capability: correct the report destination without changing requirements. Keep the finished-conversation change separate; its research can be filed after this fix lands.

## Why these items
One defect and one regression proof, covering the two reports of the same failure.

## What comes next
Fix report filing first, then return to the blocked finished-conversation change. This fix has no dependencies.

## Follow-ups read
Take up both reports of the pre-approval research-filing failure, as listed in the item.

---

entry: 52
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-11
session: 01a26522-87ab-7676-b8f2-2065c458ddf9
authority: Yes
base: de8ab7657
summary: Compare task corrections with the plan the owner approved
concerns: approval-comparison-defect (owner-approvals)
checked: 2026-12-11T12:47:26.982Z
recorded: 2026-12-11T12:50:54.971Z

## Approved
- item approval-comparison-defect

## Shown to the owner
### Ratings for what starts now

- Risk: middle: A mistake in the comparison could let an unapproved change through or block work.
- Openness: low: The approved version is the baseline; no design choice is needed.
- Reach: middle: The comparison serves a few planning routes and needs focused regression coverage.

### Item 1 of 1: Compare task corrections with the plan the owner approved

- Capability: owner-approvals (existing)
- Depends on: nothing

**Contributes to**

- owner-approvals: keeps the decision based on what the owner actually approved.
- Objective: Owner's time: avoids asking again when only tasks changed.

**Why**

After the owner approves a plan corrected during review, a later task-only correction can be rejected as a change to what they approved, blocking execution.

**What changes**

- A task-only correction after approval is checked against the approved version of the plan, even when review changed that version before approval.
- A task-only correction can go ahead without another approval when the existing review checks pass.
- A real change to what the owner approved still takes the existing approval route.

**You will see**

- A regression check exercises review, correction, approval, and a later task-only correction.

**Not included**

- Changes to the approval or review rules, or to the completed-session planning change itself.

Planner: when you say yes, it starts on the normal-planner (pi · openai-codex/gpt-6.2-sol · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Compare task corrections with the plan the owner approved (approval-comparison-defect).

Recommended next step: Start the approval comparison fix. It has no dependency.

How it goes: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked where the defect came from and then said “Ok fix it” to using the version actually approved, with a regression test. They said “Use sol 6.2 low for planning”; that selection is recorded separately.

## Research relied on
none needed: the recorded follow-up and repository history show the failure, and the code already identifies the approval commit for other checks.

## Capabilities and overlaps
Existing owner-approvals: the approved version supplies the scope boundary. Keep apart from completed-session planning: that change exposed this defect and edits session intake, not this comparison.

## Why these items
One comparison fix and its regression, with no change to requirements.

## What comes next
Start the approval comparison fix. It has no dependency.

## Follow-ups read
- task-corrections-must-use-the-plan-versi-20261211: taken up by approval-comparison-defect.
- planner-handoffs-should-defer-approval-s-20261211: left; this fix does not change handoffs.

---

entry: 53
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-11
session: 01a26534-63a3-754a-ad17-80e97e375c0d
authority: Yes use solmlow for planning , sol medium for review and terra medium for execution
base: de8ab7657
summary: Let the planning card drive planner handoffs
concerns: review-first-plan-commits (sessions)
checked: 2026-12-11T13:09:05.216Z
recorded: 2026-12-11T13:10:42.142Z

## Approved
- item review-first-plan-commits

## Shown to the owner
### Ratings for what starts now

- Risk: low: Reversible wording fix, checked at the outgoing prompt; no guard changes.
- Openness: low: The owner named the card as the source of stops and routes.
- Reach: middle: One handoff path and its focused checks.

### Item 1 of 1: Let the planning card drive planner handoffs

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: starts the planner with consistent instructions.
- Objective: Owner's time: avoids an unnecessary approval stop.

**Why**

The handoff wrongly says nothing can be committed before plan approval, causing a review-first planner to stop and ask for permission it does not need.

**What changes**

- The receiving planner reads the brief and runs the command that shows the planning card.
- The brief carries scope and explicit owner restrictions; the card gives the stops and routes.
- Review-first work can record the draft and review before the approval ask, but implementation still waits for the owner's yes.

**Why this is the least that does it**

Remove competing workflow instructions rather than maintain another description of each path.

**You will see**

- A focused check of the outgoing planner handoff.

**Not included**

- Changes to approval or review rules, or to notices outside the handoff.

Planner: when you say yes, it starts on the normal-planner (pi · openai-codex/gpt-6.2-sol · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Let the planning card drive planner handoffs (review-first-plan-commits).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Plan this item now; it has no dependencies.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out

The owner directed the receiving agent to read the brief and run the command for the card, which supplies stops and routes. The owner said “Yes” to the card-driven handoff fix.

## Research relied on

none needed: the two filed follow-ups identify the same misleading line and the focused tests verify the approval sequence.

## Capabilities and overlaps

Sessions covers the planner handoff. The task-correction approval comparison is separate; this item does not change approval checks.

## Why these items

One handoff wording fix answers both reports.

## What comes next

Plan this item now; it has no dependencies.

## Follow-ups read

- planner-handoffs-should-defer-approval-s-20261211: taken up by review-first-plan-commits.
- make-the-planner-handoff-describe-when-r-20261211: taken up by review-first-plan-commits for the handoff.

---

entry: 54
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-11
session: 01a26554-c226-73cc-b1b4-04c7d6f1aacc
authority: Approve
base: f9b09c87d
summary: Correct the reviewed-plan approval form after delivery
concerns: accurate-reviewed-approval (owner-approvals)
checked: 2026-12-11T13:41:08.155Z
recorded: 2026-12-11T13:47:10.053Z

## Approved
- item accurate-reviewed-approval

## Shown to the owner
### Ratings for what starts now

- Risk: low: Reversible wording fix; focused regression checks expose a wrong message without changing approval gates.
- Openness: low: The requested distinction follows existing valid task evidence.
- Reach: middle: The approval command and its wording renderer are affected.

### Item 1 of 1: Reviewed-plan approval reflects work already built

- Capability: owner-approvals (existing)
- Depends on: nothing

**Contributes to**

- owner-approvals: The reviewed-plan form accurately describes what a yes does.
- Objective: Outcome, by making clear what the owner is approving.

**Why**

The reviewed-plan form promises a build even when every current task already has valid delivery evidence.

**What changes**

- With valid evidence for every current task, the form says the work is already built and no further build is planned.
- Approval lets the work proceed toward final acceptance; it does not itself merge the change or grant a timing exception.
- The existing future-build wording stays when implementation remains.

**Why this is the least that does it**

Only the reviewed-plan form needs to distinguish the two states; changing just one line would leave contradictory wording.

**You will see**

- Focused regression checks for the already-delivered and not-yet-delivered forms.

**Not included**

- Changes to approval guards or comparisons, timing limits, or handoffs.
- Changes to the original handoff branch.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Reviewed-plan approval reflects work already built (accurate-reviewed-approval).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Start accurate-reviewed-approval on the simple path; it has no dependencies.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out

The owner asked for a separate wording-only fix and both regression cases; the handoff branch and approval, handoff, and timing logic stay untouched.

## Research relied on

none needed: read-only reproduction from the committed handoff ledger confirmed valid evidence for its only current task while the reviewed form promised a build.

## Capabilities and overlaps

Existing owner-approvals: the form states what approval does. Keep separate from the handoff and completed-session changes and the merged approval-comparison fix; no guard changes.

## Why these items

One wording defect with two cases to verify.

## What comes next

Start accurate-reviewed-approval on the simple path; it has no dependencies.

## Follow-ups read

- show-an-accurate-approval-ask-when-a-sim-20261211: taken up by accurate-reviewed-approval.
- sessions-put-an-offer-of-a-cheaper-or-st-20261209: left open; outside this wording fix.
- have-plan-written-check-refuse-to-call-t-20261209: left open; outside this wording fix.
- when-an-item-changes-a-requirement-the-t-20261208: left open; outside this wording fix.
- what-the-agent-says-to-the-owner-at-the-20261207: left open; outside this wording fix.
- the-one-ask-for-simple-work-is-long-for-20261207: left open; outside this wording fix.
- restarting-an-action-on-an-open-change-d-20261207: left open; outside this wording fix.
- count-how-often-a-plan-review-sends-an-a-20261207: left open; outside this wording fix.
- after-the-owner-s-feedback-on-an-ask-the-20261207: left open; outside this wording fix.
- a-one-word-yes-is-recorded-with-a-long-a-20261207: left open; outside this wording fix.
- a-change-to-the-constitution-that-the-re-20261205: left open; outside this wording fix.


---

entry: 55
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: Yes
base: 10aa4c2fa
summary: Temporary test budgets for this project
concerns: temporary-test-budgets (review)
checked: 2026-12-12T02:47:17.958Z
recorded: 2026-12-12T02:47:56.190Z

## Approved
- item temporary-test-budgets

## Shown to the owner
### Ratings for what starts now

- Risk: low: Two reversible project settings; slower checks can go longer before warning, no tests removed.
- Openness: low: Both values and the restoration point are specified.
- Reach: low: One project configuration, no shared code or interfaces.

### Item 1 of 1: Temporarily raise this project’s test budgets

- Capability: review (existing)
- Depends on: nothing

**Contributes to**

- review: keep reporting test times against realistic temporary budgets.
- Objective: Owner's time: reduce repeat approvals for timing variations.

**Why**

Passing checks repeatedly need timing exceptions even when the code is unchanged.

**What changes**

- Raise the per-file limit from 60 to 150 seconds.
- Raise the suite target from 180 to 360 seconds.
- Keep measuring times and flagging overruns. Restore the original values when the in-memory testing work is delivered, as a separate settings edit.

**Why this is the least that does it**

Both limits are exceeded independently. Changing just two values keeps every test and the existing checks.

**You will see**

- A 125-second file and a 288-second suite are within budget.

**Not included**

- No automatic reset, test changes, monitoring changes or changes to other projects.

Planner: when you say yes, it starts on the normal-planner (pi · openai-codex/gpt-6.3-astra · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Temporarily raise this project’s test budgets (temporary-test-budgets).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Apply now on the simple path to avoid repeat timing approvals.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none

## How it was worked out
The owner asked to temporarily increase the test budget and said “Just do it directly” after the two values and restoration point were proposed. No safe-file list permits in-place work.

## Research relied on
none needed: govkit.yaml sets both values and the completed-session-starts-planning checks measured files up to 124.8 seconds and a suite over 287 seconds.

## Capabilities and overlaps
Review owns timing reports. Keep performance fixes separate in kit-logic-testable-in-memory; restore at its delivery, not automatically.

## Why these items
One settings change covers both numbers.

## What comes next
Apply now on the simple path to avoid repeat timing approvals.

## Follow-ups read
- the-test-file-tests-govkit-deliver-test-20261212: left; settings only, not a performance or tooling fix.
- the-project-s-check-ran-long-in-plan-com-20261212: left; settings only, not a performance or tooling fix.
- use-the-recorded-approval-in-bounded-rev-20261211: left; settings only, not a performance or tooling fix.
- the-project-s-check-ran-long-in-plan-rev-20261211: left; settings only, not a performance or tooling fix.
- the-project-s-check-ran-long-in-plan-car-20261211: left; settings only, not a performance or tooling fix.
- the-project-s-check-ran-long-in-plan-app-20261211: left; settings only, not a performance or tooling fix.
- the-project-s-check-ran-long-in-plan-pla-20261210: left; settings only, not a performance or tooling fix.
- parseplan-reads-only-the-first-bullet-of-20261210: left; settings only, not a performance or tooling fix.
- consider-moving-the-project-s-testing-le-20261210: left; settings only, not a performance or tooling fix.
- time-each-test-file-on-a-quiet-host-or-t-20261209: left; settings only, not a performance or tooling fix.
- the-testing-standard-s-paragraph-label-f-20261209: left; settings only, not a performance or tooling fix.
- the-project-s-own-rules-in-govkit-yaml-d-20261209: left; settings only, not a performance or tooling fix.
- the-project-s-check-ran-long-in-plan-tes-20261209: left; settings only, not a performance or tooling fix.
- the-project-s-check-ran-long-in-plan-sma-20261209: left; settings only, not a performance or tooling fix.
- the-project-s-check-ran-long-in-plan-par-20261209: left; settings only, not a performance or tooling fix.
- the-project-s-check-ran-long-in-plan-kit-20261209-2: left; settings only, not a performance or tooling fix.
- the-project-s-check-ran-long-in-plan-kit-20261209: left; settings only, not a performance or tooling fix.
- the-project-check-s-expected-time-and-ce-20261209: left; settings only, not a performance or tooling fix.
- the-packet-of-a-re-review-carries-only-t-20261209: left; settings only, not a performance or tooling fix.
- the-mechanical-check-of-a-delivery-does-20261209: left; settings only, not a performance or tooling fix.
- the-delivery-review-packet-s-entry-to-fi-20261209: left; settings only, not a performance or tooling fix.
- the-delivery-check-reports-a-proof-as-fa-20261209: left; settings only, not a performance or tooling fix.
- the-delivery-check-reads-the-check-setti-20261209: left; settings only, not a performance or tooling fix.
- the-copy-helper-keys-its-cache-by-the-bu-20261209: left; settings only, not a performance or tooling fix.
- run-the-project-s-full-check-in-the-back-20261209: left; settings only, not a performance or tooling fix.
- remember-the-owner-s-allowing-of-a-test-20261209: left; settings only, not a performance or tooling fix.
- let-the-delivery-check-take-its-run-time-20261209: left; settings only, not a performance or tooling fix.
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209: left; settings only, not a performance or tooling fix.
- bring-the-testing-guide-template-s-openi-20261209: left; settings only, not a performance or tooling fix.
- at-delivery-a-task-s-proof-is-not-run-on-20261209: left; settings only, not a performance or tooling fix.
- a-plan-review-packet-carried-one-of-the-20261209: left; settings only, not a performance or tooling fix.
- the-testing-standard-says-agents-never-r-20261208: left; settings only, not a performance or tooling fix.
- the-packet-for-a-plan-review-printed-onl-20261208: left; settings only, not a performance or tooling fix.
- the-mechanical-check-s-size-and-named-by-20261208: left; settings only, not a performance or tooling fix.
- the-mechanical-check-runs-every-backtick-20261208: left; settings only, not a performance or tooling fix.
- the-mechanical-check-marks-a-proof-as-fa-20261208: left; settings only, not a performance or tooling fix.
- the-mechanical-check-flags-a-task-as-dif-20261208: left; settings only, not a performance or tooling fix.
- the-mechanical-check-flags-a-proof-as-fa-20261208: left; settings only, not a performance or tooling fix.
- the-live-check-standard-says-the-real-ag-20261208: left; settings only, not a performance or tooling fix.
- the-kit-should-decide-the-re-check-of-a-20261208: left; settings only, not a performance or tooling fix.
- the-entry-a-delivery-review-packet-gives-20261208: left; settings only, not a performance or tooling fix.
- a-change-that-the-plan-says-must-merge-a-20261208: left; settings only, not a performance or tooling fix.
- the-delivery-check-skips-or-narrows-the-20261207: left; settings only, not a performance or tooling fix.
- for-simple-work-of-a-few-lines-with-a-co-20261207: left; settings only, not a performance or tooling fix.
- the-packet-for-a-plan-review-prints-a-re-20261206: left; settings only, not a performance or tooling fix.

---

entry: 56
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-12
session: 01a2682a-7ab2-70eb-a6bd-51bb2a947fd0
authority: Approve and hold.
base: 47cfcb765
summary: Choose quick edits automatically and honour a scoped owner waiver
concerns: automatic-in-place (proportion, authority, owner-approvals, review, sessions, model-selection)
checked: 2026-12-12T03:05:08.504Z
recorded: 2026-12-12T03:10:00.499Z

## Approved
- item automatic-in-place

## Shown to the owner
### Ratings for what starts now

- Risk: high: A routing error could bypass review in other projects.
- Openness: middle: A few ways to establish scope and verify the exception.
- Reach: high: Every change uses the shared routing and approval rules.

### Item 1 of 1: Choose quick edits automatically and honour a scoped owner waiver

- Capability: proportion (existing), authority (existing), owner-approvals (existing), review (existing), sessions (existing), model-selection (existing)
- Depends on: nothing

**Contributes to**

- proportion: Choose the shortest eligible path without guessing.
- authority: Keep an explicit exception within the owner's words.
- owner-approvals: Show the exception and its scope before approval.
- review: Keep verification without a separate reviewer.
- sessions: Keep the edit with the session that took it.
- model-selection: Avoid starting a planner for waived work.
- Objective: Cost: avoid planning and handovers that add nothing to a quick edit.

**Why**

Changing two test limits needed a planner and worker. The kit relies on an agent remembering to choose the faster path and treats a timeout change like replacing the tests.

**What changes**

- The kit chooses in-place edits automatically when the facts qualify, before asking you.
- You can raise or lower time limits and warning thresholds without changing which checks run.
- Say “Do this in place” for an exact edit, even code, higher-risk work or files outside the safe list. The same session does it without a planner or reviewer.
- Verification, the project check, the change record and separate permissions stay. Work stops if the waiver would have to stretch.

**You will see**

- A low-rated change to both test limits goes straight to editing after your approval.
- A named code edit can take the same route only on your express direction. The report shows the edit and checks.
- A wider edit stops; a failed check prevents merging.

**Not included**

- No shortcut for requirement, publication, safe-list or test selection changes, disabling checks or removing limits.
- No standing waiver, extra permissions or changes to current test limits.

Planner: when you say yes, it starts on the strong-planner (pi · openai-codex/gpt-6.2-sol · medium), picked by the ratings: openness middle, reach high (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Choose quick edits automatically and honour a scoped owner waiver (automatic-in-place).

Recommended next step: Start this one independent change now to avoid needless handovers without losing checks.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
“Can it not just be selected mechanically” and “there needs to be an owner waiver to make quick changes”. The owner chose automatic routing, timing adjustments and an explicit scoped override, then confirmed the protected exclusions and stop on growth.

## Research relied on
- 146: selection needs affirmative facts before approval, not a manual mark.
- 147: the parsed timeout is protected today; the override must preserve verification and exact authority.

## Capabilities and overlaps
Existing proportion owns selection and proof of scope; authority owns the waiver; owner-approvals owns disclosure; review owns checks; sessions and model-selection own who acts. Keep task slicing, execution loops and text trimming separate: none decides eligibility. No open plan overlaps.

## Why these items
One decision about who performs an edit, with the same guards at approval and merge.

## What comes next
Start this one independent change now to avoid needless handovers without losing checks.

## Follow-ups read
All left open: no general change to delivery configuration, list expansion, compatibility, interrupted completion, worker handling or test policy.

---

entry: 57
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-12
session: 01a26819-c9cc-7766-a0f3-e113c8fde0cb
authority: Approve and hold
base: 47cfcb765
summary: Reliable delivery and bounded correction
concerns: delivery-convergence (review, completion, sessions)
checked: 2026-12-12T03:09:30.978Z
recorded: 2026-12-12T03:10:32.888Z

## Approved
- item delivery-convergence

## Shown to the owner
### Ratings for what starts now

- Risk: high: A stale pass could silently affect every adopting project.
- Openness: high: Several recovery, evidence and timing policies could solve this.
- Reach: high: Checks, review, approvals, completion and session recovery depend on each other.

### Item 1 of 1: Resolve related failures together and avoid needless delivery retries

- Capability: review (existing), completion (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- review: Judge corrections against complete evidence and stop unproductive retries.
- completion: Detect predictable refusals before asking for acceptance.
- sessions: Keep long checks visible and recover their results without owner intervention.
- Objective: Cost and owner's time fall without giving up independent checks or the intended outcome; recurring causes guide improvement.

**Why**

Repeated reviews uncovered failures one at a time, reopened timing decisions and sent unchanged work back for execution. Completion then caught a problem a passed review had missed.

**What changes**

- Show all reported failures together, distinguish observation from commands and diagnose related causes before fixing them.
- Carry forward valid evidence and approvals, explain reopened issues and skip execution when only a decision or evidence is missing.
- Count every real retry, show progress across owner answers and require a different recovery approach when work stalls.
- Separate ordinary timing variation within explicit owner allowances from regressions and catch predictable completion problems before review passes.
- Let long checks run in the background with visible progress and automatic return, without passing unfinished or stale work.

**You will see**

- A replay of the completed-session case shows related failures together, counts consecutive retries and catches duplicate requirement edits before a pass.
- An allowed timing change needs no new execution; a genuine regression or stale result still stops delivery.
- A long check shows its status and returns without prompting, even after recovery.

**Not included**

- Automating worker retries, splitting tasks, rewriting slow tests, changing current budgets or reorganising the general follow-up queue.
- Relaxing approval, independent review, functional checks or final merge safeguards.

Planner: when you say yes, it starts on the strong-architect (pi · openai-codex/gpt-6.3-astra · medium), picked by the ratings: openness high, reach high (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Resolve related failures together and avoid needless delivery retries (delivery-convergence).

Recommended next step: Plan reliable delivery and bounded correction now. It has no dependencies and addresses the owner's priority of avoiding repeated review and execution.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked to “review the evidence and active followmsups and suggest a comprehensive chnage to address this” and chose “Yes” to scoping the comprehensive option, all seven areas together, not the narrower reporting fixes. The original case is evidence, not a request to alter it.

## Research relied on
- 149: replay of consecutive rounds and late requirement refusal determines recovery and readiness safeguards.
- 150: proof probes and check lifecycle show why incomplete evidence must not pass.
- 151: full follow-up inventory separates overlapping symptoms from independent work. Include trusted settings, review inputs and consolidation of recurring warnings as proposed; keep unrelated in-place recovery separate.

## Capabilities and overlaps
Existing review owns proof, review authority, timing and correction decisions; existing completion owns readiness and revalidation; existing sessions owns background return. No new capability. Keep atomic-task-slicing and mechanical-execution-loop separate (worker dispatch), kit-logic-testable-in-memory separate (test speed), phase-one-follow-up-hygiene separate (general queue), starts-show-only-what-is-needed separate (start size), general-hand-over separate (project tooling). No dependency on temporary budget restoration or changes to completed-session-starts-planning.

## Why these items
One outcome needs continuous evidence from check to acceptance; separate changes would leave gaps at the handovers.

## What comes next
Plan reliable delivery and bounded correction now. It has no dependencies and addresses the owner's priority of avoiding repeated review and execution.

## Follow-ups read
- the-test-file-tests-govkit-deliver-test-20261212: left
- the-project-s-check-ran-long-in-plan-com-20261212: taken up by delivery-convergence
- use-the-recorded-approval-in-bounded-rev-20261211: taken up by delivery-convergence
- the-project-s-check-ran-long-in-plan-rev-20261211: taken up by delivery-convergence
- the-project-s-check-ran-long-in-plan-car-20261211: taken up by delivery-convergence
- the-project-s-check-ran-long-in-plan-app-20261211: taken up by delivery-convergence
- correct-the-separate-branch-created-noti-20261211: left
- add-a-way-to-reconcile-an-uncertain-plan-20261211: left
- worker-hand-over-prompt-says-commit-noth-20261210: left
- the-project-s-check-ran-long-in-plan-pla-20261210: taken up by delivery-convergence
- parseplan-reads-only-the-first-bullet-of-20261210: taken up by delivery-convergence
- parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210: left
- govkit-bin-text-limits-mjs-exits-0-even-20261210: left
- consider-moving-the-project-s-testing-le-20261210: left
- when-main-moves-while-the-project-s-chec-20261209: left
- time-each-test-file-on-a-quiet-host-or-t-20261209: taken up by delivery-convergence
- this-repository-s-agent-rules-list-the-k-20261209: left
- the-thrown-error-for-a-refused-start-rea-20261209: left
- the-testing-standard-s-paragraph-label-f-20261209: left
- the-start-of-a-delivery-review-runs-ever-20261209: taken up by delivery-convergence
- the-simple-work-cases-in-complete-merge-20261209: left
- the-route-not-accepted-wrote-none-under-20261209: left
- the-reporter-measures-a-file-s-time-in-t-20261209: taken up by delivery-convergence
- the-project-s-own-rules-in-govkit-yaml-d-20261209: taken up by delivery-convergence
- the-project-s-check-ran-long-in-plan-tes-20261209: taken up by delivery-convergence
- the-project-s-check-ran-long-in-plan-sma-20261209: taken up by delivery-convergence
- the-project-s-check-ran-long-in-plan-par-20261209: taken up by delivery-convergence
- the-project-s-check-ran-long-in-plan-kit-20261209-2: taken up by delivery-convergence
- the-project-s-check-ran-long-in-plan-kit-20261209: taken up by delivery-convergence
- the-project-check-s-expected-time-and-ce-20261209: left
- the-project-check-and-long-proofs-run-in-20261209: taken up by delivery-convergence
- the-plan-check-could-list-every-size-lim-20261209: left
- the-packet-of-a-re-review-carries-only-t-20261209: taken up by delivery-convergence
- the-owner-text-for-a-revised-meaning-say-20261209: left
- the-mechanical-check-of-a-delivery-does-20261209: taken up by delivery-convergence
- the-kit-text-requirements-reach-the-plan-20261209: left
- the-execute-card-says-split-them-further-20261209: left
- the-delivery-review-packet-s-entry-to-fi-20261209: left
- the-delivery-check-reports-a-proof-as-fa-20261209: taken up by delivery-convergence
- the-delivery-check-reads-the-check-setti-20261209: taken up by delivery-convergence
- the-copy-helper-keys-its-cache-by-the-bu-20261209: left
- the-ask-to-accept-a-change-is-written-by-20261209: left
- the-ask-on-a-kit-text-plan-counts-growth-20261209: left
- the-ask-about-what-is-wanted-still-adds-20261209: left
- tests-govkit-move-from-old-kit-test-mjs-20261209: left
- tests-govkit-hand-packets-test-mjs-68-0-20261209: left
- tests-govkit-complete-merge-test-mjs-110-20261209: left
- tests-govkit-complete-clones-and-checks-20261209: left
- sessions-put-an-offer-of-a-cheaper-or-st-20261209: left
- run-the-project-s-full-check-in-the-back-20261209: taken up by delivery-convergence
- remember-the-owner-s-allowing-of-a-test-20261209: taken up by delivery-convergence
- regenerate-govkit-docs-what-every-record-20261209: left
- proofs-that-are-observations-a-described-20261209: taken up by delivery-convergence
- project-local-kinds-of-follow-up-for-exa-20261209: left
- offer-a-follow-up-for-each-old-test-file-20261209: left
- no-released-text-describes-the-keys-of-c-20261209: left
- let-the-delivery-check-take-its-run-time-20261209: left
- keep-the-offer-of-a-cheaper-model-out-of-20261209: left
- have-plan-written-check-refuse-to-call-t-20261209: left
- govkit-design-md-how-guidance-is-deliver-20261209-2: left
- count-a-removal-s-words-the-same-way-as-20261209: left
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209: left
- choose-the-tests-a-change-runs-from-the-20261209: left
- bring-the-testing-guide-template-s-openi-20261209: left
- at-delivery-a-task-s-proof-is-not-run-on-20261209: left
- after-an-accepted-change-the-kit-could-n-20261209: left
- a-trial-harness-script-that-makes-the-pr-20261209: left
- a-test-for-the-simple-work-refusal-of-a-20261209: left
- a-task-proof-that-passes-by-printing-0-f-20261209: taken up by delivery-convergence
- a-route-done-in-place-that-is-killed-dur-20261209: left
- a-project-setting-that-serves-the-projec-20261209: left
- a-project-s-govkit-yaml-accepts-rules-fo-20261209: left
- a-planner-of-simple-work-that-fills-the-20261209: left
- a-plan-review-packet-carried-one-of-the-20261209: left
- a-model-with-a-provider-style-prefix-tha-20261209: left
- worker-results-written-as-blockquotes-be-20261208: left
- when-govkit-open-and-the-route-that-star-20261208: left
- when-an-item-changes-a-requirement-the-t-20261208: left
- two-plan-written-commits-for-change-tags-20261208: left
- this-project-s-settings-list-the-kit-s-d-20261208: left
- the-testing-standard-says-agents-never-r-20261208: left
- the-summary-of-a-proof-that-names-two-te-20261208: taken up by delivery-convergence
- the-skill-md-error-table-row-for-check-r-20261208: left
- the-reader-drops-with-nothing-said-a-lin-20261208: left
- the-rating-criteria-do-not-see-that-work-20261208: left
- the-planning-only-test-every-field-line-20261208: left
- the-planner-sets-a-research-scope-in-pro-20261208: left
- the-packet-of-a-plan-review-prints-the-r-20261208: left
- the-packet-for-a-plan-review-printed-onl-20261208: left
- the-offer-of-a-cheaper-planner-is-put-as-20261208: left
- the-messages-of-the-mark-show-the-look-i-20261208: left
- the-mechanical-check-s-size-and-named-by-20261208: taken up by delivery-convergence
- the-mechanical-check-runs-every-backtick-20261208: taken up by delivery-convergence
- the-mechanical-check-marks-a-proof-as-fa-20261208: taken up by delivery-convergence
- the-mechanical-check-flags-a-task-as-dif-20261208: taken up by delivery-convergence
- the-mechanical-check-flags-a-proof-as-fa-20261208: taken up by delivery-convergence
- the-live-check-standard-says-the-real-ag-20261208: left
- the-live-check-standard-asks-that-a-live-20261208: left
- the-limit-on-what-a-planning-session-rea-20261208: left
- the-kit-should-decide-the-re-check-of-a-20261208: left
- the-kit-omits-the-background-mark-so-a-w-20261208: left
- the-hand-copied-guide-to-the-records-has-20261208: left
- the-follow-up-template-s-seen-in-line-na-20261208: left
- the-fake-paseo-s-base-answers-have-no-ag-20261208: left
- the-entry-a-delivery-review-packet-gives-20261208: left
- the-delivery-route-runs-the-mechanical-c-20261208: taken up by delivery-convergence
- the-delivery-review-packet-s-result-to-f-20261208: left
- the-delivery-review-packet-gives-the-rev-20261208: left
- tasks-handed-one-after-another-lose-thei-20261208: left
- status-shows-whole-minutes-only-a-hand-o-20261208: left
- release-when-the-kit-s-check-fails-name-20261208: left
- open-ended-exploration-needs-its-own-way-20261208: left
- no-test-makes-a-workspace-s-archive-fail-20261208: left
- high-priority-the-owner-s-ranking-superf-20261208: left
- govkit-measure-reports-how-many-reposito-20261208: left
- govkit-docs-what-every-record-asks-md-sa-20261208: left
- govkit-docs-what-every-record-asks-md-is-20261208: left
- govkit-design-md-what-the-kit-does-not-g-20261208: left
- git-store-mjs-treats-merge-tree-as-a-cal-20261208: left
- for-simple-work-main-session-executor-me-20261208: left
- each-task-s-proof-covers-only-its-own-fi-20261208: left
- deliver-check-writes-a-stored-result-int-20261208: taken up by delivery-convergence
- ask-paseo-s-makers-for-a-finish-notice-o-20261208: left
- a-test-for-the-two-10-2-items-that-have-20261208: left
- a-test-for-the-empty-folder-rule-itself-20261208: left
- a-service-call-that-fails-with-no-error-20261208: left
- a-revised-meaning-s-ask-shows-only-what-20261208: left
- a-research-worker-said-it-saw-only-the-f-20261208: left
- a-research-worker-s-valid-result-is-refu-20261208: left
- a-research-hand-over-packs-every-questio-20261208: left
- a-planner-whose-change-was-withdrawn-is-20261208: left
- a-planner-s-research-result-cannot-be-fi-20261208: left
- a-planner-on-a-stronger-profile-than-the-20261208: left
- a-plan-written-after-another-change-merg-20261208: left
- a-plan-step-cannot-name-a-top-level-dotf-20261208: left
- a-live-check-of-heartbeat-update-with-a-20261208: left
- a-line-of-a-card-s-step-that-starts-with-20261208: left
- a-later-kit-command-closes-the-workspace-20261208: left
- a-change-that-the-plan-says-must-merge-a-20261208: left
- a-change-that-adds-a-setting-cannot-use-20261208: left
- windows-change-approval-does-not-recogni-20261207: left
- when-risk-is-rated-high-the-plan-s-revie-20261207: left
- what-the-agent-says-to-the-owner-at-the-20261207: left
- the-scratch-trial-becomes-a-tool-one-com-20261207: left
- the-review-entry-s-sections-for-a-delive-20261207: left
- the-ratings-rule-gives-no-anchor-for-mid-20261207: left
- the-planning-card-does-not-say-which-id-20261207: left
- the-planner-is-shown-for-each-file-a-tas-20261207: left
- the-plan-check-in-record-submit-record-c-20261207: left
- the-one-ask-for-simple-work-is-long-for-20261207: left
- the-guide-what-every-record-asks-has-no-20261207: left
- the-delivery-check-skips-or-narrows-the-20261207: left
- the-cost-measure-gives-a-change-s-own-sh-20261207: left
- the-capability-table-in-govkit-design-md-20261207: left
- test-the-profile-rules-by-replaying-fini-20261207: left
- stale-texts-after-levels-the-where-here-20261207: left
- small-faults-in-what-the-commands-print-20261207: left
- setting-a-model-for-one-task-takes-the-p-20261207: left
- restarting-an-action-on-an-open-change-d-20261207: left
- project-check-runs-without-installed-dep-20261207: left
- make-the-record-check-s-rows-plangap-ana-20261207: left
- govkit-trace-md-and-govkit-needs-md-are-20261207: left
- govkit-models-and-the-session-reading-de-20261207: left
- govkit-docs-example-agent-run-md-still-s-20261207: left
- for-simple-work-of-a-few-lines-with-a-co-20261207: left
- follow-ups-filed-by-the-move-are-labelle-20261207: left
- count-how-often-a-plan-review-sends-an-a-20261207: left
- completion-s-record-can-say-follow-ups-r-20261207: left
- an-escalation-ladder-and-an-inbox-where-20261207: left
- after-the-owner-s-feedback-on-an-ask-the-20261207: left
- a-worker-s-result-with-one-blank-line-to-20261207: left
- a-way-for-a-scratch-project-to-be-given-20261207: left
- a-wanted-item-is-the-first-section-of-it-20261207: left
- a-session-s-use-is-recorded-under-one-mo-20261207: left
- a-refactoring-path-measure-existing-test-20261207: left
- a-project-updated-to-a-release-that-know-20261207: left
- a-planning-hand-over-can-open-with-a-ver-20261207: left
- a-plan-s-scenario-table-needs-a-row-for-20261207: left
- a-plan-in-govkit-whose-simple-path-was-r-20261207: left
- a-plan-has-no-command-to-add-or-revise-o-20261207: left
- a-one-word-yes-is-recorded-with-a-long-a-20261207: left
- a-move-session-pushed-twice-without-an-a-20261207: left
- a-host-level-publication-setting-that-pr-20261207: left
- a-delivered-task-is-handed-again-wheneve-20261207: left
- a-code-design-standard-ownership-of-stat-20261207: left
- a-change-to-the-move-helper-landed-while-20261207: left
- a-capability-for-strategy-deciding-what-20261207: left
- a-capability-for-self-improvement-the-pr-20261207: left
- work-whose-result-a-person-reads-or-uses-20261206: left
- when-the-fifth-project-has-moved-from-th-20261206: left
- the-project-settings-reader-has-no-test-20261206: left
- the-packet-for-a-plan-review-prints-a-re-20261206: left
- the-move-s-survey-could-list-every-place-20261206: left
- the-move-from-the-old-kit-carries-a-proj-20261206: left
- the-live-check-has-no-fixed-default-mode-20261206: left
- research-entries-are-numbered-when-writt-20261206: left
- git-store-mjs-and-install-mjs-now-import-20261206: left
- finish-gives-no-account-of-what-it-alrea-20261206: left
- execute-says-nothing-is-left-to-hand-whe-20261206: taken up by delivery-convergence
- an-update-skips-a-project-whose-main-che-20261206: left
- a-research-report-does-not-close-the-que-20261206: left
- a-relative-xdg-config-home-is-silently-i-20261206: left
- a-project-s-slow-lane-runs-apart-from-th-20261206: left
- a-model-named-for-one-hand-over-is-recor-20261206: left
- a-follow-up-filed-from-a-project-the-lis-20261206: left
- show-the-wanted-items-as-one-dependency-20261205: left
- one-call-that-answers-several-sections-o-20261205: left
- a-change-to-the-constitution-that-the-re-20261205: left
- the-meaning-stage-steps-print-only-after-20261204: left
- small-robustness-defects-found-by-readin-20261204: left
- hand-over-and-cost-recording-work-only-u-20261204: left
- a-long-wait-for-the-owner-s-acceptance-e-20261204: left
- a-later-item-on-model-selection-and-cont-20261204: left
- a-handed-worker-commits-nothing-and-a-ro-20261204: left

---

entry: 58
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-12
session: 01a26843-ee89-778f-b6cd-45a6df36b5eb
authority: Approve
base: 47cfcb765
summary: Bound tasks, prove shared orchestration in execution, then apply it to research
concerns: research-completeness (research, sessions, review); atomic-task-slicing (planning); mechanical-execution-loop (execution, sessions)
checked: 2026-12-12T12:11:57.130Z
recorded: 2026-12-12T12:20:05.319Z

## Approved
- item research-completeness
- item atomic-task-slicing
- item mechanical-execution-loop

## Shown to the owner
### Ratings for what starts now

- Risk: high: Incorrect task boundaries could silently authorize the wrong edits in projects using the kit.
- Openness: middle: There are several ways to fix a task’s scope and proof across the different approval paths.
- Reach: high: Task definitions connect planning, review, worker assignments and proof checks.

### Item 1 of 3: Small, self-contained tasks for cheap executors

- Capability: planning (existing)
- Depends on: two-phase-path-driven-planning

**Contributes to**

- planning: Ensures tasks are scoped as small, self-contained behaviors with explicit write boundaries and direct proofs so cheap executors succeed on the first try.
- Objective: Cost and Owner's time — lowers execution cost and eliminates unnecessary planner wake-ups by making tasks fit cheap models cleanly.

**Why**

Cheap executors currently stop halfway or return partial results when handed wide multi-file tasks or test-only units that hit bugs outside their allowed files. Each partial return wakes the expensive planning agent to re-slice and re-dispatch.

**What changes**

- Tasks that change behavior with a direct test pair the code change and its direct test in the same unit unless the plan states why they must stay separate.
- Each task lists the exact files the worker is allowed to edit separately from the files it only reads, so write boundaries can be checked mechanically.
- Tasks scoped to one small behavior with a short command proof and no judgment or final wording are marked eligible for cheap mechanical execution; exceptions state why they are excluded.
- Before dispatch, each eligible task’s boundaries, checks and required evidence are fixed within the scope you approved, without another approval step. Workers can report results but cannot silently change those terms.

**You will see**

- New plans list allowed edit files separately from read files on each task and pair code changes with their direct tests by default.
- Eligible tasks are clearly marked for cheap mechanical execution, while tasks needing judgment or wider scope state their reason.

**Not included**

- A hard-coded numerical file-count cap per task (to be evaluated after piloting).
- The mechanical execution loop runner itself (covered by the dependent item `mechanical-execution-loop`).
- Changes to how delivery review or owner acceptance work.

### Item 2 of 3: Mechanical execution loop for cheap executors

- Capability: execution (existing), sessions (existing)
- Depends on: item 1

**Contributes to**

- execution: Runs eligible tasks serially through a deterministic, code-owned loop that checks write boundaries, runs proofs, handles bounded retries and one-step model escalation, and stops only on genuine blockers.
- sessions: Runs the loop as a visible Paseo background task with visible worker sessions and live status monitoring, keeping the planning agent asleep until a blocker occurs or all tasks finish.
- Objective: Cost and Owner's time — shifts routine task execution and proof verification out of the planning agent onto cheap executors, maximizing small subscriptions.

**Why**

During execution, the planning agent currently acts as a token-heavy loop—waking up after every worker finishes to check results, handle partial failures, and dispatch the next task. This burns frontier quota on routine execution.

**What changes**

- Eligible tasks run serially in a code-owned mechanical loop launched as a visible Paseo background task after the planner's turn ends, with each worker session also visible and live status monitorable.
- Each worker receives only its task scope, allowed edit files, read files, and proof command—not the full plan, ledger, or conversation history.
- After each attempt, code verifies that only allowed files were changed and runs the task's approved proof command itself rather than trusting the worker's claim.
- On an in-scope proof failure, the loop runs at most one automatic retry on the cheap executor with bounded failure output; if the cheap executor is still blocked or fails in scope, the loop escalates one step to the standard executor profile automatically.
- The loop stops, preserves the failed state for diagnosis without advancing, and wakes the planning agent once only when a genuine blocker occurs (escalated attempt fails, out-of-scope edit, dirty workspace, timeout, or spec/authority question) or when all eligible tasks finish. Execution establishes shared assignment, validation, progress, recovery and notification mechanisms for the later research loop, without sharing retry or acceptance policy.

**You will see**

- When execution starts on eligible tasks, the planner's turn ends and a visible Paseo background task runs the loop, with each worker session visible and status monitorable.
- Routine passes, single retries, and one-step executor escalations complete without waking the planning agent; every attempt is recorded in the plan ledger.
- Genuine blockers stop the loop cleanly and wake the planning agent once with the recorded diff, failure output, and reason.

**Not included**

- Parallel workers editing the same workspace simultaneously.
- Escalation beyond the standard executor profile (e.g., auto-promoting to an architect or changing approved scope).
- A general-purpose software factory or SDK for outside projects.
- Changes to independent delivery review or owner acceptance gates.

### Item 3 of 3: Research must be complete before decisions rely on it

- Capability: research (existing), sessions (existing), review (existing)
- Depends on: item 2

**Contributes to**

- research: Decisions rest on complete, checked evidence and unfinished investigations resume at the gaps.
- sessions: Time estimates monitor progress without ending research.
- review: Reviewers receive the right research for the work they judge.
- Objective: Outcome and cost improve when omissions cannot silently shape decisions and completed checks are not repeated.

**Why**

A worker can skip checks or stop at a time limit and still submit an apparently complete answer. Reviewers can miss the evidence, and a replacement worker can repeat finished work.

**What changes**

- For each decision the planner sets out the questions, sources, evidence needed and what counts as done, splitting large investigations into separately checkable pieces.
- The kit rejects detectable omissions and mismatches. The planner must judge whether the evidence supports the decision before recommending it, even on short paths.
- Research has no arbitrary deadline. Estimates guide monitoring only; a real obstacle needs evidence of what failed and what would unblock it.
- Progress survives interruption or restart. Only gaps and invalidated evidence go back for work, not checks already verified.
- Plan and delivery reviewers get all relevant research, including corrections and task evidence, linked to the decision it supports. The same code that coordinates execution assigns research checks, validates returns and recovers gaps without waking the planner for routine work.

**You will see**

- A plausible answer that skips a required check stops approval and names the gap.
- A worker making progress continues past the estimate; after interruption the next worker receives the evidence and only outstanding checks.
- A reviewer can trace every relevant conclusion, even when citations span several bullets.

**Not included**

- Changing model selection, general worker policy, test time limits or who reviews.
- Requiring fresh research where existing evidence settles the decision, or widening outside research beyond what the risk and choices warrant.

Planner: when you say yes, it starts on the strong-planner (pi · openai-codex/gpt-6.2-sol · medium), picked by the ratings: openness middle, reach high (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, Small, self-contained tasks for cheap executors (atomic-task-slicing); item 2, Mechanical execution loop for cheap executors (mechanical-execution-loop); item 3, Research must be complete before decisions rely on it (research-completeness).

Recommended next step: Start with small, self-contained tasks, then build the shared loop for execution, then use it for research. Plan the boundaries together now so research can reuse the loop without inheriting execution deadlines or retry limits.

How item 1 goes, the one to begin on: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked “Can we design the research tasks more mechanically so the worker cannot skip sections” and said “Ideally these two mechanism could sue shared helpers and mechanics”. After choosing one comprehensive research change, the owner asked to plan the sequence together and capture the research. “Yes” selected task slicing, execution with shared machinery, then research. No implementation or individual plan approval inferred. The two earlier items retain their separate boundaries. Model policy remains unchanged.

## Research relied on
- #131: earlier task and loop research supports direct proofs and bounded slices, not a numerical size rule.
- #184 and #185 are partial returns retained for continuity, not accepted findings. #195 could not access the spoken video; exclude its claims and the quoted failure rate from decisions.
- #186: disclosure did not repair missing checks.
- #187: intake syntax permits hidden gaps.
- #188: later planning cannot guarantee completeness.
- #189: retries do not automatically carry subpoint progress.
- #190: preserve results across restarts; exempt research from time-only escalation.
- #191: include all relevant review evidence, not the first bullet.
- #192: separate collection from appraisal and storage from resumption.
- #193: adopt incremental tasks and appropriate user-level proofs, not prompt-only protection or mandatory startup scripts.
- #194: adopt structured results and precise corrections; defer database choice and reject destructive rollback.
- #196: settlement instructions do not prove evidence; retain explicit appraisal.
- #197: model scorers are not deterministic checks. Defer benchmark infrastructure.
- #198: freeze authorized task criteria at dispatch rather than presuming owner approval of later tasks.
- #199: separate loop notification from planner wake-ups, preserve authority and execution-specific retry limits. No scratch commits, sandbox redesign or general delivery changes.

## Capabilities and overlaps
Existing planning owns assignment scope, execution owns proof and retry, sessions owns routing and monitoring, research owns sufficiency and continuity, review owns reviewer evidence. No new capability. Keep general hand-over, input trimming, rule and template trimming, delivery convergence and follow-up hygiene separate: no general launch, text reduction, delivery retry or backlog policy changes. Use exact task paths, not a general parser repair. Preserve independent review. Changes to the same worker-return requirement are sequential: research retains the execution controller and changes only research monitoring.

## Why these items
Task definitions make independent checking possible. Execution proves shared mechanics with command proofs; research reuses them with different evidence and recovery rules. Each can be checked and delivered separately.

## What comes next
Start with small, self-contained tasks, then build the shared loop for execution, then use it for research. Plan the boundaries together now so research can reuse the loop without inheriting execution deadlines or retry limits.

## Follow-ups read
- parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210: left
- this-repository-s-agent-rules-list-the-k-20261209: left
- the-messages-of-the-mark-show-the-look-i-20261208: left
- the-live-check-standard-asks-that-a-live-20261208: left
- each-task-s-proof-covers-only-its-own-fi-20261208: left
- a-test-for-the-two-10-2-items-that-have-20261208: left
- a-change-that-adds-a-setting-cannot-use-20261208: left
- the-planner-is-shown-for-each-file-a-tas-20261207: left
- the-plan-check-in-record-submit-record-c-20261207: left
- stale-texts-after-levels-the-where-here-20261207: left
- make-the-record-check-s-rows-plangap-ana-20261207: left
- a-way-for-a-scratch-project-to-be-given-20261207: left
- a-wanted-item-is-the-first-section-of-it-20261207: left
- a-planning-hand-over-can-open-with-a-ver-20261207: left
- a-plan-s-scenario-table-needs-a-row-for-20261207: left
- a-plan-has-no-command-to-add-or-revise-o-20261207: left
- work-whose-result-a-person-reads-or-uses-20261206: left
- a-follow-up-filed-from-a-project-the-lis-20261206: left
- show-the-wanted-items-as-one-dependency-20261205: left
- worker-hand-over-prompt-says-commit-noth-20261210: left
- the-execute-card-says-split-them-further-20261209: taken up by mechanical-execution-loop
- choose-the-tests-a-change-runs-from-the-20261209: left
- a-trial-harness-script-that-makes-the-pr-20261209: left
- worker-results-written-as-blockquotes-be-20261208: taken up by mechanical-execution-loop
- the-fake-paseo-s-base-answers-have-no-ag-20261208: left
- tasks-handed-one-after-another-lose-thei-20261208: taken up by mechanical-execution-loop
- no-test-makes-a-workspace-s-archive-fail-20261208: left
- an-escalation-ladder-and-an-inbox-where-20261207: left
- a-worker-s-result-with-one-blank-line-to-20261207: taken up by mechanical-execution-loop
- a-delivered-task-is-handed-again-wheneve-20261207: left
- a-project-s-slow-lane-runs-apart-from-th-20261206: left
- a-later-item-on-model-selection-and-cont-20261204: left
- the-planner-sets-a-research-scope-in-pro-20261208: taken up by research-completeness
- the-packet-of-a-plan-review-prints-the-r-20261208: taken up by research-completeness
- the-limit-on-what-a-planning-session-rea-20261208: left
- the-delivery-review-packet-gives-the-rev-20261208: taken up by research-completeness
- open-ended-exploration-needs-its-own-way-20261208: left
- high-priority-the-owner-s-ranking-superf-20261208: taken up by research-completeness
- govkit-measure-reports-how-many-reposito-20261208: left
- a-research-worker-said-it-saw-only-the-f-20261208: taken up by research-completeness
- a-research-hand-over-packs-every-questio-20261208: taken up by research-completeness
- a-plan-written-after-another-change-merg-20261208: left
- research-entries-are-numbered-when-writt-20261206: taken up by research-completeness
- a-research-report-does-not-close-the-que-20261206: taken up by research-completeness
- the-test-file-tests-govkit-deliver-test-20261212: left
- consider-moving-the-project-s-testing-le-20261210: left
- the-testing-standard-s-paragraph-label-f-20261209: left
- the-project-check-s-expected-time-and-ce-20261209: left
- the-delivery-review-packet-s-entry-to-fi-20261209: left
- the-copy-helper-keys-its-cache-by-the-bu-20261209: left
- let-the-delivery-check-take-its-run-time-20261209: left
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209: left
- bring-the-testing-guide-template-s-openi-20261209: left
- at-delivery-a-task-s-proof-is-not-run-on-20261209: left
- a-plan-review-packet-carried-one-of-the-20261209: taken up by research-completeness
- the-testing-standard-says-agents-never-r-20261208: left
- the-packet-for-a-plan-review-printed-onl-20261208: taken up by research-completeness
- the-live-check-standard-says-the-real-ag-20261208: left
- the-kit-should-decide-the-re-check-of-a-20261208: left
- the-entry-a-delivery-review-packet-gives-20261208: left
- a-change-that-the-plan-says-must-merge-a-20261208: left
- the-delivery-check-skips-or-narrows-the-20261207: left
- for-simple-work-of-a-few-lines-with-a-co-20261207: left
- the-packet-for-a-plan-review-prints-a-re-20261206: taken up by research-completeness
- automatically-start-independent-intake-f-20261212: left
- correct-the-separate-branch-created-noti-20261211: left
- add-a-way-to-reconcile-an-uncertain-plan-20261211: left
- the-thrown-error-for-a-refused-start-rea-20261209: left
- tests-govkit-move-from-old-kit-test-mjs-20261209: left
- when-govkit-open-and-the-route-that-star-20261208: left
- the-kit-omits-the-background-mark-so-a-w-20261208: left
- status-shows-whole-minutes-only-a-hand-o-20261208: left
- govkit-design-md-what-the-kit-does-not-g-20261208: left
- ask-paseo-s-makers-for-a-finish-notice-o-20261208: left
- a-service-call-that-fails-with-no-error-20261208: left
- a-research-worker-s-valid-result-is-refu-20261208: taken up by research-completeness
- a-planner-whose-change-was-withdrawn-is-20261208: left
- a-planner-on-a-stronger-profile-than-the-20261208: left
- a-later-kit-command-closes-the-workspace-20261208: left

---

entry: 59
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-12
session: 01a26a99-ae52-71bd-b4af-de1112027910
authority: Do it now but as an in context simple path, using deepseek only.
base: 47cfcb765
summary: Delete the old kit's copy from the project, and correct the four sentences that point at it
concerns: old-kit-folder-removed (distribution)
checked: 2026-12-12T14:23:45.754Z
recorded: 2026-12-12T14:24:01.483Z

## Approved
- item old-kit-folder-removed

## Shown to the owner
### Ratings for what starts now

- Risk: low: Reverting one commit restores every file, the check and the first clone show anything missed, and nothing that runs reads the copy; the floor for removing a guard does not apply because no check or command reads it.
- Openness: low: One obvious answer: delete the copy and the four sentences that point at it.
- Reach: low: One part, which nothing uses: no command, check or test reads it, and removing what nothing uses adds no reach.

### Item 1 of 1: Delete the old kit's copy from the project

- Capability: distribution (existing)
- Depends on: nothing

**Contributes to**

- distribution: it takes out a copy of the old kit that moving a project from the old kit does not read, leaving the kit's own files as the only thing the project carries.
- Objective: Cost — the project stops carrying 7.8 MB and 199 files that nothing uses, in every clone and every backup.

**Why**

The project keeps a whole copy of the old kit that nothing runs: 199 files, 7.8 MB, the largest thing in the folder that no requirement names. Every clone, backup and bundle carries it, and the owner has asked for it to go.

**What changes**

- The old kit's copy is gone from the project; no agent working here can read it.
- The rules a session loads and the introduction no longer describe it or point at it.
- Everything else behaves as before: no command, check or test read it.
- A new clone or backup carries 7.8 MB less in its working tree, while old commits still hold the copy.

**Why this is the least that does it**

Deleting the copy and correcting the four sentences that point at it is the whole of what was asked. A smaller version would leave the sentences dangling; a larger one would rewrite history and change every commit, tag and clone.

**You will see**

- The `legacy/` folder is absent from the project.
- The rules file and the introduction no longer mention it.
- The project's check still passes.

**Not included**

- Rewriting history, so old commits, branches and the 104 tags keep the copy.
- Removing the move skill, its tests or the requirement that describes moving a project from the old kit.
- Changing any requirement: none names the copy.

Planner: when you say yes, it starts on the normal-planner (pi · openai-codex/gpt-6.2-sol · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Delete the old kit's copy from the project (old-kit-folder-removed).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: `old-kit-folder-removed` now: it is the only item, nothing depends on it and nothing must land first. The owner asked for it now, in this session, on the simple path and on deepseek only.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
The owner asked "Can we remove the legacy folder permanently from git?", then "Do it now but as an in context simple [path] using deepseek only", and chose: delete the folder going forward and correct the sentences that name it, without rewriting history.

Settled with them: "permanently" was put as two different jobs, deleting from the project (one commit, reversible from history) and purging history (a rewrite of 604 commits, 11 tags and every clone, for about 7.2 MB). They chose the first. Ruled out: a history purge, a force-push, and the job of taking out the move skill.
Left to them, unchanged: the old kit survives in its own repository and in this one's history, so the reference for the gap check is not lost.

## Research relied on
Entry 203, the note drafted in this action: no requirement, command, check or test reads the copy, 27 files name a path inside it and four sentences are live instructions, and no `in_place` list means `AGENTS.md` is not a file safe to edit in place.

## Capabilities and overlaps
Existing: `distribution`. Its purpose covers the old kit and moving a project from it, and the copy is the old kit kept as reference, so no new capability is needed. No requirement changes, and the section says so.
Overlap 1, kept apart: the open plan `rules-trimmed` also edits `AGENTS.md`; it trims rule text and leaves these four sentences to this item, and whichever merges second brings itself up to the other's main.
Overlap 2, kept apart: the open follow-up `when-the-fifth-project-has-moved-from-th-20261206` removes the move skill, its tests and the requirement describing the move, which is not this copy.
Open plans `atomic-task-slicing`: no boundary needed, it touches neither.

## Why these items
One item, because the deletion and the four sentences are one outcome: with the sentences left, the rules send an agent to a folder that is gone. No second item can be split off without leaving the project saying something untrue.

## What comes next
`old-kit-folder-removed` now: it is the only item, nothing depends on it and nothing must land first. The owner asked for it now, in this session, on the simple path and on deepseek only.

## Follow-ups read
- `when-the-fifth-project-has-moved-from-th-20261206` (for distribution): left; it removes the move skill and its requirement, not this copy.
- `the-move-s-survey-could-list-every-place-20261206`, `the-move-from-the-old-kit-carries-a-proj-20261206`, `finish-gives-no-account-of-what-it-alrea-20261206`, `an-update-skips-a-project-whose-main-che-20261206`, `git-store-mjs-and-install-mjs-now-import-20261206`, `a-project-s-govkit-yaml-accepts-rules-fo-20261206`, `no-released-text-describes-the-keys-of-c-20261209`, `release-when-the-kit-s-check-fails-name-20261208` and the rest open for distribution: not applicable, each concerns the move, install, update or release commands, which this item does not touch.

---

entry: 60
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-13
session: 50a9492c-4fe6-4742-aa34-e4daa7a9dfa2
authority: Yes
base: f79edbb25
summary: Clarify stale-item refusal guidance so planners draft, submit, and approve with the plan at meaning stage
concerns: stale-item-guidance (planning)
checked: 2026-12-13T04:49:40.536Z
recorded: 2026-12-13T04:50:17.767Z

## Approved
- item stale-item-guidance

## Shown to the owner
### Ratings for what starts now

- Risk: low: Only changes error message wording in item-stale refusals and adds tests; reverting undoes all of it, tests show any mistake immediately, and no check or guard is weakened.
- Openness: low: One obvious answer: tell the planner to draft and submit the refreshed item and, at meaning stage, approve it with the plan.
- Reach: low: Touches only the item-stale refusal messages in govkit/bin/lib/action.mjs and their tests.

### Item 1 of 1: Stale-item refusal tells planners how to refresh in place

- Capability: planning (existing)
- Depends on: nothing

**Contributes to**

- planning: Gives planners accurate next-step guidance when refreshing a stale item during planning.
- Objective: Owner's time — stops planners from getting stuck or creating stray intake topics when an item goes stale.

**Why**

When a wanted item becomes stale after its change place exists, the refusal tells the planner to re-draft it and have the owner approve it, without mentioning submission or that approval happens with the plan. Planners then try an impossible intent route and work around session ownership.

**What changes**

- When a stale item blocks plan drafting or checking, the refusal tells the planner to draft and submit the refreshed item.
- At the meaning stage (when the change place already exists), the refusal states that the refreshed item is approved with the plan rather than through a separate intent-approval route.
- At the intent stage (before the change place exists), the refusal still directs the planner to draft, submit, and have the owner approve the item.
- Automated tests verify the stale-item refusal guidance at both intent and meaning stages.

**Why this is the least that does it**

Only the stale-item refusal messages and their tests change; a smaller edit that omitted submitting the draft or distinguishing the meaning stage would still leave planners stuck on `not-at-intent`.

**You will see**

- Running plan drafting on a stale item at the meaning stage prints the draft-and-submit command and explains that approval happens with the plan.
- The affected unit tests pass.

**Not included**

- Changing how staleness is detected or how `intent.overlay` works.
- Changing session ownership rules or cleaning up existing stray drafts.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Stale-item refusal tells planners how to refresh in place (stale-item-guidance).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Build `stale-item-guidance` immediately as simple work. It depends on nothing, and the owner asked to build it now.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
The owner asked to diagnose session `01a26db4-c077-777f-a8a4-7309577cf2f8`, where a planner at the meaning stage hit `item-stale`, re-drafted the item without submitting it, saw `not-at-intent`, and messaged another session to create a stray intake topic. After the diagnosis, the owner said: "Build this now".

## Research relied on
none needed: the session log and `govkit/bin/lib/action.mjs` directly showed the `item-stale` refusal sites (lines 2039 and 2104) and the `not-at-intent` rule (line 1250).

## Capabilities and overlaps
- `planning` (existing): covers planning commands, stale-item handling, and plan drafting; leaves out execution and completion.
- Overlaps: none found. No open plan or wanted item changes `item-stale` refusal wording.

## Why these items
One item (`stale-item-guidance`) delivers the complete fix and its tests as a single outcome.

## What comes next
Build `stale-item-guidance` immediately as simple work. It depends on nothing, and the owner asked to build it now.

## Follow-ups read
none open

---

entry: 61
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-13
session: 7ee50523-af54-4f3b-929f-208738dbac43
authority: Yes
base: 55b2ad1b9
summary: Wanted items for delivery-check reuse and execution-loop wait timeout fixes
concerns: delivery-check-reuse (review, sessions); loop-wait-timeout (execution, sessions)
checked: 2026-12-13T13:00:07.955Z
recorded: 2026-12-13T13:03:08.759Z

## Approved
- item delivery-check-reuse
- item loop-wait-timeout

## Shown to the owner
### Ratings for what starts now

- Risk: low: Fixes background reuse and wake-up timer cleanup without weakening any verification gate or check identity; reverting undoes it cleanly and tests verify both behaviors.
- Openness: low: One clear fix: reuse matching passed runs on delivery-review start, pass prior results to backgroundCheck, and store/remove the check wake-up timer id.
- Reach: middle: Touches deliver.mjs, verification-run.mjs, action.mjs, complete.mjs, and their tests.

### Item 1 of 2: Reuse passed delivery checks and clean up check timers

- Capability: review (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- review: Makes background delivery checks actually reuse a matching passed result when delivery review starts, as already promised.
- sessions: Ensures delivery-check wake-up timers are tracked and removed when the check ends or the change ends.
- Objective: Cost and Owner's time — stops repeated 5–6 minute full test runs and lingering wake-up schedules from blocking delivery review.

**Why**

When a background delivery check finishes and passes, starting delivery review ignores the kept result and launches a brand-new check in a loop. Meanwhile, the check's wake-up timer is never stored or removed, so stale schedules keep firing after the check and even after the change finishes.

**What changes**

- Starting delivery review when a matching passed background check already exists reuses that result instead of starting a new check generation.
- Background delivery checks receive any prior matching check results so unchanged proofs and project checks are reused.
- The wake-up timer created for a background delivery check is recorded and removed when the check finishes, when the review passes, or when the change ends.
- Automated tests cover reusing a passed background check on a second delivery-review start and removing the check's wake-up timer at check end and change end.

**Why this is the least that does it**

Both the reuse gap and the unremoved wake-up timer live in the same background delivery-check lifecycle; fixing only reuse would still leave stale timers firing, and fixing only timers would still leave delivery review looping on new checks.

**You will see**

- After a background delivery check passes, running `govkit start delivery-review <plan>` reuses the passed result immediately without starting another check.
- No `check · <plan>` wake-up schedule remains firing after the check finishes or the change completes.
- The affected delivery-run and review tests pass.

**Not included**

- Changing how check input fingerprints are computed.
- Changing foreground delivery-check reuse or worker hand-over timers.

### Item 2 of 2: Keep the execution loop waiting past one minute

- Capability: execution (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- execution: Lets the serial mechanical execution loop wait for workers across their full time budget while preserving real timeout and failure detection.
- sessions: Keeps the planner asleep during ordinary worker progress instead of waking it on false launch-unknown blockers after one minute.
- Objective: Owner's time and Outcome — makes the mechanical execution loop usable for real tasks that run longer than 60 seconds.

**Why**

The mechanical execution loop waits on each worker using a wait call that is killed after 60 seconds by the launcher's fixed process limit. Any healthy worker that takes longer than one minute is misreported as an unknown launch failure, aborting the loop and waking the planner prematurely.

**What changes**

- Waiting for a worker in the mechanical execution loop continues across bounded wait calls for the full configured wait budget instead of being killed after 60 seconds.
- A bounded wait call that reaches its per-call limit while the worker is still running is treated as still running rather than an unknown launch failure.
- Real worker timeouts (exceeding the full wait budget) and real launch failures still block the loop as before.
- Automated tests verify that a worker outliving a single bounded wait call is waited on again until it finishes, without being declared launch-unknown.

**You will see**

- Running `govkit loop run <plan>` on a task that takes longer than 60 seconds waits for the worker to finish instead of exiting with `blocked (launch-unknown): paseo wait timed out`.
- The affected loop and launcher contract tests pass.

**Not included**

- Changing the global 60-second limit on other launcher CLI calls.
- Changing how the loop dispatches tasks, runs proofs, or retries failures.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted items are recorded, in this order: item 1, Reuse passed delivery checks and clean up check timers (delivery-check-reuse); item 2, Keep the execution loop waiting past one minute (loop-wait-timeout).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Recommend starting with `delivery-check-reuse` first, then `loop-wait-timeout`. Neither depends on the other, but fixing `delivery-check-reuse` first restores normal delivery review on `main` without needing `GOVKIT_SELF_COMMIT`.

How item 1 goes, the one to begin on: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
The owner reported that `govkit loop run` failed with `blocked (launch-unknown): /home/ubuntu/.local/share/node-runtime/bin/paseo wait timed out`, and directed "Fix both" for the loop wait timeout and the delivery-check reuse bug observed during `stale-item-guidance`. Two independent bug-fix items were shaped from repository research.

## Research relied on
- Research report 1 (drafted in this action): traced `paseo wait timed out` to `launch.mjs`'s fixed 60 s `LIMIT_MS` killing `waitWorker`'s 3600 s `paseo wait` call, which `loop.mjs` maps to `launch-unknown`; ruled out raising the global 60 s limit.
- Research report 2 (drafted in this action): traced repeated delivery checks to `initiateCheck` ignoring terminal passed runs and `backgroundCheck` passing no `prior` to `deliverCheck`, and traced lingering `check · <plan>` schedules to `initiateCheck` discarding `setWakeup`'s returned ids.

## Capabilities and overlaps
- `review` (existing) and `sessions` (existing) for `delivery-check-reuse`: covers background delivery-check reuse and check wake-up timer cleanup.
- `execution` (existing) and `sessions` (existing) for `loop-wait-timeout`: covers the mechanical execution loop's long-lived wait behavior and keeping the planner asleep during normal progress.
- Overlaps: none found with other wanted items or open plans.

## Why these items
- `delivery-check-reuse`: fixes background delivery-check reuse and wake-up timer cleanup, which currently blocks normal delivery review on `main`.
- `loop-wait-timeout`: fixes the mechanical execution loop's 60-second `paseo wait` kill, which currently aborts any task taking longer than one minute.
They are two independent defects in separate subsystems (`deliver.mjs`/`verification-run.mjs` vs `loop.mjs`/`launch.mjs`) and can be delivered and accepted separately.

## What comes next
Recommend starting with `delivery-check-reuse` first, then `loop-wait-timeout`. Neither depends on the other, but fixing `delivery-check-reuse` first restores normal delivery review on `main` without needing `GOVKIT_SELF_COMMIT`.

## Follow-ups read
Open follow-ups for `review`, `sessions`, and `execution` were reviewed; none directly duplicates these two newly observed regressions on `main`, so all existing open follow-ups are left.

---

entry: 62
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-13
session: 80533278-24e5-4b3c-b6b1-5728be674141
authority: Yes
base: a75aba7c2
summary: Harden delivery convergence, evidence filing, and simple-plan revisions in two independent items
concerns: delivery-evidence-convergence (review, execution, completion); simple-revision-no-extra-stop (owner-approvals, planning)
checked: 2026-12-13T14:39:43.643Z
recorded: 2026-12-13T14:48:54.258Z

## Approved
- item delivery-evidence-convergence
- item simple-revision-no-extra-stop

## Shown to the owner
### Ratings for what starts now

- Risk: low: Fixes concrete defects in evidence gating, draft preservation, packet holds, reuse display, and verification-run cleanup without weakening any verification gate; cleanly revertible and verified by focused tests.
- Openness: low: Each defect has one direct fix traced to a specific function seam in research report 224.
- Reach: middle: Touches action.mjs, deliver.mjs, hand.mjs, complete.mjs, verification-run.mjs, and their tests.

### Item 1 of 2: Unblock delivery convergence and stop wasted review cycles

- Capability: review (existing), execution (existing), completion (existing)
- Depends on: nothing

**Contributes to**

- review: Makes delivery review accept unchanged task evidence after a task revision, gives handed reviewers valid headings, and shows when a background check was reused.
- execution: Preserves completed task evidence across execution cycles and loop stops so finished tasks are not lost or re-filed through extra cycles.
- completion: Removes a finished change's verification record during cleanup so completed plans leave no stale check state behind.
- Objective: Cost and Owner's time — eliminates deadlocks and redundant execute-to-delivery-review cycles while preserving every verification gate.

**Why**

Revising a simple multi-task plan deadlocks delivery review on stale-evidence checks while execution can lose completed task evidence across cycles. Handed delivery reviewers are also given headings that submission refuses, background check reuse is hidden at start, and completed plans leave stale verification records behind.

**What changes**

- Unchanged tasks with verified passing evidence stay valid through delivery review after a later task-only plan revision, instead of triggering a stale-evidence deadlock.
- Execution preserves previously filed task evidence across loop stops and multi-task cycles so completed tasks do not have to be re-filed through extra review rounds.
- Handed delivery-review packets include only the headings that record submission accepts for that plan's path and scope.
- Starting a delivery review explicitly states when a matching passed background check was reused.
- Finishing or removing a change deletes its verification run record along with the rest of its temporary state.

**Why this is the least that does it**

Every item here is a direct defect in the same execution-to-delivery-review convergence loop; fixing only the stale-evidence gate would still leave multi-task cycles losing evidence or bouncing on invalid review-packet headings.

**You will see**

- A revised simple multi-task plan passes delivery review without re-running or re-filing unchanged tasks, and without losing earlier tasks' evidence across a loop stop.
- A handed delivery-review draft filled from its packet passes submission without heading errors, and a reused background check prints a reuse line on review start.
- Removing a completed change leaves no verification run record behind, and the affected execution, review, packet, and cleanup tests pass.

**Not included**

- Changing when a revised simple plan asks the owner for a second approval.
- Changing how check input fingerprints, test timing limits, or the mechanical loop's retry policy work.

### Item 2 of 2: Revise simple plans without unnecessary owner stops

- Capability: owner-approvals (existing), planning (existing)
- Depends on: nothing

**Contributes to**

- owner-approvals: Keeps simple work to one owner approval unless a revision raises ratings, adds an owner-only action, or goes outside the approved item.
- planning: Removes false plan-revision check failures on backticked commands in affected parts and on paths already removed by earlier tasks.
- Objective: Owner's time and Cost — avoids interrupting the owner and burning planner turns on routine in-scope simple-plan revisions.

**Why**

Adding a fix-up task or updating the affected-parts list inside an already-approved simple item currently forces a second owner approval stop. Plan revisions also fail on trivial path-parsing friction when citing backticked commands or files already removed by completed tasks.

**What changes**

- Revising a simple plan's affected parts or tasks while staying within the approved item's scope, ratings, and approved actions proceeds without asking the owner again.
- Simple-plan revisions that raise any rating, add an action requiring owner approval, or step outside the approved item still stop and ask the owner.
- Plan-revision checks accept backticked command examples in affected parts without treating them as repository paths.
- Plan-revision checks allow citing paths that were already deleted by completed tasks on the same branch.

**You will see**

- Adding a fix-up task and its affected file to an in-scope simple plan commits and continues without a second owner approval stop, while raising a rating or adding a restricted action still stops.
- Plan checks accept backticked commands in affected parts and paths removed by completed tasks, and the affected planning and approval-route tests pass.

**Not included**

- Changing approval rules for plans beyond the simple path.
- Automatically selecting done-in-place work or scoped owner waivers (covered by the separate automatic-in-place item).

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted items are recorded, in this order: item 1, Unblock delivery convergence and stop wasted review cycles (delivery-evidence-convergence); item 2, Revise simple plans without unnecessary owner stops (simple-revision-no-extra-stop).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Recommend starting with `delivery-evidence-convergence` first, then `simple-revision-no-extra-stop`. Neither depends on the other, but fixing `delivery-evidence-convergence` first removes the active deadlock and wasted delivery-review cycles on `main` immediately so subsequent changes converge cleanly.

How item 1 goes, the one to begin on: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
The owner asked what to prioritize next to fix defects in the execution loop and delivery convergence workflow that cause unnecessary owner stops for trivial paperwork and endless delivery/execution check cycles (citing `revising-a-simple-multi-task-plan-deadlo-20261213`), with the goal of reducing planner token burn while maintaining reliable governance outcomes. After reviewing recent ledgers (`loop-wait-timeout`, `loop-and-check-fixes`), open/offered follow-ups, and code seams, we recommended prioritizing the `evidence-stale` deadlock + multi-task evidence filing + delivery-review packet/reuse/cleanup fixes and eliminating revised-meaning owner stops on in-scope simple-plan revisions, split into two small items. The owner said "Yes" to starting planning.

## Research relied on
- 224 (answering 223): Traced all six candidate defects to exact code seams (`action.mjs`, `deliver.mjs`, `hand.mjs`, `complete.mjs`, `verification-run.mjs`, `plan.mjs`), confirmed all are defect fixes under existing requirements with no requirement changes needed, confirmed the two items share no functions and split cleanly, and noted that the older 20261208/20261209 packet-heading follow-ups are overtaken by the live missing-holds defect at `hand.mjs:587`.

## Capabilities and overlaps
- `review` (existing): covers delivery-review gating (`passEvidenceGate`), review-packet headings, and background-check reuse reporting.
- `execution` (existing): covers preserving task evidence drafts across execution cycles and loop stops.
- `completion` (existing): covers cleaning up the verification run record when a change ends.
- `owner-approvals` (existing): covers keeping simple-path revisions to one owner stop when they stay within the approved item, ratings, and approved actions.
- `planning` (existing): covers plan-revision path parsing and validation for affected parts and already-removed files.
- Overlaps:
  - `automatic-in-place` (ready wanted item): kept apart — covers automatic in-place selection and scoped owner waivers, whereas `simple-revision-no-extra-stop` covers in-scope revisions of already-approved simple plans.
  - `research-completeness` (open plan, no plan file yet): kept apart — shares `hand.mjs`/`loop.mjs` at the file level only; `delivery-evidence-convergence` keeps evidence-draft preservation general so `research-completeness` can reuse it cleanly.

## Why these items
- `delivery-evidence-convergence`: unblocks the active `evidence-stale` deadlock, stops evidence loss across loop stops, fixes delivery-review packet headings that fail submission, shows background-check reuse on start, and cleans up stale verification run records.
- `simple-revision-no-extra-stop`: removes unnecessary owner stops on in-scope simple-plan revisions and fixes plan-revision path-parsing friction.
- Why two items: the two have no shared functions (evidence/review/cleanup lifecycle vs. approval/planning revision routing) and different reach, so each is an independent outcome the owner can accept on its own.

## What comes next
Recommend starting with `delivery-evidence-convergence` first, then `simple-revision-no-extra-stop`. Neither depends on the other, but fixing `delivery-evidence-convergence` first removes the active deadlock and wasted delivery-review cycles on `main` immediately so subsequent changes converge cleanly.

## Follow-ups read
- `revising-a-simple-multi-task-plan-deadlo-20261213`: taken up by `delivery-evidence-convergence`
- `the-hand-packet-s-delivery-review-templa-20261212`: taken up by `delivery-evidence-convergence`
- `make-handed-delivery-review-packets-use-20261211`: taken up by `delivery-evidence-convergence`
- `the-delivery-review-packet-s-entry-to-fi-20261209`: taken up by `delivery-evidence-convergence` (overtaken by missing holds)
- `the-entry-a-delivery-review-packet-gives-20261208`: taken up by `delivery-evidence-convergence` (overtaken by missing holds)
- `the-start-of-a-delivery-review-says-noth-20261213`: taken up by `delivery-evidence-convergence`
- `allow-a-plan-revision-to-cite-paths-alre-20261212`: taken up by `simple-revision-no-extra-stop`
- `parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210`: taken up by `simple-revision-no-extra-stop`
- All other open follow-ups for `review`, `execution`, `completion`, `owner-approvals`, and `planning` (including test-timing/budget items, `the-kit-should-decide-the-re-check-of-a-20261208`, `the-planner-is-shown-for-each-file-a-tas-20261207`, `each-task-s-proof-covers-only-its-own-fi-20261208`, `a-delivered-task-is-handed-again-wheneve-20261207`, and `check-the-outcome-of-evidence-before-reu-20261211`): left for separate items to keep these two fixes tight and low-risk.

---

entry: 63
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-13
session: cec6751a-6686-4472-ae2a-bb8123845ce7
authority: Yes
base: e21c10531
summary: Add item loop-filing-receipt to fix the execution loop filing receipt and simple-path delivery-corrected routing in one independently reviewed change.
concerns: loop-filing-receipt (execution, review, planning)
checked: 2026-12-13T16:58:08.513Z
recorded: 2026-12-13T17:01:29.155Z

## Approved
- item loop-filing-receipt

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Touches execution loop filing contract, simple-path delivery-corrected routing, and kit text; owner requested an independent plan review against the end-to-end convergence objective.
- Openness: low: Each defect has a direct seam verified by research against main e21c10531.
- Reach: middle: Touches loop.mjs, hand.mjs, action.mjs, kit text (findings.md / planning.md), and their tests.

### Item 1 of 1: Unblock end-to-end execution loop and simple-path convergence

- Capability: execution (existing), review (existing), planning (existing)
- Depends on: nothing

**Contributes to**

- execution: Makes the serial mechanical execution loop accept real `fileLoopEvidence` receipts and advance through multi-task plans without blocking on `filing-failed`.
- review: Prevents wasted review cycles on the simple path by refusing or routing `delivery corrected` cleanly when code or task fixes are needed, and clarifying the simple-path findings rule.
- planning: Aligns the planning card and findings rule with how simple-path delivery corrections actually route.
- Objective: Owner's time and Cost — gets the execution loop and delivery-convergence loop to a verified, reliable end-to-end state in one change.

**Why**

The mechanical execution loop stops on Task 1 of every change with `blocked (filing-failed)` because `loop.mjs` checks `filed.ok === true` while `fileLoopEvidence` returns `{filed: true}`, and on the simple path settling delivery-review findings with `touches: delivery` silently bounces `delivery corrected` back to `delivery-review` with 0 code changes while `corrected` is refused. Together these two defects prevent unattended multi-task execution and clean delivery convergence.

**What changes**

- When a task's proof passes and its evidence is filed via `fileLoopEvidence`, the execution loop accepts the filing receipt and advances to the next task; genuine filing failures still block with `filing-failed`.
- An automated test runs the execution loop engine against the real `executionPolicy().file` (not a fake) so the engine and filing helper contracts cannot drift again.
- On the simple path, `delivery corrected` cannot silently bounce back to `delivery-review` with 0 code changes when findings require code/task fixes, and the findings rule / planning card state the simple-path correction route clearly (within existing kit-text size limits).
- Automated tests verify both the real-policy loop filing path and the simple-path `delivery corrected` routing guard.

**You will see**

- Running the mechanical execution loop against real `fileLoopEvidence` advances past Task 1 once its proof passes instead of stopping with `blocked (filing-failed)`.
- Simple-path `delivery corrected` routes code/task fixes to `execute` (or refuses a contradictory ledger-only settlement) instead of bouncing back to `delivery-review` with 0 code lines changed.
- The affected loop, hand, action, and kit-text tests pass, and an independent plan reviewer checks the plan against the end-to-end execution and convergence objective before execution.

**Not included**

- Re-implementing `loop-wait-timeout` (its code is already on `main` at `a75aba7c2`; only its record needs closing separately).
- Rewriting the project test suite for speed (`kit-logic-testable-in-memory`) or recovering per-file timing output (`recover-per-file-timing-evidence-for-the-20261213`).

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Unblock end-to-end execution loop and simple-path convergence (loop-filing-receipt).

Recommended next step: Start `loop-filing-receipt` now with an independent plan review (risk middle, openness low, reach middle; depends on nothing). After the plan is written and independently reviewed, you will be asked to approve the reviewed plan before execution begins.

How it goes: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
After completing `convergence-hardening` and auditing `main` (`e21c10531`) and recent plan ledgers, the owner asked to bundle the remaining execution-loop and simple-path convergence fixes into one change and have its plan independently reviewed against the objective of getting execution and convergence to the state they need to be.

## Research relied on
Research report in `.govkit/drafts/plan-loop-filing-and-timeout/research.report.md` (audited `e21c10531`, confirmed `loop-wait-timeout` is already in `main` and only unclosed, proved the `loop.mjs` `filed.ok` vs `fileLoopEvidence` `filed: true` hard block via live engine probe, and traced the simple-path `delivery corrected` routing trap in `action.mjs:942, 1359-1376`, `findings.md:13`, and `planning.md:219`).

## Capabilities and overlaps
- `execution`, `review`, `planning` (all existing): no requirement changes; fixes defects under existing `execution` R7, `review` R6/R7, and planning guidance.
- Overlaps: `loop-wait-timeout` is already landed in `main` (`a75aba7c2`) and excluded from code changes here; `research-completeness` has no plan file yet.

## Why these items
One combined item (`loop-filing-receipt`) covers both remaining live blockers on the execution-to-convergence path so one independent plan review can verify the complete fix before execution.

## What comes next
Start `loop-filing-receipt` now with an independent plan review (risk middle, openness low, reach middle; depends on nothing). After the plan is written and independently reviewed, you will be asked to approve the reviewed plan before execution begins.

## Follow-ups read
- `reconcile-what-the-execution-loop-accept-20261213` (for `execution`): taken up by `loop-filing-receipt`.
- `a-delivery-corrected-settlement-that-nam-20261213` (for `planning`): taken up by `loop-filing-receipt`.
- Other open `execution`, `review`, and `planning` follow-ups: left for separate items.

---

entry: 64
kind: withdrawn
record: governance-ledger
action: planning
route: withdrawn
date: 2026-12-13
session: 01a27065-3107-7757-ae27-cc4e680d9477
authority: Yes and this is another kit defect
base: 4cd48c288
summary: the plan loop-filing-and-timeout was withdrawn; no approval was recorded on change/loop-filing-and-timeout, so it was removed with the plan and its review
concerns: loop-filing-receipt

## What was withdrawn
The plan loop-filing-and-timeout, for the items loop-filing-receipt. No approval was recorded on change/loop-filing-and-timeout, so the command removed the branch, with the plan and its review, its worktree, its drafts and its workspaces.

---

entry: 65
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-13
session: unknown
authority: Yes
base: 8d677e730
summary: Approve wanted item live-convergence-proof to fix evidence-only settlement and scratch live-trial boundary and prove loop convergence in a bounded live trial.
concerns: live-convergence-proof (review, sessions, execution)
checked: 2026-12-13T21:15:11.358Z
recorded: 2026-12-13T21:17:48.972Z

## Approved
- item live-convergence-proof

## Shown to the owner
### Ratings for what starts now

- Risk: high: Includes a paid, unrecoverable bounded live trial running real agent sessions on the host, plus changes to delivery-finding settlement and launcher environment/workspace handling.
- Openness: middle: Evidence-only settlement has a design choice (settle-time guard vs route/packet handling), while the scratch boundary and live-trial method are constrained by existing seams and standards/live-check.md.
- Reach: middle: Touches multiple modules across review, sessions, and execution (finding, action, deliver, hand, launch, rules/standards, and tests).

### Item 1 of 1: Prove end-to-end loop convergence in a bounded live trial

- Capability: review (existing), sessions (existing), execution (existing)
- Depends on: nothing

**Contributes to**

- review: ensures unresolved evidence-only delivery findings stay distinct from accepted decisions and reach re-verification.
- sessions: confines disposable scratch live trials to their own workspace and checkout boundary and proves the real terminal host.
- execution: scopes the worker commit rule to the change worktree and proves serial loop execution, recoverability, and convergence live.
- Objective: Outcome — proves with live evidence that the kit's execution loop and delivery convergence work end to end without leaking outside a disposable boundary.

**Why**

Today, an agent can settle an unresolved evidence-only delivery finding as accepted so no verification follows it, and scratch live trials leak tool output outside their disposable checkout or inherit the caller's workspace. Because of those two gaps, the mechanical execution loop and end-to-end delivery convergence have still not been proved in a clean live run.

**What changes**

- Unresolved evidence-only delivery findings can no longer be silently closed as accepted decisions without verification at the next review.
- Disposable scratch live trials are guarded against inheriting the caller's host workspace and keep their tool output confined to the disposable checkout.
- The worker prompt's commit restriction is scoped to the change worktree so live-check workers can commit inside disposable checkouts.
- A bounded live trial proves real terminal-host execution, serial loop execution, recoverability, and end-to-end delivery convergence, with the selected launcher verified on the scratch workspace.

**You will see**

- Focused tests showing unresolved evidence-only delivery findings cannot bypass re-verification and disposable trial launches stay confined to their own workspace and checkout.
- A recorded bounded live-trial audit report showing real terminal-host loop execution, recoverability, and end-to-end delivery convergence with clean teardown.

**Not included**

- Shipping a general scratch-trial CLI command or hiding/removing scratch runs as a new sessions requirement (covered by `scratch-runs-leave-nothing`).
- Re-fixing the already-landed loop filing receipt or wait-timeout code, or closing `loop-filing-and-timeout` / `loop-wait-timeout` records.
- Promising a per-run dollar spend cap (the host usage interface reports quotas/balances rather than per-run spend; the trial uses a bounded run count and wall-clock limit).

Planner: when you say yes, it starts on the strong-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness middle, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Prove end-to-end loop convergence in a bounded live trial (live-convergence-proof).

Recommended next step: Start planning `live-convergence-proof` immediately. Nothing depends on anything else.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
Owner requested: "Fix evidence-only settlement and scratch live-trial boundary, and prove loop execution, recoverability, and end-to-end convergence in a bounded live trial". Research verified that the loop filing receipt and wait-timeout fixes are already on main, that the evidence-only settlement gap and scratch live-trial boundary are narrow defect fixes under existing requirements, and that a new bounded live trial requires fresh launch approval in the plan. Shaped as one wanted item (`live-convergence-proof`) so the two prerequisite fixes and the bounded live convergence proof are delivered and verified together.

## Research relied on
- 234 (draft report): located the evidence-only settlement seam (`finding.mjs`, `action.mjs`, `deliver.mjs`, `hand.mjs`, `rules/findings.md`), confirmed no scratch-trial code exists and mapped the inherited-workspace env and unscoped commit-prompt seams (`launch.mjs`, `hand.mjs`, `standards/live-check.md`, `tests/scratch-trial/README.md`), verified that loop filing receipt and wait-timeout code are already on `main`, and mapped the six open follow-ups and open-plan boundaries.

## Capabilities and overlaps
- `review` (existing): covers how written work and delivery evidence are checked and how findings are settled; leaves out session placement and execution-loop mechanics. No requirement changes.
- `sessions` (existing): covers session placement, workspaces, launcher boundaries, and the terminal host; leaves out review settlement rules. No requirement changes.
- `execution` (existing): covers worker task rules and the serial execution loop; leaves out review settlement and general scratch-run requirements. No requirement changes.
- Overlaps:
  - `loop-filing-and-timeout` / `loop-filing-receipt` (open plan at `delivery-review`): kept apart; its disposition contract for `corrected`/`touches: delivery` lines is already on `main`, and this item only closes the remaining `accepted`/`dropped` evidence-only gap and runs a fresh bounded live trial.
  - `loop-wait-timeout` (wanted item, code on `main`): kept apart; only needs its own delivery review and completion route.
  - `scratch-runs-leave-nothing` (wanted item, ready): kept apart; it adds a new `sessions` requirement for hidden/self-cleaning scratch runs, whereas this item fixes the immediate disposable-trial boundary without changing requirements.

## Why these items
One item (`live-convergence-proof`) is the fewest items that deliver what the owner wants: both defect fixes are small prerequisites for a trustworthy bounded live trial, and the owner's outcome is proving loop execution, recoverability, and end-to-end convergence live. Splitting them would require two separate plans and approvals before the live proof could run.

## What comes next
Start planning `live-convergence-proof` immediately. Nothing depends on anything else.

## Follow-ups read
- `make-unresolved-evidence-only-delivery-f-20261213` (review): taken up by `live-convergence-proof`.
- `confine-scratch-live-trial-tool-output-t-20261213` (sessions): taken up by `live-convergence-proof`.
- `guard-disposable-trial-starts-against-an-20261212` (sessions): taken up by `live-convergence-proof`.
- `worker-hand-over-prompt-says-commit-noth-20261210` (execution): taken up by `live-convergence-proof`.
- `check-that-the-selected-live-launcher-ca-20261212` (sessions): taken up by `live-convergence-proof`.
- `prove-the-terminal-host-against-a-real-p-20261213` (sessions): taken up by `live-convergence-proof`.
- Other open follow-ups for `review`, `sessions`, and `execution` (including `the-scratch-trial-becomes-a-tool-one-com-20261207`): left for separate work.

---

entry: 66
kind: withdrawn
record: governance-ledger
action: planning
route: withdrawn
date: 2026-12-13
session: 50a9492c-4fe6-4742-aa34-e4daa7a9dfa2
authority: With draw it and start research completeness
base: ce57d2f71
summary: the plan loop-filing-and-timeout was withdrawn; nothing was committed on change/loop-filing-and-timeout, so it was removed
concerns: loop-filing-receipt

## What was withdrawn
The plan loop-filing-and-timeout, for the items loop-filing-receipt. Nothing was committed on change/loop-filing-and-timeout, so the command removed the branch, its worktree, its drafts and its workspaces.

---

entry: 67
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-13
session: 9eb1ac5a-25ab-47ef-ae34-b57616bc4302
authority: Yes
base: fa843adba
summary: Approve item draft-plan-open to draft plan Meaning when an open branch has no plan file yet
concerns: draft-plan-open (planning)
checked: 2026-12-13T23:26:46.737Z
recorded: 2026-12-13T23:27:58.292Z

## Approved
- item draft-plan-open

## Shown to the owner
### Ratings for what starts now

- Risk: low: Single-condition guard in record-cmd.mjs; easily reverted, immediately caught by focused tests, and does not weaken any check.
- Openness: low: Owner specified the exact condition and fallback; one obvious answer.
- Reach: low: Touches only one part (record-cmd.mjs plan-draft branch) with no other parts depending on the change.

### Item 1 of 1: Draft plan Meaning when change branch has no plan yet

- Capability: planning (existing)
- Depends on: nothing

**Contributes to**

- planning: Allows a pre-open change branch without an existing plan file to draft its Meaning through the normal plan drafting path.
- Objective: Outcome — ensures the kit's planning command behaves as intended when drafting a plan on a pre-open change branch.

**Why**

Today, creating a new plan draft on a change branch that is already open assumes the Meaning is already approved even when no plan file exists yet, blocking pre-open change branches from drafting their Meaning.

**What changes**

- When creating a new plan draft on an open change branch, the kit treats the Meaning as already approved only when the branch's plan file actually exists.
- When the change branch is open but has no plan file yet, creating a new plan draft falls through to drafting the plan's Meaning.
- Existing behavior when the plan file already exists on an open branch is unchanged.

**Why this is the least that does it**

Only the guard that decides whether a plan's Meaning is already approved needs to check for the plan file's existence; a smaller change would still block pre-open change branches from drafting their Meaning.

**You will see**

- A focused test showing that creating a new plan draft on an open change branch without a plan file drafts the Meaning instead of claiming Meaning is already approved.
- A focused test showing that when the plan file exists on an open change branch, it still reports that Meaning is approved and points to the plan file for tasks.

**Not included**

- Changes to how `stage` is computed or how change branches are opened.
- Changes to plan submission or task-stage validation beyond the new-plan draft check.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Draft plan Meaning when change branch has no plan yet (draft-plan-open).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Start `draft-plan-open` now (simple path). Nothing depends on anything.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
Owner request: "In record-cmd.mjs, only treat stage === 'open' as Meaning-already-approved when plans/<name>/plan.md actually exists; otherwise call draftPlan() so a pre-open change branch can draft its Meaning."
No open questions; the scope is a single bounded bug fix in `record-cmd.mjs` with focused tests.

## Research relied on
none needed: the owner named the exact file (`record-cmd.mjs`), condition (`stage === 'open'` and `plans/<name>/plan.md` existence), and fallback (`draftPlan()`), and inspecting `govkit/bin/lib/record-cmd.mjs` confirmed lines 205-212 match directly.

## Capabilities and overlaps
- `planning` (existing): governs how work is planned and how plan drafts are created; no requirement changes, only a bug fix in the planning command.
- Overlaps: none found with other wanted items or open plans.

## Why these items
One item (`draft-plan-open`) delivers the exact bug fix requested as a single self-contained outcome.

## What comes next
Start `draft-plan-open` now (simple path). Nothing depends on anything.

## Follow-ups read
none open

---

entry: 68
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-13
session: 713282ee-5367-46dd-99da-ba10cbd18333
authority: Approve
base: fa843adba
summary: Fix three mechanical execution loop failures (dirtyBlocker on prior tasks, missing -uall, and draft-evidence queue/dirty handling)
concerns: loop-dirty-and-draft (execution)
checked: 2026-12-13T23:31:14.937Z
recorded: 2026-12-13T23:32:06.683Z

## Approved
- item loop-dirty-and-draft

## Shown to the owner
### Ratings for what starts now

- Risk: low: Targeted bug fixes to loop dirty-path tracking and draft-evidence queue selection; external-edit guard stays intact and covered by focused tests
- Openness: low: One clear intended behaviour for each of the three bugs with no design choice
- Reach: low: Touches only the execution loop code and tests under execution R7

### Item 1 of 1: Keep the execution loop moving across passed and draft tasks

- Capability: execution (existing)
- Depends on: nothing

**Contributes to**

- execution: Makes the serial execution loop advance cleanly across multi-task plans and mixed plans without false workspace or queue stops.
- Objective: Owner's time and Cost — lets eligible tasks run hands-free in the loop instead of falling back to manual planner-driven task hand-overs.

**Why**

The mechanical execution loop stops prematurely on worktree edits from its own prior passed tasks (including new files in untracked directories) and refuses to start after an earlier ineligible task has been completed manually because its evidence is still in draft.

**What changes**

- A task that passes in the execution loop authorizes its own worktree edits so the next task in the same run is not stopped as an external change.
- New files created in previously untracked directories are matched individually rather than collapsed to a directory path, so they do not trigger a false dirty-workspace stop.
- Starting the execution loop counts tasks whose draft evidence already records a done outcome, so an earlier ineligible task completed manually no longer blocks the remaining eligible tasks from starting.
- Uncommitted edits left by those manually completed draft tasks are recognized when the loop starts, rather than stopping the first looped task as external changes.

**Why this is the least that does it**

All three failures stem from the same boundary: the loop treating already-completed task work in the change worktree as uncompleted or external. Fixing only one or two leaves mixed-plan and multi-task loop runs still failing in practice.

**You will see**

- A multi-task loop run where Task 1 edits existing files or creates a file in a new directory advances through Task 2 without a dirty-workspace stop.
- Starting the loop after manually completing an earlier ineligible task (with draft done evidence and uncommitted edits) queues and runs the remaining eligible tasks.

**Not included**

- Changing when task evidence is committed (it still commits at delivery).
- Relaxing the external-edit guard for genuinely unrelated worktree changes.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Keep the execution loop moving across passed and draft tasks (loop-dirty-and-draft).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Start `loop-dirty-and-draft` next: it depends on nothing and unblocks the mechanical execution loop on both multi-task and mixed plans.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
The owner reported that the mechanical execution loop is still failing, asked to check related follow-ups and a new failure mode from `phase-one-follow-up-hygiene` (where `govkit loop start` refused after Task 1 finished with draft evidence), and said yes to planning a change to fix all three loop issues together.

## Research relied on
none needed: the two open loop follow-ups and the relevant code paths in `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/action.mjs`, and `govkit/bin/lib/deliver.mjs` were read directly in the repository.

## Capabilities and overlaps
- `execution` (existing): covers how tasks of a change are carried out, including the serial execution loop (R7). Leaves out planning, review, and completion.
- Overlaps: `loop-filing-receipt` and `loop-wait-timeout` are separate ready items with their own plans; none of them cover `dirtyBlocker` authorization, `git status --porcelain -uall`, or draft-evidence task skipping on `loop start`. Kept apart.

## Why these items
One item (`loop-dirty-and-draft`) covers all three closely related loop bugs because they all block the same serial execution loop from advancing across tasks in one change worktree.

## What comes next
Start `loop-dirty-and-draft` next: it depends on nothing and unblocks the mechanical execution loop on both multi-task and mixed plans.

## Follow-ups read
- `loop-dirtyblocker-treats-prior-passed-ta-20261213`: taken up by `loop-dirty-and-draft`
- `pass-uall-to-git-status-porcelain-in-exe-20261213`: taken up by `loop-dirty-and-draft`
- `a-delivered-task-is-handed-again-wheneve-20261207`: left (separate stale-evidence re-hand issue)
- `a-project-s-slow-lane-runs-apart-from-th-20261206`: left (separate remote slow-lane execution)

---

entry: 69
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-14
session: e8803a24-6f6b-4a7c-9e8e-d322ff9e781b
authority: Yes
base: 6c2158e58
summary: Record four consolidated execution-loop, check-coordination, meaning-boundary, and verification-integrity items with follow-up triage
concerns: execution-loop-runtime (execution, sessions); delivery-check-coordination (review, execution, owner-approvals, planning, sessions, completion); simple-revision-no-extra-stop (planning, owner-approvals, review); verification-integrity (review, planning)
checked: 2026-12-14T01:11:55.936Z
recorded: 2026-12-14T01:17:14.771Z

## Approved
- item execution-loop-runtime
- item delivery-check-coordination
- item simple-revision-no-extra-stop
- item verification-integrity

## Shown to the owner
### Ratings for what starts now

- Risk: middle: execution-loop-runtime governs every future change's execution and subtle race or isolation defects can slip past unit tests if seams are not verified
- Openness: low: each defect has one clear behavioral fix under existing execution and sessions requirements with no open design choice
- Reach: middle: touches a few interdependent runtime modules (loop, hand, action, launch, deliver) that execution relies on

### Item 1 of 4: Fix execution loop runtime, isolation, and hand-over integrity

- Capability: execution (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- execution: Makes the serial code-owned execution loop enforce write boundaries, retries, recovery, and task ordering reliably on real runs, and reconciles the two landed loop records.
- sessions: Keeps loop-owned worker hands isolated from session timed checks, closes finished loop worker sessions cleanly, and handles refused, uncertain, and Windows-path starts truthfully.
- Objective: Outcome and Owner's time — delivers a working execution loop that finishes eligible tasks without spurious stops or manual rescue.

**Why**

The mechanical execution loop still fails on real multi-task runs: write boundaries are checked before a worker finishes, folder write targets are rejected, concurrent loop saves clobber state, session checks hijack active loop workers, and retries/stops mishandle refusals, sessions, and baselines. Two earlier loop items also landed code on main without closing their records.

**What changes**

- The execution loop waits for each worker to finish before checking its write boundary, accepts folder write targets consistently with the hand-over return check, and keeps loop state saves locked against concurrent startup races.
- Routine session status and next checks ignore loop-owned workers so they never hijack active loop hands or schedule planner timers, and finished loop worker sessions close cleanly once filed.
- Refused or uncertain launches, permission waits, plain command-line launchers, retries across attempts, and stopping an active loop on findings or blockers are handled without spawning duplicate workers or corrupting recovery baselines.
- Uncertain hands can be reconciled from confirmed host evidence, placement verification handles host-native folder paths, and the two already-landed loop items are reconciled and closed cleanly.
- The duplicated loop task-queue and worker-check boundaries are collapsed to single owners and proved by an un-stubbed cross-module integration test.

**You will see**

- A multi-task change with subdirectory write targets, a failed-proof retry, and interleaved status checks runs end-to-end through the execution loop without spurious dirty-workspace blocks, hijacked timers, or leaked worker sessions.
- The un-stubbed cross-module loop integration test passes alongside the focused loop, hand, and launch tests, and the two landed loop items no longer appear as ready work.

**Not included**

- Changing delivery-check background tracking, fresh-reviewer timing, or triple proof runs (covered by `delivery-check-coordination`).
- Changing protected-meaning boundaries or simple-path revision stops (covered by `simple-revision-no-extra-stop`).
- Changing independent re-review rules or testing/live-check standards (covered by `verification-integrity`).
- Whole-kit refactoring of unrelated routing or packet builders (left for `kit-logic-testable-in-memory`).

### Item 2 of 4: Fix mechanical check timing, reuse, and delivery-review coordination

- Capability: review (existing), execution (existing), owner-approvals (existing), planning (existing), sessions (existing), completion (existing)
- Depends on: item 1

**Contributes to**

- review: Tracks background delivery checks reliably, waits for completed check results before choosing or launching a fresh reviewer, reuses verified proofs and narrows checks safely, and recovers per-file timing evidence.
- execution: Filters incomplete task outcomes out of reused delivery evidence and shares one unified write-boundary rule across execution and checking.
- owner-approvals: Preserves a passing fresh delivery review across hold and release commits.
- planning: Clarifies allowed write boundaries so folder targets and exact files follow one shared rule across planning, hand-overs, loop execution, and delivery checks.
- sessions: Reassesses heartbeat check timing and expected duration estimates so checks do not fire prematurely on normal runs.
- completion: Retries cleanup of verification storage kept for an active check once its stop is known.
- Objective: Cost and Owner's time — eliminates wasted fresh delivery reviews and repeated six-to-eight-minute check runs.

**Why**

Background mechanical checks cannot be tracked or stopped because of a process-identifier mismatch, fresh delivery reviewers are launched before checks finish, task proofs run three times across stages, and hold/release commits invalidate passing fresh reviews.

**What changes**

- Background delivery checks use one consistent process-identifier format so recovery and timeout stops work reliably, and storage kept for an active check is cleaned up once it stops.
- Delivery review never decides who reviews or launches a fresh reviewer against an unfinished pending check; the fresh reviewer starts only once current check results and doubts are complete.
- Verified task proofs and unchanged checks are reused cleanly instead of running every task proof three times, checks narrow or skip when no test reads the changed files, per-file timing evidence is preserved, same-name files are credited only by exact path, incomplete task outcomes are not reused as delivered, and red-baseline test tasks are not falsely flagged stale.
- Hold and release commits preserve an already-passing fresh delivery review, and documentation accurately describes snapshot-based delivery checks.
- Write-boundary matching, check initiation, and process-identifier handling are each collapsed to a single owner across the kit.

**You will see**

- Delivering a change that needs a fresh reviewer waits for the background check to complete before starting the reviewer, never handing an unfinished check notice.
- Background checks report accurate running/stopped state, hold and release commits do not force a second fresh review, and focused delivery-check and review tests pass.

**Not included**

- Fixing execution-loop worker dispatch, isolation, or retries (covered by `execution-loop-runtime`).
- Moving implementation listings out of protected meaning or changing simple-path revision stops (covered by `simple-revision-no-extra-stop`).
- Changing independent re-review requirements or testing/live-check standards (covered by `verification-integrity`).

### Item 3 of 4: Separate implementation details from meaning and avoid extra stops

- Capability: planning (existing), owner-approvals (existing), review (existing)
- Depends on: nothing

**Contributes to**

- planning: Draws a clear boundary between observable protected meaning and implementation listings, catches tasks that hand-edit requirements, and fixes plan-revision path parsing and ask-first switching.
- owner-approvals: Keeps simple-plan in-scope revisions to one owner stop, preserves recorded approvals across restarts, shows only what changed on a revised ask, and aligns check text with actual review routing.
- review: Counts one execution-findings cycle as a single round instead of one per task and lets the kit decide revised-plan re-checks consistently.
- Objective: Owner's time and Outcome — stops routine implementation escalations from interrupting the owner while keeping real meaning and scope boundaries strictly protected.

**Why**

Implementation file lists and kit-text proof tables sit inside the approved meaning slice, so adding a single test fixture or fix-up file during execution forces an owner re-approval—even on simple plans whose plan was never shown to the owner. Counting every task in one execution-findings cycle as a separate round also triggers spurious owner stops.

**What changes**

- Affected file lists and kit-text proof tables are treated as implementation listings outside owner-approved meaning, so amending them without changing observable behavior, items, scenarios, exclusions, owner decisions, or restricted actions requires no owner stop.
- In-scope revisions to a simple plan's affected parts or tasks proceed without a second owner approval, while revisions that raise ratings, add a restricted action, hand-edit requirements, or step outside the approved item still stop and ask the owner.
- One execution-findings cycle counts as one round toward the two-round owner stop regardless of how many tasks it returned, while distinct unsupervised retries still count together.
- Revised-meaning asks show only what changed and match the actual re-check decision, unapproved review-first plans can switch to ask-first when openness rises, restarting an action preserves the recorded yes, and plan-revision checks handle backticked commands, already-deleted paths, and raised simple plans cleanly.

**You will see**

- Adding a fix-up task or test fixture file to affected parts during execution commits and continues without asking the owner again on both simple and beyond-simple plans, while changing observable behavior, ratings, or restricted actions still stops.
- Returning several tasks in one execution-findings route counts as one round, revised asks show only the delta, and focused planning, approval, and round-count tests pass.

**Not included**

- Automatically selecting done-in-place work or scoped owner waivers (covered by `automatic-in-place`).
- Changing fresh delivery-reviewer rules for task differences or re-reviews (covered by `verification-integrity`).

### Item 4 of 4: Close kit verification blind spots in reviews, tests, and live trials

- Capability: review (existing), planning (existing)
- Depends on: item 2

**Contributes to**

- review: Requires independent re-review after incomplete or substantive independent findings, requires real-topology and seam-test evidence for orchestration changes, stops benign task-difference notes from forcing fresh reviews, and brings the testing standard, guide, and slow test suite back under budget.
- planning: Aligns live-check planning fields (model, run count, cost cap) and research-citation packets so reviewers receive complete evidence.
- Objective: Self-improvement and Outcome — prevents broken kit changes from passing verification and keeps the everyday check fast enough to trust.

**Why**

Broken execution-loop code passed tests, live trials, and delivery reviews repeatedly because unit tests mocked entire seams, final re-reviews ran in the planner's own context after incomplete or substantive independent findings, live trials skipped the real session topology, and the everyday test suite outgrew its budget.

**What changes**

- When an independent delivery review could not observe completed mechanical checks or raised substantive code or behavior findings, the passing re-review remains independent rather than falling back to the planner's own context unless the owner waives it.
- Benign implementation or proof adjustments recorded as differences from a task do not by themselves force a fresh delivery reviewer.
- The binding testing and live-check standards require un-stubbed cross-module seam tests for orchestration changes and real production-topology evidence (including model, run count, and cost cap) with no unexplained counted-run failures for live trials.
- Review packets automatically include the answering research report when a plan cites a research question, and the everyday project check, testing guide figures, slow test files, clock seams, and CI runtime version are brought back into alignment.

**You will see**

- A delivery whose independent review lacked completed checks or raised substantive findings requires an independent re-review to pass.
- The testing and live-check standards state binding seam-test and production-topology rules, the testing guide matches active settings, and the everyday project check finishes within its target budget.

**Not included**

- Changing research completeness requirements (kept apart in `research-completeness`; this item only fixes packet inclusion of already-filed answers for cited questions).
- Refactoring the remaining non-defective kit modules into pure in-memory cores (left for `kit-logic-testable-in-memory` after these items).

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

Offered, waiting for your word:

1. reuse-stored-failed-timed-out-delivery-c-20261214 · for review · Reuse stored failed/timed-out delivery checks in initiateCheck and write full check text in finishRun
2. the-correction-evidence-guard-red-for-du-20261213 · for review · The correction evidence guard red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records --tasks 2 in the admission line, so a future change to hand grouping will need the same assertion kept in step
3. retry-cleanup-of-verification-storage-ke-20261213 · for completion · Retry cleanup of verification storage kept for an active check once its stop is known
4. recover-per-file-timing-evidence-for-the-20261213 · for review · Recover per-file timing evidence for the everyday check
5. git-apply-of-a-patch-kept-under-govkit-i-20261213 · for planning · git apply of a patch kept under .govkit/ is a manual step a planner could avoid by committing the test-only correction through a worker's own diff
6. count-one-execute-findings-route-as-one-20261213 · for review · Count one execute findings route as one correction round
7. align-the-testing-guide-s-figures-with-t-20261213 · for review · Align the testing guide's figures with the trusted settings
8. the-delivery-check-credits-a-changed-fil-20261212 · for review · The delivery check credits a changed file to a task when any step or Read line names a path with the same file name, so step 1.5's README.md covered legacy/README.md and legacy/vendor/README.md
9. avoid-crediting-unrelated-test-count-cha-20261212 · for review · Avoid crediting unrelated test count changes to a settings edit
10. the-project-s-check-ran-long-in-plan-sta-20261211 · for review · the project's check ran long in plan stale-roadmap-reference: 245.9 s, expected 180 s
11. the-project-s-check-ran-long-in-plan-res-20261211 · for review · the project's check ran long in plan research-filing-workspace: 246.4 s, expected 180 s
12. the-project-s-check-ran-long-in-plan-acc-20261211 · for review · the project's check ran long in plan accurate-reviewed-approval: 276.6 s, expected 180 s
13. review-whether-execute-should-reuse-inco-20261211 · for execution · Review whether execute should reuse incomplete task evidence
14. remove-stale-parked-list-in-the-plan-ref-20261211 · for planning · Remove stale "parked list in the plan" reference in AGENTS.md
15. check-the-outcome-of-evidence-before-reu-20261211 · for execution · Check the outcome of evidence before reusing it

What I propose for the others:

- All 18 offered follow-ups and all relevant open follow-ups across execution, sessions, review, planning, owner-approvals, completion, and new capability were classified in report 250:
- Taken up:
- By execution-loop-runtime: teach-samefolder-the-host-s-own-path-for-20261213, a-service-call-that-fails-with-no-error-20261208, the-thrown-error-for-a-refused-start-rea-20261209, add-a-way-to-reconcile-an-uncertain-plan-20261211.
- By delivery-check-coordination: wait-for-mechanical-delivery-check-to-fi-20261213, hold-and-release-commits-should-not-inva-20261213, check-the-outcome-of-evidence-before-reu-20261211, recover-per-file-timing-evidence-for-the-20261213, the-delivery-check-credits-a-changed-fil-20261212, do-not-flag-pre-implementation-red-basel-20261213, at-delivery-a-task-s-proof-is-not-run-on-20261209, the-delivery-check-skips-or-narrows-the-20261207, reassess-heartbeat-check-timing-and-expe-20261213, retry-cleanup-of-verification-storage-ke-20261213, update-govkit-docs-action-command-md-del-20261213.
- By simple-revision-no-extra-stop: allow-a-plan-revision-to-cite-paths-alre-20261212, parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210, count-one-execute-findings-route-as-one-20261213, the-kit-should-decide-the-re-check-of-a-20261208, the-owner-text-for-a-revised-meaning-say-20261209, a-revised-meaning-s-ask-shows-only-what-20261208, an-unapproved-review-first-plan-cannot-s-20261213, catch-plan-tasks-that-hand-edit-requirem-20261212, restarting-an-action-on-an-open-change-d-20261207, the-plan-check-in-record-submit-record-c-20261207, a-plan-in-govkit-whose-simple-path-was-r-20261207, have-plan-written-check-refuse-to-call-t-20261209.
- By verification-integrity: include-a-real-code-edit-repair-case-in-20261213, the-testing-standard-says-agents-never-r-20261208, the-live-check-standard-says-the-real-ag-20261208, the-live-check-standard-asks-that-a-live-20261208, the-testing-standard-s-paragraph-label-f-20261209, bring-the-testing-guide-template-s-openi-20261209, reconcile-the-testing-guide-s-repeated-t-20261212, trim-or-investigate-the-everyday-project-20261213, consider-moving-the-project-s-testing-le-20261210, the-test-file-tests-govkit-deliver-test-20261212, tests-govkit-complete-clones-and-checks-20261209, tests-govkit-complete-merge-test-mjs-110-20261209, tests-govkit-hand-packets-test-mjs-68-0-20261209, offer-a-follow-up-for-each-old-test-file-20261209, a-test-for-the-simple-work-refusal-of-a-20261209, the-lifecycle-tests-take-several-seconds-20261212, let-the-delivery-check-take-its-run-time-20261209, the-project-check-s-expected-time-and-ce-20261209, the-copy-helper-keys-its-cache-by-the-bu-20261209, ci-runs-the-kit-s-check-on-node-20-11-wh-20261209, when-a-plan-s-research-relied-on-cites-a-20261213.
- Bundled Phase 1 follow-up hygiene (for owner yes):
- Merge 7 duplicate pairs: wait-for-mechanical-delivery-check-to-fi-20261214 into wait-for-mechanical-delivery-check-to-fi-20261213; review-whether-execute-should-reuse-inco-20261211 into check-the-outcome-of-evidence-before-reu-20261211; a-refused-verification-run-cleanup-is-ne-20261213 into retry-cleanup-of-verification-storage-ke-20261213; align-the-testing-guide-s-figures-with-t-20261213 into reconcile-the-testing-guide-s-repeated-t-20261212; include-the-filed-answer-when-a-plan-cit-20261213 into when-a-plan-s-research-relied-on-cites-a-20261213; after-the-owner-s-feedback-on-an-ask-the-20261207 into a-revised-meaning-s-ask-shows-only-what-20261208; a-hand-left-unresolved-by-an-interrupted-20261212 into add-a-way-to-reconcile-an-uncertain-plan-20261211.
- Drop 7 already-fixed or obsolete follow-ups: reuse-stored-failed-timed-out-delivery-c-20261214, remove-stale-parked-list-in-the-plan-ref-20261211, a-delivered-task-is-handed-again-wheneve-20261207, investigate-why-run-1-blocked-on-dirty-w-20261213, the-project-s-check-ran-long-in-plan-sta-20261211, the-project-s-check-ran-long-in-plan-res-20261211, the-project-s-check-ran-long-in-plan-acc-20261211.
- Keep open (4 remaining offered follow-ups outside these items): the-correction-evidence-guard-red-for-du-20261213, git-apply-of-a-patch-kept-under-govkit-i-20261213, the-audit-inventories-still-cite-the-old-20261212, avoid-crediting-unrelated-test-count-cha-20261212.
- Left open (unrelated to these four items): main-session-did-not-use-govkit-planning-20261214 (owner-raised today; stays open unless owner wants it closed) and the 69 residual open follow-ups listed in report 250.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, Fix execution loop runtime, isolation, and hand-over integrity (execution-loop-runtime); item 2, Fix mechanical check timing, reuse, and delivery-review coordination (delivery-check-coordination); item 3, Separate implementation details from meaning and avoid extra stops (simple-revision-no-extra-stop); item 4, Close kit verification blind spots in reviews, tests, and live trials (verification-integrity).

Recommended next step: Start with `execution-loop-runtime` (depends on nothing): it fixes the live execution-loop runtime and isolation defects first and reconciles the two already-landed loop items. Follow with `delivery-check-coordination` (depends on `execution-loop-runtime`) and `simple-revision-no-extra-stop` (depends on nothing, can run alongside or right after), then `verification-integrity` (depends on `delivery-check-coordination`), and finally `kit-logic-testable-in-memory` for broader non-defective refactoring.

How item 1 goes, the one to begin on: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked for a comprehensive review of all evidence from recent changes since `live-convergence` because the mechanical execution loop is still non-functional, with specific concern about inappropriate owner stops on small implementation escalations, mistimed/duplicated mechanical checks and delivery reviews, and the deep kit defect that allowed broken code to pass tests and reviews repeatedly. After reviewing the four-item consolidation, the owner directed recording these items through govkit, taking up related follow-ups, filing a follow-up that this session did not start through govkit planning, and assessing whether monolithic code structure and weak decision/interface separation caused the failures and should be refactored first.

Three govkit research reports settled the exact requirement placements, follow-up triage (all 18 offered + relevant open follow-ups), and structural assessment: the defects trace to boundaries owned twice across modules rather than file size alone, so each item collapses the specific seam it touches while `kit-logic-testable-in-memory` stays sequenced after them. The owner-raised follow-up `main-session-did-not-use-govkit-planning-20261214` was filed open immediately.

## Research relied on
- 249: Placed all four items on existing capabilities with no new capability needed, identified exact defect-fix vs requirement-change boundaries (`planning` R9 and R16, `review` R4 and R8), and settled overlaps with `loop-filing-receipt`, `loop-wait-timeout`, `simple-revision-no-extra-stop`, and `research-completeness`.
- 250: Classified all 18 offered follow-ups and all relevant open follow-ups across `execution`, `review`, `planning`, `owner-approvals`, `sessions`, `completion`, and `new capability`, producing exact take-up, merge (7 pairs), drop (7 already-fixed/obsolete), and keep-open dispositions.
- 251: Measured `govkit/bin/lib/` sizes and coupling (confirming `plan.mjs` 1,240 lines / 0 I/O vs `action.mjs` 2,441 lines / 32 imports) and showed that the loop/check failures trace to boundaries owned twice across modules; recommended collapsing one seam per fix inside Items 1–3 and keeping `kit-logic-testable-in-memory` after them.
- 88: Prior structural assessment establishing functional core / imperative shell seam-by-seam as the right pattern for `kit-logic-testable-in-memory`.

## Capabilities and overlaps
All four items fit existing capabilities (no new capability):
- `execution` (existing): covers serial code-owned execution loop runtime, write boundaries, retries, and task evidence; leaves out delivery review and session host checks.
- `sessions` (existing): covers worker hand-overs, loop-hand isolation from timed checks, session closure, refusals, placement, and heartbeat timing; leaves out task execution logic.
- `review` (existing): covers mechanical delivery checks, reviewer selection/independence, round counting, testing standards, and live-trial evidence; leaves out plan-meaning definition.
- `planning` (existing): covers protected meaning vs implementation listings, write-boundary syntax, and live-check planning fields; leaves out review execution.
- `owner-approvals` (existing): covers single-stop simple-path revisions, approval preservation, revised asks, and hold/go review preservation; leaves out mechanical checks.
- `completion` (existing): covers retrying verification-run storage cleanup after an active check stops; leaves out delivery checks.

Overlaps settled:
- `loop-filing-receipt` and `loop-wait-timeout` (ready, code already landed on `main`): taken in as a reconciliation/closure task in `execution-loop-runtime` rather than rebuilt.
- `simple-revision-no-extra-stop` (ready, unstarted): updated in place as Item 3 to unify simple-path revision and the protected-meaning boundary in one outcome, keeping both of its already-taken follow-ups.
- `research-completeness` (stale, open worktree): kept apart; `verification-integrity` edits `review` R4 only and does not touch research-completeness requirements (only packet inclusion of already-filed answers for cited questions).
- `kit-logic-testable-in-memory` (ready): kept apart and sequenced after these items; Items 1–3 collapse the specific defective seams they touch, while `kit-logic-testable-in-memory` handles the remaining non-defective routing/packet refactors.
- No two items in this set edit the same requirement (`execution-loop-runtime`: none; `delivery-check-coordination`: `planning` R16; `simple-revision-no-extra-stop`: `planning` R9 and `review` R8; `verification-integrity`: `review` R4).

## Why these items
Four items are the fewest cohesive outcomes the owner would accept independently: (1) `execution-loop-runtime` makes the serial loop actually work on real runs; (2) `delivery-check-coordination` fixes background check tracking, reviewer launch timing, and proof reuse; (3) `simple-revision-no-extra-stop` fixes the protected-meaning vs implementation boundary and removes spurious owner stops; (4) `verification-integrity` closes the review, seam-test, and live-trial blind spots and restores the test-suite budget. Combining runtime fixes with requirement/standard changes would mix urgent bug fixes with policy decisions; splitting further would scatter coupled seams across too many plans.

## What comes next
Start with `execution-loop-runtime` (depends on nothing): it fixes the live execution-loop runtime and isolation defects first and reconciles the two already-landed loop items. Follow with `delivery-check-coordination` (depends on `execution-loop-runtime`) and `simple-revision-no-extra-stop` (depends on nothing, can run alongside or right after), then `verification-integrity` (depends on `delivery-check-coordination`), and finally `kit-logic-testable-in-memory` for broader non-defective refactoring.

## Follow-ups read
All 18 offered follow-ups and all relevant open follow-ups across `execution`, `sessions`, `review`, `planning`, `owner-approvals`, `completion`, and `new capability` were classified in report 250:

Taken up:
- By `execution-loop-runtime`: `teach-samefolder-the-host-s-own-path-for-20261213`, `a-service-call-that-fails-with-no-error-20261208`, `the-thrown-error-for-a-refused-start-rea-20261209`, `add-a-way-to-reconcile-an-uncertain-plan-20261211`.
- By `delivery-check-coordination`: `wait-for-mechanical-delivery-check-to-fi-20261213`, `hold-and-release-commits-should-not-inva-20261213`, `check-the-outcome-of-evidence-before-reu-20261211`, `recover-per-file-timing-evidence-for-the-20261213`, `the-delivery-check-credits-a-changed-fil-20261212`, `do-not-flag-pre-implementation-red-basel-20261213`, `at-delivery-a-task-s-proof-is-not-run-on-20261209`, `the-delivery-check-skips-or-narrows-the-20261207`, `reassess-heartbeat-check-timing-and-expe-20261213`, `retry-cleanup-of-verification-storage-ke-20261213`, `update-govkit-docs-action-command-md-del-20261213`.
- By `simple-revision-no-extra-stop`: `allow-a-plan-revision-to-cite-paths-alre-20261212`, `parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210`, `count-one-execute-findings-route-as-one-20261213`, `the-kit-should-decide-the-re-check-of-a-20261208`, `the-owner-text-for-a-revised-meaning-say-20261209`, `a-revised-meaning-s-ask-shows-only-what-20261208`, `an-unapproved-review-first-plan-cannot-s-20261213`, `catch-plan-tasks-that-hand-edit-requirem-20261212`, `restarting-an-action-on-an-open-change-d-20261207`, `the-plan-check-in-record-submit-record-c-20261207`, `a-plan-in-govkit-whose-simple-path-was-r-20261207`, `have-plan-written-check-refuse-to-call-t-20261209`.
- By `verification-integrity`: `include-a-real-code-edit-repair-case-in-20261213`, `the-testing-standard-says-agents-never-r-20261208`, `the-live-check-standard-says-the-real-ag-20261208`, `the-live-check-standard-asks-that-a-live-20261208`, `the-testing-standard-s-paragraph-label-f-20261209`, `bring-the-testing-guide-template-s-openi-20261209`, `reconcile-the-testing-guide-s-repeated-t-20261212`, `trim-or-investigate-the-everyday-project-20261213`, `consider-moving-the-project-s-testing-le-20261210`, `the-test-file-tests-govkit-deliver-test-20261212`, `tests-govkit-complete-clones-and-checks-20261209`, `tests-govkit-complete-merge-test-mjs-110-20261209`, `tests-govkit-hand-packets-test-mjs-68-0-20261209`, `offer-a-follow-up-for-each-old-test-file-20261209`, `a-test-for-the-simple-work-refusal-of-a-20261209`, `the-lifecycle-tests-take-several-seconds-20261212`, `let-the-delivery-check-take-its-run-time-20261209`, `the-project-check-s-expected-time-and-ce-20261209`, `the-copy-helper-keys-its-cache-by-the-bu-20261209`, `ci-runs-the-kit-s-check-on-node-20-11-wh-20261209`, `when-a-plan-s-research-relied-on-cites-a-20261213`.

Bundled Phase 1 follow-up hygiene (for owner yes):
- Merge 7 duplicate pairs: `wait-for-mechanical-delivery-check-to-fi-20261214` into `wait-for-mechanical-delivery-check-to-fi-20261213`; `review-whether-execute-should-reuse-inco-20261211` into `check-the-outcome-of-evidence-before-reu-20261211`; `a-refused-verification-run-cleanup-is-ne-20261213` into `retry-cleanup-of-verification-storage-ke-20261213`; `align-the-testing-guide-s-figures-with-t-20261213` into `reconcile-the-testing-guide-s-repeated-t-20261212`; `include-the-filed-answer-when-a-plan-cit-20261213` into `when-a-plan-s-research-relied-on-cites-a-20261213`; `after-the-owner-s-feedback-on-an-ask-the-20261207` into `a-revised-meaning-s-ask-shows-only-what-20261208`; `a-hand-left-unresolved-by-an-interrupted-20261212` into `add-a-way-to-reconcile-an-uncertain-plan-20261211`.
- Drop 7 already-fixed or obsolete follow-ups: `reuse-stored-failed-timed-out-delivery-c-20261214`, `remove-stale-parked-list-in-the-plan-ref-20261211`, `a-delivered-task-is-handed-again-wheneve-20261207`, `investigate-why-run-1-blocked-on-dirty-w-20261213`, `the-project-s-check-ran-long-in-plan-sta-20261211`, `the-project-s-check-ran-long-in-plan-res-20261211`, `the-project-s-check-ran-long-in-plan-acc-20261211`.
- Keep open (4 remaining offered follow-ups outside these items): `the-correction-evidence-guard-red-for-du-20261213`, `git-apply-of-a-patch-kept-under-govkit-i-20261213`, `the-audit-inventories-still-cite-the-old-20261212`, `avoid-crediting-unrelated-test-count-cha-20261212`.
- Left open (unrelated to these four items): `main-session-did-not-use-govkit-planning-20261214` (owner-raised today; stays open unless owner wants it closed) and the 69 residual open follow-ups listed in report 250.

---

entry: 70
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: Mark it as a follow up and please continue w rhe plan
base: f0a2ac125
summary: Keep changed-path selection separate; retain the full check on changed inputs and reuse trustworthy proof on unchanged inputs
concerns: delivery-check-coordination (review, execution, owner-approvals, planning, sessions, completion)
checked: 2026-12-14T03:59:03.062Z
recorded: 2026-12-14T03:59:09.922Z

## Approved
- item delivery-check-coordination

## Shown to the owner
### Item 1 of 1: Fix mechanical check timing, reuse, and delivery-review coordination

- Capability: review (existing), execution (existing), owner-approvals (existing), planning (existing), sessions (existing), completion (existing)
- Depends on: execution-loop-runtime

**Contributes to**

- review: Tracks background delivery checks reliably, waits for completed check results before choosing or launching a fresh reviewer, reuses verified proofs and avoids duplicate checks without guessing which tests read a file, and recovers per-file timing evidence.
- execution: Filters incomplete task outcomes out of reused delivery evidence and shares one unified write-boundary rule across execution and checking.
- owner-approvals: Preserves a passing fresh delivery review across hold and release commits.
- planning: Clarifies allowed write boundaries so folder targets and exact files follow one shared rule across planning, hand-overs, loop execution, and delivery checks.
- sessions: Reassesses heartbeat check timing and expected duration estimates so checks do not fire prematurely on normal runs.
- completion: Retries cleanup of verification storage kept for an active check once its stop is known.
- Objective: Cost and Owner's time — eliminates wasted fresh delivery reviews and repeated six-to-eight-minute check runs.

**Why**

Background mechanical checks cannot be tracked or stopped because of a process-identifier mismatch, fresh delivery reviewers are launched before checks finish, task proofs run three times across stages, and hold/release commits invalidate passing fresh reviews.

**What changes**

- Background delivery checks use one consistent process-identifier format so recovery and timeout stops work reliably, and storage kept for an active check is cleaned up once it stops.
- Delivery review never decides who reviews or launches a fresh reviewer against an unfinished pending check; the fresh reviewer starts only once current check results and doubts are complete.
- Verified task proofs and unchanged checks are reused cleanly instead of running every task proof three times, the configured project check runs in full when its relevant inputs change, per-file timing evidence is preserved, same-name files are credited only by exact path, incomplete task outcomes are not reused as delivered, and red-baseline test tasks are not falsely flagged stale.
- Hold and release commits preserve an already-passing fresh delivery review, and documentation accurately describes snapshot-based delivery checks.
- Write-boundary matching, check initiation, and process-identifier handling are each collapsed to a single owner across the kit.

**You will see**

- Delivering a change that needs a fresh reviewer waits for the background check to complete before starting the reviewer, never handing an unfinished check notice.
- Background checks report accurate running/stopped state, hold and release commits do not force a second fresh review, and focused delivery-check and review tests pass.

**Not included**

- Fixing execution-loop worker dispatch, isolation, or retries (covered by `execution-loop-runtime`).
- Moving implementation listings out of protected meaning or changing simple-path revision stops (covered by `simple-revision-no-extra-stop`).
- Selecting or skipping project tests by changed path; keep the existing follow-up for separate work after trustworthy coverage can be demonstrated.
- Changing independent re-review requirements or testing/live-check standards, or reducing general suite runtime (covered by `verification-integrity`).

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- the-delivery-check-skips-or-narrows-the-20261207: left for separate work, no status change now.
- start-independent-delivery-review-only-w-20261214: evidence under the existing wait-for-completed-check follow-up and its one proof; no status change now.
- a-governed-plan-cannot-carry-a-folder-wr-20261214: evidence for plan validation versus hand-over and loop boundaries; no status change now.
- Other relevant follow-ups retain the dispositions in the original approved item and governing record.

### Actions that need your yes

1. Preserve the already approved single local test-only checkpoint; this revision adds no action or write grant.
2. One local test-only checkpoint after plan review and before runtime changes on change/delivery-check-coordination, committed by the planner from the reviewed worker-written tests only, so independent review can see the original regression tests predate the fix. No worker commits, history rewriting or push.

You are asked about these again with the plan, and none is taken before that yes.

### If you say yes

- The wanted item is recorded: item 1, Fix mechanical check timing, reuse, and delivery-review coordination (delivery-check-coordination).

Recommended next step: Approve the revised delivery-check coordination plan and check the corrections against Astra’s findings in context before any implementation. The execution-loop-runtime dependency remains delivered at c1d6325a5.
## Actions that need a yes
- Preserve the already approved single local test-only checkpoint; this revision adds no action or write grant.

## How it was worked out
The owner asked for the simplest solution, in-memory decision tests, clear separation from effects, and the fastest verification that still proves the work. Astra found no trusted production input that could prove a safe reduced or empty selection by path. The owner answered “Yes” to “Say yes to leave file-based test selection out of this change and revise the plan on that basis.” Retain full checks when inputs change and reuse on unchanged inputs; remove only the changed-path selection outcome.

## Research relied on
- 208 and 212: match current inputs and independently verified results to avoid repeat work without accepting stale success.
- 257: no trusted reader-coverage source was found on the landed code; the review confirmed that gap and `tests/TESTING.md` says the kit cannot yet rely on path selection.

## Capabilities and overlaps
- Review, execution, planning, sessions, owner-approvals and completion are existing capabilities; their original check, authority and lifecycle boundaries stay the same. Only the planned optimization narrows, not any current requirement. Leave test selection separate from this item, and leave suite runtime and independent re-review policy with verification-integrity.

## Why these items
The existing item still delivers one outcome: one current trustworthy check before fresh review. Path-based test selection would need a coverage source and proof that it catches indirect readers, so it is neither needed for that outcome nor safe to claim here.

## What comes next
Approve the revised delivery-check coordination plan and check the corrections against Astra’s findings in context before any implementation. The execution-loop-runtime dependency remains delivered at c1d6325a5.

## Follow-ups read
- `the-delivery-check-skips-or-narrows-the-20261207`: left for separate work, no status change now.
- `start-independent-delivery-review-only-w-20261214`: evidence under the existing wait-for-completed-check follow-up and its one proof; no status change now.
- `a-governed-plan-cannot-carry-a-folder-wr-20261214`: evidence for plan validation versus hand-over and loop boundaries; no status change now.
- Other relevant follow-ups retain the dispositions in the original approved item and governing record.

---

entry: 71
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-14
session: 84504b7a-89e4-4922-b2d6-adc92e0ba065
authority: Yes
base: 48af87a75
summary: Bundle fitting stop and meaning-boundary follow-ups into simple-revision-no-extra-stop and settle Phase 1 follow-up hygiene
concerns: simple-revision-no-extra-stop (planning, owner-approvals, review, records)
checked: 2026-12-14T14:19:33.671Z
recorded: 2026-12-14T14:22:37.136Z

## Approved
- item simple-revision-no-extra-stop

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Narrows owner-stop and meaning-change guards across planning, routing, and review; reversible in git, with regressions caught by tests and next governed runs.
- Openness: middle: Allows a few clear design choices on splitting implementation listings from protected meaning, keying execution-findings rounds to routed returns, unifying the fresh re-review decision, and rendering delta-only revised asks.
- Reach: high: Touches core planning, routing, and review modules (plan.mjs, action.mjs, record-cmd.mjs, finding.mjs, hand.mjs) and kit text used by every governed change.

### Item 1 of 1: Separate implementation details from meaning and avoid extra stops

- Capability: planning (existing), owner-approvals (existing), review (existing), records (existing)
- Depends on: nothing

**Contributes to**

- planning: Draws a clear boundary between observable protected meaning and implementation listings, catches tasks that hand-edit requirements, fixes plan-revision path parsing and ask-first switching, and names Risk/Openness/Reach in record-check rows.
- owner-approvals: Keeps simple-plan in-scope revisions to one owner stop, preserves recorded approvals across restarts, shows only what changed on a revised ask, and aligns check text with actual review routing.
- review: Counts one execution-findings routed return as a single round instead of one per task evidence entry and enforces one consistent fresh-plan re-review decision across approval, hand-over, and verdict.
- records: Prevents minting a duplicate second governance-ledger approval entry on simple work when the item approval is already committed.
- Objective: Owner's time and Outcome — stops routine implementation escalations and faulty stops from interrupting the owner while keeping real meaning, record truth, and scope boundaries strictly protected.

**Why**

Implementation file lists and kit-text proof tables sit inside the approved meaning slice, so adding a single test fixture or fix-up file during execution forces an owner re-approval—even on simple plans whose plan was never shown to the owner. Counting every task in one execution-findings cycle as a separate round also triggers spurious owner stops.

**What changes**

- Affected file lists and kit-text proof tables are treated as implementation listings outside owner-approved meaning, so amending them without changing observable behavior, items, scenarios, exclusions, owner decisions, or restricted actions requires no owner stop.
- In-scope revisions to a simple plan's affected parts or tasks proceed without a second owner approval and do not mint a duplicate governance-ledger approval entry when the item approval is already committed, while revisions that raise ratings, add a restricted action, hand-edit requirements, or step outside the approved item still stop and ask the owner.
- One execution-findings routed return counts as one round toward the two-round owner stop regardless of how many task evidence entries it filed, while distinct unsupervised retries still count together.
- One enforced fresh-plan re-review decision governs approval, hand-over, and verdict (defaulting to in-context below the over-half replacement threshold when answering findings, and requiring a reason naming what goes beyond findings or owner direction for a fresh review).
- Revised-meaning asks show only what changed and match the enforced re-check decision, unapproved review-first plans can switch to ask-first when openness rises, restarting an action preserves the recorded yes, and plan-revision and record checks handle backticked commands, already-deleted paths, raised simple plans, and Risk/Openness/Reach rows cleanly.

**You will see**

- Adding a fix-up task or test fixture file to affected parts during execution commits and continues without asking the owner again on both simple and beyond-simple plans, while changing observable behavior, ratings, or restricted actions still stops.
- Returning several tasks in one execution-findings route counts as one round, revised asks show only the delta, and focused planning, approval, and round-count tests pass.

**Not included**

- Automatically selecting done-in-place work or scoped owner waivers (covered by `automatic-in-place`).
- Changing fresh delivery-reviewer rules for task differences or re-reviews, or showing all failing test names across delivery/merge/release checks (covered by or sequenced with `verification-integrity`; `show-all-failing-test-names-in-the-mecha-20261214` stays open apart).
- Counting how often a plan review sends an approved plan back for a second yes (retrospective measurement; `count-how-often-a-plan-review-sends-an-a-20261207` stays open apart).
- Redesigning or suppressing cheaper-planner model offers in asks (`model-selection` / `automatic-in-place` overlap; merged open follow-up `the-offer-of-a-cheaper-planner-is-put-as-20261208` stays open apart).
- Changing executor retry tier escalation policy above `executor` (`model-selection` policy decision; `on-retry-move-up-a-profile-tier-instead-20261214` stays open apart).

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- Taken up by simple-revision-no-extra-stop (16 total — 12 existing + 4 newly bundled):
- Existing 12: allow-a-plan-revision-to-cite-paths-alre-20261212, parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210, count-one-execute-findings-route-as-one-20261213, the-kit-should-decide-the-re-check-of-a-20261208, the-owner-text-for-a-revised-meaning-say-20261209, a-revised-meaning-s-ask-shows-only-what-20261208, an-unapproved-review-first-plan-cannot-s-20261213, catch-plan-tasks-that-hand-edit-requirem-20261212, restarting-an-action-on-an-open-change-d-20261207, the-plan-check-in-record-submit-record-c-20261207, a-plan-in-govkit-whose-simple-path-was-r-20261207, have-plan-written-check-refuse-to-call-t-20261209.
- Newly bundled 4: count-one-findings-round-per-routed-retu-20261214, use-one-enforced-decision-for-fresh-plan-20261214, a-planner-of-simple-work-that-fills-the-20261209, make-the-record-check-s-rows-plangap-ana-20261207.
- Proposed drops (obsolete or already fixed on main) — included in this Phase 1 ask:
- Drop the-meaning-stage-steps-print-only-after-20261204 (already solved by render.mjs stage split and partly meaning-only check).
- Drop a-change-to-the-constitution-that-the-re-20261205 (obsolete wording; unnamed-change guard is in have-plan-written-check-refuse-to-call-t-20261209).
- Drop govkit-docs-example-agent-run-md-still-s-20261207 (historical captured run, intentionally left as captured).
- Drop the-planning-card-does-not-say-which-id-20261207 (already fixed in govkit/bin/lib/models.mjs:293).
- Drop the-delivery-review-packet-s-result-to-f-20261208 (already fixed; refused heading is no longer emitted by hand.mjs).
- Proposed duplicate merges (open into kept open) — included in this Phase 1 ask:
- Keep the-offer-of-a-cheaper-planner-is-put-as-20261208; merge sessions-put-an-offer-of-a-cheaper-or-st-20261209, the-ask-about-what-is-wanted-still-adds-20261209, and keep-the-offer-of-a-cheaper-model-out-of-20261209 into it (left open apart).
- Keep show-all-failing-test-names-in-the-mecha-20261214; merge release-when-the-kit-s-check-fails-name-20261208 into it (left open apart).
- Keep regenerate-govkit-docs-what-every-record-20261209; merge the-hand-copied-guide-to-the-records-has-20261208, govkit-docs-what-every-record-asks-md-sa-20261208, govkit-docs-what-every-record-asks-md-is-20261208, and the-guide-what-every-record-asks-has-no-20261207 into it (left open apart).
- Keep the-planner-is-shown-for-each-file-a-tas-20261207; merge each-task-s-proof-covers-only-its-own-fi-20261208 into it (left open apart).
- Keep setting-a-model-for-one-task-takes-the-p-20261207; merge a-model-named-for-one-hand-over-is-recor-20261206 into it (left open apart).
- Left open apart (all other open follow-ups in planning, owner-approvals, review, records, and evaluated model-selection candidates):
- planning: allow-govkit-follow-up-merge-to-merge-a-20261214, main-session-did-not-use-govkit-planning-20261214, grep-downstream-test-fixtures-before-wri-20261213, git-apply-of-a-patch-kept-under-govkit-i-20261213, this-repository-s-agent-rules-list-the-k-20261209, the-messages-of-the-mark-show-the-look-i-20261208, a-test-for-the-two-10-2-items-that-have-20261208, a-change-that-adds-a-setting-cannot-use-20261208, a-way-for-a-scratch-project-to-be-given-20261207, a-wanted-item-is-the-first-section-of-it-20261207, a-planning-hand-over-can-open-with-a-ver-20261207, a-plan-has-no-command-to-add-or-revise-o-20261207, a-plan-s-scenario-table-needs-a-row-for-20261207, stale-texts-after-levels-the-where-here-20261207, work-whose-result-a-person-reads-or-uses-20261206, a-follow-up-filed-from-a-project-the-lis-20261206, show-the-wanted-items-as-one-dependency-20261205.
- owner-approvals: when-an-item-changes-a-requirement-the-t-20261208, count-how-often-a-plan-review-sends-an-a-20261207, a-one-word-yes-is-recorded-with-a-long-a-20261207, the-one-ask-for-simple-work-is-long-for-20261207, what-the-agent-says-to-the-owner-at-the-20261207.
- review: start-independent-delivery-review-only-w-20261214, the-correction-evidence-guard-red-for-du-20261213, avoid-crediting-unrelated-test-count-cha-20261212, a-change-that-the-plan-says-must-merge-a-20261208, for-simple-work-of-a-few-lines-with-a-co-20261207.
- records: two-plan-written-commits-for-change-tags-20261208, the-reader-drops-with-nothing-said-a-lin-20261208, the-planning-only-test-every-field-line-20261208, the-follow-up-template-s-seen-in-line-na-20261208, the-cost-measure-gives-a-change-s-own-sh-20261207, a-session-s-use-is-recorded-under-one-mo-20261207, small-faults-in-what-the-commands-print-20261207, govkit-trace-md-and-govkit-needs-md-are-20261207.
- model-selection (evaluated candidate): on-retry-move-up-a-profile-tier-instead-20261214 (and remaining model-selection follow-ups not applicable to this item).

Planner: when you say yes, it starts on the strong-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness middle, reach high (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Separate implementation details from meaning and avoid extra stops (simple-revision-no-extra-stop).

Recommended next step: Start Phase 2 planning for `simple-revision-no-extra-stop` next, slicing tasks by disjoint module boundaries (`plan.mjs`, `action.mjs`, `record-cmd.mjs`, `finding.mjs`, `hand.mjs`, and individual kit-text files) so the maximum share of work runs through the mechanical execution loop. Depends on nothing. The owner prioritized removing inappropriate/faulty stops and Meaning-boundary friction while keeping tasks mechanical-loop eligible.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked to start planning for `simple-revision-no-extra-stop` and bundle as many of the related open follow-ups on inappropriate/faulty stops and Meaning boundaries as fit cleanly into this change, specifically reviewing eight candidate groups (`count-one-findings-round-per-routed-retu-20261214`, `use-one-enforced-decision-for-fresh-plan-20261214`, `count-how-often-a-plan-review-sends-an-a-20261207`, `the-meaning-stage-steps-print-only-after-20261204`, `a-planner-of-simple-work-that-fills-the-20261209`, `sessions-put-an-offer-of-a-cheaper-or-st-20261209` & `the-ask-about-what-is-wanted-still-adds-20261209`, `show-all-failing-test-names-in-the-mecha-20261214`, and `on-retry-move-up-a-profile-tier-instead-20261214`), while slicing tasks so as much work as possible is eligible for the mechanical execution loop.

Research verified every candidate against `main` at `48af87a75`. Proposed update to `simple-revision-no-extra-stop`:
- Take up four additional follow-ups that sit directly on the item's existing seams (`finding.mjs`, `action.mjs`, `hand.mjs`, `record-cmd.mjs`) with no new requirement changes: `count-one-findings-round-per-routed-retu-20261214` (routed-return round counting), `use-one-enforced-decision-for-fresh-plan-20261214` (one enforced fresh-plan re-review decision), `a-planner-of-simple-work-that-fills-the-20261209` (no duplicate governance-ledger approval on simple work), and `make-the-record-check-s-rows-plangap-ana-20261207` (Risk/Openness/Reach rows in `analysePlan`/`planGap`).
- Propose dropping `the-meaning-stage-steps-print-only-after-20261204` (already solved on `main`) and four other obsolete/fixed follow-ups.
- Leave apart `count-how-often-a-plan-review-sends-an-a-20261207` (retrospective measurement), the cheaper-planner offer cluster (merged into `the-offer-of-a-cheaper-planner-is-put-as-20261208`, overlaps `automatic-in-place` and requires `model-selection` R2 / `owner-approvals` R1 design changes), the failing-test-names cluster (merged into `show-all-failing-test-names-in-the-mecha-20261214`, touches `deliver.mjs`/`release.mjs`/`integrate.mjs` and conflicts with `verification-integrity` on `review` R4), and `on-retry-move-up-a-profile-tier-instead-20261214` (not a code defect; `model-selection` R2 policy decision).

## Research relied on
- 261 (report): Mapped all 12 already-taken follow-ups and all 8 owner-named candidate groups to exact `main` code seams, proving that groups 1 and 2 duplicate/widen taken follow-ups, group 4 is obsolete on `main`, group 5 is a small guard in `action.mjs`, group 6 overlaps `automatic-in-place` and `model-selection`, group 7 conflicts with `verification-integrity` on `review` R4, and group 8 is a `model-selection` policy question rather than a loop code defect.
- 262 (report): Classified all remaining open follow-ups across `planning`, `owner-approvals`, `review`, `records`, and `model-selection`, confirmed `govkit/text-limits.txt` has zero headroom on all 37 entries (requiring same-stage cuts or acceptance-time raises for any kit-text edit), and confirmed the combined item slices cleanly by disjoint module write boundaries (`plan.mjs`, `action.mjs`, `record-cmd.mjs`, `finding.mjs`, `hand.mjs`, and one-file kit-text slices) for the mechanical execution loop.

## Capabilities and overlaps
All touched capabilities are existing; no new capability is needed.
- `planning` (existing): covers what belongs in Meaning vs implementation listings (`R9`) and plan/record checks; leaves out review routing and model selection.
- `owner-approvals` (existing): covers when the owner is stopped and what asks show (no requirement changes; aligns simple-path revision routing, approval preservation, revised-ask deltas, and check wording with `R6`/`R8`).
- `review` (existing): covers round counting (`R8`, changed by this item) and revised-plan re-review enforcement (`R2`, unchanged); leaves out delivery-review mechanical checks (`R4`).
- `records` (existing): covers truthful committed records (no requirement changes; defect fix preventing duplicate governance-ledger approval entries on simple work).

Overlaps with other wanted items and open plans:
- `automatic-in-place` (ready): kept apart; owns in-place selection (`proportion` R3). Cheaper-planner offer suppression for in-place work is left open apart and sequenced after it.
- `verification-integrity` (ready): kept apart; owns `review` R4 delivery-check integrity and fresh delivery-reviewer rules. Plan re-review (`review` R2) is disjoint, and `show-all-failing-test-names-in-the-mecha-20261214` is kept apart so `review` R4 has no conflict.
- `research-completeness` (open plan): no overlap; covers `research` completeness, not plan revisions or stops.
- `templates-trimmed` (ready): kept apart; no requirement conflict, only sequencing if both edit `govkit/records/` templates.
- `wanted-items-compatible` (ready): satisfied; this item's requirement changes (`planning` R9, `review` R8) are disjoint from every other wanted item.

## Why these items
One wanted item (`simple-revision-no-extra-stop`) delivers the coherent outcome of separating implementation listings from protected Meaning and removing faulty/extra stops across simple revisions, plan re-reviews, and execution-findings round counting. Splitting the four newly bundled defect fixes into separate items would touch the exact same functions (`roundsSince`, `planNeedsFresh`/`reviewInputs`, `action.mjs` simple approval, `record-cmd.mjs` `analysePlan`) twice; keeping the excluded groups (3, 6, 7, 8) apart avoids pulling in unrelated capabilities (`model-selection`, `distribution`), measurement surfaces, or conflicts with `verification-integrity` and `automatic-in-place`.

## What comes next
Start Phase 2 planning for `simple-revision-no-extra-stop` next, slicing tasks by disjoint module boundaries (`plan.mjs`, `action.mjs`, `record-cmd.mjs`, `finding.mjs`, `hand.mjs`, and individual kit-text files) so the maximum share of work runs through the mechanical execution loop. Depends on nothing. The owner prioritized removing inappropriate/faulty stops and Meaning-boundary friction while keeping tasks mechanical-loop eligible.

## Follow-ups read
Taken up by `simple-revision-no-extra-stop` (16 total — 12 existing + 4 newly bundled):
- Existing 12: `allow-a-plan-revision-to-cite-paths-alre-20261212`, `parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210`, `count-one-execute-findings-route-as-one-20261213`, `the-kit-should-decide-the-re-check-of-a-20261208`, `the-owner-text-for-a-revised-meaning-say-20261209`, `a-revised-meaning-s-ask-shows-only-what-20261208`, `an-unapproved-review-first-plan-cannot-s-20261213`, `catch-plan-tasks-that-hand-edit-requirem-20261212`, `restarting-an-action-on-an-open-change-d-20261207`, `the-plan-check-in-record-submit-record-c-20261207`, `a-plan-in-govkit-whose-simple-path-was-r-20261207`, `have-plan-written-check-refuse-to-call-t-20261209`.
- Newly bundled 4: `count-one-findings-round-per-routed-retu-20261214`, `use-one-enforced-decision-for-fresh-plan-20261214`, `a-planner-of-simple-work-that-fills-the-20261209`, `make-the-record-check-s-rows-plangap-ana-20261207`.

Proposed drops (obsolete or already fixed on `main`) — included in this Phase 1 ask:
- Drop `the-meaning-stage-steps-print-only-after-20261204` (already solved by `render.mjs` stage split and `partly` meaning-only check).
- Drop `a-change-to-the-constitution-that-the-re-20261205` (obsolete wording; unnamed-change guard is in `have-plan-written-check-refuse-to-call-t-20261209`).
- Drop `govkit-docs-example-agent-run-md-still-s-20261207` (historical captured run, intentionally left as captured).
- Drop `the-planning-card-does-not-say-which-id-20261207` (already fixed in `govkit/bin/lib/models.mjs:293`).
- Drop `the-delivery-review-packet-s-result-to-f-20261208` (already fixed; refused heading is no longer emitted by `hand.mjs`).

Proposed duplicate merges (open into kept open) — included in this Phase 1 ask:
- Keep `the-offer-of-a-cheaper-planner-is-put-as-20261208`; merge `sessions-put-an-offer-of-a-cheaper-or-st-20261209`, `the-ask-about-what-is-wanted-still-adds-20261209`, and `keep-the-offer-of-a-cheaper-model-out-of-20261209` into it (left open apart).
- Keep `show-all-failing-test-names-in-the-mecha-20261214`; merge `release-when-the-kit-s-check-fails-name-20261208` into it (left open apart).
- Keep `regenerate-govkit-docs-what-every-record-20261209`; merge `the-hand-copied-guide-to-the-records-has-20261208`, `govkit-docs-what-every-record-asks-md-sa-20261208`, `govkit-docs-what-every-record-asks-md-is-20261208`, and `the-guide-what-every-record-asks-has-no-20261207` into it (left open apart).
- Keep `the-planner-is-shown-for-each-file-a-tas-20261207`; merge `each-task-s-proof-covers-only-its-own-fi-20261208` into it (left open apart).
- Keep `setting-a-model-for-one-task-takes-the-p-20261207`; merge `a-model-named-for-one-hand-over-is-recor-20261206` into it (left open apart).

Left open apart (all other open follow-ups in `planning`, `owner-approvals`, `review`, `records`, and evaluated `model-selection` candidates):
- `planning`: `allow-govkit-follow-up-merge-to-merge-a-20261214`, `main-session-did-not-use-govkit-planning-20261214`, `grep-downstream-test-fixtures-before-wri-20261213`, `git-apply-of-a-patch-kept-under-govkit-i-20261213`, `this-repository-s-agent-rules-list-the-k-20261209`, `the-messages-of-the-mark-show-the-look-i-20261208`, `a-test-for-the-two-10-2-items-that-have-20261208`, `a-change-that-adds-a-setting-cannot-use-20261208`, `a-way-for-a-scratch-project-to-be-given-20261207`, `a-wanted-item-is-the-first-section-of-it-20261207`, `a-planning-hand-over-can-open-with-a-ver-20261207`, `a-plan-has-no-command-to-add-or-revise-o-20261207`, `a-plan-s-scenario-table-needs-a-row-for-20261207`, `stale-texts-after-levels-the-where-here-20261207`, `work-whose-result-a-person-reads-or-uses-20261206`, `a-follow-up-filed-from-a-project-the-lis-20261206`, `show-the-wanted-items-as-one-dependency-20261205`.
- `owner-approvals`: `when-an-item-changes-a-requirement-the-t-20261208`, `count-how-often-a-plan-review-sends-an-a-20261207`, `a-one-word-yes-is-recorded-with-a-long-a-20261207`, `the-one-ask-for-simple-work-is-long-for-20261207`, `what-the-agent-says-to-the-owner-at-the-20261207`.
- `review`: `start-independent-delivery-review-only-w-20261214`, `the-correction-evidence-guard-red-for-du-20261213`, `avoid-crediting-unrelated-test-count-cha-20261212`, `a-change-that-the-plan-says-must-merge-a-20261208`, `for-simple-work-of-a-few-lines-with-a-co-20261207`.
- `records`: `two-plan-written-commits-for-change-tags-20261208`, `the-reader-drops-with-nothing-said-a-lin-20261208`, `the-planning-only-test-every-field-line-20261208`, `the-follow-up-template-s-seen-in-line-na-20261208`, `the-cost-measure-gives-a-change-s-own-sh-20261207`, `a-session-s-use-is-recorded-under-one-mo-20261207`, `small-faults-in-what-the-commands-print-20261207`, `govkit-trace-md-and-govkit-needs-md-are-20261207`.
- `model-selection` (evaluated candidate): `on-retry-move-up-a-profile-tier-instead-20261214` (and remaining `model-selection` follow-ups not applicable to this item).

---

entry: 72
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-14
session: 0193c8bd-78d7-42b1-bc3d-464fc9467cd6
authority: for the second item, as part of the planning will want comprehesnvie resarch not only into coding/architectural/design best practices and test driven development best practices but also agentic frameworks and how they ensure that agents align, review plans and implmentation with these standards. need to find a lightweight, minimum viable solution to ensure that all future projects hosted osgk are developed in a manner that doesnt result in this type of failures. also need research into the dagster etl project which has a much worse probelm in this regard and invetigate what contributed to that, what the probelms are and how govkit could prvent something like that happening in the future. YES
base: f19a11811
summary: Scope and sequence failing-test visibility, code-design standard, and updated in-memory testability item; start all-failing-tests-visible first
concerns: all-failing-tests-visible (review, distribution, sessions); code-design-and-test-separation-standard (review); kit-logic-testable-in-memory (review)
checked: 2026-12-14T17:05:53.531Z
recorded: 2026-12-14T17:05:58.636Z

## Approved
- item all-failing-tests-visible
- item code-design-and-test-separation-standard
- item kit-logic-testable-in-memory

## Shown to the owner
### Ratings for what starts now

- Risk: low: Reversible on its branch, strengthens rather than weakens check diagnostics, and any mistake is caught immediately by tests.
- Openness: low: Bounded defect fixes with clear expected outputs: report all failing test names across delivery/merge/release checks, print wake time on normal delivery-review start, and relax one prose pin.
- Reach: middle: Touches a few shared check, release, and delivery-review surfaces that every change and release uses.

### Item 1 of 3: Show every failing test across delivery, merge, and release checks

- Capability: review (existing), distribution (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- review: makes every failing test visible in one mechanical check run instead of hiding earlier failures behind tail truncation.
- distribution: gives release checks the same full failing-test visibility as delivery and merge checks.
- sessions: shows when a background delivery check will next be read at the normal delivery-review entry point.
- Objective: Cost and Owner's time: stops multi-round convergence loops caused by hidden test failures and stale prose test pins.

**Why**

When a project or release check fails, the kit prints only the tail of the log, hiding earlier failures and forcing multiple seven-minute full-suite rounds to discover them one by one. Normal delivery-review starts also omit when the background check will next be read.

**What changes**

- Delivery, merge, and release checks report every failing test name with its file and first diagnostic lines across both supported test output formats, rather than truncating to the tail of the log.
- Incomplete, truncated, or unrecognised check output is explicitly flagged instead of presented as a complete failure list.
- Starting a delivery review prints when the background check will next be read, matching the explicit check-status command.
- The stale exact-prose regex test pin left from trimming record templates is relaxed to check structure instead of wording.

**Why this is the least that does it**

Fixing failing-test visibility across delivery, merge, and release checks together with the adjacent wake-time notice and stale prose pin immediately ends one-by-one convergence loops without waiting for the larger verification-integrity overhaul.

**You will see**

- A failing delivery, merge, or release check with multiple failures across several files listing every failing test name and diagnostic in one run.
- Starting a delivery review while a background check is running showing when the next check read is scheduled.
- The project test suite passing with the relaxed template-record structure test.

**Not included**

- The remaining verification-integrity blind spots (proof-expectation parsing, cumulative correction reuse, review overlap, and real-topology live trials), which stay in `verification-integrity`.
- Execution-findings round counting, which is already being fixed in `simple-revision-no-extra-stop`.
- Refactoring test suites to run in memory, which stays in `kit-logic-testable-in-memory`.

### Item 2 of 3: Codify code-design and test-separation standards for all hosted projects

- Capability: review (existing)
- Depends on: nothing

**Contributes to**

- review: gives plan and delivery reviews enforceable code-design and test-separation rules so coupling and duplication are caught before merge.
- Objective: Self-improvement and Cost: keeps govkit and every hosted project modular, cheap to change, and free of brittle cross-file test cascades.

**Why**

Govkit has no code-design standard beyond one sentence on plain functions in the testing standard. Recent rework and historical reviews show repeated defects from duplicated state or format owners and integration tests that pin unrelated prose or layout.

**What changes**

- Add a shipped code-design standard alongside the testing standard for govkit and all hosted projects, covering single-owner boundaries, functional core with imperative shell, narrow explicit contracts, and incremental seam extraction.
- Tighten the testing standard so unit tests own a module's exact output or layout while integration tests assert only their own workflow contract and never another module's incidental prose or blank lines.
- Define clear review triggers for duplicated boundaries, oversized mixed-concern functions, and brittle cross-module test pins so plan review and delivery review settle them as findings.
- Base the lightweight minimum-viable standard on comprehensive research across coding/architectural/design and TDD best practices, how agentic frameworks keep agents aligned during planning and implementation review, and a concrete investigation of `dagster-etl` to understand what contributed to its worse structural/test problems and how govkit can prevent them in future hosted projects.

**You will see**

- A shipped code-design standard readable via the kit's standard command and included in hosted project releases.
- Updated testing standard text enforcing contract-only integration tests without growing kit text beyond approved limits.
- Plan and delivery reviews checking new and changed code and tests against the standard.

**Not included**

- Refactoring govkit's own existing modules and slow tests, which stays in `kit-logic-testable-in-memory`.
- Static dependency-graph or complexity-linter tooling beyond existing checks.

### Item 3 of 3: The kit's decisions are tested in memory; real git only where needed

- Capability: review (existing)
- Depends on: small-tests-by-default, item 2

**Contributes to**

- review: the check stays short as the kit grows, because most tests run in memory and each decision or format boundary has one owner.
- Objective: Cost and Self-improvement: a clean, modular kit that is cheaper to change, faster to check, and less prone to cross-file regressions.

**Why**

Most of the kit's logic is mixed with file and git work in large functions and duplicated across module boundaries, so even a test of one decision has to build a scratch repository. Over half the cases in the six slowest files test pure decisions a plain function could answer in milliseconds.

**What changes**

- The kit's pure decisions and formatters (routing, draft rendering, hand-over packets, completion reports, and check/review decisions) are plain functions with file and git work at the edges.
- Duplicated boundaries found in recent audits (such as separate draft builders, three close-after-filing paths, and repeated check-reuse notices) are collapsed to one owner per concern.
- Pure-decision tests in the slowest suites run in memory; tests with a real repository remain only for merges, branches, worktrees, and clones.
- The work proceeds seam by seam, starting with the highest-payoff packet, draft, report, and routing seams, while the kit behaves exactly as before.

**You will see**

- The project check time falling significantly in the delivery report, with far fewer tests creating scratch git repositories.
- Single-owner modules for draft rendering, hand-over packets, completion reports, and check/filing boundaries, with no change in what the kit does or prints.

**Not included**

- A big-bang rewrite of the whole kit in one change.
- Hosted projects' own codebases (covered by their own items once the standard and pattern are proven here).

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

Offered, waiting for your word:

1. project-check-ran-493-9-s-against-the-36-20261214 · for review · Project check ran 493.9 s against the 360 s expected time

What I propose for the others:

- review:
- - Taken up by all-failing-tests-visible: show-all-failing-test-names-in-the-mecha-20261214 (includes merged release-when-the-kit-s-check-fails-name-20261208).
- - Taken up by code-design-and-test-separation-standard: code-test-separation-principles-and-temp-20261214 (alongside new capability follow-ups a-code-design-standard-ownership-of-stat-20261207 and record-refactoring-and-code-design-princ-20261214).
- - Left open (different scope): start-independent-delivery-review-only-w-20261214 (belongs with verification-integrity), the-correction-evidence-guard-red-for-du-20261213, avoid-crediting-unrelated-test-count-cha-20261212, a-change-that-the-plan-says-must-merge-a-20261208, for-simple-work-of-a-few-lines-with-a-co-20261207.
- - Offered follow-up project-check-ran-493-9-s-against-the-36-20261214 belongs to in-progress simple-revision-no-extra-stop; left for that change's acceptance.
- distribution:
- - release-when-the-kit-s-check-fails-name-20261208 is already merged into show-all-failing-test-names-in-the-mecha-20261214 (taken up by all-failing-tests-visible).
- - All other 16 open distribution follow-ups (move-helper, govkit.yaml keys, Windows approval, audit paths, update-all) are unrelated to check failure visibility and left open.
- sessions:
- - Taken up by all-failing-tests-visible: the-normal-delivery-review-start-should-20261214.
- - All other 12 open sessions follow-ups (check-lock Atomics.wait, independent intake, Paseo workspace/heartbeat/launcher issues) are unrelated and left open.
- new capability (adjacent follow-ups checked):
- - Taken up by all-failing-tests-visible: relax-the-exact-prose-regex-pin-in-tests-20261214.
- - Taken up by kit-logic-testable-in-memory: the-close-after-a-filing-exists-in-three-20261214, the-sentence-that-says-a-check-is-reused-20261214.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted items are recorded, in this order: item 1, Show every failing test across delivery, merge, and release checks (all-failing-tests-visible); item 2, Codify code-design and test-separation standards for all hosted projects (code-design-and-test-separation-standard); item 3, The kit's decisions are tested in memory; real git only where needed (kit-logic-testable-in-memory).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: 1. Start `all-failing-tests-visible` immediately (zero dependencies, fixes multi-round check convergence).
2. Next: `starts-show-only-what-is-needed` (already ready; biggest immediate token-usage cut).
3. Then: `code-design-and-test-separation-standard` (sets enforceable code/test separation rules).
4. Then: `kit-logic-testable-in-memory` (depends on `code-design-and-test-separation-standard`; refactors duplicated seams and cuts test suite runtime).
5. Later: `verification-integrity` and a model-selection cost-tuning item.
The owner prioritized fixing failing-test visibility ASAP, cutting usage without degrading governance, and establishing clean code/test separation before refactoring.

How item 1 goes, the one to begin on: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
After accepting `templates-trimmed`, the owner asked how to keep optimizing token usage without degrading governance quality while addressing slow checks, multi-round convergence loops, and code/test separation. The owner asked to review open follow-ups and relevant research, recommend the right sequence, and propose updated items, then chose option 1: start planning `all-failing-tests-visible` first while saving `code-design-and-test-separation-standard` and the updated `kit-logic-testable-in-memory` item with the latest context and recommendations. At approval, the owner directed that planning for `code-design-and-test-separation-standard` include comprehensive research into coding/architectural/design and TDD best practices, how agentic frameworks enforce alignment at plan and implementation review, and an investigation of `dagster-etl` (what contributed to its worse structural/test problems and how govkit can prevent them in future hosted projects) to design a lightweight minimum-viable solution.

## Research relied on
- `#87` and `#88` (2026-12-09): measured the slow test suite and found ~105 of 188 cases in the six slowest files test pure decisions that could run in memory, with only ~37% needing a real repository.
- `#102` (2026-12-09): established that after trimming cards, rules, and templates, `starts-show-only-what-is-needed` is the largest remaining token-cost reduction (~80+ KB of follow-ups and research printed on every planning start).
- `#251` (2026-12-14): audited all 46 `govkit/bin/lib/` modules and showed defects sit at duplicated module boundaries (draft rendering, close-after-filing, check-reuse notices, process-id conventions, split review-start) rather than pure cores, recommending seam-by-seam extraction rather than a big-bang rewrite.
- `#271` (2026-12-14): confirmed `count-one-findings-round-per-routed-retu-20261214` is already being fixed in the in-progress plan `simple-revision-no-extra-stop`.

## Capabilities and overlaps
- `all-failing-tests-visible` touches `review`, `distribution`, and `sessions` with no requirement changes (enforces existing `review` R4 "All failures remain visible" across delivery/merge/release checks, aligns normal delivery-review start wake-time output, and relaxes one stale test pin). Overlap with `verification-integrity` (which also includes `review` R4 alongside 5 other blind-spot scenarios and 21 follow-ups): kept apart intentionally so failing-test visibility lands immediately without waiting for the larger `verification-integrity` change; `verification-integrity` remains compatible and untouched. Overlap with `simple-revision-no-extra-stop`: `count-one-findings-round-per-routed-retu-20261214` stays in `simple-revision-no-extra-stop` and is excluded here.
- `code-design-and-test-separation-standard` adds one requirement to `review` ("Code and tests follow the code-design and test-separation standard") because its THEN governs what plan and delivery reviews check (rule `capabilities` test 3), matching where `small-tests-by-default` placed test-cost checks.
- `kit-logic-testable-in-memory` remains under `review` with no requirement changes and now depends on `code-design-and-test-separation-standard` so seam extraction follows the new standard.

## Why these items
- `all-failing-tests-visible` is a small, zero-refactoring convergence fix that can be accepted alone immediately and benefits every change after it.
- `code-design-and-test-separation-standard` is a small, standalone standard-and-review-rule change that applies to govkit and all hosted projects and sets the bar before refactoring starts.
- `kit-logic-testable-in-memory` is the substantive seam-by-seam refactoring and test-speedup item; keeping it separate from the standard and the quick visibility fix lets each be delivered and accepted cleanly.
- `starts-show-only-what-is-needed` is already `wanted` and `ready` and needs no edit.

## What comes next
1. Start `all-failing-tests-visible` immediately (zero dependencies, fixes multi-round check convergence).
2. Next: `starts-show-only-what-is-needed` (already ready; biggest immediate token-usage cut).
3. Then: `code-design-and-test-separation-standard` (sets enforceable code/test separation rules).
4. Then: `kit-logic-testable-in-memory` (depends on `code-design-and-test-separation-standard`; refactors duplicated seams and cuts test suite runtime).
5. Later: `verification-integrity` and a model-selection cost-tuning item.
The owner prioritized fixing failing-test visibility ASAP, cutting usage without degrading governance, and establishing clean code/test separation before refactoring.

## Follow-ups read
- `review`:
  - Taken up by `all-failing-tests-visible`: `show-all-failing-test-names-in-the-mecha-20261214` (includes merged `release-when-the-kit-s-check-fails-name-20261208`).
  - Taken up by `code-design-and-test-separation-standard`: `code-test-separation-principles-and-temp-20261214` (alongside `new capability` follow-ups `a-code-design-standard-ownership-of-stat-20261207` and `record-refactoring-and-code-design-princ-20261214`).
  - Left open (different scope): `start-independent-delivery-review-only-w-20261214` (belongs with `verification-integrity`), `the-correction-evidence-guard-red-for-du-20261213`, `avoid-crediting-unrelated-test-count-cha-20261212`, `a-change-that-the-plan-says-must-merge-a-20261208`, `for-simple-work-of-a-few-lines-with-a-co-20261207`.
  - Offered follow-up `project-check-ran-493-9-s-against-the-36-20261214` belongs to in-progress `simple-revision-no-extra-stop`; left for that change's acceptance.
- `distribution`:
  - `release-when-the-kit-s-check-fails-name-20261208` is already merged into `show-all-failing-test-names-in-the-mecha-20261214` (taken up by `all-failing-tests-visible`).
  - All other 16 open `distribution` follow-ups (move-helper, govkit.yaml keys, Windows approval, audit paths, update-all) are unrelated to check failure visibility and left open.
- `sessions`:
  - Taken up by `all-failing-tests-visible`: `the-normal-delivery-review-start-should-20261214`.
  - All other 12 open `sessions` follow-ups (check-lock `Atomics.wait`, independent intake, Paseo workspace/heartbeat/launcher issues) are unrelated and left open.
- `new capability` (adjacent follow-ups checked):
  - Taken up by `all-failing-tests-visible`: `relax-the-exact-prose-regex-pin-in-tests-20261214`.
  - Taken up by `kit-logic-testable-in-memory`: `the-close-after-a-filing-exists-in-three-20261214`, `the-sentence-that-says-a-check-is-reused-20261214`.

---

entry: 73
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-14
session: 56692bf1-5ca7-42f0-b138-62f3b1989c37
authority: yes
base: c278574b0
summary: Approved including populate-code-onto-and-inputs-on-reused-20261214 in all-failing-tests-visible
concerns: all-failing-tests-visible (review, distribution, sessions)
checked: 2026-12-14T18:00:19.365Z
recorded: 2026-12-14T18:00:26.202Z

## Approved
- item all-failing-tests-visible

## Shown to the owner
### Item 1 of 1: Show every failing test across delivery, merge, and release checks

- Capability: review (existing), distribution (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- review: makes every failing test visible in one mechanical check run instead of hiding earlier failures behind tail truncation.
- distribution: gives release checks the same full failing-test visibility as delivery and merge checks.
- sessions: shows when a background delivery check will next be read at the normal delivery-review entry point.
- Objective: Cost and Owner's time: stops multi-round convergence loops caused by hidden test failures and stale prose test pins.

**Why**

When a project or release check fails, the kit prints only the tail of the log, hiding earlier failures and forcing multiple seven-minute full-suite rounds to discover them one by one. Normal delivery-review starts also omit when the background check will next be read.

**What changes**

- Delivery, merge, and release checks report every failing test name with its file and first diagnostic lines across both supported test output formats, rather than truncating to the tail of the log.
- Incomplete, truncated, or unrecognised check output is explicitly flagged instead of presented as a complete failure list.
- Starting a delivery review prints when the background check will next be read, matching the explicit check-status command.
- The stale exact-prose regex test pin left from trimming record templates is relaxed to check structure instead of wording.
- Reusing a passed background delivery check populates `code`, `onto`, and `inputs` from the published check so `route delivery-review passed` does not refuse.

**You will see**

- A failing delivery, merge, or release check with multiple failures across several files listing every failing test name and diagnostic in one run.
- Starting a delivery review while a background check is running showing when the next check read is scheduled.
- The project test suite passing with the relaxed template-record structure test.
- Reusing a passed background delivery check populating `code`, `onto`, and `inputs` without refusing delivery-review pass.

**Not included**

- The remaining verification-integrity blind spots (proof-expectation parsing, cumulative correction reuse, review overlap, and real-topology live trials), which stay in `verification-integrity`.
- Execution-findings round counting, which is already being fixed in `simple-revision-no-extra-stop`.
- Refactoring test suites to run in memory, which stays in `kit-logic-testable-in-memory`.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

Offered, waiting for your word:

1. project-check-ran-493-9-s-against-the-36-20261214 · for review · Project check ran 493.9 s against the 360 s expected time
2. populate-code-onto-and-inputs-on-reused-20261214 · for review · Populate code, onto, and inputs on reused background delivery checks in deliver.mjs

What I propose for the others:

- populate-code-onto-and-inputs-on-reused-20261214: taken up by all-failing-tests-visible on the owner's yes.

### If you say yes

- The wanted item is recorded: item 1, Show every failing test across delivery, merge, and release checks (all-failing-tests-visible).

Recommended next step: Complete all-failing-tests-visible (already built and verified on passing run 0003-f2e165d2).
## Actions that need a yes
none known

## What it serves
review, distribution, sessions: show all failing tests, print normal-start wake time, relax one prose pin, and populate code/onto on reused passed background checks.

## What comes next
Complete all-failing-tests-visible (already built and verified on passing run 0003-f2e165d2).

## Follow-ups read
- populate-code-onto-and-inputs-on-reused-20261214: taken up by all-failing-tests-visible on the owner's yes.

---

entry: 74
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-14
session: 56692bf1-5ca7-42f0-b138-62f3b1989c37
authority: yes
base: b78335112
summary: Approve standalone simple-path item reuse-passing-project-check
concerns: reuse-passing-project-check (review, sessions)
checked: 2026-12-14T18:26:10.096Z
recorded: 2026-12-14T18:27:18.282Z

## Approved
- item reuse-passing-project-check

## Shown to the owner
### Ratings for what starts now

- Risk: low: Reversible on its branch, preserves all check-authenticity and ownership guards, and any regression is caught immediately by tests.
- Openness: low: Three bounded defect fixes with clear expected behavior under existing review R4 and sessions R12.
- Reach: middle: Touches shared delivery-review, completion, and verification-run modules used by every change.

### Item 1 of 1: Reuse passing project checks across re-checks, record updates, and merges

- Capability: review (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- review: enforces that the project check runs once for unchanged code across in-context re-checks, ledger-only planning updates, and merge.
- sessions: lets a stale owned background check be safely stopped and invalidated when newer inputs or a fresh check are requested.
- Objective: Cost and Owner's time: cuts repeated seven-minute full-suite waits by 50–75% on every change immediately.

**Why**

A small change currently runs the seven-minute full test suite multiple times unnecessarily: a short re-check omits the mechanical check so merge re-runs the whole suite, a ledger-only planning commit invalidates the project check key, and a stale active background run cannot be cancelled when new commits land.

**What changes**

- An in-context delivery re-check preserves the passing mechanical check in the ledger so completion and merge reuse it instead of re-running the full project check on unchanged code.
- A ledger-only planning commit that does not change the code, plan content, settings, or default branch reuses the existing passing project check instead of invalidating it.
- When a background delivery check is running on stale inputs (or a fresh check is explicitly requested), an owned live run is safely stopped, marked invalidated, and replaced by the new run; unowned or uncertain runs stay blocked.

**Why this is the least that does it**

Fixing all three reuse breaks together eliminates the 2–5× redundant full-suite runs on every change without waiting for the larger verification-integrity overhaul or rewriting the test suite.

**You will see**

- Completing a change after an in-context delivery re-check merges immediately without re-running the seven-minute project check.
- Updating only a plan's ledger or item records reuses the passing project check on the next delivery review.
- Requesting a delivery check after a new commit (or with `--fresh`) stops a stale owned background run and starts the new check immediately.

**Not included**

- Refactoring the test suite to run in memory (stays in `kit-logic-testable-in-memory` after `code-design-and-test-separation-standard`).
- Independent re-review policy, seam-test standards, and live trials (stay in `verification-integrity`).
- Automatic in-place execution and scoped owner waivers (stay in `automatic-in-place`).

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

Offered, waiting for your word:

1. project-check-ran-493-9-s-against-the-36-20261214 · for review · Project check ran 493.9 s against the 360 s expected time
2. populate-code-onto-and-inputs-on-reused-20261214 · for review · Populate code, onto, and inputs on reused background delivery checks in deliver.mjs
3. allow-govkit-to-recover-or-clear-a-deliv-20261214 · for review · Allow govkit to recover or clear a delivery check orphaned by a server restart

What I propose for the others:

- the-background-capable-path-treats-a-ter-20261214: left open (foreground-to-background adoption is separate from stale active-run cancellation).
- allow-govkit-to-recover-or-clear-a-deliv-20261214: left offered (orphaned uncertain run recovery stays separate; uncertain/unowned runs remain blocked).

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Reuse passing project checks across re-checks, record updates, and merges (reuse-passing-project-check).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Plan and build `reuse-passing-project-check` immediately (depends on nothing); then proceed to `code-design-and-test-separation-standard` -> `kit-logic-testable-in-memory`.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
After `all-failing-tests-visible` ran five 7-minute full-suite checks, the owner asked for the highest-leverage mitigation and chose a standalone item for check reuse and stale-run cancellation rather than folding it into `verification-integrity`.

## Research relied on
Research report 1 (`research-20261214182247`): traced all three redundant re-runs in `all-failing-tests-visible` to `recheckText`/`passOfEntries` (short re-check omitting mechanical check), `writtenPlan` in `projectInputs.base` (ledger-only `plan written` commits moving the base), and `initiateCheck`/`verification-run.mjs` (no cancel/invalidate path for stale owned active runs).

## Capabilities and overlaps
Touches `review` and `sessions` with no requirement changes. Disjoint from `verification-integrity` (which covers independent re-review rules, seam-test standards, and slow test trimming) and `simple-revision-no-extra-stop`.

## Why these items
One small, bounded simple-path item delivers immediate 50–75% wait-time relief on every subsequent change, including `verification-integrity` and `code-design-and-test-separation-standard`.

## What comes next
Plan and build `reuse-passing-project-check` immediately (depends on nothing); then proceed to `code-design-and-test-separation-standard` -> `kit-logic-testable-in-memory`.

## Follow-ups read
- `the-background-capable-path-treats-a-ter-20261214`: left open (foreground-to-background adoption is separate from stale active-run cancellation).
- `allow-govkit-to-recover-or-clear-a-deliv-20261214`: left offered (orphaned uncertain run recovery stays separate; uncertain/unowned runs remain blocked).

---

entry: 75
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-14
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: yes
base: f79edbb25
summary: Refresh unchanged wanted item research-completeness against current main (f79edbb25) after mechanical-execution-loop updated sessions R2.
concerns: research-completeness (research, sessions, review)
checked: 2026-12-14T19:46:53.793Z
recorded: 2026-12-14T19:47:00.839Z

## Approved
- item research-completeness

## Shown to the owner
### Ratings for what starts now

- Risk: high: A bug in research completeness checks could allow incomplete or budget-stopped research to silently back intent or plan decisions.
- Openness: middle: The item fixes completeness gates and resumable research on the shared loop engine, while leaving design choices in checkpointing, evidence appraisal, and recovery.
- Reach: high: Connects research records, loop.mjs, hand-over/sessions, planning gates, and review.

### Item 1 of 1: Research must be complete before decisions rely on it

- Capability: research (existing), sessions (existing), review (existing)
- Depends on: mechanical-execution-loop

**Contributes to**

- research: Decisions rest on complete, checked evidence and unfinished investigations resume at the gaps.
- sessions: Time estimates monitor progress without ending research.
- review: Reviewers receive the right research for the work they judge.
- Objective: Outcome and cost improve when omissions cannot silently shape decisions and completed checks are not repeated.

**Why**

A worker can skip checks or stop at a time limit and still submit an apparently complete answer. Reviewers can miss the evidence, and a replacement worker can repeat finished work.

**What changes**

- For each decision the planner sets out the questions, sources, evidence needed and what counts as done, splitting large investigations into separately checkable pieces.
- The kit rejects detectable omissions and mismatches. The planner must judge whether the evidence supports the decision before recommending it, even on short paths.
- Research has no arbitrary deadline. Estimates guide monitoring only; a real obstacle needs evidence of what failed and what would unblock it.
- Progress survives interruption or restart. Only gaps and invalidated evidence go back for work, not checks already verified.
- Plan and delivery reviewers get all relevant research, including corrections and task evidence, linked to the decision it supports. The same code that coordinates execution assigns research checks, validates returns and recovers gaps without waking the planner for routine work.

**You will see**

- A plausible answer that skips a required check stops approval and names the gap.
- A worker making progress continues past the estimate; after interruption the next worker receives the evidence and only outstanding checks.
- A reviewer can trace every relevant conclusion, even when citations span several bullets.

**Not included**

- Changing model selection, general worker policy, test time limits or who reviews.
- Requiring fresh research where existing evidence settles the decision, or widening outside research beyond what the risk and choices warrant.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- Unchanged from the previously approved research-completeness item; no new follow-ups were taken up or dropped in this refresh.

Planner: when you say yes, it starts on the strong-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness middle, reach high (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Research must be complete before decisions rely on it (research-completeness).

Recommended next step: Continue Phase 2 planning for `research-completeness` in its existing workspace (`research-completeness`) once the owner approves this unchanged item refresh. Its dependency `mechanical-execution-loop` is already delivered (`f79edbb25`).

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked to start planning `research-completeness` and said Yes to preparing the unchanged item refresh for approval after `mechanical-execution-loop` (`f79edbb25`) updated `sessions` R2 and marked `research-completeness` stale against base `47cfcb765`. No scope, requirements, or scenarios of `research-completeness` were changed.

## Research relied on
- `#218`: Confirmed `research-completeness` is blocked as `item-stale` only because `mechanical-execution-loop` (`f79edbb25`) updated `sessions` R2, which already matches the item's proposed R2 except for the item's research timing scenario.

## Capabilities and overlaps
- Existing capabilities only (`research`, `sessions`, `review`), unchanged from the previously approved `research-completeness` item.
- Overlap with `mechanical-execution-loop`: already merged at `f79edbb25`; `research-completeness` builds on its shared loop engine without altering execution policy.

## Why these items
One existing wanted item (`research-completeness`), refreshed unchanged against current `main` (`f79edbb25`) so its active planner (`planning · research-completeness`) can proceed with Phase 2 plan drafting.

## What comes next
Continue Phase 2 planning for `research-completeness` in its existing workspace (`research-completeness`) once the owner approves this unchanged item refresh. Its dependency `mechanical-execution-loop` is already delivered (`f79edbb25`).

## Follow-ups read
Unchanged from the previously approved `research-completeness` item; no new follow-ups were taken up or dropped in this refresh.

---

entry: 76
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-15
session: 573f846f-b505-4fee-b14a-a44e658cc890
authority: Appprve
base: 39cbb7066
summary: Approved three ordered items for the complete govkit codebase and test refactor (govkit-pure-cores, fast-test-suite-under-2m, hosted-project-refactor-process) and starting govkit-pure-cores first.
concerns: govkit-pure-cores (review); fast-test-suite-under-2m (review); hosted-project-refactor-process (planning)
checked: 2026-12-15T00:22:02.123Z
recorded: 2026-12-15T00:22:24.634Z

## Approved
- item govkit-pure-cores
- item fast-test-suite-under-2m
- item hosted-project-refactor-process

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Splits core govkit library modules into zero-I/O pure cores and thin I/O shells while preserving exact behaviour.
- Openness: middle: Target modules and mechanical guards are clear; exact pure-core module boundaries and ratchet thresholds require repository research.
- Reach: high: Touches core library modules across govkit/bin/lib/ and adds structural checks to the project check lane.

### Item 1 of 3: Split kit logic into zero-I/O pure cores with mechanical guards

- Capability: review (existing)
- Depends on: nothing

**Contributes to**

- review: Makes the kit's own code follow `code-design.md` with single-owner pure cores and fast mechanical structural checks in the check lane.
- Objective: Keeps govkit reliable, maintainable, and fast to change as the kit grows.

**Why**

The kit's main library modules remain overgrown mixed files where pure decisions sit alongside git, filesystem, and subprocess calls, so nothing mechanically stops I/O from creeping back into decision logic.

**What changes**

- All pure decision and text-composition logic across the kit's library modules lives in dedicated zero-I/O core modules, separate from thin git, filesystem, and subprocess shells.
- Overgrown mixed library modules shrink substantially as pure logic moves into their dedicated cores.
- Fast structural tests in the project check lane mechanically enforce zero I/O imports in pure cores, ban cross-test imports, and ratchet file-size limits.
- Kit behaviour, outputs, and requirements remain completely unchanged.

**You will see**

- Pure core modules have zero filesystem, git, or subprocess imports, enforced automatically by the project check.
- The overgrown mixed library files are visibly smaller, and the full project check passes with identical kit behaviour.

**Not included**

- Converting the remaining 41 test files or adding template-repo snapshot copying to get the suite under two minutes (`fast-test-suite-under-2m`).
- Packaging the refactoring workflow for hosted projects (`hosted-project-refactor-process`).

### Item 2 of 3: Hyper-optimize the govkit test suite toward under one minute

- Capability: review (existing)
- Depends on: item 1

**Contributes to**

- review: Keeps the project check fast enough for rapid feedback and low verification cost as the kit grows.
- Objective: Keeps govkit's own development loop fast and reliable without weakening test coverage.

**Why**

The full project check still takes over five minutes (329.9 s) because 41 test files remain untouched and retained real-git tests rebuild scratch repositories and full workflows from scratch on every test.

**What changes**

- Remaining pure-decision tests across all test files run in memory directly against the kit's pure cores.
- Real-git lifecycle tests copy cached template repository states instead of re-running scratch repository and workflow initialization from scratch per test.
- The full project check is hyper-optimized toward under one minute (60 s) if attainable, with zero behaviour or coverage loss.

**You will see**

- Running the full project check completes in under 60 seconds if attainable (as fast as possible without losing coverage), with all tests passing.

**Not included**

- Splitting library modules into zero-I/O pure cores (`govkit-pure-cores`).
- Packaging the refactoring workflow for hosted projects (`hosted-project-refactor-process`).

### Item 3 of 3: Repeatable standards-alignment refactoring process for hosted projects

- Capability: planning (existing)
- Depends on: item 1, item 2

**Contributes to**

- planning: Gives hosted projects a standard, repeatable way to identify hotspots, plan behaviour-preserving refactors, and measure results.
- Objective: Makes govkit's code-design and testing standards actionable across every hosted project.

**Why**

Hosted projects have no repeatable govkit process for auditing non-compliant code and tests against `code-design.md`, `testing.md`, and `test-operations.md` and refactoring them safely and systematically.

**What changes**

- Govkit provides a repeatable agent process for hosted projects to audit existing code and test surfaces using language-agnostic mechanical hotspot indicators (file size, commit frequency, diff churn, I/O mixing, and test timing).
- The process guides ranking refactoring candidates, planning single-owner pure-core seams, executing behaviour-preserving refactors, and verifying identical behaviour and measured test-time improvement.

**You will see**

- A hosted project can invoke the refactoring process to produce a mechanical hotspot ranking and a governed, behaviour-preserving refactor plan aligned with the kit's standards.

**Not included**

- Refactoring govkit's own codebase (`govkit-pure-cores`) or test suite (`fast-test-suite-under-2m`).
- Automatically modifying hosted projects' codebases without owner approval.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- extract-dedicated-zero-i-o-core-mjs-modu-20261214: taken up by govkit-pure-cores
- dedicated-zero-i-o-core-mjs-modules-with-20261214: taken up by govkit-pure-cores
- consider-dedicated-zero-i-o-core-mjs-mod-20261214: taken up by govkit-pure-cores
- project-check-ran-493-9-s-against-the-36-20261214: taken up by fast-test-suite-under-2m
- file-the-hosted-project-follow-up-alread-20261214: taken up by hosted-project-refactor-process

Planner: when you say yes, it starts on the strong-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness middle, reach high (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, Split kit logic into zero-I/O pure cores with mechanical guards (govkit-pure-cores); item 2, Hyper-optimize the govkit test suite toward under one minute (fast-test-suite-under-2m); item 3, Repeatable standards-alignment refactoring process for hosted projects (hosted-project-refactor-process).

Recommended next step: Start planning `govkit-pure-cores` immediately (no dependencies), followed by `fast-test-suite-under-2m` and then `hosted-project-refactor-process`.

How item 1 goes, the one to begin on: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none

## How it was worked out
- Owner requested: "I want to do a complete refactor of the codebase and tests" after accepting `kit-logic-testable-in-memory` (329.9 s wall time) and noting that ~2 minutes was expected.
- Proposed dividing the complete refactor into three ordered, independently acceptable items: `govkit-pure-cores`, `fast-test-suite-under-2m`, and `hosted-project-refactor-process`.
- Owner confirmed: "Save these items and start pure cores".

## Research relied on
none needed: the division builds directly on the measured baseline and findings from `kit-logic-testable-in-memory` (`39cbb7066`) and research `#294`; detailed module-by-module research for `govkit-pure-cores` will run in Phase 2.

## Capabilities and overlaps
- `govkit-pure-cores` and `fast-test-suite-under-2m` belong in `review` (no requirement changes; code and test restructuring with identical behaviour).
- `hosted-project-refactor-process` belongs in `planning` (adds a repeatable standards-alignment refactoring process requirement for hosted projects).
- Overlaps with open follow-ups are taken up by the corresponding items; no overlap with open plans.

## Why these items
- `govkit-pure-cores` delivers durable zero-I/O pure cores and mechanical structural guards, shrinking overgrown modules.
- `fast-test-suite-under-2m` delivers a sub-2-minute full test suite by sweeping remaining pure tests and caching template repositories.
- `hosted-project-refactor-process` packages the proven methodology for all hosted projects once validated end-to-end on govkit.
- Splitting into three items keeps each change bounded, reviewable, and independently acceptable instead of a single big-bang branch.

## What comes next
Start planning `govkit-pure-cores` immediately (no dependencies), followed by `fast-test-suite-under-2m` and then `hosted-project-refactor-process`.

## Follow-ups read
- `extract-dedicated-zero-i-o-core-mjs-modu-20261214`: taken up by `govkit-pure-cores`
- `dedicated-zero-i-o-core-mjs-modules-with-20261214`: taken up by `govkit-pure-cores`
- `consider-dedicated-zero-i-o-core-mjs-mod-20261214`: taken up by `govkit-pure-cores`
- `project-check-ran-493-9-s-against-the-36-20261214`: taken up by `fast-test-suite-under-2m`
- `file-the-hosted-project-follow-up-alread-20261214`: taken up by `hosted-project-refactor-process`

---

entry: 77
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-15
session: 845bf8ae-a35e-4552-8dcb-85586dbb026b
authority: Yes
base: 3445e4a04
summary: Four behaviour-preserving refactoring items for govkit codebase and tests, starting with untangle-bin-lib-cycles
concerns: untangle-bin-lib-cycles (review); split-oversized-bin-modules (review); deduplicate-test-helpers (review); split-oversized-test-files (review)
checked: 2026-12-15T13:54:03.001Z
recorded: 2026-12-15T13:56:44.052Z

## Approved
- item untangle-bin-lib-cycles
- item split-oversized-bin-modules
- item deduplicate-test-helpers
- item split-oversized-test-files

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Touches core library import graphs across git-store, action, hand, deliver, complete, and loop where ESM initialization or re-export regressions could affect CLI commands, though behaviour is preserved and covered by tests.
- Openness: low: Clear mechanical target: zero circular imports in govkit/bin/lib/ and a structural acyclicity guard, following code-design and refactoring standards.
- Reach: middle: Spans roughly a dozen library modules and the boundary test file within govkit, with no requirement or external contract changes.

### Item 1 of 4: Break circular imports across govkit library modules and guard acyclicity

- Capability: review (existing)
- Depends on: nothing

**Contributes to**

- review: Enforces the code-design standard's one-way import invariant mechanically in the project's structural checks.
- Objective: Self-improvement — leaves the kit's codebase cleaner, safer to change, and mechanically guarded against regressions.

**Why**

Circular imports across the kit's library modules tie low-level storage to high-level commands and make routine edits risky. Nothing in the test suite currently stops new import cycles from being added.

**What changes**

- Every library module imports only lower-layer modules, with zero circular dependency chains.
- Shared read-only plan-state queries and duplicated draft-file patterns live in single lower-layer owners instead of being re-exported through top-level orchestrators.
- A fast structural test fails automatically if any new circular import is introduced in the library.
- Existing CLI behaviour and governance rules remain unchanged.

**You will see**

- The structural boundary test suite passes with a new one-way import acyclicity check covering all library modules.
- The full govkit test suite passes with no behaviour changes.

**Not included**

- Splitting large single-file orchestrators into smaller modules (handled in `split-oversized-bin-modules`).
- Deduplicating or splitting test files (handled in `deduplicate-test-helpers` and `split-oversized-test-files`).

### Item 2 of 4: Deduplicate govkit test stubs, repository fixtures, and shared helpers

- Capability: review (existing)
- Depends on: item 1

**Contributes to**

- review: Aligns the test suite with the code-design and testing standards' single-owner and copied-repository rules.
- Objective: Cost and Self-improvement — reduces test maintenance overhead and avoids redundant repository initialization.

**Why**

Fake CLI and HTTP stubs, git repository setup helpers, and refusal assertions are reimplemented across many test files instead of sharing one owner. Updating a contract or fixture requires lockstep edits in multiple places.

**What changes**

- One shared test helper owns the fake host CLI and local HTTP stub used across launcher, hand-over, and usage tests.
- Tests that need a standard scratch repository reuse the shared cached repository and refusal helpers instead of reimplementing git setup locally.
- Overlapping draft-filling and stage-setup helpers are consolidated with clear, non-conflicting behaviour.
- Unused helper exports and legacy batch-named test files are cleaned up.

**You will see**

- Only one shared implementation exists for the fake host CLI stub, HTTP stub, and standard scratch-repo helpers.
- The full govkit test suite passes with unchanged test coverage.

**Not included**

- Splitting oversized test files into smaller files (handled in `split-oversized-test-files`).
- Redesigning fast and slow test lanes (remains a separate follow-up).

### Item 3 of 4: Split oversized govkit library modules along clear responsibility boundaries

- Capability: review (existing)
- Depends on: item 1

**Contributes to**

- review: Aligns overgrown library modules with the code-design standard's single-owner and thin-shell rules.
- Objective: Cost and Self-improvement — makes future changes cheaper to plan, implement, and review in isolation.

**Why**

Several core library modules exceed 900 to 2,200 lines and mix unrelated concerns such as CLI orchestration, worker and planner lifecycles, background check execution, and pure parsing. This makes changes slow to navigate and hard to review safely.

**What changes**

- Top-level route handling and CLI helpers are separated into focused, single-purpose modules.
- Worker hand-over lifecycle, loop evidence helpers, and planner session management live in separate modules with clear boundaries.
- Read-only delivery readiness queries are separated from detached background-check execution and wakeup management.
- Pure requirements, item, plan, and owner-ask logic are split into domain-focused pure modules.

**You will see**

- No library module bundles unrelated lifecycle or routing concerns, and ratcheted file-size limits are lowered accordingly.
- The full govkit test suite and structural boundary checks pass with unchanged behaviour.

**Not included**

- Changing any CLI flags, output formats, or governance rules.
- Restructuring the test suite (handled in `deduplicate-test-helpers` and `split-oversized-test-files`).

### Item 4 of 4: Split oversized govkit test files into focused unit and integration suites

- Capability: review (existing)
- Depends on: item 2

**Contributes to**

- review: Aligns test files with the testing standard's test-separation and copied-starting-state rules.
- Objective: Cost and Owner's time — reduces full test suite wall-clock time as much as possible while keeping coverage easy to locate.

**Why**

Seven test files exceed 850 lines and mix fast pure unit tests with heavy git-repository integration tests, slowing targeted runs and creating tail bottlenecks in parallel execution. Several integration suites also rebuild repeated starting states per test instead of copying cached stages.

**What changes**

- Full test suite wall-clock time is reduced as much as possible through parallel-friendly file splits, cached starting states, and replacing redundant slow integration tests with fast pure-unit tests.
- Pure in-memory unit tests are separated from git-repository integration tests across the seven largest test files.
- Large multi-feature integration suites are split by domain so each file stays focused and avoids parallel tail bottlenecks.
- Integration tests that repeatedly build the same starting state reuse cached stage copies.
- Total test coverage is preserved with no behaviour changes.

**You will see**

- Measured full test suite wall-clock time is substantially lower than the pre-refactor baseline, with no oversized mixed-concern test file remaining.
- Pure unit tests run independently without git setup, and the full govkit test suite passes with preserved coverage.

**Not included**

- Fast/slow test lane split and path-based test selection (remains a separate follow-up).
- Changes to production library code.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- add-a-one-way-import-acyclicity-structur-20261215: taken up by untangle-bin-lib-cycles.
- consolidate-the-draft-file-regex-current-20261215 and duplicate the-draft-file-filename-regex-is-defined-20261215: taken up by untangle-bin-lib-cycles.
- the-simple-work-cases-in-complete-merge-20261209: taken up by split-oversized-test-files.
- design-a-fast-slow-test-lane-split-and-p-20261215: left open as a separate follow-up after these refactoring items land.
- Remaining open follow-ups in review are unrelated to this refactoring set and left open.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, Break circular imports across govkit library modules and guard acyclicity (untangle-bin-lib-cycles); item 2, Deduplicate govkit test stubs, repository fixtures, and shared helpers (deduplicate-test-helpers); item 3, Split oversized govkit library modules along clear responsibility boundaries (split-oversized-bin-modules); item 4, Split oversized govkit test files into focused unit and integration suites (split-oversized-test-files).

Recommended next step: Start `untangle-bin-lib-cycles` first (no dependencies, highest structural leverage, unblocks both `split-oversized-bin-modules` and `deduplicate-test-helpers`). Then `split-oversized-bin-modules` and `deduplicate-test-helpers` can run in either order, followed by `split-oversized-test-files`.

How item 1 goes, the one to begin on: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked to refactor this project ("Govkit codebase and or tests"). After a read-only audit of `govkit/bin/` and `tests/`, the owner chose to take on all identified refactoring areas. We agreed on a 4-item callee-first sequence under `review` (no new capability, strictly behaviour-preserving), starting with `untangle-bin-lib-cycles`.

## Research relied on
none needed: Phase 1 scope and item boundaries were settled directly from the read-only audit of `govkit/bin/` and `tests/`, `govkit standard refactoring`, and open follow-ups; detailed seam inventories will be done in Phase 2 research for each item.

## Capabilities and overlaps
All four items belong under `review` (aligning existing code and tests with `review` R10 and R11 and enforcing `code-design.md` Rule 5) with no requirement changes. No overlap with the open plan `research-completeness` (which has no files yet) or other ready wanted items.

## Why these items
Each item is a standalone behaviour-preserving outcome the owner would accept alone: (1) `untangle-bin-lib-cycles` removes all library import cycles and locks in an acyclicity guard; (2) `split-oversized-bin-modules` decomposes the four largest library modules once cycles are gone; (3) `deduplicate-test-helpers` unifies duplicated test stubs and fixtures before splitting test files; (4) `split-oversized-test-files` separates pure unit tests from heavy git integration tests and adds missing stage caching. Combining them would create an oversized diff mixing production and test restructuring.

## What comes next
Start `untangle-bin-lib-cycles` first (no dependencies, highest structural leverage, unblocks both `split-oversized-bin-modules` and `deduplicate-test-helpers`). Then `split-oversized-bin-modules` and `deduplicate-test-helpers` can run in either order, followed by `split-oversized-test-files`.

## Follow-ups read
- `add-a-one-way-import-acyclicity-structur-20261215`: taken up by `untangle-bin-lib-cycles`.
- `consolidate-the-draft-file-regex-current-20261215` and duplicate `the-draft-file-filename-regex-is-defined-20261215`: taken up by `untangle-bin-lib-cycles`.
- `the-simple-work-cases-in-complete-merge-20261209`: taken up by `split-oversized-test-files`.
- `design-a-fast-slow-test-lane-split-and-p-20261215`: left open as a separate follow-up after these refactoring items land.
- Remaining open follow-ups in `review` are unrelated to this refactoring set and left open.

---

entry: 78
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-15
session: 4f01422b-d379-4812-bdd3-a5bb6cabf221
authority: yes
base: f27dde47b
summary: Intent for unified-execution-loop and dependency update on research-completeness
concerns: unified-execution-loop (execution, planning, sessions); research-completeness (research, sessions, review)
checked: 2026-12-15T15:39:18.894Z
recorded: 2026-12-15T15:43:59.368Z

## Approved
- item unified-execution-loop
- item research-completeness

## Shown to the owner
### Ratings for what starts now

- Risk: high: Changes core execution loop orchestration, task contract validation, hand assignment pinning, and three capability requirements; a defect could break worker dispatch, write-boundary enforcement, or recovery across all governed changes.
- Openness: middle: Target direction (one loop, orthogonal parameters, cold retries, independently verifiable slicing) is clear, while exact verification-mode checks, profile retry ceilings, and legacy plan compatibility details are settled in Phase 2.
- Reach: high: Touches plan, action, hand, loop, and deliver modules, kit standards (testing, refactoring), plan template, execute card, and three capabilities (execution, planning, sessions).

### Item 1 of 2: Run all worker tasks through one loop as verifiable units

- Capability: execution (existing), planning (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- execution: Every worker task runs serially through one code-owned loop with uniform isolation, write-boundary enforcement, and code-run verification.
- planning: Tasks are sliced as independently verifiable units parameterized by profile, scope, and verification mode rather than a binary mechanical-eligibility switch.
- sessions: The execution loop runs as a visible background task for all worker tasks and wakes the planner only at `Where: here` tasks, blockers, or completion.
- Objective: Outcome, cost, and owner's time improve when preventable regressions are caught at every task boundary without waking the planner for routine hand-offs.

**Why**

Today only `cheap-executor` tasks marked mechanically eligible use the execution loop; every other worker task loses pre-launch snapshots, write-boundary checks, and code-run proof verification, and wakes the planner between tasks. Meanwhile, splitting tests, contract callers, or limit updates into separate tasks produces units that cannot pass proof on their own.

**What changes**

- One serial, code-owned execution loop dispatches every worker task (`Where: a worker`) as an isolated single-task unit, replacing the split between mechanical loop tasks and batched ordinary worker hands.
- Each task is parameterized by three orthogonal dimensions instead of `Mechanical: eligible | ineligible`: starting profile with bounded retry/escalation ceilings by profile (zero automatic retries on expensive judgment/architect tasks), uniform pre-launch snapshot and write-boundary enforcement (`Write: none` for read-only), and explicit verification mode (`command`, `structural`, or `observation`).
- Every worker task uses cold retries with a compact bounded failure-and-diff envelope when its profile and verification mode allow retries; `Where: here` tasks remain explicit loop-yield points back to the planner.
- Every task must be an independently verifiable unit whose `Write` list includes all files needed to keep the repository self-consistent and green at that task boundary (production code, direct tests, affected callers, and ratcheted limit files), using expand-and-contract slicing for high-fan-out refactors.
- Conflicting guidance in the testing and refactoring standards, plan template, and execute card is reconciled (dropping the separate-commit test-first rule in favour of red-before-green within the same task where needed, and aligning retry/dispatch wording with the unified loop).

**You will see**

- A plan with mixed-profile worker tasks (`cheap-executor`, `executor`, `normal-planner`, `strong-architect`) runs through one loop without waking the planner between worker tasks, stopping only at `Where: here` tasks, blockers, or completion.
- Every worker task return is checked against its pre-launch snapshot, pinned `Write` list, and declared verification mode before advancing.
- Tasks that change code, direct tests, contract callers, or limit files stay green at each task boundary, and `research-completeness` is ordered after this item.

**Not included**

- Adopting external orchestration stacks (such as Python/`uv`/SQLite) or weakening approvals, `delivery-review`, or independent review gates.
- In-session Paseo repair turns (`paseo send` correction loops) — deferred; v1 keeps cold retries with a bounded failure-and-diff envelope.
- A heuristic test-weakening assertion-diff flag in `deliver-check` — deferred to a follow-up to avoid language-specific false positives.
- Changing how `research-completeness` implements research evidence rules (only ordering it after this item).

### Item 2 of 2: Research must be complete before decisions rely on it

- Capability: research (existing), sessions (existing), review (existing)
- Depends on: mechanical-execution-loop, item 1

**Contributes to**

- research: Decisions rest on complete, checked evidence and unfinished investigations resume at the gaps.
- sessions: Time estimates monitor progress without ending research.
- review: Reviewers receive the right research for the work they judge.
- Objective: Outcome and cost improve when omissions cannot silently shape decisions and completed checks are not repeated.

**Why**

A worker can skip checks or stop at a time limit and still submit an apparently complete answer. Reviewers can miss the evidence, and a replacement worker can repeat finished work.

**What changes**

- For each decision the planner sets out the questions, sources, evidence needed and what counts as done, splitting large investigations into separately checkable pieces.
- The kit rejects detectable omissions and mismatches. The planner must judge whether the evidence supports the decision before recommending it, even on short paths.
- Research has no arbitrary deadline. Estimates guide monitoring only; a real obstacle needs evidence of what failed and what would unblock it.
- Progress survives interruption or restart. Only gaps and invalidated evidence go back for work, not checks already verified.
- Plan and delivery reviewers get all relevant research, including corrections and task evidence, linked to the decision it supports. The same code that coordinates execution assigns research checks, validates returns and recovers gaps without waking the planner for routine work.

**You will see**

- A plausible answer that skips a required check stops approval and names the gap.
- A worker making progress continues past the estimate; after interruption the next worker receives the evidence and only outstanding checks.
- A reviewer can trace every relevant conclusion, even when citations span several bullets.

**Not included**

- Changing model selection, general worker policy, test time limits or who reviews.
- Requiring fresh research where existing evidence settles the decision, or widening outside research beyond what the risk and choices warrant.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- Taken up by unified-execution-loop: a-handed-worker-commits-nothing-and-a-ro-20261204 (resolves worker-commits-nothing vs. separate-commit test-first conflict), decompose-multi-guard-tasks-into-smalles-20261214 (task slicing for loop execution), workers-of-one-plan-that-name-the-same-f-20261214 (serial single-task loop prevents parallel same-file clobbering).
- Left open (adjacent or separate scope): choose-the-tests-a-change-runs-from-the-20261209, a-trial-harness-script-that-makes-the-pr-20261209, the-fake-paseo-s-base-answers-have-no-ag-20261208, no-test-makes-a-workspace-s-archive-fail-20261208, an-escalation-ladder-and-an-inbox-where-20261207, a-project-s-slow-lane-runs-apart-from-th-20261206, a-later-item-on-model-selection-and-cont-20261204, regenerate-govkit-docs-what-every-record-20261209, the-reader-drops-with-nothing-said-a-lin-20261208, a-governed-plan-cannot-carry-a-folder-wr-20261214, a-loop-record-is-only-as-safe-as-every-p-20261214, workercheck-waits-a-whole-wait-budget-pe-20261214, on-retry-move-up-a-profile-tier-instead-20261214, revisit-task-model-assignment-and-use-of-20261214.
- Offered follow-ups: none.

Planner: when you say yes, it starts on the strong-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness middle, reach high (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, Run all worker tasks through one loop as verifiable units (unified-execution-loop); item 2, Research must be complete before decisions rely on it (research-completeness).

Recommended next step: Start `unified-execution-loop` next (no unmet dependencies, since `untangle-bin-lib-cycles` is already delivered in `main`), before `research-completeness` is planned or built.

How item 1 goes, the one to begin on: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner requested Phase 1 planning to unify govkit's task execution loop and enforce independently verifiable task slicing: replacing the binary `Mechanical: eligible | ineligible` gate with one serial loop for all `Where: a worker` tasks parameterized by starting profile with profile-bounded retry/escalation ceilings, uniform pre-launch snapshot and write-boundary enforcement (dropping multi-task batching), and explicit verification mode (`command`, `structural`, `observation`), while keeping `Where: here` as planner yield points and reconciling conflicting testing/refactoring/plan/execute guidance so every task is self-consistent and green at its boundary. Four parallel research workers audited recent ledgers, code seams, Paseo repair vs. cold retries and `deliver-check` heuristics, and policy/standards/follow-ups. The owner ruled out adopting SSSF's external Python/`uv`/SQLite runtime stack, weakening approvals or `delivery-review`, or starting Phase 2 before approval. Research ruled in cold retries for v1 and deferring both in-session Paseo repair and a heuristic test-weakening diff flag.

## Research relied on
- Report 1 (recent ledger audit): across 15 delivered plans, 60 tasks were `Mechanical: ineligible` and 119 delivered task returns caused purely mechanical `next`/`hand` planner wakes; delivery review repeatedly caught snapshot-incompatible proofs, project-check regressions, and unplanned edits that uniform task-return snapshots and proof execution would catch earlier.
- Report 2 (code seam audit): `untangle-bin-lib-cycles` is already delivered at base `f27dde47b` (no blocking dependency remains); mapped every `Mechanical: eligible`, `LOOP_PROFILES`, `leadingWorkerTasks`, and `hand.json.assignment` seam across `plan.mjs`, `action.mjs`, `hand.mjs`, `deliver.mjs`, `loop-core.mjs`, and `loop.mjs`, and classified what to delete vs. parameterize.
- Report 3 (repair mechanics & test-weakening guard): recommended keeping cold retries with a bounded failure-and-diff envelope for v1 (deferring Paseo in-session repair) and deferring a heuristic test-weakening diff flag in `deliver-check` to a follow-up.
- Report 4 (policy, standards & follow-ups): listed all conflicting lines across `capabilities/planning.md` (R16), `capabilities/execution.md` (R7), `capabilities/sessions.md` (R13), `govkit/standards/testing.md`, `govkit/standards/refactoring.md`, `govkit/records/plan.md`, and `govkit/cards/execute.md`; noted zero byte headroom in `govkit/text-limits.txt` and `govkit/start-limits.txt`; recommended adding `unified-execution-loop` to `research-completeness`'s dependencies.

## Capabilities and overlaps
- `execution` (R7): governs how worker tasks are dispatched, isolated, verified, and retried by deterministic code.
- `planning` (R16): governs how plans slice tasks into independently verifiable units with explicit profile, `Write`/`Read` boundaries, and verification mode.
- `sessions` (R13): governs the visible background loop and when the planning session is woken.
- Overlap with `research-completeness` (open wanted item, no plan yet): kept apart by updating `items/research-completeness.md` to depend on `unified-execution-loop` so it builds on the unified loop contract instead of the retiring mechanical-only interface.
- Overlap with `untangle-bin-lib-cycles`: already delivered in `main` at `f27dde47b`; no remaining overlap or blocker.

## Why these items
One new item (`unified-execution-loop`) is the fewest items needed: unifying the loop without fixing task slicing leaves tasks unable to pass proof on their own, and fixing slicing without unifying the loop leaves non-cheap tasks without uniform snapshots, write-boundary checks, or automated hand-off. Updating `research-completeness` only adds the ordering dependency so it does not target a retiring loop contract.

## What comes next
Start `unified-execution-loop` next (no unmet dependencies, since `untangle-bin-lib-cycles` is already delivered in `main`), before `research-completeness` is planned or built.

## Follow-ups read
- Taken up by `unified-execution-loop`: `a-handed-worker-commits-nothing-and-a-ro-20261204` (resolves worker-commits-nothing vs. separate-commit test-first conflict), `decompose-multi-guard-tasks-into-smalles-20261214` (task slicing for loop execution), `workers-of-one-plan-that-name-the-same-f-20261214` (serial single-task loop prevents parallel same-file clobbering).
- Left open (adjacent or separate scope): `choose-the-tests-a-change-runs-from-the-20261209`, `a-trial-harness-script-that-makes-the-pr-20261209`, `the-fake-paseo-s-base-answers-have-no-ag-20261208`, `no-test-makes-a-workspace-s-archive-fail-20261208`, `an-escalation-ladder-and-an-inbox-where-20261207`, `a-project-s-slow-lane-runs-apart-from-th-20261206`, `a-later-item-on-model-selection-and-cont-20261204`, `regenerate-govkit-docs-what-every-record-20261209`, `the-reader-drops-with-nothing-said-a-lin-20261208`, `a-governed-plan-cannot-carry-a-folder-wr-20261214`, `a-loop-record-is-only-as-safe-as-every-p-20261214`, `workercheck-waits-a-whole-wait-budget-pe-20261214`, `on-retry-move-up-a-profile-tier-instead-20261214`, `revisit-task-model-assignment-and-use-of-20261214`.
- Offered follow-ups: none.

---

entry: 79
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-16
session: b3e17ffe-11b6-450e-abb0-2452452ce231
authority: Yes
base: 667875bca
summary: Capture four ordered simplification items (`slim-ceremony-and-triage`, `single-change-artifact`, `mechanical-gates-and-advance`, `unified-planner-and-fast-execution`) and start with `slim-ceremony-and-triage`.
concerns: slim-ceremony-and-triage (planning, owner-approvals, review, kit-text); single-change-artifact (planning, owner-approvals, records, kit-text); mechanical-gates-and-advance (proportion, planning, completion, owner-approvals, review, kit-text); unified-planner-and-fast-execution (sessions, execution, research, kit-text)
checked: 2026-12-15T23:48:44.237Z
recorded: 2026-12-16T04:30:29.125Z

## Approved
- item slim-ceremony-and-triage
- item single-change-artifact
- item mechanical-gates-and-advance
- item unified-planner-and-fast-execution

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Relaxes Phase 1 backlog triage and slims review/ask checks (risk floor at least middle), though fully reversible and caught by tests.
- Openness: low: All five ceremony and follow-up changes are concretely specified with one obvious answer.
- Reach: middle: Touches a few interdependent kit surfaces (follow-ups, record validation, start inputs, templates, and cards) without altering the core state machine.

### Item 1 of 4: Decouple Phase 1 backlog triage and slim owner and review ceremony

- Capability: planning (existing), owner-approvals (existing), review (existing), kit-text (existing)
- Depends on: nothing

**Contributes to**

- planning: keeps Phase 1 focused on directly linked follow-ups, allows merging duplicates into taken follow-ups, and blocks empty worker follow-ups.
- owner-approvals: shortens owner asks by removing repetitive boilerplate that adds reading load without aiding decisions.
- review: switches plan and delivery reviews to exception-only records so reviewers report findings instead of repeating prose.
- kit-text: lowers template and card byte limits as boilerplate is removed.
- Objective: cuts Cost and Owner's time on every change while keeping Self-improvement backlog triage clean.

**Why**

Every change currently reads and triages unrelated open follow-ups in Phase 1, authors repetitive boilerplate in items and owner asks, and writes multi-section review essays. Worker follow-ups with empty `why` or `seen` silently file placeholders, and `govkit follow-up merge` refuses to merge duplicates into `taken` follow-ups.

**What changes**

- Phase 1 surfaces and checks only follow-ups directly linked to the request or items, leaving the rest of the open backlog for periodic triage.
- Plan and delivery reviews use an exception-only record (`Checked`, `Judgment`, `Findings`) without duplicating research reports or command-run proof prose.
- Owner asks and item templates drop `Why this is the least`, `Contributes to`, and repetitive boilerplate while keeping `Not included`, `Simpler alternatives considered` (on plans), and the Definition of Done (`You will see`, changed requirement scenarios, `owner`-confirmed observations, `### Tests`, and per-task `Verify:`/`Proof:`).
- `govkit follow-up merge` allows merging a duplicate follow-up into one already marked `taken`.
- Worker-originated follow-ups with empty `why` or `seen` are rejected rather than filed with placeholder text.

**You will see**

- Starting Phase 1 on a new request prints only directly linked follow-ups and a count of the rest, with no requirement to list unrelated open follow-ups.
- Composed owner asks omit `Contributes to` and `Why this is the least`, and plan/delivery reviews record only `Checked`, `Judgment`, and `Findings`.
- `govkit follow-up merge` succeeds when the kept follow-up is `taken`, and worker improvements without `why` or `seen` are rejected.

**Not included**

- Collapsing `item` and `plan` into `change.md` (covered by `single-change-artifact`).
- Replacing the four named paths with stateless mechanical gates (covered by `mechanical-gates-and-advance`).
- Changing planner session spawning or read limits (covered by `unified-planner-and-fast-execution`).
- Periodic strategy-triage CLI commands (`triage-digest`, batch `follow-up apply`).
- Automatic in-place selection or owner waivers (remains with `automatic-in-place`).

### Item 2 of 4: Collapse active item and plan into one progressive change artifact

- Capability: planning (existing), owner-approvals (existing), records (existing), kit-text (existing)
- Depends on: item 1

**Contributes to**

- planning: keeps active intent, plan, and delivery together in one progressive `change.md` while keeping queued ideas lightweight.
- owner-approvals: verifies approvals against independent section hashes (`# Intent`, `# Plan`, `# Delivery`) and drops hand-written essay sections from the approval record.
- records: removes duplicate authoring across `items/`, `governance-ledger.approval.md`, and `plan.md`.
- kit-text: shrinks record templates as duplicate sections are removed.
- Objective: lowers Cost and Owner's time and lays the section-hashing foundation for stateless gates.

**Why**

Active changes split intent, approval essays, and plans across separate drafts and branches, causing duplicate authoring and cross-file synchronization errors (`plan-invalid`, stale item/plan mismatches). Stateless mechanical gates need independent section hashes on a single progressive artifact.

**What changes**

- Active changes use one progressive `change.md` with `# Intent`, `# Plan`, and `# Delivery` sections instead of separate `item.<id>.md` and `plan.md` drafts; queued/unstarted ideas stay lightweight until pulled.
- Each top-level section of `change.md` is hashed independently so editing `# Plan` or `# Delivery` leaves the `# Intent` hash intact, while editing `# Intent` invalidates intent approval for a targeted re-check.
- `governance-ledger.approval.md` drops its hand-written essay sections (`How it was worked out`, `Research relied on`, `Capabilities and overlaps`, `Why these items`, `What comes next`, `Follow-ups read`), keeping only metadata, owner words, and section hashes; task `Verify:` and `Where:` fields are preserved.
- `change.md` defines an explicit above-the-line vs. below-the-line boundary: the owner is shown and approves only above-the-line content (`# Intent`: outcome, `You will see`, `Not included`, requirement deltas, ratings/projected gates, always-ask actions; `# Plan` when stopping: `Ask:` decisions, short summary, `Simpler alternatives considered`, key risks, `owner`-confirmed scenarios, always-ask actions; `# Delivery`: diff summary, proof results, `owner`-confirmed scenarios), while `Parts affected`, `Tasks`, `### Tests`/`### Documentation` tables, research citations, and unrelated follow-ups stay below the line (committed and hash-tracked for reviewers/workers, shown to the owner only on request).
- Ordering recommendations in Phase 1 are composed from item dependency data rather than a hand-written essay.

**You will see**

- Pulling an active change creates one `change.md` with `# Intent`, `# Plan`, and `# Delivery` sections instead of separate item and plan draft files.
- Editing `# Plan` does not invalidate the recorded `# Intent` hash, while editing `# Intent` triggers a targeted intent re-check naming `# Intent`.
- `governance-ledger.approval.md` records only metadata, owner words, and section hashes with no hand-written essay sections, and owner asks show only above-the-line content (keeping `Parts affected`, `Tasks`, test/doc tables, and unrelated follow-ups below the line unless requested).

**Not included**

- Replacing the four named paths with stateless mechanical gates or adding `govkit advance` (covered by `mechanical-gates-and-advance`).
- Changing planner session spawning or read limits (covered by `unified-planner-and-fast-execution`).
- Changing the testing standard's in-task red verification rule (no separate test-first commit rule exists).
- Modifying queued item `wanted-items-compatible` (kept untouched on the queue).

### Item 3 of 4: Replace four named paths with stateless mechanical gates and advance

- Capability: proportion (existing), planning (existing), completion (existing), owner-approvals (existing), review (existing), kit-text (existing)
- Depends on: item 2

**Contributes to**

- proportion: replaces the four named paths with seven stateless mechanical gates, mechanical floors, a one-way ratchet, and compact commit trailers.
- planning: replaces the 4-way projected planning card and multi-step transitions with `govkit advance <name>` and an additive-reveal planning card.
- completion: allows Gate 7 auto-merge for low-risk, localized, proof-only changes with no manual owner scenarios, waivers, or text-limit raises.
- owner-approvals: aligns owner stops with Gates 0, 2, 4, and 7.
- review: aligns plan and delivery review triggers with Gates 3 and 6 instead of named paths.
- kit-text: shrinks `planning.md` into a compact additive-reveal card under existing size limits.
- Objective: improves Outcome reliability via mechanical floors while cutting Cost and Owner's time.

**Why**

Four named paths (`in-place`, `simple`, `ask-first`, `review-first`), a 12.7 KB 4-way projected `planning.md`, and manual `record submit` + `route` transitions create path-jump bugs and heavy prompt ceremony. Pure mechanical gate functions with mechanical floors and one `govkit advance` command remove the branching while preserving verification rigor.

**What changes**

- Before locking the final gate-input schema, planning audits completed `plans/` ledgers and review findings to verify whether the three rating dimensions (`risk`, `openness`, `reach`) and their decision rules are still empirically predictive alongside mechanical observed signals, simplifying the rating dimensions if evidence warrants.
- Seven stateless mechanical gates (0. Intent, 1. Research, 2. Design Stop, 3. Plan Review, 4. Pre-Build Stop, 5. Execution, 6. Delivery Review, 7. Completion) evaluated from `change.md` section hashes and observed repository state replace the four named paths (`in-place`, `simple`, `ask-first`, `review-first`).
- Mechanical floors force isolated review whenever a change touches `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit.yaml`, or exceeds diff thresholds regardless of self-ratings; a one-way ratchet lets an agent escalate rigor post-Intent but never relax a gate without owner words.
- One transition command (`govkit advance <name>`) validates, commits, evaluates gates, auto-skips `none`/`skip` gates, dispatches reviewers or `loop.mjs`, and records compact `Govkit-Gate:` commit trailers instead of new prose templates; `record submit` is optional on the happy path.
- One compact additive-reveal planning card replaces the 4-way projected `planning.md` (Intent View before Gate 0 approval, unlocking Expanded View after Gate 0 while keeping Intent as a locked-by-default reference).
- Gate 7 auto-merges low-risk, localized, proof-only changes that have no manual owner scenarios, waivers, or kit-text limit raises (printing the diff and proof report), while keeping owner acceptance for all other changes.

**You will see**

- Planning includes an evidence-based audit of completed `plans/` ledgers and review findings validating the rating dimensions and gate decision rules before locking the gate schema.
- Running `govkit advance <name>` prints a 1-line gate trace, auto-skips unneeded gates, stops only at due owner gates (0, 2, 4, or 7), and writes `Govkit-Gate:` commit trailers.
- Touching `capabilities/`, `govkit/cards/`, `govkit/rules/`, or `govkit.yaml` always triggers isolated review at Gates 3 and 6 even with low self-ratings.
- A low-risk, localized, proof-only change with no manual scenarios or waivers auto-merges at Gate 7 and prints its diff and proof report.

**Not included**

- Keeping the initial session as active planner/executor instead of spawning a second planner, or replacing `read_limit` with a read-only budget (covered by `unified-planner-and-fast-execution`).
- Modifying or withdrawing queued item `automatic-in-place` (kept untouched on the queue).
- Periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).

### Item 4 of 4: Keep initial session as planner with fast in-context execution and research

- Capability: sessions (existing), execution (existing), research (existing), kit-text (existing)
- Depends on: item 3

**Contributes to**

- sessions: keeps the initial session as the active planner and executor on the change's worktree instead of spawning a second planner at Intent approval.
- execution: enables Gate 5 in-context execution on `Where: here` for bounded 1–3 file low-risk edits with automatic Gate 6 diff-size escalation.
- research: replaces the 3-file prose read limit with a read-only bash/file budget and adds one-command `govkit research <name> "<q>"`.
- kit-text: updates cards and static rules to match single-session ownership and one-command research.
- Objective: eliminates cold-cache wake-up overhead and cuts Cost and Owner's time on routine changes while keeping Gate 6 safety escalations intact.

**Why**

Spawning a second planner session at Intent approval creates cold-cache wake-ups and redundant context rebuilding on routine changes. Meanwhile, `read_limit: 3` is prose-only and asking a research worker requires drafting a multi-section `research.question` ledger entry first.

**What changes**

- After Gate 0 approval, the initial session stays the active planner/executor on the change's worktree/branch by default instead of spawning a second planner session; explicit hand-over (`govkit hand --unit planning`) remains available for high-reach work or session transfer.
- Gate 5 runs small, bounded, low-risk code edits (1–3 files, fast proof) in-context (building on `Where: here`), while Gate 6 automatically escalates to isolated delivery review if the actual diff exceeds the in-context threshold.
- The `read_limit: 3` rule is replaced by a read-only bash/file query budget (`rg`, `git log`, `wc -l`, bounded file reads) for planners, reserving research workers for broad cross-module audits or external sources.
- One command (`govkit research <name> "<question>" --where "<paths>"`) records the question and dispatches a research worker directly without hand-drafting `research.question.md`.

**You will see**

- Approving Gate 0 moves the current session onto the change's worktree without spawning a second planner session.
- A bounded 1–3 file low-risk edit runs in-context via Gate 5 and automatically escalates to isolated review at Gate 6 if the diff grows past the threshold.
- Running `govkit research <name> "<question>" --where "<paths>"` dispatches a research worker in one command, and planners can run read-only repo queries without hitting an arbitrary 3-file rule.

**Not included**

- Replacing the four named paths with stateless mechanical gates (covered by `mechanical-gates-and-advance`).
- External non-plan worker hand-over (`general-hand-over`) or scratch-run cleanup (`scratch-runs-leave-nothing`).
- Research completeness and review-packet citation rules (remains with `research-completeness`).
- Periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- Taken up:
- by slim-ceremony-and-triage: allow-govkit-follow-up-merge-to-merge-a-20261214 (merge into taken), reduce-information-shown-to-the-owner-at-20261214 (slim asks), the-one-ask-for-simple-work-is-long-for-20261207 (slim asks), when-an-item-changes-a-requirement-the-t-20261208 (show only new/changed scenarios), a-plan-s-scenario-table-needs-a-row-for-20261207 (drop unchanged-scenario boilerplate), omit-full-research-reports-and-duplicate-20261214 (exception-only review packets/templates).
- by single-change-artifact: a-wanted-item-is-the-first-section-of-it-20261207 (one progressive item/plan artifact).
- by mechanical-gates-and-advance: stale-texts-after-levels-the-where-here-20261207 (stale texts from the four named paths), add-a-check-mode-to-govkit-bin-text-limi-20261215 (mechanical --check exit for kit text).
- by unified-planner-and-fast-execution: for-simple-work-of-a-few-lines-with-a-co-20261207 (in-context execution for tiny work), the-limit-on-what-a-planning-session-rea-20261208 (replace read limit with read-only budget), ensure-planners-use-govkit-hand-unit-res-20261215 (one-command kit research instead of host-native subagents).
- Duplicates recommended to merge (with owner yes at this stop):
- govkit-bin-text-limits-mjs-exits-0-even-20261210 into add-a-check-mode-to-govkit-bin-text-limi-20261215.
- main-session-did-not-use-govkit-planning-20261214 into ensure-planners-use-govkit-hand-unit-res-20261215.
- Offered: none on the records branch.
- Left open:
- Completion: a-host-level-publication-setting-that-pr-20261207, a-route-done-in-place-that-is-killed-dur-20261209, completion-s-record-can-say-follow-ups-r-20261207, the-ask-to-accept-a-change-is-written-by-20261209, the-route-not-accepted-wrote-none-under-20261209, when-main-moves-while-the-project-s-chec-20261209 (all outside these 4 items).
- Execution: a-later-item-on-model-selection-and-cont-20261204, a-project-s-slow-lane-runs-apart-from-th-20261206, a-trial-harness-script-that-makes-the-pr-20261209, an-escalation-ladder-and-an-inbox-where-20261207, choose-the-tests-a-change-runs-from-the-20261209, no-test-makes-a-workspace-s-archive-fail-20261208, the-fake-paseo-s-base-answers-have-no-ag-20261208 (all outside these 4 items).
- Kit-text: count-a-removal-s-words-the-same-way-as-20261209, give-task-workers-the-kit-text-requireme-20261212, govkit-design-md-how-guidance-is-deliver-20261209-2, the-ask-on-a-kit-text-plan-counts-growth-20261209, the-kit-text-requirements-reach-the-plan-20261209, the-plan-check-could-list-every-size-lim-20261209 (all outside these 4 items).
- Owner-approvals: a-one-word-yes-is-recorded-with-a-long-a-20261207, count-how-often-a-plan-review-sends-an-a-20261207, what-the-agent-says-to-the-owner-at-the-20261207 (all outside these 4 items).
- Planning: a-change-that-adds-a-setting-cannot-use-20261208, a-follow-up-filed-from-a-project-the-lis-20261206, a-plan-has-no-command-to-add-or-revise-o-20261207, a-planning-hand-over-can-open-with-a-ver-20261207, a-test-for-the-two-10-2-items-that-have-20261208, a-way-for-a-scratch-project-to-be-given-20261207, git-apply-of-a-patch-kept-under-govkit-i-20261213, grep-downstream-test-fixtures-before-wri-20261213, show-the-wanted-items-as-one-dependency-20261205, the-messages-of-the-mark-show-the-look-i-20261208, the-planner-is-shown-for-each-file-a-tas-20261207, this-repository-s-agent-rules-list-the-k-20261209, work-whose-result-a-person-reads-or-uses-20261206 (all outside these 4 items).
- Proportion: the-rating-criteria-do-not-see-that-work-20261208, the-ratings-rule-gives-no-anchor-for-mid-20261207, this-project-s-settings-list-the-kit-s-d-20261208 (all outside these 4 items).
- Records: a-session-s-use-is-recorded-under-one-mo-20261207, govkit-trace-md-and-govkit-needs-md-are-20261207, regenerate-govkit-docs-what-every-record-20261209, small-faults-in-what-the-commands-print-20261207, the-cost-measure-gives-a-change-s-own-sh-20261207, the-follow-up-template-s-seen-in-line-na-20261208, the-planning-only-test-every-field-line-20261208, the-reader-drops-with-nothing-said-a-lin-20261208, two-plan-written-commits-for-change-tags-20261208 (all outside these 4 items).
- Research: a-plan-written-after-another-change-merg-20261208, govkit-measure-reports-how-many-reposito-20261208, open-ended-exploration-needs-its-own-way-20261208 (all outside these 4 items).
- Review: a-change-that-the-plan-says-must-merge-a-20261208, allow-govkit-to-recover-or-clear-a-deliv-20261214, avoid-crediting-unrelated-test-count-cha-20261212, design-a-fast-slow-test-lane-split-and-p-20261215, detached-delivery-check-dies-without-wri-20261215, do-not-mark-unchanged-earlier-tasks-evid-20261215, language-agnostic-mechanical-enforcement-20261214, start-independent-delivery-review-only-w-20261214, the-correction-evidence-guard-red-for-du-20261213 (all outside these 4 items).
- Sessions: a-later-kit-command-closes-the-workspace-20261208, a-planner-on-a-stronger-profile-than-the-20261208, a-planner-whose-change-was-withdrawn-is-20261208, ask-paseo-s-makers-for-a-finish-notice-o-20261208, automatically-start-independent-intake-f-20261212, check-lock-mjs-s-treestate-and-stopowned-20261214, correct-the-separate-branch-created-noti-20261211, delivery-check-240-s-ceiling-and-lingeri-20261215, govkit-design-md-what-the-kit-does-not-g-20261208, status-shows-whole-minutes-only-a-hand-o-20261208, tests-govkit-move-from-old-kit-test-mjs-20261209, the-kit-omits-the-background-mark-so-a-w-20261208, when-govkit-open-and-the-route-that-star-20261208 (all outside these 4 items).

Planner: when you say yes, it starts on the normal-planner (pi · openai-codex/gpt-6.2-sol · medium), picked by the ratings: openness low, reach middle (the planner follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, Decouple Phase 1 backlog triage and slim owner and review ceremony (slim-ceremony-and-triage); item 2, Collapse active item and plan into one progressive change artifact (single-change-artifact); item 3, Replace four named paths with stateless mechanical gates and advance (mechanical-gates-and-advance); item 4, Keep initial session as planner with fast in-context execution and research (unified-planner-and-fast-execution).

Recommended next step: Start now with `slim-ceremony-and-triage` (depends on nothing). After it lands and is measured, follow the dependency chain: `single-change-artifact` → `mechanical-gates-and-advance` → `unified-planner-and-fast-execution`. The owner directed capturing all four items at once and starting immediately with Item 1, while keeping the refactor and overlapping queued items untouched.

How item 1 goes, the one to begin on: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.
## Actions that need a yes
- none: all four items change only govkit's own repository files, specs, cards, templates, and tests on change branches.

## How it was worked out
The owner shared `govkit_strategy_brief_agent_handoff.md`, asked to validate it against the repository and advise on whether the current refactor items should land first, and then directed: "i want to start now. but should capture all 4 items at once." After confirming the repository state (two plans landed since the brief's `3445e4a04` baseline: `codebase-and-test-refactor` and `unified-execution-loop`), we settled:
- Keep all four items in dependency order (`slim-ceremony-and-triage` → `single-change-artifact` → `mechanical-gates-and-advance` → `unified-planner-and-fast-execution`) and start now with `slim-ceremony-and-triage`.
- Drop the brief's separate test-first commit bullet from `single-change-artifact` (no separate test-first commit rule exists in `testing.md`), and preserve task `Verify:` and `Where:` fields from `unified-execution-loop` rather than reintroducing `Mechanical:`.
- Relax `completion` R1 in `mechanical-gates-and-advance` so Gate 7 auto-merges low-risk, localized, proof-only changes with no manual owner scenarios, waivers, or kit-text limit raises (owner chose Option 1 / Option A).
- Keep all 11 existing queued items (including the three refactor items, `automatic-in-place`, `wanted-items-compatible`, and open plan `research-completeness`) untouched and apart in this intent (owner chose Option 1 / Option A).
- In `slim-ceremony-and-triage`, keep `owner-approvals` R3 focused on `Simpler alternatives considered` (plans) and `Not included` (items) to guard against overengineering, while preserving Definition of Done fields (`You will see`, changed requirement scenarios, `owner`-confirmed observations, `### Tests`, and task `Verify:`/`Proof:`).
- In `single-change-artifact`, define an explicit above-the-line (owner-shown and approved) vs. below-the-line (committed/hash-tracked for reviewers/workers, shown only on request) boundary in `change.md`.
- In `mechanical-gates-and-advance`, include an empirical audit of completed `plans/` ledgers and review findings to validate whether the rating dimensions (`risk`, `openness`, `reach`) and decision logic are sound alongside mechanical signals before locking the final gate schema.

## Research relied on
- `#317` (drafted report 1): mapped every affected capability requirement, scenario, and code/kit-text surface across all four items and assigned disjoint requirement ownership so no two items in this intent edit the same requirement.
- `#318` (drafted report 2): audited all 154 open follow-ups (86 in touched capabilities; 12 taken up across the 4 items, 2 duplicates recommended for merge, 72 left open) and mapped exact overlap boundaries with all 11 queued items.
- `#42` (existing): confirmed median wake-up cost ($0.26 warm vs. $2.77 cold) motivating `unified-planner-and-fast-execution`.

## Capabilities and overlaps
No new capabilities are created; every requirement change fits an existing capability by `govkit rule capabilities`:
- `slim-ceremony-and-triage`: `planning` (R5 follow-up triage scope, merge into `taken`, reject empty worker `why`/`seen`), `owner-approvals` (R1 slimmed asks, R3 removed), `review` (R2/R4 exception-only review entries and non-duplicated review packets), `kit-text` (R5 directly linked follow-up start output).
- `single-change-artifact`: `planning` (R3 dependency-composed ordering recommendation, R8 single progressive `change.md` with lightweight queued items), `owner-approvals` (R6 independent section-hash checks and slimmed approval record), `records` (no requirement change), `kit-text` (no requirement change).
- `mechanical-gates-and-advance`: `proportion` (R2 one-way ratchet, R3 seven stateless mechanical gates with mechanical floors, R4 compact `Govkit-Gate:` commit trailers), `planning` (R15 compact additive-reveal planning card and `govkit advance`), `completion` (R1/R2 Gate 7 auto-merge for low-risk proof-only changes), `owner-approvals` (R8 gate-driven owner stops), `review` (R1 gate-driven review triggers), `kit-text` (no requirement change).
- `unified-planner-and-fast-execution`: `sessions` (R8/R9 initial session remains active planner/executor on change worktree), `execution` (R1 Gate 5 in-context execution with Gate 6 diff-size escalation), `research` (R2 one-command `govkit research`, R4 read-only bash/file budget), `kit-text` (no requirement change).

Overlaps with all 11 existing queued items — kept apart and untouched in this intent:
- `automatic-in-place`: untouched on the queue. Owns automatic in-place selection and scoped owner waivers. Boundary: `slim-ceremony-and-triage` does not absorb waiver/in-place selection; `mechanical-gates-and-advance` replaces the four named paths and supersedes `in-place`, so `automatic-in-place` stays parked until revisited or retired after Item 3.
- `wanted-items-compatible`: untouched on the queue. Owns the wanted-items compatibility requirement. Boundary: none of the 4 items changes that requirement; `single-change-artifact` changes active storage to `change.md`, so `wanted-items-compatible` stays parked until after Item 2.
- `research-completeness` (open plan): untouched. Owns research completeness requirements, sessions R2 loop-return changes, and review-packet attribution. Boundary: `unified-planner-and-fast-execution` changes `research` R2/R4 only and will coordinate with `research-completeness` when Item 4 starts; `slim-ceremony-and-triage` removes duplicate full research reports from review packets without removing required evidence.
- `verification-integrity`: untouched. Owns review R4 mechanical-check/re-review rigor and testing standards. Boundary: `slim-ceremony-and-triage` changes only the review record template shape (`Checked`/`Judgment`/`Findings`) and packet duplication, preserving all R4 verification judgments.
- `general-hand-over`: untouched. Owns external non-plan worker hand-over. Boundary: `unified-planner-and-fast-execution` changes in-plan session ownership (`sessions` R8/R9) only.
- `scratch-runs-leave-nothing`: untouched. Owns hidden/cleaned scratch runs; no overlap.
- `split-oversized-bin-modules`, `deduplicate-test-helpers`, `split-oversized-test-files`: untouched and parked until after Items 1–4 settle, avoiding double-work on `action.mjs`, `plan.mjs`, `hand.mjs`, and their test suites.
- `public-interface`, `project-defined-processes`: untouched; none of the 4 items changes `distribution` or `project-processes`.

## Why these items
Each item delivers an independently verifiable outcome with clean dependency flow and avoids combining high-blast-radius changes into one mega-plan:
1. `slim-ceremony-and-triage` has the lowest risk and immediately reduces Phase 1 backlog drag, ask length, and review churn on every subsequent item.
2. `single-change-artifact` establishes the single `change.md` data model and independent section hashing that stateless gates require.
3. `mechanical-gates-and-advance` retires the four named paths and replaces them with pure mechanical gates, mechanical floors, `govkit advance`, and the additive-reveal card on top of `change.md`.
4. `unified-planner-and-fast-execution` keeps the initial session warm and enables fast in-context execution and one-command research once Item 3's mechanical gates guard scope creep.

## What comes next
Start now with `slim-ceremony-and-triage` (depends on nothing). After it lands and is measured, follow the dependency chain: `single-change-artifact` → `mechanical-gates-and-advance` → `unified-planner-and-fast-execution`. The owner directed capturing all four items at once and starting immediately with Item 1, while keeping the refactor and overlapping queued items untouched.

## Follow-ups read
Taken up:
- by `slim-ceremony-and-triage`: `allow-govkit-follow-up-merge-to-merge-a-20261214` (merge into taken), `reduce-information-shown-to-the-owner-at-20261214` (slim asks), `the-one-ask-for-simple-work-is-long-for-20261207` (slim asks), `when-an-item-changes-a-requirement-the-t-20261208` (show only new/changed scenarios), `a-plan-s-scenario-table-needs-a-row-for-20261207` (drop unchanged-scenario boilerplate), `omit-full-research-reports-and-duplicate-20261214` (exception-only review packets/templates).
- by `single-change-artifact`: `a-wanted-item-is-the-first-section-of-it-20261207` (one progressive item/plan artifact).
- by `mechanical-gates-and-advance`: `stale-texts-after-levels-the-where-here-20261207` (stale texts from the four named paths), `add-a-check-mode-to-govkit-bin-text-limi-20261215` (mechanical `--check` exit for kit text).
- by `unified-planner-and-fast-execution`: `for-simple-work-of-a-few-lines-with-a-co-20261207` (in-context execution for tiny work), `the-limit-on-what-a-planning-session-rea-20261208` (replace read limit with read-only budget), `ensure-planners-use-govkit-hand-unit-res-20261215` (one-command kit research instead of host-native subagents).

Duplicates recommended to merge (with owner yes at this stop):
- `govkit-bin-text-limits-mjs-exits-0-even-20261210` into `add-a-check-mode-to-govkit-bin-text-limi-20261215`.
- `main-session-did-not-use-govkit-planning-20261214` into `ensure-planners-use-govkit-hand-unit-res-20261215`.

Offered: none on the records branch.

Left open:
- Completion: `a-host-level-publication-setting-that-pr-20261207`, `a-route-done-in-place-that-is-killed-dur-20261209`, `completion-s-record-can-say-follow-ups-r-20261207`, `the-ask-to-accept-a-change-is-written-by-20261209`, `the-route-not-accepted-wrote-none-under-20261209`, `when-main-moves-while-the-project-s-chec-20261209` (all outside these 4 items).
- Execution: `a-later-item-on-model-selection-and-cont-20261204`, `a-project-s-slow-lane-runs-apart-from-th-20261206`, `a-trial-harness-script-that-makes-the-pr-20261209`, `an-escalation-ladder-and-an-inbox-where-20261207`, `choose-the-tests-a-change-runs-from-the-20261209`, `no-test-makes-a-workspace-s-archive-fail-20261208`, `the-fake-paseo-s-base-answers-have-no-ag-20261208` (all outside these 4 items).
- Kit-text: `count-a-removal-s-words-the-same-way-as-20261209`, `give-task-workers-the-kit-text-requireme-20261212`, `govkit-design-md-how-guidance-is-deliver-20261209-2`, `the-ask-on-a-kit-text-plan-counts-growth-20261209`, `the-kit-text-requirements-reach-the-plan-20261209`, `the-plan-check-could-list-every-size-lim-20261209` (all outside these 4 items).
- Owner-approvals: `a-one-word-yes-is-recorded-with-a-long-a-20261207`, `count-how-often-a-plan-review-sends-an-a-20261207`, `what-the-agent-says-to-the-owner-at-the-20261207` (all outside these 4 items).
- Planning: `a-change-that-adds-a-setting-cannot-use-20261208`, `a-follow-up-filed-from-a-project-the-lis-20261206`, `a-plan-has-no-command-to-add-or-revise-o-20261207`, `a-planning-hand-over-can-open-with-a-ver-20261207`, `a-test-for-the-two-10-2-items-that-have-20261208`, `a-way-for-a-scratch-project-to-be-given-20261207`, `git-apply-of-a-patch-kept-under-govkit-i-20261213`, `grep-downstream-test-fixtures-before-wri-20261213`, `show-the-wanted-items-as-one-dependency-20261205`, `the-messages-of-the-mark-show-the-look-i-20261208`, `the-planner-is-shown-for-each-file-a-tas-20261207`, `this-repository-s-agent-rules-list-the-k-20261209`, `work-whose-result-a-person-reads-or-uses-20261206` (all outside these 4 items).
- Proportion: `the-rating-criteria-do-not-see-that-work-20261208`, `the-ratings-rule-gives-no-anchor-for-mid-20261207`, `this-project-s-settings-list-the-kit-s-d-20261208` (all outside these 4 items).
- Records: `a-session-s-use-is-recorded-under-one-mo-20261207`, `govkit-trace-md-and-govkit-needs-md-are-20261207`, `regenerate-govkit-docs-what-every-record-20261209`, `small-faults-in-what-the-commands-print-20261207`, `the-cost-measure-gives-a-change-s-own-sh-20261207`, `the-follow-up-template-s-seen-in-line-na-20261208`, `the-planning-only-test-every-field-line-20261208`, `the-reader-drops-with-nothing-said-a-lin-20261208`, `two-plan-written-commits-for-change-tags-20261208` (all outside these 4 items).
- Research: `a-plan-written-after-another-change-merg-20261208`, `govkit-measure-reports-how-many-reposito-20261208`, `open-ended-exploration-needs-its-own-way-20261208` (all outside these 4 items).
- Review: `a-change-that-the-plan-says-must-merge-a-20261208`, `allow-govkit-to-recover-or-clear-a-deliv-20261214`, `avoid-crediting-unrelated-test-count-cha-20261212`, `design-a-fast-slow-test-lane-split-and-p-20261215`, `detached-delivery-check-dies-without-wri-20261215`, `do-not-mark-unchanged-earlier-tasks-evid-20261215`, `language-agnostic-mechanical-enforcement-20261214`, `start-independent-delivery-review-only-w-20261214`, `the-correction-evidence-guard-red-for-du-20261213` (all outside these 4 items).
- Sessions: `a-later-kit-command-closes-the-workspace-20261208`, `a-planner-on-a-stronger-profile-than-the-20261208`, `a-planner-whose-change-was-withdrawn-is-20261208`, `ask-paseo-s-makers-for-a-finish-notice-o-20261208`, `automatically-start-independent-intake-f-20261212`, `check-lock-mjs-s-treestate-and-stopowned-20261214`, `correct-the-separate-branch-created-noti-20261211`, `delivery-check-240-s-ceiling-and-lingeri-20261215`, `govkit-design-md-what-the-kit-does-not-g-20261208`, `status-shows-whole-minutes-only-a-hand-o-20261208`, `tests-govkit-move-from-old-kit-test-mjs-20261209`, `the-kit-omits-the-background-mark-so-a-w-20261208`, `when-govkit-open-and-the-route-that-star-20261208` (all outside these 4 items).

---

entry: 80
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-16
session: 01a27d53-8dd8-7476-999a-a59f1ef0722c
authority: Yes
base: 667875bca
summary: Prevent unapproved worker upgrades and verify cancellation
concerns: execution-cost-guard (model-selection, owner-approvals, sessions)
checked: 2026-12-16T05:40:58.760Z
recorded: 2026-12-16T12:28:21.785Z


## Approved
- item execution-cost-guard

## Shown to the owner
### Ratings for what starts now

- Risk: high: A wrong launch or unverified stop spends real money that cannot be recovered.
- Openness: middle: A few ways to bind a worker exception to owner approval and confirm cancellation are viable.
- Reach: high: Worker selection and stopping span plan checks, approvals, research, the execution loop and shared host launches.

### Item 1 of 1: Prevent unapproved worker upgrades and verify cancellation

- Capability: model-selection (existing), owner-approvals (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- model-selection: keeps worker choices independent of the planner and enforces the cheapest capable assignment.
- owner-approvals: shows the worker mix and exceptions before approval.
- sessions: confirms whether cancellation actually stopped the workers.
- Objective: Cost falls without relying on the owner to watch launches or check for lingering workers.

**Why**

Seven of eight tasks were assigned Astra without saying so in the approval request. Stopping the loop left a worker running.

**What changes**

- Small mechanical work with a command to prove it goes to the cheap executor. Other tasks and research start on the executor, regardless of the planner.
- The approval request shows the worker mix. A stronger worker needs a specific decision the cheaper worker cannot make and your approval for that work alone.
- The kit blocks unauthorized launches, including overrides, retries and fallbacks. Agents must not bypass it by starting workers directly.
- Cancel prevents new starts and checks that active workers stopped. If it cannot confirm that, it tells you what may still be running.

**You will see**

- Replaying the seven Astra assignments blocks the blanket exceptions before any worker starts.
- An Astra planner gets ordinary research on an executor. Approving one stronger worker does not upgrade the next.
- A worker still running after cancellation is reported as unresolved, not stopped.

**Not included**

- Changing planner or reviewer ratings, switching providers, adding spending caps or resuming the suspended change.
- Changing host software or claiming control over sessions started outside the kit or hidden provider substitutions.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- Take up the three earlier requests about task cost, when strong architect is needed, and owner approval before upgrades.
- Leave all other open follow-ups for these three capabilities open (26). No merges or drops.

Planner: when you say yes, it starts on the strong-planner (pi · openai-codex/gpt-6.3-astra · medium), picked by the ratings: openness middle, reach high (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Prevent unapproved worker upgrades and verify cancellation (execution-cost-guard).

Recommended next step: Start execution-cost-guard first, with no dependencies. Leave slim-ceremony-and-triage suspended. Use executor research and implementation; no stronger worker by inference from the planning role.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked to “find out what happened, investigate it, and propose a solution to prevent that. from recurring.” They said “Yes” to prioritizing safeguards with the previous change suspended. This proposal covers worker choice through cancellation, not a restart or a provider switch.

## Research relied on
- #320 maps launch overrides, stop limitations and relevant follow-ups. Distinguish two incidents: the report's delivery-convergence override is earlier evidence, not the cause of the seven first-attempt assignments confirmed in the ceremony plan at f4d9192c2. The mechanical eligibility check it cites is legacy only; unified plans check verification instead.
- #24 and #131 supply outside practice on routing, separating planning from execution and code-controlled gates, not current code facts.

## Capabilities and overlaps
Model selection owns worker tiers and launch checks, owner approvals the disclosure, sessions the verified stop. Execution keeps its retry ceilings; research keeps its evidence rules. Keep slim-ceremony-and-triage stopped and separate: it shortens asks, this adds essential worker disclosure. Keep automatic-in-place and mechanical-gates-and-advance separate (paths); single-change-artifact changes records, not approval scope. Unified-planner-and-fast-execution and research-completeness govern context and evidence, not worker authorization. General-hand-over, public-interface and project-defined-processes own future callers, not current launches. Scratch-runs-leave-nothing handles cleanup, not stopping. Verification-integrity owns broader checks, not this regression. No dependency on test or module restructuring.

## Why these items
One outcome: enforce the owner's control over worker spending from assignment until verified stop. Either end alone leaves an observed failure open.

## What comes next
Start execution-cost-guard first, with no dependencies. Leave slim-ceremony-and-triage suspended. Use executor research and implementation; no stronger worker by inference from the planning role.

## Follow-ups read
- Take up the three earlier requests about task cost, when strong architect is needed, and owner approval before upgrades.
- Leave all other open follow-ups for these three capabilities open (26). No merges or drops.

---

entry: 81
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-16
session: 01a27ed3-eceb-7098-8dce-3f649111d577
authority: Yes
base: 713993a7f
summary: Add enforceable task decomposition without needless handovers to execution cost control.
concerns: execution-cost-guard (model-selection, owner-approvals, sessions, planning)
checked: 2026-12-16T13:21:15.714Z
recorded: 2026-12-16T13:22:18.903Z

## Approved
- item execution-cost-guard

## Shown to the owner
### Item 1 of 1: Prevent unapproved worker upgrades and verify cancellation

- Capability: model-selection (existing), owner-approvals (existing), sessions (existing), planning (existing)
- Depends on: nothing

**Contributes to**

- planning: reject oversized work before launch and keep each task independently verifiable.
- model-selection: keeps worker choices independent of the planner and enforces the cheapest capable assignment.
- owner-approvals: shows the worker mix and exceptions before approval.
- sessions: confirms whether cancellation actually stopped the workers.
- Objective: Cost falls without relying on the owner to watch launches or check for lingering workers.

**Why**

Seven of eight tasks were assigned Astra without disclosure, and stopping the loop left a worker running. A ten-step task passed an advisory check, then compacted 20 times across two failed attempts.

**What changes**

- Give each task one independently provable outcome. Split oversized jobs, but keep related changes together when splitting would duplicate setup without a cheaper proof.
- Use the cheap executor for small mechanical work with command proof. The planner must explain internally why further splitting cannot make regular executor work cheaper. No extra owner approval for either.
- Estimate reading before dispatch. Do not monitor compaction or change retry rules based on it.
- The approval request shows the worker mix. A stronger worker needs a specific decision the cheaper worker cannot make and your approval for that work alone.
- The kit blocks unauthorized launches, including overrides, retries and fallbacks. Agents must not bypass it by starting workers directly.
- Cancel prevents new starts and checks that active workers stopped. If it cannot confirm that, it tells you what may still be running.

**You will see**

- The ten-step task is rejected before dispatch; splitting it preserves completed work.
- Replaying the seven Astra assignments blocks the blanket exceptions before any worker starts.
- An Astra planner gets ordinary research on an executor. Approving one stronger worker does not upgrade the next.
- A worker still running after cancellation is reported as unresolved, not stopped.

**Not included**

- Changing planner or reviewer ratings, switching providers, adding spending caps or resuming the suspended change.
- Changing host software or claiming control over sessions started outside the kit or hidden provider substitutions.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- Keep the three previously taken cost follow-ups with this item. The prior multi-guard decomposition belongs to unified-execution-loop. Leave the broader model-selection-and-context follow-up open. No offers or duplicates to settle.
- Leave all other open follow-ups in planning, model selection, approvals and sessions unchanged. None is required for the new safeguards.

### If you say yes

- The wanted item is recorded: item 1, Prevent unapproved worker upgrades and verify cancellation (execution-cost-guard).

Recommended next step: Preserve the first proven unit and split the rest under fresh review. No external dependencies. No Pi settings edits in this project.
## Actions that need a yes
none known

## How it was worked out
“So we want them to be manageable by the cheap executor if possible and only require the executor if that's not possible. And also we want them to be the smallest Independently verifiable units.” After two failed attempts the owner clarified: “We don’t need to detect repeated compaction . We Shoud just raise the ceiling to something reasonable”. The owner then asked “And make it the host level pi settings” and answered “Ok approve” to the balanced split and separate host change. The host setting was verified at 200k with 20k retained; it is not a project task. Keep decomposition before dispatch. Keep one grouped decision; the executor rationale is internal. “Writing tasks shoukd use Astra medium” applies to this change's writing, not blanket authority over future work.

## Research relied on
#320 and #322 for original selection, approval and cancellation boundaries; #324 for simulated verification; #327 and #328 for the wait, task boundary and partial delivery contracts; #329 for the two failed workers and local configuration.

## Capabilities and overlaps
Planning owns the economical independently passing task, model-selection the affordable assignment, sessions the verified stop, owner-approvals the existing single decision. Extend the delivered unified loop without reclaiming its taken decomposition follow-up. Research completeness and approval simplification remain separate; no changes to scopes of other open plans or to planner ratings.

## Why these items
Revise the same item: a cheap launch alone cannot prevent repeated spend on the same oversized assignment. No new product or host control surface.

## What comes next
Preserve the first proven unit and split the rest under fresh review. No external dependencies. No Pi settings edits in this project.

## Follow-ups read
Keep the three previously taken cost follow-ups with this item. The prior multi-guard decomposition belongs to unified-execution-loop. Leave the broader model-selection-and-context follow-up open. No offers or duplicates to settle.
- Leave all other open follow-ups in planning, model selection, approvals and sessions unchanged. None is required for the new safeguards.

---

entry: 82
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-16
session: 01a27f11-82a9-766b-802d-0ef0e17a78a5
authority: Yes
base: 667875bca
summary: Keep completed work across verified shared edits and require current proof for delivery.
concerns: evidence-reuse (review)
checked: 2026-12-16T13:41:04.265Z
recorded: 2026-12-16T13:42:05.689Z


## Approved
- item evidence-reuse

## Shown to the owner
### Ratings for what starts now

- Risk: high: A false pass could admit unchecked changes in projects using the kit.
- Openness: middle: A few ways to link later verified edits to earlier work and recheck affected proofs.
- Reach: middle: Queue restart and delivery review depend on shared evidence and verification.

### Item 1 of 1: Keep completed work when verified tasks edit the same files

- Capability: review (existing)
- Depends on: nothing

**Contributes to**

- review: Make the same evidence count at restart and delivery without accepting unchecked edits.
- Objective: Cost — repeat affected checks rather than paying to rebuild finished work.

**Why**

A later task can send completed work back to a worker just by editing the same files. Simply trusting those edits could hide a broken result.

**What changes**

- Keep a finished task off the work queue after a verified later task edits the same files, even after a restart.
- Check affected results again before delivery unless current proof already covers them.
- Refuse reuse for changed assignments or edits that cannot be traced to verified work within the approved boundaries.

**You will see**

- After a plan is reviewed again and a later task edits all three earlier files, a restart skips the completed work and delivery accepts current passing evidence.
- An extra unchecked edit or a changed assignment prevents reuse, and a failing check blocks delivery.

**Not included**

- Revisions that only append tasks without overlapping edits.
- Changing worker costs, approvals or cancellation, or resuming the blocked change.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- Taken up by evidence-reuse: preserve-earlier-evidence-across-verifie-20261216. Leave do-not-mark-unchanged-earlier-tasks-evid-20261215 open: appending tasks alone is distinct. Leave the-legacy-and-new-format-reuse-terms-ar-20261212 open: broader identity refactor. None offered. Other review records not applicable (check lifecycle, test operations, standards, fixtures and merge timing):
- detached-delivery-check-dies-without-wri-20261215
- design-a-fast-slow-test-lane-split-and-p-20261215
- start-independent-delivery-review-only-w-20261214
- language-agnostic-mechanical-enforcement-20261214
- allow-govkit-to-recover-or-clear-a-deliv-20261214
- the-correction-evidence-guard-red-for-du-20261213
- avoid-crediting-unrelated-test-count-cha-20261212
- a-change-that-the-plan-says-must-merge-a-20261208

Planner: when you say yes, it starts on the strong-planner (pi · openai-codex/gpt-6.3-astra · medium), picked by the ratings: openness middle, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Keep completed work when verified tasks edit the same files (evidence-reuse).

Recommended next step: Start evidence-reuse first, no dependency. It must land on main before execution-cost-guard resumes; do not change that branch here.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
Owner: “Plan the evidence-reuse prerequisite recorded in `preserve-earlier-evidence-across-verifie-20261216`. It blocks execution-cost-guard.” Planning only. Propose keeping implementation credit distinct from proof validity.

## Research relied on
#331 identified the three-file overlap and governing-main constraint. #333 maps queue and delivery gates, distinguishes plan-only changes and rules out path-only credit. No reproduction claimed; verify in an isolated fixture. Check established practice in design research before choosing a method.

## Capabilities and overlaps
Review owns whether prior evidence counts; execution consumes that decision without changing dispatch or worker verification policy. Review R4 requires current checks but does not cover retaining implementation credit after overlap. Keep execution-cost-guard separate: its revision work consumes this rule, not a second solution; allocation, exceptions and cancellation stay there. Verification-integrity retains broader review and trial coverage. No change to research-completeness, slim-ceremony-and-triage or planned workflow simplifications, test helper or module splits.

## Why these items
One outcome: the same verified work counts on restart and at delivery. Either gate alone leaves the blocker.

## What comes next
Start evidence-reuse first, no dependency. It must land on main before execution-cost-guard resumes; do not change that branch here.

## Follow-ups read
Taken up by evidence-reuse: preserve-earlier-evidence-across-verifie-20261216. Leave do-not-mark-unchanged-earlier-tasks-evid-20261215 open: appending tasks alone is distinct. Leave the-legacy-and-new-format-reuse-terms-ar-20261212 open: broader identity refactor. None offered. Other review records not applicable (check lifecycle, test operations, standards, fixtures and merge timing):
- detached-delivery-check-dies-without-wri-20261215
- design-a-fast-slow-test-lane-split-and-p-20261215
- start-independent-delivery-review-only-w-20261214
- language-agnostic-mechanical-enforcement-20261214
- allow-govkit-to-recover-or-clear-a-deliv-20261214
- the-correction-evidence-guard-red-for-du-20261213
- avoid-crediting-unrelated-test-count-cha-20261212
- a-change-that-the-plan-says-must-merge-a-20261208

---

entry: 83
kind: withdrawn
record: governance-ledger
action: planning
route: withdrawn
date: 2026-12-16
session: 01a28041-ac77-7725-b63b-69ef297e9bae
authority: yes
base: c913d8a84
summary: the plan evidence-reuse was withdrawn; change/evidence-reuse holds commits and was kept
concerns: evidence-reuse

> Any section may be answered "not applicable: <why>".

## What was withdrawn
The plan evidence-reuse, for the items evidence-reuse. change/evidence-reuse holds commits, so the command kept it and its worktree.

---

entry: 84
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-17
session: 01a2808c-8655-77d1-9860-57baf2241d3b
authority: Yes
base: bc8bf3541
summary: Distinguish owner and enabling outcomes from ordering and finding resolutions.
concerns: execution-cost-guard (model-selection, owner-approvals, sessions, planning, review)
checked: 2026-12-17T00:42:12.075Z
recorded: 2026-12-17T00:42:45.813Z


## Approved
- item execution-cost-guard

## Shown to the owner
### Item 1 of 1: Prevent unapproved worker upgrades and verify cancellation

- Capability: model-selection (existing), owner-approvals (existing), sessions (existing), planning (existing), review (existing)
- Depends on: nothing

**Contributes to**

- review: choose the cheapest sufficient response and distinguish proposing a new wanted item from authorizing it.
- planning: justify new work by its purpose independently of its dependencies, and require economical, verifiable tasks.
- model-selection: keeps worker choices independent of the planner and enforces the cheapest capable assignment.
- owner-approvals: shows the worker mix and exceptions before approval.
- sessions: confirms whether cancellation actually stopped the workers.
- Objective: Cost falls without relying on the owner to watch launches or check for lingering workers.

**Why**

Seven of eight tasks were assigned Astra without disclosure, and stopping the loop left a worker running; a ten-step job then compacted 20 times across two failed attempts. A predicted problem was presented as a required separate change without checking cheaper options, built and withdrawn.

**What changes**

- Before recommending another change, show what blocks the outcome and why cheaper fixes within scope cannot work. Settle findings with the cheapest sufficient response. A new wanted item is one possible response, not permission to start or to block other work.
- Every new item, from intake or a finding, either delivers an outcome you explicitly requested or enables one. An enabling item must show what it enables, why it is necessary, why doing less or keeping it within existing work is insufficient and why the cost and risk are justified. You decide before work starts.
- Dependencies determine order, not purpose. An outcome you want for its own sake can also come first.
- Give each task one provable outcome, estimate its reading and split only where this improves verification or cost. Prefer the cheap executor; justify regular work internally. Show worker choices and require scoped approval for stronger assignments before launch, including overrides, retries and fallbacks. No direct bypass.
- Cancel prevents new starts and checks that active workers stopped. If it cannot confirm that, it tells you what may still be running.

**You will see**

- The replay tests both the recommendation and the handoff. Future reuse alone cannot justify the detour. Your yes to planning stays planning-only in the next session. A necessary enabling item shows its chain to your goal, evidence, alternatives and trade-off. An independent owner outcome stays one even if another item needs it.
- The ten-step task is rejected before dispatch; splitting it preserves completed work.
- Replaying the seven Astra assignments blocks the blanket exceptions before any worker starts.
- An Astra planner gets ordinary research on an executor. Approving one stronger worker does not upgrade the next.
- A worker still running after cancellation is reported as unresolved, not stopped.

**Not included**

- No retrospective backlog classification, automatic cancellation, new review stage or general dependency redesign.
- Changing planner or reviewer ratings, switching providers, adding spending caps or resuming the suspended change.
- Changing host software or claiming control over sessions started outside the kit or hidden provider substitutions.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- Already taken by execution-cost-guard: require-owner-approval-before-handing-wo-20261212, revisit-task-model-assignment-and-use-of-20261214, revisit-when-task-work-actually-needs-th-20261214.
- delivery-check-240-s-ceiling-and-lingeri-20261215: left open
- on-retry-move-up-a-profile-tier-instead-20261214: left open
- check-lock-mjs-s-treestate-and-stopowned-20261214: left open
- reserve-strong-architect-plan-review-for-20261213: left open
- grep-downstream-test-fixtures-before-wri-20261213: left open
- git-apply-of-a-patch-kept-under-govkit-i-20261213: left open
- automatically-start-independent-intake-f-20261212: left open
- correct-the-separate-branch-created-noti-20261211: left open
- this-repository-s-agent-rules-list-the-k-20261209: left open
- tests-govkit-move-from-old-kit-test-mjs-20261209: left open
- when-govkit-open-and-the-route-that-star-20261208: left open
- the-offer-of-a-cheaper-planner-is-put-as-20261208: left open
- the-messages-of-the-mark-show-the-look-i-20261208: left open
- the-kit-omits-the-background-mark-so-a-w-20261208: left open
- status-shows-whole-minutes-only-a-hand-o-20261208: left open
- govkit-design-md-what-the-kit-does-not-g-20261208: left open
- ask-paseo-s-makers-for-a-finish-notice-o-20261208: left open
- a-test-for-the-two-10-2-items-that-have-20261208: left open
- a-planner-whose-change-was-withdrawn-is-20261208: left open
- a-planner-on-a-stronger-profile-than-the-20261208: left open
- a-later-kit-command-closes-the-workspace-20261208: left open
- a-change-that-adds-a-setting-cannot-use-20261208: left open
- when-risk-is-rated-high-the-plan-s-revie-20261207: left open
- what-the-agent-says-to-the-owner-at-the-20261207: left open
- the-planner-is-shown-for-each-file-a-tas-20261207: left open
- the-capability-table-in-govkit-design-md-20261207: left open
- test-the-profile-rules-by-replaying-fini-20261207: left open
- setting-a-model-for-one-task-takes-the-p-20261207: left open
- govkit-models-and-the-session-reading-de-20261207: left open
- count-how-often-a-plan-review-sends-an-a-20261207: left open
- a-way-for-a-scratch-project-to-be-given-20261207: left open
- a-planning-hand-over-can-open-with-a-ver-20261207: left open
- a-plan-has-no-command-to-add-or-revise-o-20261207: left open
- a-one-word-yes-is-recorded-with-a-long-a-20261207: left open
- work-whose-result-a-person-reads-or-uses-20261206: left open
- the-live-check-has-no-fixed-default-mode-20261206: left open
- a-relative-xdg-config-home-is-silently-i-20261206: left open
- a-follow-up-filed-from-a-project-the-lis-20261206: left open
- show-the-wanted-items-as-one-dependency-20261205: left open
- Not applicable: compare-the-project-check-s-367-4-s-agai-20261216 and carry-successful-retry-edits-into-the-ne-20261216 are offers from the withdrawn change on timing and retry edits, not prerequisites or scope here; leave their status alone.
- do-not-mark-unchanged-earlier-tasks-evid-20261215: left open
- detached-delivery-check-dies-without-wri-20261215: left open
- design-a-fast-slow-test-lane-split-and-p-20261215: left open
- start-independent-delivery-review-only-w-20261214: left open
- language-agnostic-mechanical-enforcement-20261214: left open
- allow-govkit-to-recover-or-clear-a-deliv-20261214: left open
- the-correction-evidence-guard-red-for-du-20261213: left open
- avoid-crediting-unrelated-test-count-cha-20261212: left open
- a-change-that-the-plan-says-must-merge-a-20261208: left open

### If you say yes

- The wanted item is recorded: item 1, Prevent unapproved worker upgrades and verify cancellation (execution-cost-guard).

Recommended next step: Continue execution-cost-guard alone, no dependencies. Preserve completed work and use the cheapest independently verifiable assignments; review the revised plan before any build.
## Actions that need a yes
none known

## How it was worked out
Owner said “Yes” to including the verified recommendation, planning-only assent and agent-authored handoff in the existing regression and review criteria. This does not approve the plan or a worker exception. Owner: “But the agent stopped and told me that the other chnage was needed to continue .” “Yes” to revising the plan to start the replay before the first follow-up or ask. Owner: “and will you prevent the agent from blocking work and saying that another change is needed before proceeing that ultiamtely isnt even needed?” Answer “yes” to including the necessity test in this change. Owner “Ok approve” to applying the test first at finding disposition and retaining the planning backstop, without another stage, extra agent or separate project. Owner: “I think the disposition is new item, new wanted item.” “Yes” to distinguishing the new-item resolution, owner versus enabling outcome and dependency relationship, one approval mechanism for intake and findings, no keyword trigger. Preserve the approved cheap-first, task-size, disclosure, launch and cancellation outcomes. No pilot exception, automatic evidence reuse or new prerequisite. “use astra medium for planning nd sol medium for review.” These role settings confer no worker permission.

## Research relied on
#320 and #322 launch and cancellation incidents; #324 trial limit; #327–329 reading and task size; #341 and #343 original abort versus preventive warning and escalation; #345–346 real shared inputs and limits on rechecking. The current prerequisite and new-item inventories distinguish checked ordering from review judgment and trace settlement, draft overlays, owner routes and compatibility.

## Capabilities and overlaps
Review owns the choice of sufficient remedy on the finding line; planning owns item purpose, enabling evidence, dependency order and economical task boundaries. Model selection owns matching actual worker choices; owner approvals owns disclosure; sessions owns verified cancellation. Existing boundaries retained: no change to research-completeness, slim-ceremony-and-triage, single-change-artifact or mechanical-gates-and-advance (research coverage, presentation, storage, broader routing). No change to verification-integrity, wanted-items-compatible, profile defaults or broader worker orchestration. Withdrawn evidence-reuse stays dropped. No other competing item identified.

## Why these items
One cost-control outcome in the existing item: even a cheap worker is wasted if its work is unnecessary. The owner chose to include that decision before recommending more work, not to start another project.

## What comes next
Continue execution-cost-guard alone, no dependencies. Preserve completed work and use the cheapest independently verifiable assignments; review the revised plan before any build.

## Follow-ups read
Already taken by execution-cost-guard: require-owner-approval-before-handing-wo-20261212, revisit-task-model-assignment-and-use-of-20261214, revisit-when-task-work-actually-needs-th-20261214.
- delivery-check-240-s-ceiling-and-lingeri-20261215: left open
- on-retry-move-up-a-profile-tier-instead-20261214: left open
- check-lock-mjs-s-treestate-and-stopowned-20261214: left open
- reserve-strong-architect-plan-review-for-20261213: left open
- grep-downstream-test-fixtures-before-wri-20261213: left open
- git-apply-of-a-patch-kept-under-govkit-i-20261213: left open
- automatically-start-independent-intake-f-20261212: left open
- correct-the-separate-branch-created-noti-20261211: left open
- this-repository-s-agent-rules-list-the-k-20261209: left open
- tests-govkit-move-from-old-kit-test-mjs-20261209: left open
- when-govkit-open-and-the-route-that-star-20261208: left open
- the-offer-of-a-cheaper-planner-is-put-as-20261208: left open
- the-messages-of-the-mark-show-the-look-i-20261208: left open
- the-kit-omits-the-background-mark-so-a-w-20261208: left open
- status-shows-whole-minutes-only-a-hand-o-20261208: left open
- govkit-design-md-what-the-kit-does-not-g-20261208: left open
- ask-paseo-s-makers-for-a-finish-notice-o-20261208: left open
- a-test-for-the-two-10-2-items-that-have-20261208: left open
- a-planner-whose-change-was-withdrawn-is-20261208: left open
- a-planner-on-a-stronger-profile-than-the-20261208: left open
- a-later-kit-command-closes-the-workspace-20261208: left open
- a-change-that-adds-a-setting-cannot-use-20261208: left open
- when-risk-is-rated-high-the-plan-s-revie-20261207: left open
- what-the-agent-says-to-the-owner-at-the-20261207: left open
- the-planner-is-shown-for-each-file-a-tas-20261207: left open
- the-capability-table-in-govkit-design-md-20261207: left open
- test-the-profile-rules-by-replaying-fini-20261207: left open
- setting-a-model-for-one-task-takes-the-p-20261207: left open
- govkit-models-and-the-session-reading-de-20261207: left open
- count-how-often-a-plan-review-sends-an-a-20261207: left open
- a-way-for-a-scratch-project-to-be-given-20261207: left open
- a-planning-hand-over-can-open-with-a-ver-20261207: left open
- a-plan-has-no-command-to-add-or-revise-o-20261207: left open
- a-one-word-yes-is-recorded-with-a-long-a-20261207: left open
- work-whose-result-a-person-reads-or-uses-20261206: left open
- the-live-check-has-no-fixed-default-mode-20261206: left open
- a-relative-xdg-config-home-is-silently-i-20261206: left open
- a-follow-up-filed-from-a-project-the-lis-20261206: left open
- show-the-wanted-items-as-one-dependency-20261205: left open
Not applicable: compare-the-project-check-s-367-4-s-agai-20261216 and carry-successful-retry-edits-into-the-ne-20261216 are offers from the withdrawn change on timing and retry edits, not prerequisites or scope here; leave their status alone.
- do-not-mark-unchanged-earlier-tasks-evid-20261215: left open
- detached-delivery-check-dies-without-wri-20261215: left open
- design-a-fast-slow-test-lane-split-and-p-20261215: left open
- start-independent-delivery-review-only-w-20261214: left open
- language-agnostic-mechanical-enforcement-20261214: left open
- allow-govkit-to-recover-or-clear-a-deliv-20261214: left open
- the-correction-evidence-guard-red-for-du-20261213: left open
- avoid-crediting-unrelated-test-count-cha-20261212: left open
- a-change-that-the-plan-says-must-merge-a-20261208: left open

---

entry: 85
kind: withdrawn
record: governance-ledger
action: planning
route: withdrawn
date: 2026-12-17
session: 01a2808c-8655-77d1-9860-57baf2241d3b
authority: I'm going to withdraw this change. This change is cancelled.
base: e7f40bda9
summary: the plan execution-cost-guard was withdrawn; change/execution-cost-guard holds commits and was kept
concerns: execution-cost-guard

> Any section may be answered "not applicable: <why>".

## What was withdrawn
The plan execution-cost-guard, for the items execution-cost-guard. change/execution-cost-guard holds commits, so the command kept it and its worktree.

---

entry: 86
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-17
session: 3e8e0db6-f73b-44da-9485-45adc829aaf0
authority: Approve
base: 667875bca
summary: Intent for difficulty-model-pairs (explicit low/medium/high planner-reviewer pairs)
concerns: difficulty-model-pairs (model-selection)
checked: 2026-12-17T02:50:20.507Z
recorded: 2026-12-17T02:56:28.751Z


## Approved
- item difficulty-model-pairs

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Changes the host and project model-roles config schema used by all projects on this host, though fully reversible by git revert and caught by tests
- Openness: middle: Core pair structure and defaults are settled, with a few schema, migration, and task-slot syntax choices to resolve in Phase 2
- Reach: middle: Touches profile picking, settings parsing, hand-over resolution, config defaults, docs, and tests that other kit commands depend on

### Item 1 of 1: Replace the profile ladder with explicit difficulty pairs

- Capability: model-selection (existing)
- Depends on: nothing

**Contributes to**

- model-selection: Lets the owner name each difficulty tier's planner and reviewer directly alongside the two worker tiers, without an artificial six-rung rank.
- Objective: Cost and Outcome — match model strength to difficulty cleanly, avoid overpaying for medium plan reviews, and ensure every difficulty tier has a distinct reviewer.

**Why**

The six-profile ladder leaves `normal-architect` unused by ratings, jumps medium-difficulty plan reviews straight to `strong-architect`, and makes the highest tier review itself with the same model and effort. Defining explicit planner/reviewer pairs per difficulty tier avoids linear ranking across mixed models and removes the unused `intake` profile setting.

**What changes**

- Each profile set defines three difficulty tiers (`low`, `medium`, `high`), each with an explicit `planner` and `reviewer` (provider, model, thinking), plus two worker tiers (`cheap-executor` and `executor`).
- Openness and reach pick the difficulty tier (`low`, `medium`, or `high`); risk continues to govern whether reviews happen, never model strength.
- Plan review runs in a fresh session on the selected tier's `reviewer`; fresh delivery review runs on the selected tier's `planner`.
- Unrated work defaults to the `low` tier, and the `intake` profile setting is removed so intake runs on whatever session the owner starts without warnings.
- Tasks run on `executor` by default, `cheap-executor` for mechanical tasks with command-run proof, or any explicit tier slot (`low.planner` through `high.reviewer`) named with a reason.

**You will see**

- `govkit models` shows the active set's `low`, `medium`, and `high` planner/reviewer pairs and the two worker tiers, with `low` as the unrated default.
- Rated work starts its planner on the tier's `planner`, its plan reviewer on the tier's `reviewer`, and any fresh delivery reviewer on the tier's `planner`.
- Intake sessions start without any `intake` profile warning or comparison.

**Not included**

- Changing how `risk` triggers plan review, owner acceptance, or fresh delivery review.
- Changing one-off change or hand-over overrides (`--model`, `--thinking`) or `roles.live-check`.
- Automatic cross-provider strength ranking (session checks compare against the called-for slot's provider, model, and effort).

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- reserve-strong-architect-plan-review-for-20261213 (open, for model-selection): taken up by difficulty-model-pairs.
- when-risk-is-rated-high-the-plan-s-revie-20261207 (open, for model-selection): recommend drop — owner confirmed risk should govern whether review happens, not model strength.
- Other open model-selection follow-ups (narrow-dispatch-safeguards-before-the-pr-20261217, on-retry-move-up-a-profile-tier-instead-20261214, the-offer-of-a-cheaper-planner-is-put-as-20261208, the-capability-table-in-govkit-design-md-20261207, test-the-profile-rules-by-replaying-fini-20261207, setting-a-model-for-one-task-takes-the-p-20261207, govkit-models-and-the-session-reading-de-20261207, the-live-check-has-no-fixed-default-mode-20261206, a-relative-xdg-config-home-is-silently-i-20261206): left open (outside this item's scope).
- Offered follow-ups (compare-the-project-check-s-367-4-s-agai-20261216 for new capability, carry-successful-retry-edits-into-the-ne-20261216 for execution): recommend keep (unrelated to model-selection).

Planner: when you say yes, it starts on the strong-planner (antigravity · gemini-4-neon · medium), picked by the ratings: openness middle, reach middle (the planner follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Replace the profile ladder with explicit difficulty pairs (difficulty-model-pairs).

Recommended next step: Start `difficulty-model-pairs` next (no dependencies) so the host's `antigravity` configuration can use explicit `low`/`medium`/`high` planner-reviewer pairs directly.

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner initially asked to wire `normal-architect` into the existing ladder (medium plan review and high planning) and then expanded the goal: "While we are doing this I would prefer to specify a low meidum high pair explicitly / Instead of ladder", adding "I don't think i need an intake selection . Normally just use neon low or medium .", "I also don't know if risk shoudk decide model strength. It shoukd ensure review happens tho .", and "Fresh delivery review shoukd use the selected planner profile .unrated work shoudk run on low . Agree with your other posts".

Settled:
- Three difficulty tiers (`low`, `medium`, `high`), each naming an explicit `planner` and `reviewer`, plus two worker profiles (`cheap-executor`, `executor`).
- Openness and reach pick the difficulty tier (`low`, `medium`, `high`); `risk` does not affect model strength.
- Plan review uses the tier's `reviewer`; fresh delivery review uses the tier's `planner`.
- Unrated work defaults to the `low` tier; `intake` profile setting is dropped.
- Tasks default to `executor`, use `cheap-executor` for mechanical tasks with command proof, or name any worker profile or tier slot (`low.planner` … `high.reviewer`) with a reason.

## Research relied on
none needed: the current profile picking rules in `govkit/bin/lib/profiles.mjs`, the requirements in `capabilities/model-selection.md`, and the open follow-ups and queued items touching `model-selection` were inspected directly and settled all Phase 1 scope and boundary questions.

## Capabilities and overlaps
- `model-selection` (existing): owns how difficulty ratings and host/project/change settings choose each role's model and effort (R2). No new capability is needed.
- Overlap with `automatic-in-place` (queued, touches `model-selection` R2 `One planner`): kept apart — `difficulty-model-pairs` changes the tier/pair structure and drops the `intake` setting without changing in-place eligibility; `automatic-in-place` adds automatic in-place selection on top.
- Overlap with `execution-cost-guard` (queued, touches `model-selection` R1 and R2 `A task`): kept apart — `difficulty-model-pairs` defines the worker and tier slot names; `execution-cost-guard` enforces worker launch approval safeguards on top.
- No overlap with open plans (`slim-ceremony-and-triage`, `research-completeness`).

## Why these items
One item (`difficulty-model-pairs`) delivers the whole outcome as a single coherent schema and rule change; splitting the config format from the rating picker or intake removal would leave the kit in an inconsistent half-migrated state.

## What comes next
Start `difficulty-model-pairs` next (no dependencies) so the host's `antigravity` configuration can use explicit `low`/`medium`/`high` planner-reviewer pairs directly.

## Follow-ups read
- `reserve-strong-architect-plan-review-for-20261213` (open, for `model-selection`): taken up by `difficulty-model-pairs`.
- `when-risk-is-rated-high-the-plan-s-revie-20261207` (open, for `model-selection`): recommend drop — owner confirmed risk should govern whether review happens, not model strength.
- Other open `model-selection` follow-ups (`narrow-dispatch-safeguards-before-the-pr-20261217`, `on-retry-move-up-a-profile-tier-instead-20261214`, `the-offer-of-a-cheaper-planner-is-put-as-20261208`, `the-capability-table-in-govkit-design-md-20261207`, `test-the-profile-rules-by-replaying-fini-20261207`, `setting-a-model-for-one-task-takes-the-p-20261207`, `govkit-models-and-the-session-reading-de-20261207`, `the-live-check-has-no-fixed-default-mode-20261206`, `a-relative-xdg-config-home-is-silently-i-20261206`): left open (outside this item's scope).
- Offered follow-ups (`compare-the-project-check-s-367-4-s-agai-20261216` for new capability, `carry-successful-retry-edits-into-the-ne-20261216` for execution): recommend keep (unrelated to `model-selection`).

---

entry: 87
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-17
session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
authority: Yes , and skip review , execute in context, and then go right to checks and complete
base: 667875bca
summary: Accept reviewed item revisions committed at plan approval during completion
concerns: completion-item-blob (completion)
checked: 2026-12-17T04:18:39.927Z
recorded: 2026-12-17T04:20:45.565Z

## Approved
- item completion-item-blob

## Shown to the owner
### Ratings for what starts now

- Risk: low: Pure bug fix restoring parity with checkReviewedPlan; still refuses any item change after plan approved.
- Openness: low: Exact 2-line pattern already exists in plan-state.mjs.
- Reach: low: Touches only complete.mjs and one regression test in complete-merge.test.mjs.

### Item 1 of 1: Accept reviewed item revisions at completion

- Capability: completion (existing)
- Depends on: nothing

**Contributes to**

- completion: Aligns completion's item-change check with execute and delivery review so an approved, reviewed item revision can be accepted and merged.
- Objective: Outcome and Owner's time — unblocks accepting completed review-first changes without redundant plan re-review cycles.

**Why**

When a review-first change revises its item before review and commits that reviewed revision at plan approval, completion still compares against the pre-approval item version and falsely refuses with plan-moved.

**What changes**

- Completion checks whether an item changed since the owner approved the plan's reviewed item version, matching what execute and delivery review already check.
- Any item change made after plan approval (or after review when no later plan approval recorded item versions) is still refused at completion.
- A dropped item is still refused at completion.

**Why this is the least that does it**

Only completion's item-version lookup differs from the rest of the lifecycle; fixing that single check unblocks review-first completion without altering any other gate.

**You will see**

- A review-first change whose item was revised before review and committed on plan approval passes completion's check and merges on acceptance, while an item edited after plan approval is still refused.

**Not included**

- Changing how plan reviews record item drafts or how execute and delivery review check them.
- Any other completion follow-ups or workflow changes.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- when-main-moves-while-the-project-s-chec-20261209: left (done-in-place check reuse, unrelated)
- the-route-not-accepted-wrote-none-under-20261209: left (not-accepted route bug, unrelated)
- the-ask-to-accept-a-change-is-written-by-20261209: left (completion ask recording, unrelated)
- a-route-done-in-place-that-is-killed-dur-20261209: left (killed done-in-place recovery, unrelated)
- completion-s-record-can-say-follow-ups-r-20261207: left (follow-ups raised line, unrelated)
- a-host-level-publication-setting-that-pr-20261207: left (host publication setting, unrelated)

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Accept reviewed item revisions at completion (completion-item-blob).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Plan, build through a worker, verify, and merge completion-item-blob on the simple path, then immediately complete and merge slim-ceremony-and-triage.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
Owner: "Fix it now" after slim-ceremony-and-triage hit `plan-moved` at completion because complete.mjs compared against the pre-approval review blob instead of the approved item blob committed by plan approved.

## Research relied on
none needed: exact 2-line pattern already verified in govkit/bin/lib/plan-state.mjs lines 197–199 vs govkit/bin/lib/complete.mjs lines 203–206.

## Capabilities and overlaps
Belongs in completion (existing R1/R6, no requirement change). No overlap with open plans: slim-ceremony-and-triage does not modify complete.mjs lines 203–206.

## Why these items
One minimal item fixes the single completion bug blocking review-first changes without altering any other gate.

## What comes next
Plan, build through a worker, verify, and merge completion-item-blob on the simple path, then immediately complete and merge slim-ceremony-and-triage.

## Follow-ups read
- when-main-moves-while-the-project-s-chec-20261209: left (done-in-place check reuse, unrelated)
- the-route-not-accepted-wrote-none-under-20261209: left (not-accepted route bug, unrelated)
- the-ask-to-accept-a-change-is-written-by-20261209: left (completion ask recording, unrelated)
- a-route-done-in-place-that-is-killed-dur-20261209: left (killed done-in-place recovery, unrelated)
- completion-s-record-can-say-follow-ups-r-20261207: left (follow-ups raised line, unrelated)
- a-host-level-publication-setting-that-pr-20261207: left (host publication setting, unrelated)

---

entry: 88
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-17
session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
authority: Approve
base: 1b9d17d26
summary: Slim execution-cost-guard to narrow launch-time dispatch safeguards and truthful worker cancellation
concerns: execution-cost-guard (model-selection, sessions)
checked: 2026-12-17T05:30:19.635Z
recorded: 2026-12-17T05:32:18.806Z

## Approved
- item execution-cost-guard

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Enforces launch-time model/effort authorization and worker-stop truth; defects could allow unapproved spend or misreport live workers.
- Openness: low: Exact narrow scope is settled by the owner and prior analysis (follow-ups narrow-dispatch-safeguards and verify-worker-cancellation).
- Reach: middle: Touches launch/model resolution, loop retry/stop, and plan ask exception summary across two capabilities (model-selection and sessions).

### Item 1 of 1: Enforce worker dispatch safeguards and verify cancellation

- Capability: model-selection (existing), sessions (existing)
- Depends on: nothing

**Why**

A plan can assign expensive models or higher effort to workers without explicit owner disclosure, an execution loop can retry an unchanged no-return assignment repeatedly, and stopping a loop or worker can report stopped without confirming the active worker actually exited.

**What changes**

- Rename the two worker profiles from `cheap-executor` / `executor` to `executor` (the default for all tasks and research, e.g. `hydrogen low`) and `strong-executor` (used sparingly, e.g. `hydrogen medium`, and mechanically requiring a stated reason on the task why `executor` is not enough), keeping backward-compatible reading of legacy `cheap-executor` settings. Worker assignments never inherit the planner's model or effort.
- Before any task or research worker launches — including plan profiles, hand-over overrides, retries, and fallbacks — the kit enforces the resolved provider, model, and effort against the `strong-executor` ceiling and refuses any stronger launch unless an explicit owner exception covers that specific scope (one approved exception never transfers to another task or hand-over).
- The plan ask mechanically prints the worker mix summary (counts by `executor` and `strong-executor`, with reasons for `strong-executor` use) and names each proposed exception above `strong-executor` with its resolved model, effort, and reason; plan checking also flags tasks with more than 4 `Write:` files or more than 5 steps as a review trigger (warning, not a hard cap).
- Planning, plan-review, and ratings kit text are tightened (with zero limit growth) to make `executor` the default and `strong-executor` a justified escalation, direct planners to settle design judgment before slicing for total delivery cost and bounded reads, and direct plan reviews to challenge unjustified `strong-executor`/exception choices and unbounded tasks.
- When a worker returns no usable result, the loop stops for re-slicing rather than repeating the same unchanged assignment, while still distinguishing transient launcher/provider errors.
- Stopping a loop or worker prevents new starts, confirms whether active workers actually stopped, and reports any worker it cannot confirm stopped as unresolved rather than stopped.

**You will see**

- A task or research launch resolving above `strong-executor` (including a stronger model or strictly higher effort than `strong-executor`, a retry, or a direct `hand` override) is refused before launch unless covered by a scoped owner exception; approving one exception does not authorize the next.
- Tasks without a `Profile:` default to `executor`, `Profile: strong-executor` without a reason is refused, tasks with >4 `Write:` files or >5 steps emit a review-trigger warning, and the plan ask mechanically prints the `executor` vs `strong-executor` mix and justifications.
- An unchanged no-return worker failure stops the loop for re-slicing instead of looping unchanged retries.
- Stopping a loop or worker whose active worker is still running reports that worker as unresolved rather than stopped.

**Not included**

- Changing planner or reviewer ratings, switching providers, adding spending caps, or creating a new parallel allocation-approval ledger.
- Enabling-item justification, finding dispositions, task-readiness calibration, or durable approval-record redesign (tracked in `single-change-artifact` and `mechanical-gates-and-advance` follow-ups).
- Automatic evidence reuse after overlapping edits (`evidence-reuse` remains dropped).
- Changing host software or claiming control over sessions started outside the kit.

### Follow-ups taken up

- narrow-dispatch-safeguards-before-the-pr-20261217 · for model-selection · Narrow dispatch safeguards before the progressive artifact · taken up by item execution-cost-guard
- verify-worker-cancellation-separately-fr-20261217 · for sessions · Verify worker cancellation separately from dispatch policy · taken up by item execution-cost-guard

Planner: when you say yes, it starts on the low tier's low.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the tier follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Enforce worker dispatch safeguards and verify cancellation (execution-cost-guard).

Recommended next step: Open execution-safety for the slimmed execution-cost-guard item, plan narrow tasks (including affected tests/govkit-slow/ proofs), review, build, and merge before starting single-change-artifact.

How it goes: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
Owner approved re-sequencing after slim-ceremony-and-triage to keep execution-cost-guard narrow (superseding the withdrawn 29-task design), clarified that hydrogen medium is acceptable for rare justified escalation, asked for mechanical enforcement and concise planner decomposition guidance, and asked to rename the worker profiles to `executor` (default) and `strong-executor` (rare, justified). So tasks/research default to `executor` in code, `strong-executor` requires a stated reason, >4 Write files / >5 steps emit a review-trigger warning, plan asks mechanically print worker mix and exceptions, launches above `strong-executor` require a scoped owner exception, unchanged no-return retries stop, and cancellation confirms terminal worker state. Planning/review/approval-ledger redesign stays in single-change-artifact and mechanical-gates-and-advance follow-ups.

## Research relied on
- #355 (owner-approved sequencing index and follow-up links for execution-cost-guard, single-change-artifact, mechanical-gates-and-advance, unified-planner-and-fast-execution).

## Capabilities and overlaps
- model-selection: launch-time enforcement of worker/research resolved model and effort against the executor ceiling, scoped exception display, and stopping unchanged no-return loop retries.
- sessions: truthful loop stop and hand stop confirmation reporting unresolved workers honestly.
- Overlaps kept apart: durable progressive approval record stays in single-change-artifact; enabling-item necessity, finding dispositions, and task-readiness calibration stay in mechanical-gates-and-advance; delivery-check 240 s ceiling and zombie-process fixes already landed on main (ede4f8815..fa5a6e4b5).

## Why these items
One narrow item replaces the bloated withdrawn execution-cost-guard scope with the two immediate execution safeguards needed before single-change-artifact.

## What comes next
Open execution-safety for the slimmed execution-cost-guard item, plan narrow tasks (including affected tests/govkit-slow/ proofs), review, build, and merge before starting single-change-artifact.

---

entry: 89
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-17
session: d7bae854-651c-4591-92a5-45a8676af95e
authority: Yes
base: 3b583e939
summary: Pick the difficulty tier from the higher of openness and reach
concerns: max-rating-picks-tier (model-selection)
checked: 2026-12-17T12:34:11.171Z
recorded: 2026-12-17T12:42:44.393Z

## Approved
- item max-rating-picks-tier

## Shown to the owner
### Ratings for what starts now

- Risk: low: Fully reversible by git revert, caught immediately by unit tests, and does not weaken any check or guard
- Openness: low: One obvious answer: max(openness, reach) picks the tier
- Reach: middle: Touches pickTier in profiles.mjs, which model selection, planning, routing, docs, and tests depend on

### Item 1 of 1: Pick the difficulty tier from the higher of openness and reach

- Capability: model-selection (existing)
- Depends on: nothing

**Why**

Today, low openness with middle reach gets the low tier and middle openness with high reach gets the medium tier. Evidence from 62 rated plans shows both of those combinations carry much higher review and retry churn than their current tiers assume, so the higher of openness and reach should pick the tier directly.

**What changes**

- A change gets the `low` difficulty tier only when both openness and reach are `low`.
- A change gets the `medium` difficulty tier when the higher of openness and reach is `middle` (low/middle, middle/low, or middle/middle).
- A change gets the `high` difficulty tier when either openness or reach is `high` (including middle/high, high/middle, low/high, high/low, and high/high).
- Unrated work still defaults to the `low` tier, risk still governs ceremony rather than model strength, and owner model overrides still take precedence.

**You will see**

- Rating a change as `openness: low, reach: middle` picks the `medium` tier (`medium.planner` / `medium.reviewer`) instead of `low`.
- Rating a change as `openness: middle, reach: high` (or any combination with `high`) picks the `high` tier (`high.planner` / `high.reviewer`) instead of `medium`.
- Rating a change as `openness: low, reach: low` still picks the `low` tier.

**Not included**

- Changing host or project model-role mappings (`model-roles.yaml` or `govkit.yaml`).
- Including `risk` in difficulty tier selection or changing how risk governs reviews and acceptance.
- Changing worker profile selection (`cheap-executor` / `executor`) or task `Profile:` overrides.

**Changed requirement, in model-selection**

#### Requirement: The ratings pick each role's profile (R2)

Each role in a piece of work runs on the model and effort named for its difficulty tier or worker tier, picked from the work's ratings, and the owner sets the provider, model and effort each slot names.

##### Scenario: The planner
- WHEN the Phase 1 ratings are given for what is starting now
- THEN the higher of openness and reach picks the difficulty tier (`low` when both are low, `medium` when the higher is middle, `high` when either is high); the planner runs on that tier's `planner`, and unrated work defaults to the `low` tier; an executor profile never plans

##### Scenario: The planner (deleted)
- WHEN the Phase 1 ratings are given for what is starting now
- THEN openness and reach pick the difficulty tier: `low` when both are low or when one is middle and the other low, `high` when both are high, and `medium` otherwise; the planner runs on that tier's `planner`, and unrated work defaults to the `low` tier; an executor profile never plans

Planner: when you say yes, it starts on the low tier's low.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the tier follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Pick the difficulty tier from the higher of openness and reach (max-rating-picks-tier).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Start `max-rating-picks-tier` next. No dependencies.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
The owner asked to evaluate switching the difficulty tier mapping based on evidence from all rated plans, concluded that the maximum of openness and reach should determine the tier (`low` when both are low, `medium` when the higher is middle, `high` when either is high), and directed beginning the change (`"And begin the change"`). Host `model-roles.yaml` updates were handled separately outside this change.

## Research relied on
none needed: Directly surveyed all 62 rated plans in `plans/` and read `capabilities/model-selection.md` to confirm the exact R2 wording and empirical review/retry patterns across openness × reach cells.

## Capabilities and overlaps
- `model-selection` (R2, `Scenario: The planner`): owns how openness and reach pick the difficulty tier (`low` / `medium` / `high`).
- Overlaps: `automatic-in-place` (stale) and `execution-cost-guard` (open plan `execution-safety`) touch `model-selection`, but neither alters the openness/reach tier-picking rule; kept apart cleanly.

## Why these items
One item (`max-rating-picks-tier`): changing the tier-picking rule in `model-selection` R2, its implementation, docs, and tests is a single cohesive outcome the owner accepts alone.

## What comes next
Start `max-rating-picks-tier` next. No dependencies.

---

entry: 90
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-17
session: 9876f297-0e80-4367-a1bf-15856cd4f39d
authority: Okay, that's approved.
base: 2f63ff295
summary: Link relevant open follow-ups to single-change-artifact, mechanical-gates-and-advance, and unified-planner-and-fast-execution
concerns: single-change-artifact (planning, owner-approvals, records, kit-text); mechanical-gates-and-advance (proportion, planning, completion, owner-approvals, review, kit-text); unified-planner-and-fast-execution (sessions, execution, research, kit-text)
checked: 2026-12-17T13:41:54.500Z
recorded: 2026-12-17T13:45:10.554Z


## Approved
- item single-change-artifact
- item mechanical-gates-and-advance
- item unified-planner-and-fast-execution

## Shown to the owner
### Ratings for what starts now

- Risk: low: Only links open follow-ups to existing queued wanted items without changing any requirements or code.
- Openness: low: The mapping was settled from body-level audits of all 148 open follow-ups and confirmed by the owner.
- Reach: low: Updates only Follow-ups taken up metadata on three queued items on the records branch.

### Item 1 of 3: Collapse active item and plan into one progressive change artifact

- Capability: planning (existing), owner-approvals (existing), records (existing), kit-text (existing)
- Depends on: slim-ceremony-and-triage

**Why**

Active changes split intent, approval essays, and plans across separate drafts and branches, causing duplicate authoring and cross-file synchronization errors (`plan-invalid`, stale item/plan mismatches). Stateless mechanical gates need independent section hashes on a single progressive artifact.

**What changes**

- Active changes use one progressive `change.md` with `# Intent`, `# Plan`, and `# Delivery` sections instead of separate `item.<id>.md` and `plan.md` drafts; queued/unstarted ideas stay lightweight until pulled.
- Each top-level section of `change.md` is hashed independently so editing `# Plan` or `# Delivery` leaves the `# Intent` hash intact, while editing `# Intent` invalidates intent approval for a targeted re-check.
- `governance-ledger.approval.md` drops its hand-written essay sections (`How it was worked out`, `Research relied on`, `Capabilities and overlaps`, `Why these items`, `What comes next`, `Follow-ups read`), keeping only metadata, owner words, and section hashes; task `Verify:` and `Where:` fields are preserved.
- `change.md` defines an explicit above-the-line vs. below-the-line boundary: the owner is shown and approves only above-the-line content (`# Intent`: outcome, `You will see`, `Not included`, requirement deltas, ratings/projected gates, always-ask actions; `# Plan` when stopping: `Ask:` decisions, short summary, `Simpler alternatives considered`, key risks, `owner`-confirmed scenarios, always-ask actions; `# Delivery`: diff summary, proof results, `owner`-confirmed scenarios), while `Parts affected`, `Tasks`, `### Tests`/`### Documentation` tables, research citations, and unrelated follow-ups stay below the line (committed and hash-tracked for reviewers/workers, shown to the owner only on request).
- Ordering recommendations in Phase 1 are composed from item dependency data rather than a hand-written essay.

**You will see**

- Pulling an active change creates one `change.md` with `# Intent`, `# Plan`, and `# Delivery` sections instead of separate item and plan draft files.
- Editing `# Plan` does not invalidate the recorded `# Intent` hash, while editing `# Intent` triggers a targeted intent re-check naming `# Intent`.
- `governance-ledger.approval.md` records only metadata, owner words, and section hashes with no hand-written essay sections, and owner asks show only above-the-line content (keeping `Parts affected`, `Tasks`, test/doc tables, and unrelated follow-ups below the line unless requested).

**Not included**

- Replacing the four named paths with stateless mechanical gates or adding `govkit advance` (covered by `mechanical-gates-and-advance`).
- Changing planner session spawning or read limits (covered by `unified-planner-and-fast-execution`).
- Changing the testing standard's in-task red verification rule (no separate test-first commit rule exists).
- Modifying queued item `wanted-items-compatible` (kept untouched on the queue).

**Changed requirement, in planning**

#### Requirement: The owner is told what can be done next (R3)

When what is wanted has been worked out, the owner is shown the order the items can go in and a recommendation of which to do first, composed from item dependency data rather than a hand-written essay.

##### Scenario: The recommendation
- WHEN the items are put to the owner
- THEN the command composes the order and next-item recommendation from the items' dependencies and priority, and the owner's choice is recorded

##### Scenario: The recommendation (deleted)
- WHEN the items are put to the owner
- THEN the ask recommends what to work on next, from the dependencies and from what the owner has said matters most, and the owner's choice is recorded

**Changed requirement, in planning**

#### Requirement: A plan is only a draft until the owner approves it (R8)

Active changes live in one progressive `change.md` (`# Intent`, `# Plan`, `# Delivery`) while queued ideas stay lightweight; until the owner's yes that the work calls for, nothing is built or merged, so a no costs nothing to undo.

##### Scenario: Queued ideas stay lightweight
- WHEN an idea is queued for later work rather than started now
- THEN it is stored as a lightweight queued item without pre-generated `# Plan` or `# Tasks` sections

##### Scenario: A plan is being drafted
- WHEN an active change is being drafted in `change.md` and the owner has not yet given the yes the work calls for
- THEN nothing is built and nothing is merged; what exists is the progressive `change.md` artifact (with `# Intent`, and `# Plan` once unlocked, preserving task `Verify:` and `Where:` fields) and, where the kit has made the change's place, its branch

##### Scenario: A plan is being drafted (deleted)
- WHEN a plan is being drafted and the owner has not yet given the yes its path calls for: for simple work the yes to what is wanted, beyond it the yes to the plan
- THEN nothing is built and nothing is merged; what exists is the plan's draft and, where the kit has made the change's place, its branch, which holds nothing but what the plan's path has committed for its review

##### Scenario: The owner says no
- WHEN the owner does not approve the change
- THEN the `change.md` draft is deleted, and the change's branch with it where one was made

##### Scenario: The owner says no (deleted)
- WHEN the owner does not approve the plan
- THEN the drafts are deleted, and the change's branch with them where one was made

**Changed requirement, in owner-approvals**

#### Requirement: What is recorded as approved is what was shown (R6)

An owner's approval is recorded only when the relevant `change.md` section hashes (`# Intent`, `# Plan`, `# Delivery`) and approval metadata are unchanged since the check run before the owner was asked, and the approval record holds only metadata, owner words, and section hashes without hand-written essay sections.

##### Scenario: Editing another section does not invalidate an approved section
- WHEN `# Plan` or `# Delivery` is edited without changing `# Intent`
- THEN the `# Intent` section hash remains valid and no intent re-approval is triggered

##### Scenario: Above the line vs below the line
- WHEN the kit composes an owner ask from `change.md`
- THEN it shows only above-the-line owner content (intent outcome, Definition of Done, `Not included`, requirement deltas, `Ask:` decisions, `Simpler alternatives considered`, key risks, `owner`-confirmed scenarios, always-ask actions, and delivery diff/proof summary) while keeping `Parts affected`, `Tasks`, test/doc tables, research citations, and unrelated follow-ups below the line (committed and hash-tracked, shown only on request)

##### Scenario: The check passes
- WHEN the check passes
- THEN it prints the approval's summary as the text to put to the owner and records the hashes of the checked `change.md` sections

##### Scenario: The check passes (deleted)
- WHEN the check passes
- THEN it prints the approval's summary as the text to put to the owner

##### Scenario: A draft or approval changed after the check
- WHEN a checked `change.md` section or the approval changed after the last check
- THEN the owner route refuses, names which section changed, and says to check again and show the owner the changed text

##### Scenario: A draft or approval changed after the check (deleted)
- WHEN a draft or the approval changed after the last check
- THEN the owner route refuses, names what changed, and says to check again and show the owner the changed text

##### Scenario: Nothing changed since the check
- WHEN the checked section hashes are unchanged since the last check
- THEN the approval is recorded with the owner's words, section hashes, and the time the check ran, and nothing else is written after the answer

##### Scenario: Nothing changed since the check (deleted)
- WHEN everything is unchanged since the last check
- THEN the approval is recorded with the owner's words and the time the check ran, and nothing else is written after the answer

### Item 2 of 3: Replace four named paths with stateless mechanical gates and advance

- Capability: proportion (existing), planning (existing), completion (existing), owner-approvals (existing), review (existing), kit-text (existing)
- Depends on: item 1

**Why**

Four named paths (`in-place`, `simple`, `ask-first`, `review-first`), a 12.7 KB 4-way projected `planning.md`, and manual `record submit` + `route` transitions create path-jump bugs and heavy prompt ceremony. Pure mechanical gate functions with mechanical floors and one `govkit advance` command remove the branching while preserving verification rigor.

**What changes**

- Before locking the final gate-input schema, planning audits completed `plans/` ledgers and review findings to verify whether the three rating dimensions (`risk`, `openness`, `reach`) and their decision rules are still empirically predictive alongside mechanical observed signals, simplifying the rating dimensions if evidence warrants.
- Seven stateless mechanical gates (0. Intent, 1. Research, 2. Design Stop, 3. Plan Review, 4. Pre-Build Stop, 5. Execution, 6. Delivery Review, 7. Completion) evaluated from `change.md` section hashes and observed repository state replace the four named paths (`in-place`, `simple`, `ask-first`, `review-first`).
- Mechanical floors force isolated review whenever a change touches `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit.yaml`, or exceeds diff thresholds regardless of self-ratings; a one-way ratchet lets an agent escalate rigor post-Intent but never relax a gate without owner words.
- One transition command (`govkit advance <name>`) validates, commits, evaluates gates, auto-skips `none`/`skip` gates, dispatches reviewers or `loop.mjs`, and records compact `Govkit-Gate:` commit trailers instead of new prose templates; `record submit` is optional on the happy path.
- One compact additive-reveal planning card replaces the 4-way projected `planning.md` (Intent View before Gate 0 approval, unlocking Expanded View after Gate 0 while keeping Intent as a locked-by-default reference).
- Gate 7 auto-merges low-risk, localized, proof-only changes that have no manual owner scenarios, waivers, or kit-text limit raises (printing the diff and proof report), while keeping owner acceptance for all other changes.

**You will see**

- Planning includes an evidence-based audit of completed `plans/` ledgers and review findings validating the rating dimensions and gate decision rules before locking the gate schema.
- Running `govkit advance <name>` prints a 1-line gate trace, auto-skips unneeded gates, stops only at due owner gates (0, 2, 4, or 7), and writes `Govkit-Gate:` commit trailers.
- Touching `capabilities/`, `govkit/cards/`, `govkit/rules/`, or `govkit.yaml` always triggers isolated review at Gates 3 and 6 even with low self-ratings.
- A low-risk, localized, proof-only change with no manual scenarios or waivers auto-merges at Gate 7 and prints its diff and proof report.

**Not included**

- Keeping the initial session as active planner/executor instead of spawning a second planner, or replacing `read_limit` with a read-only budget (covered by `unified-planner-and-fast-execution`).
- Modifying or withdrawing queued item `automatic-in-place` (kept untouched on the queue).
- Periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).

### Item 3 of 3: Keep initial session as planner with fast in-context execution and research

- Capability: sessions (existing), execution (existing), research (existing), kit-text (existing)
- Depends on: item 2

**Why**

Spawning a second planner session at Intent approval creates cold-cache wake-ups and redundant context rebuilding on routine changes. Meanwhile, `read_limit: 3` is prose-only and asking a research worker requires drafting a multi-section `research.question` ledger entry first.

**What changes**

- After Gate 0 approval, the initial session stays the active planner/executor on the change's worktree/branch by default instead of spawning a second planner session; explicit hand-over (`govkit hand --unit planning`) remains available for high-reach work or session transfer.
- Gate 5 runs small, bounded, low-risk code edits (1–3 files, fast proof) in-context (building on `Where: here`), while Gate 6 automatically escalates to isolated delivery review if the actual diff exceeds the in-context threshold.
- The `read_limit: 3` rule is replaced by a read-only bash/file query budget (`rg`, `git log`, `wc -l`, bounded file reads) for planners, reserving research workers for broad cross-module audits or external sources.
- One command (`govkit research <name> "<question>" --where "<paths>"`) records the question and dispatches a research worker directly without hand-drafting `research.question.md`.

**You will see**

- Approving Gate 0 moves the current session onto the change's worktree without spawning a second planner session.
- A bounded 1–3 file low-risk edit runs in-context via Gate 5 and automatically escalates to isolated review at Gate 6 if the diff grows past the threshold.
- Running `govkit research <name> "<question>" --where "<paths>"` dispatches a research worker in one command, and planners can run read-only repo queries without hitting an arbitrary 3-file rule.

**Not included**

- Replacing the four named paths with stateless mechanical gates (covered by `mechanical-gates-and-advance`).
- External non-plan worker hand-over (`general-hand-over`) or scratch-run cleanup (`scratch-runs-leave-nothing`).
- Research completeness and review-packet citation rules (remains with `research-completeness`).
- Periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).

### Follow-ups taken up

- a-wanted-item-is-the-first-section-of-it-20261207 · for planning · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written · taken up by item single-change-artifact
- keep-execution-exceptions-and-approval-s-20261217 · for owner-approvals · Keep execution exceptions and approval scope in the progressive record · taken up by item single-change-artifact
- completion-s-record-can-say-follow-ups-r-20261207 · for completion · Completion's record can say 'Follow-ups raised: none' when the change raised one, and a follow-up named to the owner can be missing from the list · taken up by item single-change-artifact
- the-ask-to-accept-a-change-is-written-by-20261209 · for completion · The ask to accept a change is written by the agent and its text is recorded nowhere, unlike the asks about what is wanted and on the plan · taken up by item single-change-artifact
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · for owner-approvals · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown · taken up by item single-change-artifact
- stale-texts-after-levels-the-where-here-20261207 · for planning · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 · taken up by item mechanical-gates-and-advance
- add-a-check-mode-to-govkit-bin-text-limi-20261215 · for kit-text · Add a --check mode to govkit/bin/text-limits.mjs that exits non-zero when any entry is over, under, or missing from its limit · taken up by item mechanical-gates-and-advance
- add-a-failing-check-flag-to-govkit-bin-t-20261217 · for new capability · **Add a failing --check flag to govkit/bin/text-limits.mjs (kit-text / execution):** govkit/bin/lib/loop.mjs:120 invokes node govkit/bin/text-limits.mjs --check for structural verification of kit-text tasks, but govkit/bin/text-limits.mjs ignores --check and exits 0 even when compare() finds over/under/missing entries. Implementing --check (exiting 1 with describe(r) when !isClean(r)) would fix a silent pass gap in the execution loop. · taken up by item mechanical-gates-and-advance
- fix-changesbetween-in-govkit-bin-lib-tex-20261214 · for new capability · Fix changesBetween() in govkit/bin/lib/text-size.mjs:219 (and its callers in govkit/bin/lib/complete.mjs:284,397) to diff both govkit/text-limits.txt and govkit/start-limits.txt — currently raises in start-limits.txt are not reported or gated at completion under kit-text R2 (target: kit-text). · taken up by item mechanical-gates-and-advance
- start-independent-delivery-review-only-w-20261214 · for review · Start independent delivery review only with the terminal proof attached · taken up by item mechanical-gates-and-advance
- count-review-failure-rounds-separately-f-20261217 · for planning · Count review-failure rounds separately from execution replanning rounds · taken up by item mechanical-gates-and-advance
- require-necessity-before-escalating-a-fi-20261217 · for planning · Require necessity before escalating a finding into separate work · taken up by item mechanical-gates-and-advance
- calibrate-task-readiness-on-accepted-del-20261217 · for execution · Calibrate task readiness on accepted delivery cost · taken up by item mechanical-gates-and-advance
- the-route-not-accepted-wrote-none-under-20261209 · for completion · The route 'not accepted' wrote 'none' under Not accepted, dropping the [open] reason written in the completion draft, so the owner's reason is no finding · taken up by item mechanical-gates-and-advance
- the-rating-criteria-do-not-see-that-work-20261208 · for proportion · The rating criteria do not see that work on the instructions agents act on (cards, rules, the kit's own workflow) is harder and riskier than its size suggests, so its first look comes out too low and it starts on too weak a model · taken up by item mechanical-gates-and-advance
- the-ratings-rule-gives-no-anchor-for-mid-20261207 · for proportion · The ratings rule gives no anchor for "middle" and "high" on each risk question beyond the two floors · taken up by item mechanical-gates-and-advance
- for-simple-work-of-a-few-lines-with-a-co-20261207 · for review · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner · taken up by item unified-planner-and-fast-execution
- the-limit-on-what-a-planning-session-rea-20261208 · for research · The limit on what a planning session reads itself holds at any point of the work, not only before the first research hand-over · taken up by item unified-planner-and-fast-execution
- ensure-planners-use-govkit-hand-unit-res-20261215 · for research · Ensure planners use govkit hand --unit research instead of host-native invoke_subagent for governed research passes · taken up by item unified-planner-and-fast-execution
- optimize-whole-delivery-cost-with-warm-c-20261217 · for execution · Optimize whole delivery cost with warm context and bounded assignments · taken up by item unified-planner-and-fast-execution
- grep-downstream-test-fixtures-before-wri-20261213 · for planning · Grep downstream test fixtures before writing a correction pass that tightens a shared contract · taken up by item unified-planner-and-fast-execution
- open-ended-exploration-needs-its-own-way-20261208 · for research · Open-ended exploration needs its own way of working: the first research question states the need and asks what the host or the code already offers for it, and an option is not rejected as 'cannot be done' until it has been tried or is marked untried · taken up by item unified-planner-and-fast-execution

Planner: when you say yes, it starts on the low tier's low.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the tier follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted items are recorded, in this order: item 1, Collapse active item and plan into one progressive change artifact (single-change-artifact); item 2, Replace four named paths with stateless mechanical gates and advance (mechanical-gates-and-advance); item 3, Keep initial session as planner with fast in-context execution and research (unified-planner-and-fast-execution).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Record the updated follow-up links on `single-change-artifact`, `mechanical-gates-and-advance`, and `unified-planner-and-fast-execution` and stop (`intent approved`). Next work remains the owner-approved sequence (`#355`): finish `execution-cost-guard` (`execution-safety`), then `single-change-artifact`, then `mechanical-gates-and-advance`, then `unified-planner-and-fast-execution`.

How item 1 goes, the one to begin on: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## Actions that need a yes
none known

## How it was worked out
The owner asked to "dispatch a researcher to review the open follow ups and map them to the active item Sequence we are working on . Want to make sure we take up any relevent follow ups that can support the obejbtives of the current item sequence", and then confirmed: "Yeah, I want the follow-ups to be linked to those items for planning purposes so that the planner can assess how to incorporate them."

Only `## Follow-ups taken up` on the three queued items in the active sequence (`single-change-artifact`, `mechanical-gates-and-advance`, `unified-planner-and-fast-execution`) is updated; no item requirements or boundaries changed. `execution-cost-guard` is already in progress (`execution-safety`) and left untouched here (with `a-loop-record-is-only-as-safe-as-every-p-20261214` noted for its planner).

## Research relied on
- `#318`: prior 2026-12-16 follow-up triage for the 4 simplification items.
- `#355`: owner-approved planning order (`execution-cost-guard` -> `single-change-artifact` -> `mechanical-gates-and-advance` -> `unified-planner-and-fast-execution`).
- This session's three research reports (questions 1, 2, and 3): complete body-level audit of all 148 open follow-ups (88 across the 11 touched capabilities + 60 across `new capability`, `distribution`, `authority`, and `project-processes`) against the four active items.

## Capabilities and overlaps
No capability requirements changed. Overlaps with queued items (`automatic-in-place`, `verification-integrity`, `research-completeness`, `split-oversized-test-files`) remain untouched; their respective reassessment follow-ups stay deferred to those items. Adjacent loop/tooling follow-ups (`make-loop-write-list-misses-recoverable-20261217`, `re-run-stale-task-proof-commands-directl-20261217`, `carry-successful-retry-edits-into-the-ne-20261216`, `do-not-mark-unchanged-earlier-tasks-evid-20261215`) stay separate.

## Why these items
No new items were created; this updates only the `Follow-ups taken up` links on the three already-approved queued items in the active sequence so each item's planner sees and assesses the relevant follow-ups when planning starts.

## What comes next
Record the updated follow-up links on `single-change-artifact`, `mechanical-gates-and-advance`, and `unified-planner-and-fast-execution` and stop (`intent approved`). Next work remains the owner-approved sequence (`#355`): finish `execution-cost-guard` (`execution-safety`), then `single-change-artifact`, then `mechanical-gates-and-advance`, then `unified-planner-and-fast-execution`.

---

entry: 91
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-17
session: 24511bb5-1fa5-48c7-9432-68184223488d
authority: Yes
base: 49d5dbe1b
summary: Add a separate researcher worker profile and use it by default for research
concerns: researcher-profile (model-selection)
checked: 2026-12-17T14:13:13.593Z
recorded: 2026-12-17T14:14:31.116Z


## Approved
- item researcher-profile

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Extends the worker-ceiling allowlist for research hand-overs, touching a safety guard (at least middle)
- Openness: low: One clear design settled with the owner: workers.researcher for research only, unit-specific ceiling
- Reach: middle: Touches a few interconnected parts of model-selection, settings, hand-over, plan checking, and docs

### Item 1 of 1: Add a separate researcher worker profile for research

- Capability: model-selection (existing)
- Depends on: nothing

**Why**

Today, research hand-overs share the default `executor` worker profile with ordinary tasks. Changing that default to a stronger model affects tasks too, leaving no way to configure research independently.

**What changes**

- A new `researcher` worker profile is available alongside `executor` and `strong-executor`, configurable per host, per project, and inside named profile sets.
- Research hand-overs run on `researcher` by default (shipping with the same default model and effort as `strong-executor`).
- Plan tasks stay on `executor` by default or `strong-executor` with a stated reason; they cannot select `researcher`.
- Research hand-overs are allowed to run on `researcher` (at or below its configured effort) without an owner exception, while overrides outside that still require an owner exception; task hand-overs remain capped at `executor` and `strong-executor`.

**You will see**

- `govkit models` lists `researcher` under worker profiles and shows it as the default profile for research.
- Handing over a research question with no model override launches the worker on `researcher`, while tasks continue launching on `executor` (or `strong-executor` when justified).

**Not included**

- Changing how plan tasks choose between `executor` and `strong-executor` or allowing tasks to use `researcher`.
- Adding a separate `roles.researcher` role or changing how `models.worker` overrides apply.
- Rewriting research completeness or one-command research dispatch (covered by `research-completeness` and `unified-planner-and-fast-execution`).

Planner: when you say yes, it starts on the medium tier's medium.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the tier follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Add a separate researcher worker profile for research (researcher-profile).

Recommended next step: Start planning `researcher-profile` next (no dependencies).

How it goes: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.
## Actions that need a yes
none known

## How it was worked out
The owner asked whether research uses `strong-executor`, then asked to create a separate `researcher` profile for research and chose Option 1 (`workers.researcher` worker profile) over a separate `roles.researcher` role. After research mapped the dispatch, settings, and ceiling surfaces, the owner confirmed: `workers.researcher` is for research only (tasks stay on `executor`/`strong-executor`), research hand-overs are allowed on `researcher` (at or below its configured effort) without an exception while tasks stay capped at `executor`/`strong-executor`, and the intent may rely on the research report even though it stopped at its budget.

## Research relied on
- `#372` / `#373` (drafted question & report in this action): mapped `models-core.mjs`, `profiles.mjs`, `models.mjs`, `config.mjs`, `hand.mjs`, `plan.mjs`, `capabilities/model-selection.md` R2/R3, and item overlaps; confirmed the ceiling is a tuple allowlist rather than an ordinal comparison.

## Capabilities and overlaps
- `model-selection`: owns worker profiles, default slot selection, and worker launch ceilings (R2 and R3). No new capability is needed.
- Overlaps kept apart: `automatic-in-place` (stale; touches R2 for in-place work, not research profiles), `research-completeness` (governs research completeness and dispatch recovery, not model selection), and `unified-planner-and-fast-execution` (waiting; adds one-command research dispatch, which will inherit the `researcher` default).

## Why these items
One item (`researcher-profile`) delivers the complete, independently acceptable outcome of adding `workers.researcher` and defaulting research hand-overs to it.

## What comes next
Start planning `researcher-profile` next (no dependencies).

---

entry: 92
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: yes
base: 49b9f6074
summary: Revise mechanical-gates-and-advance item to reconcile proportion R2/R3 and add review R4/R8 requirement deltas
concerns: mechanical-gates-and-advance (proportion, planning, completion, owner-approvals, review, kit-text)
checked: 2026-12-17T18:23:44.582Z
recorded: 2026-12-17T18:23:53.794Z


## Approved
- item mechanical-gates-and-advance

## Shown to the owner
### Item 1 of 1: Replace four named paths with stateless mechanical gates and advance (updated)

**What changes (updated)**

- Before locking the final gate-input schema, planning audits completed `plans/` ledgers and review findings to verify whether the three rating dimensions (`risk`, `openness`, `reach`) and their decision rules are still empirically predictive alongside mechanical observed signals, simplifying the rating dimensions if evidence warrants.
- Seven stateless mechanical gates (0. Intent, 1. Research, 2. Design Stop, 3. Plan Review, 4. Pre-Build Stop, 5. Execution, 6. Delivery Review, 7. Completion) declared in a configurable, schema-validated `govkit/config/gates.yaml` object and evaluated from `change.md` section hashes and observed repository state replace the four named paths (`in-place`, `simple`, `ask-first`, `review-first`).
- Mechanical floors force isolated review whenever a change touches `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`, or exceeds diff thresholds regardless of self-ratings; a one-way ratchet lets an agent escalate rigor post-Intent but never relax a gate without owner words.
- One transition command (`govkit advance <name>`) validates, commits, evaluates gates from `govkit/config/gates.yaml`, auto-skips `none`/`skip` gates, dispatches reviewers or `loop.mjs`, and records compact `Govkit-Gate:` commit trailers instead of new prose templates; `record submit` is optional on the happy path.
- A human-readable inspector (`govkit framework [gates|cards|rules|records|profiles]`) renders the declarative `# Gates` schema alongside cards, rules, records, and profiles so owners can inspect and modify gate rules without editing source code.
- One compact additive-reveal planning card replaces the 4-way projected `planning.md` (Intent View before Gate 0 approval, unlocking Expanded View after Gate 0 while keeping Intent as a locked-by-default reference).
- Gate 7 auto-merges low-risk, localized, proof-only changes that have no manual owner scenarios, waivers, or kit-text limit raises (printing the diff and proof report), while keeping owner acceptance for all other changes.

**You will see (updated)**

- Planning includes an evidence-based audit of completed `plans/` ledgers and review findings validating the rating dimensions and gate decision rules before locking the gate schema.
- Running `govkit advance <name>` prints a 1-line gate trace, auto-skips unneeded gates, stops only at due owner gates (0, 2, 4, or 7), and writes `Govkit-Gate:` commit trailers.
- Touching `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, or `govkit.yaml` always triggers isolated review at Gates 3 and 6 even with low self-ratings.
- Running `govkit framework [gates|cards|rules|records|profiles]` prints a readable Markdown view of the declarative gate schema (`govkit/config/gates.yaml`), cards, rules, records, and profiles.
- A low-risk, localized, proof-only change with no manual scenarios or waivers auto-merges at Gate 7 and prints its diff and proof report.

**Requirements (updated)**

Updated requirements in proportion, planning, completion, owner-approvals, review.

Unchanged sections omitted: Why, Not included.

### If you say yes

- The wanted item is recorded: item 1, Replace four named paths with stateless mechanical gates and advance (mechanical-gates-and-advance).

---

entry: 93
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-17
session: 4efcafe7-23fa-47d5-8619-e16c817776b9
authority: Yes
base: 1c60b9765
summary: Intent approved for updated unified-planner-and-fast-execution with unified gate rules, plain-English gate overview, and fast in-context execution and research
concerns: unified-planner-and-fast-execution (sessions, proportion, execution, research, kit-text)
checked: 2026-12-17T23:09:33.709Z
recorded: 2026-12-17T23:12:41.164Z


## Approved
- item unified-planner-and-fast-execution

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Changes core gates, review/approval sequencing, and agent-facing instructions (reversible in git, caught by tests)
- Openness: middle: Design space had several viable options for minimal governed flow and per-task execution criteria, now settled
- Reach: high: Touches core gate policy, evaluator, framework output, session ownership, research CLI, and cards used by every change

### Item 1 of 1: Single-session planner with unified named gates, fast execution and research (updated)

- Title updated from: Keep initial session as planner with fast in-context execution and research
- Capability (updated): sessions (existing), proportion (existing), execution (existing), research (existing), kit-text (existing)

**Why (updated)**

Spawning a second planner session at Intent approval wastes time on cold starts while `gates.yaml` relies on brittle file-count cutoffs and opaque gate numbers (`Gate 0`–`Gate 7`). Planners also lack one consistent per-task execution rule and must hand-draft `research.question` entries to dispatch research.

**What changes (updated)**

- **Single Intent-phase workspace/session decision:** Evaluated mechanically at Intent (Gate 0) from already-known facts: when `risk = low`, `openness = low`, `reach = low`, and no protected surface is touched, the initial session stays active without spawning a second planner or separate workspace; otherwise (`risk/openness/reach >= middle` or protected surface), the kit opens a dedicated workspace with the planner living there. (If an in-context change later needs a worker or isolated review, a workspace can be created lazily for that worker.)
- **Ultra-light planning aligned on `reach = low`:** Retire the `localized` file/task-count proxy. When `risk = low`, `openness = low`, `reach = low`, and no protected surface is touched (the same boundary already used for Completion auto-merge), the same session writes an ultra-light `# Plan` (brief task + proof), Plan Review is skipped, and Intent approval satisfies Build Approval (no second stop before execution).
- **Research after planning scope:** Replace the arbitrary `inline_max_files: 3` rule with a bounded read-volume budget (`rg`, `git log`, `wc -l`, targeted line-range reads). After drafting its research plan, the planner runs targeted lookups inline within the read-volume guardrail and dispatches broad sweeps, unknown-surface discovery, large reads, or external sources (`min(risk, openness) >= middle`) to a fresh worker via one-command `govkit research <name> "<question>" --where "<paths>"`.
- **One unified per-task execution rule (same for initial tasks and post-review fixes):** Evaluated in `gates.yaml` / `gates-core.mjs` without file counts or pre-execution diff-line guesses:
  - **Mechanical worker-forcing checks (pre-execution):** `>= 3` pending tasks forces `loop`; `verify != command`, protected policy/spec files (`capabilities/`, `AGENTS.md`, `govkit/config/gates.yaml`), or `risk = high` forces `worker`.
  - **Warm-context `Where: here` declaration:** Decided primarily once at the end of planning (especially when Plan Review is skipped and execution follows immediately while context is warm, or right after reading a targeted review finding), declaring the exact known edit boundary and warm anchor (1–3 localized hunks or one uniform mechanical transform) with fast command proof.
  - **Mechanical post-hoc Verification (Gate 6):** Inspects the actual `git diff` (lines, hunks, files, unplanned files, protected surfaces) and proof command; automatically escalates to an isolated fresh reviewer whenever the diff exceeds post-hoc thresholds, touches a protected surface, is `risk >= middle`, or used the warm-context anchor on non-low-risk work.
- **Plain-English gate names and generated overview:** Name all eight gates in plain English (`Intent`, `Research`, `Planning`, `Plan Review`, `Build Approval`, `Execution`, `Verification`, `Completion`) and update `govkit framework gates` to generate a plain-English overview of each gate's name, criteria and logic, decision, and consequences directly from the live gate policy.

**You will see (updated)**

- Running `govkit framework gates` prints a plain-English overview of every named gate (`Intent` through `Completion`), its criteria/logic, the decision it makes, and its consequences—generated directly from the live framework.
- Low-risk, low-openness, low-reach, unprotected changes stay in one session, write an ultra-light plan with no plan review or second stop, run in-context right after planning, and verify via command proof + delivery ledger entry; anything `middle`/`high` or protected opens a dedicated workspace and runs full planning and review.
- Every task (initial or post-review fix) uses the same mechanical pre-execution worker-forcing checks, structured warm-context declaration, and automatic post-hoc `git diff` (lines/hunks/files) escalation at Verification.
- Running `govkit research <name> "<question>" --where "<paths>"` dispatches a research worker in one command, and planners decide inline vs. worker from their research plan and read-volume budget.

**Not included (updated)**

- Ripping `# Plan` out of `change.md`, `deliver`, or `complete` (ultra-light `# Plan` preserves compatibility with much lower risk).
- Grouping post-review finding corrections into a single correction task instead of reopening multiple original tasks (filed as follow-up `group-post-review-finding-corrections-in-20261217`).
- Removing the owner's explicit `direct` change override.
- External non-plan worker hand-over (`general-hand-over`), scratch-run cleanup (`scratch-runs-leave-nothing`), or research completeness rules (`research-completeness`).

**Requirements (updated)**

Updated requirements in sessions, proportion, execution, research.

Planner: when you say yes, it starts on the high tier's high.planner (antigravity · gemini-4-neon · medium), picked by the ratings: openness middle, reach high (the tier follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Single-session planner with unified named gates, fast execution and research (unified-planner-and-fast-execution).

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.

---

entry: 94
kind: withdrawn
record: governance-ledger
action: planning
route: withdrawn
date: 2026-12-18
session: d6e4c587-db82-4ce4-905b-22fde8428f7b
authority: approve ALL (withdraw and drop completion-item-blob; its fix is already on main)
base: 9343eb068
summary: the plan completion-item-blob was withdrawn; nothing was committed on change/completion-item-blob, so it was removed
concerns: completion-item-blob

> Any section may be answered "not applicable: <why>".

## What was withdrawn
The plan completion-item-blob, for the items completion-item-blob. Nothing was committed on change/completion-item-blob, so the command removed the branch, its worktree, its drafts and its workspaces.

---

entry: 95
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-18
session: d6e4c587-db82-4ce4-905b-22fde8428f7b
authority: yes
base: 7420b9fa7
summary: Approve intent for loop-correctness-and-recovery (immutable completed tasks with in-code proof refresh, grouped post-review remediation, per-task/per-phase 2-round reset, recoverable non-protected write-list misses, and R9 metadata hashing)
concerns: loop-correctness-and-recovery (execution, review, planning)
checked: 2026-12-18T15:40:06.987Z
recorded: 2026-12-18T15:43:34.792Z

## Approved
- item loop-correctness-and-recovery

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Changes execution-loop verification, write-boundary recovery, delivery-remediation routing, and owner-stop round counting; isolated on a branch with tests and independent delivery review, keeping protected-surface and proof gates intact
- Openness: middle: Core outcomes are agreed by the owner, while exact recovery mechanics for out-of-scope edits, grouped remediation structure, and section-hash migration are settled in planning
- Reach: high: Touches core execution, delivery, finding-round, action-routing, and section-hash modules plus capability specs and fast/slow test suites

### Item 1 of 1: Make the execution loop recover cleanly without reopening completed tasks

- Capability: execution (existing), review (existing), planning (existing)
- Depends on: nothing

**Why**

Today the execution loop re-dispatches fresh worker sessions for already-completed tasks whenever a later task edits a shared file, reopens multiple original tasks for delivery-review fixes, trips the two-round owner stop across unrelated tasks, and hard-blocks on small non-protected write-list or metadata omissions. This wastes tokens, multiplies worker sessions, and interrupts the owner for routine recoverable issues.

**What changes**

- Completed, verified tasks stay immutable: when a later task touches a shared file or appends new tasks, stale proofs on unchanged earlier tasks are re-run directly in code instead of spawning a new worker session; only a failing proof triggers a new fix task.
- Post-review delivery findings are dispatched as one new grouped remediation task with per-finding traceability rather than reopening completed original tasks.
- The two-round owner-stop counter for execution resets whenever a task completes and moves to the next task or when the change advances to a new phase, and already-passing task evidence is never stamped as blocked when a later task stops the loop.
- Non-protected write-list misses recover safely without tripping an owner stop or an unnecessary plan review, successful edits from an earlier retry carry into the next task's authorized paths, and non-protected plan metadata edits stay outside the protected meaning hash.

**You will see**

- A multi-task loop run where later tasks touch shared files finishes without re-spawning worker sessions for already-completed tasks; stale proofs are refreshed directly in code.
- After a delivery review with findings, one new remediation task fixes the findings while earlier task history stays intact.
- Blocking once on task 1 and succeeding on retry resets the execution stop counter going into task 2, and a non-protected write-list or metadata adjustment recovers without an extra plan review or owner interruption.

**Not included**

- Closing non-filed/blocked loop worker sessions and prior loop terminals, running the loop detached with a status log, and slimming task-worker packets (planned next as `loop-hygiene-and-lean-packets`).
- Verification hardening, research `answers:` validation, and cost measurement updates (planned separately after the parallel research-outside-planning change lands).
- Compact owner-ask formatting and visual explorer UI (independent follow-up item).
- Any weakening of protected-surface walls, independent proof checks, or owner-authority stops.

### Follow-ups taken up

- reset-the-2-round-owner-stop-counter-per-20261218 · for execution · Reset the 2-round owner-stop counter per task when a task completes and moves to the next · taken up by item loop-correctness-and-recovery
- re-run-stale-task-proof-commands-directl-20261217 · for execution · Re-run stale task Proof commands directly in code before spawning a worker · taken up by item loop-correctness-and-recovery
- do-not-mark-unchanged-earlier-tasks-evid-20261215 · for review · Do not mark unchanged earlier tasks evidence-stale when a plan revision appends new tasks · taken up by item loop-correctness-and-recovery
- group-post-review-finding-corrections-in-20261217 · for review · Group post-review finding corrections into one correction task instead of reopening multiple original tasks · taken up by item loop-correctness-and-recovery
- dispatch-delivery-review-remediation-as-20261217 · for execution · Dispatch delivery-review remediation as one combined worker unit instead of reopening individual tasks · taken up by item loop-correctness-and-recovery
- make-loop-write-list-misses-recoverable-20261217 · for execution · Make loop Write-list misses recoverable without tripping the 2-block owner stop · taken up by item loop-correctness-and-recovery
- exclude-non-protected-plan-metadata-part-20261217 · for planning · Exclude non-protected plan metadata (Parts affected, Kit text proof, Research relied on) from plan.meaning hash so task-only corrections do not trigger extra plan reviews · taken up by item loop-correctness-and-recovery
- carry-successful-retry-edits-into-the-ne-20261216 · for execution · Carry successful retry edits into the next loop task’s authorized paths · taken up by item loop-correctness-and-recovery
- update-stale-profile-names-in-capabiliti-20261217 · for new capability · **Update stale profile names in capabilities/execution.md (execution):** Requirement R7, Scenario Profile-bounded cold retries and escalation (capabilities/execution.md:88) still names (normal-planner, strong-architect) as examples of expensive judgment/architect profiles taking zero retries; update that requirement text in a small execution follow-up once difficulty-model-pairs lands. · taken up by item loop-correctness-and-recovery

Planner: when you say yes, it starts on the high tier's high.planner (antigravity · gemini-4-neon · medium), picked by the ratings: openness middle, reach high (the tier follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Make the execution loop recover cleanly without reopening completed tasks (loop-correctness-and-recovery).

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.

---

entry: 96
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-18
session: d6e4c587-db82-4ce4-905b-22fde8428f7b
authority: yes
base: 7420b9fa7
summary: Queue the remaining three priority items (loop-hygiene-and-lean-packets, owner-ux-and-visual-explorer, verification-hardening-and-research-citations) on hold
concerns: loop-hygiene-and-lean-packets (sessions, execution, kit-text); owner-ux-and-visual-explorer (owner-approvals, proportion, planning); verification-hardening-and-research-citations (review, research, completion)
checked: 2026-12-18T15:47:49.746Z
recorded: 2026-12-18T15:51:18.763Z

## Approved
- item loop-hygiene-and-lean-packets
- item owner-ux-and-visual-explorer
- item verification-hardening-and-research-citations

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Session/terminal cleanup and detached loop execution touch worker lifecycle and host cleanup safeguards, isolated on a branch with tests
- Openness: low: All three queued items have clear owner-agreed outcomes; exact details are planned when each item starts
- Reach: middle: Touches loop, hand, launch, and task-packet modules plus tests; items are queued on hold without opening a branch yet

### Item 1 of 3: Harden verification checks, research citations, and cost measurement

- Capability: review (existing), research (existing), completion (existing)
- Depends on: nothing

**Why**

CLI/workflow changes can still pass delivery review on mocked tests alone, research workers can write invalid `answers:` numbers that silently omit reports from review packets, CLI flags can silently fail with `unknown option`, and cost measurement misses many worker logs and newer models.

**What changes**

- CLI and workflow changes require a real, non-mocked end-to-end smoke check before delivery review passes, and an independent delivery review that raised substantive findings or lacked completed checks requires an independent re-review rather than falling back to the planner's context.
- Submitting research validates `answers:` against open question entry IDs and rejects citing unanswered `question` entries in `Research relied on` so review packets never silently drop research reports.
- A structural test guards every CLI flag across command definitions against silent `unknown option` failures, and `govkit measure` discovers current host worker logs and prices active models accurately.

**You will see**

- Delivery review on CLI/workflow changes records a real non-mocked smoke run, and substantive independent findings receive an independent re-review.
- Invalid research `answers:` IDs or citing a `question` instead of its `report` is refused at submit/check time.
- `govkit measure` reports complete session token and cost totals without missing active worker logs or model prices.

**Not included**

- Reworking research-outside-planning lifecycle (handled in the owner's parallel change; this item runs after that change lands).
- Execution loop correctness, recovery, or session hygiene (`loop-correctness-and-recovery`, `loop-hygiene-and-lean-packets`).
- Owner-ask formatting or visual explorer (`owner-ux-and-visual-explorer`).

### Item 2 of 3: Clean up loop sessions, run detached, and slim task packets

- Capability: sessions (existing), execution (existing), kit-text (existing)
- Depends on: loop-correctness-and-recovery

**Why**

Failed, retried, or blocked loop workers and prior loop terminals accumulate in the host workspace, the loop opens a blank terminal tab that prints nothing until it exits, and every task worker receives ~60% irrelevant planner-only rules and standards. This clutters workspaces and wastes tokens on every task.

**What changes**

- Non-filed, failed, retried, partly-done, or blocked loop worker sessions (once safely terminal) and prior ended loop terminals are closed automatically while retaining their readable logs and preserving unresolved-worker safeguards.
- The execution loop runs as a detached background process by default instead of opening a blank terminal tab, streaming live per-task progress to a durable status log readable via `govkit loop status` and `govkit status`.
- Task workers receive a lean, unit-specific packet containing only the task, pinned terms, worker-relevant rules/standards, and result contract—stripping planner-only rules, multi-unit route descriptions, and irrelevant standards.

**You will see**

- After a multi-task loop run with retries or blocks, no stale worker sessions or old loop terminal tabs remain open in your workspace, and logs remain readable.
- Running a loop creates no blank terminal tab; `govkit loop status` and `govkit status` show live task progress, attempts, and blockers.
- Task worker packets shrink substantially by removing planner-only rules and irrelevant standards while keeping all task authority and proof terms intact.

**Not included**

- Task immutability, in-code stale proof refresh, grouped post-review remediation, 2-round counter resets, or Write-list recovery (handled in `loop-correctness-and-recovery`).
- Visual explorer UI or compact owner-ask stops (handled in `owner-ux-and-visual-explorer`).
- Verification hardening, research `answers:` validation, or cost measurement updates (handled in `verification-hardening-and-research-citations`).

### Item 3 of 3: Compact owner asks, sequence saving, and visual framework explorer

- Capability: owner-approvals (existing), proportion (existing), planning (existing)
- Depends on: nothing

**Why**

Owner approval stops print verbose line-by-line diffs and repeated blocks, approving a proposed sequence can save only the first item and drop the rest of the strategy work, and there is no unified visual view of cards, gates, rules, flow, and live loop status.

**What changes**

- Owner-ask stops become more compact: ratings/risks collapse cleanly, non-increasing kit-text sizes summarize in one line, `revisedShown` shows concise highlights instead of noisy line-by-line diffs, and scenario rows format readably.
- When planning proposes a multi-item sequence at Intent, the default approval saves the entire sequence together (items, ordering, research links, and taken-up follow-ups) while opening only the first item.
- A visual explorer unites cards, gates, rules, overall workflow, and live detached loop status in one inspectable view.

**You will see**

- Shorter, easier-to-scan owner-ask stops with concise revision highlights and readable scenario summaries.
- Saying yes to a proposed sequence at Intent records every item in the sequence on the queue with its research and follow-ups preserved.
- Opening the visual explorer shows the live gate flow, cards, rules, and current loop status together.

**Not included**

- Changing gate thresholds, mechanical floors, or approval authority rules.
- Execution loop recovery or session cleanup (`loop-correctness-and-recovery`, `loop-hygiene-and-lean-packets`).
- Verification hardening or research citation validation (`verification-hardening-and-research-citations`).

### Follow-ups taken up

- close-non-filed-partly-done-blocked-loop-20261217 · for sessions · Close non-filed/partly-done/blocked loop worker sessions and prior blocked loop terminals automatically · taken up by item loop-hygiene-and-lean-packets
- make-owner-ask-stops-more-compact-collap-20261217 · for owner-approvals · Make owner-ask stops more compact: collapse ratings/risks, summarize non-increasing kit-text size, and tighten choice block · taken up by item owner-ux-and-visual-explorer
- show-concise-highlights-instead-of-line-20261217 · for owner-approvals · Show concise highlights instead of line-by-line diffs in revisedShown and format scenario rows readably · taken up by item owner-ux-and-visual-explorer
- build-a-visual-explorer-uniting-cards-ga-20261218 · for proportion · Build a visual explorer uniting cards, gates, rules, and overall flow · taken up by item owner-ux-and-visual-explorer
- default-intent-approval-to-saving-the-en-20261218 · for planning · Default Intent approval to saving the entire proposed item sequence together with its research and taken-up follow-ups · taken up by item owner-ux-and-visual-explorer
- require-a-real-non-mocked-end-to-end-smo-20261217 · for review · Require a real non-mocked end-to-end smoke run before delivery review passes on CLI/workflow changes · taken up by item verification-hardening-and-research-citations
- validate-research-answers-against-open-q-20261217 · for new capability · **Validate research answers: against open question entry IDs and block citing question entries in Research relied on (research):** In #358 and #359, workers wrote answers: 1 and answers: 2 instead of 356 and 357, leaving questions #356/#357 open and letting plan.md cite open questions instead of reports (which caused hand.mjs to omit the reports from the review packet). Validating answers: against open question entry numbers on record submit and checking that Research relied on cites report/note entries in checkPlanRefs would prevent this class of packet omission. · taken up by item verification-hardening-and-research-citations
- improve-govkit-bin-lib-hand-mjs-research-20261214 · for new capability · Improve govkit/bin/lib/hand.mjs research-citation resolution so that citing a kind: question entry either warns at plan check or automatically pulls its answering kind: report entry into review packets, preventing silent omission of cited research under R5. · taken up by item verification-hardening-and-research-citations
- add-a-structural-test-in-tests-govkit-or-20261215 · for new capability · Add a structural test in tests/govkit/ (or consolidate option metadata in govkit/bin/govkit.mjs) verifying that every option named in allowed and FOLLOW is registered in VALUE or SWITCH, so new CLI flags cannot silently fail with unknown option when added to allowed alone. · taken up by item verification-hardening-and-research-citations

Planner: when you say yes, it starts on the medium tier's medium.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the tier follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, Harden verification checks, research citations, and cost measurement (verification-hardening-and-research-citations); item 2, Clean up loop sessions, run detached, and slim task packets (loop-hygiene-and-lean-packets); item 3, Compact owner asks, sequence saving, and visual framework explorer (owner-ux-and-visual-explorer).

How item 1 goes, the one to begin on: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.

---

entry: 97
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-18
session: dc647865-ec63-45be-917e-9975ac1b49d0
authority: 1
base: 7420b9fa7
summary: Approve research-anytime intent: standalone govkit research available at any time, committing Q&A to the shared research record on return.
concerns: research-anytime (research, sessions, kit-text)
checked: 2026-12-18T15:29:48.606Z
recorded: 2026-12-18T15:52:57.318Z


## Approved
- item research-anytime

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Changes agent-facing always-on rules and commits standalone research directly to records:research.md
- Openness: middle: Problem allowed several designs (rule-only vs standalone CLI vs general-hand-over reuse)
- Reach: middle: Touches CLI parsing, research dispatch, hand-over return filing, records commit/numbering, always-on rules, and tests

### Item 1 of 1: Dispatch research workers at any time without opening a plan

- Capability: research (existing), sessions (existing), kit-text (existing)
- Depends on: nothing

**Why**

Today, `govkit research` only works inside an open planning session, so read-only discovery before deciding whether to make a change either runs expensively inline or forces a fake planning draft whose reports are never committed if no change follows.

**What changes**

- Any session can dispatch a research worker with one command even when no planning session is open, without creating a planning draft, item, or worktree.
- When a standalone research worker finishes, the standard next command validates its report, commits both the question and the report directly to the shared research record with matching entry numbers, and closes the worker.
- Any later planning session can list, inspect, and cite those committed research entries immediately without re-running the investigation.
- The always-on agent rules direct any session to hand broad repository sweeps, log audits, or multi-file investigations to a research worker even before a change is decided.
- Existing plan-scoped research dispatch inside an open planning session continues working unchanged and does not collide with standalone research.

**You will see**

- From the primary checkout with no open planning session, running `govkit research "<question>"` dispatches a research worker and prints its name and expected time without creating a planning draft folder.
- When the worker finishes, running `govkit next` commits the question and report to the shared research record with the report's `answers` referencing the committed question entry number, prints the entry numbers, and closes the worker.
- Running `govkit research list` / `govkit research show <n>` or starting a later planning session displays and lets the planner cite that committed report immediately.

**Not included**

- External project tools handing arbitrary non-research instructions outside the kit (`general-hand-over` covers that and leaves kit records untouched).
- Research completeness validation or loop-managed research recovery (`research-completeness` covers those).
- Changing how plan-scoped planning drafts commit their research at route boundaries.

Planner: when you say yes, it starts on the medium tier's medium.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness middle, reach middle (the tier follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Dispatch research workers at any time without opening a plan (research-anytime).

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.

---

entry: 98
kind: approval
record: governance-ledger
action: planning
route: plan written
date: 2026-12-18
session: 8d32181c-b725-442b-82b4-7d5da1ca8ce8
authority: approve.
base: 63e8d1ff3
summary: Updated loop-correctness-and-recovery item so safe non-overlapping Proof-verified write-list extensions auto-continue (reviewed at loop end) while uncovered, overlapping, or undeclared non-protected misses pause before accepting without a plan review or blocked round
concerns: loop-correctness-and-recovery (execution, review, planning)
checked: 2026-12-18T16:33:19.115Z
recorded: 2026-12-18T16:35:44.692Z


## Approved
- item loop-correctness-and-recovery

## Shown to the owner
### Item 1 of 1: Make the execution loop recover cleanly without reopening completed tasks (updated)

**What changes (updated)**

- Completed, verified tasks stay immutable: when a later task touches a shared file or appends new tasks, stale proofs on unchanged earlier tasks are re-run directly in code instead of spawning a new worker session; only a failing proof triggers a new fix task.
- Post-review delivery findings are dispatched as one new grouped remediation task with per-finding traceability rather than reopening completed original tasks.
- The two-round owner-stop counter for execution resets whenever a task completes and moves to the next task or when the change advances to a new phase, and already-passing task evidence is never stamped as blocked when a later task stops the loop.
- Workers may declare extra non-protected files with a reason in their return: if the extra files do not overlap any remaining task's `Write:`/`Read:` and are directly verified by the task's `Proof:`, the loop accepts them on passing proof and surfaces them once for consolidated planner review at loop end (and delivery review); if an extra non-protected file is uncovered production code, overlaps a later task, or is undeclared, the loop leaves work intact and pauses before accepting so the planner can review and accept without re-running the worker (no plan review or blocked round); protected/unsafe/`Write: none` edits remain hard stops, successful retry edits carry into the next task's authorized paths, and non-protected plan metadata edits stay outside the protected meaning hash.

**You will see (updated)**

- A multi-task loop run where later tasks touch shared files finishes without re-spawning worker sessions for already-completed tasks; stale proofs are refreshed directly in code.
- After a delivery review with findings, one new remediation task fixes the findings while earlier task history stays intact.
- Blocking once on task 1 and succeeding on retry resets the execution stop counter going into task 2; safe non-overlapping `Proof:`-verified write-list extensions continue without pausing and are reviewed at loop end, while uncovered, overlapping, or undeclared non-protected misses pause cleanly before accepting (work intact, no worker re-run if approved, no plan review or blocked round).

**Requirements (updated)**

Updated requirements in execution, review.

Unchanged sections omitted: Why, Not included.

### If you say yes

- The wanted item is recorded: item 1, Make the execution loop recover cleanly without reopening completed tasks (loop-correctness-and-recovery).

---

entry: 99
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-18
session: 52ada0b9-de70-4d4e-8b59-af3bf1ce0172
authority: yes
base: cf0786646
summary: Enforce level-aware and post-review-approval plan-review freshness, refuse unnecessary isolated plan-review hand-overs, and seed Phase 1 ratings into the monotonic ratchet.
concerns: plan-review-freshness-and-ratchet (review, proportion)
checked: 2026-12-18T17:41:06.442Z
recorded: 2026-12-18T17:43:54.414Z

## Approved
- item plan-review-freshness-and-ratchet

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Changes review/approval sequencing (freshPlanDecision, plan-review hand-over guard) and core rating ratchet; isolated on a branch with tests and independent review
- Openness: middle: Plan-review freshness and hand-over guard have clear behavior, while exact persistence format for seeding Phase 1 ratings onto the change branch has a few design alternatives to settle in planning
- Reach: middle: Touches several coupled core govkit/bin/lib modules (action-core, plan-state, action, hand, level, level-core), two capability files (review, proportion), and focused tests

### Item 1 of 1: Enforce plan-review freshness and Phase 1 rating ratchet

- Capability: review (existing), proportion (existing)
- Depends on: nothing

**Why**

Today, raising a plan's openness after a pre-approval review or approving a changed Meaning after a pre-approval review fails to trigger a fresh challenge review, while a planner can still hand out unnecessary isolated plan reviews when an in-context re-check is due. In addition, Phase 1 ratings live only in the intake session's start record, allowing a new planner worktree to lower a Phase 1 rating without owner approval.

**What changes**

- A fresh independent plan review is required whenever the review level rises above prior independent reviews (for example, from `review` to `challenge`), or when a plan receives its first Meaning approval after a pre-approval review changed the Meaning without an approved in-context re-check.
- Handing a plan review to an isolated reviewer is refused when no fresh review is due, directing the planner to re-review in context unless the owner explicitly requested a fresh review.
- Phase 1 ratings are persisted onto the change branch when planning starts in a change worktree and seed the monotonic rating ratchet, so no Phase 1 rating can be lowered without the owner's words.

**You will see**

- Raising `openness` from `low` to `middle` after a `review`-level plan review triggers a full fresh `challenge` plan review automatically, matching the approval text.
- Attempting to hand out an isolated plan review when only an in-context re-check is due fails cleanly with guidance to re-review in context.
- Attempting to lower a Phase 1 rating in a newly opened planner worktree without `--owner` is refused by the ratchet.

**Not included**

- Changes to delivery-review freshness rules or task execution loop behavior.
- Changes to card, rule, or template prose (enforced purely in kit commands and evaluators).
- Retroactive migration of already-open or completed change branches.

Planner: when you say yes, it starts on the medium tier's medium.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness middle, reach middle (the tier follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Enforce plan-review freshness and Phase 1 rating ratchet (plan-review-freshness-and-ratchet).

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.

---

entry: 100
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-19
session: 743edd9d-39c3-4b5a-b1a7-c9a68e66e2c5
authority: Yes
base: 1c478b8c3
summary: Update verification-hardening-and-research-citations and queue clean-history-and-private-records in pre-freeze sequence
concerns: verification-hardening-and-research-citations (execution, model-selection, review, research, completion); clean-history-and-private-records (completion, records)
checked: 2026-12-19T00:22:43.124Z
recorded: 2026-12-19T00:25:34.452Z


## Approved
- item verification-hardening-and-research-citations
- item clean-history-and-private-records

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Changes execution loop retry/escalation, plan-check profile ceiling enforcement, delivery review smoke/re-review rules, research citation checks, and completion ROI measurement
- Openness: middle: Clear outcomes with bounded design choices for retry escalation, rating calibration, non-mocked smoke verification, and ROI metric formatting
- Reach: middle: Touches execution, model-selection, review, research, and completion across loop-core, ratings, hand, review checks, and measure

### Item 1 of 2: Harden execution reliability, verification checks, research citations, and ROI metrics (updated)

- Title updated from: Harden verification checks, research citations, and cost measurement
- Capability (updated): execution (existing), model-selection (existing), review (existing), research (existing), completion (existing)

**Why (updated)**

Execution loops still block unnecessarily when a cheap worker fails and retries the same weak model or hits a late runtime profile-ceiling refusal, CLI/workflow changes can pass delivery review on mocked tests alone, research workers can silently omit reports via invalid `answers:` IDs, and cost/ROI measurement misses active worker logs, model prices, and failure metrics.

**What changes (updated)**

- When a task fails on the cheap executor, the execution loop escalates directly to the strong executor on retry instead of repeating the weak model and stopping on the same failure; plan checks refuse task profiles that exceed the worker ceiling before execution begins.
- Task delegation guidance uses task-level openness and coupling (decompose independent seams for the cheap executor; assign the strong executor when tightly coupled or open), and rating calibration is audited against recent plans to reduce unnecessary over-escalation.
- CLI and workflow changes require a real, non-mocked end-to-end smoke check before delivery review passes, independent delivery reviews with substantive findings require an independent re-review, and a structural test guards every CLI flag against silent `unknown option` failures.
- Submitting research validates `answers:` against open question entry IDs and rejects citing unanswered `question` entries in `Research relied on` so review packets never silently drop research reports.
- `govkit measure` discovers all current host worker logs and prices active models accurately, and every completion automatically records four ROI metrics (owner prompts, worker failure/block rate, escalation/review-finding count, and token/wall-clock cost).

**You will see (updated)**

- A failed cheap-executor task automatically escalates to the strong executor on retry without waking the planner, and invalid task profile ceilings fail at plan check rather than mid-loop.
- Delivery review on CLI/workflow changes records a real non-mocked smoke run, substantive independent findings receive an independent re-review, and invalid research citations are refused at submit/check time.
- `govkit measure` and completion records report complete token/cost totals plus worker failure/block rates, owner prompts, and review/escalation counts.

**Not included (updated)**

- Execution loop session/terminal cleanup or lean task packets (delivered in `loop-hygiene-and-lean-packets`).
- Compact owner asks, sequence saving, or visual explorer (`owner-ux-and-visual-explorer`).
- Squash-merge on completion or archiving plans to a private records remote (`clean-history-and-private-records`).

**Requirements (updated)**

Updated requirements in none.

### Item 2 of 2: Squash completed changes and keep plans and records private

- Capability: completion (existing), records (existing)
- Depends on: item 1

**Why**

Merging every intermediate retry, block, and correction commit onto the default branch bloats repository history, and public repositories currently expose internal planning folders and governance records on the public remote.

**What changes**

- Completing a change squash-merges its work into a single clean commit on the default branch by default, while preserving full worker usage, timing, and ROI metrics in the plan's completion record.
- Projects can configure completion to archive finished plan folders onto the separate `records` branch instead of keeping them on the default branch, while keeping living capability specifications on the default branch.
- Projects can configure a separate remote (or local-only mode) for publishing the `records` branch, so public repositories push only clean default-branch commits while all plans, items, follow-ups, research, and ledgers stay backed up privately.
- Stale legacy leftovers from the old kit (`.osgk/` and `.agents/skills/.openspec-target`) are removed from this repository.

**You will see**

- Accepting a change adds one clean commit to the default branch instead of pulling in intermediate retry and correction commits, and `govkit measure` still reports full cost and worker metrics for it.
- With private-records settings enabled, finished `plans/<name>/` folders live on the `records` branch, `capabilities/` stays on the default branch, and pushing sends `main` to `origin` and `records` only to the configured records remote (or nowhere if local-only).

**Not included**

- Rewriting or squashing historical commits already on `main`.
- Moving living `capabilities/` specifications off the default branch.
- Removing `move-from-old-kit` itself (kept until project five finishes migrating, per project rules).

### Follow-ups taken up

- on-retry-move-up-a-profile-tier-instead-20261214 · for model-selection · On retry, move up a profile tier instead of bumping reasoning within a tier · taken up by item verification-hardening-and-research-citations

Planner: when you say yes, it starts on the medium tier's medium.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness middle, reach middle (the tier follows these two only).

### If you say yes

- The wanted items are recorded, in this order: item 1, Harden execution reliability, verification checks, research citations, and ROI metrics (verification-hardening-and-research-citations); item 2, Squash completed changes and keep plans and records private (clean-history-and-private-records).

How item 1 goes, the one to begin on: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.

---

entry: 101
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-19
session: d9f105d8-d427-4eeb-8f5b-c2552cfe4c3a
authority: 1
base: 1c478b8c3
summary: Approve intent for upstream-limit-warnings (shift mechanical growth guards to warn earlier instead of blocking late)
concerns: upstream-limit-warnings (kit-text, execution, review)
checked: 2026-12-19T03:43:24.503Z
recorded: 2026-12-19T03:44:21.476Z


## Approved
- item upstream-limit-warnings

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Relaxes late hard-stops in completion and delivery-review while preserving growth protection via upstream warnings
- Openness: low: Exact three guards, failure modes, and upstream warning behavior are settled
- Reach: high: Touches core govkit library modules (action, complete, deliver, loop) and two capability requirements (kit-text R2, review R9)

### Item 1 of 1: Shift mechanical growth guards to warn earlier instead of blocking late

- Capability: kit-text (existing), execution (existing), review (existing)
- Depends on: nothing

**Why**

Mechanical guards for code line counts, kit-text byte limits, and per-file test runtimes currently stay silent during planning and execution, then hard-block delivery review or completion. Shifting them to warn earlier on touched files keeps the protection against unmitigated growth without interrupting workflow at the end of a change.

**What changes**

- Task execution warns immediately after a passing proof when files touched by that task exceed code line limits, kit-text byte limits (over or under), or the per-file test time limit.
- Kit-text limit checks warn rather than fail when text was trimmed and limits can be lowered, while still blocking unapproved growth; planned kit-text growth already approved in the plan does not trigger a second completion stop.
- Code-surface line-limit warnings highlight newly-over touched files instead of burying them in repo-wide background noise.
- Slow test files over the per-file runtime limit warn during execution and auto-offer a follow-up at delivery review instead of bouncing the change back as a blocking finding.

**You will see**

- A task that touches an over-limit code file, kit-text file, or slow test file prints a non-blocking warning in its task result immediately after proof passes.
- Trimming kit text without running `--lower`, or completing a change whose kit-text growth was already approved in the plan, no longer blocks delivery review or completion.
- A slow test file surfaces a warning and offered follow-up rather than halting delivery review.

**Not included**

- Removing any of the three growth guards or raising existing limits in `code-limits.txt` or `text-limits.txt`.
- Splitting existing oversized modules or test files (covered by `split-oversized-bin-modules` and `split-oversized-test-files`).

Planner: when you say yes, it starts on the high tier's high.planner (antigravity · gemini-4-neon · medium), picked by the ratings: openness low, reach high (the tier follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Shift mechanical growth guards to warn earlier instead of blocking late (upstream-limit-warnings).

How it goes: as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.

---

entry: 102
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-19
session: b34acb2a-e230-44c3-86ba-73e6cc8d1c83
authority: Yes
base: 86de2d9ef
summary: Intent approved for claude-workers-bypass-mode (start Claude Paseo workers in bypassPermissions mode)
concerns: claude-workers-bypass-mode (sessions)
checked: 2026-12-19T03:54:19.774Z
recorded: 2026-12-19T03:56:43.081Z


## Approved
- item claude-workers-bypass-mode

## Shown to the owner
### Ratings for what starts now

- Risk: low: Small localized change to Paseo launch arguments for the claude provider only; easily reversible and covered by unit and contract tests
- Openness: low: Paseo create_agent settings.modeId and paseo run --mode interfaces and bypassPermissions mode ID are already verified from Paseo
- Reach: low: Affects only launch-core.mjs, launch.mjs, and their tests

### Item 1 of 1: Claude workers start in bypass mode

- Capability: sessions (existing)
- Depends on: nothing

**Why**

Today, workers launched on Paseo with the `claude` provider start without a mode setting, so they default to prompting for permission and stall on unattended tasks. Automated contract and unit tests cover both Paseo launch paths (local service and CLI fallback) and non-`claude` providers.

**What changes**

- Workers launched on Paseo with the `claude` provider start in bypass mode (`bypassPermissions`) so they run unattended without blocking on permission prompts.
- Both Paseo launch paths (the local service request with finish notification and the `paseo run` CLI fallback) set bypass mode for `claude` workers.
- Workers launched with other providers (such as `pi`, `codex`, or `claude-bridge`) do not receive the `claude` bypass mode setting.

**You will see**

- A `claude` worker started by govkit on Paseo runs in `bypassPermissions` mode without pausing for tool permissions.
- Existing launch contract and unit tests verify the `modeId` / `--mode` argument for `claude` and its absence for other providers.

**Not included**

- Changing permission modes for providers other than `claude`.
- Making the `claude` permission mode configurable per plan or role.

**Added requirement, in sessions**

#### Requirement: Claude workers on Paseo start in bypass mode
When govkit starts a worker on Paseo with the `claude` provider, it starts the session in `bypassPermissions` mode so the worker runs unattended.

##### Scenario: Claude worker started with finish notice
- WHEN govkit starts a `claude` worker on Paseo through the local service (`create_agent`)
- THEN the request sets `settings.modeId` to `bypassPermissions`.

##### Scenario: Claude worker started via Paseo CLI fallback
- WHEN govkit starts a `claude` worker through `paseo run`
- THEN the command includes `--mode bypassPermissions`.

##### Scenario: Non-Claude worker is unchanged
- WHEN govkit starts a worker on Paseo with a provider other than `claude` (such as `pi` or `codex`)
- THEN neither `settings.modeId` nor `--mode` is set to `bypassPermissions`.

Planner: when you say yes, it starts on the low tier's low.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the tier follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Claude workers start in bypass mode (claude-workers-bypass-mode).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.

---

entry: 103
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-19
session: 35a2a692-48e9-4ae6-ad44-05afec27755b
authority: Yes and please make sure that there is a live test done where the way the cards are actually rendered and shown to the agent and how the agent responds are observed . Please consider how the original change was approved despite that the solution didn’t work at all
base: 86de2d9ef
summary: Intent approved for advance-and-card-convergence
concerns: advance-and-card-convergence (planning, kit-text, proportion)
checked: 2026-12-19T03:57:36.661Z
recorded: 2026-12-19T04:00:35.878Z


## Approved
- item advance-and-card-convergence

## Shown to the owner
### Ratings for what starts now

- Risk: high: Modifies core gate orchestration (advance across Gates 0-7), card rendering, and protected kit surfaces; a transition defect could break governed workflows or approvals.
- Openness: middle: Core goal (end-to-end advance and tighter card surface) is clear, while exact Gate 0/2/findings seams and legacy route compatibility require design verification.
- Reach: high: Spans advance, action, render, cards, capabilities, text/start limits, and fast/slow test suites across every govkit stage.

### Item 1 of 1: Converge on govkit advance and tighten rendered cards

- Capability: planning (existing), kit-text (existing), proportion (existing)
- Depends on: nothing

**Why**

Agents never succeed with `govkit advance` in practice because it refuses pre-open Gate 0 work and uncommitted plan drafts, while start and next hints still steer them to `govkit route`. Rendered cards also show unavailable routes, duplicate record lists, and full Phase-1 intent instructions after Gate 0 is locked.

**What changes**

- `govkit advance` works end-to-end from Gate 0 through Gate 7, including Gate 0 intent checking/approval/opening, initial plan submission, and resuming after findings are settled.
- Action start banners, hints, next-step guidance, and hand-over tails point agents to `govkit advance` instead of `govkit route` and manual draft submission, leaving `route` only as an escape hatch for exceptional stops.
- Rendered cards omit unavailable routes, stop injecting `findings` at Gate 0 or `done in place` on normal changes, and drop duplicate `# Records` sections where `Drafts` already lists the exact drafts.
- Expanded View after Gate 0 shows only the unlocked planning steps with a one-line locked-Intent reminder, never repeating Phase-1 intent steps or intent notes in a fresh workspace planner.
- Gate 0 Intent View stays active until Gate 0 is actually approved, rather than flipping to Expanded View whenever items are drafted.

**You will see**

- Agents complete governed changes using `govkit advance` from Gate 0 to Gate 7 with `Govkit-Gate:` trailers on commits instead of dozens of `govkit route` calls.
- Starting planning before Gate 0 shows only Intent steps and `govkit advance` without unavailable routes; starting planning after Gate 0 in a workspace shows a much smaller card without repeated Phase-1 steps.
- Kit-text byte limits drop for rendered planning and stage cards.

**Not included**

- Changing gate thresholds, mechanical review floors, rating dimensions, or approval authority rules.
- Compacting owner-ask diff formatting, multi-item sequence saving, or the visual framework explorer (`owner-ux-and-visual-explorer`).
- Removing `govkit route` as an internal compatibility or escape-hatch command for exceptional transitions (`withdrawn`, `blocked`, `not accepted`).

Planner: when you say yes, it starts on the high tier's high.planner (antigravity · gemini-4-neon · medium), picked by the ratings: openness middle, reach high (the tier follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Converge on govkit advance and tighten rendered cards (advance-and-card-convergence).

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.

---

entry: 104
kind: approval
record: governance-ledger
action: planning
route: intent approved and planning
date: 2026-12-19
session: bae7b744-f55b-4add-b800-23bb40061f02
authority: Yes
base: b29e8df9e
summary: Intent for provider-model-matrix: provider x profile model matrix selectable by role group or individual profile
concerns: provider-model-matrix (model-selection)
checked: 2026-12-19T05:02:34.012Z
recorded: 2026-12-19T05:05:42.638Z

## Approved
- item provider-model-matrix

## Shown to the owner
### Ratings for what starts now

- Risk: middle: Affects model selection and config validation across all hand-overs, must preserve existing profile_sets and worker ceiling checks, fully reversible via git
- Openness: middle: Several viable YAML schema shapes, CLI subcommand forms, and precedence rules with profile_sets and direct slot overrides
- Reach: middle: Touches interdependent config, model resolution, CLI, model-selection capability, docs, and tests

### Item 1 of 1: Select models from a provider matrix by role group or profile

- Capability: model-selection (existing)
- Depends on: nothing

**Why**

Today, switching providers across planners, reviewers, and workers requires duplicating whole `profile_sets` for every combination of providers. Pairing different providers for cross-model planning and review means maintaining combinatorial copies instead of defining each provider's models once.

**What changes**

- Host and project model settings can define a provider matrix: each named provider maps the existing profiles (`executor`, `strong-executor`, `low`/`medium`/`high` `planner`/`reviewer`, and optionally `researcher`, which defaults to that provider's `executor` when omitted) to a model and effort.
- Active selection chooses which provider runs all planners, all reviewers, all workers, or any individual profile, with per-profile selections overriding group selections and direct slot overrides still winning on top.
- A `govkit models` command switches active providers by role group or individual profile in the host config without hand-editing YAML, and `govkit models` displays the active provider selections alongside resolved slots.
- Existing `profile_sets` and `active_set` configurations continue to work unchanged.

**You will see**

- `govkit models` shows the active provider selections (by group and any per-profile overrides) and each resolved slot's provider, model, and effort.
- Switching all planners or all reviewers to another provider (or overriding one profile like `high.reviewer`) takes one command and immediately changes what `govkit models` resolves, while unknown providers or missing profile entries are refused without editing the file.

**Not included**

- Changing the nine profile names, removing `researcher`, or renaming `executor`/`strong-executor` to `worker`/`strong-worker` (tracked as a separate follow-up).
- Changing how difficulty ratings pick a tier (`low`, `medium`, `high`) or which role uses which slot (for example, `delivery-reviewer` continuing to use the tier's `planner` slot).
- Automatically rewriting `~/.config/govkit/model-roles.yaml` during install or tests (migrating the owner's host config to the new 3-provider matrix is handled explicitly on the owner's go-ahead).

Planner: when you say yes, it starts on the medium tier's medium.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness middle, reach middle (the tier follows these two only).

### If you say yes

- The wanted item is recorded: item 1, Select models from a provider matrix by role group or profile (provider-model-matrix).

How it goes: as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.
