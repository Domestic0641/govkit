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
   Correct only what is inside the unit. Draft anything else as a finding
   line or a follow-up line.
   - Ref: rules `findings`, `follow-ups`, `research`
   - Mutates: worktree files the unit names; the drafted entry
3. judge `result-complete` · Is the drafted entry complete and true, with
   its proof observed?

**Routes:**
- **return** → the calling action
  - Kind: return
  - Decided by:
    - `result-complete`
  - Information: drafts: `research` › report, `plan-ledger` › evidence, `plan-ledger` › plan-review or `plan-ledger` › delivery-review; finding lines; follow-up lines

**Notes:**
A worker commits nothing and returns no working detail. A unit it cannot
complete is returned with what was tried and what is needed.
