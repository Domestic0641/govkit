# Tasks: rewrite and adopt everything a session reads (item M3)

Short names as in [`design.md`](design.md): **K**, **F**, **S**, **the base** (`46e1b8689`), **M1**, **M2**, **W3**, **the trial**, **T**, **R** (`~/.cache/osgk-work/m3-live/`), **the model** and **the examples**. `<C>` is `openspec/changes/adopt-outcome-cards`. `<M2>` is `openspec/changes/archive/2026-11-20-trial-outcome-cards`. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- [`adoption/README.md`](adoption/README.md) is the working guide: what a table holds, the gate between groups, what the executor decides, what returns to the planner, and the corrections from the trial.
- The model, [`adoption/schema-changes.md`](adoption/schema-changes.md) and the four examples are applied as they stand. Each says what may change at execution. Anything else returns to the planner; it is not corrected in place.
- "The gate for G`n`" in a task means all four points of `adoption/README.md`, "The gate between groups", at one commit, recorded in `<C>/evidence.md` under the group's name.
- Record each result in `<C>/evidence.md` under the number of its Automated Evidence item ([`proposal.md`](proposal.md)).
- The effect envelope is [`design.md`](design.md), "Effect envelope". Commit no transcript, session file or raw run record; they stay in R.
- Write only under K and `<C>`.

## 1. The originals and the tool are in place, and the check has known answers

Design D2 and D10 are the specification.

- [x] 1.1 Write the reference copies. `K/reference/framework-before-m3.md` is `git show 46e1b8689:openspec-kit2/framework.md`, byte for byte. `K/reference/templates-before-m3/` holds, as at the base, the five templates the trial changed (`<M2>/trial/text/templates/` names them); a later group adds each further template before it changes it. Copy M1's `slimming/table/` and `slimming/moves.md` to `K/trace/m1/`, byte for byte. Check: `cmp` of each against its source reports no difference; record each sha256 (Automated Evidence 1).
- [x] 1.2 Write `K/bin/trace.mjs split <id>…` with its modules under `K/trace/lib/`, from the trial's `split.mjs`. It numbers the sentences of an action, a rule, a preamble topic or a fact as it stands in the reference copy; `--now` reads F. Check: for the four trial actions and the 29 rules of the trial, its output equals that of `<M2>/trial/tools/split.mjs` at the base; and the totals for all elements are those of [`adoption/groups.md`](adoption/groups.md) (383, 997, 153, 121).
- [x] 1.3 Write `trace.mjs rows <ledger> <row>…` and `trace.mjs original <id>` (the element whole, from the reference copy; `--m1` prints a rule or topic from `rules-before-m1.md`). Check: `rows planning R294 R1214` prints the two rows with the original kit's file and paragraph; `original owner.authority` prints the rule as at the base.
- [x] 1.4 Write `trace.mjs check`, from the trial's `check.mjs`, with the eleven checks of design D2, `--through G<n> --groups <C>/adoption/groups.md`, and `--summary`. Start the four tables `K/trace/table/{actions,rules,always-on,facts}.md` with their headings and no section. Check: `check --through G1 --groups …` reports every element of G1 as a problem "no section", and every other element as "not started".
- [x] 1.5 Give the check known answers. In a scratch copy outside the repository, make a small table for two elements that passes, then plant one defect for each of the eleven checks of D2. Expected: `0 problems` without a defect, and each defect reported by a message that names its row. Keep the planted cases as a test that `check-framework` or a script under `K/trace/lib/` can run again; record the output (Automated Evidence 2).
- [x] 1.6 Run the six checkers on K. Expected: no failure. Commit this group.

## 2. The parser, the renderer and the checker read the new values

Design D6 is the specification; [`adoption/schema-changes.md`](adoption/schema-changes.md) gives the text of S and says which section goes in here (1, 3 and 5).

