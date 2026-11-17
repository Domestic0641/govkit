# Adoption progress (change `adopt-remaining-drafts`)

## S0, 2026-11-17

S0, the baseline. Claude Opus 5.5 (claude-bridge/claude-opus-5-5), high. The Execute orchestrator launched it at `409c3efb2`. It wrote `N/register.md` and this note, and changed nothing else.

**What was read.**

- the sitting file `C/sittings/s0-baseline.md`; `C/design.md` (D3 at line 271, D4 "S0, the baseline" at 365 to 384, the S3 open points at 473, D5's live proofs at 512, D6 at 599);
- `N/units.md`;
- the six mapping files under `W/drafts/` (review, execute, complete, routing, sessions, mechanics), in full;
- the five drafts (`review.md`, `execute.md`, `complete.md`, `routing.md`, `sessions.md`) at the places the items name;
- the drafted templates under `W/drafts/templates/`, and whether a file exists at each `K/templates/` path;
- `K/framework.md` and `K/schema/action-schema.md` at every anchor an item names;
- roadmap item A4b (`R:858-925`), the execution decision (`R:86-100`), and the roadmap lines that the `MN` units name;
- the line of every `MN` unit in its file, and the lines around it where the line alone did not say what it concerns.

**Counts.**

- 282 entries: AD1 to AD266 from the six mapping files, AD267 to AD279 for the roadmap points, and AD280 to AD282 found while reading the mentions.
- By Kind: 91 edit to a draft item, 69 edit to an adopted item, 56 whole item, 22 template or example, 14 recorded decision to apply, 13 open point, 5 schema edit, 4 partial item, 4 document edit, 4 record.
- By Text: 98 `exact`, 184 `needs placing`. 19 entries carry `Adoption: none`.
- Units: all 75 `DI` and all 224 `HI` units are in entries. Of the 433 `MN` units, 149 are in an entry's `Units`, and 284 are in the closing table "Mentions that need no entry".
- `check register`: `register entries: 282`, `ok`.

**The step 5 searches.** Each search covered the six mapping files and the five drafts. Counts are matching lines, with occurrences in brackets.

| Search | Lines | Lines that are not a unit's line |
|---|---|---|
| "A4b" | 172 (218) | 0 |
| "at adoption" | 9 (9) | 0 |
| "when it adopts" | 3 (3) | 0 |
| "adopts" | 58 (58) | 0 |
| "held for" | 18 (18) | 7 |

The seven "held for" lines are not addressed to A4b:

- three are the headings "Rows held for other workflows" (`review.mapping.md:144`, `execute.mapping.md:75`, `complete.mapping.md:84`);
- `complete.mapping.md:93` is held for A6;
- `sessions.mapping.md:1105` is held for A1d;
- `execute.md:3` names `recovery.bounded`;
- `sessions.md:3` names the rows A6a held for A6b.

The rows under two of those headings name no owner (Could not establish, item 14). Every other hit is the line of an `HI`, `DI` or `MN` unit, and the register names each of those units.

**What could not be established.** There are 15 questions, each with where it was looked for. They are in the register, under Opening › "Could not establish". In short:

- where the `blocker` entry is declared;
- which drafted `change-ledger` is the base;
- `change.execute`'s Context (`fresh` at `R:868` against H-S21's `same`);
- the place of the Adapter list and of the harness adapters;
- `routing.focus-reminder`;
- the tasks template's path;
- H-M67 and H-M68's order;
- H-M80's anchor;
- whether H-M84's words replace or add;
- the end of H-M75's Statement;
- H-A1d-1 on a branch that is not checked out;
- the words of H-S18's Kit-source part, and the line numbers of H-S29 row 12;
- whether "drops the repetition" removes the Notes sentence too;
- the owner of the rows held at adopted `change.write`;
- the cells of the re-pointed frame rows.

**Observations: things in the sources that are wrong or contradict each other.**

