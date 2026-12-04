## planning · Work out what is wanted, and plan it

**Purpose:**
Work out with the owner what is wanted (the intent: capability purposes and
wanted items), then, for the items to be built now, have the owner approve
the plan's meaning and write its tasks, in one context.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-context` · Read what the command printed: the owner's
   request in their words when there is one; every capability's purpose and
   the names of its requirements; the wanted items, with what each depends
   on and its state; the open follow-ups; the research entries with their
   summaries (those older than their sources are flagged); the open plans;
   the project's own rules for this action. On re-entry also the plan as it
   stands and the open findings in its ledger. Read the research entries
   the summaries show to be relevant.
2. judge `settle-findings` · On re-entry: settle each open finding, as the
   findings rule says. A finding that touches a purpose, a wanted item or
   the meaning sends the work back through the stop that approved it.
   - Ref: rules `findings`
3. judge `understand` · When there is a request: say back, in two or three
   sentences, what the owner is asking for and why, and ask what is
   unclear. Go on when the owner agrees with the restatement. With no
   request, the work starts at `develop-meaning` for items that exist.
4. judge `plan-research` · Write the questions that the intent and the
   meaning depend on. The first is always: which repository surfaces
   relate to this work? A question a report already answers for the
   present commit is cited, not asked again.
   - Ref: rules `research`
   - Produces: `research` › question
5. delegate `conduct-research` · Have each question answered: here, or by a
   worker (`govkit hand --unit research`, then `govkit hand wait`).
   - Invokes: worker
   - Passes: the questions, each with its decision, budget and stop condition
   - Expects: `research` › report
   - Then: `scope`
   - Produces: `research` › report
6. judge `scope` · Propose which capabilities the request touches: existing
   ones, a new one, or a different division, with one line each on what it
   covers and leaves out. For a project with no capabilities yet, propose
   the whole division first. Talk it through until the owner agrees. Draft
   the purpose of each new capability; the template's fields are the
   judgments.
   - Ref: rules `research`
   - Produces: `capability` › purpose
7. judge `shape-items` · Propose the pieces of work: the fewest that
   deliver what the owner wants, each one outcome the owner would accept on
   its own, with the items it depends on. Talk it through. Settle each
   overlap with another item or an open plan: take it in, keep it apart
   with the boundary written down, or send it on as a follow-up.
   - Ref: rules `research`, `follow-ups`
   - Produces: `items` › item
8. judge `shape-requirements` · Take one item at a time. For each
   capability it touches, propose the requirements it adds, changes or
   removes: a name, one plain sentence, and its scenarios. Offer concrete
   scenarios, the edge cases the research found among them, and ask which
   are right, wrong or missing. A requirement says what is true and holds
   no design choice.
   - Produces: `items` › item
9. judge `order` · Say what each item depends on, or that nothing depends
   on anything, and so what can be done first. Where it is not already
   known, ask what matters most to the owner. Recommend what to work on
   next.
10. judge `approve-intent` · Approve the intent?
   - Options: approve and plan now / approve and stop / revise / withdraw
   - Stop: when a purpose or an item is new or changed
   - Ask: show each purpose and each item exactly as it will be recorded,
     the order, and any follow-ups to confirm. When the intent is one small
     item and no independent review is needed, ask this together with
     `approve-meaning`, as one question.
11. act `write-intent` · Write the purposes and the items exactly as
   approved, and the approval entry with the owner's choice of what comes
   next.
   - Mutates: the capability purposes and wanted items named
   - Produces: `capability` › purpose; `items` › item; `governance-ledger` › approval
12. judge `develop-meaning` · For the item or items to build now, each with
   its dependencies delivered, fill the Meaning part of the plan. The
   template's fields are the judgments, the need for an independent review
   among them. One item is the default; several only when the owner says
   so or they cannot be delivered apart.
   - Ref: rules `research`, `independent-review`
   - Produces: `plan` › meaning
13. judge `approve-meaning` · Approve the meaning?
   - Options: approve / revise / withdraw
   - Stop: always
   - Ask: approve the Meaning part exactly as it will be recorded, with the
     requirements the items add, change or remove beside it.
14. act `write-meaning` · Open the change with the command (`govkit open`):
   it creates the change's branch and worktree and the plan from its
   template, and moves this action's drafts there. Go on in that worktree.
   Write the Meaning part exactly as approved, with the approval entry.
   - Mutates: the plan's Meaning part
   - Produces: `plan` › meaning; `plan-ledger` › approval
15. act `write-tasks` · Write the plan's Tests and Documentation sections,
   then the tasks that deliver the meaning, as the template asks. First look
   once more at the exact files and tests the tasks will touch, at the
   current commit. Draft each document's wording in full. Add no decision
   about the meaning and omit none.
   - Mutates: the plan's Tasks part
   - Produces: `plan` › tasks

**Records:**
- `research` › question — `plan-research` · when: something the work depends on is not yet known
- `research` › report — `conduct-research` · when: a question was asked
- `capability` › purpose — `scope`, `write-intent` · when: a capability is new or its purpose changes
- `items` › item — `shape-items`, `shape-requirements`, `write-intent` · when: an item is new or changed
- `governance-ledger` › approval — `write-intent` · when: a purpose or an item is new or changed
- `plan` › meaning — `develop-meaning`, `write-meaning` · when: on plan written
- `plan-ledger` › approval — `write-meaning` · when: on plan written
- `plan` › tasks — `write-tasks` · when: on plan written

**Routes:**
- **plan written** → plan-review
  - Kind: next
  - Decided by:
    - `approve-meaning` → approve
    - `write-tasks`
- **intent approved** → intent recorded
  - Kind: end
  - Decided by:
    - `approve-intent` → approve and stop
- **withdrawn** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-intent` → withdraw
    - `approve-meaning` → withdraw

**Notes:**
How the intent is worked out: it is a conversation, approved once at its
end. Propose, then ask: never open with a question the request or the
repository could answer. One thing at a time: the division, then the items,
then one item's requirements. Say what you assumed, so the owner can
correct it. Use scenarios as the questions: "when X, then Y: is that
right?" Stop when another round would not change what is recorded.
"revise" returns to the step that developed the text; it is not a route.
The purposes, the items, their approval and the research are committed on
the records branch; the plan and its ledger on the change's branch. The
owner may withdraw a plan at any stop: the route records their words in the
plan ledger, the items stay wanted, and the branch is removed only on their
release. A report that stopped at its budget or was blocked does not
support an intent or a meaning unless the owner has seen that it did. When
more than half of an approved meaning is replaced, hand planning to a fresh
context.
