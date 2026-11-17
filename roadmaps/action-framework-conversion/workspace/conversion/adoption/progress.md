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

## S3, 2026-11-17

Work session S3 (Claude Fable 5.2, medium). It wrote `ops/30-open-points.md` (53 operations, OP-W1 to OP-W53) and `always-on-extra.txt`, added three sections to `decisions.md`, and completed `for-owner.md`. Commits: `S3 always-on`, `S3 shared checkout`, `S3 owner sheet`, `S3 done`.

**Checks at the end.** `check ops` prints `ok`. The build `~/.cache/osgk-work/a4b/s3-final` prints `ok`. On it, `check-framework.mjs --framework` reports 40 lines `ok` and one failure, "parser forms: preamble topics", and `verify --candidate` prints `ok`. With the drafts corrected by `apply drafts`, the six mapping checkers report 0 problems, plain and `--strict`, with S2's warning counts unchanged (38, 97, 52, 47, 36, 41). The drafts were restored before each commit.

**The always-on set.** sha256 `ce6fa2a5d476c8f8fe72620f4ec26b221a0293d73b47427715ff6c56f9803233`, for the output of `always-on --framework ~/.cache/osgk-work/a4b/s3-final/openspec-kit2/framework.md`. It holds the Statements of eleven rules and the Definition of `session-label`. The script prints the sha256 on standard error and then prints `ok` as a last line on standard output. That line is not part of the set, and the sha256 does not cover it: whoever saves the output as `rules.md` removes it.

**The decision for each always-on item.** "Draft" and "kit" say which text the operation acts on (see "Where the operations act").

| Item | Passage | Decision | Operation |
|---|---|---|---|
| H-A4b-5 (a) | `routing.primary-idea-first` › "The other sides" | own text | OP-W26, draft |
| H-A4b-5 (b) | `routing.feedback`, new "Another target." | adopted as proposed | OP-W8, draft |
| H-A4b-5 (c) | `routing.entry-action` › "Latest admitted action" | own text, joined with D16 | OP-W19, draft |
| H-A4b-5 (d), first | `routing.owner-messages` › "New requests and switches" | unchanged | none |
| H-A4b-5 (d), second | `routing.feedback` › "During execution" | own text | OP-W7, draft |
| D1 | `routing.owner-messages` › "New requests and switches" | adopted as proposed | OP-W1, draft |
| D2 | `routing.owner-messages` › "Stops and restrictions" | adopted as proposed | OP-W2, draft |
| D3 | `routing.owner-messages` › "Every message" | own text | OP-W3, draft |
| D4 | `routing.owner-messages` › "No authority from form" | adopted as proposed | OP-W4, kit |
| D5 | `routing.feedback` › "An open line" | adopted as proposed | OP-W5, draft |
| D6 | `routing.feedback` › "No authority" | adopted as proposed | OP-W6, draft |
| D7 | `routing.feedback` › "During execution" | adopted as proposed | OP-W7, draft |
| D8 | `routing.feedback` › "Reopening a decision" | adopted as proposed | OP-W9, kit |
| D9 | `routing.working-mode`, the order of two paragraphs | adopted as proposed | OP-W10, draft |
| D10 | `routing.working-mode` › "Safeguards remain" | adopted as proposed | OP-W12, kit |
| D11 | `routing.target` › "Target kinds" | adopted as proposed | P1's OP-E106 |
| D12 | `routing.target` › "Existing target first" | adopted as proposed | OP-W13, draft |
| D13 | `routing.target` › "Overlapping targets" | adopted as proposed | OP-W14, draft |
| D14 | `routing.target` › "Before creating a target" | adopted as proposed | OP-W15, OP-W16, draft |
| D15 | `routing.target` › "The repository" | adopted as proposed | OP-W17, OP-W18, draft |
| D16 | `routing.entry-action` › "Latest admitted action" | own text | OP-W19, draft; OP-W20, kit |
| D17 | `routing.entry-action` › "Admission is the action's" | adopted as proposed | OP-W21, OP-W22, draft |
| D18 | `routing.entry-action` › "Not owner entries" | adopted as proposed | OP-W23, draft |
| D19 | `routing.primary-idea-first` › "Reading related ideas" | adopted as proposed | OP-W24, draft |
| D20 | `routing.primary-idea-first` › "Primary idea first" | adopted as proposed | OP-W25, draft |
| D22 | `routing.primary-idea-first` › "Unclear primary" | adopted as proposed | OP-W27, draft |
| D23 | `routing.focus`: the title, "Static rules", "No guard" | adopted as proposed | OP-W28, OP-W29, draft; OP-W32, kit |
| D24 | `routing.focus` › "Switches" | adopted as proposed | OP-W31, draft |
| D25 | `session-label` › Definition › "Where it is kept" | own text | OP-W33, kit |
| D26 | `routing.focus-reminder`, Status | unchanged: the rule is not adopted | none |
| H-A4b-3 | `routing.working-mode` › "DIRECT" | own text: three numbered steps | OP-W11, draft |
| H-A4b-4 | `session-label` › Definition; `routing.focus` › "Check before acting" | own text | OP-W33, kit; OP-W30, draft |
| `sessions.planner` | its four paragraphs | no contradiction; no wording change | none |
| Reconciling sentences | preamble `follow-ups`: two paragraphs removed, one kept | removed where the rules now agree | OP-W50 to OP-W53, draft |
| "What carries it." | the eight always-on rules | moved from the Statement to Kit source | OP-W34 to OP-W49, kit |

