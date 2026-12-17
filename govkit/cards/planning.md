## planning · Work out what is wanted, and plan it

**Purpose:**
Work out with the owner what is wanted (Intent View before Gate 0), then plan
and advance the chosen item (Expanded View after Gate 0, with `# Intent`
locked by default).

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-context` · Read what the command printed.
   - Phase: 1
2. judge `understand` · Ask only what is unclear; wait for the answer.
   If intake starts from a wanted item, rate it at `rate-starting` and start
   its planner (`govkit hand <name> --unit planning --items <id>[,<id>]`), or
   continue into Expanded View if the host cannot start one.
   - Phase: 1
3. judge `plan-research` · Write the questions that the intent or the plan
   depends on, whenever research is needed.
   - Phase: 1 or 2
   - Ref: rules `research`
   - Produces: `research` › question
4. delegate `conduct-research` · When Gate 1 requires a research worker, hand
   each question to a fresh worker (`govkit hand <name> --unit research`);
   otherwise answer inline. Independent questions may go to several workers at
   once with `--questions`.
   - Phase: 1 or 2
   - Ref: rules `workers`
   - Invokes: worker
   - Passes: the questions, each with its decision, budget and stop condition
   - Expects: `research` › report
   - Produces: `research` › report; `research` › note
5. judge `scope` · Propose the capabilities the request needs. Talk it through
   until the owner agrees. Draft the purpose of each new capability.
   - Phase: 1
   - Ref: rules `research`, `capabilities`
   - Produces: `capability` › purpose
6. judge `shape-items` · Propose the pieces of work, with dependencies and
   overlaps settled: take it in, keep it apart with the boundary written down,
   or file it as a follow-up.
   - Phase: 1
   - Ref: rules `research`, `follow-ups`
   - Produces: `items` › item
7. judge `shape-requirements` · Take one item at a time. For each capability
   it touches, propose the requirements it adds, changes or removes, with their
   scenarios.
   - Phase: 1
   - Ref: rules `capabilities`
   - Produces: `items` › item
8. judge `order` · Say what can be done first. Where it is not already known,
   ask what matters most to the owner. Recommend what starts now.
   - Phase: 1
9. act `write-intent` · Write purposes and items (`govkit record new <plan
   name> purpose --id <capability>`, `... item --id <id>`) and `# Intent` in
   `change.md` (or lightweight queued items for later work).
   - Phase: 1
   - Mutates: the capability purposes and wanted items named
   - Produces: `capability` › purpose; `items` › item; `governance-ledger` › approval
10. act `rate-starting` · After items are shaped and ordered, rate what starts
   now: `govkit level <name> risk <r> openness <o> reach <c> --why "<risk>"
   --why "<openness>" --why "<reach>"`.
   - Phase: 1
   - Ref: rules `ratings`
   - Mutates: the start record
11. judge `approve-intent` · Approve the intent (Gate 0)?
   - Phase: 1
   - Options: approve and plan now / approve and stop / revise / withdraw
   - Stop: when a purpose or an item is new or changed
   - Ask: check drafts first (`govkit advance <name> --check` or `govkit route
     planning <name> "intent approved" --check`). Show "Put this to the owner"
     unchanged with the 1-line gate trace, and ask; show the full text only
     when asked. On yes, run `govkit advance <name> --owner "<their words>"`
     (or `intent approved` to hold).
12. judge `settle-findings` · On re-entry: list findings (`govkit finding list
   <name>`) and settle each open one with `govkit finding settle`; never edit
   the ledger by hand. For an unapproved always-ask action (rule `always`,
   rule 1), ask the owner about that action alone, record their words, add it
   to the task's `Actions:` line, and advance.
   - Phase: 2
   - When: findings
   - Ref: rules `findings`
13. judge `develop-plan` · With `# Intent` locked by default (editing `# Intent`
   invalidates Gate 0 and triggers targeted re-approval on the next `govkit
   advance`), draft `change.md` (`govkit record new <plan name> plan --items
   <id>[,<id>]`), write `# Plan` (Meaning, parts affected, tests,
   documentation, tasks) and firm up ratings from the parts affected (`govkit
   level <plan name> risk|openness|reach <rating> --why "<reason>"`).
   - Phase: 2
   - Ref: rules `research`, `ratings`
   - Produces: `plan` › meaning; `plan` › tasks
14. act `advance-plan` · Validate and transition with `govkit advance <name>`
   (or compatibility routes `plan written` / `done in place`). Gates 2–5
   evaluate mechanically from `govkit/config/gates.yaml`, auto-skipping
   `none`/`skip` gates and dispatching review or execution when due.
   - Phase: 2
   - Mutates: `change.md` and the plan-ledger approval entry
   - Produces: `plan-ledger` › approval
15. judge `approve-plan` · When Gate 4 requires owner approval (design choice,
   protected surface, or post-review sign-off), approve the plan?
   - Phase: 2
   - Options: approve and begin / approve and hold / revise / withdraw
   - Stop: only if Gate 4 requires owner approval
   - Ask: run `govkit advance <name> --check` (or `plan written --check` /
     `plan approved --check`). Show "Put this to the owner" unchanged and ask.
     On yes, run `govkit advance <name> --owner "<their words>"` (and `govkit
     hold <name> --owner "<their words>"` if holding). On no, take `withdrawn`
     with their words.

**Records:**
- `research` › question — `plan-research` · when: a question is asked of a worker
- `research` › report — `conduct-research` · when: a question was asked of a worker
- `research` › note — `conduct-research` · when: the planner answers a question itself
- `capability` › purpose — `scope`, `write-intent` · when: a capability is new or its purpose changes
- `items` › item — `shape-items`, `shape-requirements`, `write-intent` · when: an item is new or changed
- `governance-ledger` › approval — `write-intent` · when: a purpose or an item is new or changed
- `plan` › meaning — `develop-plan` · when: on plan written
- `plan` › tasks — `develop-plan` · when: on plan written
- `plan-ledger` › approval — `advance-plan` · when: on plan written

**Routes:**
- **plan written** → plan-review
  - Kind: next
  - Decided by:
    - `advance-plan`
    - `approve-plan` → approve and begin
- **plan approved** → execute
  - Kind: next
  - Decided by:
    - `approve-plan` → approve and begin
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
    - `advance-plan`
- **withdrawn** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-intent` → withdraw
    - `approve-plan` → withdraw

**Notes:**
How intent is worked out: it is a conversation, approved once at Gate 0.
Propose, then ask: never open with a question the request or repository could
answer. Use scenarios as questions ("WHEN X, THEN Y: is that right?") and stop
when another round would not change what is recorded.

To hand planning on, write a brief and run `govkit hand <name> --unit planning
--brief <file>`. The brief holds the owner's request in their words, decisions
and approvals so far, ratings with reasons, what was read, where drafts and
records are, and what is left to do. Record any owner yes before handing on:
the new session works from records, not the brief.