1. `R:868` says `change.execute` runs at Context `fresh`. H-S21 sets "**Context:** same" with profile `executor` and says it changes Q7 point 1 (`W/drafts/sessions.mapping.md:375-402`). See AD117, AD162 and AD268.
2. Review H-K1 (AD24) gives a Context contingency that omits "new: same | unbounded: same".
3. Execute H-I1 (AD43) names the `review.md` copy of `change-ledger`. The later whole copy in `complete.md` does not carry that sentence.
4. AD46 and AD64 edit the same Definition of `plan.progress`, and AD27 and AD66 edit the same Definition of `openspec-archive-rehearsal`. The sources do not merge either pair.
5. Source notes appear inside the quoted held words of AD29, AD30, AD31, AD45, AD48 and AD52.
6. The `execution-stop` anchor ends in the middle of a sentence (`W/drafts/review.md:393`).
7. The card's Context `same` conflicts with row 11 of `K/docs/context-transitions.md`.
8. The H-R18 anchor (AD114) is found twice in `W/drafts/review.md`.
9. Schema line 183 breaks a sentence across a line, so an anchor that spans the break does not match.
10. "Execute now, local only as approved." occurs 7 times in the drafts.
11. The tasks template exists only as `W/drafts/templates/change/tasks.md`; `K/templates/change/` does not exist.
12. The Q14 sentence is found once in `W/drafts/routing.md` and 0 times in `K/`.
13. Step `delegate-research` of `idea.research` is in `K/framework.md` only, not in `W/drafts/routing.md`.
14. Many H-M items give their places as rows' line numbers, not as quoted anchors.
15. `W/conversion/complete/progress.md:226` records, for A4b, that the `integration-check` Definition says "from `archive-change`". `W/drafts/complete.md` no longer contains that phrase: line 251 reads "called from `change.complete`'s steps". MN-73 is therefore listed as a record of finished work.
16. The owner-approved record at `W/conversion/execute/for-owner.md:149-152` puts the general rule in `work.delegation`. Held item H-R4 targets `recovery.bounded`, on the owner's later direction "It's part of recovery." (`W/drafts/execute.mapping.md:62`). The register follows H-R4 (AD42).
17. `W/conversion/mechanics/brief.md:101` says "A4b adopts H-M77 and H-M76". H-M77 was later withdrawn (AD255).
18. The "Held for others" row at `W/drafts/sessions.mapping.md:1021` reads "Decided, and no longer held", yet its owner cell says "A4b adopts the text". The text is in H-S10 (AD151).
19. The roadmap counts 78 held and 10 withdrawn H-M items. The mechanics mapping agrees.
20. Item N12 (`W/conversion/routing/for-owner.md:138`) records that the work held for A4b exceeds "adoption only, with no new design". Its examples are the live proofs and the 25 wording items (AD119, AD120, AD122).

**State.** Last commit before this note: `bdc176fa6 S0 register`. `C/tasks.md` is not ticked and no evidence is written; both are the orchestrator's. Owner decisions that the register leaves open are the "Could not establish" items above. None was asked.

## S1, 2026-11-17

S1, the sweep inventory. Claude Opus 5.5, as a work session of the Execute stage on `change/adopt-remaining-drafts`, from `3d825f34`. It wrote `N/sweep.md`, new rows and Notes in the six `W/conversion/<ledger>/ledger.md`, the section "64424a6f → 03d40b79" of `W/conversion/drift/register.md`, and this note. It changed nothing else.

**Counts.** The opening section of `N/sweep.md` has the counts for each list. In total there are 371 hunks, 169 entries (SW1 to SW169), 166 carried-forward lines and 311 new ledger rows, of which 196 are `review:` rows. By ledger, the new rows and the Notes they changed are:

| Ledger | New rows | `review:` | Old rows given a Note | Commit |
|---|---|---|---|---|
| planning | 63 | 26 | 40 | `edc9a8bd0 S1 planning` |
| frame | 111 | 81 | 78 | `f5f606f4e S1 frame` |
| change | 30 | 23 | 28 | `dc454023d S1 change` |
| review | 18 | 15 | 26 | `34f74b9fc S1 review` |
| execute | 49 | 37 | 50 | `91d637fb1 S1 execute` |
| complete | 40 | 14 | 39 | `8af240349 S1 complete` |

The segments were committed as `bab1bf2fc S1 segments`. The register section was committed as `3077935db S1 drift register 64424a6f to 03d40b79`. That message is not one of the sitting's named messages; the commit holds only `W/conversion/drift/register.md`. The register has 34 changes, 10 of which touched no kit path. All 371 hunks are attributed, 19 of them to more than one commit, and `b057925c1` (DIRECT) holds HK-execute-1 to HK-execute-5.

