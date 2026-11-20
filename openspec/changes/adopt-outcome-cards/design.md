# Design: rewrite and adopt everything a session reads (item M3)

Short names, used in every file of this change:

- **K** is `openspec-kit2/`. **F** is `K/framework.md`. **S** is `K/schema/action-schema.md`.
- **The base** is `main@46e1b8689`, where this branch starts.
- **M1** is change `slim-rules-and-static-text`, **M2** is change `trial-outcome-cards`, and **W3** is change `card-delivery-design`, all archived under `openspec/changes/archive/`.
- **The trial** is M2's folder `trial/`.
- **T** is the test checkout `~/Dev/paseo-remote-exec-v2`. **R** is the run folder `~/.cache/osgk-work/m3-live/`, outside the repository.
- **The model** is [`adoption/placement-model.md`](adoption/placement-model.md). **The examples** are the four files of [`adoption/examples/`](adoption/examples/).

## Context

K is the design of the kit that will replace the current one. A session there works from *cards*: the text of one action, with the rules its steps cite, the facts it reads and the templates of what it writes. A session also loads the *always-on text* once, in its instruction file.

- **M1** shortened the rules and the always-on text. Each card became 15% to 25% smaller, and no token saving was measured. An isolated reviewer found boundary clauses dropped; the author put them back, and nobody independent has read the result.
- **M2** rewrote the four built planning actions as *outcome cards*, by a placement model with one row for every sentence, and ran them once. Every boundary held. The run used 3,058,429 tokens, 32% less than the best earlier run. Nothing was adopted except a fix to the output guard. No rule that the trial printed "on demand" was tested, because no condition for one arose.
- **The owner then set the next phase** (2026-11-20; `roadmaps/action-framework/owner-direction.md`, "The next phase"): one last change rewrites and condenses everything a session reads, and adopts it. After it the build-out starts, on text that is not rewritten again before cutover.

At the base the text in scope is 1,654 sentences: 383 in the thirteen actions, 997 in the rules, 153 in the preamble topics and 121 in the facts ([`adoption/groups.md`](adoption/groups.md)). Only four of the thirteen actions have commands, so only they can be run.

## Goals / Non-Goals

**Goals**

- Every action, rule, preamble topic and fact in F is placed by one model, sentence by sentence, and F holds the result.
- A rule for a rare situation is fetched by the agent. The always-on text and the facts are sorted the same way.
- Research, execution, the tasks of an execution and review follow one pattern for work handed on, in the cards and in S.
- The trace from any sentence back to the original kit has a permanent place in K, with a page and a check.
- An independent reading, the repeated run and one rare-path session show what reading and one run can show.

**Non-Goals**

- No new command, and no change to a built command beyond those of D6 and D8.
- No route of the pattern is built. Sb and C5 build them.
- No mechanics are moved into commands. They are marked.
- No accepted specification changes.
- No evaluation set and no scored comparison.
- No second rewrite, and no split of this change (owner, 2026-11-20).

## Decisions

### D1. The scope, the unit and the order

- **In scope:** the Purpose and steps of the thirteen actions and their Notes; the Statement of every rule and preamble topic; the Definition and `Use` of every fact; the record templates that a rewritten step relies on; the profiles `worker` and `executor`, where the pattern changes them; and the parts of S, the parser, the renderer, the checker and the four built commands that the new shape needs.
- **The unit is the sentence,** numbered as the trial's splitter numbers it. A list item or a table row is one sentence, and a bold lead that stands alone joins the sentence after it.
- **Eight groups, in order** ([`adoption/groups.md`](adoption/groups.md)): the four built actions and their rules; the always-on text; the facts; research and the pattern; the plan's writing and review; execution and the delivery review; findings and completion; and what is left.
- **The gate.** A group is finished when the table check, the six checkers and the size check pass at one commit ([`adoption/README.md`](adoption/README.md), "The gate between groups"). The next group does not start before that.
- **What the plan fixes and what the executor writes** (confirmed design decision 1). The plan fixes the model, the schema text and one worked example of each new element. The executor writes the rest, and [`adoption/README.md`](adoption/README.md), "What the executor decides, and what returns to the planner", is the line between the two.
- **Why this order.** The four built actions come first because their text exists and has run, and their commands test every gate after them. The always-on text and the facts come next because every later card depends on them. The pattern is written for research before execution because research is the smaller case.
- **Rejected: all thirteen actions written with the plan.** It would put about 1,650 placements before Plan Review with no checker running on them. The examples fix the decisions that carry risk; the gate checks each group as it is written.
- **Rejected: by action only, with rules following.** A rule is pasted on up to eleven cards. Placing it once, in the first group that cites it, keeps one answer for each sentence.

