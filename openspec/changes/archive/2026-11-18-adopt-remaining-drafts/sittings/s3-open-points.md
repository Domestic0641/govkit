# S3: the open points (Claude Fable 5.2, medium)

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

Three points were left open for this change: the wording of the rules
that every session always carries, the label write, and the two cases of
sessions that share the primary checkout. You settle the wording, write
the recommendations, and complete the owner sheet. The live proofs run
after you, on the text you leave.

## Read

- `C/design.md`: D3, D4 ("S3, the open points" and "The plain-language
  pass"), D5 and D7 (the owner sheet).
- `W/drafts/routing.mapping.md`: "Held items for A6b and A4b" (H-A4b-1 to
  H-A4b-6, H-A6b-2, H-A6b-7), "Reconciling sentences", "Carried items".
- `W/drafts/sessions.mapping.md`: "Held for others", and "Sessions that
  share the primary checkout: the two cases".
- `W/conversion/routing/for-owner.md`: Q9, Q10, Q14, Q15 and "Owner
  answers"; `W/conversion/routing/plain-language.md`, part D.
- `openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/live-check/results.md`:
  what the recorded runs did.
- `N/register.md`, `N/decisions.md`, `N/ops/10-exact.md`,
  `N/ops/20-placing.md`, `N/for-owner.md`, `N/progress.md`.
- The drafts `routing.md` and `sessions.md`, and `W/drafts/complete.md`
  with its mapping for the shared-checkout cases.

## You write

`N/ops/30-open-points.md`; `N/always-on-extra.txt`; `N/decisions.md`;
`N/for-owner.md`; and one handoff note in `N/progress.md`.

## Do

1. **The always-on wording.** For each part of H-A4b-5 ((a), (b), (c) and
   the two candidates of (d)) and each of the 25 entries of H-A4b-6 (D1
   to D26 without D21), write one decision line in `N/decisions.md`:
   `- **H-A4b-5 (a)** · adopted as proposed | own text | unchanged ·
   <reason>`, and the operation. Use the proposed text unless it loses
   meaning, contradicts a recorded owner answer or a decision of S2, or
   can be said more plainly. Apply the owner's recorded answers: Q10 (the
   say-back before a DIRECT change stays), Q14 (D11: the sentence is
   removed) and Q15. Remove the three reconciling sentences of the
   preamble `follow-ups` only if the rules they reconcile now agree
   without them, and say which.
2. **The DIRECT wording (H-A4b-3).** The recorded runs wrote the label
   and then edited, without telling the owner the scope first, and their
   thinking named the say-back before skipping it. Word the DIRECT bullet
   of `routing.working-mode` so that the say-back is a step the agent
   takes before any tool call that writes, also when the owner's message
   already gives the scope and the yes. State what the say-back holds
   (what will change, where, what is left out, what working outside the
   actions means), and whether the agent then proceeds or waits: with the
   owner's yes already given it proceeds, as the owner's answer to Q10
   and the note after decision A record. Keep it short.
3. **The label write (H-A4b-4).** In the text of the label command as A6b
   designed it (H-S15, and command `session`, `label`), state that a
   write prints the label it replaces, and reword `routing.focus` ›
   "Check before acting" so that the comparison is made on that output
   and no separate re-read is asked before a write. Change nothing else
   about the label.
4. **`sessions.planner` in the always-on set.** It is `Applies: always`
   in the draft. Confirm that its four paragraphs agree with the adopted
   routing rules after steps 1 to 3, and write operations only for a
   contradiction. Do not add a state line: design D5 says when one is
   proposed.
5. **`N/always-on-extra.txt`.** One line for each passage outside the
   `Applies: always` rules that a session's instruction file carries, as
   `<Section>/<id>/<Field>`: the Definition of the label command, and
   anything else the adopted text says a session always carries. Lines
   that start with `#` are comments; say in one what the file is. Build,
   run the script's `always-on --framework <build>/openspec-kit2/framework.md`,
   and read the whole output once as a session would: is anything in it a
   note to a designer, a pointer the session cannot follow, or a word it
   cannot know? Fix what you find with operations. Commit `S3 always-on`.
