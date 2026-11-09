# S1: execute workflow, passes 0, 1 and 2a (converter)

You are the **converter** for the OSGK action mapping. This session is the
first of three sittings that map the kit's execute sources to the execute
workflow's two actions: `change.execute` and `execute.worker`.

## Your frame and limits

You are a work session inside the Execute stage of governed change
`draft-execute-workflow` (roadmap `action-framework-conversion`, item A1b).
Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target `draft-execute-workflow`,
  authorized entry `osgk-change-execute`. Provenance: the owner approved this
  change's plan and its execution at Plan Review
  (`openspec/changes/draft-execute-workflow/plan-review.md`). That approval
  covers this task text verbatim, as committed in this change at the
  checkpoint Plan Review presented, and its model pair. The owner waived a
  separate ask before each launch.
- **Do only this task.** Do not run the Execute workflow's own lifecycle:
  do not tick `tasks.md`, write the change's `evidence.md` or hand off to
  Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish. Never modify the kit's normative text, or
  anything under `openspec-kit2/`.
- **Owner decisions.** If anything needs one, write it in the handoff note
  and stop. Do not ask, and do not guess.
- **Committing.** Commit only on branch `change/draft-execute-workflow`. Do
  not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-execute-workflow/`. Run W's scripts from W.
- **The kit is this worktree.** It is read at this change's base
  `d4fadebb`, read-only. First confirm that
  `git diff --quiet d4fadebb HEAD -- .agents .openspec-kit openspec/specs`
  exits 0. If it does not, stop.
- **Read first,** in this order:
  1. `W/docs/mapping-brief.md` in full: §9 and "The compressed shape", then
     §13 errata last;
  2. `W/STATUS.md`;
  3. `K/schema/action-schema.md`;
  4. `K/docs/principles.md`;
  5. `C/proposal.md` and `C/design.md`, above all D3 and D4.
- **Then read:**
  - `K/framework.md`'s `change.execute` and `execute.worker` cards, the
    rules they cite, the `change-ledger` Information item (above all its
    evidence entry) and the `worker` profile;
  - `W/drafts/review.md`'s `execution-stop` command and `review.dispose`
    action, and held items H-K3 and H-K8 in `W/drafts/review.mapping.md`;
  - `K/templates/change-ledger/evidence.md`;
  - `W/HANDOFF.md` §c items 7, 8, 9, 14, 31 and 43;
  - the comments of `W/conversion/planning/sources.txt`,
    `W/conversion/frame/sources.txt`, `W/conversion/change/sources.txt` and
    `W/conversion/review/sources.txt`, which name the headings each left
    for the execute set;
  - `W/conversion/drift/register.md`.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

## Pass 0: the source set

Write `W/conversion/execute/sources.txt` in the format and comment style of
`W/conversion/review/sources.txt`:

- **Header comment.** Name the kit commit `d4fadebb` and the two actions.
- **The set.** It is brief §5's execute row:
  - `.agents/skills/osgk-change-execute/SKILL.md`;
  - `openspec/specs/change-execution/spec.md`;
  - `.openspec-kit/standards/testing-and-evidence.md`;
  - `.openspec-kit/standards/recovery.md`;
  - `.openspec-kit/standards/coding.md`.

  Take whole files unless a heading is plainly another workflow's. A file
  or heading another set already holds stays in, and the skeleton's
  `carry:` pointers show the earlier reading. Add a section of any other
  kit file only if an earlier set's comment left it for execute, or a drift
  register entry names it for A1b's pass 0. Give the reason in a comment
  that names the comment or the entry.
- **Register-named sources outside the five files** (design D3). Two
  register entries name sources that are in no execute file:
  - `2026-10-29-recoverable-session-handoff-interruption`: the
    `agent-action-runtime` requirement "A native Bash timeout is not
    reported as an owner interruption";
  - `2026-10-31-check-integration-before-archive`: the
    `agent-action-runtime` requirement "Local archive restrictions preserve
    independent receiving admission" (Change Execute and Change Review may
    enter an archived change on its own branch).

  Add each requirement heading to `sources.txt` with a comment naming its
  entry. If a heading is plainly another workflow's alone, leave it out
  instead, and name that workflow in the entry's Note.
- **The drift since `64424a6f`.** None of the five files changed between
  `64424a6f` and `d4fadebb`. Record that in the header comment.

Then run `node bin/skeleton.mjs execute` from W. It writes
`conversion/execute/ledger.md` and `progress.md`. The skeleton records the
worktree tip as its kit commit. In the ledger header and in the pass 0 row
of `progress.md`, add that the kit sources are identical to `d4fadebb` (the
check above).

Commit `draft-execute-workflow: S1 pass 0, execute source set and skeleton`.

## Passes 1 and 2a: inventory and plain classification

Do the passes as brief §9 states them, file by file in `sources.txt` order,
on `conversion/execute/ledger.md`:

- **Pass 1.** Cut each prefilled statement to the duty it carries, in the
  kit's words. Split only as the brief says (`R<n>a`, `R<n>b`). Never delete
  or renumber. Apply the `carry:` readings where they fit, translated to the
  current names, and say so in the Note.
- **Pass 2a.** Give every row a destination from brief §7. Where you are
  unsure, write `review:<best guess>` and move on.

What is particular to this workflow:

- **Where the work happens:**
  - choosing and ordering the next tasks and delegating them is
    `change.execute`'s `next-tasks` with `work.delegation`;
  - carrying out a task and proving it is `execute.worker`'s
    `is-each-task-done`;
  - judging that the tasks are done and writing their evidence is
    `change.execute`'s `are-the-tasks-done`;
  - verifying each unit against its task and evidence is `verify-units`;
  - bounded retries and a wrong plan are `plan-executable` with
    `recovery.bounded`; a stop is the `blocked` route;
  - the delivery checkpoint and handoff are the `tasks done` route.
- **Other workflows' work stays theirs.** Planning a task is
  `change.write`'s; reviewing delivery is `review.delivery`'s; deciding a
  blocker is `review.dispose`'s; the archive is `change.complete`'s.
  Statements whose work happens there go to that action's existing step.
- **Shared judgments are rules.** Evidence by risk, observable completion,
  experiments and coding practice go to the cited `verification.*`,
  `evidence.*` and `build.coding` rules where a rule already holds the
  judgment.
- **Helper mechanics** (dispatch, wait, collect, checkpoint scripts, the
  whitespace check) are `command:<id>`, `tool:<id>` or
  `left-to:kit-mechanics`, as the frame and change ledgers read them.
- **Ids.** Use only ids in `K/framework.md`, `W/history/adopted-drafts/*.md`,
  `W/drafts/review.md` and the four existing `catalogue-additions.md` files.
  For a kit helper, fact or item with no id yet, write
  `review:command:<proposed-id>` or `review:fact:<proposed-id>`. Never
  create ids, labels, rules or conflicts: those are the distiller's.
- **Step labels.** Use the card's step labels. Where no card step fits,
  write `action:<action>/step:*` with the proposed step in the Note. The
  distiller labels it.
- **Mark `review:` wherever a source touches an A1b item the owner has not
  decided:**
  - item 8 (`task` on evidence);
  - item 9 (verify, not redo, on re-entry);
  - item 14's execute part (the evidence result vocabulary);
  - item 31 (re-entry with a revised plan; stopping a run against
    `execution-stop`);
  - item 43 (b) (template lines; the tasks template's Documentation
    section);
  - item 7's execute pair (the blocker and its decision).

  Name the item in the Note.

After each file, run `node bin/check-mapping.mjs execute` and add a log row
to `progress.md` with the file done and the counts. Commit after each file:
`draft-execute-workflow: S1 pass 1-2a, <file>`.

## Finish

- **The checks.** `node bin/check-mapping.mjs execute` must report 0
  problems. Read every warning and name each kind in the handoff note.
  `planning`, `frame`, `change` and `review` must report what design D6
  records.
- **The register.** Add one Note to each of the five register entries that
  name A1b's pass 0 (design D3). Each Note names the execute rows that took
  it, or says "nothing for execute" with the reason. For the two entries
  above, the Note names the rows of the added headings, or the workflow
  that takes a heading left out. Edit nothing else in the register.
- **STATUS.** In `W/STATUS.md`'s workflow table, set the execute row (it
  now shares a row with complete; give execute its own row). Set the "Next
  step" (S2, the distiller) and the checkpoint line (the execute ledger
  reads `d4fadebb`).
- **progress.md.** Set passes 0, 1 and 2a to done (converter, Claude
  Opus 5.5 medium). Write a **handoff note for the distiller**:
  - the number of `review:` rows and their topics;
  - the `step:*` rows and their proposed steps;
  - the sources that were hardest to read;
  - the ids you proposed most often;
  - every row you could not place;
  - any tooling defect.

  Do not write a launch prompt: the next sitting's task is fixed in
  `C/sittings/`.
- **Commit** `draft-execute-workflow: S1 done, passes 0-2a`, and reply with
  the checker's counts and the handoff note in one fenced block.

You may modify only:

- `W/conversion/execute/` (new);
- the five register Notes;
- the execute row, next step and checkpoint line of `W/STATUS.md`.
