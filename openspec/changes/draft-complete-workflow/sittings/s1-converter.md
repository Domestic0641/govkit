# S1: complete workflow, passes 0, 1 and 2a (converter)

You are the **converter** for the OSGK action mapping. This session is the
first of three sittings that map the kit's complete sources to the complete
workflow's one action, `change.complete`.

## Your frame and limits

You are a work session inside the Execute stage of governed change
`draft-complete-workflow` (roadmap `action-framework-conversion`, item A1c).
Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target `draft-complete-workflow`,
  authorized entry `osgk-change-execute`. Provenance: the owner approved
  this change's plan and its execution at Plan Review
  (`openspec/changes/draft-complete-workflow/plan-review.md`). That
  approval covers this task text verbatim, as committed in this change at
  the checkpoint Plan Review presented, and its model pair. The owner
  waived a separate ask before each launch.
- **Do only this task.** Do not run the Execute workflow's own lifecycle:
  do not tick `tasks.md`, write the change's `evidence.md` or hand off to
  Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish. Never modify the kit's normative text, or
  anything under `openspec-kit2/`.
- **Owner decisions.** If anything needs one, write it in the handoff note
  and stop. Do not ask, and do not guess.
- **Committing.** Commit only on branch `change/draft-complete-workflow`.
  Do not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-complete-workflow/`. Run W's scripts
  from W.
- **The kit is this worktree.** It is read at this change's base
  `d359e0e3`, read-only. First confirm that
  `git diff --quiet d359e0e3 HEAD -- .agents .openspec-kit openspec/specs`
  exits 0. If it does not, stop.
- **Read first,** in this order:
  1. `W/docs/mapping-brief.md` in full: §9 and "The compressed shape", then
     §13 errata last;
  2. `W/STATUS.md`;
  3. `K/schema/action-schema.md`;
  4. `K/docs/principles.md`;
  5. `C/proposal.md` and `C/design.md`, above all D3 and D4.
- **Then read:**
  - `K/framework.md`'s `change.complete` card, the rules it cites, the
    `planner` profile, the `sequence.item-status` fact, the
    `sequence-status` command, and the section on derived status ("Status
    is derived, never written");
  - `W/drafts/review.md`'s whole drafts of the `change-ledger` and
    `idea-ledger` items (above all the acceptance, completion and
    disposition entries), and its `review.delivery` and `review.dispose`
    actions;
  - `W/drafts/execute.md`'s `change.execute`, above all its `tasks done`
    route;
  - `K/templates/change-ledger/acceptance.md`,
    `K/templates/change-ledger/completion.md` and
    `K/templates/idea-ledger/disposition.md`;
  - `W/HANDOFF.md` §c items 32 and 34, and the STATUS decision log of
    2026-10-25 on `sequence-status`;
  - the comments of the five `sources.txt` files under
    `W/conversion/planning/`, `frame/`, `change/`, `review/` and
    `execute/`, which name the headings each left for the complete set;
  - `W/conversion/drift/register.md`.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

## Pass 0: the source set

Write `W/conversion/complete/sources.txt` in the format and comment style of
`W/conversion/execute/sources.txt`:

- **Header comment.** Name the kit commit `d359e0e3` and the action.
- **The set** (design D3). It is brief §5's complete row:
  - `.agents/skills/osgk-change-complete/SKILL.md`;
  - `openspec/specs/change-completion/spec.md`;
  - `openspec/specs/default-branch-integration/spec.md`;
  - `openspec/specs/live-behaviour-checks/spec.md`;
  - `.openspec-kit/standards/operations-and-handoffs.md`, its publication
    parts: `#Publish, integrate, and close deliberately` (with its
    subsections), `#Apply bounded completion whitespace checks` and
    `#Verify delta archive applicability`.

  Take whole files unless a heading is plainly another workflow's. A
  subsection of "Publish, integrate, and close deliberately" that is
  plainly another workflow's alone (for example "Publish reviewed
  roadmap-only work") may be left out, with the reason in a comment. A
  file or heading another set already holds stays in, and the skeleton's
  `carry:` pointers show the earlier reading.
- **Sections the complete skill cites that other sets hold** (design D3),
  for example "Checkpoint one governed workflow run",
  `harness-workspaces.md`'s "Completion and retained workspaces" and
  `testing-and-evidence.md`'s "Run the project's declared pre-integration
  check": add one only where it states a duty that Change Complete alone
  performs and no held row carries, with the reason in a comment. Add a
  section of any other kit file only if an earlier set's comment left it
  for complete, or a drift register entry names it for A1c's pass 0, and
  name the comment or the entry.
- **The register-named source outside the set** (design D3). Entry
  `2026-10-31-check-integration-before-archive` names the
  `agent-action-runtime` requirement "Local archive restrictions preserve
  independent receiving admission", which names Change Complete beside
  Change Execute and Change Review. Add its heading to `sources.txt` with
  a comment naming the entry. If it holds no duty of Change Complete's,
  leave it out instead, and name the workflows that take it in the entry's
  Note.
