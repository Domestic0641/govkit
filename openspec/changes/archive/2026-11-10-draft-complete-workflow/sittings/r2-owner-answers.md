# R2: complete workflow, apply the owner's answers

You apply the owner's answers to the complete workflow's questions. The
orchestrator launches this session on Claude Fable 5.2 low (design D1),
unless every answer accepts a recommendation the drafts already carry.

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
- **Owner decisions.** If an answer needs a decision the owner has not
  given, change nothing for it, say why in the handoff note, and go on. Do
  not ask.
- **Owner wording is exact** (design D4). Where a draft carries text the
  owner approved, copy it word for word. Optional words such as "may" stay
  optional; nothing is dropped, made firm or added inside an approved
  sentence. Your own wording beside it is marked in the mapping as draft
  agent wording.
- **Committing.** Commit only on branch `change/draft-complete-workflow`.
  Do not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-complete-workflow/`. Run W's scripts
  from W. The kit is this worktree at base `d359e0e3`, read-only.
- **Read first:**
  1. `W/docs/mapping-brief.md`: §8, §9, "The compressed shape", then §13
     errata;
  2. `K/schema/action-schema.md`;
  3. `K/docs/principles.md`;
  4. `C/design.md`, D4 and D5;
  5. `W/conversion/complete/progress.md` and its latest handoff note.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

Then read `W/conversion/complete/for-owner.md` in full, above all
**Questions for the owner** and **Owner answers**. The answers are the
owner's words, recorded verbatim by the orchestrator. They are the only
new authority this session has.

## Applying the answers

For each question, in order:

1. Read the owner's answer and apply it exactly. If it accepts a
   recommendation, make sure the drafts carry it. If it chooses another
   option or gives new wording, change the ledger, distillation, draft,
   drafted template or example, and mapping to carry it. New wording from
   the owner is copied word for word, and the drafted templates, examples
   and actions stay consistent with each other (design D4's cross-check).
   An answer that changes the review or execute drafts changes the held
   item in `W/drafts/complete.mapping.md` that carries it, never those
   drafts. In the ledger, a row that a decision decides gets the decision
   recorded in its Note, as `decision: owner <date>, <question number>`.
2. If an answer is unclear, or would need a decision it does not give,
   change nothing for that question and say so in the handoff note.
3. Under the question, add one line:
   `Applied: <what changed> (<file>, <commit>)`, or
   `Applied: no change needed (<reason>)`.
4. Run `node bin/check-mapping.mjs complete` and `--strict`: both must
   stay at 0 problems.

Then bring `for-owner.md` up to date (design D5): every section that
states a position the answers changed, the counts, the departures, the
assumptions and the "remediation needed first" line, now reads as the
drafts stand after your answers. No pre-answer position is left as
current. Keep **Questions for the owner** and **Owner answers** as they
are, with your `Applied:` lines.

Commit once per question, or once for several questions that need no
change: `draft-complete-workflow: R2 question <n>`.

## Finish

- **The checks.** `complete`, normal and strict, 0 problems. The other
  ledgers must report design D6's problem counts: planning 7 and 7, frame
  16 and 16, change 0 and 0, review 0 and 0, execute 0 and 0. If one does
  not, fix the complete draft or the 53 held rows' cells, not another
  ledger. `git diff --quiet d359e0e3 -- openspec-kit2/` must exit 0.
- **progress.md.** Record R2 (model and level, the answers applied, any
  left and why, commits) and a handoff note for the owner's read of the
  drafts.
- **STATUS.** Update the complete row and its next step.
- **Commit** `draft-complete-workflow: R2 done`, and reply with the
  answers applied, any left, the checker's counts and the handoff note, in
  one fenced block.

You may modify only:

- `W/conversion/complete/`;
- `W/drafts/complete.md` and `W/drafts/complete.mapping.md`;
- the files under `W/drafts/templates/` that S2 drafted or changed;
- the destination and Note cells of the 53 held rows in the planning,
  frame, change, review and execute ledgers;
- the complete row and next step of `W/STATUS.md`.

Do not modify anything under `openspec-kit2/` (`K/framework.md`,
`K/schema/`, `K/templates/`, `K/bin/`), `W/bin/`, `W/docs/`, `W/history/`,
`W/drafts/review.md`, `W/drafts/review.mapping.md`, `W/drafts/execute.md`,
`W/drafts/execute.mapping.md`, or any other file of another workflow's
folder.