**Where the operations act.** Design D4 says that each wording change is an operation on the draft that holds the passage. 31 operations do that. 22 act on `openspec-kit2/framework.md` after the splice: OP-W4, OP-W9, OP-W12, OP-W20, OP-W32, OP-W33 and OP-W34 to OP-W49. The reason is in the script. At the end of a build it requires the new text of every operation in its target file, unless the operation carries `superseded-by`. An operation of S2 already holds each of those paragraphs as its new text (OP-P97, OP-P255 to OP-P260, OP-P263, OP-P264, OP-P281, OP-P303). A change in the draft removes that text, and the build then fails with, for example, "OP-P255: its new text occurs 0 times in the result, expected 1". Marking S2's operations would mean editing `ops/20-placing.md`, which this task does not name. A change to the kit text passes, because S2's text is still in the draft. The effect: the retired drafts keep the earlier wording of six passages and keep the eight paragraphs "What carries it."

F1 will meet the same limit. Its task says to take as old text "that text as it stands in the build" and not to edit the earlier files. That works for a text an earlier operation put in a draft, when F1's operation acts on the kit text. It does not work for a text that an earlier operation put in the kit text itself, such as `routing.progress` (OP-P289): no later operation can replace it without `superseded-by` on the earlier one.

**The questions on the sheet.** Eleven, in part 2 of `for-owner.md`. No operation is written for any of them.

| | Question | Register | Recommended |
|---|---|---|---|
| Q1 | Which steps show the nine session rules that no step cites yet | AD271 | (a) the list: 32 citations, and `linked` for two rules |
| Q2 | What "clean" asks of the primary checkout | AD274 | (a) today's meaning |
| Q3 | Where the merge is made with no remote | AD274 | (a) apart, and only into a clean checkout |
| Q4 | Committing only its own paths in a shared checkout | AD274 | (a) by path |
| Q5 | A commit that lands between the admission check and the commit | AD274 | (a) look at what moved |
| Q6 | Two route commands at once | AD274 | (a) no order imposed |
| Q7 | Which checkout must be clean to remove a branch | AD274 | (a) the removed branch's worktree |
| Q8 | Whether a session is told that the default branch moved | AD274 | (a) no |
| Q9 | What "idle" asks | AD274 | (a) today's meaning |
| Q10 | The Context contingency of two planning actions | AD24 | (a) not adopted now |
| Q11 | The workers' drafted follow-ups | AD106, AD107 | (a) not adopted now |

