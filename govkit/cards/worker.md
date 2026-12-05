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
   else: no summary from whoever handed the work over. A task handed after
   a delivery review with findings is given the lines to fix in its packet,
   and corrects only what they name for the task. A review packet says how
   deep the review goes; review to that depth.
2. act `do-unit` · Do the unit and draft the entry its template asks for.
   Correct only what is inside the unit. Draft anything else as a finding
   line or a follow-up line inside that entry.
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
A worker commits nothing and returns no working detail. It runs formatters
and fixers only on the files its unit names, never on a folder. A unit it cannot
complete is returned with what was tried and what is needed.