**Checker.** These are the results of `node bin/check-mapping.mjs <ledger>` at the end of the sitting. Every ledger has 0 problems and no "not in ledger" line. Before S1 the not-in-ledger counts were planning 7, frame 17, change 2, review 1, execute 3 and complete 1.

| Ledger | Warnings before | Warnings after | What the new warnings are |
|---|---|---|---|
| planning | 3 | 16 | 13 new sub-rows are not in a distillation group |
| frame | 39 | 49 | 10 new rows are not in a group |
| change | 43 | 45 | R449d is not in a group; R466 is `review:` with out-of-scope, and its Note gives the alternative |
| review | 30 | 33 | R789c is not in a group; change R468c and execute R466c go to `action:review.delivery/step:review-delivery`, which review's distillation does not cite |
| execute | 10 | 17 | R446b, R447e and R470a are not in a group; R444, R447c and R464 are `review:` with out-of-scope; change R468b goes to `action:change.execute/route:tasks-done`, which execute's distillation does not cite |
| complete | 0 | 29 | 21 new sub-rows are not in a group; change R467, R468a, R469 and R470 and execute R465, R466a, R467 and R468 go to `change.complete` routes that complete's distillation does not cite |

`check sweep`: `sweep entries: 169`, `ok`.

**Could not trace or establish.** The opening section of `N/sweep.md` has the full list ("Could not establish"). In short:

- The Feeds of 93 old rows end at the ledger row. Only frame R2326 (`command:integration-check`) has a destination other than `out-of-scope`, `left-to`, `superseded` or `tool`. R2379c is among them.
- Routing DR11 and sessions SD8 cite a whole file, and SD7 cites "the dispatch steps" of three skills. Whether they cite a changed place could not be established from the locator.
- The drift register attributes hunks by matching lines, not by blame.

**Observations for S2: the kit at the base against the drafts.**

1. At the base, only Change Complete runs the declared pre-integration check. `openspec/specs/project-integration-check/spec.md` › "Change Complete is the only lifecycle workflow that runs the declared check" (SW168) says: "Change Execute SHALL NOT run the full declared check, in a first delivery or in any fix round, and Change Review SHALL NOT run it or check a recorded run of it". See also SW164, SW129 to SW131 and SW105 to SW109. `W/drafts/execute.md:63` has a route command that "runs `integration-check` on the staged delivery before the commit". `W/drafts/review.md:126` requires that "the pre-integration check record is a pass, or none declared, whose tree matches the delivery commit".
2. At the base, the record of a reused practice pass is `pre-integration check: reused from <practice tree id>` (SW152), with status `reused` (SW159, SW160). The drafts' `command:integration-check` (`W/drafts/complete.md:242`) is the home of mechanics K141 to K143 and K194. That definition has not been checked here against the `reused` status.
3. The split rows of "Which workflow runs it" ¶15 point at Execute and Review steps: change R439a, R439b and R439c (now R468b, R468a and R468c), and execute R250a, R250b and R250c (now R466b, R466a and R466c). The base text puts those duties in Complete alone (SW102, SW139).
4. SW156: at the base, the `osgk-native-timeout` recovery text says to rerun a killed `session-handoff.mjs review-poll`. Routing DR11's draft locator is about `routing.focus`, not this text.
5. Still open from S0: `R:868` says `change.execute` runs at Context `fresh`, and H-S21 says `same`.

**State.** The last commit before this note is `3077935db`. `C/tasks.md` is not ticked and no evidence is written. The working files are in `/tmp/s1sweep/` and are not part of the change.

## P1, 2026-11-17

Work session P1 (Claude Opus 5.5, medium) wrote the exact operations in `N/ops/10-exact.md`, OP-E1 to OP-E106. The file's opening section has the counts. Its commits are `714efd09f P1 splices`, `a95bd8b51 P1 templates`, `210c5169a P1 held items` and `P1 done`, which holds this note.

**Counts.**

- Operations: 106 in total. There are 19 splices, 16 `copy-file`, 2 `copy-section`, 52 `replace`, 14 `insert-after`, 2 `insert-before` and 1 `delete`.
- Entries handled by an operation: 80. Of these, 70 are exact: 19 spliced whole items, 16 templates and examples, and 35 held items. The other 10 are the adapter items AD93 to AD99 and AD139 to AD141. The register marks them `needs placing`, but design D4 places their two sections as whole files.
- Exact entries with no operation: 28. AD51 needs none, because the spliced `change.execute` already carries it. AD144, AD160 and AD161 are `Adoption: none`. The other 24 are left for S2 and listed below.
- Partial items not spliced: AD76, AD77, AD89 and AD100. Each has a line in `N/decisions.md`.
- `needs placing`, left for S2: 170 more entries. These are all the `needs placing` entries except the 10 adapter items and the 4 partial items.
- The final build, `build --out ~/.cache/osgk-work/a4b/p1-4`, printed `ok`. It rewrote 24 draft-file pointers.