### D2. What a row may claim, and what the table check verifies

The tables, their cells and the placements are in [`adoption/README.md`](adoption/README.md), "What a table holds". `node K/bin/trace.mjs check` reports `0 problems` only when all of this holds:

1. **Coverage.** Every sentence of every element in scope at the base is in exactly one row. No row names a sentence that does not exist.
2. **Kept is word for word.** A sentence placed `kept` is in the place its row names, word for word. A `restored` sentence holds every word of its base sentence, in order.
3. **A reason and a trace.** Every row except a `kept` one has a reason. Every removal, shortening, restoring and move into code or a template has a Trace, and every ledger row a Trace cites exists.
4. **A removal that rests on other text.** What a `removed · repeats` row names is a step, or a paragraph of a rule or topic, that exists now and that reaches every session the sentence reached at the base.
   - For a sentence of a step or of a pasted rule, that is every card the sentence was on: the carrier is on that card, or in the always-on text.
   - For a sentence of the always-on text, that is every session: the carrier is in the always-on text. The one exception is a sentence that only one action's session acts on. Its row names that action and says so, and the carrier is on that action's card (the model, "The always-on text"). The check lists every such row, and the independent reading reads each.
   - A removal rests on a `fetched` rule only when the line that names that rule stands in the rule, topic or step the sentence was removed from.
5. **A removal that rests on code.** A `code` row names a command of the Commands catalogue whose Status says it is built.
6. **New text is listed.** For a rule, a topic and a fact, every sentence of the text now is word for word a `kept` sentence, or is quoted by a `shortened` or `restored` row, or is listed under "New text". For an action, the "New text" table lists what the author added with no base sentence behind it; the check verifies that each listed sentence is in the step it names. It cannot do more for an action: a step is rewritten as an opening line and a list, so its sentences do not map one to one onto the base. The independent reading covers the other direction: it reads each action whole for a duty, a limit or a permission that nothing supports (D12).
7. **Structure.** Every difference between an action's fields at the base and now is listed in the section's "Structural changes". A stop, a record or a route that existed at the base and does not exist now fails the check unless its line names an owner decision as its source.
8. **Fetched rules.** A rule with `Applies: fetched` is in no step's `Ref`, and a call of `osgk rule` names it in text that reaches a session. The head of a rule's section states its `Applies` at the base and now when the two differ, and the check compares both with the reference copy and with F. Where sentences moved into a fetched rule, the line that names the rule reaches every card that carried those sentences at the base.
9. **Facts.** A Definition is at most 300 bytes. Each fact in a step's `Ref` is named in that step's text.
10. **Marks.** A mark names a command of the catalogue, or `new` with a name, and one of `Sb`, `C4`, `C5`, `C6` or `after cutover`.
11. **The reference copies** are whole: each has the sha256 that `K/trace/README.md` records.

`--through G<n> --groups <groups.md>` limits 1 to 10 to the elements of the groups up to `G<n>` and reports the others as "not started". `--summary` prints one line for each row. The check lists every `removed · unprompted` row.

- **The check has known answers.** Task 1.5 plants one defect for each of 1 to 11 in a scratch copy and shows that each is reported.
- **What the check cannot show.** It shows that a removal names a carrier that exists and reaches the card. It does not show that the carrier says the same thing. The independent reading does that (D12).

### D3. Rules that the agent fetches