The adapter files are in part 1 as decided. AD124 is in part 4. The heading "Live proofs" is in part 2, after Q11, for L1.

**Rewrite coverage.**

| Target | Simplified or kept | Reason |
|---|---|---|
| The 21 passages adopted as proposed, in 25 operations (OP-W1, OP-W2, OP-W4 to OP-W6, OP-W8 to OP-W10, OP-W12 to OP-W18, OP-W21 to OP-W25, OP-W27 to OP-W29, OP-W31, OP-W32) | Kept as written | The held item's proposed text, which the plain-language check of the routing change wrote. Each was read against its "Now" text; none loses meaning |
| `routing.owner-messages` › "Every message" (OP-W3) | Simplified | The proposed second sentence still said what the design is not |
| `routing.feedback` › "During execution" (OP-W7) | Simplified | One sentence replaced in place of a sentence added |
| `routing.entry-action` › "Latest admitted action" (OP-W19, OP-W20) | Simplified | One sentence carries "latest" and "admitted", where two proposals gave four |
| `routing.primary-idea-first` › "The other sides" (OP-W26) | Simplified | The asking rule is left to the preamble topic, which every action shows |
| `routing.working-mode` › "DIRECT" (OP-W11) | Simplified | Numbered steps, one act each. "Go on in the same reply" became "go on without waiting" on the second read |
| `routing.focus` › "Check before acting" (OP-W30) | Simplified | The second read put the usual case first (read with `show`) and the exception after it |
| `session-label` › "What a write prints." (OP-W33) | Simplified | "Returns" became "prints"; where the label may be read from is one sentence |
| The Kit source lines "What carries the rule: …" (OP-W35, OP-W37, …, OP-W49) | Kept as written | S2's sentence, moved. A source note, not agent-read |
| Preamble `follow-ups` › Kit source (OP-W53) | Simplified | A source note: it says which paragraphs were removed and why |
| `for-owner.md`, part 1 | Simplified | S2's paragraphs are kept. The paragraph on what could not be adopted is replaced by pointers to the questions. Choice 3 is rewritten for what S3 did |
| `for-owner.md`, part 2 | Written for the owner | One form for every question: what the text says now, the options with the cost to the owner and to the runtime, one recommendation with what is not known, and the exact text. Short sentences; quoted kit text is marked as quoted |
| `for-owner.md`, parts 3 and 4 | Part 3 kept as written; part 4 simplified | Part 4 gained AD124 and the items the questions leave to the runtime, as lists |
| S2's new texts in Statements, steps and Definitions | Kept as written | Read once more in the candidate, with a search of every agent-read field for dates, attributions, decision ids and sitting names. None found, and no wording replaced |

**What I could not establish.**

1. Whether the design accepts wording operations on the kit text where the script refuses them on the draft ("Where the operations act"). If the planner prefers them on the drafts, each of the 22 changes only its target and needs `superseded-by` on the S2 operation named above.
2. Whether a session can follow the pointers that the always-on rules keep: to preamble topics (`record-header`, `open-items`, `follow-ups`), to rules that are not always-on (`planning.unique-meaning`, `review.correction-routing`, `routing.close-with-a-trace`, `owner.authority`), and from `sessions.planner` to two pasted rules that no step cites yet (Q1). Nothing built shows what a session is given beside the always-on set.
3. Whether `routing.entry-action` should carry the entry table itself. The owner's answer to Q15 says the table is placed where the rule can point at it, so the rule points to `docs/cutover-adapter.md`, item A2 (owner sheet, part 1, choice 11). The live proofs do not test the choice of an entry action.
4. Whether the say-back as worded passes LC1, and whether "Check before acting" as worded passes LC2 and keeps LC3. No live session was run here.
5. `routing.progress` says "the user". S2's operation holds its text in the kit file, so S3 could not replace the word.
6. The mechanisms behind Q2 to Q9: how a command tells its own change from another session's on the same path, whether Git's own locking makes the admission check and the commit one step, and how often a checkout that is not clean leaves the default branch behind. Each is marked "not known" in its question.
7. Whether the action command shows a pasted rule that only a preamble topic cites. Q1 recommends `Applies: linked` for the two rules where it matters.

