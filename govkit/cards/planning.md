## planning · Work out what is wanted, and plan it

**Purpose:**
Work out with the owner what is wanted in Phase 1, then plan the chosen item
in Phase 2.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-context` · Read what the command printed.
   - Phase: 1
2. judge `understand` · Runs only when the request is unclear: ask only
   what is unclear, and go on when the owner has answered. A main session
   told to work on a wanted item rates it at `rate-starting` and starts its
   planner (`govkit hand <name> --unit planning --items <id>[,<id>]`); on a
   host that cannot start one, it continues into Phase 2 after rating.
   - Phase: 1
3. judge `plan-research` · Write the questions that the intent or the meaning
   depends on, whenever research is needed in Phase 1 or Phase 2.
   - Phase: 1 or 2
   - Ref: rules `research`
   - Produces: `research` › question
4. delegate `conduct-research` · Have each question answered by a research
   worker, and work from its report: `govkit hand <name> --unit research`.
   Questions that do not depend on each other may go to several workers at
   once, each with its own `--questions`.
   - Phase: 1 or 2
   - Ref: rules `workers`
   - Invokes: worker
   - Passes: the questions, each with its decision, budget and stop condition
   - Expects: `research` › report
   - Produces: `research` › report; `research` › note
5. judge `scope` · Propose the capabilities the request needs. Talk
   it through until the owner agrees. Draft the purpose of each new
   capability.
   - Phase: 1
   - Ref: rules `research`, `capabilities`
   - Produces: `capability` › purpose
6. judge `shape-items` · Propose the pieces of work, with the items each
   depends on. Talk it through. Settle each
   overlap with another item or an open plan: take it in, keep it apart
   with the boundary written down, or send it on as a follow-up.
   - Phase: 1
   - Ref: rules `research`, `follow-ups`
   - Produces: `items` › item
7. judge `shape-requirements` · Take one item at a time. For each
   capability it touches, propose the requirements it adds, changes or
   removes, with their scenarios.
   - Phase: 1
   - Ref: rules `capabilities`
   - Produces: `items` › item
8. judge `order` · Say what can be done first. Where it is not already
   known, ask what matters most to the owner. Recommend what to work on
   next.
   - Phase: 1
9. act `write-intent` · Write the purposes and the items (`govkit record
   new <plan name> purpose --id <capability>`, `... item --id <id>`) and
   answer the approval draft the start printed.
   - Phase: 1
   - Mutates: the capability purposes and wanted items named
   - Produces: `capability` › purpose; `items` › item; `governance-ledger` › approval
10. act `rate-starting` · After items are shaped and ordered, rate only what
   starts now: `govkit level <name> risk <r> openness <o> reach <c> --why
   "<risk>" --why "<openness>" --why "<reach>"`. Give each factor its own
   reason. Mark `in-place` only if all three are low and the drafted starting
   item meets the in-place test (`govkit rule ratings`): `govkit level <name>
   in-place '<the look or command>'`.
   - Phase: 1
   - Mutates: the start record
11. judge `approve-intent` · Approve the intent?
   - Phase: 1
   - Options: approve and plan now / approve and stop / revise / withdraw
   - Stop: when a purpose or an item is new or changed
   - Ask: check the drafts first: `govkit route planning <name> "intent
     approved" --check`. Show the text the check printed under "Put this to
     the owner", unchanged, and ask; show the full text only when the owner
     asks. For work marked as done in place, on yes take `govkit route
     planning <name> "intent approved and planning" --owner "<their words>"`
     (take `intent approved` only to hold it, and do not use `govkit open`).
12. judge `settle-findings` · On re-entry: list the findings (`govkit finding
   list <name>`) and settle each open one, as the findings rule says, with
   `govkit finding settle`; do not edit the ledger by hand. A finding that touches a purpose, a wanted item or
   the meaning sends the work back through the stop that approved it.
   A finding that returns an action on the list that always needs a yes
   (rule `always`, rule 1) which the plan does not name: ask the owner about
   that one action alone, settle the line with the action and their words,
   add the action to the "Actions:" line of the task that takes it, with that
   line's reference, and take `corrected`.
   - Phase: 2
   - When: findings
   - Ref: rules `findings`
13. act `edit-in-place` · Make the edit in the folder the route named, keep
   to what the item says, perform the recorded look, and close with
   `govkit route planning <name> "done in place"`. Give the owner its report.
   If the edit outgrows the in-place test, stop, revert your edit and remove
   any files you added. Take off the mark (`govkit level <name> in-place off`)
   and tell the owner the work now goes to a planner. If a check fails,
   correct the edit within the test and close again, or hand it on as above.
   - Phase: 2
   - When: in-place
   - Mutates: the files the item names, in the change's folder
14. judge `develop-meaning` · For the item or items to build now, each with
   its dependencies delivered, draft the plan: `govkit record new <plan name>
   plan --items <id>[,<id>]`; write its Meaning part and check it with
   `govkit record submit <plan name> plan`. List the parts affected, then
   make the three ratings firm, each with its reason: reach from that list,
   risk from the way chosen (`govkit level <plan name> risk|openness|reach
   <rating> --why "<reason>"`).
   - Phase: 2
   - When: simple or ask-first or review-first
   - Ref: rules `research`, `ratings`
   - Produces: `plan` › meaning
15. judge `compare-with-item` · Before the plan of simple work is recorded,
   compare it with the item the owner approved. Does every part listed stay
   within what the item says changes, and clear of what it lists as not
   included? Does the plan need no action that needs a yes beyond those the
   ask showed? Do the firm ratings still fit the simple path?
   - Phase: 2
   - When: simple
   - Stop: only if the plan goes outside what the item says or the ask showed
   - Ask: say in plain words what the plan needs that the item does not
     say, and why. The options are to go on with the plan as written, to
     keep to the item, or to withdraw; recommend one. On a yes to the plan
     as written, write the tasks and check the plan as the next step says,
     then take `plan written` with `--owner "<their words>"`, which records
     them as the plan's approval.