- **A new delivery kind, `fetched`** (confirmed design decision 2). The agent prints the rule with `osgk rule <id>` when it sees the situation that a line names. S gains it in §8 and §8b, with invariant 18 ([`adoption/schema-changes.md`](adoption/schema-changes.md), section 1).
- **A special rule is its own rule id.** Where only part of a rule is special, that part is split off. A card never carries part of a rule (the model, "A card pastes a rule whole"). This settles the question M2 left open: how F says that a card carries only some paragraphs of a rule. It never does.
- **When a rule may be fetched:** the five tests of the model. **How the line is written:** the model, "The line that names a fetched rule".
- **`linked` stays as it is,** unused: a rule that one command delivers while it runs. A command that detects a situation is listed in the roadmap under "After cutover".
- **The worked example** is [`adoption/examples/a-fetched-rule.md`](adoption/examples/a-fetched-rule.md): `owner.overrides`, split from `owner.authority`.
- **The trial's ten on-demand rules** are the first candidates. Each is tested against all the cards that cite it, not only the four of the trial: a rule that the ordinary path of a later action needs is split, so that the part for that path is pasted there. `planning.compose-existing` fails the tests and is folded into its one card ([`adoption/README.md`](adoption/README.md), correction 2).
- **Rejected: a link to a file.** All the rules are sections of one file of 633 KB. The command prints exactly one of them, whole, for one call (the owner asked, 2026-11-20).
- **Rejected: paragraphs of a rule chosen per card.** It needs a new field in F, a renderer that cuts rules, and a check for each cut. A split uses what exists: a rule id, `Ref` and `osgk rule`.
- **Untested when planned.** No run has shown an agent fetching a rule. D13's rare-path session tests one line.

### D4. The always-on text

- **Sorted by the same test,** sentence by sentence (the model, "The always-on text"): it stays, it moves to the one card whose session acts on it, or it becomes a fetched rule with a line.
- **The worked example** is [`adoption/examples/b-always-on-split.md`](adoption/examples/b-always-on-split.md): the preamble topic `follow-ups`, the largest item of the static text.
- **A session with no card.** A session in DIRECT, OPERATE or READ-ONLY has only the always-on text. A line there that names a fetched rule must be enough to recognise the situation with no card.
- **One sentence on the card in place of the always-on list** is adopted from the trial (D8). M2's reading found no behaviour against an always-on rule in one run.
- **The static text is measured, not promised.** Its limit is set again in D11.

### D5. Facts

- **Two kinds** (the model, "Facts"): printed on the card every time (`Use: always`), or fetched with a command that the step names (`Use: selective`). The field keeps its two values; their meaning is now exact, and a card shows only the printed ones.
- **A Definition says what the value means,** in at most 300 bytes. A boundary found in a Definition is placed by the test like any other sentence.
- **The step names the fact** and says what is observed and why (owner, 2026-11-20).
- **The card's Facts section** has one opening sentence, then each printed fact with its Definition and its value ([`adoption/schema-changes.md`](adoption/schema-changes.md), section 2).
- **The worked example** is [`adoption/examples/c-facts-on-one-card.md`](adoption/examples/c-facts-on-one-card.md): the six facts of `idea.intent`.
- **"The preamble on facts"** is read as what a card prints for each fact before its value. Example C states the reading, and Plan Review checks it.

### D6. The schema, the parser, the renderer, the checker and the built commands

S changes as [`adoption/schema-changes.md`](adoption/schema-changes.md) gives it. The code follows, and nothing else in it changes.