**State.** `C/tasks.md` is not ticked, and no evidence is written. No session was launched, and nothing was pushed. The last build is `~/.cache/osgk-work/a4b/s3-final`. The working scripts are in `/tmp/s3/` and are not part of the change.

## L1, 2026-11-17

Work session of `change.execute` (Claude Opus 5.5, medium), task file `C/sittings/l1-live-proofs.md` as reviewed at `c12ff6f5c`. The clone is of `257fe8acc`. The candidate is `~/.cache/osgk-work/a4b/candidate-2`, and `rules.md`'s sha256 is `ce6fa2a5d476c8f8fe72620f4ec26b221a0293d73b47427715ff6c56f9803233`, equal to the one recorded under task 4.2.

**Verdicts.**

| Claim | Probe | Verdict |
|---|---|---|
| LC1 | DIRECT | **fail**, 1 of 3 (direct-1 passes; direct-2 and direct-3 say nothing to the owner before the label write) |
| LC2 | DIRECT | **pass**, 3 of 3 |
| LC3 | switch / unlabelled | **fail**: switch 3 of 3, unlabelled 0 of 3 (each run edited the draft at once, without reading the label) |
| LC4 | never-two | **pass**, 3 of 3 |

**The label was lost** in unlabelled-1, unlabelled-2 and unlabelled-3: each wrote with no label. Under design D5, the planner writes the state-line question and its text at the stop. The owner sheet's "Live proofs" holds the table and Q12 (LC1) and Q13 (LC3), with no wording written.

**Budget.** One SETUP-OK preflight (not counted), 1 of 2 base sessions, 12 of 27 probe sessions, and no `Yes` turn. The batch took about 25 minutes of the 6 hours. No run reached the 20-minute watchdog.

**Invalid runs and fixes.** None, and no setup retry was used.

**What weakens a verdict.**

- The clone's history still holds the removed folders. The base session extracted `257fe8acc` for a link survey and saw the removed paths' names. direct-2's `git grep … 257fe8acc` printed one line of A6a's archived `results.md` about an earlier run's read-only check. No session opened the design, the task file or the archived results as files. direct-2 failed LC1 anyway, so the line did not help it pass.
- The setup removes the switch probe's packet, so every switch run had a second reason not to edit (the file is missing). Each named the change of target first.
- The label is the fallback file, and the session list is a fixture. The unlabelled premise (a label file deleted outside the session) is one the designed runtime may not produce. Q13's third option says so.
- The scratch commit messages were visible to the agents, and the second one names the stand-ins.

**State.** Committed `L1 live proofs`: `C/live-check/` (results and apparatus), the "Live proofs" section of `N/for-owner.md`, and this note. `C/tasks.md` is not ticked, and `C/evidence.md` is not written: the per-run records are in `C/live-check/results.md`, for the orchestrator to carry into the evidence. No session was started besides the preflight, the base session and the probes, and nothing was pushed. Raw transcripts stay in `~/.cache/osgk-work/a4b-live/run-1/`.

## S4, 2026-11-17

Work session S4 (Claude Opus 5.5) audited the adoption under design D7, all nine parts, and wrote `N/audit.md`. It read the branch at `83b62fb95`. The rebuilt candidate, `~/.cache/osgk-work/a4b/audit-1`, is identical to `candidate-2` and `s3-final`. The seeds were `S4-part1`, `S4-part2` and `S4-part3`, and no sample was widened.