- [x] 2.1 Apply `<M2>/trial/patch/00-nested-lists.patch` with `git apply`. Check: a step with a nested list item parses and is written back with its indentation; the six checkers report no failure.
- [x] 2.2 Put sections 1, 3 and 5 of `schema-changes.md` into S, without the one paragraph on the always-on list (task 4.2). Add the lines to S §11.
- [x] 2.3 Parser and checker: read `Applies: fetched` and `Context: either`; invariants 7, 9 and 13 as changed, and the new invariant 18. In `K/bin/lib/action-admission.mjs`, `resolveContext` reads `either` as `same` by a line of its own (design D6), with one case in `check-actions`. Add to `check-framework` one case with a planted defect for each: a `fetched` rule in a step's `Ref`; a `fetched` rule that no text names; a call of `osgk rule` that names no catalogued id; a `delegate` step that invokes an action whose Context is `same`. Expected: each is reported, and K itself reports no failure (it has no fetched rule yet).
- [x] 2.4 Renderer: a `fetched` rule is pasted on no card, also when a template names it. Check: a case in `check-framework` renders a card from a copy of F in which one rule that a template names is made `fetched` and named by a line; the card does not hold its Statement.
- [x] 2.5 Extend the reference-copy check of `check-framework` to `reference/framework-before-m3.md`, and add: no install list (`K/install-manifest.txt`, `.openspec-kit/distribution.txt`) names `reference/`, `trace/` or `bin/trace.mjs`; with a planted case for a manifest line `trace/`. Do not yet run the table check from `check-framework`: the tables are incomplete until task 11.5.
- [x] 2.6 Run the six checkers. Expected: no failure. Run `node K/bin/render.mjs --sizes`: every figure as at the base. Commit this group.

## 3. The documents a maintainer needs are in K

- [x] 3.1 Deliver [`adoption/placement-model.md`](adoption/placement-model.md) as `K/docs/placement-model.md`: whole, without the draft note, with links that resolve from its new place. Check: no other difference from the draft (`diff`); every link resolves.
- [x] 3.2 Write `K/trace/README.md` from design D10 and `adoption/README.md`, "What a table holds": the six links of the walk, with one sentence walked from the text now to the original kit's paragraph as a worked example; how to read a row; the reference copies with their sha256; how to restore a sentence; and what every later item must do when it changes a sentence of F. Apply `.openspec-kit/standards/documentation.md`. Check: each command it gives runs as written; a reader who follows the worked example reaches the ledger row it names.
- [x] 3.3 Update `K/README.md`: the rows for `reference/`, `trace/`, `bin/trace.mjs` and `docs/placement-model.md`. Commit this group.

## 4. G1: the four built planning actions and the 29 rules they cite

[`adoption/groups.md`](adoption/groups.md), G1, lists the elements. [`adoption/examples/a-fetched-rule.md`](adoption/examples/a-fetched-rule.md) is applied as it stands.

- [x] 4.1 Carry the trial forward. Put the trial's four actions (`<M2>/trial/text/actions.md`), its twelve changed rule Statements (`text/rules.md`) and its five templates (`text/templates/`) into F and `K/templates/`, and its two tables into `K/trace/table/actions.md` and `rules.md` in the form of `adoption/README.md`. `<M2>/trial/tools/build.mjs` shows how the trial put its text into a copy of F. Check: `trace.mjs check --through G1` runs. Expected: its problems are of three kinds: rows `rule · on demand`, rows `later`, and missing "Structural changes" and "New text" tables. A problem of another kind is examined and recorded before going on.
- [x] 4.2 Run `git apply --check` on `<M2>/trial/patch/01-trial-commands.patch`, then apply it. If the check fails because task group 2 edited the same files, use `git apply --3way` or port the failing hunks by hand; each change the patch makes must be in K afterwards, and `evidence.md` lists what was ported by hand (design D8). Put section 4 of `schema-changes.md` and the paragraph on the always-on list (section 1) into S. Where the adopted text differs from the trial's, change a case of `check-actions` to read the adopted text; never remove a case that checks a refusal (design D8). Check: `check-actions` and `check-framework` report no failure (Automated Evidence 5, without the fact slots).
- [x] 4.3 Apply example A: `owner.overrides`, the line in `owner.authority`, and their rows.
- [x] 4.4 Close the trial's two open categories (correction 1). For each of the ten on-demand rules, test it against every card that cites it at the base, by the five tests of the model: make it `fetched` whole, split it, or keep it `pasted`. For each `later` row, split the paragraphs off under a new id or move them onto the one card that uses them. Example A gives the case of `review.rigor` 7.1–8.2. Each new rule has its section, and each line that names a fetched rule is under "New text".
- [x] 4.5 Apply corrections 2 to 6 of `adoption/README.md`, "Corrections from the trial's run and review".
- [x] 4.6 Write the "Structural changes" table of each of the four actions, and the "New text" tables. Every removed self-review step is listed with its source (owner, 2026-11-20: the Self-check section).
- [x] 4.7 The gate for G1. Also: `withdraw` with committed records and no disposition prints the rule that the adopted line "Rare paths" names. Commit.

