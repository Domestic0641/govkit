# S1: review workflow, passes 0, 1 and 2a (converter)

You are the **converter** for the OSGK action mapping. This session is the
first of three sittings that map the kit's review sources to the review
workflow's four actions: `review.planning`, `review.delivery`,
`review.worker` and `review.dispose`.

## Your frame and limits

You are a work session inside the Execute stage of governed change
`draft-review-workflow` (roadmap `action-framework-conversion`, item A1a).
Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target `draft-review-workflow`,
  authorized entry `osgk-change-execute`. Provenance: the owner approved this
  change's plan and its execution at Plan Review
  (`openspec/changes/draft-review-workflow/plan-review.md`). That approval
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
- **Committing.** Commit only on branch `change/draft-review-workflow`. Do
  not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-review-workflow/`. Run W's scripts from W.
- **The kit is this worktree.** It is read at this change's base
  `9fd9aedd`, read-only. First confirm that
  `git diff --quiet 9fd9aedd HEAD -- .agents .openspec-kit openspec/specs`
  exits 0. If it does not, stop.
- **Read first,** in this order:
  1. `W/docs/mapping-brief.md` in full: §9 and "The compressed shape", then
     §13 errata last;
  2. `W/STATUS.md`;
  3. `K/schema/action-schema.md`;
  4. `W/docs/principles.md`;
  5. `C/proposal.md` and `C/design.md`, above all D3 and D4.
- **Then read:**
  - `K/framework.md`'s four review action cards, its shared `review.*`
    rules, `rule:review.correction-routing`, the `change-ledger` and
    `idea-ledger` Information items, the `reviewer` profile and the
    `reviewer-dispatch` command;
  - `K/templates/change-ledger/review.md` and
    `K/templates/idea-ledger/review.md`;
  - `W/HANDOFF.md` §c items 7, 11, 14, 29, 30 and 43;
  - the comments of `W/conversion/planning/sources.txt`,
    `W/conversion/frame/sources.txt` and `W/conversion/change/sources.txt`,
    which name the headings each left for the review set;
  - `W/conversion/drift/register.md`.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

## Pass 0: the source set

Write `W/conversion/review/sources.txt` in the format and comment style of
`W/conversion/change/sources.txt`:

- **Header comment.** Name the kit commit `9fd9aedd`, the four actions, and
  the self-check review steps of the producing actions.
- **The set.** It is brief §5's review row:
  - `.agents/skills/osgk-plan-review/SKILL.md`;
  - `.agents/skills/osgk-change-review/SKILL.md`;
  - `openspec/specs/plan-review/spec.md`;
  - `openspec/specs/change-review/spec.md`;
  - `openspec/specs/governed-review/spec.md`;
  - `.openspec-kit/standards/review-and-response.md`.

  Take whole files unless a heading is plainly another workflow's. A file
  or heading another set already holds stays in, and the skeleton's `carry:`
  pointers show the earlier reading. Add a section of any other kit file
  only if an earlier set's comment left it for review, or a drift register
  entry names it for A1a's pass 0, and give the reason in a comment that
  names the comment or the entry.
- **Register-named sources outside the six files** (design D3). Two
  register entries name sources that are in no source set:
  - `2026-10-29-recoverable-session-handoff-interruption`: the
    `agent-action-runtime` spec's rule that a native Bash timeout is not an
    owner interruption;
  - `2026-10-31-check-integration-before-archive`: the
    `agent-action-runtime` spec's requirement that Change Review and Change
    Execute may enter an archived change on its own branch (scenario
    "Archived change on its own branch is corrected").

  Add each requirement heading to `sources.txt` with a comment naming its
  entry. If a heading is plainly another workflow's alone (for example
  Execute's), leave it out instead, and name that workflow in the entry's
  Note.
- **The drift since `64424a6f`.** The only change to these six files is one
  hunk of `review-and-response.md` at line 327 (one corrected `start` retry
  after `handoff-authority-or-identity-missing` or `model-choice-required`).
  Record that in the header comment.

Then run `node bin/skeleton.mjs review` from W. It writes
`conversion/review/ledger.md` and `progress.md`. The skeleton records the
worktree tip as its kit commit. In the ledger header and in the pass 0 row
of `progress.md`, add that the kit sources are identical to `9fd9aedd` (the
check above).

Commit `draft-review-workflow: S1 pass 0, review source set and skeleton`.

## Passes 1 and 2a: inventory and plain classification

Do the passes as brief §9 states them, file by file in `sources.txt` order,
on `conversion/review/ledger.md`:

- **Pass 1.** Cut each prefilled statement to the duty it carries, in the
  kit's words. Split only as the brief says (`R<n>a`, `R<n>b`). Never delete
  or renumber. Apply the `carry:` readings where they fit, translated to the
  current names, and say so in the Note. Check any reused reading against
  the line 327 hunk.
- **Pass 2a.** Give every row a destination from brief §7. Where you are
  unsure, write `review:<best guess>` and move on.

What is particular to this workflow:

- **Gate reviews are actions.** `review.planning` reviews the plan and asks
  for the execution approval. `review.delivery` reviews the delivery.
  `review.worker` is the isolated reviewer's own action. `review.dispose`
  classifies and routes every open line and every piece of feedback.
- **Self-check review steps stay with their actions.** A duty of a
  producing action's self-check (for example `change.write`'s
  `review-plan-fidelity`, or `change.execute`'s `verify-units`) goes to that
  action's step. It is not a review action.
- **Where the kit's stages go:**
  - Preflight and Stage 1 / Stage 2 as phases are `superseded:M14`;
  - isolation is `rule:review.isolation` and `profile:reviewer`;
  - rigor and coverage are `rule:review.rigor` and the review action's read
    step;
  - correction classification and reach are `review.dispose` or
    `rule:review.correction-routing`;
  - helper mechanics (dispatch, wait, collect, persistence of results) are
    `command:<id>` or `left-to:kit-mechanics`, as the frame ledger read
    them.
- **Ids.** Use only ids in `K/framework.md`,
  `W/history/adopted-drafts/*.md` and the three existing
  `catalogue-additions.md` files. For a kit helper, fact or item with no id
  yet (for example the `execution-stop` command), write
  `review:command:<proposed-id>` or `review:fact:<proposed-id>`. Never
  create ids, labels, rules or conflicts: those are the distiller's.
- **Mark `review:` wherever a source touches an A1a item the owner has not
  decided:**
  - item 29 (whether `change.write`'s task decomposition, order and proof
    need approval);
  - item 30's open parts;
  - item 7's `of:` line;
  - item 43 (a)'s single-change path.

  Name the item in the Note.

After each file, run `node bin/check-mapping.mjs review` and add a log row
to `progress.md` with the file done and the counts. Commit after each file:
`draft-review-workflow: S1 pass 1-2a, <file>`.

## Finish

- **The checks.** `node bin/check-mapping.mjs review` must report 0
  problems. Read every warning and name each kind in the handoff note.
  `planning`, `frame` and `change` must report what design D6 records.
- **The register.** Add one Note to each of the seven register entries that
  name A1a's pass 0 (design D3), naming the review rows that took it, or
  "nothing for review" with the reason. For the two entries above, the
  Note names the rows of the added headings, or the workflow that takes a
  heading left out. Edit nothing else in the register.
- **STATUS.** Set the review row of `W/STATUS.md`'s workflow table, its
  "Next step" (S2, the distiller) and the checkpoint line (the review ledger
  reads `9fd9aedd`).
- **progress.md.** Set passes 0, 1 and 2a to done (converter, Claude
  Opus 5.5 medium). Write a **handoff note for the distiller**:
  - the number of `review:` rows and their topics;
  - the sources that were hardest to read;
  - the ids you proposed most often;
  - every row you could not place;
  - any tooling defect.

  Do not write a launch prompt: the next sitting's task is fixed in
  `C/sittings/`.
- **Commit** `draft-review-workflow: S1 done, passes 0-2a`, and reply with
  the checker's counts and the handoff note in one fenced block.

You may modify only:

- `W/conversion/review/` (new);
- the seven register Notes;
- the review row, next step and checkpoint line of `W/STATUS.md`.
