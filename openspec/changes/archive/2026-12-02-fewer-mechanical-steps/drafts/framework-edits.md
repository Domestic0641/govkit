# Instruction and card edits

Drafted by change.write for change `fewer-mechanical-steps`. Each edit is a **sentence replacement**: find the "Before" text, which occurs once in the file, and put the "After" text in its place. The file is `.openspec-kit/framework.md` unless the edit's heading names another file in backticks. Line numbers are those of `framework.md` at 94dac745b and are only a guide. The `AGENTS.md` rule block does not change: none of these sentences is in it.

These edits are applied by the command this change builds, `node .openspec-kit/bin/apply-edits.mjs fewer-mechanical-steps` (task 8.1), which reads exactly this layout. **The plan reviewer may rewrite any of them.** Where the wording is unclear, wrong or longer than it needs to be, the reviewer's open line gives the replacement as its remedy, and change.write applies it here.

Criteria (the change.write card, rule `docs.one-owner`): the fewest words that still say what the agent must do; no sentence that restates what a command checks, refuses or prints beyond what the agent needs to act; each rule stated once, at its owner, and cited elsewhere. Owners: the `apply-edits` helper owns the edit layout (Edit 8; Edit 7 cites it); the `worktree` helper owns what `create` drafts (Edit 10; Edit 5 cites it); `owner-acceptance`'s "After the yes" owns `--run` and the completion `--status` (Edit 1; Edit 2 cites it); `sessions.route-kinds` owns the route's report (Edit 4); the `measure` and `sequence-status` helpers own their counts (Edits 11 to 13).

## Edit 1 · `change.complete`, `owner-acceptance`, "After the yes: the completion worker" (decisions 1 and 3)

Before (line 961):

> The worker skips this stop on the acceptance entry, runs the other steps and the `archived` route from the change's worktree, and returns its report with `osgk session return`; the planner session never runs them.

After:

> The worker skips this stop on the acceptance entry, runs the other steps with one call, `./osgk change.complete <change> --run`, then the `archived` route, from the change's worktree, and returns its report with `osgk session return`; the planner session never runs them. `--run` runs the steps in order through the same code as `--step <label>`, waits inside the call, for up to about 100 seconds, for a pre-integration check running in the background, and stops at the first step that blocks or needs a decision (a failed guard row, a judgment row with something to judge, a correction to apply, a link divergence) and after `record-completion`. When the check is still running it says so: run `--run` again, and it resumes there. After judging every `needs judgment` row it stopped at, run `--run --judged`, which never passes a failed row. `--step <label>` runs one step again. `./osgk change.complete <change> --status` shows where completion stands, without the card.

## Edit 2 · `change.complete`, `ready-to-archive`, "The practice archive" (decision 1)

Before (line 971):

> returns at once; run the step again to read the result, which a pass lets continue and a fail stops by the blocked route with its blocker entry;

After:

> returns at once; `--run` waits for the result for up to about 100 seconds (`owner-acceptance`, "After the yes"), and a single `--step` is run again to read it; a pass lets the steps continue and a fail stops by the blocked route with its blocker entry;

## Edit 3 · `change.execute`, "The tick command." (decision 3)

Before (line 844):

> Tick with `./osgk change.execute <change> --tick <number>`, never by editing `tasks.md`: `tasks done` refuses a box ticked since the last commit without a verified entry (`tick-unverified`).

After:

> Tick with `./osgk change.execute <change> --tick <number>`, never by editing `tasks.md`: `tasks done` refuses a box ticked since the last commit without a verified entry (`tick-unverified`). `./osgk change.execute <change> --status` prints the task state and the next task again, without the card.

## Edit 4 · `sessions.route-kinds`, the route's report (decision 2)

Before (line 1928):

> **Which session the work is handed to.** `sessions.context` settles which session receives handed work:

After:

> **What the route reports.** The route's command ends its output with each commit it made, as `commit: <full id> on <branch>` followed by `paths: <the paths that commit changed>`, or with `commit: none`. Read them there, not with `git log` or `git show`.
>
> **Which session the work is handed to.** `sessions.context` settles which session receives handed work:

## Edit 5 · `change.propose`, `write-meaning`, "Records." (decision 4)

Before (line 607):

> Write that entry here, in the worktree, and the idea's `became` disposition in the primary checkout: the route commits what this step wrote, fills in the commit of the disposition's `target`, and writes no entry itself. Start the disposition with `./osgk record-header --file ideas/<slug>/ledger.md --record idea-ledger --kind disposition --outcome became --target "change <name>"`, which writes its header with the `outcome` and `target` lines; the route refuses a disposition that lacks them.

After:

> `worktree create` drafts that entry in the worktree and the idea's `became` disposition in the primary checkout (helper `worktree`, "The change folder and its first records"); write their remaining sections. The route commits what this step wrote, fills in the commit of the disposition's `target`, and writes no entry itself.