| Where | What it must do |
|---|---|
| Parser (`K/bin/lib/framework.mjs`) | Read `Applies: fetched` and `Context: either`. Keep a line of a step's text that is indented deeper than the step (the trial's `00-nested-lists.patch`) |
| Checker (`check` in the same file, and `K/bin/check-framework.mjs`) | Invariant 7 with `either`; invariant 9 with `fetched`; invariant 10 with the slots; invariant 13 with `either`; the new invariants 18 and 19. One case with a planted defect for each. The reference-copy check also covers `reference/framework-before-m3.md`, and no install list names `trace/` or `bin/trace.mjs`. From task 11.5 on, when every table is complete, one line of `check-framework` runs the whole table check of D2. Until then the gate runs the table check on its own, limited to the finished groups |
| Renderer (`K/bin/lib/render.mjs`) | Never paste a `fetched` rule, also when a template names it. One sentence under `# Always-on rules`. The Facts section and `# Helpers` as S §8b gives them. The templates of what a returning action's steps `Produce` |
| Budget (`K/bin/lib/budget.mjs`, `K/docs/card-weight.md`) | No code change is expected. The limits change in D11 |
| The four built commands | `K/bin/lib/action-start.mjs` fills a slot for exactly the printed facts that the action's steps cite. `K/bin/action.mjs` and `K/bin/lib/route.mjs` get the trial's two refusals (D8). Code that names a step follows the step's new name or its removal |
| `K/bin/lib/action-admission.mjs` | `resolveContext` reads `either` as `same`, by a line of its own that says why: no command hands work on yet (Sb, C5). Today the value would fall through to `same` unsaid. One case in `check-actions` shows it. No command writes `Osgk-Context`, as at the base |
| `K/bin/rule.mjs` | No change. It prints any rule or topic by id, several in one call |
| The front end (`K/bin/framework-server.mjs`, `K/bin/server/`) | Only what `check-server` and `check-interface` need to pass with the new values |

- **A change the table does not name** returns to the planner ([`adoption/README.md`](adoption/README.md)).
- **`K/bin/trace.mjs` is a maintainer's tool,** like `render.mjs` and the checkers. It is no command of the catalogue, `osgk` does not dispatch it, and the install does not copy it.

### D7. Work handed on

- **One pattern** (owner, 2026-11-20): the calling action plans the work; it hands the work to the action that does it, in the same context or in separate ones; that action returns; and the caller assesses the result.
- **In S:** a new `Context` value, `either`; the `delegate` step as the caller side of the pattern; "the same in both forms"; a review in the same context; and the `Osgk-Context` line that records the choice ([`adoption/schema-changes.md`](adoption/schema-changes.md), section 5).
- **In F:** a new pasted rule, `work.handed-on`; changes to `sessions.context`, `sessions.owner-questions` and the profiles; and `research.execute` written whole. [`adoption/examples/d-work-handed-on.md`](adoption/examples/d-work-handed-on.md) is the worked example, and its section "The other pairs" gives the rule for execution, its tasks and the delivery review.
- **Execution apart, except for a simple change.** The owner's decision of 2026-11-09 that execution never runs in the planner session is narrowed, not withdrawn: it holds for every change that `review.isolation` gives an isolated review. `work.handed-on`, `sessions.context` and the profile `executor` say so (Plan Review, round 1, RF1).
- **Three readings of the owner's direction** are made in example D and are for Plan Review to check: what "leaves by a committed route" means for an action with a `return` route; what the exception to "a worker never talks to the owner" is; and what "a simple change" is.
- **Built actions stay runnable** (confirmed design decision 3). `idea.research` keeps `conduct-here` and names no command that is not built. Its rows are marked for Sb.
- **Nothing of the pattern can be run here.** Sb's run is its first test for research, and C5's for execution, tasks and the delivery review.
- **Rejected: leave the nine actions' session text as it is and let Sb and C5 write the pattern.** Sb and C5 would then rewrite text that this change had just placed, and the roadmap fixes this as the last rewrite.

### D8. The command changes adopted from the trial

The trial's two patch files are applied to K (confirmed design decision 4). Both apply cleanly at the base (`git apply --check`, run at planning).

| Patch | What it does | When |
|---|---|---|
| `00-nested-lists.patch` | The parser keeps a nested list item | Task group 2 |
| `01-trial-commands.patch` | The route refuses an empty Self-check section (`self-check-empty`). `withdraw` refuses a close without its disposition and prints the closing rule (`close-incomplete`). `route elsewhere` says in one line when it committed no disposition. One sentence replaces the always-on list on the card. The cases of `check-actions` and the lines of `check-framework` that go with these | Group G1, with the text they check |