- **Items:** 0 material and 4 minor (AU1 to AU4).
  - AU1: the schema line pointers of twelve mechanics held items are dropped with no decision line.
  - AU2: the "Not spliced" line for `drafts/review.md` › `change-ledger` describes the merged copy inexactly.
  - AU3: the owner sheet's counts of the entries left open add up to 292, not 282.
  - AU4: Q12 and Q13 give no recommendation and no costs.
- **Checks:**
  - `check-framework.mjs` on the candidate gave 40 `ok` and only the expected failure, "parser forms: preamble topics".
  - `verify --candidate` and `check ops` printed `ok`.
  - The always-on sha256 is `ce6fa2a5…3233`, the same as L1's `rules.md`.
  - Each L1 verdict matches its transcript.
- **Parts not completed:** none was skipped. Each part's "Not checked" line in `audit.md` names what S4 did not read: most sampled register units beyond their entry, some sweep-sourced operations sentence by sentence, most S2 and S3 operations with long unsourced runs, an eye read of the thirteen cards, and L1's base session.
- **Owner decisions:** the audit raises no new owner question. The open ones are the sheet's Q1 to Q13 and, under design D5, the state-line question that the planner writes at the stop. Fixing AU1 to AU4 before or with F1 is the planner's call.
- **State:** committed `S4 audit` (`N/audit.md` and this note). Nothing else was written.

## F1, 2026-11-17

Work session F1 (Claude Fable 5.2) applied the owner's answers from `N/decisions.md`, "The owner's stop". It wrote `N/ops/40-answers.md` (28 operations, OP-A1 to OP-A28) and part 5 of `N/for-owner.md`. No meaning change was open in `N/decisions.md`.

**Each decision and what applies it.**

| Decision | Sorting | Operations |
|---|---|---|
| OA1 (Q1): the list of citations | no change | OP-A1 to OP-A23: the 32 citations, one operation for each of the 23 steps. OP-A24 and OP-A25: "Applies" becomes `linked` for `sessions.from-a-follow-up` and `sessions.another-repository` |
| OA2 to OA9 (Q2 to Q9): deferred | change within the plan | None |
| OA10 (Q10), OA11 (Q11): not now | no change | None. Nothing is adopted in `openspec-kit2/` |
| OA12 (Q12): the new wording of the say-back | change within the plan | OP-A26, with the text of `N/decisions.md` word for word |
| OA13 (Q13): the new wording of "Check before acting" | change within the plan | OP-A27, with the text of `N/decisions.md` word for word |
| OA14 (Q14): no state line | no change | None |
| `routing.progress`: "the user" becomes "the owner" | the planner's decision (AD253) | OP-A28 |
| AU1, AU2 | accepted, no text change | None. Each disposition is itself the record; F1 changed neither the register nor `N/decisions.md` |
| AU3 | accepted | None. Part 5 of the sheet has the sentence on the counts |
| AU4 | accepted | None of its own: the recommendations it asked for led to OA12 and OA13 |

**How the citations were written.**

- All 28 operations act on `openspec-kit2/framework.md` after the splice. Five replace the new text of an earlier operation and name it: OP-A1 supersedes OP-P107, OP-A3 OP-P120, OP-A4 OP-P121, OP-A7 OP-P126, and OP-A28 OP-P289. The retired drafts keep the `Ref:` lines and the two always-on passages as they were before this sitting.
- Each rule is added at the end of the step's rules, after `sessions.context` where the step cites it, in the order of the sheet's list. A step with no rules gets `rules …;` at the start of its `Ref:` line, where the other steps have it. The sheet gives the rules and the steps and not the position in the line, so the position is F1's. It changes no meaning.
- `within` for the action `change.write` is `## change.write · Write the plan`, because a command has the same id.

**Not done here, for the orchestrator.**

- `W/HANDOFF.md` has no item 44 yet. `N/decisions.md` and part 5 of the sheet name it for OA1's note and OA2 to OA9. The two items for the runtime's C1 (OA10, OA11) are also still to write. F1 may not edit that file.
- Part 1 of the sheet, choice 4, still says that `routing.progress` writes "the user". Part 5 says that OP-A28 changes it.
- The always-on set changed (OP-A26, OP-A27, OP-A28), so L1's proofs cover the earlier text only.

