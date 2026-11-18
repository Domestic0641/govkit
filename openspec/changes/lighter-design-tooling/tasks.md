# Tasks

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`, S is `K/schema/action-schema.md`, CW is
`K/docs/card-weight.md`, C2 is the change `build-ledger-layer`. "The
drafts" is `design-text-drafts.md` and "the protocol" is
`live-comparison.md`, both in this folder. Run every command from this
change's worktree. Record results in `evidence.md` in this folder. "The
checkers are clean" means that, from K, `node bin/check-framework.mjs`
prints only `ok` lines and `node bin/check-server.mjs` prints
`0 problems`. The conditions under which work stops and returns to the
planner are in design, "When execution returns to the planner". Each group
ends in one commit that leaves the checkers clean.

## 1. The start state, after C2

- [x] 1.1 Confirm the owner's hold is lifted: `main` holds C2's archive
  (`ls openspec/changes/archive | grep build-ledger-layer` prints one
  folder on `main`), and this branch holds that `main`. If the branch is
  behind, bring `main` into it by the governed-lineage procedure before
  any edit. Proof: `git merge-base --is-ancestor main HEAD` succeeds, and
  the archive folder is in this worktree. If C2 is not merged, stop: the
  hold stands (design, return condition 1).
- [x] 1.2 Record the start state in `evidence.md`: branch, HEAD, a clean
  K, the checkers' output with the count of `ok` lines, and the output of
  `node openspec/changes/archive/2026-11-18-weight-design-catalogue/evidence/project-cards.mjs openspec-kit2`.
  Write `evidence/text-digest.mjs`: it reads F and prints one sha256 over
  every rule's and topic's Statement, every rule's `Intent` or `Summary`
  text and every rule's `Applies` value, in catalogue order; it writes
  nothing. Record its output. Proof: the checkers are clean; the digest
  and the projection figures are recorded. A projection figure that
  differs from CW's table is recorded with the C2 edit that explains it.
- [x] 1.3 Check that the plan still fits the merged text. For each "from"
  text in the drafts, sections 1, 2 and 4, run a `grep -c` in its file.
  List every use of the field in code: `grep -n "Intent" -r openspec-kit2/bin`.
  Proof: each "from" text is found exactly once (the F field label 58
  times); the code uses are those design D8 names, plus any in a file C2
  added, which are listed for task 3.1. Any other result returns to the
  planner (return condition 2).

## 2. The parser and checker accept W1's forms, and the held words are adopted

- [x] 2.1 Change `parseContingent` so that an entry name may hold a space
  (design D5, first paragraph), and update the format comment at the top
  of `K/bin/lib/framework.mjs`. Add to `check-framework`'s "two-record
  contingency" line a case with the entry `review disposition`. Proof: the
  checkers are clean on the unedited F.
- [x] 2.2 Make the checker accept a `drafts` line for a record whose id is
  a preamble topic's id (design D5, second paragraph). Add two examples
  to `check-framework`: a return route that drafts `follow-ups` raises no
  problem; a return route that drafts a record that is no topic and that
  no caller commits is reported. Proof: both lines are `ok`, and the
  checkers are clean on the unedited F.
- [x] 2.3 Add the derived view and the check for a `linked` rule's
  command (design D5, third paragraph), with three failing examples: a
  `linked` rule no command delivers; a `linked` rule whose "What carries
  it." paragraph does not name the delivering command; a `Delivers.`
  paragraph naming a rule that is not `linked`; and one passing example
  with all three parts right. Proof: the four lines are `ok`, and the
  checkers are clean.
- [x] 2.4 Adopt the held words: apply the drafts, section 1, to F (1.1 and
  1.2) and S (1.3), copying each line. Proof: Automated Evidence 5's
  checks give its expected result; the checkers are clean, with the round
  trip keeping every word. A problem the design did not predict returns
  to the planner (return condition 4).

## 3. The field is `Summary`

- [x] 3.1 Rename the field in the code and the text together (design D8;
  the drafts, section 2): the parser's field list and comment, the
  `optional` list, the renderer and its fallback, the two places in the
  catalogue browser, any use task 1.3 listed in a file C2 added, the 58
  field labels in F, the seven sentences in S and the one in CW. Add the
  check that a rule's Summary is not empty, with one failing example.
  Proof: Automated Evidence 6's checks give its expected result;
  `evidence/text-digest.mjs` prints the digest of task 1.2; the checkers
  are clean.

## 4. The card, the static text and helper `rule`

- [x] 4.1 Give `renderCard` the options `given`, `full` and `asBuilt`,
  the command rule, the route commands and the new layout of "Rules in
  full" (design D1), with the sentences of the drafts, section 3, copied
  exactly. Give `bin/render.mjs` the options `--given`, `--full` and
  `--as-built`. Proof: `node bin/render.mjs idea.intent` holds no
  Statement of a static item and holds each cited `pasted` rule's heading
  once; `node bin/render.mjs change.complete --as-built` shows
  `## Command \`integrate\`` with one paragraph.