16. act `write-simple-tasks` · Write the tasks in the plan draft, as the
   template asks. Then check the plan: `govkit route planning <plan name>
   "plan written" --check`, and take `plan written` with no owner's words
   only when `compare-with-item` found the plan and its tasks inside the
   item.
   - Phase: 2
   - When: simple
   - Mutates: the plan's Tasks part
   - Produces: `plan` › tasks
17. act `write-meaning` · Write the plan-ledger approval entry, if the
   meaning was revised. Then run `govkit route planning <plan name> "plan
   written" --check`.
   - Phase: 2
   - When: ask-first
   - Mutates: the plan-ledger approval entry
   - Produces: `plan-ledger` › approval
18. judge `approve-meaning` · Approve the meaning? The plan has a design
   choice, so the owner is asked before its tasks are written and before its
   review.
   - Phase: 2
   - When: ask-first
   - Options: approve and begin / approve and hold / revise / withdraw
   - Stop: always
   - Ask: show the text the check printed under "Put this to the owner",
     unchanged, and ask; show the full text only when the owner asks. It
     opens with the decisions that are the owner's, where the plan has any,
     and ends with the choice: approve and begin (recommended), approve and
     hold, revise, withdraw. On yes, open the change with the owner's words:
     `govkit open <plan name> --items <id>[,<id>] --approved "<their words>"`.
     On approve and hold, run `govkit hold <plan name> --owner "<their
     words>"` as the very next step after the yes is recorded, at whichever
     stop it was given; the plan is still written and reviewed, and nothing
     is built until the owner says go ahead (`govkit hold <plan name> go
     --owner "<their words>"`). On no, take `withdrawn` with their words.
19. act `write-tasks` · In the worktree, write the plan's Tests and
   Documentation sections, then the tasks, as the template asks. Then take
   `plan written`: a fresh reviewer reviews the plan.
   - Phase: 2
   - When: ask-first
   - Mutates: the plan's Tasks part
   - Produces: `plan` › tasks
20. act `write-tasks-for-review` · In the plan draft, write the plan's Tests
   and Documentation sections, then the tasks, as the template asks. Check
   the whole plan (`govkit route planning <plan name> "plan written"
   --check`), then take `plan written` with no owner's words.
   - Phase: 2
   - When: review-first
   - Mutates: the plan's Tasks part
   - Produces: `plan` › tasks
21. judge `approve-reviewed-plan` · Approve the reviewed plan?
   - Phase: 2
   - When: review-first
   - Options: approve and begin / approve and hold / revise / withdraw
   - Stop: always
   - Ask: check first: `govkit route planning <plan name> "plan approved"
     --check`. Show the text it printed under "Put this to the owner",
     unchanged, and ask; show the full text only when the owner asks. On yes,
     take `plan approved` with `--owner "<their words>"`. On no, take
     `withdrawn` with their words.

**Records:**
- `research` › question — `plan-research` · when: a question is asked of a worker
- `research` › report — `conduct-research` · when: a question was asked of a worker
- `research` › note — `conduct-research` · when: the planner answers a question itself
- `capability` › purpose — `scope`, `write-intent` · when: a capability is new or its purpose changes
- `items` › item — `shape-items`, `shape-requirements`, `write-intent` · when: an item is new or changed
- `governance-ledger` › approval — `write-intent` · when: a purpose or an item is new or changed
- `plan` › meaning — `develop-meaning` · when: on plan written
- `plan-ledger` › approval — `write-meaning` · when: on plan written
- `plan` › tasks — `write-simple-tasks`, `write-tasks`, `write-tasks-for-review` · when: on plan written

**Routes:**
- **plan written** → plan-review
  - Kind: next
  - Decided by:
    - `approve-meaning` → approve
    - `compare-with-item`
    - `write-simple-tasks`
    - `write-tasks`
    - `write-tasks-for-review`
    - `approve-reviewed-plan`
- **plan approved** → execute
  - Kind: next
  - Decided by:
    - `approve-reviewed-plan` → approve
- **corrected** → execute
  - Kind: next
  - Decided by:
    - `settle-findings`
- **delivery corrected** → execute
  - Kind: next
  - Decided by:
    - `settle-findings`
- **intent approved** → intent recorded
  - Kind: end
  - Decided by:
    - `approve-intent` → approve and stop
- **intent approved and planning** → planning
  - Kind: next
  - Decided by:
    - `approve-intent` → approve and plan now
- **done in place** → integrated
  - Kind: end
  - Decided by:
    - `edit-in-place`
- **withdrawn** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-intent` → withdraw
    - `compare-with-item`
    - `approve-meaning` → withdraw
    - `approve-reviewed-plan` → withdraw

**Notes:**
How the intent is worked out: it is a conversation, approved once at its
end. Propose, then ask: never open with a question the request or the
repository could answer. One thing at a time: the division, then the items,
then one item's requirements. Say what you assumed, so the owner can
correct it. Use scenarios as the questions: "WHEN X, THEN Y: is that
right?" Stop when another round would not change what is recorded.

To hand the planning on, write a brief and run `govkit hand <name> --unit
planning --brief <file>`. The brief holds the owner's request in their
words, what they have decided and approved so far, the ratings with their
reasons, what was read and what it showed, where the drafts and records
are, and what is left to do. It is the new session's whole account of the
conversation; the Phase 1 ratings and the drafts stay in place for it. The
command runs at any point of the change. When the owner's answer came with
a yes to an ask, record that yes by its route first, then hand on: the new
session works from the records, not from the brief's word.