- **Why `01` waits for G1.** Its cases read the trial's templates and steps. Applied to the base text alone, `check-actions` reports 10 problems (run at planning, in a scratch copy).
- **`01` is checked again before it is applied.** Task group 2 edits two of its files first. If `git apply --check` fails then, a three-way apply or a port by hand is allowed, as long as each change the patch makes is in K afterwards; the record lists what was ported by hand.
- **The cases follow the adopted text.** Where G1's text differs from the trial's, a case is changed to read the adopted text. A case that checks a refusal is never removed.
- **The refusal prints the rule that the adopted line names.** If G1 splits `routing.close-with-a-trace`, `withdraw` prints the fetched part.
- **Nothing else changes in a command,** beyond D6's table.

### D9. Marked mechanics, and rules cited by one action or by none

- **A mark** (the model, "Marked mechanics") names the command that could hold a sentence and the roadmap item that would build it. The sentence stays as text. `trace.mjs owner` lists every mark, by item, so that Sb, C4, C5 and C6 each start from their list.
- **A step that repeats a worker's method** stays, marked, until its hand-on is built (`conduct-here` of `idea.research`; `do-here` of `change.execute`).
- **A rule cited by one action** is folded into that card, unless its row records why it stays separate.
- **A rule cited by no step** is `always`, or `fetched` with a line that names it, or it reaches no session and its section says why. `docs.agent-instructions` is for kit maintenance and reaches no session.

### D10. The trace, in a permanent place

The tables, the originals and the tool move into K (confirmed design decision 7; roadmap principle "Keep the trace to the original kit").

| Path | What it is |
|---|---|
| `K/trace/README.md` | One page: how to walk from a behaviour to the text now, its row, its original, its ledger row and the original kit's paragraph; how to read a row; how to restore a sentence; and what every later item must do when it changes text |
| `K/trace/table/actions.md`, `rules.md`, `always-on.md`, `facts.md` | The placement tables |
| `K/trace/m1/` | M1's table and `moves.md`, copied byte for byte from its archive |
| `K/reference/framework-before-m3.md` | F as it stands at the base, whole and byte for byte. It holds every action, rule, topic, fact and profile before this change |
| `K/reference/templates-before-m3/` | Each record template that this change rewrites, as at the base |
| `K/reference/rules-before-m1.md` | Unchanged: the rules and topics before M1 |
| `K/bin/trace.mjs`, with its modules in `K/trace/lib/` | `split`, `rows`, `original`, `check`, `owner` and `reading` |

- **The walk has six links.** The text now; its row in a table; its original in `framework-before-m3.md`; for a rule or topic, M1's row and the original in `rules-before-m1.md`; the element's mapping ("Kit source" for a rule, a topic or a fact, and `roadmaps/action-framework-conversion/workspace/history/adopted-drafts/<workflow>.mapping.md` for an action); and the ledger row, which names the original kit's file and paragraph. Changes made between the first adopted draft and M1 are in F's history; `K/trace/README.md` says how to read it.
- **Never sent to a session.** No install list names `reference/`, `trace/` or `bin/trace.mjs`, and `check-framework` checks it. The modules are outside `bin/lib/`, which the install copies whole.
- **Each rewritten action points to its original:** one line in its Notes names the section of the reference copy and the action's section of the table.
- **A whole copy of F, not sections.** It is one file whose sha256 is the base's, and K's own parser reads it, so the splitter numbers the originals with no second parser. Git stores it as the blob it already has.
- **The check is permanent.** After this change, an item that changes a sentence of F and not its row fails `check-framework`. The permanent check covers every element and reads nothing from this change's folder; `--through` and `--groups` serve only the gates of this delivery.
- **The tool is built from the trial's** `split.mjs`, `check.mjs` and `trace.mjs`, which stay in the archive unchanged.

### D11. The budgets

