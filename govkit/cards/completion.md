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
   - Options: accepted / not accepted
   - Stop: always
   - Ask: show each scenario with its evidence, what only the owner
     can observe, the requirements as they will read, and every offered
     follow-up the check (`accepted --check`) listed. Ask once; one yes
     accepts, merges and keeps them all.
   - Ref: rules `follow-ups`
3. act `record-answer` · Write the completion entry with the owner's words:
   the acceptance, or the reasons as findings.
   - Ref: rules `findings`
   - Mutates: the plan ledger's completion entry
   - Produces: `plan-ledger` › completion
4. act `apply-delivered` · Take the route `accepted`. The command applies
   the items' requirement changes, merges and publishes; nothing is applied by
   hand.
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
    - `apply-delivered`
- **not accepted** → planning
  - Kind: next
  - Decided by:
    - `accept` → not accepted
    - `record-answer`

**Notes:**
Every check runs before the owner is asked; after the owner's yes the route
only applies and merges, and asks nothing more. The command, not the agent,
applies the items' requirement changes. A completed plan is
never reopened: a fix is a new wanted item.
The route command of `accepted` first runs the project's declared check, if
it has one, on the tree the merge would produce, and refuses when it fails.
It then merges the change's branch into the default branch, and writes the merge
commit into the completion entry. It then names
the wanted items whose dependencies are now delivered. On "not accepted",
the owner's reasons are written as findings.
