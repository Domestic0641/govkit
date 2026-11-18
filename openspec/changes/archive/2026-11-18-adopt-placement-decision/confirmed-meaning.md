# Confirmed meaning: adopt-placement-decision

This file keeps the protected planning meaning the owner confirmed, as the
launch packet of this planner session carried it. It is the change's record
of the confirmation and of the owner's answers to Q2 to Q9.

## Where it comes from

- **The confirmation.** The owner answered the planner's protected-meaning
  message on 2026-11-18 with: "1. Yes but the reviewer should consider all
  possible alternative designs and assess against the criteria / 2 ok / 3 ok
  / Go!".
- **The launch.** The owner then approved this work session with "Start the
  session".
- **Source session.** Paseo agent `cb82d999-88d4-4380-a889-e45447966f35`, Pi
  session `01a1ec95-bfd4-744c-95b0-3a5d9f2942b7`. The message the owner
  answered is in that session. This file copies the meaning from the launch
  packet, which summarised it.
- **Place.** Repository `/home/ubuntu/Dev/openspec-governance-kit`, branch
  `change/adopt-placement-decision`, created at `origin/main@0d9942017e91`.
  Paseo workspace `wks_db4cc984a871b709`. The local `main` (`f012f622`) had
  diverged from `origin/main`. It was left untouched, and the comparison
  with it is limited.

## The meaning, as confirmed

The design text is changed only in `openspec-kit2/`. The decision is the
roadmap `action-framework`'s item P, read at `origin/main@0d994201`. Its
source is `roadmaps/action-framework/placement-decision.md`.

1. `change.propose`'s route creates the change's branch and worktree (helper
   `worktree`) and commits the change folder there. The idea's entries still
   go to `ideas`. `change.write`, `review.planning` and execution reuse the
   same branch and worktree. The planner session stays in the primary
   checkout and runs every command for the change inside the worktree, from
   the approval of the meaning on.
2. `idea.intent`'s `read-context`, the overlap check at `change.propose`,
   `sequence-status` and routing read active changes from `change/*`
   branches, local and published, without a checkout.
3. Idea and follow-up drafts never reach the default branch: for example,
   `.gitignore` lists `ideas/` and `follow-ups/`. Commits to `ideas` use
   B3's method, which needs no checkout, with the old-tip guard. They retry
   when the tip moved or a push was rejected.
4. A change withdrawn before completion keeps its tip under an archive ref,
   so the idea ledger's "became" link still resolves.
5. Principle 15 (`docs/principles.md`) and
   `docs/infrastructure-requirements.md` §3.2 and §3.7 to §3.10 are restated
   to match.
6. Q2 to Q9 of the A4b owner file are decided as below. The answers are
   recorded in the adopted text and in this change's record.
7. Two label fixes from conversion item 44 (e): the label command has one
   name, `osgk session-label` (command `session-label`). `osgk session label`
   and the `label` operation of command `session` are removed. The sentence
   on the `.osgk-session-label` fallback is removed (`framework.md`, near
   lines 4156 and 4222 at the base).

## The owner's answers to Q2 to Q9

The questions are in
`roadmaps/action-framework-conversion/workspace/conversion/adoption/for-owner.md`,
"Sessions that share the primary checkout (Q2 to Q9)".

| Question | Answer |
|---|---|
| Q2. What "clean" asks of the primary checkout | (a) Today's meaning: no tracked file has a change, whichever session made it |
| Q3. Where the merge is made with no remote | (a) Built apart from every working tree. The default branch moves only into a clean checkout; otherwise the command stops. Now rare |
| Q4. Committing only one's own paths in a shared checkout | Falls away: no governed commit is made from the primary checkout's working tree |
| Q5. Another session's commit between admission and commit | Falls away, for the same reason. Commits to `ideas` are covered by the old-tip guard |
| Q6. Whether two route commands in one checkout must run in turn | Falls away, for the same reason |
| Q7. Which checkout must be clean for cleanup to remove a branch | (a) The worktree of the branch that is removed |
| Q8. Whether a session is told that the default branch moved | (a) No message; it learns at its next admission check |
| Q9. What "idle" asks of a primary checkout that is not the caller | (a) Today's meaning: no unfinished Git operation |

## Boundaries the owner confirmed

- No code, runtime or payload change.
- The `ideas` branch stays as designed.
- No edit to the conversion roadmap, its records, or item 44 of its
  `HANDOFF.md`.
- No roadmap writes.

## Evidence the owner confirmed

- `framework.md`'s check passes, and `check-server` reports 0 problems.
- A search shows that no adopted passage still has a change planned on the
  default branch, that the label command has one name, and that no adopted
  passage names the label-file fallback.
- The owner confirms the answers to Q2 to Q9. Done above.
- `skip_specs: true`: `openspec-kit2/` is non-normative and outside the
  payload. No live behaviour checks.

## The owner's direction for Plan Review

The reviewer must consider every possible alternative design and assess each
against the owner's criteria: fewer commits to `main`; no conflicts or
overlaps between agents; less overhead and complexity.

## Models the owner accepted

All through `claude-bridge`:

- planner: Opus 5.5, medium;
- Plan Review: Opus 5.5, high, in a fresh session;
- Execute: Opus 5.5, medium;
- Change Review: Opus 5.5, high, in a fresh session.