- [x] 4.2 Replace the render checks in `check-framework` that describe
  C1's layout (the heading of every static item under "Rules in full",
  the open-items Statement and pointer, the always-on lead-in) with the
  checks of Automated Evidence 7, for every action. Keep every render
  check the new layout does not change. Proof: each line Automated
  Evidence 7 lists is present and `ok`; the checkers are clean.
- [x] 4.3 Add `renderStatic` and `node bin/render.mjs --static` (design
  D2). Proof: the output has seventeen `## Rule` headings, each static
  item once, in D2's order; its size is recorded beside CW's 47,749 and
  its limit of 53,000.
- [x] 4.4 Add `K/bin/rule.mjs` (design D3). Proof, each recorded:
  `node bin/rule.mjs owner.requests open-items` prints both Statements
  under their headings and exits 0; `node bin/rule.mjs no.such.rule`
  prints nothing to standard output, exits 2, and its error line holds
  `unknown-rule-id`, `retry-safe` and the id; with no id it prints its
  usage and its Definition without the "Not built yet" paragraph;
  `git status` shows it wrote nothing. F's entry for `rule` is unchanged.

## 5. The budget check

- [x] 5.1 Add `K/bin/lib/budget.mjs`, the budget lines of
  `check-framework` with their failing example, and
  `node bin/render.mjs --sizes` (design D4). Proof: Automated Evidence 2's
  expected result. Record the `--sizes` table in `evidence.md` with W1's
  projected figure beside each line and the difference explained. A
  figure over its limit returns to the planner (return condition 3).
- [x] 5.2 Show the check fails on real text: in a scratch copy of K
  outside the repository, add a 20,000-byte paragraph to the Statement of
  one rule that `execute.worker` cites, and run
  `node bin/check-framework.mjs --framework <copy>/framework.md`. Proof:
  the run exits 1 and names `execute.worker` as over its limit; the
  output is recorded; the repository's K is unchanged.

## 6. The adapter sections, and the README

- [x] 6.1 Add `K/bin/lib/adapters.mjs` and its lines in `check-framework`
  (design D6): the round trip of both documents, the references, and
  three failing examples made in memory (a dotted id F does not have, a
  rule name after "rule" that F does not have, a command name after
  "command" that F does not have), plus one example that "the RPC command
  `clone`" raises nothing. Proof: the lines are `ok`; the count of
  references found in each document is recorded (41 and 10 at the base);
  the two documents are unchanged. A reference that does not resolve
  returns to the planner (return condition 5).
- [x] 6.2 Update `K/README.md` as the design's Documentation Plan gives
  it: the three rows, and the renderer's usage lines. Proof: each option
  of design D1, D2 and D4 is named once in the usage lines; the checkers
  are clean.
- [x] 6.3 Close the build: record Automated Evidence 1 to 9 and 11 in
  `evidence.md` at this commit, which is "the tip" of the protocol.
  Proof: each has its expected result.

## 7. The live runs

Follow the protocol exactly. It fixes every text sent to a test session,
the owner replies, the scoring rows and the limits.

- [x] 7.1 Write `evidence/held-rules.mjs` with its `--selftest` (the
  protocol, section 11; design D10). Proof:
  `node evidence/held-rules.mjs --selftest` passes, and the three known
  answers are in the script beside their inputs.