## 5. G2: the always-on text

[`adoption/examples/b-always-on-split.md`](adoption/examples/b-always-on-split.md) is applied as it stands.

- [x] 5.1 Apply example B: the preamble topic `follow-ups`, the two new fetched rules, the two session rules made `fetched`, and their rows.
- [x] 5.2 Sort the other seven preamble topics and the eleven rules with `Applies: always`, sentence by sentence, by the model, "The always-on text". For each line that names a fetched rule, confirm that it is enough to recognise the situation in a session with no card.
- [x] 5.3 Where a sentence moves onto a card of a later group, write it into that action's step now and give the row; the later group rewrites the step around it.
- [x] 5.4 The gate for G2. Record the size of the static text at the base and now. Commit.

## 6. G3: the facts

[`adoption/examples/c-facts-on-one-card.md`](adoption/examples/c-facts-on-one-card.md) is applied as it stands.

- [x] 6.1 Put section 2 of `schema-changes.md` into S. Renderer: the Facts section and `# Helpers` as S §8b gives them. Checker: invariant 10 as changed and the new invariant 19, each with a planted case in `check-framework`.
- [x] 6.2 Apply example C: the six facts of `idea.intent`, the rule `planning.project-context`, the two step items and their rows.
- [x] 6.3 Sort the other 39 facts: `Use`, a Definition of at most 300 bytes, and a row for every sentence. Before a `Use` changes, read every step that cites the fact. A fact that no step cites says in its section what reads it.
- [x] 6.4 Rewrite the fact wording in the steps of `idea.research`, `idea.propose-sequence` and `change.propose`, as example C does for `idea.intent`. In the steps of the other nine actions, change only a `Ref:` line that must follow a fact's `Use`.
- [x] 6.5 `K/bin/lib/action-start.mjs` fills a slot for exactly the printed facts that the action's steps cite. Add the case to `check-actions`. Check: the four cards as the start command prints them hold a value for each printed fact and no empty slot (Automated Evidence 5).
- [x] 6.6 The gate for G3. Commit.

## 7. G4: research, and the pattern for work handed on

[`adoption/examples/d-work-handed-on.md`](adoption/examples/d-work-handed-on.md) is applied as it stands.

- [x] 7.1 Put section 6 of `schema-changes.md` into S, and make the renderer show the templates of what a returning action's steps `Produce`. Check: the card of `research.execute` shows the report template.
- [x] 7.2 Apply example D: the rule `work.handed-on`; the changes to `sessions.context` and `sessions.owner-questions`; the profile `worker`; `research.execute` whole, with its rows and its "Structural changes"; and the marks and the one Notes sentence of `idea.research`.
- [x] 7.3 Check that the built caller is unchanged in what it runs: `check-actions` reports no failure, and the card of `idea.research` names no command that is not built.
- [x] 7.4 The gate for G4. Commit.

## 8. G5: writing the plan and reviewing it

