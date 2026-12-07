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
   and corrects only what they name for the task. A plan-review packet
   lists the steps to do; do those.
2. act `do-unit` · Do the unit and draft the entry its template asks for.
   Correct only what is inside the unit. Draft anything else as a finding
   line or a follow-up line inside that entry.
   - Ref: rules `findings`, `follow-ups`, `research`
   - A task: the actions on its "Actions:" line are approved work, and a task without the line has none. Before any other action on the always-yes list (rule `always`, rule 1) stop and return it as an open finding; never take it. Write each action taken in the evidence's section "Actions that needed a yes".
   - A task: run its Proof, and run it again only after you change something it covers; run no other test file and not the suite. A proof that fails for a reason outside your change is not yours to fix: return the unit and say why.
   - A review: run no test. Judge a proof's size by reading it; the mechanical check is the proof of record.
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
