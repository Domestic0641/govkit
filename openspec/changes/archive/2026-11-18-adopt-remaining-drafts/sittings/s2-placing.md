# S2: the placing (Claude Fable 5.2, medium)

## Your frame and limits

You are a work session inside the Execute stage of governed change
`adopt-remaining-drafts` (roadmap `action-framework-conversion`, item A4b).
Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target `adopt-remaining-drafts`,
  authorized entry `osgk-change-execute`. Provenance: the owner confirmed
  this change's protected planning meaning on 2026-11-17 ("One chnage",
  "Confirm"; `C/confirmed-meaning.md`), which names this sitting and its
  model and approves execution after a stable Plan Review
  (`C/plan-review.md`). That covers this task text at the reviewed commit.
  A separate question before each launch is not asked (design D2).
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md`
  or hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish.
- **Never edit:** anything under `openspec-kit2/`; the kit
  (`.openspec-kit/`, `.agents/`, `AGENTS.md`, `openspec/specs/`); the Pi
  extension; the tests; improvement packets; roadmap files
  (`roadmaps/action-framework-conversion/roadmap.md`, `review.md`,
  `conversion-process.md`, `evidence/`); any file under `W/drafts/` or
  `W/history/` (a task may tell you to apply the draft operations for a
  check; you then restore the drafts before you commit); `C/tasks.md`, `C/design.md`, `C/proposal.md` and the task
  files. Edit only the paths this task names under "You write".
- **Owner decisions.** Write them to the owner sheet, `N/for-owner.md`, or
  to your handoff note when your task does not write the sheet. Do not
  ask the owner.
- **Committing.** Commit only on `change/adopt-remaining-drafts`, only
  the paths this task names, with the commit messages it names. Do not
  amend, rebase or reset. If you are relaunched, read `git log` and
  `N/progress.md` first, and resume from the commits already made.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/adopt-remaining-drafts/`, and N is
`W/conversion/adoption/`. The base is `main@03d40b79`. "The script" is
`node openspec/changes/adopt-remaining-drafts/bin/adopt.mjs <command>`; it
prints `ok` as its last line when nothing failed. "The brief" is
`W/docs/mapping-brief.md`.

## Purpose

You decide what each change in the kit means for the text, place every
entry that was left open, and write the exact corrections. S0, S1 and P1
gave you facts and the exact operations. The judgment is yours. You do
not resolve conflicts between owner decisions, and you do not design.

## Read

- `C/design.md`: D3, D4 ("S2, the placing" and "The plain-language pass"),
  D7 (the owner sheet) and D8 ("The return to planning").
- `C/proposal.md`: "Boundaries and non-goals".
- `N/register.md`, `N/sweep.md`, `N/ops/10-exact.md`, `N/decisions.md`,
  `N/progress.md`.
- The brief: "## 7. Destination vocabulary", "## 8. Dedup rules",
  "### Checkpoint move".
- `K/schema/action-schema.md`; `W/HANDOFF.md`, "Agent-read text rule".
- For each entry: the kit text at the base, the draft or adopted item it
  feeds, and the mapping file that explains the item.

## You write

`N/ops/20-placing.md`; `N/ops/10-exact.md` only as the rules below
allow; `N/decisions.md`; parts 1 to 4 of `N/for-owner.md`
as far as your work fills them; the Destination and Note cells of rows in
the six `W/conversion/<ledger>/ledger.md`; their `catalogue-additions.md`;
rows in `W/conversion/routing/held-rows.md`; the Disposition cells of the
new section of `W/conversion/drift/register.md`; and one handoff note in
`N/progress.md`.

## Do

1. **The sweep, ledger by ledger,** then the segments. For each sweep
   entry, compare the kit's statement at the base with the text that
   `Feeds` names, and write one decision line in `N/decisions.md`:
   `- **SW<n>** · corrected | placed | outside: <class> · <reason>, with
   the item, the row ids and the operation ids`. Design D4 defines the
   three decisions and the four classes.
   - `corrected`: write the operations. The corrected text says what the
     kit says at the base, in the item's own style and the schema's shape.
     Keep every condition, exception and limit of the kit's statement.
     Correct the draft when the item is spliced whole, and K when the item
     is already adopted.
   - Resolve every `review:` row: give it its destination, and declare a
     new id in the ledger's `catalogue-additions.md` when one is needed.
     A row whose destination is `routing-layer:<topic>` gets a row in
     `conversion/routing/held-rows.md`, in that file's form, with a
     Placement and a Draft locator that names the item by id.
   - A kit statement that removes a duty the text still carries is
     `corrected` too: the operation removes or changes the passage.
   - Fill the Disposition of each row of the new drift-register section:
     absorbed into a ledger (rows); carried by the text (item); for the
     runtime roadmap; or no agent-behaviour content, with the reason.
   Commit `S2 <ledger>` after each ledger, and `S2 segments`.
