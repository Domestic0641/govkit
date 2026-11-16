# Progress of the sessions conversion (A6b)

Change `design-planner-session-and-launches`. Each sitting keeps this file current: the state of each step, the sources read, and what the next step needs. A handoff note closes each sitting.

## Sitting S1 (drafting; Claude Fable 5.2, high; 2026-11-16)

Started at `4aa65c577`, on `change/design-planner-session-and-launches`, with a clean worktree and none of S1's commits present.

| Step | State | Commit |
|---|---|---|
| 1. Drift | done | `S1 drift` |
| 2. Drafts | done | `S1 drafts` |
| 3. Mapping and held text | done | `S1 mapping` |
| 4. Rows and mentions | done | `S1 rows` |
| 5. Owner sheet and status | done | `S1 owner sheet` |
| 6. Plain-language pass | done | `S1 plain language` |
| 7. Check and hand off | done | `S1 done` |

### Step 1: drift

- **Read:** the change's confirmed meaning, proposal and design; the roadmap's Source direction, cutover line, Principles and item A6b, and the two review entries of 2026-11-16; `K/schema/action-schema.md`; `K/docs/principles.md`; the mapping brief, §7 and §13; the A6a section of `W/STATUS.md`; `W/drafts/routing.md` and the held items of its mapping; `conversion/routing/drift.md`; `README.md`, `rows.md`, `mentions.md` and `sources.md` of this folder; `git diff 64424a6f 137ebaa3` for each of the 30 changed source files; `.openspec-kit/standards/harness-workspaces.md` in full at the base, and "Assess and clean integrated residue" and "Clean integrated local state" of the operations standard.
- **Result:** `drift.md` names all 30 changed files. 10 of the 34 rows are stale, and the register mention REG1 with them. A6a had marked all of them. 13 new statements are rows `SD1` to `SD13` in the Drift table of `rows.md`, with their Home and Locator still empty.
- **For step 2:** the drafts must give a home to `SD1` to `SD13`. `SD7` (waiting for an isolated review across several calls) bears on the waiting rule. `SD10` to `SD12` (today's inventory, release and report of leftover branches) are the baseline for the cleanup rule. `SD9` shows that `framework.md`'s `session-launch` still names an approval source, which the kit has retired.

### Step 2: drafts

- **Read:** design D5 again; the design review of 2026-11-15, Q4 and section 3; `K/framework.md`, the texts of `admission`, `branch-cleanup`, `integrate`, `model-roles`, `reviewer-dispatch`, `session-launch` and `worktree`, the preamble topics `blocked-route`, `context-rules` and `record-header`, and the profiles `planner` and `worker`; schema §4, §6, §6a, §6b and §7; `W/drafts/routing.md` (preamble `follow-ups`, `routing.follow-up-outcomes`, `routing.focus`, `session-label`, the adapter list) and the held items of its mapping; the routes, Context and Profile of every action in `W/drafts/review.md`, `execute.md` and `complete.md`, and Q7 in the execute mapping; the three improvement packets; the escalation rules and items 5 to 7 of the owner-configured-models roadmap; the B3 spike's report; `K/docs/infrastructure-requirements.md` §1, §2, §3.5, §3.6 and §4; Pi's installed documentation (Pi 1.5.2: `cli.md`, `sessions.md`, `session-format.md`, `sdk.md`, `json.md`, `rpc.md`, `rpc-commands.md`, `cli-integration.md`, `environment-variables.md`, and the session parts of `extensions.md`); `claude --version` (2.1.321) and `claude --help`.
- **Result:** `W/drafts/sessions.md` holds nine rules, one command and two adapter tables, each under a `# ` section heading:
  - `# Rules`: `sessions.planner` (point 1 of design D5's settled design), `sessions.route-kinds` (2), `sessions.owner-questions` (3), `sessions.launches` (4), `sessions.from-a-follow-up` (5), `sessions.waiting` (8), `sessions.orchestration` (9), `sessions.cleanup` (10) and `sessions.another-repository` (11);
  - `# Commands`: `session`, the session interface, with the operations `start`, `return`, `wait`, `read`, `find`, `label` and `close` (points 6 and 7);
  - `# Harness adapters`: the Pi table (22 lines, each with the file and heading in Pi's documentation, 5 of them proven in part by the B3 spike) and the Claude Code table (12 lines, all "not built", 4 of them with a gap).
- **Ids:** none of the ten new ids is the id of an item in `K/framework.md` or in `W/drafts/routing.md`, `review.md`, `execute.md` or `complete.md` (checked by listing every `## ` heading of those files).
- **Check:** the script's neutrality check reports no line. No rule or command names a harness.
- **For step 3:** the drafts cite held items by number, so the mapping must use them: H-S1 (schema §6a `same`), H-S2 (the session trailer), H-S9 and H-S10 (`branch-cleanup`), H-S12 (`reviewer-dispatch`), H-S14 (`drafts/execute.md`), H-S16 (`routing.follow-up-outcomes` › "Cleanup") and H-S18 (preamble `follow-ups`). The drafting choices that need a reason in the mapping: `sessions.planner` applies always; a planner session continues into a target that has none open; `change.execute` needs a profile other than `planner` once it runs fresh; `return` leaves a result in the records when it cannot deliver; the cleanup list is shown with the action's last owner stop when it has one.

### Step 3: mapping and held text

- **Result:** `W/drafts/sessions.mapping.md` holds:
  - each drafted item with the point of design D5 and the rows it carries;
  - the rows grouped by home;
  - 22 held items, H-S1 to H-S22, each with its exact target and the text A4b adopts. The nine lines of `mentions.md` that name Paseo or `session-launch` in adopted or drafted text are covered by H-S3, H-S4, H-S6, H-S7, H-S8, H-S9, H-S11, H-S19 and H-S20. In five of them the name `session-launch` survives: H-S3, H-S19 and H-S20 word for word, H-S6 with one sentence added, and H-S11 with its sentence reworded. Each says what the name then refers to;
  - six clause tables, for the Definition and the Effects of `session-launch`, `worktree` and `branch-cleanup`: 46 lines: 38 clauses as they stand, of which 22 are kept, 15 reworded and 1 retired, and 8 added sentences. The one retired clause is the Paseo workspace provision in `worktree`'s Effects;
  - the route table: 31 rows for the adopted actions (27 routes and the two default routes from each of two kinds of session), 22 for the drafted actions and 3 delegate steps;
  - the settlement of H-A6b-1 to H-A6b-8, H-L1, H-A4b-4 and design-review items 2, 7 and 8, each with a locator;
  - 12 drafting choices with their reasons, 4 departures, 14 lines of items held for A4b, C1, A1d, the runtime and the roadmap, and 5 inputs read and not taken.
- **No replacement text names a harness.** The clause tables quote the adopted clauses that name Paseo, as they stand.
- **For step 4:** the homes are fixed in "Rows by draft item". SD8 is the one retired row, SD12 and SD13 are held text, R2344 and R2352 are held text (`session-launch`), and the other 42 rows are drafted.

### Step 4: rows and mentions

- **Result:** every row of `rows.md` has a Home and a Locator: the 34 collected rows and `SD1` to `SD13`, 47 in all. 42 are `drafted`, 4 are `held-text` (R2344, R2352, SD12, SD13) and 1 is `retired` (SD8). None is `carried` or `after-cutover`.
- **Mentions:** every one of the 31 lines of `mentions.md` has a Disposition and a locator or reason. The 9 lines in adopted and drafted text are `replaced`, each with its `H-S<n>` item. The 22 lines in background documents are `background`, each with what the line describes and who owns a later edit. None is `kept`.
- **No other cell changed:** each changed line differs from the collected line only in its last two cells (checked against the previous commit, 47 lines of `rows.md` and 31 of `mentions.md`).
- **Check:** `collect-session-inputs.mjs --check` reports no failure for rows, mentions, neutrality, drift or scope.

### Step 5: owner sheet and status

- **Result:** `for-owner.md` has its four parts:
  - "How it works for you": eight scenarios, each starting with what the owner does, and none naming a rule;
  - "What you no longer do by hand": eight things, and seven things the design still asks of the owner;
  - "Questions for the owner": Q1 to Q6, each with a recommendation and where it is drafted, and the note on conflicts with the confirmed meaning (none found; four departures, two of them Q1 and Q2);
  - "Owner answers": empty.
- **Drafted as recommended:** all six questions. A yes to all changes nothing in the drafts.
- **Status:** `W/STATUS.md` has one new section, "Sessions, launches and cleanup drafted (2026-11, roadmap item A6b)", after the A6a section, with the sitting table and the state after S1. Nothing else in that file changed.

### Step 6: plain-language pass

Each target was read again in the order below, after the owner sheet and the STATUS section were written. Each passage was compared with a simpler wording, and the simpler one was kept only where it said the same thing.

- **Leaked notes:** one, in `sessions.waiting` › "Picking up a result": "The first is a convenience, and the work never depends on it" explained the design. It now reads as an instruction, "Never count on the first", and the reason is choice 8 of the mapping. No other design, planning or review note was found in rule, command or held text.
- **One paragraph split:** `sessions.launches` › "A session outside a route" held nine sentences on two subjects. Its last three sentences are now the paragraph "The new session's label". The locators of rows R274, R2324 and DR7 name both paragraphs.
- **No meaning changed,** so no question was added to `for-owner.md`.
- **Cross-references:** every `sessions.<rule>` › "paragraph" and command `session` › "paragraph" named in `rows.md`, `mentions.md`, the mapping, the drafts, the owner sheet and the STATUS section resolves to a paragraph of `drafts/sessions.md`, and every `H-S<n>` is between 1 and 22 (checked by script after the pass).

#### Rewrite coverage

| Target | Sitting | Simplified or kept | Passages changed | Reason when kept |
|---|---|---|---|---|
| Rule and command text of `drafts/sessions.md` (nine Statements; the Definition and Effects of `session`) | S1 | simplified | 18: 13 in the rules' Statements, 3 in the command's Definition, 1 table line, 1 paragraph split | |
| Held replacement text (`drafts/sessions.mapping.md`, H-S1 to H-S22) | S1 | simplified | 1: the release sentence of H-S9, with its line in the clause table | The other replacement text is unchanged. 22 of its clauses are adopted text kept word for word, which the clause tables require, and the new sentences were already short and held no note |
| Prose of `drafts/sessions.mapping.md` (the tables of ids and locators are not prose) | S1 | simplified | 4: the note on the note-only rows, the Why of H-S1, the Why of H-S22 and drafting choice 12 | |
| `conversion/sessions/for-owner.md` | S1 | simplified | 2: scenario 1 now says what a planner session is; departure D3 no longer cites a point number | |
| The A6b section of `W/STATUS.md` | S1 | kept | 0 | Each sentence states one fact with its file, its id or its count. Each rewrite that was tried either dropped one of those or was no shorter |
| Rule and command text of `drafts/sessions.md` that F1 changed (the Statements of `sessions.planner`, `sessions.planner-session`, `sessions.route-kinds`, `sessions.context` and `sessions.owner-questions`; the changed paragraphs of the six other rules; the Definition and Effects of `session`; the eight new adapter lines) | F1 | simplified | 3: one leaked note in `sessions.context` › "Changing the model partway" ("This rule does not settle which model runs which step"), now an instruction; one sentence of `sessions.route-kinds` › "Which session the work is handed to"; one explaining clause removed from `branch` | |
| Held replacement text that F1 changed or added (`drafts/sessions.mapping.md`: H-S1, H-S2, H-S4, H-S5, H-S13, H-S14, H-S17, H-S18, H-S19, H-S21, H-S22 and H-S23 to H-S30) | F1 | simplified | 1: the paragraph of `review.planning` in H-S30 (f) | The other replacement text is unchanged by the pass. Much of it is adopted text kept word for word, which the clause tables require, and the new sentences held no note |
| Prose of `drafts/sessions.mapping.md` that F1 changed (the opening, the notes on the rows, the Why of each changed held item, the notes with H-S29, the text around the route table, drafting choices 2, 4, 5 and 13 to 25, the departures, "Held for others", "Inputs read and not taken") | F1 | simplified | 1: a note on the marks, said twice, is now said once, above the clause tables | |
| `conversion/sessions/for-owner.md`, above "Owner answers" | F1 | simplified | 3: the opening names the two sessions in plain words, where it had "S1" and "F1"; the same in Q5; and the recommendation of N1 no longer claims a safeguard that the draft does not have | "Owner answers" is untouched, as the task requires |
| The A6b section of `W/STATUS.md`, from the sitting table's third line to "Next" | F1 | kept | 0 | Each sentence states one fact with its file, its id or its count, as S1's did |
| `conversion/sessions/audit.md`, part 10 (list of items) | S2 | kept | 0 | Written plain at the first draft, and read once more for plainness. Each item already says what is wrong, where, and what would fix it, with its locator; no shorter wording kept all three |
| `conversion/sessions/for-owner.md`, "Questions for the owner": the added question N2 | S2 | kept | 0 | One question added, written plain at the first draft. It explains the problem without file names, and puts the locators only on its "Where" line |
| Rule and command text of `drafts/sessions.md` that F2 changed (`sessions.route-kinds` › "Which session the work is handed to"; `sessions.launches` › "Who approves which launch", the sentence after the table; `sessions.waiting` › "When a short wait ends badly"; `sessions.cleanup` › "Removed without asking" and "Every removal is guarded"; command `session` › "What `start` checks first", "`close`" and the Effects; one new line of the Claude Code table) | F2 | simplified | 1: in "When a short wait ends badly", three sentences in an order that was hard to follow are now two | The other new sentences each state one instruction or one condition, and none holds a note. The reasons are in the Kit source fields and in the mapping |
| Held replacement text that F2 changed or added (`drafts/sessions.mapping.md`: H-S9, H-S10, and H-S29, items 5, 6 and 14 to 18) | F2 | kept | 0 | The changed sentences of H-S9 and H-S10 each state one condition. Item 5 is three short sentences. Items 6 and 14 to 18 are example text and one Notes sentence, in the words that items 6 and 9 to 13 already use for the first copy |
| Prose of `drafts/sessions.mapping.md` that F2 changed (the opening; three notes on the rows; "Items F2 changed"; the note with H-S24 (c) and H-S25 (c); the opening of H-S29; clauses 3 and 5 of the table for H-S9 and clause 5 of the table for H-S10; the list of kinds above the route table; drafting choices 2 and 25; two lines of "Held for others") | F2 | simplified | 3: one sentence of the note with H-S24 (c); the reason of clause 3 for H-S9; one sentence of the opening of H-S29 | |
| `conversion/sessions/for-owner.md`, above "Owner answers" (the opening; the A8 line of the table; the planner's reading of the seven reasons; "What was written"; scenarios 1, 3, 5 and 7; one line of "What you no longer do by hand"; one line added to N2) | F2 | kept | 0 | Each change is one or two short sentences in the sheet's own words, and names no rule or file. "Owner answers" is untouched, as the task requires |
| The A6b section of `W/STATUS.md` (the last two lines of the sitting table; "State after F2", with the new paragraph on the audit and its fixes) | F2 | kept | 0 | Each sentence states one fact with its item, its file or its count, as S1's and F1's did |
| Rule and command text of `drafts/sessions.md` that F3 changed (`sessions.planner-session` › "Where planner actions run", "A change's commands run in its worktree", "An idea has one too" and "How a session becomes one"; `sessions.launches` › "Where a session runs"; `sessions.from-a-follow-up` › "What the call does"; `sessions.waiting` › "Say what is running, and how far it is"; `sessions.cleanup` › "From where", "The sessions in a worktree that is removed" and "The target's own planner session"; command `session` › "No list of sessions", "`start`", "What `start` checks first", "`return`", "`find` with no target: the overview", "`label`" and "`close`") | F3 | kept | 0 | Each paragraph was written as an instruction, with one condition to a sentence, and was read again after the sheet was written. No shorter wording kept every condition. No leaked note was found: each reason is in the mapping's drafting choices 26 to 35, and each source is in a Kit source field |
| `drafts/sessions.md`, the opening paragraph, four Kit source fields and `# Harness adapters` (its opening; two new lines in the Pi table and two in the Claude Code table; "Paseo", with its marks, its two tables and "The two gaps, and the fallback") | F3 | simplified | 2: the opening paragraph and the Kit source field of command `session` no longer name Paseo, because the name belongs under `# Harness adapters` | The table lines are kept: each gives one command and one mark, and a shorter line would drop one of them |
| Held replacement text that F3 changed (`drafts/sessions.mapping.md`: H-S4, sentence 6; H-S7, sentences 2 and 3) | F3 | kept | 0 | H-S4 changes one phrase, and H-S7 changes three words and adds one sentence. Every other word is adopted text kept as it stands |
| Prose of `drafts/sessions.mapping.md` that F3 changed (the opening; five lines of "Draft items"; the note on SD8; "Items F3 changed"; the note above the held items; the Why of H-S4; the opening of "Clause tables", and 22 lines of its tables; one line of the settlement; drafting choices 26 to 35; departure D7; four lines of "Held for others"; "Held note for the roadmap"; one line of the inputs not taken) | F3 | simplified | 2: the opening of "Clause tables" now says which marks a clause that was placed again carries; clause 1 of the table for H-S10 says who dropped the word "plain-Git", where it had "goes with it" | |
| `conversion/sessions/rows.md` (the locators of SD8 and R2359) and `conversion/sessions/mentions.md` (six reasons) | F3 | kept | 0 | Each locator names one place, and each reason adds one sentence that names where the Paseo part is now carried |
| `conversion/sessions/for-owner.md`, above "Owner answers" (the opening; "What changed after the audit", which is new; two lines of "Resume, branch or fresh"; scenarios 1, 4, 5 and 7; three lines of "What you no longer do by hand"; "Questions for the owner", with N1 and N2 moved to the answered questions; the conflicts and the departures) | F3 | simplified | 3: "the runtime" and "an adapter" are explained at the top; the reading of the condition names its one limit, an idea's helpers; "The difference from today" says that the planner sessions are told apart by their names | |
| The A6b section of `W/STATUS.md` (two lines added to the sitting table; "State after F3", with a new paragraph on the owner's answers after the audit, and the paragraphs on the drafts, the held text, the clauses, the rows, the departures, the audit and what is open) | F3 | kept | 0 | Each sentence states one fact with its file, its id or its count, as the earlier sittings' did |
| Rule text of `drafts/sessions.md` that F4 changed (`sessions.cleanup` › "From where", its last two sentences, and "Report", its last sentence) | F4 | simplified | 2: in "From where", the new sentence no longer begins "Run from the primary checkout" and no longer says "itself", because the paragraph's first sentence already says from where the cleanup runs; in "Report", the new sentence is shorter | |
| `drafts/sessions.md`, the opening paragraph (one sentence added) and the Kit source field of `sessions.cleanup` (three sentences added) | F4 | kept | 0 | Each sentence states one fact with its source or its place. Each shorter wording that was tried dropped one of them |
| Held replacement text that F4 changed (`drafts/sessions.mapping.md`: H-S10, sentence 2) | F4 | kept | 0 | One sentence. It gives the two conditions in the owner's words, "clean and on the default branch", and the means in the adopted clause's word, a fast-forward. "Run from the primary checkout" is needed here, because the Effects cover both callers. As two sentences it read no more easily, and the clause table cites it as one. Every other word of H-S10 is as it was |
| Prose of `drafts/sessions.mapping.md` that F4 changed (the opening; the short names; one sentence below "Draft items"; "Items F4 changed"; one sentence above the held items; the opening of "Clause tables"; clause 2 of the table for H-S10, and the sentence numbers of clauses 3, 4, 6 and 7; the last paragraph of departure D7; three rows of "Held for others"; "The route" in the held note for the roadmap; "Sessions that share the primary checkout: the two cases") | F4 | simplified | 1: in the two cases, "No removal is made of anything that" became "The cleanup removes nothing that" | The other new sentences each give one fact with its place, or one question that is left to decide. Clause 2 keeps its three parts, before, after and why, because the task asks for all three in the table |
| `conversion/sessions/for-owner.md`, above "Owner answers" (the opening; "Three things are for you", and the line after it; "One consequence to know"; "One reading by the planner, and one that you confirmed"; "What changed after the review of the delivery", which is new; two sentences in scenario 7; two lines of "What you no longer do by hand"; "What the design still asks of you"; under "Questions for the owner", "Open" and "Answered after the review of the delivery"; the conflict with the confirmed meaning, and the sentences on the roadmaps) | F4 | simplified | 3: "One consequence to know" names the two conditions one after the other, where one sentence held both with an explanation inside it; point C of the new part is one sentence with a pointer, where it repeated "One consequence to know"; the line on the kept folder says who removes it | Under "Owner answers", message 12 is appended, and messages 1 to 11 are untouched, as the task requires |
| The A6b section of `W/STATUS.md` (the "Next." line) | F4 | kept | 0 | Each sentence states one fact with its place, as the earlier sittings' did. The three older statements are a list, so that each can be found |

### Step 7: check and hand off

`node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`, run from the worktree root after the plain-language commit, exited 0 with this output:

```json
{
  "mergeBase": "137ebaa38e99b4caf87b705976ca4f1d8f2d5a80",
  "checked": {
    "rows": 34,
    "mentions": 31,
    "changedSources": 30,
    "changedPaths": 24
  },
  "failures": {
    "rows": [],
    "mentions": [],
    "neutral": [],
    "drift": [],
    "scope": []
  }
}
```

It was run again after this section was written, with the same result except `changedPaths`.

*Note added by F4, 2026-11-16: the sentence above is wrong. The two runs gave the same output, `changedPaths` included (the change's `evidence.md`, section 2.2). S1's record is left as it was written.*

**Done-when, point by point:**

- `--check` exits 0.
- No Home, Locator, Disposition or reason is empty: 47 rows and 31 mentions are filled.
- Every locator resolves to an item and paragraph of `drafts/sessions.md`, to an `H-S<n>` item of the mapping, or, for SD8, to the reason and the owner direction.
- Every point of design D5's settled design is drafted: points 1 to 5 and 8 to 11 as the nine rules, in that order, and points 6 and 7 as the command `session`.
- "Rewrite coverage" has a row for each of the five targets.
- `git diff --name-only 4aa65c577..HEAD` lists eight files, all permitted: `W/STATUS.md`, `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`, and `drift.md`, `for-owner.md`, `mentions.md`, `progress.md` and `rows.md` of this folder.

### Handoff note (S1)

**State.** S1 is complete in seven commits on `change/design-planner-session-and-launches`, `S1 drift` to `S1 done`. The worktree is clean. Nothing was built, launched, pushed or published, and no other session was started, messaged or stopped. `C/tasks.md` and `C/evidence.md` were not touched.

**What the orchestrator has.**

- `W/drafts/sessions.md`: nine rules, the command `session`, and the adapter tables.
- `W/drafts/sessions.mapping.md`: the held items H-S1 to H-S22, six clause tables, the route table, the settlements, twelve drafting choices, four departures and the items held for others.
- `rows.md` and `mentions.md`, filled; `drift.md`; `for-owner.md`; this file.
- One new section in `W/STATUS.md`. Its sitting table says S1 is done in seven commits.

**For the owner's early read (design D6).** `for-owner.md` is ready. It has six questions, Q1 to Q6, and each is drafted as recommended. Two are departures from the roadmap's words: Q1 (an `executor` profile, held item H-S21) and Q2 (a return that waits in the records when the planner session cannot take it). An answer other than the recommendation changes these texts:

| Question | Text that changes |
|---|---|
| Q1 | H-S21; `sessions.route-kinds` › "How the kind is settled" and "A fresh planner"; the "(Q7)" lines of the route table |
| Q2 | `sessions.route-kinds` › "Return to the planner session"; command `session` › "`return`"; `sessions.waiting` › "Picking up a result"; H-S5 |
| Q3 | `sessions.cleanup` › "When the list is shown" and "A later answer"; H-S9, first sentence; H-S16 (b) |
| Q4 | `sessions.planner` › "Never two"; `sessions.from-a-follow-up` › "If the destination already has a planner session"; H-S22 (b) |
| Q5 | the Applies field of `sessions.planner`, and where its three always-needed paragraphs go |
| Q6 | H-S14 (a) |

**For S2 (audit and paper replays).**

- The route table has one line for each route as extracted from the files (27 adopted, 22 drafted) and four lines for the two default routes. The lines marked "(Q7)" assume that A4b has applied the owner's Q7 answer. Until then `change.execute` runs in the planner session, and those routes are "here".
- The replays that need care:
  - **The executor's question.** It rests on schema §4 as adopted: `review.dispose` routes the blocker to the earliest action whose stop can ask. The drafts add only the quoting and the naming of the session.
  - **This session's own start from a follow-up.** `--from-follow-up` puts the follow-up's text in the packet, because the file may be uncommitted.
  - **A6a's 14 sittings.** Each sitting is a session outside a route, started under an approved orchestration, and each is a long session for the waiting rule.
  - **The 2026-11-16 roadmap publication.** Today's action set has one integrating route, `change.complete`'s. Whether the `ideas` branch is integrated or only published is A1d's.
- Things S1 could not prove, all listed in the mapping under "Held for others": every line of the Pi table marked "documented, not proven here"; delivery of a return into a session the owner has open; the final name of the session trailer.

**Limits of this sitting.**

- The Pi table was written from Pi 1.5.2's installed documentation and the B3 report. No Pi command was run.
- The Claude Code table was written from `claude --help` (2.1.321) only. Its four gaps mean "not shown by `--help`", not "impossible".
- The 30 changed sources were read as diffs between `64424a6f` and `137ebaa3`. `harness-workspaces.md` was read in full at the base. The other changed sources were not read in full.

## Sitting F1 (the owner's answers and corrections; Claude Fable 5.2, high; 2026-11-16)

Started at `9812654d`, on `change/design-planner-session-and-launches`, with a clean worktree and none of F1's commits present. F1 applies design D5, "Owner corrections at the early read": C1, C2, C3 and Q1, and the text changes A3, A8, A10 and A11.

| Step | State | Commit |
|---|---|---|
| 1. Rules and the interface | done | `F1 rules` |
| 2. Held text and the mapping | done | `F1 held text` |
| 3. The owner's sheet, the pass and the check | done | `F1 owner answers` |

### Step 1: rules and the interface

- **Read:** the confirmed meaning and the proposal's "Correction to the confirmed meaning"; design D5 in full, D6, D7 and D8; `plan-review.md`, "Execute escalation: owner's read (design D6)", with the owner's three messages and the sorting A1 to A12; this file and S1's handoff note; `for-owner.md`, `drafts/sessions.md` and `drafts/sessions.mapping.md` in full; schema §1, §2, §3 (delegate), §4, §6, §6a, §6b and §7; `drafts/execute.md` (`change.execute`) and Q7 in its mapping; in `openspec-kit2/framework.md`: `change.propose`, `review.planning`, `owner.authority`, `owner.requests`, `owner.continue-or-stop`, the preamble topics `blocked-route`, `context-rules`, `record-header` and `open-items`, the `change-ledger` item and the profiles; `review.planning` and `review.dispose` in `drafts/review.md`; `.openspec-kit/standards/planning-and-exploration.md`, "Add requirements for protected planning meaning", and `.agents/skills/osgk-plan-review/SKILL.md`, "Stop and return"; Pi's installed documentation (`pi --version`: 1.5.2; `cli.md` › "Sessions", "Models", "Invocation and output"; `sessions.md` › "Continue or switch sessions", "Choose how to branch"; `rpc-commands.md` › "prompt", "follow_up", "set_model", "fork", "clone"; the fork and clone lines of `session-format.md`, `sdk.md` and `extensions.md`); `claude --version` (2.1.321) and `claude --help`.
- **Result:** `drafts/sessions.md` now holds eleven rules, the command `session` with nine operations, and the two adapter tables.
  - **C1.** `sessions.owner-questions` is rewritten: a worker never asks the owner and writes its exact question into the records; the planner settles the question itself when it may; a question that needs the owner's authority goes to the owner, in the planner's own words, with the core issue and the facts unchanged; the owner's exact answer is recorded; the planner may brief the worker.
  - **C2.** The new rule `sessions.context` ("Resume, branch or fresh") carries items 1 to 11. The second route kind of `sessions.route-kinds` is "hand the work to another session, which returns to its caller", and "When a session has finished" no longer has a session close itself after its return. `sessions.owner-questions`, `sessions.launches`, `sessions.from-a-follow-up`, `sessions.orchestration` and `sessions.another-repository` each say what the context rule means for them.
  - **The interface.** Command `session` gains `branch` and `send`, each with what it takes and returns. `start` gains the overlap check (A8) and `--unit`. The Pi table has five new lines and the Claude Code table three.
  - **Q1.** `sessions.launches` › "The model" begins with the sentence that a profile never fixes a model.
  - **C3.** The second row of the launch table is now "The approved meaning of a change, once its plan has passed review; or, after "plan only", the owner's word to start the plan", and the paragraph "Execution follows the approval of the meaning" follows the table.
  - **A3.** `sessions.waiting` › "Say what is running, and how far it is", and `sessions.planner` › "At each owner message".
  - **A8.** `sessions.launches` › "No second session for the same work", and command `session` › "What `start` checks first".
  - **A10.** `sessions.planner` › "Never two"; `sessions.planner-session` › "Taking over or replacing"; `sessions.route-kinds` › "A new planner session" and "When a session has finished"; `sessions.cleanup` › "Removed without asking"; command `session` › "`close`".
  - **A11.** `sessions.planner` stays always-on with four paragraphs: "One session", "Never two", "At each owner message" and "No state line". The other paragraphs are the new rule `sessions.planner-session`, which is pasted.
- **Ids:** the two new ids, `sessions.context` and `sessions.planner-session`, are not ids of `openspec-kit2/framework.md` or of `drafts/routing.md`, `review.md`, `execute.md` or `complete.md` (checked against every `## ` heading of those files). The nearest are the preamble topic `context-rules` and the command `session-label`.
- **Check:** the script's `--check` reports no failure after this step. No rule or command names a harness.
- **For step 2:** the drafts cite two held items that do not exist yet: H-S30 (each action's considerations for `sessions.context`) and the extended H-S1 and H-S2 (schema §6a and the one-line record in the route's commit). These held texts quote a rule that changed and must change with it: H-S4 and H-S5 (`session-launch`), H-S13 (`blocked-route`), H-S14 (b), H-S17, H-S18 (a), H-S19 and H-S21. These locators of `rows.md` moved to `sessions.planner-session`: R2311b, R2376b, R982, R985, DR6 and DR8.

### Step 2: held text and the mapping

- **Read again for this step:** the passages of C3 in `openspec-kit2/framework.md` and `drafts/review.md`, clause by clause; `openspec-kit2/templates/change-ledger/review.md` and the example files under `openspec-kit2/templates/examples/` that show an execution approval; `drafts/routing.md`, `routing.entry-action`; the rows of `drafts/review.mapping.md` for `execute-now-or-hold` and `rework`; `drafts/execute.mapping.md`, H-R1 and Q7.
- **Result:** `drafts/sessions.mapping.md` now holds 30 held items and 12 clause tables.
  - **C3.** H-S23 (`change.propose`, step 5, and the origin entry's line), H-S24 (`review.planning` in `openspec-kit2/framework.md`: the Purpose sentence, step 8 and its two routes), H-S25 (the same as drafted in `drafts/review.md`, where the acceptance preview stays), H-S26 (`owner.continue-or-stop`: "Permission to act is not permission to continue", with the Intent and the Kit source) and H-S27 (`owner.requests`: "One request for a spanning correction"). Each has its clause table. The sixth passage, the launch table's row, was edited in the draft at step 1.
  - **C3, the search (item 5).** It read `openspec-kit2/framework.md`, the schema, `openspec-kit2/templates/` and every file of `W/drafts/` for seven word patterns. It found one more rule, `owner.authority` (H-S28, with its clause table), and thirteen smaller passages, which are the thirteen lines of H-S29: three in the schema, the `change-ledger` item's sentence on `execution-approved` (in three files), one sentence of `drafts/routing.md`, one of `review.dispose` in `drafts/review.md`, two cells of `drafts/review.mapping.md` and five groups of lines in the example files. Nine passages stand, each listed in H-S29 with its reason. Four conditions are kept in every replacement: the effects stay inside the approved envelope, "plan only" holds the plan, a meaning correction goes back to the owner, and the acceptance preview stays.
  - **C2.** H-S30 gives the "Session context." paragraph of each of the thirteen actions that a route or a delegate step leads to. The route table has a new last column with each route's default and its reason, and its second kind is now "another session". A new table, "Actions that face the context choice", lists the thirteen actions with their incoming routes, and the five rules of the draft that carry their own considerations. H-S1 now also holds what the rule needs in schema §6a: the reworded `fork`, a unit handed back, and the paragraph "The field is the default, and the route settles the session". H-S2 adds the trailer `Osgk-Context` for the one-line record.
  - **Q1.** H-S21: the executor profile's Model field carries the sentences that a profile never fixes a model. Its Context is now `same`, with the reason in the item.
  - **Held items brought into line with step 1:** H-S4 and H-S5 with their two clause tables (`session-launch` now settles the session and calls `send` and `branch`), H-S13 and H-S14 (b) (no quotation), H-S17, H-S18 (a), H-S19 and H-S22 (a).
  - **Departures.** D1 and D2 are marked as answered by the owner. D5 (a branch is designed now) and D6 (the held text of C3 lies outside the roadmap's A6b item) are new.
  - **Held for others.** The owner's future idea (A4) is there in the owner's words, with "Not designed here", and so is the owner's example of a different model for each planning step. Two lines are new, one for A4b and one for the runtime, and one more is for the plan's marks, which is question N1 for the owner.
  - **Draft items and rows.** "Draft items" has a row for each of the two new rules and a last column with the owner's point. "Items F1 drafted" lists each drafted and held item of F1 with the owner's point it carries. Thirteen drafting choices are new (13 to 25).
- **Rows and mentions.** Eight locators of `rows.md` changed, and no other cell (checked line by line against the previous commit): R2311b, R2376b, R982, R985, DR6 and DR8 now name `sessions.planner-session`; R274 and DR2 name `send` beside `return`. No home changed. `mentions.md` is unchanged: every held item and clause number that it cites is the same.
- **Check:** the script's `--check` reports no failure after this step. Every table of the mapping, the draft and `rows.md` has the same number of cells in each line (checked by script).
- **For step 3:** the owner's sheet needs a new question, N1 (the plan's marks for each task's context and executor level, after C3). The handoff note must name two things for the audit: drafting choice 22 (progress is read from the task ledger in the worktree, where design D5 says "committed"), and choice 14 (`change.execute` is `same` with the profile `executor`).

### Step 3: the owner's sheet, the pass and the check

- **The owner's sheet.** `for-owner.md` is brought up to date above "Owner answers", which is unchanged byte for byte (compared with the previous commit).
  - A new first part, "What changed after your read": a table with each of the owner's points, A1 to A12, and what was done; then "Questions", "Resume, branch or fresh", "Execution" and "The executor's profile". The planner's two readings are set out there, each under its own lead and each called a reading: when the planner may answer a question itself, and what counts as a technical constraint or an issue.
  - "How it works for you" still has eight scenarios. Scenarios 1, 2, 4 and 5 are rewritten, and 3, 6, 7 and 8 each gain a sentence. No position from before the answers remains as current: the quotation, "the worker that asked does not resume", "you approve the execution" and "continue here" as a take-over are gone.
  - "Questions for the owner" has one open question, N1, with a recommendation, and Q1 to Q6 marked as answered, each with the owner's answer and what was done. The six departures are listed with the owner's word on each.
- **The STATUS section.** The sitting table marks the owner's read and F1 as done, and "State after S1" is now "State after F1". Nothing outside the A6b section changed.
- **The plain-language pass.** Every passage that F1 changed was read again after the sheet and the STATUS section were written: the rule and command text, the held text, the mapping's prose, the sheet and the STATUS section. Five rows are added to "Rewrite coverage" above, with F1 as the sitting. One leaked note was found in rule text and made an instruction. No meaning changed in the pass.
- **Cross-references.** Every `sessions.<rule>` › "paragraph" and every command `session` › "paragraph" named in the draft, the mapping, `rows.md`, `mentions.md`, the sheet, the STATUS section and F1's part of this file resolves to a paragraph of `drafts/sessions.md`, and every `H-S<n>` is between 1 and 30 (checked by script). The check found one stale reference, in `sessions.from-a-follow-up` › "Found later", which now names `sessions.planner-session`.
- **Check.** `node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`, run from the worktree root on the final text before the commit, exited 0 with this output:

```json
{
  "mergeBase": "137ebaa38e99b4caf87b705976ca4f1d8f2d5a80",
  "checked": {
    "rows": 34,
    "mentions": 31,
    "changedSources": 30,
    "changedPaths": 25
  },
  "failures": {
    "rows": [],
    "mentions": [],
    "neutral": [],
    "drift": [],
    "scope": []
  }
}
```

**Done-when, point by point:**

- Every item of design D5, "Owner corrections at the early read", is drafted: C1 (items 1 to 6), C2 (items 1 to 11), C3 (items 1 to 5), Q1, A3, A8, A10 and A11. None is left unapplied.
- Every passage of C3, item 4, has a held item with a clause table: H-S23, H-S24, H-S25, H-S26 and H-S27. The sixth, the launch table's row, is edited in the draft. The search of item 5 gave H-S28, with a clause table, and H-S29.
- Every action that faces the context choice has its considerations: the thirteen actions in H-S30, and five rules of the draft.
- `--check` exits 0.
- `git diff --name-only 9812654d` lists six files, all permitted: `W/STATUS.md`, `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`, and `for-owner.md`, `progress.md` and `rows.md` of this folder. `mentions.md` and `drift.md` did not need a change.

### Handoff note (F1)

**State.** F1 is complete in three commits on `change/design-planner-session-and-launches`: `F1 rules`, `F1 held text` and `F1 owner answers`. Nothing was built, launched, pushed or published, and no other session was started, messaged or stopped. `C/tasks.md` and `C/evidence.md` were not touched. No commit was amended.

**The owner's points, and where each was applied.**

| Point | Applied in |
|---|---|
| A1 (C1): questions in the planner's words; the planner may settle a question itself | `sessions.owner-questions`, rewritten (items 1 to 6); H-S13; H-S14 (b); the sheet, "Questions" and scenario 2 |
| A2 (C2): one rule for the session context | `sessions.context` (items 1 to 7, 9 and 11); `sessions.route-kinds` (item 8); command `session` › "`branch`" and "`send`", with five Pi lines and three Claude Code lines (items 10 and 11); H-S1, H-S2, H-S4, H-S5 and H-S30 (item 6); the route table's last column and "Actions that face the context choice"; departure D5 |
| A3: status of a long execution | `sessions.waiting` › "Say what is running, and how far it is"; `sessions.planner` › "At each owner message"; scenario 5 |
| A4: the future idea | Not designed, as D5 says. The mapping, "Held for others", in the owner's words |
| A5 (C3): execution follows the approval of the meaning | `sessions.launches` › "Who approves which launch" (second row) and "Execution follows the approval of the meaning"; H-S23 to H-S29, with six clause tables; departure D6; scenario 5 |
| A6 (Q1): the executor's profile; a profile never fixes a model | `sessions.launches` › "The model"; H-S21; the sheet, "The executor's profile" |
| A7 (Q2 agreed) | No change. Departure D1 is marked as answered |
| A8: no overlapping sessions | `sessions.launches` › "No second session for the same work"; command `session` › "What `start` checks first" and `--unit`; "`branch`" |
| A9 (Q3 agreed) | No change |
| A10: closing other sessions | `sessions.planner` › "Never two"; `sessions.planner-session` › "Taking over or replacing"; `sessions.route-kinds` › "A new planner session" and "When a session has finished"; `sessions.context` › "A branch carries the work on"; `sessions.cleanup` › "Removed without asking"; command `session` › "`close`" |
| A11: the always-on rule | `sessions.planner` (always-on, four paragraphs) and `sessions.planner-session` (pasted); drafting choice 4 |
| A12 (Q6, D3 and D4 agreed) | No change. H-S14 records the owner's "fine" |

**No point is left unapplied.**

**Conflicts with the confirmed meaning as corrected.** None was found. Five drafting decisions are named here because the audit should judge them:

1. **A3 says "committed".** Design D5 has the planner report "what the executor has committed". Under schema §1 an action commits only at its route, so a running executor has committed nothing of its present run. The draft reports what the executor has recorded: the ticks of the task ledger as `plan.progress` reads them in the worktree, and its last commit (drafting choice 22).
2. **`change.execute` is `same` with the profile `executor`.** S1 held `Context: fresh`. C2, item 2, resumes an executor that gets work back, and `fresh` would forbid that (H-S21; drafting choice 14). It changes the last clause of the owner's Q7 answer, point 1, and the sheet tells the owner so ("One consequence").
3. **`send` reaches an existing session.** Today's kit, and rows R274, R2324 and DR2, allow a send to an existing session only as the return to the planner. C2, item 10, adds `send` to a session that its caller started (the mapping, "Notes on the rows").
4. **Step 8 also holds for an unmet recorded dependency.** The step no longer asks, so it must name every case of hold. Today's kit and the draft's own Notes name this one (the clause tables for H-S24 and H-S25, "added").
5. **One new owner question, N1.** The owner's Q7 answer of 2026-11-09 has the "execution approval" cover the plan's marks for each task. After C3 the draft reads them as covered by the approval of the meaning. The sheet asks the owner, with that reading as the recommendation.

**For S2 (audit and paper replays).**

- **Replay (a).** `sessions.owner-questions` › "Settle it yourself when you may" is the rule for A6a's escalation E1, and "What goes to the owner" and "Bring it in your own words" for E2. "After the answer", with H-S30 (g), settles whether the executor resumes.
- **Replay (b).** `sessions.context` › "Two contexts are fixed", and H-S30 (j).
- **Replay (c).** `sessions.from-a-follow-up` › "Fresh, or a branch". Today's continuation planner read the source session's conversation; the rule chooses fresh from the follow-up's note, and a branch only when the conversation itself is needed.
- **Replay (f).** H-S23, H-S24, H-S25 and H-S29, item 5 (the owner's word that starts a plan held as "plan only").
- **Replay (g).** The route table's last column, and H-S30.
- **The search of C3, item 5.** H-S29 names the files and the seven word patterns. The example files under `openspec-kit2/templates/examples/` are in it; the background documents of `openspec-kit2/docs/` are listed and not redrafted.
- **Sentence numbers in the clause tables for H-S4, H-S24 and H-S25** count the sentences of the replacement text as held.

**Limits of this sitting.**

- The eight new adapter lines were written from Pi 1.5.2's installed documentation and from `claude --help` (2.1.321). `pi --version` and `claude --version` were the only harness commands run. No session was resumed or branched.
- `cli.md` does not show `--fork` and `--model` together. It lists what `--fork` cannot be combined with, and `--model` is not among them. The Pi line says so.
- The other drafts and `openspec-kit2/` were read and not edited. Each change that one of them needs is a held item.


## Sitting S2 (audit; Claude Opus 5.5, high; 2026-11-16)

### Handoff note (S2)

- **Done.** `conversion/sessions/audit.md`, parts 1 to 10, with the `--check` output word for word. `--check` was run once and exited 0, with every failure list empty. Nothing was fixed. `C/tasks.md` and `C/evidence.md` were not touched.
- **Result.** 12 items: 4 material (SA-1 to SA-4) and 8 minor. Under design D8 the list is not empty, so F2 runs.
- **Material items.** SA-1: the drafted templates in `W/drafts/templates/` still ask for a separate execution approval, with no held item. SA-2: H-S10 deletes the remote branch on the local-only route. SA-3: H-S9 keeps the change's own branch, against decision 2. SA-4: where the change's planner session works once the worktree exists.
- **For the owner.** One question added to `for-owner.md`: N2, for SA-4, with a recommendation. The sheet's opening still says "One new question, N1"; this sitting could append only under "Questions for the owner", so the fix sitting should update the opening.
- **Limits.** Read-only commands only. The listing commands of replay (e) were `git branch -a --merged main`, `git branch -a --no-merged main`, `git worktree list` and `paseo ls --all --json`, and `pi --version` and `claude --version` were run. No session was started, sent to or closed. Sessions outside this repository are given only as a count (34).

## Sitting F2 (the audit's list; Claude Fable 5.2, high; 2026-11-16)

Started at `73baa882`, on `change/design-planner-session-and-launches`, with a clean worktree and no `F2 fixes` commit present. F2 fixes the items of the audit's part 10 (`audit.md`), under design D8. The audit does not run again.

| Step | State | Commit |
|---|---|---|
| 1. Each item checked against the text and its sources, and fixed or not | done | `F2 fixes` |
| 2. Passages read again; "Rewrite coverage" | done | `F2 fixes` |
| 3. The owner's sheet and the STATUS section | done | `F2 fixes` |
| 4. Check, this section and the handoff note | done | `F2 fixes` |

- **Read:** the confirmed meaning in full; design D5 to D8; `audit.md` in full; this file, with the handoff notes of S1, F1 and S2; `for-owner.md`; `drafts/sessions.md` and `drafts/sessions.mapping.md` in full; `rows.md` (the rows the items name), `mentions.md` and `drift.md` (SD7 and SD8); the check's script.
- **Sources read for the items:**
  - SA-1: every file of `W/drafts/templates/` and of `openspec-kit2/templates/`, searched for the word patterns of H-S29 and compared copy against copy; `W/drafts/review.md`, `review.planning` and `review.dispose`; `W/drafts/review.mapping.md`, "Drafted templates".
  - SA-2 and SA-3: `openspec-kit2/framework.md`, `branch-cleanup`; `.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`; ledger rows complete R90b and frame R515; `.agents/skills/osgk-roadmap-develop/SKILL.md` (the release file); the confirmed meaning, decision 2.
  - SA-4: `openspec-kit2/framework.md`, `change.propose` (step `write-meaning`) and `worktree`.
  - SA-5: `openspec-kit2/framework.md`, preamble `record-header` and the `change-ledger` item; `W/drafts/routing.md`, `routing.entry-action`; `W/drafts/review.md`, `review.planning`, step `read-plan`.
  - SA-6: `openspec/specs/governed-work/spec.md` ("Non-change launches need an explicit owner request or offer yes"); `.openspec-kit/standards/harness-workspaces.md#Who approves which launch`.
  - SA-7: the same spec, scenario "origin/HEAD is unset".
  - SA-8: `.openspec-kit/standards/review-and-response.md#Freeze a contained packet`; `.openspec-kit/lib/session-handoff/review.mjs`.
  - SA-9: `claude --version` (2.1.321), `claude --help` and `claude logs --help`.

### The result for each item of the audit's list

| # | Weight | Result | Where, or why |
|---|---|---|---|
| SA-1 | material | fixed | `drafts/sessions.mapping.md`, H-S29: items 14 to 18 give replacement text for every passage that the audit names in `W/drafts/templates/`. Item 18 gives `review-disposition.md` its own wording. The table of passages that stand now names the drafted copy of `change-ledger/review.md` too. One passage more was found while the item was checked: the Notes sentence of `review.dispose`, "Rework needs the recorded execution approval of the plan it corrects" (`W/drafts/review.md:285`). The audit read it as covered by item 6, which quoted only the step's sentence. It is now the second passage of item 6 |
| SA-2 | material | fixed | H-S10, sentence 1, and clause 5 of its table: the remote copy is deleted "except on `change.complete`'s local-only route, which makes no remote query and changes nothing remote". `drafts/sessions.md`, `sessions.cleanup` › "Every removal is guarded" says the same, and that the remote copy is reported as kept |
| SA-3 | material | fixed | H-S9, sentences 4 and 6, and clauses 3 and 5 of its table: the operation's own release covers the integrated branch and that branch's worktree, whichever session created them, and a branch or worktree that neither release covers is preserved. `sessions.cleanup` › "Removed without asking" no longer says "what it created itself". Two wordings differ from the audit's proposal. "The integrated branch" stands where it has "the integrated change's branch", because the rule holds for every integrating route. "That neither release covers" stands where it keeps "did not create", because a change's branch is itself made by another session, the executor's |
| SA-4 | material | **sent to `for-owner.md`: not fixed** | The audit is right: the drafts do not say where a change's planner session works once the change's worktree exists, or from where the last cleanup runs. Both ways to settle it change how the owner works. One leaves the owner's session in the main checkout. The other starts a second session at every change, and so needs the owner's yes each time, or an exception to the owner's rule on closing planner sessions. That is the owner's choice, and it is not one of the points that D5 leaves to drafting. It is question N2 on the sheet, which S2 wrote with a recommendation. F2 checked N2 against the drafts as they now stand, added a line that says it is not fixed, and put it in the sheet's opening. The mapping records it under "Held for others", with the texts that follow the answer |
| SA-5 | minor | fixed, in another place than the audit proposed | H-S29, item 5, now says three things: the owner's word enters `review.planning` again; the review entry that it commits records the owner's words as its authority; and an unchanged plan is not reviewed again. H-S24 (c), H-S25 (c) and drafting choice 25 explain it. The audit proposed to record the word on the origin entry, beside "plan only". The change ledger is append-only and its entries are never edited (`openspec-kit2/framework.md`, `change-ledger`), so the word cannot be added there. The review entry's authority line is the record that the adopted text already gives (preamble `record-header`) |
| SA-6 | minor | fixed | `sessions.launches` › "Who approves which launch", one sentence after the table: entering an action or approving a route never covers a session outside any route. The locators of R2311h and R2362 in `rows.md` name it. The audit's own words for the row, "for the same target", were not used: some routes rightly cross targets, from an idea to its change and back |
| SA-7 | minor | fixed | The recovery is now carried as a sentence: command `session` › "What `start` checks first", its last paragraph, with one sentence in the Effects, because the recovery writes a local Git reference. SD8's locator in `rows.md` and the note in the mapping name it. SD8's Home stays `retired`, for its two sentences on Paseo's records |
| SA-8 | minor | fixed | `sessions.waiting` › "When a short wait ends badly": the caller closes a session whose wait ended badly or was given up. Command `session` › "`close`" allows it: its first condition, and a second exception to "does not close a running session". The helper's private state and diff are an adapter's own, held for the runtime (mapping, "Held for others"). SD7's locator in `rows.md` names all three |
| SA-9 | minor | fixed | `drafts/sessions.md`, the Claude Code table: one line for `wait`, "See that a session has stalled", marked "Not built; gap". The table now has 16 lines |
| SA-10 | minor | fixed | `sessions.route-kinds` › "Which session the work is handed to": a reset of a planner action's context is the third kind, with a new planner session, and no longer follows the second. The mapping's route table says "a new planner session" in six rows, and its list of kinds explains it. The audit names eleven rows. Only six have the effectively-new case (the rows for `idea.propose-sequence` › sequence written and single change, and for `review.dispose` › revise objective and revise meaning, as adopted and as drafted). Four of the other five say "here, or planner". The fifth says "another session" for `change.execute`, which does return to its caller. Those five stand |
| SA-11 | minor | fixed | `for-owner.md`, scenario 1: the label example reads `change add-export · review.planning · planner` |
| SA-12 | minor | fixed | `for-owner.md`: "profile" in the A8 line of the table and in "What you no longer do by hand", and in a third place that the audit did not name, the first of the seven reasons ("another profile or other permissions") |

**One material item is not fixed: SA-4.** It waits for the owner's answer to N2. The other three material items, SA-1 to SA-3, are fixed. All eight minor items are fixed. No item was found wrong.

### Check

`node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`, run from the worktree root on the final text before the commit, exited 0 with this output:

```json
{
  "mergeBase": "137ebaa38e99b4caf87b705976ca4f1d8f2d5a80",
  "checked": {
    "rows": 34,
    "mentions": 31,
    "changedSources": 30,
    "changedPaths": 27
  },
  "failures": {
    "rows": [],
    "mentions": [],
    "neutral": [],
    "drift": [],
    "scope": []
  }
}
```

Three more checks, by script:

- Every `sessions.<rule>` › "paragraph" and every command `session` › "paragraph" that F2 wrote resolves to a paragraph of `drafts/sessions.md`, and every `H-S<n>` is between 1 and 30.
- Every table of the draft, the mapping, `rows.md`, the sheet and this file has the same number of cells in each line.
- "Owner answers" in `for-owner.md` is the same byte for byte as at `73baa882`.

**Done-when, point by point:**

- Every item of the audit's list has one of the three results in the table above.
- `--check` exits 0.
- `git diff --name-only 73baa882` lists six files, all permitted: `W/STATUS.md`, `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`, and `for-owner.md`, `progress.md` and `rows.md` of this folder. `mentions.md` and `drift.md` did not need a change: no held item or clause that `mentions.md` cites was renumbered. `audit.md` was not edited.

### Handoff note (F2)

**State.** F2 is complete in one commit on `change/design-planner-session-and-launches`, `F2 fixes`. Nothing was built, launched, pushed or published, and no other session was started, messaged or stopped. No server was started. `C/tasks.md` and `C/evidence.md` were not touched. No commit was amended.

**A material item is not fixed.** SA-4 is material and is not fixed. Under design D8 it goes to the planner, which takes it to the owner, and no further sitting runs in this change without the owner's decision. The owner's question is N2 in `for-owner.md`, with S2's recommendation: the planner session stays in the main checkout and runs each command for the change inside the change's worktree. The texts that follow the answer:

| Answer to N2 | Text that changes |
|---|---|
| The recommendation: the planner session stays, and runs the change's commands in the worktree | `sessions.planner-session` › "Where planner actions run" (where the session works, and how its commands reach the worktree); `sessions.launches` › "Where a session runs" (the planner session is the exception to "a session for a change runs in the change's worktree"); `sessions.cleanup` (the last cleanup runs from the primary checkout); H-S7 (a word on a session that works from another checkout, if the adopted sentence needs one) |
| The alternative: a branch of the planner session starts in the worktree and takes over | `sessions.planner-session` › "How a session becomes one" and "Taking over or replacing" (the owner's yes at every change, or an exception to it); `sessions.launches` › "Who approves which launch", first row; `sessions.cleanup` (what becomes of the sessions in a worktree that is removed); H-S7 |

Until the answer, the cleanup's guard keeps a worktree that a running session uses, and reports it (`sessions.cleanup` › "Every removal is guarded").

**Decisions that Change Review should judge.** Each is inside the confirmed meaning and D5, and each goes a little beyond the audit's own words:

1. **SA-1, one passage more.** The Notes sentence of `review.dispose` was not on the audit's list. It is in H-S29, item 6, because H-S29 says that every passage which depends on a separate approval has a replacement.
2. **SA-3, a wider release.** The operation's own release now covers the integrated branch whichever session created it. Today's creator release covers only what the same operation created (drift row SD11: a roadmap branch that another session made needs the owner's release). Decision 2 removes the integrated branch without asking, with no such condition, and D5 says the same. The guards stay.
3. **SA-5, the place of the record.** The review entry's authority line, and not the origin entry.
4. **SA-7 and SA-8, two additions to the interface.** `start` and `branch` may record the remote's default branch locally. `close` may close a running session that its caller started for a delegate step, once the wait for it ended badly or was given up. Both are today's kit behaviour: the helper records `origin/HEAD`, and it stops a reviewer at every exit of a call.
5. **SA-10, the third kind.** A new planner session is a case of "return to the target's planner session", so that there are still exactly three kinds.

**Limits of this sitting.**

- The audit was not run again, as D8 says. The paper replays were not repeated on the fixed text.
- The front-end check (`--drafts-problems`) starts a local server, which this sitting may not do. The orchestrator repeats it.
- The new line of the Claude Code table was written from `claude --help` and `claude logs --help` (2.1.321). Nothing was run against a session.
- `openspec-kit2/`, the kit, the other drafts and the drafted templates were read and not edited. Each change that one of them needs is a held item.

## Sitting F3 (the owner's answers after the audit; Claude Fable 5.2, high; 2026-11-16)

Started at `a5e56886`, on `change/design-planner-session-and-launches`, with a clean worktree and no `F3 owner decisions` commit present. F3 applies the points of design D5, "Owner's answers after the audit". They are settled, and F3 did not reopen them. The audit does not run again (design D8).

| Step | State | Commit |
|---|---|---|
| 1. N2: where the planner session works; replays (c) and (e) | done | `F3 owner decisions` |
| 2. The owner's condition, its five points | done | `F3 owner decisions` |
| 3. N1: no passage says otherwise | done | `F3 owner decisions` |
| 4. The mapping, `rows.md` and `mentions.md` | done | `F3 owner decisions` |
| 5. The owner's sheet | done | `F3 owner decisions` |
| 6. Passages read again; "Rewrite coverage" | done | `F3 owner decisions` |
| 7. The STATUS section | done | `F3 owner decisions` |
| 8. Check | done | `F3 owner decisions` |
| 9. This section and the handoff note | done | `F3 owner decisions` |

- **Read:** the confirmed meaning in full; design D5 ("Owner's answers after the audit") and D8; the change's `plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)", in full; `audit.md`, replays (c) and (e), part 7 and part 10; `drafts/sessions.md` in full; `drafts/sessions.mapping.md` (the opening, "Draft items", the held items, the clause tables, the route table's text, the drafting choices, the departures and "Held for others"); `for-owner.md`, `rows.md`, `mentions.md` and this file in full; `drift.md` (SD8 and the passages on Paseo); the A6b section of `W/STATUS.md`; the check's script.
- **Sources read for the Paseo tables and the lines on each harness's own list:**
  - today's kit: `.openspec-kit/lib/session-handoff/paseo.mjs`, `launch.mjs` and `review.mjs`; `.openspec-kit/bin/paseo-workspace.mjs`; `.openspec-kit/lib/branch-cleanup.mjs`; `integrate.mjs`; `.openspec-kit/standards/harness-workspaces.md`;
  - Paseo 0.11.2: the help text of `paseo run`, `import`, `workspace`, `agent`, `ls`, `send`, `wait`, `inspect`, `logs`, `archive` and `stop`. Only help text was read. No command was run against a session, and no workspace was made;
  - the facts that the change's planner checked ("Facts checked for the requirement" in the same section of `plan-review.md`): the 120 titled workspaces on this repository's primary checkout, and what Paseo's code does with a session's workspace and folder. F3 did not read Paseo's code again;
  - Pi 1.5.2: `sessions.md`, `cli.md` and `keybindings.md` of its installed documentation;
  - Claude Code 2.1.321: `claude --help`.
- **Other text read:** `openspec-kit2/framework.md` (`idea.intent`; `change.propose`, step `write-meaning`; `worktree`; `integrate`; `branch-cleanup`); `W/drafts/routing.md` (`session-label` and `routing.focus`); the roadmap's lines on Paseo.

### The result for each point of D5

| Point | Result | Where |
|---|---|---|
| N2, item 1: the planner session stays in the main checkout, and no second one starts | applied | `sessions.planner-session` › "Where planner actions run", its last two sentences |
| N2, item 2: it runs each command for the change inside the change's worktree, and the records are written only there | applied | `sessions.planner-session` › "A change's commands run in its worktree"; `sessions.waiting` › "Say what is running, and how far it is" |
| N2, item 3: the placement check looks at where a write lands | applied | The same paragraph, its last sentence; H-S7, sentences 2 and 3, with clauses 2 and 15 of its table |
| N2, item 4: the integration and the final cleanup run from the main checkout | applied, with one consequence held | `sessions.cleanup` › "From where". The consequence: today's cleanup does not fast-forward the checkout that it is called from. It is in the mapping's "Held for others" ("The local default branch") and on the owner's sheet |
| N2, item 5: every other session of a change runs in its worktree, and the cleanup says what becomes of it | applied | `sessions.launches` › "Where a session runs"; `sessions.cleanup` › "The sessions in a worktree that is removed" |
| N2, item 6: the affected texts | applied | The three rules above. H-S7 needed a word: "the process is in" could be read as the session's own place. A search found five more passages that assumed the planner session sits in the worktree, and each is fixed: `sessions.from-a-follow-up` › "What the call does"; command `session` › "`start`", "What `start` checks first" and "`return`"; and H-S4, sentence 6 |
| Condition, point 1: the name says what a session is for | applied | All three checks hold, and each is now said. Set at an idea's first step: `sessions.planner-session` › "An idea has one too". Follows into the change: "How a session becomes one". Told apart in one checkout: command `session` › "`label`". Under the Paseo adapter, renaming an agent that already runs is documented and not proven. Under Claude Code the name cannot follow, and its table says so |
| Condition, point 2: the main checkout's list stays short | applied, with one limit | `sessions.cleanup` › "The target's own planner session". The list is the one that comes with the completion's question (`sessions.cleanup` › "When the list is shown", unchanged). The limit: an idea has no worktree, so an idea's workers also run in the main checkout while they work (drafting choice 28) |
| Condition, point 3: one overview, by idea and change | applied | Command `session` › "`find` with no target: the overview" and "No list of sessions"; the line "`find` (the overview)" of each adapter's table. No operation and no stored list are added |
| Condition, point 4: said plainly where a harness's own list falls short | applied | The line "The harness's own list" of the Pi table and of the Claude Code table; the owner's sheet, "Without Paseo". Neither list meets the condition by itself: the names say what each session is for, nothing is grouped by target, and Pi's list keeps closed sessions. Paseo's list meets it, with one part unproven (the Paseo layout, L4) |
| Condition, point 5: the layout, as a requirement that names no harness | applied | `sessions.launches` › "Where a session runs", the three things asked of the owner's display |
| Point 5: the adapter is a setting, and no adapter's titles or labels are read as the record | applied | `# Harness adapters`, its first two paragraphs |
| Point 5: the table "Paseo" | applied | `# Harness adapters`, "Paseo": 25 lines for the operations and 7 for the layout, each with a mark. The two named gaps are `branch` and L4, and the fallback for L4 is below the tables |
| Point 5: rows and clauses placed again | applied | Row SD8 is `drafted` again (`rows.md`; the mapping, "Rows by draft item"). Six clauses are placed again in the clause tables: clause 10 of `session-launch`; clauses 5 and 6 of the `worktree` Definition; clause 2 of the `worktree` Effects, the only one that S1 had retired; clause 3 of the `branch-cleanup` Definition; and clause 1 of the `branch-cleanup` Effects. The nine replaced lines of adopted text stay replaced (`mentions.md`: 9 replaced, 22 background) |
| Point 5: the held note for the roadmap | applied | The mapping, "Held note for the roadmap: Paseo, and the control panel": the eight messages word for word, and the three notes |
| Point 5: the departure | applied | The mapping, departure D7 |
| Point 5: nothing is built, and the control panel is not designed | applied | Nothing was built or run. The panel is named only as the later item |
| Point 5: Paseo is named only in the adapters section, the held note, the departure and the owner's sheet | applied to the rule and command text; wider in the working files | No rule, no command text and no held replacement text names a harness, and the check's `neutral` test passes. The mapping, `rows.md`, `mentions.md`, the STATUS section and this file name Paseo where a locator points at the Paseo tables (drafting choice 35). Kit source fields named Paseo before F3, for today's kit, and still do |
| N1: the approval of the meaning covers the plan's choice of model | applied | No draft text changed: a search of the drafts and the mapping found no passage that says otherwise. The mapping's two lines that waited for the owner's answer now give it (H-S29, the table of passages that stand; "Held for others"). The owner's sheet has N1 among the answered questions |

**No point is "not applied".** Three results carry a remark, and Change Review should read them: N2, item 4 (the local default branch); the condition's point 2 (an idea's workers); and the naming of Paseo in the working files. No point was sent to `for-owner.md` as a new question, because none needed a change to a decision, an outcome part, a boundary or an earlier owner answer.

**Replays (c) and (e), against the text.**

- **(c), step 4.** The planner session stays in the primary checkout. Once `change.execute` has made the worktree, the planner actions that follow (`review.delivery`, `review.dispose` and `change.complete`) run their commands inside it (`sessions.planner-session` › "A change's commands run in its worktree"). H-S7's check passes those commands, and still refuses a write to the change that would land in the primary checkout. No continuation is launched. The gap is closed.
- **(e), the second gap.** `change.complete` runs in the planner session, in the primary checkout, and so do the integration and the cleanup (`sessions.cleanup` › "From where"). Of the three sessions that the replay finds in the worktree, the two that are running keep the worktree, and both are reported. The idle one was today's second planner session, which the design no longer has. An idle session of another kind is closed if it is the change's own finished session, and is otherwise listed ("The sessions in a worktree that is removed"). The gap is closed. The replays were read against the text, and the audit was not run again.

### Check

`node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`, run from the worktree root on the final text before the commit, exited 0 with this output:

```json
{
  "mergeBase": "137ebaa38e99b4caf87b705976ca4f1d8f2d5a80",
  "checked": {
    "rows": 34,
    "mentions": 31,
    "changedSources": 30,
    "changedPaths": 29
  },
  "failures": {
    "rows": [],
    "mentions": [],
    "neutral": [],
    "drift": [],
    "scope": []
  }
}
```

More checks, by script:

- Every `sessions.<rule>` › "paragraph" and every command `session` › "paragraph" on a line that F3 wrote resolves to a paragraph of `drafts/sessions.md`, and every `H-S<n>` is between 1 and 30.
- Every table of the draft, the mapping, `rows.md`, `mentions.md`, the sheet, the STATUS file and this file has the same number of cells in each line.
- Each changed file ends with exactly one newline.
- In `for-owner.md`, the text under "Owner answers" as it stood at `a5e56886` is unchanged byte for byte, and the eight new messages follow it. Each message is the same, character for character, as in `plan-review.md`.
- The front end's check of the drafts was repeated without its server, by a script that calls the same parser and the same check (`openspec-kit2/bin/lib/framework.mjs`). It gives 8 actions and 5 problems, as before F3, and none of the five is in `drafts/sessions.md`.

**Done-when, point by point:**

- Every point of D5 has a result in the table above.
- The owner's sheet has no open question that the owner has answered: "Open" says "None", and N1 and N2 are under "Answered after the audit".
- `--check` exits 0.
- `git diff --name-only a5e56886` lists seven files, all permitted: `W/STATUS.md`, `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`, and `for-owner.md`, `mentions.md`, `progress.md` and `rows.md` of this folder. `drift.md` did not need a change: it describes what changed in today's kit, and gives no row's home. `audit.md`, `README.md` and `sources.md` were not edited.

### Handoff note (F3)

**State.** F3 is complete in one commit on `change/design-planner-session-and-launches`, `F3 owner decisions`. Nothing was built, launched, pushed or published. No other session was started, messaged or stopped, no server was started, nothing was run against a session, and no workspace was made. `C/tasks.md` and `C/evidence.md` were not touched. No commit was amended.

**Every point of D5 is applied.** None is reported as not applied, so nothing goes back to the owner under design D8. Three results carry a remark (the table above).

**New held items.** No new `H-S<n>` item was needed: the last one is still H-S30. H-S4 and H-S7 are changed. The roadmap note changes no text that A4b adopts, so it has no `H-S<n>` number: it is in the mapping's "Held for others", as D5 asks, under the heading "Held note for the roadmap". "Held for others" has two new lines and two changed ones. New: the Paseo adapter and its two gaps (the runtime), and the roadmap note (the roadmaps, in their own lanes). Changed: the local default branch (A4b and the runtime), which takes the place of the line that waited for the owner's answer on N2; and the plan's marks, with the owner's answer on N1.

**Decisions that Change Review should judge.** Each is inside D5, and each goes a little beyond its words:

1. **The words of H-S7.** "the process is in" becomes "the command itself runs in", and one sentence is added (drafting choice 27). D5 allows a word here "if the adopted sentence needs" one.
2. **An idea's workers run in the main checkout** (choice 28). D5's point 2 says that only planner sessions sit there. An idea has no worktree, and the draft ran an idea's sessions in the primary checkout before F3. The workers are closed when their result has been read, so only planner sessions stay open there. The owner's sheet says so, as a limit of the reading.
3. **An idle session in a worktree that is removed** (choice 29). D5 names finished sessions and running ones. For an idle session that the cleanup may not close, F3 chose: the worktree goes, the session's record stays, and the session is listed.
4. **The local default branch.** With the integration run from the main checkout, the adopted clause of `branch-cleanup` leaves that checkout's default branch behind. F3 did not change the clause. It is held for A4b, and the owner's sheet names it as a consequence.
5. **What "underway" means in the overview** (choice 31), and that the status is the action that the last recorded route leads to.
6. **Where the label is stored under the Paseo adapter** (choice 32): in the provider's own session, with a copy in Paseo's labels and titles that is used only to show a session and to list candidates.
7. **The workspace follows the planner session** (choice 33): its title is renamed when an idea becomes a change, because Paseo's help text shows no command that moves an agent into another workspace. A session that the owner opened beside another target's planner session stays where it is.
8. **In the layout, the worktree has no workspace of its own** (choice 34), and has one only in the fallback.
9. **Three lines beyond the two named gaps are new or only documented,** and are marked so: looking for a target's workspace by its title (L2), renaming a workspace (L3) and archiving a finished target's workspace (L7). Until L7 is proven, the owner archives that workspace.
10. **SD8 and the six clauses** are placed in the Paseo tables, and the replacement text still names no harness. No clause's replacement text changed for this.
11. **The line of the confirmed meaning** that D5 corrects is given, before and after, in departure D7 and on the owner's sheet. `C/confirmed-meaning.md` is outside what F3 may write.
12. **Paseo is named in the working files as a locator** (choice 35).

**Limits of this sitting.**

- The audit was not run again, as D8 says. Replays (c) and (e) were read against the new text and not repeated in full.
- Nothing in the Paseo tables was run. A line marked "Proven by today's kit" was read in the kit's code as a command that the kit runs today. A line marked "Read in Paseo's code" rests on the planner's reading in `plan-review.md`.
- The front end's check (`--drafts-problems`) starts a local server, which this sitting may not do. The orchestrator repeats it. The front end's parser shows `## Paseo` among the commands, as it already shows `## Pi`: both are headings under `# Harness adapters`, and neither adds a problem.
- `openspec-kit2/`, the kit, the other drafts, the roadmaps and `C/` were read and not edited. Each change that one of them needs is a held item.

## Sitting F4 (the corrections after Change Review round 1; Claude Fable 5.2, high; 2026-11-16)

Started at `a93a4dbd`, on `change/design-planner-session-and-launches`, with a clean worktree and no `F4 review fixes` commit present. F4 applies the points of design D5, "After Change Review round 1". They are settled, and F4 did not reopen them. No audit runs again (design D8).

| Step | State | Commit |
|---|---|---|
| 1. C: the main checkout after an integration | done | `F4 review fixes` |
| 2. D1: sessions that share the primary checkout | done | `F4 review fixes` |
| 3. D3: the route for the roadmaps | done | `F4 review fixes` |
| 4. D4: two small stale lines | done | `F4 review fixes` |
| 5. D2: the owner's sheet | done | `F4 review fixes` |
| 6. The mapping, `rows.md` and `mentions.md` | done; the last two needed no change | `F4 review fixes` |
| 7. Passages read again; "Rewrite coverage" | done | `F4 review fixes` |
| 8. Check | done | `F4 review fixes` |
| 9. This section and the handoff note | done | `F4 review fixes` |

- **Read:** design D5 ("Owner's answers after the audit" and "After Change Review round 1"), "The files", "The plain-language pass" and D8; the change's `findings.md`, "Round 1", Stage 2 and the reviewer's four findings as returned; the change's `plan-review.md`, "Change Review round 1: possible plan change", in full; this file ("Sitting F3" with its handoff note, S1's step 7 and the coverage table) and `for-owner.md` in full; `drafts/sessions.md` (the opening, `sessions.planner-session`, `sessions.cleanup`, and `# Harness adapters` with the layout and the fallback); `drafts/sessions.mapping.md` (the opening, "Draft items", "Items F3 changed", H-S9 and H-S10 with their clause tables, the drafting choices, "Departures", "Held for others" and the held note for the roadmap); `rows.md`, `mentions.md` and `drift.md`, searched for every passage that F4 changes; the A6b section of `W/STATUS.md`; the change's `tasks.md`, section 7, its `evidence.md`, section 2.2, and its `proposal.md`, "Impact"; the check's script.
- **Adopted and drafted text read for the held row on shared sessions:** in `openspec-kit2/framework.md`: `change.propose` (step 6 and its routes), `branch-cleanup`, `integrate`, `integrate-paths`, `admission`, `worktree`, `owner.authority`, `planning.unique-meaning`, the fact `git.changes` and the helper `git-changes`; `openspec-kit2/schema/action-schema.md`, §1, §6b and §7; `W/drafts/complete.mapping.md`, H-K1 to H-K4. `framework.md`, the schema, `runtime.md` and the drafts `complete.md`, `routing.md`, `execute.md` and `review.md` were searched for words on sessions that work at the same time, on uncommitted changes and on staging.
- **Today's kit read:** `.openspec-kit/lib/branch-cleanup.mjs` (the update of the local default branch); `.openspec-kit/lib/integrate.mjs` (the merge in a temporary worktree); `.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`, steps 4 and 5; `.agents/skills/osgk-change-complete/SKILL.md`, its lines on the roadmap.

### The result for each point of D5

| Point | Result | Where |
|---|---|---|
| A: the meaning as corrected after the audit is confirmed by the owner, and the sheet says that the layout is confirmed | applied | `for-owner.md`: the opening; "Three things are for you"; "One reading by the planner, and one that you confirmed"; "What changed after the review of the delivery", point A and the layout; "Answered after the review of the delivery"; the conflict with the confirmed meaning; message 12. One remark: the reading of the owner's condition as five points is still shown as a reading, apart from its fifth point (the handoff note, decision 6) |
| B: the fifth work session is confirmed by the owner | applied | `for-owner.md`: "What changed after the review of the delivery", point B; message 12 |
| C, item 1: run from the primary checkout, the cleanup brings that checkout's default branch up to date itself, if the checkout is clean and on the default branch | applied | The mapping, H-S10, sentence 2; `sessions.cleanup` › "From where", its last two sentences |
| C, item 2: otherwise the checkout is kept, and the closing message says so and says what is left to do | applied | H-S10, sentence 2: kept, and reported with the reason. `sessions.cleanup` › "Report", its last sentence: the reason, and what is left to do |
| C, item 3: the clause is reworded in H-S10 and marked, with the reason; every other guard stays | applied | The mapping, "Clause tables", `branch-cleanup` · Effects, clause 2: reworded, with the text before and after and the owner's answer. The adopted clause's own words are kept, and one sentence is added. Clauses 1 and 3 to 7 are unchanged; four of them moved by one sentence number. H-S9 is unchanged |
| C, item 4: `sessions.cleanup`, the row on the local default branch, and the owner's sheet | applied | `sessions.cleanup` › "From where" and "Report", with its Kit source; the mapping, "Held for others", the row on the local default branch, closed as decided with the date and the place of the new text; `for-owner.md`, "One consequence to know", and one sentence pair in scenario 7 |
| D, item 1: a held item for A4b on sessions that share the primary checkout | applied | The mapping, "Held for others": the row "Sessions that share the primary checkout", for A4b with the complete drafts, and below the table "Sessions that share the primary checkout: the two cases". Each case has what the adopted text gives, with its place, and what is left to decide. Nothing is decided and no rule is added. It has no `H-S<n>` number (the handoff note, decision 3) |
| D, item 2: the owner's sheet | applied | `for-owner.md`, "What the design still asks of you": two lists, 16 lines. The three steps that D5 names are there, and four more that the sheet states elsewhere. Two lines of "What you no longer do by hand" are qualified so that the two lists agree. The line "No question is open" is replaced, because it was not true as written (the handoff note, decision 5). The confirmations of A and B are recorded, and the layout is no longer called a reading |
| D, item 3: the route for the roadmaps | applied | The mapping: "Held note for the roadmap", "The route"; departure D7, its last paragraph; the row on the roadmap in "Held for others". Also on the owner's sheet (the handoff note, decision 9). No roadmap is edited |
| D, item 4: two small stale lines | applied | This file, S1's step 7: a dated note beside the sentence, and S1's record is not rewritten. `W/STATUS.md`, the A6b section: the "Next." line |

**No point is "not applied".** Nothing goes back to the owner under design D8. No point needed a change to one of the eight decisions, an outcome part, a boundary or an earlier answer of the owner, so nothing was added under "Open" on the owner's sheet as a question.

### Check

`node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`, run from the worktree root on the final text before the commit, exited 0 with this output:

```json
{
  "mergeBase": "137ebaa38e99b4caf87b705976ca4f1d8f2d5a80",
  "checked": {
    "rows": 34,
    "mentions": 31,
    "changedSources": 30,
    "changedPaths": 32
  },
  "failures": {
    "rows": [],
    "mentions": [],
    "neutral": [],
    "drift": [],
    "scope": []
  }
}
```

More checks, by script:

- Every `sessions.<rule>` › "paragraph" on a line that F4 wrote resolves to a paragraph of `drafts/sessions.md`, and every `H-S<n>` on those lines is between 1 and 30.
- Every table of the draft, the mapping, the sheet, the STATUS file and this file has the same number of cells in each line.
- Each changed file ends with exactly one newline.
- In `for-owner.md`, the text under "Owner answers" as it stood at `a93a4dbd` is unchanged byte for byte, and message 12 follows it. The message is the same, character for character, as in `plan-review.md`, and so is the planner's question.
- F4 added no sentence that names Paseo to the draft, the mapping or the STATUS section. It names Paseo on the owner's sheet, and in this file where it reports on the sheet.
- The front end's parser (`openspec-kit2/bin/lib/framework.mjs`, called without its server) reads `drafts/sessions.md` with the same items and fields as at `a93a4dbd`, and its check gives the same result for the file before and after.

**Done-when, point by point:**

- Every point of D5, "After Change Review round 1", has one of the two results in the table above.
- The owner's sheet lists every step that it leaves to the owner, in "What the design still asks of you".
- `--check` exits 0.
- `git diff --name-only a93a4dbd` lists five files, all permitted: `W/STATUS.md`, `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`, and `for-owner.md` and `progress.md` of this folder. `rows.md`, `mentions.md` and `drift.md` needed no change: no row's home or locator and no mention's disposition depends on the changed text, and the paragraph "Report" that row SD11 names is still there. `audit.md`, `README.md` and `sources.md` were not edited.

### Handoff note (F4)

**State.** F4 is complete in one commit on `change/design-planner-session-and-launches`, `F4 review fixes`. Nothing was built, launched, pushed or published. No other session was started, messaged or stopped, and no server was started. `C/tasks.md`, `C/evidence.md` and `C/findings.md` were not touched. No commit was amended.

**Every point of D5, "After Change Review round 1", is applied:** A, B, C items 1 to 4, and D items 1 to 4. None is reported as not applied.

**Held items.** No new `H-S<n>` item: the last one is still H-S30. H-S10 is changed. "Held for others" has one row closed (the local default branch), one new row (sessions that share the primary checkout) and one changed row (the roadmap, which now names the route).

**Decisions that Change Review should judge.** Each is inside D5, and each goes a little beyond its words:

1. **The words of H-S10.** The adopted clause is kept word for word, and one sentence is added for the caller's own checkout. The sentence asks the owner's two conditions, clean and on the default branch, and not "idle", which the adopted clause asks of a checkout that is not the caller: the caller is itself at work in its own checkout. The sentence says "brings that checkout's default branch up to date itself, by a fast-forward", so that the means stays the adopted clause's.
2. **"Clean" and "idle" are not defined.** They are the adopted clause's words. What they ask when other sessions work in the same checkout is one of the things left to decide, so F4 wrote no reading of them into H-S10 or its clause table.
3. **The held item of D, item 1, is a row with a note below the table, and has no `H-S<n>` number.** An `H-S<n>` item gives text that A4b adopts, and this one decides nothing and gives none. F3 did the same for the roadmap. The row alone would have been one very long cell.
4. **What the note says is left to decide.** Three questions for the first case and five for the second. They are F4's reading of what the adopted text leaves open, and they are questions only. The note also states two facts about today's kit, marked as today's: where today's helper makes the merge, and what today's command counts as not clean.
5. **"No question is open" is replaced on the owner's sheet.** No question waits for the owner's answer, and the sheet now says that. It also names the one matter that is left undecided, for A4b, because the reviewer's finding was that the sheet called everything settled when it was not.
6. **One reading stays a reading.** Point A names four parts: where the planner session works, Paseo as one adapter, the layout, and the models for tasks. The first four points of the planner's reading of the owner's condition (the name, the short list, the overview, and saying where a harness falls short) are not among them. The sheet therefore still shows that reading as one, says that its fifth point is confirmed, and counts three readings where it had four.
7. **Four more steps are in the list of what is left to the owner,** beside the three that D5 names: the owner's word to start a plan held with "plan only"; the owner's "now" for a follow-up; starting a session by hand when a start was refused or is impossible; and taking the cleaned text to another repository when this machine has no checkout of it. Each was already stated elsewhere on the sheet. The line on closing a planner session now also names the finished target's own.
8. **Two parts of the sheet changed that D5 does not name,** so that the sheet agrees with itself: scenario 7 says that the closing message reports on the main checkout, and "Questions for the owner" has a short part for the answer after the review of the delivery.
9. **The route for the roadmaps is also on the owner's sheet.** D5 names the held note. The sheet said that the roadmap's own text is brought into line when this change completes, which left out a step that the owner starts. It now names the roadmap update, as a step of this change and not of the design.
10. **What is left to do, in `sessions.cleanup` › "Report".** The rule says what: bring the default branch up to date once the checkout is clean and on the default branch. It does not say who. The owner's sheet gives the step to the owner, as D5 does.
11. **In `W/STATUS.md`, only the "Next." line changed.** "State after F3" is F3's record. Three of its statements are older than F4, and the "Next." line names them. The orchestrator adds F4's row to the sitting table (task 7.2).
12. **"The roadmap is reconciled at Change Complete" stays** in departures D5, D6 and D7 and in "Held for others". The route that F4 added stands beside it: the completion brings the A6b item into line, and the Roadmap Develop update carries the changed sentences into the three roadmaps.

**Limits of this sitting.**

- No audit ran, as D8 says, and no replay was repeated.
- Nothing was run against a session, and nothing in the cleanup was run. The clause for the caller's own checkout is held text, and the runtime builds it.
- The front end's check (`--drafts-problems`) starts a local server, which this sitting may not do. The orchestrator repeats it.
- `openspec-kit2/`, the kit, the other drafts, the roadmaps and `C/` were read and not edited. Each change that one of them needs is a held item.
