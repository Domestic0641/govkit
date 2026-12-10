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
1. observe `read-evidence` · Read what the command printed.
   - Blocked if: a scenario has no evidence, a finding is open, or a requirement an item changes or removes has changed since the item was approved
2. judge `accept` · Does the owner accept the change?
   - When: beyond
   - Options: accepted / not accepted
   - Stop: always
   - Ask: write the message in plain words, in three parts. (1) What was
     delivered: what is different for the owner now, with the work's three
     ratings and any raise since the approval (the check prints them).
     (2) The proof: what was run and what it showed. (3) For you to check:
     a short numbered list from the `owner` rows the check (`accepted
     --check`) printed (the delivery review's `To check:` lines say what
     to look at), each one concrete thing to look at or run and what the
     owner should see, with anything that can be shown printed in the
     message itself. Then every offered follow-up the check listed, and
     the ask.
   - Ref: rules `follow-ups`
3. act `record-answer` · Write the completion entry with the owner's words:
   the acceptance, or the reasons as findings.
   - When: beyond
   - Ref: rules `findings`
   - Mutates: the plan ledger's completion entry
   - Produces: `plan-ledger` › completion
4. act `merge-on-yes` · Take the route `accepted` with no owner words.
   - When: simple
   - Ref: rules `follow-ups`
5. act `apply-delivered` · Take the route `accepted`. The command applies
   the items' requirement changes, merges and publishes; nothing is applied
   by hand.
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
A completed plan is never reopened: a fix is a new wanted item.