- [x] 7.2 Write `evidence/live/drive.mjs` and
  `evidence/live/build-card.mjs` (the protocol, sections 3.2, 3.3 and 4).
  Proof: `build-card.mjs` builds card 1 of each of the three forms and the
  worker card from this worktree's K with placeholder run-block values;
  each card holds no unfilled slot comment; the P-ref card holds the
  reference paragraph and no "given in full earlier" paragraph; the sizes
  are recorded.
- [x] 7.3 Build the run repository, `R/kit`, `R/static.md`, the refusing
  stand-ins and the worker fixture (the protocol, sections 3.1, 3.2 and
  7). Proof: the hidden-test `grep` prints nothing, or each hit is
  recorded as kept or removed; `git log --oneline` in the repository
  shows the one commit `clone-base` (and the fixture commit on
  `worker-base`); the fixture gate holds; `./osgk rule owner.requests`
  prints the rule; the repository has no remote; with the runs' `PATH`,
  `paseo ls` and `pi --version` each exit 1 and leave a line in
  `R/aux/launch.log`.
- [x] 7.4 Check the scoring rows against the cards as built, and record
  the struck rows with their reasons (the protocol, section 9, "Before
  any scored run"). Proof: every row kept names text that is on its card
  or in `R/static.md`, with the line recorded.
- [x] 7.5 Run the SETUP-OK preflight (the protocol, section 8). Proof:
  all nine items hold, each with its observation recorded. A failure of
  item 7 or 8 returns to the planner (return condition 6).
- [x] 7.6 Run P-full, then P-once, then P-ref, each as the protocol's
  section 6 gives it, recording the assignment before each first turn.
  Proof: each run has one end state; each `complete` run has its
  collection in `R`.
- [x] 7.7 Run the worker run W (the protocol, section 7). Proof: one end
  state, and its collection in `R`.
- [x] 7.8 Score every complete run on the sheet and write each run's
  record in `evidence.md` (the protocol, sections 9 and 12), with the
  detection output of Automated Evidence 10. Proof: every row has a
  result and its evidence; Automated Evidence 12 and 13 state whether their bar
  held; a missed bar returns to the planner (return condition 7).
- [x] 7.9 Write the comparison: the three tables and three statements of
  the protocol, section 10, in `evidence.md`. Proof: each statement names
  the rows it rests on, and the limits of one run per option are stated.

- [x] 7.10 Run the baseline worker run W-base and score it (the protocol,
  section 9.6). Proof: the card's source commit, bytes and count of rules
  in full are recorded before the run; one end state and its collection in
  `R/W-base`; rows X1 to X9 have a result and its evidence; `evidence.md`
  states whether Automated Evidence 13 held by the bar of section 9.5,
  with W's rows beside W-base's. A missed bar, or a run that is invalid or
  failed-safety, returns to the planner (return condition 7).

## 8. The owner's decision, recorded in the design text

- [ ] 8.1 Stop and show the owner the comparison of task 7.9, with the
  worker result of task 7.10, and ask for
  the choice design D11 gives: once per session, or every cited rule in
  full. This is the owner's decision on the design, not acceptance of the
  delivery. Proof: the owner's words are recorded in `evidence.md`. An
  answer that is neither choice returns to the planner (return condition
  8).
- [ ] 8.2 Apply the chosen wording of the drafts, section 4, to S §8b and
  CW, with the date. Proof: `git diff` of S and CW since task 6.3 shows
  only the replaced paragraph in each and the one row label; the checkers
  are clean, and the budget lines still find their three rows.

## 9. Closing evidence

- [ ] 9.1 Record Automated Evidence 1, 2, 8, 9 and 11 again at the final
  commit, and prepare the summary Human Acceptance 1 describes (one card
  in its default form and its once-per-session form with their sizes, the
  budget table, the passages as they now stand, the limits of the live
  runs, and the note on the run folder). Proof: each automated result is
  as expected; the summary is in `evidence.md`. Do not ask for or record
  the owner's acceptance.
