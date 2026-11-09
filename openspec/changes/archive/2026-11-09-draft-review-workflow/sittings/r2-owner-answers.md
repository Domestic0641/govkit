# R2: review workflow, apply the owner's answers

You apply the owner's answers to the review workflow's questions. The
orchestrator chose this session's model by design D1: Claude Opus 5.5
medium if every answer picks one of the sheet's listed options without new
wording, otherwise Claude Fable 5.1 high.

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
- **Owner decisions.** If a fix needs one the owner has not given, leave
  the finding open, say why in the handoff note, and go on. Do not ask.
- **Committing.** Commit only on branch `change/draft-review-workflow`. Do
  not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-review-workflow/`. Run W's scripts from W.
  The kit is this worktree at base `9fd9aedd`, read-only.
- **Read first:**
  1. `W/docs/mapping-brief.md`: §8, §9, "The compressed shape", then §13
     errata;
  2. `K/schema/action-schema.md`;
  3. `C/design.md`, D4;
  4. `W/conversion/review/progress.md` and its latest handoff note.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

Then read `W/conversion/review/for-owner.md` in full, above all
**Questions for the owner** and **Owner answers**. The answers are the
owner's words, recorded verbatim by the orchestrator. They are the only
new authority this session has.

## Applying the answers

For each question, in order:

1. Read the owner's answer and apply it exactly. If it accepts a
   recommendation, make sure the drafts carry it. If it chooses another
   option or gives new wording, change the ledger, distillation, draft,
   drafted template and mapping to carry it. In the ledger, a row that a decision
   decides gets the decision recorded in its Note, as `decision: owner
   <date>, <question number>`.
2. If an answer is unclear, or would need a decision it does not give,
   change nothing for that question and say so in the handoff note.
3. Under the question, add one line:
   `Applied: <what changed> (<file>, <commit>)`, or
   `Applied: no change needed (<reason>)`.
4. Run `node bin/check-mapping.mjs review` and `--strict`: both must stay at
   0 problems.

For **item 29**, record the owner's decision in `W/drafts/review.mapping.md`
under the step it touches, and clear the "pending the owner" mark.

Commit once per question, or once for several questions that need no
change: `draft-review-workflow: R2 question <n>`.

## Finish

- **The checks.** `review`, normal and strict, 0 problems. `planning`,
  `frame` and `change` must report design D6's problem counts.
- **progress.md.** Record R2 (model and level, the answers applied, any
  left and why, commits) and a handoff note for the owner's read of the
  drafts.
- **STATUS.** Update the review row and its next step.
- **Commit** `draft-review-workflow: R2 done`, and reply with the answers
  applied, any left, the checker's counts and the handoff note, in one
  fenced block.

You may modify only:

- `W/conversion/review/`;
- `W/drafts/review.md` and `W/drafts/review.mapping.md`;
- `W/drafts/templates/`;
- the review row and next step of `W/STATUS.md`.

Do not modify anything under `openspec-kit2/` (`K/framework.md`,
`K/schema/`, `K/templates/`, `K/bin/`), `W/bin/`, `W/docs/`, `W/history/`
or another workflow's folder.
