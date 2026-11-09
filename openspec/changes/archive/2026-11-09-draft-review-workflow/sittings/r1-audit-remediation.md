# R1: review workflow, remediation of the audit's material findings

You fix the review audit's **material** findings before the owner reads
the drafts. The orchestrator chose this session's model by design D1:
Claude Fable 5.1 high if the audit labels any material finding judgment,
otherwise Claude Opus 5.5 medium.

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

Then read `W/conversion/review/audit.md` in full, and the ledger,
distillation, drafts, mapping and drafted templates each finding names.

## The fixes

For each **material** finding `AF-<n>` in the audit's remediation list, in
order:

1. Make the fix where the list says (ledger, distillation, draft, drafted
   template or mapping), following the brief's rules for that file. A ledger row is
   never deleted or renumbered, and a draft element keeps its row trace in
   the mapping.
2. In `audit.md`, under the finding, add one line:
   `Remediated: <what changed> (<file>, <commit>)`. Change nothing else in
   the audit.
3. Run `node bin/check-mapping.mjs review` and `--strict`: both must stay at
   0 problems.

Minor findings are fixed only where the fix is mechanical and touches no
other finding. Otherwise mark them `Left: minor, <reason>`.

Commit once per finding, or once per group of mechanical findings in one
file: `draft-review-workflow: R1 <AF ids>`.

## Finish

- **The checks.** `review`, normal and strict, 0 problems. `planning`,
  `frame` and `change` must report design D6's problem counts.
- **for-owner.md.** Update its counts and its "remediation needed first"
  line. Keep its questions as they are, unless a fix answered one; then
  say so under that question.
- **progress.md.** Record R1 (model and level, findings fixed, findings
  left and why, commits) and a handoff note for the owner's answers.
- **Commit** `draft-review-workflow: R1 done`, and reply with the
  findings fixed, the findings left, the checker's counts and the handoff
  note, in one fenced block.

You may modify only:

- `W/conversion/review/`;
- `W/drafts/review.md` and `W/drafts/review.mapping.md`;
- `W/drafts/templates/`;
- the review row and next step of `W/STATUS.md`.

Do not modify anything under `openspec-kit2/` (`K/framework.md`,
`K/schema/`, `K/templates/`, `K/bin/`), `W/bin/`, `W/docs/`, `W/history/`
or another workflow's folder.