**Left for S2.** These are the 24 exact entries.

- AD110: it depends on AD92, which is marked `needs placing`.
- AD142: it depends on AD130, which is marked `needs placing`.
- AD143: it depends on AD130 and AD138, which are marked `needs placing`.
- AD145: it depends on AD129 and AD138, which are marked `needs placing`.
- AD146: it depends on AD129 and AD138, which are marked `needs placing`.
- AD147: it depends on AD145 and AD146, which are left above.
- AD150: it depends on AD136, which is marked `needs placing`.
- AD151: it depends on AD136, which is marked `needs placing`.
- AD152: it depends on AD138, which is marked `needs placing`.
- AD153: it depends on AD134 and AD138, which are marked `needs placing`.
- AD154: it depends on AD131, which is marked `needs placing`.
- AD155: it depends on AD131, which is marked `needs placing`.
- AD157: it depends on AD85 and AD136, which are marked `needs placing`.
- AD158: it depends on AD138, which is marked `needs placing`.
- AD162: it depends on AD142, which is left above.
- AD163: it depends on AD86 and AD127, which are marked `needs placing`.
- AD165: the old text is not found once. The spliced `review.planning` (OP-E1) replaces the card it edits. AD166 carries the same change on the drafted card.
- AD177: it depends on AD130, which is marked `needs placing`.
- AD179: it depends on AD77, which is marked `needs placing`.
- AD180: it depends on AD138, which is marked `needs placing`.
- AD186: it depends on AD138, which is marked `needs placing`.
- AD245: it collides with AD246. Both go after "reading the records" in `admission`, and their order is not given.
- AD246: it collides with AD245, for the same reason.
- AD252: it depends on AD6, which is marked `needs placing`.

**For the owner and S2.**

1. P1 took "respecting Depends on" to mean that an operation comes after the operations of the entries it depends on. S2 writes its operations in later files, so P1 wrote no operation for an entry whose dependency S2 must place first. The 21 entries above that are left for a dependency are that case. If the owner reads the rule as order inside P1 only, S2 can write these entries' operations as given, after their dependencies.
2. OP-E36 and OP-E37 cover 10 entries that the register marks `needs placing`. The task named these two operations, and design D4 gives their place.
3. OP-E64 and OP-E68 add Kit source sentences that name `drafts/sessions.mapping.md`. The build rewrites that pointer, so they carry `occurs: 0`, and the build cannot check their new text in the result. OP-E85 carries `occurs: 2`, because OP-E86's new text contains its own.
4. OP-E101 and OP-E102 (AD243, AD244) make the "Observed by" field of `idea.summary` and `sequence.item-status` a sentence, where other facts name an observer id. This is the held text as written. S2 or the audit may check it against the schema.
5. OP-E56 (AD148) cites rule `sessions.planner-session`. AD148 has no recorded dependency, but that rule is among the sessions rules that are marked `needs placing`.
6. Edits to drafted items that are not spliced reach K only if S2 splices them. These are OP-E72 and OP-E73 (the `change-ledger` copies in `drafts/review.md` and `drafts/complete.md`) and OP-E78 and OP-E79 (`drafts/review.mapping.md`). OP-E104 (the Pi row) reaches K through OP-E37.

**State.** `C/tasks.md` is not ticked, and no evidence is written. The working scripts are in `/tmp/p1/` and are not part of the change.

## S2, 2026-11-17

The placing (Claude Fable 5.2, medium). Commits: `S2 planning`, `S2 frame`, `S2 change`, `S2 review`, `S2 execute`, `S2 complete`, `S2 segments`, `S2 owner sheet`, `S2 placing`, `S2 done`.

**Counts by decision.**

