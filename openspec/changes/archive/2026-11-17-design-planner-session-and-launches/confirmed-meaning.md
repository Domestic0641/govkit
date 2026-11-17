# Confirmed protected planning meaning: design-planner-session-and-launches

- **Owner confirmation:** "approve", 2026-11-16, in the planner session on
  `main` (Paseo agent `5b70f847-3f75-4b55-9fe3-2be665b91555`, Pi session
  `01a1e563-3b23-7106-aabc-ef1482bb4d17`). It answered the message below,
  which that session presented. The message is this change's protected
  planning meaning.
- **Roadmap:** `action-framework-conversion`, item A6b, as published at
  `main@137ebaa3` (review stable, 2026-11-16).
- **Base:** `main@137ebaa3`.
- **Repository publication policy:** balanced (`AGENTS.md`).
- **What the approval authorizes:** the planning writes, the effect envelope
  in the design, and Change Execute of the plan once Plan Review returns it
  stable. The owner did not say "plan only".

Everything between the two marker comments is the presented message, word
for word, with its closing footer. Nothing in it is edited. The proposal's
"Facts refined at planning" section records where a figure in it is counted
more exactly; the words below stay as the owner saw them.

<!-- BEGIN CONFIRMED MESSAGE (verbatim) -->

A6b is ready for your confirmation, and nothing has been written yet. I recommend one change, with eight decisions settled now, before any drafting; replying "approve" accepts every recommendation below.

## The problem

The new framework has no agreed design for sessions. Three things are open:

- **A6a left work for A6b.** It left 34 launch and session rows and eight held items (H-A6b-1 to 8), plus the cleanup item H-L1.
- **Adopted text still names Paseo.** `framework.md` names it in three commands (`session-launch`, `worktree`, `branch-cleanup`), and you want none after cutover.
- **The sources have moved.** 13 launch and session source files have changed since the ledgers were written, across 26 archived changes.

## What A6b delivers

Design text only, in the conversion workspace. A4b adopts it later.

- **A new draft, `drafts/sessions.md`, with its mapping file.** It covers the eight parts of the roadmap's A6b item:
  - one planner session per target;
  - the three route kinds;
  - questions quoted through the planner;
  - launches with no manual steps;
  - a new planner session from a follow-up in one step;
  - the harness-neutral session interface, with Pi as its first adapter;
  - flexible orchestration;
  - cleanup at every integration.
- **A home for each of the 34 rows**, and for every statement the source changes add.
- **Replacement text for every adopted or drafted passage that names Paseo or `session-launch`.** It is held for A4b, with a clause-by-clause table so no condition is lost. Nothing already adopted or accepted is edited.
- **An adapter table.** For each interface operation it gives what Pi provides, with the place in Pi's documentation, and what a Claude Code adapter would need.

**Not included:**
- no build and no live runs;
- no inbox, session graph or stored session index;
- no Claude Code adapter;
- no edits to the kit, `framework.md`, A6a's drafts, the ledgers, the roadmap or the improvement packets.

## Your decisions

1. **Footer.** Recommended: the agent writes no state line in each reply. The session's label is stored with the session and shown as its name in the harness's own session list. A written line is added only if A4b's live test shows the agent loses track without one.
2. **What cleanup covers, at every integration.** Recommended:
   - **Removed without asking:** the integrated branch (local and remote), its worktree, the operation's own scratch folders, and its own finished worker sessions.
   - **Listed with a recommendation, removed only on your answer:**
     - other branches already merged;
     - worktrees whose branch is gone or merged;
     - open sessions of closed targets;
     - orphaned follow-ups;
     - proposed ideas whose origin has closed and that nothing took up.
   - **Never removed:** unmerged branches (listed only), session files (closing a session stops it and marks it closed), untracked files, and anything outside this repository.
3. **A session in another repository.** Recommended: it starts only after your yes, in a qualified checkout of that repository on this host, under that repository's own rules, with sensitive detail removed. It is a planner session there, so nothing returns here. If there is no qualified checkout, you get a sanitized handoff to carry yourself.
4. **The four orchestration limits.** Recommended: yes to all four.
   - You approve an agent-designed sequence before it is used.
   - It is recorded with the target.
   - A departure returns to you.
   - It changes who does the work and with which model, never which records, approvals and reviews apply.

   Two clarifications: when you prescribe something in chat, your words are the approval; and an unavailable model stops the work and is never substituted.