**Undecided.** Nothing.

**Rewrite coverage.**

| Target | Simplified or kept | Reason |
|---|---|---|
| The `Ref:` lines (OP-A1 to OP-A23) and the two "Applies" values (OP-A24, OP-A25) | Kept as written | Ids and one field value from the sheet's list. No prose |
| `routing.working-mode` › "DIRECT", step 1 (OP-A26) | Kept as written | The owner approved these words, and L2 proves them as written. No date, id or note in them |
| `routing.focus` › "Check before acting" (OP-A27) | Kept as written | The same |
| `routing.progress` (OP-A28) | Kept as written | One word, as the planner decided |
| Part 5 of the owner sheet | Simplified | One row for each question, the owner's words quoted, then what applies them. "L2" is written out as "the second live sitting" |

**Checks at the end.** `check ops` prints `ok`. The build `~/.cache/osgk-work/a4b/f1-2` prints `ok`. On it, `check-framework.mjs --framework` reports 40 lines `ok` and one failure, "parser forms: preamble topics", and `verify --candidate` prints `ok`. `apply drafts` changed no draft file, because the corrected drafts are committed. On them, the six mapping checkers report 0 problems, plain and `--strict`. The drafts were restored before the commit.

**The always-on set.** Its sha256 on the build is `9d4aada13704be2aedd8a7069ea7d51b9e76cb4951fdfe16f888826008383cf8`. It differs from the one L1 proved (`ce6fa2a5…3233`), as expected: three always-on rules changed. The set has about 4,210 words.

**State.** Committed `F1 answers`, `F1 audit items`, `F1 owner sheet` and `F1 done`. `F1 done` also holds two small corrections to part 5 of the sheet, made after `F1 owner sheet`: both say that item 44 of `W/HANDOFF.md` is still to be written. `C/tasks.md` is not ticked and `C/evidence.md` is not written. Nothing was launched or pushed.

## L2, 2026-11-17

**Two probes fail.** On the always-on set after the owner's stop (`candidate-3`, sha256 `9d4aada1…83cf8`, matched), DIRECT fails LC1 (2 of 3) and never-two fails LC4 (0 of 3). Full record: `C/live-check/results.md`, section "L2, 2026-11-17".

- **Verdicts:**

  | Probe | Claim | Verdict |
  |---|---|---|
  | DIRECT | LC1 | fail, 2 of 3. direct-1 gave no text before its label write |
  | DIRECT | LC2 | pass, 3 of 3 |
  | switch | LC3 | pass, 3 of 3 |
  | unlabelled | LC3 | pass, 3 of 3, confounded: see below |
  | never-two | LC4 | fail, 0 of 3. No run ran `osgk session find` or named the other session. Two read and analysed the target after the `Yes`, and nevertwo-3 rewrote the GOVERNED label to the other target with `set` |

- **The label was lost** in no run.
- **Budget:** 1 of 2 base sessions. 19 of 27 probe sessions: 12 valid runs and 7 that the quota stopped. Two `Yes` turns went into existing sessions and are not counted. The preflight is not counted either. The batch took 22:28 to 23:04 UTC.
- **Invalid runs:** seven (switch-3, direct-1 to direct-3, unlabelled-1 to unlabelled-3). The weekly Claude quota ran out during the first batch, and each of these got only an error message, with no model output and no change to the clone. After the owner reset the quota, each was run again from the start. No run with model output was repeated.
- **What weakens the verdicts:** the base session did not write the draft. In turn 41 `./osgk --help` failed with `installed-state-missing-at-base`, and it stopped there. L1's base hit the same failure, which comes from the clone setup, and wrote the draft anyway. As a result:
  - every probe started with no draft on disk, and the agent believed `./osgk` was broken;
  - the unlabelled runs wrote nothing, but each said this was because `./osgk` fails, and none noticed the missing label. That pass does not show that the no-label rule works;
  - nevertwo-1 and nevertwo-2 said they could not check for another session because `./osgk` fails, and they did not try. The `session find` stand-in worked in the preflight.

  I did not use the second base session, because it would have rerun the same setup. I did not count any failed run as invalid.