- **The drift since `64424a6f`.** Two files of the set changed between
  `64424a6f` and `d359e0e3` (design D3): `operations-and-handoffs.md`
  ("Integrate approved work directly", "Assess and clean integrated
  residue") and `default-branch-integration/spec.md` (the declared-prefix
  scenarios and two new requirements). Record that in the header comment,
  with `git diff --stat 64424a6f d359e0e3` over the set.

Then run `node bin/skeleton.mjs complete` from W. It writes
`conversion/complete/ledger.md` and `progress.md`. The skeleton records the
worktree tip as its kit commit. In the ledger header and in the pass 0 row
of `progress.md`, add that the kit sources are identical to `d359e0e3` (the
check above).

Commit `draft-complete-workflow: S1 pass 0, complete source set and skeleton`.

## Passes 1 and 2a: inventory and plain classification

Do the passes as brief §9 states them, file by file in `sources.txt` order,
on `conversion/complete/ledger.md`:

- **Pass 1.** Cut each prefilled statement to the duty it carries, in the
  kit's words. Split only as the brief says (`R<n>a`, `R<n>b`). Never
  delete or renumber. Apply the `carry:` readings where they fit,
  translated to the current names, and say so in the Note. A `carry:`
  reading of a paragraph that changed since `64424a6f` is not taken over
  unread: read it at `d359e0e3` and say so in the Note.
- **Pass 2a.** Give every row a destination from brief §7. Where you are
  unsure, write `review:<best guess>` and move on.

What is particular to this workflow:

- **Where the work happens:**
  - presenting the delivery review's evidence per done item, the owner's
    observation of the items marked for them, the completion approval and
    the realized question are `change.complete`'s `owner-acceptance`;
  - writing the completion entry, with success measures that need real
    use marked pending, is `record-completion`;
  - the completion guards, the pre-integration check, the practice
    archive, the archive, the spec sync, the integration, the publication
    and the cleanup belong to the `archived` route and the commands it
    runs;
  - a refusal of the owner is the `not accepted` route; a stop that is not
    a refusal is the preamble's `blocked` route.
- **Other workflows' work stays theirs.** Reviewing delivery is
  `review.delivery`'s; deciding a blocker or a correction is
  `review.dispose`'s; carrying out a correction is `change.execute`'s;
  publishing a roadmap is the roadmap workflow's. Statements whose work
  happens there go to that action's existing step.
- **Shared judgments are rules.** Owner authority, observable completion
  and evidence go to the cited `owner.*`, `verification.*` and
  `evidence.*` rules where a rule already holds the judgment. No catalogue
  holds a publication-policy rule; write such a row `review:` with your
  best guess, as any other unplaced row.
- **Helper mechanics** (the archive, integration, cleanup, whitespace and
  pre-integration helpers) are `command:<id>`, `tool:<id>` or
  `left-to:kit-mechanics`, as the frame and execute ledgers read them.
- **Ids.** Use only ids in `K/framework.md`, `W/history/adopted-drafts/*.md`,
  `W/drafts/review.md`, `W/drafts/execute.md` and the five existing
  `catalogue-additions.md` files. For a kit helper, fact or item with no id
  yet, write `review:command:<proposed-id>` or `review:fact:<proposed-id>`.
  Never create ids, labels, rules or conflicts: those are the distiller's.
- **Step labels.** Use the card's step labels. Where no card step fits,
  write `action:change.complete/step:*` with the proposed step in the Note.
  The distiller labels it.
- **Mark `review:` wherever a source touches an A1c item the owner has not
  decided:**
  - item 32 (acceptance as the one stop; the realized question; pending
    success measures);
  - item 34's A1c part (the realized question read only through
    `sequence-status`);
  - the archived-change recovery (execute mapping Q6; review departure D5);
  - item 7's acceptance pair (acceptance reading evidence per done item).

  Name the item in the Note.

After each file, run `node bin/check-mapping.mjs complete` and add a log
row to `progress.md` with the file done and the counts. Commit after each
file: `draft-complete-workflow: S1 pass 1-2a, <file>`.

## Finish

- **The checks.** `node bin/check-mapping.mjs complete` must report 0
  problems. Read every warning and name each kind in the handoff note.
  `planning`, `frame`, `change`, `review` and `execute` must report the
  problem counts design D6 records (planning 7, frame 16, change 0,
  review 0, execute 0, normal and strict).
- **The register.** Add one Note to each of the three register entries
  that name A1c's pass 0 (design D3). Each Note names the complete rows
  that took it, or says "nothing for complete" with the reason. For the
  `agent-action-runtime` requirement above, the Note names the rows of the
  added heading, or the workflows that take it if it was left out. Edit
  nothing else in the register.
- **STATUS.** In `W/STATUS.md`'s workflow table, set the complete row. Set
  the "Next step" (S2, the distiller) and the checkpoint line (the complete
  ledger reads `d359e0e3`).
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
- **Commit** `draft-complete-workflow: S1 done, passes 0-2a`, and reply
  with the checker's counts and the handoff note in one fenced block.

You may modify only:

- `W/conversion/complete/` (new);
- the three register Notes;
- the complete row, next step and checkpoint line of `W/STATUS.md`.
