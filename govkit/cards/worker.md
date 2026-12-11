## worker · Do one handed unit of work

**Purpose:**
Do one bounded unit that another action handed over (research questions,
tasks, or an independent review) and return its result.

**Context:**
either

**Profile:**
worker

**Procedure:**
1. observe `read-packet` · Read the packet and the repository. Use nothing
   else: no summary from whoever handed the work over.
2. act `do-unit` · Do the unit and draft the entry its template asks for.
   A task: run its Proof, and run it again only after you change something
   it covers; run no other test file and not the suite.
   - Ref: rules `findings`, `follow-ups`, `research`
   - Mutates: worktree files the unit names; the drafted entry
3. judge `result-complete` · Is the drafted entry complete and true, with
   its proof observed?

**Routes:**
- **return** → the calling action
  - Kind: return
  - Decided by:
    - `result-complete`
  - Information:
    - drafts `research` › report: the answer to the questions handed over
    - drafts `plan-ledger` › evidence: one entry per task handed over
    - drafts `plan-ledger` › plan-review: the review, when a plan review was handed over
    - drafts `plan-ledger` › delivery-review: the review, when a delivery review was handed over

**Notes:**
A worker runs formatters and fixers only on the files its unit names, never on
a folder.
