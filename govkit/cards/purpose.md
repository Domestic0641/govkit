## purpose · Define what a capability is for

**Purpose:**
Define, with the owner, why a capability exists, what it covers and what
success means for it. Entered when a request belongs to no existing
capability, or when the owner wants to change a capability's purpose.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-context` · Read what the command printed: the owner's
   request in their words, every capability record, the list of research
   entries with their summaries, and the open follow-ups for this capability
   or for `new capability`. Read the research entries the summaries show to
   be relevant.
2. judge `covered-already` · Does an existing capability cover the request?
   - Options: not covered / covered by another capability / changes this capability's purpose
3. judge `plan-research` · Write the questions the purpose depends on, as the
   question template asks.
   - Ref: rules `research`
   - Produces: `research` › question
4. delegate `conduct-research` · Have each question answered: here, or by a
   worker (`govkit hand --unit research`, then `govkit hand wait`).
   - Invokes: worker
   - Passes: the questions, each with its decision, budget and stop condition
   - Expects: `research` › report
   - Then: `develop-purpose`
   - Produces: `research` › report
5. judge `develop-purpose` · Fill the Purpose part of the capability record
   with the owner; the template's fields are the judgments.
   - Ref: rules `research`
   - Produces: `capability` › purpose
6. judge `approve-purpose` · Approve the purpose?
   - Options: approve / revise / withdraw
   - Stop: always
   - Ask: approve the Purpose part exactly as it will be recorded. Ask once,
     together with any follow-ups to confirm.
7. act `write-purpose` · Write the Purpose part exactly as approved, and the
   approval entry.
   - Mutates: the capability record's Purpose part
   - Produces: `capability` › purpose; `capability-ledger` › approval

**Records:**
- `research` › question — `plan-research` · when: the purpose depends on something not yet known
- `research` › report — `conduct-research` · when: a question was asked
- `capability` › purpose — `develop-purpose`, `write-purpose` · when: on approved
- `capability-ledger` › approval — `write-purpose` · when: on approved

**Routes:**
- **approved** → planning
  - Kind: next
  - Decided by:
    - `approve-purpose` → approve
    - `write-purpose`
- **belongs elsewhere** → planning
  - Kind: re-route
  - Decided by:
    - `covered-already` → covered by another capability
- **withdrawn** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-purpose` → withdraw

**Notes:**
"revise" at `approve-purpose` returns to `develop-purpose`; it is not a
route. The route commits on the records branch.