- Sweep entries, 169: 51 corrected, 89 placed, 29 outside (18 `v1-only`, 8 `project`, 2 `no-behaviour`, 1 `runtime`).
- Ledger rows resolved from `review:`, 196: planning 26, frame 81, change 23, review 15, execute 37, complete 14. Held rows added to `conversion/routing/held-rows.md`: 16 (planning 3, frame 12, complete 1). Four more frame rows are re-pointed from `review-delivery` (AD282).
- New ids declared in `catalogue-additions.md`: planning `rule:sessions.cleanup`; frame `rule:sessions.launches`, `rule:sessions.waiting`, `rule:sessions.orchestration`, `command:session`; review `rule:sessions.launches`, `rule:sessions.waiting`; execute `rule:sessions.waiting`.
- Drift register, new section: 34 Dispositions filled.
- Register entries with a decision line, 193: 169 with operations, 24 with `no operation`. 44 lines are marked `agent wording`.
- Operations in `ops/20-placing.md`: 247 (OP-P1 to OP-P138, OP-P150 to OP-P181, OP-P200 to OP-P221, OP-P250 to OP-P289 and OP-P300 to OP-P314; the numbers have gaps, and OP-P25 and OP-P40 are not in number order in the file).
- Draft items: two more "Not spliced" lines (`drafts/review.md` › `change-ledger`; `drafts/routing.md` › `routing.focus-reminder`). The four lines P1 wrote now name the operations that carry each item, and S2 compared each with its draft.

**Questions written for the owner.** None. S2 found no two recorded decisions that disagree without a later record that settles them. Part 1 of `for-owner.md` lists eight choices the owner may want to check; the first is that `change.execute` has Context `same` and Profile `executor` (sessions H-S21) where the roadmap's outcome for A4b still says "Context `fresh`".

**P1 operations changed.**

- OP-E101, OP-E102 (AD243, AD244). The held "Observed by" text is a sentence, and the framework check accepts only a helper id or an entry property there. Each is now an `insert-after` into the fact's Definition, and the field keeps its value.
- OP-E103 (AD254). The parser keeps no text between `# Commands` and its first item, so the check failed. The statement joins the opening text, before "What belongs in Decisions". Its two sentences of history are left out.
- OP-E61 (AD166). The new step `execute-now-or-hold` also cites `sessions.context` in its `Ref:` (AD271). The whole step is this operation's new text, so the citation could only go there.
- The count table at the head of `ops/10-exact.md` is updated for the first three.

**Return to planning.**

1. **AD24, the Context contingency.** The held words make `idea.intent` and `change.propose` read `review disposition.coverage`. `parseContingent` in `openspec-kit2/bin/lib/framework.mjs` reads an entry name with no space, so the check reports both Context lines and "parser forms: two-record contingency". To adopt it, the parser must accept the entry name, or the entry needs a name without a space. No operation is written.
2. **AD106 and AD107, the workers' drafted follow-ups.** `check()` reports "drafts `follow-ups`, but no caller commits it" for a return route that drafts `follow-ups`. Routing H-R13 says the checker is to resolve the line as it resolves a blocker entry (for C1). Until then the two return-route lines and the two Expects lines are held. No operation is written.
3. **AD271, the other pasted session rules.** The record names the steps for `sessions.context` only, and S2 cited it on 14 steps. No step cites `sessions.planner-session`, `sessions.route-kinds`, `sessions.owner-questions`, `sessions.launches`, `sessions.from-a-follow-up`, `sessions.waiting`, `sessions.orchestration`, `sessions.cleanup` or `sessions.another-repository`. A pasted rule is shown only where a step cites it, so no action shows them yet. Someone must decide which steps cite each.
4. **AD124, moving an active change under a new sequence.** `needs design`: open question O12, with no recorded decision.
5. **The expected check failure.** "parser forms: preamble topics" fails because the preamble has the new topic `follow-ups`. It is the one failure the task allows.

**Rewrite coverage.**