6. **The shared-checkout cases.** For each of the eight questions (three
   in case 1, five in case 2), write a question `Q<n>` in part 2 of the
   sheet: what the adopted and drafted text already says, with locators;
   the options; what each costs the owner and the runtime; one
   recommendation with its reason and what is not known; and the exact
   text the recommendation would adopt, with the item it would join.
   Prefer the option that adds the least and keeps the adopted rule that
   no repository-wide lock is created. Where the honest answer is "the
   runtime must prove this when it builds the command", say so and
   recommend the text that states the rule and leaves the mechanism.
   Write no operation for these. Give the register entry of each open
   point a decision line `- **AD<n>** · for the owner: Q<n>; no operation
   before the answer` where S2 has not. Commit `S3 shared checkout`.
7. **The adapter files.** The owner decided this on 2026-11-17
   (`C/plan-review.md`, round 3, Q1): the two files under `K/docs/`. Say
   so in part 1 of the sheet, and write no question for it.
7a. **S2's "Return to planning" list.** The planner dispositioned it in
   `C/plan-review.md`, "Execute escalation: S2's Return to planning list
   (design D8)". Read that section, and write to the sheet what it says:
   - **AD24** and **AD106 with AD107:** one question each in part 2. The
     facts: the held words, with their locator; the check that refuses
     them, with its message; and that the checker and parser are outside
     this change. The options: (a) the held text is not adopted now, the
     adopted lines stay, and the item is listed for the runtime's owner
     with its exact words (the planner's recommendation); (b) the parser
     or checker is changed in this change, which is a meaning change and
     returns the plan to planning. Add what you find that bears on the
     choice. Write no operation.
   - **AD271:** one question in part 2. For each of the nine pasted
     `sessions.*` rules the section names, read the rule and the thirteen
     actions as the build holds them, and recommend the steps whose `Ref`
     should cite it, with one reason each, or "no step: <reason>" where
     the rule belongs to no step. Give the list as exact text: action,
     step, rule id. The options: (a) your list; (b) no citation now,
     left for the runtime's routing build. Write no operation; F1 writes
     them from the answer.
   - **AD124:** part 4, "left for later owners": the roadmap leaves it
     to the runtime's idea-relationship build, after cutover. No
     question.
   Give each of these entries a decision line `- **AD<n>** · …` that
   says `for the owner: Q<n>; no operation before the answer`, or for
   AD124 `left for the runtime; no operation`, where S2's line does not
   already say so. Do not edit S2's lines; add yours below them.
8. **Complete the owner sheet** (design D7): parts 1 to 4, with the
   questions numbered in one series, S2's first. Order part 2 by how much
   each answer changes. Part 5 stays empty, with its heading. Leave a
   heading "Live proofs" in part 2 for L1 to fill.
9. **The plain-language pass** over the sheet as a whole, over every new
   text of your operations, and once more over every new text of S2's
   operations that sits in a Statement, a step or a Definition. Change
   S2's wording only through an operation of your own that replaces it,
   and only where the meaning stays. Commit `S3 owner sheet`.

## Rules

- Never edit a draft file or K by hand: write operations, as S2 did.
- The always-on rules are read by every session at every message. Every
  sentence you add costs each of them. Add none that an action's own text
  can carry.
- New text in agent-read fields carries no date, attribution, decision
  id or history.
- You do not run a live session.
- Operation ids are `OP-W1`, `OP-W2`, …
- A block line that must end with a space ends with `⟨sp⟩` instead
  (design D2, "Whitespace"). Leave no trailing space in any file.

## Check, commit, hand off

- The script's `check ops` prints `ok`, and a build prints `ok`.
- From K, `check-framework.mjs --framework` on your build: every line
  `ok` except "parser forms: preamble topics". The script's `verify
  --candidate <your build>` prints `ok`.
- From W, with the drafts corrected by `apply drafts` and restored before
  you commit, the six mapping checkers report 0 problems, plain and
  `--strict`.
- Commit `S3 done` last.
- Handoff note, under `## S3, <date>`: the decision for each always-on
  item, in one table; the sha256 of the always-on set of your last build;
  the questions on the sheet; the "Rewrite coverage" table; and what you
  could not establish.
