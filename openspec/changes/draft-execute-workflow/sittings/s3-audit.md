# S3: execute workflow, audit 5a and owner sheet 5b (converter, fresh)

You are the **converter**, running the **audit** of the execute workflow's
drafts. This is the third of three sittings. You have not seen the
drafting sittings, and you must stay independent of them: **you fix
nothing.**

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
- **Owner decisions.** Record any you find in the sheet. Do not ask.
- **Committing.** Commit only on branch `change/draft-execute-workflow`. Do
  not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-execute-workflow/`. Run W's scripts from W.
  The kit is this worktree at base `d4fadebb`, read-only.
- **Read first,** in this order:
  1. `W/docs/mapping-brief.md` in full: §9, "The compressed shape", then
     §13 errata last;
  2. `W/STATUS.md`;
  3. `K/schema/action-schema.md`;
  4. `K/docs/principles.md`;
  5. `C/proposal.md` and `C/design.md`, above all D4 and D7;
  6. `W/conversion/execute/progress.md`, including both handoff notes.
- **The work to audit:**
  - `W/conversion/execute/ledger.md`, `distillation.md`,
    `catalogue-additions.md` and `for-owner.md`;
  - `W/drafts/execute.md` and `W/drafts/execute.mapping.md`;
  - the 24 held rows in `W/conversion/change/ledger.md` and
    `W/conversion/frame/ledger.md`: `git diff d4fadebb --
    roadmaps/action-framework-conversion/workspace/conversion/change/ledger.md
    roadmaps/action-framework-conversion/workspace/conversion/frame/ledger.md`
    shows them;
  - the templates and examples S2 drafted or changed under
    `W/drafts/templates/`: `git diff --stat d4fadebb --
    roadmaps/action-framework-conversion/workspace/drafts/templates` lists
    them. Compare each with its source (A1a's drafted copy at `d4fadebb`
    where one exists, otherwise K's).
- **Also read:**
  - `W/drafts/review.md` and `W/drafts/review.mapping.md` (H-K3, H-K8, the
    `execution-stop` command and the item 7 pairs);
  - `W/HANDOFF.md` §c items 7, 8, 9, 14, 31 and 43, and STATUS's A3
    answer (6);
  - `improvements/archive/2026-10-28-documentation-family-authoring-in-planning/improvement.md`,
    the recommendation's parts 3 and 5 and its four regression scenarios.
- **Use as models:** `W/conversion/review/audit.md` and
  `W/conversion/change/audit.md`.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

## Part 1. Audit (pass 5a)

Write `W/conversion/execute/audit.md`, in this order:

1. **Coverage, rows to drafts.** Take a seeded random sample of one row in
   ten from the rows whose destination is an action, rule, fact,
   information, command, profile or preamble element. Name the seed and the
   row ids. For each row, judge:
   - does the statement carry the duty;
   - is the destination where that work happens;
   - does the surviving statement of its group keep the duty.

   Report each miss as: row, kit words, draft words, what is lost.
2. **Coverage, drafts to rows.** For every step, field, record and route of
   the two actions, and every catalogue item, drafted template, example and
   held item, judge:
   - does the mapping name groups and rows that exist and point at it;
   - does any text go beyond them;
   - for each Information item drafted whole (design D4), does it differ
     from its sources only where its held item says.
3. **Dedup (brief §8 rule 4).** For each group, list the conditions,
   exceptions, limits and reasons in its rows that the draft drops. A cut
   recorded in the **Cut** line or the departures is not a loss unless you
   judge it material; say so.
4. **The 24 held rows.** For each, judge whether the step it now names does
   its work, and that only its destination and Note changed.
5. **Cross-ledger check.** Every row the S2 task listed (59) is cited or
   absorbed, and every held row of the other ledgers that points at an
   execute action is cited in the distillation. Every rename of a step that
   another ledger cites is a held item, and no other ledger's problem count
   rose.
6. **The compressed shape's adjustments.** Check each one held:
   - held rows cited;
   - departures checked against the schema rules;
   - every cross-workflow addition placed as a held item, not in Notes;
   - this cross-ledger check.
7. **The A1b items.** For each item the proposal lists under "What the
   drafts must settle", give the locator where it is settled or put to the
   owner, and judge whether it is settled as HANDOFF §c or the owner's
   decision states it. Also judge:
   - the A3 fold in the evidence template and in every example: no
     separate `verify-units` review entry remains, and timeline entry 11
     agrees;
   - item 7's execute pair: the blocker names what it blocks, and the
     disposition names the blocker, consistent with H-K3;
   - item 31's `execution-stop` table: each kit row on stopping a run is
     met by the command or recorded as not met with a reason;
   - the documentation-family criteria: walk each of the four regression
     scenarios through the drafted `change.execute` and say whether it
     fails or passes as the scenario requires.

   Check that `git diff --quiet d4fadebb -- openspec-kit2/` exits 0.
8. **Owner wording and consistency.**
   - **Wording:** for every sentence the drafts carry from owner-approved
     text, compare it with the source by exact match. Report each changed,
     dropped or added word, and any optional word made firm. Check that
     draft agent wording beside it is marked in the mapping.
   - **Consistency:** repeat S2's consistency cross-check independently:
     templates, examples, both actions, the review drafts' actions and the
     ledger Write rules. Report each contradiction.
9. **Replay real execution** (design D7). Walk A1a's own Execute run
   through the drafted chain. The sources are the archived change
   `openspec/changes/archive/2026-11-09-draft-review-workflow/`
   (`tasks.md`, `evidence.md`, `findings.md` and `plan-review.md`) and
   `W/conversion/review/progress.md`. Cover:
   - S2 and S3 stopped on rate limits, and their resumption from outside
     the run;
   - the orchestrator stopped at task 4.2, and a fresh Execute session
     resumed (item 9);
   - the Change Review round 1 correction that re-entered Execute.

   At each point say three things: what the agent would do under the
   drafts (which action, step, route, record and command, including
   `execution-stop` and the `blocked` route where they apply); what the kit
   had it do; and every difference. Check that each recorded departure
   behaves as its reason says. A difference with no departure is a
   finding.
10. **A constructed case for item 31.** No real revised-plan re-entry
    exists in A1a. Write one constructed case and label it **constructed**
    in its heading and its first line. Keep it separate from the replay.
    In the case, the plan is revised while some tasks are done and some
    evidence is drafted. Walk it through the drafts:
    - what stays and what is reverted, under the tasks entry's two
      writers;
    - which evidence is verified, not redone;
    - how stopping the run meets `execution-stop`.

    Name every gap as a finding.
11. **Counts.**
    - `node bin/check-mapping.mjs execute` and `--strict`;
    - `planning`, `frame`, `change` and `review`, both modes, against
      design D6's expected counts after S2;
    - rows sampled, misses by kind, elements checked, elements without
      support, conditions lost, wording differences, contradictions.

    Compare the rates with the review and change audits.

Then give a **remediation list**. For each finding give:

- its id `AF-<n>`;
- its weight: material or minor;
- its kind: **judgment** (needs a drafting or classification decision) or
  **mechanical** (a rule-bound correction);
- the fix and where it goes (ledger, distillation, draft, drafted template
  or example, mapping);
- whether it needs an owner decision.

A changed owner-approved word is always material. Do not write a launch
prompt: remediation's task is fixed in `C/sittings/`.

## Part 2. Owner sheet (pass 5b)

Rewrite `W/conversion/execute/for-owner.md` as the one-page sheet, as
`W/conversion/review/for-owner.md` is:

- conflicts with their recommendations;
- material drops and superseded rows the owner might want back;
- departures;
- assumptions;
- open questions, with the distiller's recommendations;
- the constructed item-31 case, in one line, labelled as constructed;
- tooling defects;
- counts;
- whether remediation is needed first.

Keep every conflict and question the distiller raised, in brief, with its
row ids. Put each question needing an owner answer under a heading
**Questions for the owner**, numbered, each with its recommendation. Leave
an empty heading **Owner answers** at the end.

## Finish

- **The checks.** `node bin/check-mapping.mjs execute --strict` must report
  what it reported before you started.
- **progress.md.** Record passes 5a and 5b (converter, Claude Opus 5.5
  high, fresh), the seeds, the counts and the remediation list's totals.
  Write a handoff note for the remediation session if there are material
  findings; otherwise write one for the owner's answers.
- **STATUS.** Update the execute row and its next step.
- **Commit** `draft-execute-workflow: S3 audit and owner sheet`, and reply
  with the checker's counts, your counts, the three heaviest findings, the
  remediation list, the questions for the owner and the handoff note, in
  one fenced block.

You may modify only:

- `W/conversion/execute/audit.md`, `for-owner.md` and `progress.md`;
- the execute row and next step of `W/STATUS.md`.

Edit nothing else: no ledger, distillation, draft, mapping, template,
example or catalogue additions.
