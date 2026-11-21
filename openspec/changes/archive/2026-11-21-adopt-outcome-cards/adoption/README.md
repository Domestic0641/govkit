# The adoption: what was fixed with the plan

This folder holds what the plan of change `adopt-outcome-cards` (roadmap item M3) fixed before execution: the placement model, the schema text, one worked example of each new element, the groups and the reading protocol. The executor writes everything else by them, group by group.

Short names: **K** is `openspec-kit2/`; **F** is `K/framework.md`; **S** is `K/schema/action-schema.md`; **the base** is `main@46e1b8689`; **the trial** is `openspec/changes/archive/2026-11-20-trial-outcome-cards/trial/`.

## What is here

| Path | What it is | Where it goes |
|---|---|---|
| [`placement-model.md`](placement-model.md) | The test for where each sentence lives, with the rules for fetched rules, the always-on text, facts and marks | `K/docs/placement-model.md` (task 3.1) |
| [`schema-changes.md`](schema-changes.md) | The text that changes S | S (task groups 2, 4, 6 and 7; the file says which section goes when) |
| [`examples/a-fetched-rule.md`](examples/a-fetched-rule.md) | A special part of a pasted rule becomes a rule the agent fetches | F, in group G1 |
| [`examples/b-always-on-split.md`](examples/b-always-on-split.md) | A preamble topic is sorted, and parts of it become fetched rules | F, in group G2 |
| [`examples/c-facts-on-one-card.md`](examples/c-facts-on-one-card.md) | The facts of one card: sorted, defined in one or two sentences, named by the step | F and the renderer, in group G3 |
| [`examples/d-work-handed-on.md`](examples/d-work-handed-on.md) | The pattern for work handed on, written for research | F, in group G4; applied to execution in G6 |
| [`groups.md`](groups.md) | The eight groups, their order and every element of each | The order of task groups 4 to 11 |
| [`reading.md`](reading.md) | The protocol of the independent reading | Task group 13 |

Each example says what the executor may change in it. Everything else in an example is applied as it stands.

## What a table holds

The tables are `K/trace/table/actions.md`, `rules.md`, `always-on.md` and `facts.md`. `K/trace/README.md` explains them to a maintainer (task 3.2). The executor carries the trial's two tables forward into them and writes the rest.

- **One section for each element:** an action, a rule, a preamble topic or a fact, under a heading `## <id>`. A rule with `Applies: always` at the base is in `always-on.md`, with the topics.
- **The head of a section** says in one or two lines what became of the element as a whole: unchanged, rewritten, now `fetched`, split, folded into a card, or new. For a rule whose delivery kind changed it states both: "Applies: `pasted` at the base, `fetched` now".
- **One row for every sentence** of the element as it stands at the base, numbered as `node K/bin/trace.mjs split <id>` prints them. A row may cover a run of sentences that share one placement.
- **Four cells:** Sentences; Placement; "What holds it now, and why"; Trace.
- **A table "New text"** under the rows lists each sentence of the element's text now that no sentence of the base stands behind, with why it was added and its source: the owner's direction with its date, or a design decision of this change.
- **A table "Structural changes"** in the head of an action's section lists every difference between the action's fields at the base and now: Context, Profile, the steps and their type, and each step's `Ref`, `Produces`, `Stop`, `Ask`, `Options`, `Invokes`, `Then` and `Blocked if`; Records; and each route's name, kind, target, `Decided by` and Information. Each has its reason and its source.
- **A new rule** has a section with no row: its head names the rule and the sentences it holds, and the line that names it if it is `fetched`.

### Placements

| Placement | Meaning |
|---|---|
| `card · kept` | In the step, word for word. `card (<action>) · kept` names the card when a sentence of a rule, topic or fact moves onto one |
| `card · shortened` | In the step, in fewer words or joined with another sentence. The reason cell says what was cut and what holds it |
| `rule · kept` | In the same rule or topic, word for word. `rule (<id>) · kept` names another rule that now holds it |
| `rule · shortened` | In the same rule or topic, reworded. `rule (<id>) · shortened` names another rule |
| `rule · restored` | In the same rule or topic, with words put back from its original before item M1. The reason cell quotes them and names the finding of the independent reading |
| `fact · kept`, `fact · shortened` | In the fact's Definition |
| `template` | A heading or a question in a record template, which the row names |
| `code` | A built command does it or refuses it. The row names the command, and the author has read its code |
| `removed · repeats` | Removed. Other text that the same session reads says it. The row names the rule and paragraph, or the step. It may name a fetched rule only when the line that names that rule stands where the sentence stood |
| `removed · held` | Removed. A command, a record, a template or an exit holds the purpose. The row names it |
| `removed · unprompted` | Removed only because a capable model does it unprompted |

The trial's `rule · on demand` and `later` are not placements any more ([`placement-model.md`](placement-model.md), "What became of the trial's two open categories").

A reason cell may end with a mark: `Mark: <command id> (<item>): <what the command would do>`.

### The Trace cell