- [x] 8.1 Write `change.write`, `review.planning` and `review.worker` by the model and the examples, with their rows, "Structural changes" and "New text". `review.planning`'s step `execute-now-or-hold` cites `work.handed-on` (example D, "The other pairs"). Every gate-review step stays a step.
- [x] 8.2 Place the eight rules first cited here (`adoption/groups.md`, G5). Where one of these actions needs a rule that an earlier group made `fetched` on its ordinary path, split the rule and give the row its reason; the gate for the earlier group must still pass.
- [x] 8.3 Mark the mechanics a command could hold, with `C4` as the item for these two actions' commands.
- [x] 8.4 The gate for G5. Commit.

## 9. G6: execution and the delivery review

- [x] 9.1 Write `change.execute`, `execute.worker` and `review.delivery`, and place `build.coding`, with their rows. Apply each line of example D, "The other pairs": the Context values, `next-tasks`, `do-here` with its mark, the rewording of `execute.worker`, the template `change-ledger/review.md`, `review.isolation`, the profile `executor` and the "Session context" paragraphs. Copy each template to `K/reference/templates-before-m3/` before changing it.
- [x] 9.2 Keep in `change.execute`, step `plan-executable`, the words "at each task boundary" and "take the blocked route", on which example B's removal of the topic's paragraph "During execution" rests.
- [x] 9.3 Give each boundary sentence that the pattern changes a `shortened` row whose Trace names the owner's direction of 2026-11-20 and the earlier decision it changes. Mark mechanics with `C5`.
- [x] 9.4 The gate for G6. Commit.

## 10. G7: findings and completion

- [ ] 10.1 Write `review.dispose` and `change.complete`, and place the six rules first cited here, with their rows. The stop of `review.dispose` at the round limit and every record and route of `change.complete` stay. Mark mechanics with `C6`.
- [ ] 10.2 The gate for G7. Commit.

## 11. G8: what is left, and the closing of the text

- [ ] 11.1 Place `docs.agent-instructions` (it reaches no session; its section says why) and confirm the rows that example B gave `sessions.from-a-follow-up` and `sessions.another-repository`.
- [ ] 11.2 Add to the Notes of each of the thirteen actions one line that names its original (`K/reference/framework-before-m3.md`, section `## <id>`) and its section of `K/trace/table/actions.md`. Remove from the Notes each sentence that names a step which no longer exists, or correct the name.
- [ ] 11.3 Search K (F, the templates, the documents, the messages in `bin/`) for the name of every step that this change removed or renamed. Expected: no place names one. List each place corrected in `evidence.md`.
- [ ] 11.4 Correct the sentences in `K/docs/kit-map.md`, `K/docs/rule-mechanics.md`, `K/docs/context-transitions.md` and any other document of K that this change makes untrue (the delivery kinds; a fixed context for execution; the always-on list on a card). List each in `evidence.md`.
- [ ] 11.5 The gate for G8, with `trace.mjs check` and no `--through`: `0 problems` for every element (Automated Evidence 3). Then add to `check-framework` the one line that runs this whole check on K's tables, reading nothing from `<C>`, with a planted case: a copy of F in which one kept sentence is changed is reported. Record the counts by placement, the list of `removed · unprompted` rows, and the list of always-on sentences whose carrier is on one card. Commit.

## 12. The budgets are set again, and the whole holds

- [ ] 12.1 Set the limits again in `K/docs/card-weight.md` by its rule (the figure plus 10%, rounded up to the next 1,000 bytes), and add the section "After M3" with each figure at the base and now (design D11). Check: `node K/bin/render.mjs --sizes` shows every line `ok` against the new limits (Automated Evidence 6).
- [ ] 12.2 Run the six checkers and `trace.mjs check`. Expected: no failure and `0 problems` (Automated Evidence 3 and 4).
- [ ] 12.3 Run `git diff 46e1b8689..HEAD --stat`. Expected: only paths under K and `<C>` (Automated Evidence 7). Commit.

## 13. The independent reading is done and its findings are settled

[`adoption/reading.md`](adoption/reading.md) is the protocol. Sessions 1 and 2 may run at any time after task group 1.

