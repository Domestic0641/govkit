## completion · Accept and integrate the change

**Purpose:**
Have the owner accept the change against the wanted item's done criteria,
then apply the plan's change to the Delivered part and integrate the branch.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-evidence` · Read what the command printed: the wanted
   item's done criteria, the plan's Measured by lines, the evidence, both
   reviews, the follow-ups this change raised, and whether the Delivered
   part still reads as the plan's "before".
   - Blocked if: a done criterion has no evidence, a finding is open, or the Delivered file on the default branch no longer reads as the plan's "before"
2. judge `accept` · Does the owner accept the change?
   - Options: accepted / not accepted
   - Stop: always
   - Ask: show each done criterion with its evidence, what only the owner
     can observe, the Delivered text before and after, and any follow-ups
     to confirm. Ask once.
   - Ref: rules `follow-ups`
3. act `record-answer` · Write the completion entry with the owner's words:
   the acceptance, or the reasons as findings.
   - Mutates: the plan ledger's completion entry
   - Produces: `plan-ledger` › completion
4. act `apply-delivered` · Apply the plan's Delivered change exactly as
   approved, in the change's worktree, so that it arrives with the merge.
   - Mutates: the capability's Delivered file
   - Produces: `capability` › delivered

**Records:**
- `plan-ledger` › completion — `record-answer`
- `capability` › delivered — `apply-delivered` · when: the owner accepted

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
The route command of `accepted` first runs the project's declared check, if
it has one, on the tree the merge would produce, and refuses when it fails.
It then merges the change's branch into the default branch, removes the
item from the Wanted part on the records branch, and writes the merge
commit into the completion entry. It then names
the wanted items whose dependencies are now delivered. On "not accepted",
the owner's reasons are written as findings.