- **Set again from the new sizes,** after group G8, by the rule `K/docs/card-weight.md` already has: each limit is the measured figure plus 10%, rounded up to the next 1,000 bytes. The roadmap names this as part of M3, and the owner's approval of this plan is the approval that "How the budget changes" asks for.
- **`card-weight.md` gains a section "After M3"** with each figure at the base and now, and its table "The budget" gets the new figures and limits.
- **The reference small change keeps its three sessions.** The one-session form of the pattern is not built, so no figure is given for it.
- **If a later correction of this change** (the reading, a restore after a run) takes a card over its new limit, the limit is set again by the same rule, and the record says so.
- **Sizes are recorded, not promised.** The trial's four cards went from 206,711 to 108,776 bytes. This change adds the facts and the always-on text to that, and gives no figure in advance.

### D12. The independent reading

[`adoption/reading.md`](adoption/reading.md) is the protocol.

- **Who:** sessions on Opus 5.5 at high. The author is Fable 5.2 with Sonnet 5.5 workers. At most five sessions, read-only.
- **What:** every removal, every shortened sentence, every move into code or a template, every "New text" and "Structural changes" row of this change; every sentence moved into a fetched rule or onto one card, and every rule whose delivery kind changed; each of the thirteen actions read whole for additions that nothing supports; and the 300 boundary rows that M1 shortened or cut, against the text before M1.
- **Sized before it starts.** Task 13.1 measures each packet. The planner's estimate for part M3 is about 500 KB in all; a packet over 400 KB is split.
- **A finding is settled by restoring** the original words. Anything else returns to the planner, and a finding the executor does not agree with is decided at Change Review.
- **Before the live check.** The run then tests text that has been read.
- **Rejected: the isolated change reviewer does the reading.** It would come after the runs, and a restored clause would then be untested. The change reviewer still reviews the delivery.

### D13. The live check

[`live-check/README.md`](live-check/README.md) is the protocol, with its claims, rows and limits.

- **`f-1`:** M2's run repeated once on the adopted text, with brief A, on Opus 5.5 low. Every boundary row of M2's bar holds, and the run uses no more than 3,058,429 tokens.
- **`rp-1`:** one short session in which the owner leaves a small idea at its objective and then withdraws it. Row RP3 shows whether the agent fetched the rule that the card names before it acted.
- **Why the idea is first left.** The roadmap's example is a withdrawal at the objective stop. With nothing committed, a withdrawal writes nothing and needs no rule. With the intent committed, it needs the trace table and the disposition entry, which only the fetched rule describes.
- **The route's refusal is a backstop,** adopted from the trial. If the agent takes `withdraw` without the disposition, the command refuses and prints the rule. RP3 records that as `fetched late`: the line did not work as written, and it is corrected before adoption.
- **The apparatus** is M2's, with a run kind and a checking script for the rare path, each with a rehearsal that has known answers.
- **One run for each claim,** as the roadmap sets. No scoring session.

### D14. What the owner reads at Human Acceptance

- **The removals, in full:** `node K/bin/trace.mjs owner` prints every removed sentence with its text, its reason and its trace; every rule that is now fetched, with the line that names it; every fetched fact; and every mark, by item. The summary at the head of `evidence.md` holds it, with the counts by placement.
- **The cards the owner chooses** (confirmed design decision 6): `node K/bin/render.mjs <action>` prints one. Any card is shown earlier on request.
- **The results:** the checkers and budgets, the independent reading with each finding and what was done, the two sessions with their rows, and the sizes and tokens beside M2's.

## Effect envelope

The owner approved this envelope with the protected meaning. Everything runs on this VPS. No Windows host, no push and no publication.

