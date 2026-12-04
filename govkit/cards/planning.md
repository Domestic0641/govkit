## planning · Plan the next wanted item

**Purpose:**
Settle the wanted items that deliver what the owner asks for, have the owner
approve the meaning of the next item's plan, and write its tasks, in one
context.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-context` · Read what the command printed: the capability
   record, the owner's request in their words when there is a new one, the
   list of research entries with their summaries (those older than their
   sources are flagged), the open follow-ups for this capability, every
   other capability's purpose and wanted items in summary, and the open
   plans with the files and Delivered lines each touches. On re-entry also the plan as it stands and the open
   findings in its ledger. Read the research entries the summaries show to
   be relevant.
2. judge `settle-findings` · On re-entry: settle each open finding, as the
   findings rule says. A finding that touches the purpose, the wanted items
   or the meaning sends the work back through the stop that approved it.
   - Ref: rules `findings`
3. judge `plan-research` · Write the questions that the wanted items and
   the meaning depend on. The first is always: which repository surfaces
   relate to this work? A question a report already answers for the
   present commit is cited, not asked again.
   - Ref: rules `research`
   - Produces: `research` › question
4. delegate `conduct-research` · Have each question answered: here, or by a
   worker (`govkit hand --unit research`, then `govkit hand wait`).
   - Invokes: worker
   - Passes: the questions, each with its decision, budget and stop condition
   - Expects: `research` › report
   - Then: `develop-items`
   - Produces: `research` › report
5. judge `develop-items` · Settle the wanted items: the fewest that deliver
   what the owner wants, each one outcome that can be delivered and accepted
   on its own, with the items it depends on. The template's fields are the
   judgments. An item says what is wanted and holds no design choice. Settle
   each overlap with another capability or an open plan: take it in, keep
   it apart with the boundary written down, or send it on as a follow-up.
   A request that spans capabilities is planned in one.
   - Ref: rules `research`, `follow-ups`
   - Produces: `capability` › wanted
6. judge `approve-items` · Approve the wanted items?
   - Options: approve / revise / the purpose must change
   - Stop: when a wanted item is new or changed
   - Ask: approve the wanted items exactly as they will be recorded,
     together with any follow-ups to confirm.
7. act `write-items` · Write the Wanted part exactly as approved, and the
   approval entry.
   - Mutates: the capability record's Wanted part
   - Produces: `capability` › wanted; `capability-ledger` › approval
8. judge `develop-meaning` · For one item whose dependencies are all
   delivered, fill the Meaning part of the plan. The template's fields are
   the judgments, the need for an independent review among them.
   - Ref: rules `research`, `independent-review`
   - Produces: `plan` › meaning
9. judge `approve-meaning` · Approve the meaning?
   - Options: approve / revise / stop after the items / withdraw
   - Stop: always
   - Ask: approve the Meaning part exactly as it will be recorded, with the
     Delivered text before and after. When one new item delivers what is
     wanted and no independent review is needed, ask this together with `approve-items`,
     as one question.
10. act `write-meaning` · Open the change with the command (`govkit open`): it
   creates the change's branch and worktree and the plan from its template,
   and moves this action's drafts there. Go on in that worktree. Write the
   Meaning part exactly as approved, with the approval entry.
   - Mutates: the plan's Meaning part
   - Produces: `plan` › meaning; `plan-ledger` › approval
11. act `write-tasks` · Write the plan's Tests and Documentation sections,
   then the tasks that deliver the meaning, as the template asks. First look
   once more at the exact files and tests the tasks will touch, at the
   current commit. Draft each document's wording in full. Add no decision about the meaning and omit
   none.
   - Mutates: the plan's Tasks part
   - Produces: `plan` › tasks

**Records:**
- `research` › question — `plan-research` · when: something the work depends on is not yet known
- `research` › report — `conduct-research` · when: a question was asked
- `capability` › wanted — `develop-items`, `write-items` · when: a wanted item is new or changed
- `capability-ledger` › approval — `write-items` · when: a wanted item is new or changed
- `plan` › meaning — `develop-meaning`, `write-meaning` · when: on plan written
- `plan-ledger` › approval — `write-meaning` · when: on plan written
- `plan` › tasks — `write-tasks` · when: on plan written

**Routes:**
- **plan written** → plan-review
  - Kind: next
  - Decided by:
    - `approve-meaning` → approve
    - `write-tasks`
- **items only** → items approved
  - Kind: end
  - Decided by:
    - `approve-meaning` → stop after the items
- **withdrawn** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-meaning` → withdraw
- **purpose must change** → purpose
  - Kind: re-route
  - Decided by:
    - `approve-items` → the purpose must change

**Notes:**
"revise" returns to the step that developed the text; it is not a route.
The wanted items, their approval and the research are committed on the
records branch; the plan and its ledger on the change's branch. The owner may withdraw a plan at any stop: the route records their
words in the plan ledger, the wanted item stays, and the branch is removed
only on their release. A report that stopped at its budget or was blocked
does not support a meaning unless the owner has seen that it did. When more
than half of an approved meaning is replaced, hand planning to a fresh
context.
