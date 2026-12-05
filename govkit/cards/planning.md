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
2. judge `settle-findings` · On re-entry: list the findings (`govkit finding
   list <name>`) and settle each open one, as the findings rule says, with
   `govkit finding settle`; do not edit the ledger by hand. A finding that touches a purpose, a wanted item or
   the meaning sends the work back through the stop that approved it.
   - Ref: rules `findings`
3. judge `understand` · Runs only when the request is unclear: ask only
   what is unclear, and go on when the owner has answered. A clear request
   goes straight on to `plan-research`. With no request, the work starts at
   `develop-meaning` for items that exist.
4. judge `plan-research` · Write the questions that the intent and the
   meaning depend on, and hand them after the owner has said what is wanted
   (the request, or their answer to the first ask), not before. The first is always: which repository surfaces
   relate to this work? A question a report already answers for the
   present commit is cited, not asked again.
   - Ref: rules `research`
   - Produces: `research` › question
5. delegate `conduct-research` · Have each question answered. When you have
   already read the code and the answer is a fact about the repository,
   answer it here in one short note, and write no question entry for it.
   Otherwise ask a worker (`govkit hand --unit research --wait`).
   - Invokes: worker
   - Passes: the questions, each with its decision, budget and stop condition
   - Expects: `research` › report
   - Then: `scope`
   - Produces: `research` › report; `research` › note
6. judge `scope` · Propose only the capabilities the request needs: an
   existing one when its purpose fits, and a new one only when none fits,
   with one line each on what it covers and leaves out. The ask says which
   is existing and which is new, and why. Talk it through
   until the owner agrees. Draft the purpose of each new capability; the
   template's fields are the judgments.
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
   removes: a name, one plain sentence, and its scenarios (each a short
   name, a WHEN and a THEN). Offer concrete scenarios, the edge cases the research found among them, and ask which
   are right, wrong or missing. A requirement says what is true and holds
   no design choice.
   - Produces: `items` › item
9. judge `order` · Say what each item depends on, or that nothing depends
   on anything, and so what can be done first. Where it is not already
   known, ask what matters most to the owner. Recommend what to work on
   next.