## Edit 6 · `change.propose`, `write-meaning`, "The calls." (decision 4)

Before (line 610):

> then `./osgk worktree create <name> --idea <slug>`, with `--spec-impact none` when the approved specification impact is `none` (the printed step then also writes `skip_specs: true` into the new `.openspec.yaml`); on re-entry only the second.

After:

> then `./osgk worktree create <name> --idea <slug> --item <the item, or none> --approval "<the owner's words>" --planning-only "<the owner's 'plan only' words, or none>"`, with `--spec-impact none` when the approved specification impact is `none`; on re-entry only the second.

## Edit 7 · `change.write`, `plan-documentation`, "Preserve every draft." (decision 5)

Before (line 690):

> a draft that exists only in the conversation when the tasks are written is not preserved, and the plan is not complete.

After:

> a draft that exists only in the conversation when the tasks are written is not preserved, and the plan is not complete. Write sentence replacements in `drafts/framework-edits.md` in the layout helper `apply-edits` reads, and have the task that applies them run it.

## Edit 8 · helper `apply-edits`, new, before `admission` (decision 5)

Before (line 4556):

> ## admission · Admission

After:

> ## apply-edits · Apply edits
>
> **Kind:**
> helper
>
> **Status:**
> draft
>
> **Definition:**
> **What it is for.** `osgk apply-edits <change> [--file <path>] [--check]` applies the sentence replacements a change's plan drafted in `openspec/changes/<change>/drafts/framework-edits.md`, so that no agent copies them by hand. Run it from the change's worktree.
>
> **The layout.** Each `## Edit` section holds one or more pairs: a line that starts with `Before` (or a letter and `Before`, as `(a) Before`), then the old text as quoted lines (`> `), then a line that starts with `After`, then the new text as quoted lines. The quoted lines are joined with line breaks, a `>` line alone being an empty line; a quoted line that is one code span stands for the text inside it. An edit applies to the file its heading names in backticks, a path ending in `.md` read from the repository root or else under `.openspec-kit/`; otherwise to `--file`, by default `.openspec-kit/framework.md`. A section with no pair is listed and left alone.
>
> **All or nothing.** A pair whose new text occurs exactly once in its file, and whose old text occurs nowhere outside that new text, is reported as already applied, so a second run changes nothing. Every other pair's old text must occur exactly once. Otherwise, when an old text is missing or occurs more than once, or a pair cannot be read, it refuses `edit-not-applied (retry-safe)`, naming each such edit, and writes nothing. When all pass, it writes every file and prints each edit applied. `--check` reports the same and writes nothing.
>
> **Effects:**
> Writes the files the edits name, in the worktree it runs in; with `--check`, or on a refusal, nothing.
>
> **Kit source:**
> Change `fewer-mechanical-steps` (idea `action-framework`, sequence item 9), design decision 5; research entry 24, opportunity G.
>
> ## admission · Admission

## Edit 9 · helper `worktree`, Effects (decision 4)

Before (line 5491):

> At `change.propose`'s `write-meaning`, creates or reuses the change's one branch and worktree.

After:

> At `change.propose`'s `write-meaning`, creates or reuses the change's one branch and worktree, makes its change folder, and drafts its origin entry and the idea's `became` disposition.

## Edit 10 · helper `worktree`, a new paragraph after "What it checks and does." (decision 4)

Before (line 5488):

> A caller outside the governed actions may name another branch prefix for a branch of its own (`<prefix>/<name>`); the actions never do, and `change/` stays the default.

After:

> A caller outside the governed actions may name another branch prefix for a branch of its own (`<prefix>/<name>`); the actions never do, and `change/` stays the default.
>
> **The change folder and its first records.** At `create`, once the bootstrap preflight passes, it makes the change folder with `openspec new change <name>` (writing `skip_specs: true` into its `.openspec.yaml` with `--spec-impact none`). With `--idea`, `--item` and `--approval` it then drafts, through `record-header`, the change ledger's origin entry (its `item`, its `planning-only` from `--planning-only`, its authority from the owner's words, and the `## Idea` and `## Roadmap item` the records give) and, in the primary checkout, the idea's `became` disposition with `target: change <name>`; the agent writes their other sections. What exists is reused and only what is missing is made. Without `--approval` it drafts no record and prints the two `record-header` calls (change `fewer-mechanical-steps`, design decision 4).

## Edit 11 · helper `measure`, "What it prints." (decision 6)

Before (line 4958):

> - owner involvement: owner messages, approval stops and other questions.

After:

> - owner involvement: owner messages, approval stops and other questions;
> - tool calls by class, read from each call's command and result: kit command run, cards and rules read, records read, record written, git by hand, file mechanics, tests and checks run, refused command (a result that starts with a refusal code), and judgment work (every other call).

## Edit 12 · helper `measure`, a change's counts (decision 6)

Before (line 4964):

> **Cost is an estimate.** The harness may record cost as 0,

After:

> **What a change's report adds.** For each change it reports, from the change's commits (its branch, or the commits its integration merged) and its ledger: its commits by kind, from the paths each changed (records only: the change folder, `ideas/` and `follow-ups/`; code only: none of those; mixed); for each review action, its review entries (the rounds) and the lines they mark open; and its size: code lines added and removed and files changed outside the change folder and the records, its tasks, its design decisions and its spec delta files, with the estimated cost per 100 code lines and per task. Size is counted, never judged: no difficulty is scored, and what caused a review finding is left to the reader.
>
> **Cost is an estimate.** The harness may record cost as 0,

## Edit 13 · helper `measure`, Kit source (decision 6)

Before (line 4975):

> Change `change-measurement-report` (idea `action-framework`, sequence item 2), design decisions 1 to 7; the method of idea research entry 5.

After:

> Change `change-measurement-report` (idea `action-framework`, sequence item 2), design decisions 1 to 7; the method of idea research entry 5. Change `fewer-mechanical-steps` (sequence item 9), design decision 6, added the tool-call classes of research entry 22 and a change's commits, review counts and size.

## Edit 14 · helper `sequence-status`, Definition (decision 7)

Before (line 5212):

> and needs no agent judgment. The owner's condition for deriving item status instead of writing it.

After:

> and needs no agent judgment. An item whose text starts `As in version N, item M`, followed by `.`, `;` or the line's end, takes its fields from item M of sequence version N, followed through each such line, and a field written beside that line replaces the inherited one (change `fewer-mechanical-steps`, design decision 7). The owner's condition for deriving item status instead of writing it.

## Edit 15 · `.openspec-kit/README.md`, the file table: `bin/action.mjs` (decisions 1 and 3)

Before:

> `change.execute` (with `--tick` and `--done`), `execute.worker`, `review.delivery`, `review.dispose` and `change.complete` (with `--step`);

After:

> `change.execute` (with `--tick`, `--done` and `--status`), `execute.worker`, `review.delivery`, `review.dispose` and `change.complete` (with `--run`, `--step` and `--status`);

## Edit 16 · `.openspec-kit/README.md`, the file table: a row for `bin/apply-edits.mjs` (decision 5)

Before:

> | `bin/worktree.mjs` | Creates, verifies or prints a change's branch and worktree under `.osgk-worktrees/` (helper `worktree`). |

After:

> | `bin/worktree.mjs` | Creates, verifies or prints a change's branch and worktree under `.osgk-worktrees/`, and at create makes the change folder and drafts its first records (helper `worktree`). |
> | `bin/apply-edits.mjs` | Applies a change's drafted sentence replacements, all or none (helper `apply-edits`). |

## Edit 17 · `.openspec-kit/README.md`, the help listing (decisions 1, 3 and 5)

(a) Before:

> `  change.execute         execute a passed plan, from its worktree; --tick <task> ticks a verified task`

After:

> `  change.execute         execute a passed plan, from its worktree; --tick <task> ticks a verified task; --status shows the task state`

(b) Before:

> `  change.complete        accept a reviewed delivery; after the yes a fresh worker archives and integrates it; --step <name> runs one step there`

After:

> `  change.complete        accept a reviewed delivery; after the yes a fresh worker archives and integrates it; --run [--judged] runs the steps there, --step <name> one step; --status shows where it stands`

(c) Before:

> `  worktree               create, verify or print a change's worktree`

After:

> `  worktree               create, verify or print a change's worktree`
> `  apply-edits            apply a change's drafted sentence replacements, all or none`

## Edit 18 · helper `apply-edits`, "The layout." (decision 5; disposition entry 28)

Before:

> A section with no pair is listed and left alone.

After:

> A pair whose `Before` line says `removed, with nothing in its place`, with no `After` before the next `Before`, heading or end, removes its old text, and the line break after it when the old text is whole lines; its old text must occur exactly once, and it is never reported as already applied. A section with no pair is listed and left alone.

## Edit 19 · `change.propose`, `write-meaning`, the change folder (decision 4; disposition entry 36)

Before:

> **then create the change folder** under the approved name inside that worktree and write the proposal and the design whole, exactly as approved:

After:

> **then write the proposal and the design whole** in the change folder that `worktree create` made, exactly as approved:

## Edit 20 · `sessions.route-kinds`, "What the route reports" (decision 2; disposition entry 36)

Before:

> or with `commit: none`. Read them there

After:

> or with `commit: none`; only a line asking you to relay the acceptance preview comes after them. Read them there

## Edit 21 · helper `apply-edits`, "All or nothing." (decision 5; disposition entry 48)

Before:

> A pair whose new text occurs exactly once in its file, and whose old text occurs nowhere outside that new text, is reported as already applied, so a second run changes nothing.

After:

> A pair whose new text occurs exactly once in its file, and whose old text occurs nowhere outside that new text, is reported as already applied, so a second run changes nothing; the new text may also be in the form the draft's later edits of the same file give it.