2. **The known case.** `drafts/execute.md` has Execute run the full
   pre-integration check, and the kit no longer does
   (`openspec/changes/archive/2026-11-17-execute-skips-full-check/`).
   Make sure a sweep entry covers it, and correct the drafted steps and
   every held item that repeats the old duty.
3. **Entries left open.** For each register entry marked `needs placing`
   and each entry in P1's "Left for S2", write a decision line
   `- **AD<n>** · <what you decided and why>` and its operations. When an
   entry ends with no operation (the text already carries it, it waits
   for the owner, it is an open point for S3, or it needs design), the
   line says `no operation`, with the reason; the script reads that. Where
   two entries change the same passage, write one operation that carries
   both, and name both as its source. Where an entry depends on a choice
   another entry makes ("H-K3 decides which ledger declares it"), decide
   the first and say so in both lines.
4. **The recorded decisions without text.** The owner's 2026-11-15
   execution decisions, the answer to Q14, item 43 (d), the Ref lines for
   the pasted rules, and the helper list of `K/docs/rule-mechanics.md`
   (from `W/conversion/mechanics/helpers.md`): write the operations from
   the recorded words. Where the record gives a decision and no wording,
   write the shortest text that states the decision in the item's style,
   and mark the decision line `agent wording`.
5. **The adapter pointers.** P1 copies the two adapter sections to
   `K/docs/cutover-adapter.md` and `K/docs/harness-adapters.md`. Find
   every passage of the drafts and of `K/framework.md` that points to
   "Adapter", "Adapter A<n>" or "Harness adapters" as a place in the same
   file, and write the operation that makes it name the file. Change the
   pointer only, never the sentence's meaning.
6. **Draft items.** Each draft item that P1 left gets a splice or a "Not
   spliced" line. Then read every "Not spliced" line: confirm that the
   operations it names carry all of the draft item's content, and add
   what is missing.
7. **Conflicts go to the owner.** Design D4 says what a conflict is.
   Write each as a question `Q<n>` in part 2 of `N/for-owner.md`: the
   facts with locators, the options, what each costs, one recommendation
   with its reason and what is not known, and the exact text that each
   option would adopt. Write no operation for it. Its decision line says
   `for the owner: Q<n>`.
8. **No design.** If an entry cannot be adopted without a new duty, stop,
   record, route or rule that no recorded decision gives, write
   `needs design` in its decision line, write no operation, and list it
   in your handoff note under "Return to planning", with what would have
   to be designed.
9. **The owner sheet, parts 1, 3 and 4.** Part 1: the counts and what was
   done, in a few lines. Part 3: what you classed as outside the
   conversion, by class, with the count and three examples each. Part 4:
   what is left for later owners, from the register's `Adoption: none`
   entries, by owner. S3 completes the sheet.
10. **The plain-language pass** (design D4) over every new text of your
    operations and over your parts of the sheet. Commit `S2 owner sheet`.

## Rules

- Never edit a draft file or K by hand: write operations. To run the
  mapping checkers on corrected drafts, run the script's `apply drafts`,
  run the checkers, then `git checkout -- roadmaps/action-framework-conversion/workspace/drafts`
  before you commit. Only the orchestrator commits corrected drafts.
- Your operations run after P1's. When an operation of P1 is wrong, or
  collides with one of yours, you may rewrite or remove it in
  `N/ops/10-exact.md`. List each such operation in your handoff note
  under "P1 operations changed", with the reason.
- New text in agent-read fields carries no date, attribution, decision
  id or history. Provenance goes in Kit source, Notes and the decision
  line.
- Operation ids are `OP-P1`, `OP-P2`, …

## Check, commit, hand off

- The script's `check sweep` and `check ops` print `ok`, and `build --out
  ~/.cache/osgk-work/a4b/s2-<n>` prints `ok`.
- From W, with the drafts corrected as above, each of the six mapping
  checkers reports 0 problems, plain and `--strict`.
- From K, `node bin/check-framework.mjs --framework <your build>/openspec-kit2/framework.md`
  reports every line `ok` except "parser forms: preamble topics". Fix
  what your operations or P1's cause. A failure you cannot fix with exact
  text is listed under "Return to planning".
- The script's `verify --candidate <your build>` prints `ok`: no rule,
  command, action or preamble text names Paseo, no id is held twice, and
  no file under K points into the drafts folder. Write an operation for
  each failure: a pointer to `drafts/templates/…` becomes the template's
  path under `templates/`.
- Commit `S2 placing`, then `S2 done` last.
- Handoff note, under `## S2, <date>`: the counts by decision; the
  questions you wrote for the owner; "P1 operations changed"; "Return
  to planning"; the "Rewrite coverage" table; each warning count of the
  mapping checkers that changed, with the reason; and what you could not
  establish.