10. act `write-intent` · Write the purposes and the items, and the approval
   entry's other sections. In an item, Why is two sentences. Say what the
   item does for each capability it touches (each has its own Capability
   section and Contributes-to bullet) and which objective it serves. "You
   will see" is what the owner can observe. The command writes "Shown to
   the owner" from the items and purposes, so write nothing there; say why
   each part that remains is needed. "What comes next" holds your recommendation, which
   is printed last; the route taken records the owner's choice. Then check the drafts: `govkit route planning <name>
   "intent approved" --check`.
   - Mutates: the capability purposes and wanted items named
   - Produces: `capability` › purpose; `items` › item; `governance-ledger` › approval
11. judge `approve-intent` · Approve the intent?
   - Options: approve and plan now / approve and stop / revise / withdraw
   - Stop: when a purpose or an item is new or changed
   - Ask: show the text the check printed under "Put this to the owner",
     unchanged, and ask; show the full text only when the owner asks. "What
     comes next" holds the recommendation, and the route taken records the
     owner's choice. When the intent is one small item, the plan is drafted
     and its Meaning written and checked before this stop. The intent and the meaning are
     then put as one decision in one ask, and the owner's one answer is
     passed to both routes.
12. judge `develop-meaning` · For the item or items to build now, each with
   its dependencies delivered, draft the plan (`govkit record new <plan name> plan
   --items <id>[,<id>]`): it writes `plan.md` from its template into this
   action's drafts folder; `govkit record submit <plan name> plan` checks it. No branch or worktree exists until the owner says
   yes. The plan has its Items line and a row in "How each scenario is
   shown" for each scenario of the items. Write the Meaning part of that
   draft. The template's
   fields are the judgments, the Review and Why lines among them: weigh the
   factors the rule gives and set the level of the plan review
   (check, review or challenge). The owner may change it with one word:
   `govkit level`. In the scenario table, mark each row `owner` or `proof` under
   Confirmed by; the scenarios the owner would notice in practice are `owner`.
   One item is the default; several only
   when the owner says so or they cannot be delivered apart.
   - Ref: rules `research`, `independent-review`
   - Produces: `plan` › meaning
13. act `write-meaning` · The owner approves the plan's Executive summary,
   so write it for them: short bullets, one plain sentence each, saying
   what will be built, what each item adds, what it does in practice and
   what was left out. Put in "What changes where" the concrete thing they
   are most likely to correct. For a first approval write nothing in the
   approval entry: the command fills it from the plan. For a revised
   meaning write "What changed" and the `re-check` line (`in context: <why
   the revision is a small, bounded, low-risk edit>` or `fresh reviewer`).
   Then run `govkit route planning <plan name> "plan written" --check`,
   which stores the fingerprint of what the owner will be shown.
   - Mutates: the plan-ledger approval entry
   - Produces: `plan-ledger` › approval
14. judge `approve-meaning` · Approve the meaning?
   - Options: approve / revise / withdraw
   - Stop: always
   - Ask: show the text the check printed under "Put this to the owner",
     unchanged, and ask; show the full text only when the owner asks. On
     yes, open the change with the owner's words: `govkit open <plan name>
     --items <id>[,<id>] --approved "<their words>"`. It makes the branch
     and worktree and moves the plan draft and the drafts there. On no,
     the drafts are deleted and nothing else exists.
15. act `write-tasks` · In the worktree, write the plan's Tests and Documentation sections,
   then the tasks that deliver the meaning, as the template asks. Read the
   code each task changes, at the current commit, before writing it; search
   the tests, cards and rules for what the task reverses, and name what you
   find on the Read line; hand
   to a research worker (`govkit hand --unit research`) any task whose
   feasibility is unclear. A step states the outcome and names one file;
   do not prescribe wording. A task of more than about eight steps is two
   tasks. For a document name the file, the reader and the point; the
   task writes the wording and the delivery review reads it. Add no
   decision about the meaning and omit none.
   - Mutates: the plan's Tasks part
   - Produces: `plan` › tasks

**Records:**
- `research` › question — `plan-research` · when: a question is asked of a worker
- `research` › report — `conduct-research` · when: a question was asked of a worker
- `research` › note — `conduct-research` · when: the planner answers a question itself
- `capability` › purpose — `scope`, `write-intent` · when: a capability is new or its purpose changes
- `items` › item — `shape-items`, `shape-requirements`, `write-intent` · when: an item is new or changed
- `governance-ledger` › approval — `write-intent` · when: a purpose or an item is new or changed
- `plan` › meaning — `develop-meaning` · when: on plan written
- `plan-ledger` › approval — `write-meaning` · when: on plan written
- `plan` › tasks — `write-tasks` · when: on plan written

**Routes:**
- **plan written** → plan-review
  - Kind: next
  - Decided by:
    - `approve-meaning` → approve
    - `write-tasks`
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
correct it. Use scenarios as the questions: "WHEN X, THEN Y: is that
right?" Stop when another round would not change what is recorded.
"revise" returns to the step that developed the text; it is not a route.
The purposes, the items, their approval and the research are committed on
the records branch; the plan and its ledger on the change's branch. The
owner may withdraw a plan at any stop; the items stay wanted. Before the
owner's first yes nothing is committed on the change's branch, and a no
removes everything: the route removes the branch, worktree, drafts and
workspaces, and records their words on the records branch. A branch that
holds commits is kept, and the route says how to remove it on their release. Corrected tasks go back to the review by `plan written` with no
owner words and no new approval entry, when the command says the Meaning is
unchanged since its approval. A report that stopped at its budget or was blocked does not
support an intent or a meaning unless the owner has seen that it did. When
more than half of an approved meaning is replaced, hand planning to a fresh
context; the plan is new, and its review is a first review, by a fresh worker.