5. **Waiting for a session's result.** Recommended:
   - For short sessions, such as reviews and research, the planner waits in its turn.
   - For long ones, such as execution, the planner ends its turn and the result is committed to the records. The planner picks it up when the harness delivers the return, or at your next message.

   The design must work without live delivery.
6. **One change or two.** Recommended: one. The routes, the interface and cleanup share one draft and one audit, and splitting would leave routes that point at an undesigned interface. The simpler alternative is the roadmap's split, which costs a second full lifecycle.
7. **An early read.** Recommended: after drafting and before the audit, you read a short walk-through of how the design behaves, and your answers are applied first. All three A6a redesigns followed your first read of delivered drafts. Skipping it is simpler but risks repeating that.
8. **Models**, all through `claude-bridge/`:

| Part | Model, thinking |
|---|---|
| Planner (Initiate, Plan Review Stage 2, Change Update, Change Review Stage 2) | Fable 5.2, high |
| Plan Review Stage 1 and Change Review Stage 1 (isolated) | Opus 5.5, high |
| Drafting sitting, including the plain-language pass | Fable 5.2, high |
| Audit and paper replays (fresh session) | Opus 5.5, high |
| Fix sitting (only if needed) | Fable 5.2, high |
| Execute orchestrator and Change Complete | Opus 5.5, medium |
| Row, mention and drift collection | Script, no model |

## How it runs

1. **Collect.** A script collects the 34 rows, the Paseo and `session-launch` mentions, and the changed sources.
2. **Draft.** One drafting sitting.
3. **Your read.** A fix sitting follows only if your answers change the text.
4. **Audit.** One fresh audit.
5. **Fix.** One fix sitting, only if the audit lists items. A second material failure comes back to you instead of starting another cycle.

Compared with the smallest plan (one drafting sitting and one audit), this keeps the script, your early read and the conditional fixes. It drops a separate plain-language sitting, any live check and a second audit; Change Review checks the final text.

## How it is proved

- **Paper replays on real cases**, each step citing the rule or operation used:
  - A6a's executor question reaching you through the planner;
  - a real fresh review launching and returning;
  - this session's own start from a follow-up;
  - A6a's 14 sittings traced through the interface;
  - cleanup replayed against A6a's completion and the 2026-11-16 roadmap publication.
- **Mechanical checks:**
  - every row has a home;
  - no interface operation names Paseo or anything only Pi has;
  - every Paseo mention has a replacement;
  - the changed files stay inside the approved paths;
  - the front end's check reports 0 problems.

## What is uncertain

- **Pi beyond session creation is unproven.** The B3 spike only created session files, on Pi 1.2.0; Pi is now 1.5.2. The design maps each operation to documented Pi features, and the runtime proves them live. A gap found then comes back as a correction.
- **Waking an idle planner session from outside is unproven in Pi.** That is why decision 5 must not depend on it.
- **After cutover you open sessions from the harness's own list, by label.** There is no multi-session panel until the after-cutover item.

## What "approve" starts

- I check the name is free, then create the branch `change/design-planner-session-and-launches` and its worktree.
- I launch a continuation planner session there on Fable 5.2 high. It writes the plan and hands it to Plan Review.
- Change Execute starts automatically once Plan Review returns the plan stable, unless you say "plan only".
- Execution launches only the sittings above and writes only:
  - `workspace/conversion/sessions/`;
  - `workspace/drafts/sessions.md` and its mapping;
  - `workspace/STATUS.md`;
  - the change folder.
- Nothing is pushed beyond the balanced policy's checkpoints, and no Windows host is used.

---

- **Working mode:** GOVERNED
- **Target:** change / design-planner-session-and-launches (action-framework-conversion A6b)
- **Authorized entry:** osgk-change-initiate
- **Authority evidence:** owner, 2026-11-16: "ok start a6b.", "This all sounds good", and "approve" to this planner launch
- **Current workflow / gate:** osgk-change-initiate / protected planning meaning awaiting confirmation
- **Branch:** main
- **Checkpoint / commit:** `137ebaa3`, equal to `origin/main`; nothing written; untracked `dist/` was already there
- **Next recommended action:** Owner approves, or answers decisions 1 to 8 differently

**Control returned because:** Approval required — the planning meaning and its eight decisions need your confirmation before the branch, worktree and plan are created.

<!-- END CONFIRMED MESSAGE (verbatim) -->
