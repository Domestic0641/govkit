## completion · Accept and integrate the change

**Purpose:**
Have the owner accept the change against the scenarios of the requirements
its items add or change, then apply those changes to the capabilities'
requirements and integrate the branch.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-evidence` · Read what the command printed: the wanted
   items' requirements and scenarios, the plan's "How each scenario is shown" rows, the evidence, both
   reviews, the follow-ups this change raised, and whether each Delivered
   line the plan changes or removes still reads as the plan quotes it.
   - Blocked if: a scenario has no evidence, a finding is open, or a requirement an item changes or removes has changed since the item was approved
2. judge `accept` · Does the owner accept the change?
   - When: beyond
   - Options: accepted / not accepted
   - Stop: always
   - Ask: write the message in plain words, in three parts. (1) What was
     delivered: what is different for the owner now, with the work's three
     ratings and any raise since the approval (the check prints them).
     (2) The proof: what
     was run and what it showed. (3) For you to check: a short numbered
     list from the `owner` rows the check (`accepted --check`) printed
     (the delivery review's `To check:` lines say what to look at),
     each one concrete thing to look at or run and what the owner should
     see, with anything that can be shown printed in the message itself.
     Then every offered follow-up the check listed, and the ask. Ask once;
     one yes accepts, merges and keeps them all.
   - Ref: rules `follow-ups`
3. act `record-answer` · Write the completion entry with the owner's words:
   the acceptance, or the reasons as findings. Finish the Scenarios lines
   the command wrote.
   - When: beyond
   - Ref: rules `findings`
   - Mutates: the plan ledger's completion entry
   - Produces: `plan-ledger` › completion
4. act `merge-on-yes` · Take the route `accepted` with no owner words: the
   work is merged on the owner's yes to what is wanted, the one ask simple
   work gets, and the owner is not asked again. Show the owner the report
   the command prints, and run every
   later command from the main folder its last line names. When the
   command refuses because a finding is open, ask the owner.
   - When: simple
   - Ref: rules `follow-ups`
5. act `apply-delivered` · Take the route `accepted`. The command applies
   the items' requirement changes, merges and publishes; nothing is applied by
   hand. Run every later command from the main folder the route's last line
   names, and close nothing yourself: this session stays for the owner.
   - Mutates: the capability's Delivered file
   - Produces: `capability` › requirements

**Records:**
- `plan-ledger` › completion — `record-answer`
- `capability` › requirements — `apply-delivered` · when: on accepted

**Routes:**
- **accepted** → integrated
  - Kind: end
  - Decided by:
    - `accept` → accepted
    - `merge-on-yes`
    - `apply-delivered`
- **not accepted** → planning
  - Kind: next
  - Decided by:
    - `accept` → not accepted
    - `record-answer`

**Notes:**
Every check runs before the owner is asked; after the owner's yes the route
only applies and merges, and asks nothing more. Simple work has no ask here:
its one yes was given to what is wanted, before its plan was written, and
the plan's ledger records it; where the plan itself was put to the owner, the
yes to the plan stands in its place. The route merges on it when the delivery
review passed with no open finding and the project's check passed on the code
being merged, and prints the report: what was done, what the check found, the
ratings and any raise, the requirement text applied, the cost and any
follow-up the work offered. Those follow-ups do not hold the merge; they are
put to the owner at the next ask about what is wanted. The command, not the agent,
applies the items' requirement changes. A completed plan is
never reopened: a fix is a new wanted item. Work done in place does not come
here: the route `done in place` of `planning` checks it, merges it and
reports.
The route command of `accepted` first runs the project's declared check, if
it has one, on the tree the merge would produce, and refuses when it fails.
It then merges the change's branch into the default branch, and writes the merge
commit into the completion entry. It then names
the wanted items whose dependencies are now delivered. Last it ends the
change's place: it closes the change's workers and removes the branch and the
folder, then makes the folder again, empty, and leaves the change's workspace.
The session that ran the route, the change's planner, is named `done ·
<change>` and stays there for the owner to read, talk to and close; closing
the workspace would cut it off mid-reply. On "not accepted",
the owner's reasons are written as findings.