| Target | Simplified or kept | Reason |
|---|---|---|
| Held text with exact words (routing H-R1 to H-R20, sessions H-S1 to H-S30, review, execute and complete H-K, H-I, H-D, H-R items) | Kept as written | The words are the record's. Source notes in brackets, such as "(R1, audit AF-1)" and "(owner 2026-11-09, question 1)", were taken out of agent-read text and are in the decision lines. |
| The corrected passages on the pre-integration check (OP-P1 to OP-P24) | Simplified | Written from the kit's statement at the base, in the item's own style. |
| The task progress lines (OP-P26, OP-P27) | Kept as written | The kit's sentences. |
| The blocker entry's paragraph in `change-ledger` (OP-P32) | Simplified | It joins four sources (execute H-I2 and H-K10, complete H-I3 and D6) and the Information of two dropped routes. Lists were kept whole; joining words are S2's. |
| The blocker entry and its template on `idea-ledger` (OP-P45, OP-P46, OP-P55, OP-P56) | Simplified | Agent wording, modelled on the change ledger's. |
| "What carries it." (OP-P250 to OP-P274) and the same sentence in items and adapters (OP-P275 to OP-P288) | Simplified | The held sentence began "This reads and writes through …" and was placed "after the prose". At the end of a Statement "This" had no subject, so the subject is named. The schema's line numbers were left out. |
| `idea-ledger`, what derives an idea's state (OP-P276) | Simplified | The held sentence named a helper by its inventory number only. |
| `recovery.bounded`, "When a session stops or is lost." (OP-P213) | Kept as written, with two sentences added | The record's numbering is kept. The lead and the last sentence state the owner's quoted words as rule text; the quotes are in Kit source. |
| The owner's execution decisions (OP-P161, OP-P216, OP-P220, OP-P221, OP-P314) | Simplified | The record gives decisions and no words: the shortest text. |
| `openspec-archive-rehearsal`, the whitespace policy (OP-P200) | Kept as written, with five words changed | "At completion it also runs the bounded whitespace policy:" became "At completion, under the same policy:", so that the added words and the sentence agree. |
| Schema §5 and the opening paragraph (OP-P308, OP-P309) | Simplified | No source gives the words. |
| `docs/rule-mechanics.md` (OP-P311, OP-P312) | Simplified | Written from the inventory's lines, with the steps that wait for each helper. |
| The adapter pointers (OP-P302 to OP-P307) | Kept as written | Only the pointer changes. |
| `for-owner.md`, parts 1, 3 and 4 | Written for the owner | Short sentences, one idea each; every claim names its decision line. |

S3 may want to look again at the 24 "What carries it." paragraphs. Eight are in always-on rules, and each costs every session one sentence (`for-owner.md`, part 1, choice 3).

**Mapping-checker warnings.** Counts are on the drafts as the operations correct them. Every check reports 0 problems, plain and strict.

| Ledger | At S2's start | Now | Reason |
|---|---|---|---|
| planning | 16 | 38 | 22 more rows whose destination no distillation group lists |
| frame | 49 | 97 | 48 more such rows |
| change | 45 | 52 | 8 more such rows; one `review:` warning gone |
| review | 33 | 47 | 14 more such rows |
| execute | 17 | 36 | 22 more such rows; three `review:` warnings gone |
| complete | 29 | 41 | 12 more such rows |

The rows are the ones S2 resolved from `review:` to an item. The distillations are not S2's to edit, so no group cites them yet.

**What I could not establish.**

1. Whether the owner's later answer (sessions H-S21, Context `same` with the profile `executor`) was meant to replace the roadmap's "Context `fresh`" for A4b, or whether the roadmap text was left unchanged on purpose. S2 followed H-S21 and says so in the owner sheet.
2. Catalogue ids for the facts that the mechanics inventory found in the text: "Current branch", "Session state", "Where a write lands", "Whether a checkout is another repository", the `launch-approval` setting, and for `change.complete` "Open items routed to the action", "The difference since the delivery commit is records only", "A spec path the change touched changed on the default branch since the practice archive" and "Default branch's tip, and whether the default is the completion's ancestor". The inventory says "no catalogue id yet", and S2 added none.
3. Whether the path `templates/change/tasks.md` is the one C1 will settle. It is the path the drafted template chose.
4. Whether the script was meant to make new files. It has no operation kind that creates one, so each new file (`templates/idea-ledger/blocker.md`, `templates/follow-ups/follow-up.md`) is made by `copy-file` from an existing template and one `replace` of its whole text.
5. Two kinds of operation act on `framework.md` and not on the drafts, although their source is a draft item: the four dropped `blocked` routes (OP-P59, OP-P61, OP-P63, OP-P158) and the Profile of `change.execute` (OP-P166). The mapping checkers read each draft alone, and they need the route and a catalogued profile there.

**State.** `C/tasks.md` is not ticked, and no evidence is written. The last build is `~/.cache/osgk-work/a4b/s2-14`. The working scripts are in `/tmp/s2/` and are not part of the change.
