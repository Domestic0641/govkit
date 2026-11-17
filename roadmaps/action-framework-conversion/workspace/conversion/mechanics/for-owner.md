# For the owner

Work session S4, 2026-11-17. This sheet lists what needs your answer before the mechanics inventory can be closed. Each item gives its question number (Q) in the planner's brief, `brief.md`, which has the full evidence.

## What was counted

The inventory (roadmap item A1d) lists every fixed procedure the new design spells out in prose, and every check, hook and rule that today's kit holds only in code. Each needs a home in the new design. A **home** is where a thing lives in v2, for example a rule, a helper command, a check the runtime makes, or nothing (a drop).

- 998 things need a home:
  - 231 reads and writes spelled out in the design's steps;
  - 43 facts the steps need;
  - 247 checks and rules in today's code;
  - 57 parts of the Pi extension or of the Paseo code;
  - 417 test behaviours;
  - 3 small code exports.
- 304 have only one possible home. Each of these says why no other applies.
- 694 have several possible homes, or one that is a drop. These are grouped into 32 questions for the planner. 18 of the questions involve you, because they contain a drop, a gap or a conflict.
- 85 pieces of draft design text are prepared as **held candidates**: text that A4b would adopt into the design if the planner keeps it (`drafts/mechanics.mapping.md`).

## What is asked of you

Three kinds of item need you:

- A **drop**: the thing is not carried into v2. Only you can approve a drop.
- A **gap**: a part of today's code fits none of the nine operations of the new session interface (`osgk session`). The session design (roadmap item A6b) would have to take it back.
- A **conflict**: the new design and today's code say different things.

### Drops

1. **The session binding and the instructions sent with each message** (Q1).
   - What would be lost: the check on every message that the conversation is still inside the confirmed scope, and the reminder within a turn.
   - For dropping: your direction of 2026-11-15, "No per-message hook", is written into the design. A reserve reminder rule exists if a live check shows it is needed.
   - Against: your direction of 2026-10-28 kept "a per-message scope check".
   - Question for you: does the later direction replace the earlier one?
2. **The frame confirmation** (Q2).
   - What would be lost: today's checks of mode, target, entry and provenance, and the five recovery classes (`retry-safe`, `re-establish`, `new-session`, `owner-action`, `stop`) that tell an agent how to recover from a failure.
   - For dropping: the session label replaces the frame at cutover.
   - Against: the roadmap names the recovery classes as needing a home.
3. **The footer at the end of each reply** (Q3).
   - What would be lost: the footer check.
   - For dropping: an earlier design decision (M4) removed footers.
   - Against: A6b still holds the question of a reply line.
4. **How the target is found from the checkout** (Q4).
   - What would be lost: the check of a target's folders and branches across worktrees.
   - For dropping: the frame goes.
   - Against: the new `admission` check still has to find the target.
5. **The progress guidance added at each agent start** (Q5).
   - What would be lost: the instruction that shapes how agents report progress.
   - For dropping: the design does not mention it.
   - Against: it could be kept as a fixed rule in the instruction file instead.
6. **The Pi version and source checks, and the replacement Bash tool** (Q6).
   - What would be lost: a clear failure when Pi is too old or the extension file is wrong.
   - For dropping: the Bash tool exists only for the confirmation.
   - Against: a kit extension stays anyway for labels.
7. **The safety checks of today's action runtime** (Q7).
   - What would be lost: path, platform and record checks.
   - For dropping: the one action they serve is replaced.
   - Against: path and platform checks apply to any action.
8. **The kit installer and updater** (Q8).
   - What would be lost: the only way to install or upgrade the kit.
   - For dropping: the design does not mention it.
   - Against: v2 still has to be installed.
9. **The private OpenSpec runtime store** (Q9).
   - What would be lost: the guarantee that the pinned OpenSpec version runs.
   - For dropping: the store is not mentioned.
   - Against: the design's preflight assumes "the exact runtime".
10. **Line-ending tolerance** (Q10).
    - What would be lost: Windows checkouts would fail text comparisons.
    - For dropping: not mentioned.
    - Against: you use Windows hosts.
11. **Local residue** (Q11).
    - What would be lost: an unused file.
    - For dropping: nothing imports it.
    - Against: none found.
12. **Today's session-helper checks and Paseo parts** (Q18, and the host limit in Q13).
    - What would be lost: checks proven in daily use (launcher, model pair, workspace, statuses), and the rule that Paseo runs only on this Linux host.
    - For dropping: the design says today's helper handles launches only until A6b designs them.
    - Against: the design also says the Paseo adapter is built from today's helper.
13. **The extension's entry, imports and project check** (Q17).
    - What would be lost: the kit's Pi extension.
    - For dropping: the hooks it serves go.
    - Against: the design's `label` operation needs a kit extension.

### Gaps for the session design

1. **Per-request hooks of the Pi extension** (Q12).
   - What would be lost: anything that adds text to, or reads, each model request or tool call.
   - For returning it to A6b: no session operation does it.
   - Against: the design chose not to have such hooks.
2. **Paseo parts with no matching operation** (Q13): making a workspace, recording an invocation, showing model pairs, resuming a poll.
   - For returning them to A6b: none of the nine operations does these things.
   - Against: the session layouts may already cover workspace making.

### Conflicts

1. **Finding sessions by label or by commits** (Q14).
   - Today: the kit finds a change's planner by its Paseo label in the same worktree.
   - The design: sessions are found from commits, and labels are never read as the record.
   - What would be lost: today's tested label lookup.
2. **Who protects human-managed Paseo workspaces** (Q15).
   - The cleanup command names Paseo, while another passage says nothing in the design depends on Paseo.
3. **Saved review state** (Q16).
   - Today the reviewer dispatch saves state so that a timed-out review can be polled again. The design keeps no store of sessions.
   - What would be lost: resuming a review wait after the ten-minute limit.

## What is not known

- Whether the 2026-11-15 direction replaces the per-message scope check of 2026-10-28 (Q1).
- Whether the live check that would bring back the reserve reminder has run (Q1).
- A6b's decision on a per-reply line (Q3).
- How `admission` finds a target that has only an archive (Q4).
- The minimum Pi version for v2 (Q6).
- Which of today's runtime guards the runtime work will reuse (Q7).
- Whether installation is in this roadmap's scope (Q8).
- Whether a review that outlives its wait can be found again from the records (Q16).
- Where the "execution stop" fact comes from (Q28).

## The planner's recommendations

## Your answers