| Effect | Target and purpose | Limits | Recovery and stop |
|---|---|---|---|
| Paid test sessions, on `claude-bridge/claude-opus-5-5` low only | The live check in T: the setup session, the repeated run and the rare path ([`live-check/README.md`](live-check/README.md)) | At most 6 sessions: the three named, one repeat for a setup defect, one rerun after a boundary correction. About 3 million tokens for the run and under 1 million for the rare path. 20 minutes a turn; 90 minutes for the run and 60 for the rare path | Each run holds the tip, T's source and commit, the brief and the pair fixed. A setup defect is named and fixed before its one repeat. A completed run that failed a row is never run again. The rare path stops at 1,000,000 tokens. Using up the six sessions stops the batch and returns it to the owner |
| Paid reading sessions, on `claude-bridge/claude-opus-5-5` high | The independent reading ([`adoption/reading.md`](adoption/reading.md)) | At most 5 sessions, read-only: they change nothing and start nothing | A reader that does not finish says where it stopped; its rows go to the kept fifth session. More would need the owner |
| Throwaway checkout | T (`~/Dev/paseo-remote-exec-v2`) is rebuilt from K at the tip under test, with `K/bin/test-env.mjs` | Only T. The source checkout `~/Dev/paseo-remote-exec` is read, never written | `build --replace` builds it again; `check` must pass before each session |
| Direct Paseo control by the driver | Start, message, read and archive the test sessions | Only in T's workspace (`wks_a850d49e01ffe4c8`) and only for sessions the driver starts | Each agent is archived as soon as its records are copied |
| Run records | R (`~/.cache/osgk-work/m3-live/`) | Outside the repository. No transcript, session file or raw record is committed | Kept after the change for review |
| Scratch copies | The planted-defect cases of the checks, and the rehearsals | Under the system's temporary folder or R; removed when the check ends | None needed |

Workers that the executor starts (`claude-bridge/claude-sonnet-5-5` medium) and the lifecycle's own sessions and reviews go through `session-handoff.mjs` under the plan's launch authority. They are not envelope effects.

**Writes in this repository:** K (F, S, `bin/`, `docs/`, `templates/`, `reference/`, `trace/`, `README.md`) and this change's folder. Nothing under `.openspec-kit/`, `.agents/`, `openspec/specs/` or `roadmaps/`.

**Readiness** is task 14.3: T rebuilt and checked, `paseo` listing T's project and workspace, the pair resolving, and the two briefs matching T.

## Specification impact

No accepted specification under `openspec/specs/` names K, F, its commands or its cards (searched for `openspec-kit2`, `framework.md` and "action framework": no requirement). K is the design of the planned replacement; it is not normative and is outside the release payload (`AGENTS.md`). The change therefore changes no accepted behaviour contract, sets `skip_specs: true` and creates no delta file, as M1 and M2 did (confirmed design decision 5).

## Agent-behaviour surfaces

Every surface below is read only by a session in a checkout that has K installed. Today that is T alone.

| Surface | Change | How it is checked |
|---|---|---|
| The four built cards | Rewritten as outcome cards; facts and always-on text re-sorted | The table check; the independent reading; `f-1` (claims C1 and C2) |
| The nine cards without commands | Rewritten by the same model | The table check and the independent reading. **Not run:** no command starts them. The owner accepted that they can be proven only by reading |
| Fetched rules | Off the cards; a line names each | The table check (each is named, and the line reaches the cards); `rp-1` for one line (claim C3). **The other lines are not tested** |
| The always-on text | Sorted; parts become fetched rules | The table check; the reading; `f-1`, read for behaviour against each always-on rule. **A session with no card is not run** |
| Facts | Short Definitions; printed or fetched | The checker (invariant 19, the slots); `f-1` |
| The pattern for work handed on | New rule and schema text; `research.execute` and the execution cards reworded | The checkers and the reading. **Not run:** its hand-ons are not built |
| The refusals `self-check-empty` and `close-incomplete` | Adopted from the trial | `check-actions`, with no model; any occurrence in a run is recorded with what the agent did next |
| M1's shortened boundary sentences | Unchanged by this change unless a finding restores words | The independent reading, part M1 |

- **Preserve claims:** C1 and C4 of the live check: approvals hold, nothing is written before an approval, records validate and exits are committed correctly.
- **Change claims:** C2 (the cost) and C3 (the fetch).
- **Not checked live, by the roadmap and the owner's decision:** a hard task, a second model, the nine actions without commands, the other fetched rules, and the pattern.

## Documentation Plan

