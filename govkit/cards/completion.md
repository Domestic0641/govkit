## completion · Accept and integrate the change

**Purpose:**
Complete Gate 7: obtain owner acceptance when `owner-accept` is due, then
apply delivered requirement changes and integrate the branch.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-evidence` · Read what the command printed.
   - Blocked if: a scenario has no evidence, a finding is open, or a requirement an item changes or removes has changed since the item was approved
2. judge `accept` · Does the owner accept the change?
   - Options: accepted / not accepted
   - Stop: only if Gate 7 requires `owner-accept`
   - Ask: check first: `govkit advance <name> --check` (or `govkit route completion <name> "accepted" --check`).
     Show the text it printed under "Put this to the owner", unchanged,
     and ask; show the full text only when the owner asks.
   - Ref: rules `follow-ups`
3. act `record-answer` · When `owner-accept` is due, write the completion entry with the owner's words:
   the acceptance, or the reasons as findings.
   - Ref: rules `findings`
   - Mutates: the plan ledger's completion entry
   - Produces: `plan-ledger` › completion
4. act `apply-delivered` · Run `govkit advance <name>` at Gate 7 (or route `accepted`). The command applies delivered requirement changes, merges and publishes; nothing is applied by hand.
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
A completed plan is never reopened: a fix is a new wanted item.