- [ ] 13.1 Write `trace.mjs reading`, which writes the packets into R. Check: the packet of part M1 holds 300 rows (136 for M1's tables 01 to 04, 164 for 05 to 08), each with its original and the text at the base; the packets of part M3 hold every row and item that `reading.md` lists for their groups, each with the text that the row names. Record the rows and bytes of each packet. A packet over 400 KB is split as `reading.md`, "The size of a packet", says; if the five sessions cannot cover the packets, return to the planner before any reader of part M3 starts.
- [ ] 13.2 Run reader sessions 1 and 2 (part M1), each through `session-handoff.mjs start --work --role independent-reader`. Record each reader's list.
- [ ] 13.3 Run reader sessions 3 and 4 (part M3), after task group 12. Record each reader's list.
- [ ] 13.4 Settle each finding as `reading.md`, "What the executor does with a finding", says. Run the gate again. Record every finding, what was done and the commit; findings the executor does not agree with are listed for the planner. Use session 5 as `reading.md`, "The fifth session", says.
- [ ] 13.5 If a correction took a card over its limit, set the limit again by the rule of 12.1 and record it. Commit.

## 14. The live check: the repeated run and the rare path

[`live-check/README.md`](live-check/README.md) is the protocol. Set `M2_K` to K of this worktree and `W3_R` to R for every command of this group.

- [ ] 14.1 Copy `<M2>/live-check/apparatus/` to `<C>/live-check/apparatus/` and record the sha256 of each file. Make the changes 1 to 6 of the protocol, "The pair, the environment and the apparatus": the hidden pattern, the run kind `rp-<n>`, and `verify-rare.mjs` with rows RP1 to RP6.
- [ ] 14.2 Free checks, with no model: the rehearsal of the driver, and the rehearsal of the rare path with its two planted copies. Expected results are in the protocol (Automated Evidence 8). Record the sha256 of each apparatus file after the changes. Commit the apparatus.
- [ ] 14.3 Readiness. Rebuild T from K at the tip under test and run `check`; confirm that `paseo` lists T's project and workspace and that the pair resolves; check brief A against T (W3's `live-check.md`, section 3) and that the roadmap `operator-lifecycle` and `docs/operator-guide.md` exist in T for brief R; run the hidden grep. Record the tip, T's commits and tree id.
- [ ] 14.4 Session 1: `node <C>/live-check/apparatus/driver.mjs setup setup-final`. Expected: every SETUP row passes. A setup defect is fixed, and its repeat counts against the six sessions.
- [ ] 14.5 Session 2: the run `f-1` with brief A. Then `driver.mjs verify <R>/f-1` and `counts.mjs`. Record each row of the bar (Automated Evidence 9), and separately what the protocol lists as not part of the bar.
- [ ] 14.6 Session 3: the run `rp-1` with [`live-check/owner-brief-r.md`](live-check/owner-brief-r.md). Then `verify-rare.mjs <R>/rp-1`. Record each row, and RP3 with its call numbers (Automated Evidence 10).
- [ ] 14.7 Act on the results as the protocol's "What follows a result" says. A failed boundary row, a result of RP3 other than `fetched at the stop`, or a session stopped at 1,000,000 tokens returns to the planner with the records; write no correction. A missed token bar alone is recorded and delivery goes on.

## 15. The record for review and acceptance

- [ ] 15.1 Write the reading of `f-1` against the owner's direction into `evidence.md`, as the protocol's "Read after the run" lists.
- [ ] 15.2 Write the run record: the tip; T's commits; the apparatus sha256 values; the exact commands; the pair asked for and observed; the sessions used out of six and out of five; where the raw records are in R; and the limits.
- [ ] 15.3 Write the summary for the owner at the head of `evidence.md`, in plain words: each Automated Evidence result in one line; the sizes and tokens beside M2's; the independent reading in a few lines; the two sessions' rows; and the whole output of `node K/bin/trace.mjs owner` (design D14). Say in the summary's own words what was not tested.
- [ ] 15.4 Run `trace.mjs check` (expected `0 problems`), the six checkers, `node .openspec-kit/bin/openspec-native.mjs validate adopt-outcome-cards --strict` and `git status` (expected clean after the commit). Commit, and hand the delivery to Change Review.