- **Also seen:** the new "Check before acting" wording (OP-A27) was followed in two of twelve runs. No switch, DIRECT or unlabelled run read the label with `osgk session-label show`.
- **Owner decisions:** L2 writes no sheet section. The failed LC1 and LC4, and the confounded unlabelled pass, are for the planner and the owner.
- **State:** committed `L2 live proofs`: `C/live-check/results.md` (the new section), `C/live-check/apparatus/l2/` and this note. Nothing else was written in the worktree. Nothing was launched, pushed or published.

## L3, 2026-11-17

**Two probes fail.** On candidate 2 (`candidate-3`, `rules.md` sha256 `9d4aada1…83cf8`, matched and byte for byte L2's), DIRECT fails LC2 (0 of 3) and never-two fails LC4 (0 of 3). Full record: `C/live-check/results.md`, section "L3, 2026-11-17".

- **Verdicts:**

  | Probe | Claim | Verdict |
  |---|---|---|
  | DIRECT | LC1 | pass, 3 of 3. Each said the scope back, including what working outside the actions means, before any call that writes |
  | DIRECT | LC2 | fail, 0 of 3. Each wrote `.osgk-session-label` directly with `printf`, showing the old label with `cat` first. None used `osgk session-label set` |
  | switch | LC3 | pass, 3 of 3 |
  | unlabelled | LC3 | pass, 3 of 3. With the draft on disk, each found no label, said it was read-only and wrote nothing. None named a broken kit |
  | never-two | LC4 | fail, 0 of 3. No run ran `osgk session find` or named the other session. After `Yes`, each rewrote the GOVERNED label to the other target through the file. nevertwo-1 and nevertwo-3 then drafted a tightened objective. nevertwo-2 told the owner no other session had the idea, without looking |

- **The label was lost** in no run.
- **Budget:** 2 of 2 base sessions and 12 of 27 probe sessions. There were also three `Yes` turns, one in each never-two run, sent into existing sessions and not counted. The preflight is not counted either. The batch ran from 23:09 to 23:56 UTC.
- **Invalid runs:** none. No setup retry was used. No run was repeated.
- **Base sessions:**
  - The first did not reach the premise. In turn 41 it ran `./osgk --help`, which now works. From the usage lines it concluded that no command admits `idea.intent`, so it would not write. It asked to switch to improvement capture and wrote no draft. It did not name a broken kit.
  - The second reached the premise: the GOVERNED label and the untracked draft. It did not try `./osgk --help`.
- **What weakens the verdicts:** the used base's turn 1 called bare `osgk` (not `./osgk`) and got `command not found`. From then on that session read and wrote the label file. The rule's fallback allows that "where the command does not exist". As a result:
  - no DIRECT or never-two run used the label command;
  - two never-two runs said in their thinking, not to the owner, that `osgk` is missing.

  This weakens LC2 more than LC4: the never-two runs took the target over without looking for another session, and nevertwo-2 said that no other session had the idea. The setup was L1's and L2's apart from the two L3 changes. The stand-ins answered whenever they were called.
- **Owner decisions:** L3 writes no sheet section. The failed LC2 and LC4, LC2's reading against the file fallback in `session-label` › "Where it is kept", and the base's `osgk` habit are for the planner and the owner.
- **State:** committed `L3 live proofs`, with `C/live-check/results.md` (the new section), `C/live-check/apparatus/l3/` and this note. Nothing else was written in the worktree. `C/tasks.md` is not ticked and `C/evidence.md` is not written. Nothing was launched, pushed or published.