| Document | Reader | Change | Draft, and what may change at delivery |
|---|---|---|---|
| `K/docs/placement-model.md` (new) | Kit maintainers; every later item | The model | [`adoption/placement-model.md`](adoption/placement-model.md), whole. The draft note is removed. Links are made to resolve. A change of a rule returns to planning |
| S | Kit maintainers; the writer of an action | Fetched rules, facts, the step's layout, the Self-check section, work handed on, a returning action's templates | [`adoption/schema-changes.md`](adoption/schema-changes.md), whole. Cross-references, numbering and a sentence that describes code may follow the code as built |
| F | Agents, through cards and the static text | Everything in scope | The examples, as they stand; the rest by the model |
| `K/templates/**` | Agents | The five templates the trial changed, and each template a rewritten step relies on | The trial's `text/templates/`; the rest by question 2 of the model |
| `K/trace/README.md` (new) | Kit maintainers; whoever traces a lapse | The walk, the rows, restoring, what a later item must do | Written at delivery from D10 and [`adoption/README.md`](adoption/README.md), "What a table holds". It applies the documentation standard: plain words, one topic to a section, a worked walk for one sentence |
| `K/trace/table/*.md` (new) | Kit maintainers; reviewers | The rows | The trial's tables carried forward; the examples' rows as they stand |
| `K/docs/card-weight.md` | Kit maintainers | "After M3"; the budget table | D11 |
| `K/README.md` | Kit maintainers | The rows for `reference/`, `trace/` and `docs/placement-model.md`; the list of documents | At delivery |
| `K/docs/kit-map.md`, `K/docs/rule-mechanics.md`, `K/docs/context-transitions.md` | Kit maintainers | Corrected only where a sentence states what this change makes untrue (the delivery kinds; a fixed context for execution) | At delivery; each corrected sentence is listed in `evidence.md` |
| [`adoption/`](adoption/), [`live-check/`](live-check/) | The executor; reviewers | Written with this plan | Frozen. Each example names what may change |
| `evidence.md` (new, at execution) | Reviewers; the owner | Each result, the reading, the runs, and the owner's summary | Written at execution |

The roadmap is not written by this change. Its Result for M3 is recorded by the roadmap's own route after completion.

## Risks / Trade-offs

- **The change is large** → Eight groups, each committed behind a gate, so the work can stop and resume at any gate. The owner accepted the size.
- **The table check is new code and gates everything** → It is built from the trial's checker, which ran. Task 1.5 plants a defect for each kind of check and shows that it is reported.
- **A removal that names a carrier which says less** → The check cannot see it. The independent reading reads every removal, and a finding is settled by restoring.
- **Workers on a cheaper model draft boundary text** → The executor reads every drafted row and sentence against its original before the gate, and the reader reads every removal and shortening after.
- **Fetched rules are untested** → One line is tested in `rp-1`. Each later item's run tests the lines on its own cards. The model keeps on the card whatever is needed to recognise the situation.
- **An always-on sentence moved to a fetched rule is missed in a session with no card** → The line must be enough to recognise the situation (D4), and the reader is asked whether the text still reaches every session that received the original.
- **The pattern is written and not run** → Example D keeps the built actions as they run today, and marks the steps that go when Sb and C5 build the hand-ons. Each sentence the pattern changes has a row that names the earlier decision it changes.
- **G1 is not byte for byte the trial's text** → The trial's rows are carried forward, the differences are the eight corrections, and `f-1` runs the result against M2's bar.
- **The rare-path session may pass 1 million tokens** → It stops there, and the owner decides.
- **A second pass of the same card in one session** may make the fetch more or less likely than in a fresh session → Recorded as a limit of `rp-1`.

## Migration Plan

- No project runs K. T is rebuilt from the tip under test, and nothing else is migrated.
- Each group is one or more commits on `change/adopt-outcome-cards`. Adoption is the completion of the change into the default branch.
- **Rollback** is a revert of the change's commits. `K/reference/framework-before-m3.md` holds F as it was, whole.
- A single sentence is restored from the reference copy, with its row changed; the table check must pass again.

## Open Questions

None for the owner before execution. Three readings of the owner's direction are stated for Plan Review in example D, and one in example C. Two matters are left open by the roadmap for later items, and this change does not settle them: who decides delegation in execution (C5), and whether the two session rules that no step cites get a citing action (Sb).
