# Proposal

## Why

The kit still decides some owner stops by matching the text of the owner's words. A plain "yes" is refused because it is shorter than 12 characters or does not name a session or a branch, so the agent asks again or quotes words the owner did not give. Research for idea `action-framework` (research.md entry 15) found these checks at ten places. The owner's rule is that the kit checks only that the owner took a turn, never what they wrote; what the words mean is the agent's judgment, recorded in the entry (`owner.authority`). The kit also asks avoidable second questions: a plain approval accepts only the main question, optional items need a second stop, and a refused command can read as a success. This is sequence item 4, owner stops by turn, not words.

## What Changes

- Every remaining owner-word check becomes a check that the owner took a turn, using the owner-turn count that item 3 delivered: a turn since the kit last asked for that stop, or, when the kit has not asked, the owner's latest turn, so a direction given first answers the stop it names. It covers closing the planner session or another session, a fresh planner replacing an older one, releasing a branch, every session start on the owner's approval, the local-only grant and the waiver at acceptance. The agent records the owner's words in the entry; the kit does not compare them with anything.
- `## Owner answers` no longer refuses a line whose words equal the approval's. The follow-up cleanup list is ordered by status and date, not by a phrase in the owner's words. The measurement report counts approval stops from owner turns and the entries they authorize, not from distinct quoted strings. A trace-table row that was dropped records the owner's words as they were said, with no fixed wording.
- A plain approval at a stop accepts every recommendation presented at that stop, unless the owner excludes one. Optional items are presented as recommendations, so leaving them out or taking them needs no second stop. Closing a session or releasing a branch takes a plain yes to a question that named it.
- Owner stops are easier to read: the completion stop shows the proof first; items are named first, with any code in brackets after; a refused command says "refused" on its last line; a suggested corrected call passes the command's own checks.
- A route also commits follow-up drafts for its target that sessions now closed left uncommitted, and names any draft it still leaves.
- `owner.authority` gains one paragraph, "In the record", saying where the owner's words go and the one test for reusing an earlier owner message; the other places that state it cite it.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The command contracts and rule text in `framework.md` change to match; no accepted requirement in `openspec/specs/` changes.

## Impact

- `.openspec-kit/bin/` (session close and start, the route command, branch cleanup, the completion route and steps, the Owner answers check, the trace-table check, measurement) and its check cases.
- `.openspec-kit/framework.md` and the copies the kit renders from it; the templates that carry owner words.
- No effect outside this repository before completion.
