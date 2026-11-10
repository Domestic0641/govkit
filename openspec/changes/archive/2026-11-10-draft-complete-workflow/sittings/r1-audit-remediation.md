# R1: complete workflow, remediation of the audit's material findings

You fix the complete audit's **material** findings before the owner reads
the drafts. The orchestrator launches this session only if the audit lists
a material finding, on Claude Fable 5.2 medium (design D1).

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
- **Owner decisions.** If a fix needs one the owner has not given, leave
  the finding open, say why in the handoff note, and go on. Do not ask.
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

Then read `W/conversion/complete/audit.md` in full, and the ledger,
distillation, drafts, mapping and drafted templates each finding names.

## The fixes

For each **material** finding `AF-<n>` in the audit's remediation list, in
order:

1. Make the fix where the list says (ledger, distillation, draft, drafted
   template or example, mapping, or a held row's destination or Note
   cell), following the brief's rules for that file. A ledger row is never
   deleted or renumbered, and a draft element keeps its row trace in the
   mapping. A changed owner-approved word is restored to the owner's exact
   words. A template or example fix keeps the drafted templates, examples
   and actions consistent with each other (design D4's cross-check).
2. In `audit.md`, under the finding, add one line:
   `Remediated: <what changed> (<file>, <commit>)`. Change nothing else in
   the audit.
3. Run `node bin/check-mapping.mjs complete` and `--strict`: both must
   stay at 0 problems.

Minor findings are fixed only where the fix is mechanical and touches no
other finding. Otherwise mark them `Left: minor, <reason>`.

Commit once per finding, or once per group of mechanical findings in one
file: `draft-complete-workflow: R1 <AF ids>`.

## Finish

- **The checks.** `complete`, normal and strict, 0 problems. The other
  ledgers must report design D6's problem counts: planning 7 and 7, frame
  16 and 16, change 0 and 0, review 0 and 0, execute 0 and 0. If one does
  not, fix the complete draft or the 53 held rows' cells, not another
  ledger. `git diff --quiet d359e0e3 -- openspec-kit2/` must exit 0.
- **for-owner.md.** Update its counts and its "remediation needed first"
  line. Keep its questions as they are, unless a fix answered one; then
  say so under that question. Add each material finding you left for an
  owner decision to **Questions for the owner**, numbered after the
  existing questions, with the finding id, the decision needed and your
  recommendation.
- **progress.md.** Record R1 (model and level, findings fixed, findings
  left and why, commits) and a handoff note for the owner's answers.
- **STATUS.** Update the complete row and its next step.
- **Commit** `draft-complete-workflow: R1 done`, and reply with the
  findings fixed, the findings left, the checker's counts and the handoff
  note, in one fenced block.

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