- Required for every removal, every shortened or restored sentence, and every move into code or a template.
- It names ledger rows (`planning R1213`), which `trace.mjs rows` prints; or, where a sentence has no original in the old kit, the decision that added it: the owner's direction with its date, or the change and its design decision.
- A sentence that is kept word for word needs none. Its element's own mapping covers it: the "Kit source" field for a rule, a topic or a fact, and `roadmaps/action-framework-conversion/workspace/history/adopted-drafts/<workflow>.mapping.md` for an action.

## The gate between groups

A group is finished, and the next may start, when all of these hold at one commit:

1. `node K/bin/trace.mjs check --through G<n>` reports `0 problems`. It checks every element of the group and of every earlier group ([`../design.md`](../design.md), D2, lists what it checks). Elements of later groups are reported as "not started", which is no problem.
2. `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` report no failure on K.
3. `node K/bin/render.mjs --sizes` shows no card and no total over its limit. The limits are those of the base until task group 12 sets them again. A card of a later group that is over its limit only because the renderer now shows more on it (the templates on a returning action's card) is recorded and does not stop the gate. It must be within its limit at its own group's gate.
4. The executor has read every row of the group that a worker drafted.

The executor records the commit and the four results in `evidence.md`, under the group's name, and commits the group. A problem that the executor cannot solve inside "What the executor decides" below returns to the planner.

## What the executor decides, and what returns to the planner

**The executor decides**, by the model and the examples:

- the placement of each sentence that no example places, and its reason and trace;
- the wording of a step, within the row's placement: a `shortened` sentence keeps every condition, exception, limit, actor and "never" of its original;
- which rule is split and where, by the five tests for a fetched rule and the split rules, and the id and Summary of a new rule;
- which facts are printed and which are fetched, by "Facts" of the model;
- each mark.

**It returns to the planner** when:

- a rule of the model, of `schema-changes.md` or of an example has to change, beyond what the example permits;
- a stop, a required record, an exit, or what an action may write would be reduced, or a route's kind or target would change, except where example D, "The other pairs", names the change;
- a built command would need a change that [`../design.md`](../design.md), D6 and D8, does not name;
- the model gives two answers for a sentence, and they differ in what an agent would do;
- a finding of the independent reading cannot be settled by restoring the original words.

**Restoring is always allowed.** The executor may put a sentence back as it stood at the base, or put back words from the original before M1, at any time. The row says so.

## Corrections from the trial's run and review

The four trial actions are adopted as the trial left them, with these corrections. Each comes from the trial's record (`openspec/changes/archive/2026-11-20-trial-outcome-cards/`: `findings.md`, `evidence.md`) or from the owner's direction of 2026-11-20. Group G1 applies 1 to 6; G2 applies 7; G3 applies 8.

1. **The trial's two open categories are closed.** Every row `rule · on demand` and every row `later` gets a placement of this model.
2. **`planning.compose-existing` is not fetched.** The run's reading found that its condition "is a matter of reading": composing what exists is the ordinary way to a solution, so tests 1 and 2 for a fetched rule fail. Only `change.propose` cites it. It is folded into the step `what-solution` of that card, by "Rules cited by one action or by none".
3. **What a `became` close needs is on the ordinary path.** `change.propose` closes the idea as `became` on its ordinary route, and the Records field cited `routing.close-with-a-trace` for "Other open items" where no step printed the rule (`findings.md`, RF1). Paragraphs 5 to 7 of that rule ("Other open items") are therefore not fetched. The executor places them by the test: in the disposition template, in a rule that the closing steps cite, or on the card. Whatever holds them reaches the card of `change.propose` with no fetch. The rest of the rule, the trace table of the three rare closes, is `fetched`, and the lines "Rare paths" of the two cards name it.
4. **The refused `became` disposition.** The one refusal of the run was a disposition entry that lacked its `outcome` and `target` header lines. The route refused and named them, which cost one call. The executor reads the code of `record-header`. If the helper can write the two lines when asked, the item "Records" of `write-meaning` names how, as new text with this finding as its source. If it cannot, no text is added and the row is marked for the helper (`Mark: record-header (after cutover)`).
5. **A step that no longer exists is named nowhere.** The Definition of command `active-change-paths` names the removed step `review-solution`. After each group the executor searches K (F, the templates, the documents and the messages in `bin/`) for the name of every step that the group removed, and corrects each place. A change to a command's Definition is listed under "Other text changed" in `rules.md`, with its reason.
6. **The trial's marks get the new form.** The two rows marked `M3:` become `Mark:` rows with their command and item.
7. **"How to work this action"** (preamble topic `how-to-work`) still says "Read the always-on rules first". Example B corrects the line.
8. **Facts.** The trial left them out. Example C and group G3 rewrite them, and the steps of the four cards get their fact wording there.

What the run did not test stays untested by reading alone: no on-demand rule was printed in the trial's run, because no condition for one arose. The rare-path session of this change tests one fetched rule ([`../live-check/README.md`](../live-check/README.md)).

## Workers

The executor may hand bounded, independent work of a group to workers (role `delegated-worker` of [`../model-roles.yaml`](../model-roles.yaml)): for example the rows of rules that no example touches, or the lookup of ledger rows. Each worker gets the model, the example that applies, the element ids and the output of `trace.mjs split` for them, and returns rows and text as a draft. The executor reads every drafted row and every drafted sentence against its original before the gate, and it alone commits.
