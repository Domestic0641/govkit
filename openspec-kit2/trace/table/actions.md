# Table: the thirteen actions

One section for each action. A row names sentences of the action's Purpose and steps as they stand in the reference copy (`../../reference/framework-before-m3.md`); `node openspec-kit2/bin/trace.mjs split <action id>` prints them with their numbers. [`../README.md`](../README.md) explains the columns, the placements and the walk back to the original kit.

## idea.intent

Element trace: `history/adopted-drafts/planning.mapping.md`, section `idea.intent`. Rewritten as an outcome card: seven steps become four. `read-context` joins `develop-objective`; `review-objective` and `review-intent` become the list "A sound objective" and the Self-check section of the intent entry.

Structural changes:

| Field | Change | Why | Source |
|---|---|---|---|
| Step `read-context` | Gone. Its judgment is the item "Read before you ask" of `develop-objective`, which takes its facts and the helper `openspec-show`. Its Ref `sessions.planner-session` goes with it | "Read first" keeps only judgment: the start command prints what the step listed. The start command refuses a start outside the target's planner session and names that session, and the always-on rule `sessions.planner` states "One session … Never two" | owner, 2026-11-20 (the model, "The patterns the model applies"); roadmap item M2 |
| Step `review-objective` | Gone, with its Ref `review.rigor`. Its criteria are the list "A sound objective" of `develop-objective` | One list for each artifact: the author works to the list that the step checked. No record is reduced that a later reader needs: the route refuses the intent entry while its Self-check section is empty | owner, 2026-11-20 (the Self-check section) |
| Step `review-intent` | Gone, with its Ref `review.rigor`. The item "Compare" of `write-intent` and the Self-check section of the intent entry hold it | A Self-check section in place of a step in which the action reviews its own work | owner, 2026-11-20 (the Self-check section) |
| Records | `idea-ledger` › review is gone | Both steps that produced it are gone. The intent entry's Self-check section is the fidelity proof, and the route refuses the entry while it is empty | owner, 2026-11-20 (the Self-check section) |
| `develop-objective`, Ref | `project.inventory`, `project.context`, `project.spec-text`, `idea.summary`, `follow-ups.new-ideas` and `openspec-show` are added | They come from `read-context`, whose reading this step now holds | owner, 2026-11-20 (the model, "The patterns the model applies"); roadmap item M2 |
| `develop-objective`, Ref | `routing.follow-up-outcomes` is added | The item "Overlap, found up front" uses its paragraph "Proposed ideas". At the base `approve-and-pursue-now` cited the rule | placement model, question 4 |
| `develop-objective`, Ref | `research.sources-and-depth` leaves | The step says "at a depth proportional to the idea's uncertainty and consequence" itself. The rule governs research, which `idea.research` plans; no other sentence of it applied here | placement model, question 4 |
| `approve-and-pursue-now`, Ref | `planning.protected-meaning` and `routing.follow-up-outcomes` leave | Both are still on the card: `develop-objective` cites them. The step names `planning.protected-meaning` in its item "The pattern" | placement model, "A card pastes a rule whole" |
| `approve-and-pursue-now`, Ref | `routing.close-with-a-trace` leaves | The rule is `fetched`. The line "Rare paths" names it and the command | design D3; owner, 2026-11-20 (special rules are fetched) |
| `approve-and-pursue-now`, Ref | `sessions.context` leaves at M3; restored by item Sb | Restored: Sb built the reset, which is named to the route's command with `--reset fresh --reason` (placement `command`). The rule's `Applies` is `pasted`, and its paragraph "Resume is the default" applies at every route, as on the seven other cards that paste it at their route steps | roadmap `action-framework`, item Sb; change `routes-that-start-sessions`, design D7 (owner, 2026-11-21, "B") |
| `approve-and-pursue-now`, Ref | `follow-up` leaves | The start command prints the list the step asks about (fact `follow-ups.raised`). The card still shows the helper, which `write-intent` cites | placement model, question 4 |
| `record-evidence`, Ref | `evidence.validate-relative-to-claim` leaves | What a supplied report holds, with observed kept apart from inferred, is in the template `research` › report, which the card shows | placement model, question 2 |
| Options, Stop, Ask, Mutates, Blocked if, Produces of the steps that stay; the routes | none |  |  |
| `develop-objective`, Ref | `planning.project-context` is added | The boundary on the project's own context was four sentences of the Definition of fact `project.context`, which the card printed. It is a pasted rule now, and each step that cites the fact cites it | owner, 2026-11-20 (a fact's definition says what its value means); design D5; example C |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1–3 | card · kept | The Purpose is unchanged. | |
| read-context 1 | card · shortened | "Read before you ask" in `develop-objective`. The list of what to read is cut: the start command fills the fact slots `project.inventory`, `project.context` and `idea.summary` and the open-items block, which shows a re-entry and what changed. | planning R294, R296, R297, R298, R299a, R9b |
| read-context 2 | card · shortened | "Compare the objective with every idea's summary" under "Overlap, found up front". The summaries are in the fact slot `idea.summary`. | planning R1214 |
| read-context 3 | card · shortened | "Read in full, with their scenarios, the specs and existing changes the objective rests on, rather than the inventory line", then the call for the fetched fact, then "For a very large spec, read the requirements that match the objective with their scenarios, and say so." One sentence is two, around the call. Judgment the start command's output cannot hold. | planning R300 |
| read-context 4 | removed · repeats | `planning.explore-stance`, "Ground it in the project": inspect before asking, and never ask the owner to repeat what can be verified. | planning R168a |
| read-context 5 | card · shortened | "Compare the objective with … the proposed ideas". The list is in the fact slot `follow-ups.new-ideas`. | owner 2026-11-16 (designs D11, D12 of change `design-routing-follow-ups-and-focus`) |
| read-context 6–7 | card · kept | | |
| develop-objective 1 | card · shortened | The first sentence of `develop-objective`. The list of the objective's parts is cut from the sentence: the intent template's headings hold it, and the list "A sound objective", items (a) to (c) and (g), states what each must be. | planning R40, R167, R195, R1026 |
| develop-objective 2 | card · kept | In `develop-objective`, after "What you decide". | |
| develop-objective 3 | card · kept | The owner's decision boundary (A3; B1b H1 kept it). | |
| develop-objective 4 | card · shortened | "Before the stop, check the objective against this list" and, in `approve-and-pursue-now`, "Present one finished objective, with the recommended defaults". | planning R199, R1044 |
| review-objective 1 | card · shortened | The list "A sound objective", (a) to (h), in `develop-objective`: one list, used when developing and when checking. "Sensitive content" is cut from the list: the always-on rule `records.privacy` holds it. "The assessment the reviews use" is cut: `review.rigor` is for a review entry, and this action writes none now. | planning R199, R201, R202, R1030, R1034, R1066 |
| review-objective 2 | card · shortened | "Correct what falls short when the correction stays inside what the owner has said, and raise the rest at the stop." "Do not expand the objective for a nonblocking opportunity" is cut: item (d) and `planning.minimum-sufficiency` hold it. | planning R204, R205, R1067 |
| review-objective 3 | removed · repeats | Each card states its own layer: "Overlap, found up front" here and "Overlap of the solution" in `change.propose`. | planning R1219 |
| approve-and-pursue-now 1 | card · kept | | |
| approve-and-pursue-now 2 | card · shortened | "Present one finished objective … as the intent entry would record it, with its likely value, and say that approval creates no change and authorizes no implementation or external effect." The other parts in the list are cut: the intent template's headings hold them. "Likely value" stays, because the template has no heading for it. | planning R376, R215, R1046 |
| approve-and-pursue-now 3 | card · kept | | |
| approve-and-pursue-now 4 | rule (planning.protected-meaning) · shortened | "The pattern": approval is the owner's explicit yes to what was presented, in their own message. That a different shape needs a new approval is sentence 17, kept. | planning R392a, R1156, R220 |
| approve-and-pursue-now 5 | removed · repeats | `planning.protected-meaning`, "What is not consent", and `owner.authority`, "Advisory, direction and existing grants". | planning R1156 |
| approve-and-pursue-now 6 | card · kept | | |
| approve-and-pursue-now 7 | rule (routing.close-with-a-trace) · kept | "At the approval stop". The card names the path in one sentence and says to print the rule and show its trace table at the stop, before the owner's choice is final. | |
| approve-and-pursue-now 8–11 | rule (routing.close-with-a-trace) · kept | "Overlap with an item of another idea's sequence". The card says to print the rule before a split is proposed. | |
| approve-and-pursue-now 12 | rule (routing.close-with-a-trace) · kept | "At the approval stop". | |
| approve-and-pursue-now 13 | rule (routing.close-with-a-trace) · shortened | "At the approval stop": "shown here" becomes "shown at the stop", and the rule's own name is dropped. | owner 2026-11-15 (change `design-routing-follow-ups-and-focus`, confirmed meaning) |
| approve-and-pursue-now 14 | removed · repeats | The always-on topic `follow-ups`, "Asking", says to ask about every unconfirmed follow-up in one list at the action's next stop, and the fact slot `follow-ups.raised` prints them. The proposed ideas brought forward are in "Overlap, found up front", and the Ask asks for the answers. | owner 2026-11-16 (design D10, D12 of change `design-routing-follow-ups-and-focus`) |
| approve-and-pursue-now 15 | rule (routing.open-items-at-a-close) · shortened | "Cleanup", which is in that rule now: the orphaned follow-ups are listed at the stop that closes an idea. The line "Rare paths" names the rule for a closing path, and the stop of a pursued or left idea closes nothing. | owner 2026-11-16 (design D10 of change `design-routing-follow-ups-and-focus`) |
| approve-and-pursue-now 16 | removed · repeats | Sentence 17, kept, and `planning.protected-meaning`, "Write only what was confirmed … Wording corrections". | owner 2026-11-02 (A3; B1 design input) |
| approve-and-pursue-now 17 | card · kept | | |
| write-intent 1–3 | card · kept | | |
| write-intent 4 | template | `idea › intent`, "Self-check", "Differs from the approval". | planning R232, R1048 |
| write-intent 5 | card · shortened | "No later review covers the intent, so this section is its fidelity proof." | planning R1213 |
| write-intent 6 | card · kept | | |
| review-intent 1 | template | `idea › intent`, "Self-check": what was checked, and how the written entry differs from what the owner approved. The route refuses the entry while the section is empty (design D8). | planning R1213 |
| review-intent 2 | card · shortened | Joined with write-intent 5. | planning R1213 |
| review-intent 3 | removed · repeats | Sentence 17 of `approve-and-pursue-now`: the wording is the agent's under the approval. `write-intent` 3 names the shape a repair must stay inside. | owner 2026-11-02 (A3) |
| record-evidence 1 | card · shortened | The first clause is kept. What a supplied report holds is cut: the template `research › report` says it. | planning R179, R727 |
| record-evidence 2–3 | card · kept | | |

| New text | Why | Source |
|---|---|---|
| `develop-objective`: "Separate them with the owner. … A done item is a must-have when the objective is not achieved without it. … Every other done item is a nice-to-have, which a solution may leave out for a stated reason. … Mark each done item as one or the other. … and every done item is marked must-have or nice-to-have" | The objective's done items are each marked, so that a solution may leave a nice-to-have out for a stated reason | placement model, "Must-haves and nice-to-haves"; roadmap item M2 (owner, 2026-11-20, Human Acceptance of the trial cards) |
| `develop-objective`: "Before the stop, check the objective against this list." | The author works to the list that `review-objective` checked | placement model, "One list for each artifact"; roadmap item M2 |
| `approve-and-pursue-now`: "The stop follows the pattern of `planning.protected-meaning`." | The pattern is stated once, in the rule | placement model, "One pattern for the three approvals"; roadmap item M2 |
| `approve-and-pursue-now`: "Three paths are rare: route the idea to an existing idea or target that it overlaps, withdraw it, or split the work with an item of another idea's sequence. … When the owner weighs or chooses route elsewhere or withdraw for an idea that has committed records, or before you propose a split, print `./osgk rule routing.close-with-a-trace routing.open-items-at-a-close` (run plainly: no pipe, head, tail or redirect) and show the trace table at this stop, before the choice is final." | The line that names the fetched rule, and with it the pasted rule that a close needs | owner, 2026-11-20 (`owner-direction.md`, "The next phase": special rules are fetched by the agent); design D3 |
| `approve-and-pursue-now`: "The withdraw route refuses a close that lacks its disposition entry." | The boundary holds even if the rule is not fetched: the command refuses and prints the rule | design D8 (`close-incomplete`) |
| `write-intent`: "Fill the entry's Self-check section … and the route refuses the entry while the section is empty" | The Self-check section takes the place of `review-intent` | owner, 2026-11-20 (the Self-check section); design D8 (the route's refusal) |
| `develop-objective`: "The Facts section holds what the start observed, so that the conversation builds on what the repository holds: … (`project.inventory`), … (`project.context`), … (`idea.summary`) … (`follow-ups.new-ideas`)." | The step names each fact it uses and says why | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `develop-objective`: "`./osgk openspec-show <name>` prints one." | The command for the fetched fact | The same |
| `approve-and-pursue-now`: "`follow-ups.raised` lists the follow-ups this idea raised, as the start saw them. … Ask about those still `unconfirmed`, and any you added since, in one list with one question (always-on topic `follow-ups`, "Asking")." | The step names the fact it uses | The same |

## idea.research

Element trace: `planning.mapping.md`, section `idea.research`. Rewritten as an outcome card: six steps become five. `conduct-where` joins `plan-questions`. `review-research` stays a step, because it checks returned work. `conduct-here` and `plan-questions` are marked for item Sb in group G4 (example D).

Structural changes:

| Field | Change | Why | Source |
|---|---|---|---|
| Step `conduct-where` | Gone. Its judgment is the item "Where each question is answered" of `plan-questions`, which takes its Ref `work.delegation`. Its Options go with it: no route named them. Its Ref `sessions.orchestration` is named by the line of `delegate-research` | One step plans each question and where it is answered. The choice is recorded per question in the plan, as before | roadmap item M2 (the trial card); owner, 2026-11-20 (one pattern for work handed on: the calling action plans the work) |
| Records | The line of `research` › plan no longer names `conduct-where` | The step is gone; `plan-questions` writes what it wrote | The same |
| `plan-questions`, Ref | `work.delegation` is added | From `conduct-where` | The same |
| `research-needed`, Ref; `plan-questions`, Ref | `evidence.experiments` leaves both | The rule is `fetched`. The line "Spikes and experiments" of `research-needed` names it and the command, before an experiment is proposed | design D3; owner, 2026-11-20 (special rules are fetched) |
| `research-needed`, Ref; `review-research`, Ref | `sessions.context` leaves both at M3; restored by item Sb | Restored: Sb built the reset, which is named to the route's command with `--reset fresh --reason` (placement `command`). The rule's `Applies` is `pasted`, and its paragraph "Resume is the default" applies at every route, as on the seven other cards that paste it at their route steps. `delegate-research` names the rule in its line, for a unit handed back to its worker | roadmap `action-framework`, item Sb; change `routes-that-start-sessions`, design D7 (owner, 2026-11-21, "B") |
| `delegate-research`, Ref | `sessions.launches` and `sessions.waiting` leave | The rules are `fetched`. The line "Before the first launch" names them and the command | design D3; owner, 2026-11-20 (special rules are fetched) |
| `delegate-research`, Ref | `session` leaves | The same line prints `./osgk session help`, the helper's own text, before the first launch. A plan that delegates nothing never needs it | roadmap item M2 (the trial card); placement model, "Rare paths are named, and their rule is fetched" |
| `review-research`, Ref | `sessions.route-kinds` leaves | The rule is `fetched`. The line "Before the first launch" of `delegate-research` names it: it applies only once a worker was started | design D3; owner, 2026-11-20 (special rules are fetched) |
| `review-research`, Ref | `sessions.owner-questions` leaves | `delegate-research` states the boundary for this card, "the worker never talks to the owner", and names the rule in its line. The rest of the rule is for a session that brings a worker's question to the owner, which arises only after a launch | placement model, question 4 |
| Step `conduct-here` | Gone, with its Refs and its Produces. A unit kept in this session runs `research.execute` here (`osgk research.execute <slug> --unit <name>`), which drafts the report entries; the item "Here" of `delegate-research` names the command | Sb built the hand-on in the same context, which the mark on `conduct-here 1` named | roadmap `action-framework`, item Sb; change `routes-that-start-sessions`, design D2 and D7 |
| `plan-questions`, Ref | `work.handed-on` is added | The mark on `conduct-where 1`: once the hand-on is built, the step cites the pattern for work handed on | roadmap `action-framework`, item Sb; change `routes-that-start-sessions`, design D2 and D7 |
| `review-research`, Of | `conduct-here` leaves; `delegate-research` stays | The step is gone; every unit is handed on at `delegate-research` | roadmap `action-framework`, item Sb; change `routes-that-start-sessions`, design D2 and D7 |
| Route `research complete`, Information | `writes` names the report entries returned by research.execute; `conduct-here` leaves it | The route's command folds the unit files and writes the `Osgk-Context` line (Sb D2) | roadmap `action-framework`, item Sb; change `routes-that-start-sessions`, design D2 and D7 |
| Stop, Ask, Invokes, Passes, Expects, Then, Blocked if, Against, Produces of the steps that stay; the other route | none |  |  |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1 | card · kept | | |
| purpose 2 | removed · repeats | It restates five rules as "one decision path": `research.sources-and-depth`, `research.credible-choices`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory` and `evidence.experiments`. The first four are on the card. | planning R1168 |
| research-needed 1–5 | card · kept | | |
| plan-questions 1–2 | card · kept | | |
| conduct-where 1 | card · shortened | "Then decide where each question is answered", in `plan-questions`, which cites `work.handed-on` (Sb). | planning R1175 |
| conduct-where 2–3 | card · kept | In `plan-questions`. | |
| conduct-here 1 | code | `osgk research.execute <slug> --unit <name>`, run in this session, prints research.execute's card with the unit's packet; that action's method replaces the step's. The sentence "for a simple plan … no worker is started" is the item "Here" of `delegate-research`: "A simple plan has no worker." | planning R1176 |
| delegate-research 1 | card · shortened | "Hand on each unit.", with the items "Here" and "Apart", which name the command for each form: `research.execute --unit` here, and apart the worker's `session start` with D1's `--covered-by` (Sb D2; the start instruction restored at Change Review round 1, RF3, within the card's limit). | change `routes-that-start-sessions`, design D2 |
| delegate-research 2–3 | card · kept | | |
| review-research 1–4 | card · kept | A step that checks returned work stays a step. | |

| New text | Why | Source |
|---|---|---|
| `plan-questions`: "Write the owner's direction on how the research is done in the plan's `## Execution direction` section, as `change.write` writes a design's: the owner's words quoted, citing the entry that holds them, kept apart from your realisation of them; with no direction the section reads "none". … Every unit's packet carries it." | The execution direction reaches every research worker's packet (C5 return 4); the plan template gains the section and `research.execute`'s packet carries it | design D9 of change `change-complete-and-review-dispose` |
| `research-needed`: "Before you propose an experiment, print the gate: `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect)." | The line that names the fetched rule | owner, 2026-11-20 (`owner-direction.md`, "The next phase": special rules are fetched by the agent); design D3 |
| `delegate-research`: "Before the first launch, print how sessions are started, waited for and read: `./osgk session help`, and `./osgk rule sessions.launches sessions.waiting sessions.owner-questions sessions.orchestration sessions.context sessions.route-kinds` (run plainly: no pipe, head, tail or redirect)." | The line that names the four fetched session rules, and with them the two pasted session rules and the helper's text that a launch needs | owner, 2026-11-20 (`owner-direction.md`, "The next phase": special rules are fetched by the agent); design D3 |

## research.execute

Element trace: `history/adopted-drafts/planning.mapping.md`, section `research.execute`. Written by example D: the pattern for work handed on, applied to research. The hand-on is built by roadmap item Sb.

| Field | Change | Why | Source |
|---|---|---|---|
| Context | `fresh` becomes `either` | The pattern: the caller chooses where the action runs | owner 2026-11-20; schema §6a |
| `investigate`, Ref | `evidence.experiments` leaves | The rule is `fetched`; the step's line names it | design D3 |
| `what-is-established`, Ref | `owner.authority` leaves | The step states the one boundary of that rule which a research worker meets, and `research.sources-and-depth`, "Inputs, not authority", states the rest | placement model, question 4 |
| `what-is-established`, Ref | `sessions.owner-questions` leaves | The Purpose states the boundary for this action; the rest of the rule is for the session that brings a question to the owner | placement model, question 4; design D7 |
| Routes, `Blocked if`, `Produces` | none |  |  |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1 | card · shortened | "the research plan, or the part of it handed to this session" becomes "the research questions that `idea.research` hands over": in the same context no other session exists. | owner 2026-11-20 (`owner-direction.md`, "The next phase") |
| purpose 2 | card · shortened | "the planner, who commits the reports and judges whether the plan is answered" becomes "`idea.research`, which assesses the reports and commits them": the caller is an action, in either form. | The same |
| purpose 3 | card · shortened | "changes nothing and reframes nothing" stays. "Never talks to the owner" becomes "it has no stop: a decision that only the owner can make goes back with the report, as a blocked question", which holds in both forms. | The same; planning R1185, R1168 |
| investigate 1 | card · shortened | The opening line of the step. The list of what to inspect, when to use external research and when to stop is cut: `research.sources-and-depth`, "Inspect the real project first", "External research" and "Budget and stop", says it, and this card pastes that rule. The clause on operational and governed-work evidence is not in that rule, so it stays on the card word for word, as the item "Operational evidence" (finding R4-1 of the independent reading (session 4)). | planning R1183 |
| investigate 2 | removed · repeats | `evidence.validate-relative-to-claim`, "Validate against the claim" and "External basis apart from local proof"; `evidence.exploratory-vs-confirmatory`, "Otherwise it is exploratory". The step cites both. | planning R1183 |
| investigate 3 | card · kept |  |  |
| what-is-established 1 | card · kept |  |  |
| what-is-established 2 | template | The parts of a report entry are the report template's heading "Answers", which this card now shows (schema §2, "Templates on a returning action's card"). The outcome values stay in the step. | planning R421b |
| what-is-established 3–4 | card · kept |  |  |

| New text | Why | Source |
|---|---|---|
| `investigate`: "Before you run one, print `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect)." | The line that names the fetched rule | design D3 |

## idea.propose-sequence

Element trace: `planning.mapping.md`, section `idea.propose-sequence`. Rewritten as an outcome card: five steps become four. `review-sequence` becomes the list "A sound sequence" and the Self-check section of the sequence entry. A single change fills the Self-check section of its sequencing decision entry.

Structural changes:

| Field | Change | Why | Source |
|---|---|---|---|
| Step `review-sequence` | Gone, with its Refs `review.rigor`, `planning.explore-stance`, `planning.protected-meaning` and `docs.one-owner`. Its criteria are the list "A sound sequence" of `what-sequence`, and the Self-check section of the sequence entry holds the fidelity check | One list for each artifact, and a Self-check section in place of a self-review step. Item (e) of the list holds the one clause the step took from `docs.one-owner`. `planning.explore-stance` and `planning.protected-meaning` are still on the card | owner, 2026-11-20 (the Self-check section) |
| Records | `idea-ledger` › review is gone | The step that produced it is gone. The route refuses the sequence entry, and the sequencing decision entry of a single change, while its Self-check section is empty | owner, 2026-11-20 (the Self-check section) |
| `single-change-or-sequence`, Ref; `approve-sequence`, Ref | `roadmap.sequencing` leaves both | It is still on the card: `what-sequence` cites it, and the sequence is developed there | placement model, "A card pastes a rule whole" |
| `single-change-or-sequence`, Ref; `approve-sequence`, Ref | `sessions.context` leaves both at M3; restored by item Sb | Restored: Sb built the reset, which is named to the route's command with `--reset fresh --reason` (placement `command`). The rule's `Applies` is `pasted`, and its paragraph "Resume is the default" applies at every route, as on the seven other cards that paste it at their route steps | roadmap `action-framework`, item Sb; change `routes-that-start-sessions`, design D7 (owner, 2026-11-21, "B") |
| `approve-sequence`, Ref | `planning.protected-meaning` leaves | It is still on the card: `what-sequence` cites it, and the step names it in its item "The pattern" | placement model, "A card pastes a rule whole" |
| `approve-sequence`, Ref; `what-sequence`, Ref | `routing.follow-up-outcomes` leaves `approve-sequence` and is added to `what-sequence` | Item (d) of the list "A sound sequence" uses its paragraph "Proposed ideas". The asking at the stop is the always-on topic `follow-ups`, "Asking" | placement model, question 4 |
| Options, Stop, Ask, Mutates, Produces of the steps that stay; the routes | none |  |  |
| `what-sequence`, Ref | `planning.project-context` is added | The boundary on the project's own context was four sentences of the Definition of fact `project.context`, which the card printed. It is a pasted rule now, and each step that cites the fact cites it | owner, 2026-11-20 (a fact's definition says what its value means); design D5; example C |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1–2 | card · kept | | |
| purpose 3 | card · shortened | The clause naming the `review-sequence` step is cut with the step. | planning R935, R1142 |
| purpose 4 | card · kept | | |
| single-change-or-sequence 1–4 | card · kept | | |
| what-sequence 1–6 | card · kept | | |
| approve-sequence 1–2 | card · kept | | |
| approve-sequence 3 | removed · repeats | `owner.authority`, "Ideas and sequences": a written sequence establishes no accepted order and no satisfied dependency. `roadmap.sequencing`, "One approval for the journey": an earlier approval is reused only when it covers the same sequence exactly. Both are on the card. | planning R522b; frame decision (A2, G54) |
| approve-sequence 4 | removed · repeats | The always-on topic `follow-ups`, "Asking". The Ask asks for the answers. | owner 2026-11-16 (design D10 of change `design-routing-follow-ups-and-focus`) |
| write-sequence 1–4 | card · kept | | |
| review-sequence 1 | card · shortened | The list "A sound sequence", (a) to (e), in `what-sequence`. "Says what the owner approved, no more and no less" is the Self-check section's "Differs from the approval"; "the first item is marked" is `write-sequence` 1. | planning R144, R953, R1001, R1210 |

| New text | Why | Source |
|---|---|---|
| `single-change-or-sequence`: "For a single change, write the sequencing decision entry and fill its Self-check section; the route refuses the entry while the section is empty." | No review step runs on the path of a single change, so its entry carries the Self-check section | owner, 2026-11-20 (the Self-check section); design D8 (the route's refusal) |
| `what-sequence`: "Before the stop, check the sequence against this list." | The author works to the list that `review-sequence` checked | placement model, "One list for each artifact"; roadmap item M2 |
| `approve-sequence`: "The stop follows the pattern of `planning.protected-meaning`." | The pattern is stated once, in the rule | placement model, "One pattern for the three approvals"; roadmap item M2 |
| `write-sequence`: "Fill the entry's Self-check section; the route refuses the entry while the section is empty." | The Self-check section takes the place of `review-sequence` | owner, 2026-11-20 (the Self-check section); design D8 (the route's refusal) |
| `what-sequence`: "The Facts section holds the project's own context (`project.context`). … Hold the sequence to its conventions and constraints." | The step names the fact it uses and says why. The use was sentence 1.1 of the fact's Definition at the base: "applied before exploring the codebase or deciding" | owner, 2026-11-20 ("what is being observed and why"); design D5 |

## change.propose

Element trace: `planning.mapping.md`, section `change.propose`. Rewritten as an outcome card: seven steps become four. `review-solution` and `review-meaning` become the list "A sound solution" and the Self-check section of the design; `target-name` joins `what-solution`. `planning.compose-existing` is folded into `what-solution`.

Structural changes:

| Field | Change | Why | Source |
|---|---|---|---|
| Step `review-solution` | Gone, with its Ref `review.rigor`. Its criteria are the list "A sound solution" of `what-solution`, which takes its helpers `follow-up`, `active-changes` and `active-change-paths` for the item "Overlap of the solution" | One list for each artifact: the author works to the list that the step checked | owner, 2026-11-20 (the Self-check section) |
| Step `review-meaning` | Gone, with its Ref `review.rigor`. The Self-check section that ends the design holds it, and the route refuses the change while the section is empty | A Self-check section in place of a self-review step. `review.planning` reviews the written meaning afterwards, as before | owner, 2026-11-20 (the Self-check section) |
| Step `target-name` | Gone. Its judgment is the item "The name" of `what-solution` | The name is fixed with the solution and approved with the meaning; a step of two sentences with no field of its own | owner, 2026-11-20 (the model, "The patterns the model applies"); roadmap item M2 |
| Records | `idea-ledger` › review is gone | The two steps that produced it are gone. The design's Self-check section and the plan review hold their purpose | owner, 2026-11-20 (the Self-check section) |
| `what-solution`, Ref | `follow-up`, `active-changes` and `active-change-paths` are added | From `review-solution`: the overlap is found while the solution is developed | owner, 2026-11-20 (the Self-check section) |
| `what-solution`, Ref; `single-change-or-sequence`, Ref | `planning.change-boundaries` is added to `what-solution`, and leaves `single-change-or-sequence` | Item (f) of the list, "It is one change, not several", is judged while the solution is developed. The rule is on the card either way | placement model, "One list for each artifact" |
| `what-solution`, Ref | `routing.follow-up-outcomes` is added | The item "Overlap of the solution" uses its paragraph "Proposed ideas". At the base `approve-meaning` cited the rule | placement model, question 4 |
| `what-solution`, Ref | `planning.compose-existing` leaves | The rule is folded into the step, word for word, and is gone from the catalogue: this is the one action that cited it | placement model, "Rules cited by one action or by none"; the adoption, correction 2 |
| `what-solution`, Ref; `single-change-or-sequence`, Ref | `roadmap.relationship` leaves both | The rule is `fetched`. The line "A sequence item" of `single-change-or-sequence` names it and the command | design D3; owner, 2026-11-20 (special rules are fetched) |
| `what-solution`, Ref | `sessions.orchestration` leaves | The rule is `fetched`. The line "Who does the work" names it and the command | design D3; owner, 2026-11-20 (special rules are fetched) |
| `single-change-or-sequence`, Ref | `roadmap.sequencing` leaves | The line "A sequence item" names it in the same call as `roadmap.relationship`: it applies here only to a sequence item. The rule stays `pasted`, for `idea.propose-sequence` | roadmap item M2 (the trial card); placement model, "The line that names a fetched rule" (one call) |
| `single-change-or-sequence`, Ref; `approve-meaning`, Ref | `sessions.context` leaves both at M3; restored by item Sb | Restored: Sb built the reset, which is named to the route's command with `--reset fresh --reason` (placement `command`). The rule's `Applies` is `pasted`, and its paragraph "Resume is the default" applies at every route, as on the seven other cards that paste it at their route steps | roadmap `action-framework`, item Sb; change `routes-that-start-sessions`, design D7 (owner, 2026-11-21, "B") |
| `approve-meaning`, Ref | `planning.protected-meaning`, `planning.minimum-sufficiency` and `routing.follow-up-outcomes` leave | All three are still on the card: `what-solution` cites them. The step names `planning.protected-meaning` in its item "What to present" | placement model, "A card pastes a rule whole" |
| `approve-meaning`, Ref | `routing.close-with-a-trace` leaves | The rule is `fetched`. The line "Rare paths" names it and the command | design D3; owner, 2026-11-20 (special rules are fetched) |
| `approve-meaning`, Ref | `routing.open-items-at-a-close` is added | Approving closes the idea as `became` on the ordinary route, so what a close needs is pasted here (the adoption, correction 3) | archived change `trial-outcome-cards`, `findings.md`, RF1; design D3 |
| `approve-meaning`, Ref | `target-name` leaves the steps it refers to | The step is gone; `what-solution`, which the Ref still names, fixes the name | owner, 2026-11-20 (the model, "The patterns the model applies"); roadmap item M2 |
| `write-meaning`, Ref | `sessions.planner-session` leaves | The step holds the paragraph it used, "A change's commands run in its worktree", word for word in its item "Work in the worktree". The start command refuses a start outside the planner session, and the always-on rule `sessions.planner` states the rest | placement model, question 4 |
| Options, Stop, Ask, Mutates, Blocked if, Produces of the steps that stay; the routes | none |  |  |
| `what-solution`, Ref | `planning.project-context` is added | The boundary on the project's own context was four sentences of the Definition of fact `project.context`, which the card printed. It is a pasted rule now, and each step that cites the fact cites it | owner, 2026-11-20 (a fact's definition says what its value means); design D5; example C |
| Route `meaning written`, Information | The pointer for 'Other open items' names `routing.open-items-at-a-close` in place of `routing.close-with-a-trace` | The paragraph "Other open items" is in that rule since group G1. Nothing the route writes changes | the adoption, correction 3 and correction 5 |
| `what-solution`, Ref | Fact `idea.summary` is added | From `review-solution`, whose text named the fact for the solution-layer comparison. The item "Overlap of the solution" names it again, and the card prints it (finding R5-1 of the independent reading (session 5)) | planning R1219; planning R1214 |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1 | card · shortened | The clause naming the `review-meaning` step is cut with the step. | planning R1186 |
| purpose 2–3 | card · kept | | |
| what-solution 1 | card · kept | | |
| what-solution 2 | card · shortened | The sentence is whole. The call `./osgk openspec-show <name>` for the fetched fact `project.spec-text` stands inside it, before "the inventory is only an overview". | planning R317 |
| what-solution 3–4 | card · kept | | |
| what-solution 5 | card · shortened | It restated five rules. Kept on the card: "Compose before building", item (d) (every must-have reached) and item (e) (supporting work tied to the objective). Cut as repeats of rules on the card: `research.credible-choices` ("Narrow through evidence"), `planning.outcome-fidelity` ("The confirmed result governs") and `evidence.reuse-truthfully` ("Earlier research as input"). | planning R43a; the rules' own rows |
| what-solution 6 | card · kept | | |
| review-solution 1 | card · shortened | The list "A sound solution", (a) to (h), and "Overlap of the solution", both in `what-solution`. "Alternatives not considered" joins (b). "The assessment the reviews use" is cut, as for the objective. | planning R1190, R199, R202, R601c |
| review-solution 2 | card · shortened | "Correct what falls short when the correction stays inside the approved objective, and raise the rest at the stop." | planning R204, R205 |
| review-solution 3 | card · shortened | "Overlap of the solution": the solution's files and state against every active change's, and the ideas whose summaries (fact `idea.summary`) name the same capabilities, as the base sentence named the fact (finding R5-1 of the independent reading (session 5)). The sentence about the other layer is cut. | planning R1219 |
| target-name 1 | card · kept | In `what-solution`, "The name". | |
| target-name 2 | card · shortened | "It is approved with the meaning." That the branch and folder are created under the name is `write-meaning` 1. | planning R1191 |
| single-change-or-sequence 1–2 | card · kept | | |
| single-change-or-sequence 3 | card · shortened | "the `sequence-status` helper shows" is "that the Facts section gives (`sequence.item-status`)": the start command prints the fact. The rest is whole. | planning R1202 |
| approve-meaning 1 | card · kept | | |
| approve-meaning 2 | card · shortened | Kept: the opening; the before-and-after meaning; the problem, the explored direction and the design decisions with the alternatives rejected; the governing sequence item or standalone objective; the specification impact; how each done item is reached; the baseline and what was removed or routed; and the whole clause on the effect envelope. Cut as repeats of `planning.protected-meaning`, "What the explanation conveys", which is on the card: the recommendation and why ("The practical recommendation, the intended result and why"), the boundaries that change and stay ("the meaning that changes and the meaning, boundaries and non-goals that stay"), and the affected artifacts and consequences ("the affected artifacts and the material consequences for dependencies, risk, documentation, evidence, acceptance and sequence"). | planning R45c, R511, R512, R513, R514, R515, R516, R517, R522c |
| approve-meaning 3 | card · kept | What approval sets going. | |
| approve-meaning 4 | removed · repeats | `planning.protected-meaning`, "The pattern … Confirm before writing". | planning R524a |
| approve-meaning 5 | removed · held | The Ask of the stop asks for "the owner's disposition" of an overlap, and item (c) of the list requires every overlap stated with how it is managed. | owner 2026-11-02 (A3, walkthrough #4) |
| approve-meaning 6 | rule (routing.close-with-a-trace) · shortened | "Overlap with an item of another idea's sequence": the sentence gains "At `change.propose`" and is otherwise whole. The card says to print the rule first. | owner 2026-11-02 (A3, walkthrough #4) |
| approve-meaning 7 | rule (routing.close-with-a-trace) · kept | The same paragraph. | |
| approve-meaning 8 | rule (routing.close-with-a-trace) · shortened | "At the approval stop": "Either needs the trace table, shown at the stop with every cell filled, and every open follow-up for the idea settled." It is the sentence `idea.intent` held too (12 and 13). The card says to print the rule and show its trace table at the stop, before the owner's choice is final. | planning R1206, R1207 |
| approve-meaning 9 | rule (routing.close-with-a-trace) · kept | "At the approval stop". | |
| approve-meaning 10–11 | removed · repeats | The always-on topic `follow-ups`, "Asking". | owner 2026-11-16 (design D10 of change `design-routing-follow-ups-and-focus`) |
| approve-meaning 12 | card · shortened | "Every open follow-up for the idea is settled here: …". The ordinal is dropped. | owner 2026-11-16 (design D11, for-owner Q12) |
| approve-meaning 13–14 | card · kept | | |
| approve-meaning 15 | card · shortened | "List also the proposed ideas brought forward: …". | owner 2026-11-16 (design D12) |
| approve-meaning 16 | card · shortened | "Approving closes the idea, with the disposition became: …". The command that lists the orphaned follow-ups and the two recommendations are from `routing.open-items-at-a-close`, "Cleanup", which the card pastes. | owner 2026-11-16 (design D10) |
| write-meaning 1–4 | card · kept | | |
| write-meaning 5–9 | card · kept | In `write-meaning`, item "Re-entry". The trial placed them in code. The helper does not hold them: `worktree create` takes the change's own branch for reuse only when it is given `--idea <slug>`, and it runs `target-creation-check` on re-entry too. So the five sentences are back on the card word for word, with helper `target-creation-check` in the step's Ref as at the base (findings R3-1 and R3-2 of the independent reading (session 3)). | |
| write-meaning 10 | card · shortened | Replaced by the two sentences of `sessions.planner-session`, "A change's commands run in its worktree", which say the same and more. | item P (owner 2026-11-17) |
| write-meaning 11 | card · shortened | In `write-meaning`, item "Follow-ups". "naming the new change and its commit" becomes "naming the new change and its change ledger's origin entry, which carries the follow-up out because the change's commit does not exist yet": at this step the route has not made the change's commit (gap G11 of change `planning-action-commands`, settled as the rule). | design D10 of change `change-write-and-planning-review` |
| write-meaning 12 | card · kept | | |
| write-meaning 13 | removed · repeats | `write-meaning` 3 and the two sentences on the worktree. | item P (owner 2026-11-17) |
| write-meaning 14 | card · shortened | "its review entries" is cut from the list of the idea's drafts: the action writes none now. | change `planning-action-commands` (item C3b), design D9 |
| review-meaning 1 | template | The design's "Self-check" section, which `write-meaning` asks for: how the written proposal and design differ from what the owner approved. What the proposal and design contain is `write-meaning` 1, kept. The route refuses the change while the section is empty (design D8). | planning R1221 |

| New text | Why | Source |
|---|---|---|
| `what-solution`: "print `./osgk rule sessions.orchestration` (run plainly: no pipe, head, tail or redirect) before you act on it" | The line that names the fetched rule. The trial's line lacked the act to hold back | owner, 2026-11-20 (`owner-direction.md`, "The next phase": special rules are fetched by the agent); design D3 |
| `what-solution`: "Before the stop, check the solution against this list. … and each nice-to-have is either reached or left out for a stated reason" | The author works to the list that `review-solution` checked; the nice-to-haves follow the intent's marking | placement model, "One list for each artifact"; roadmap item M2; placement model, "Must-haves and nice-to-haves"; roadmap item M2 (owner, 2026-11-20, Human Acceptance of the trial cards) |
| `single-change-or-sequence`: "For a sequence item, first print `./osgk rule roadmap.relationship roadmap.sequencing` (run plainly: no pipe, head, tail or redirect)." | The line that names the fetched rule, and with it the pasted rule on sequencing | owner, 2026-11-20 (`owner-direction.md`, "The next phase": special rules are fetched by the agent); design D3 |
| `approve-meaning`: "The stop follows the pattern of `planning.protected-meaning`. … and which nice-to-haves are left out" | The pattern is stated once, in the rule; the nice-to-haves follow the intent's marking | placement model, "One pattern for the three approvals"; roadmap item M2; placement model, "Must-haves and nice-to-haves"; roadmap item M2 (owner, 2026-11-20, Human Acceptance of the trial cards) |
| `approve-meaning`: "Two paths are rare: the owner routes the idea to an existing target that the solution overlaps, or withdraws it because the objective or its solutions are unwise or unjustified. … When the owner weighs or chooses either, or for an overlap with an item of another idea's sequence, print `./osgk rule routing.close-with-a-trace` (run plainly: no pipe, head, tail or redirect) and show its trace table at this stop, before the choice is final." | The line that names the fetched rule | owner, 2026-11-20 (`owner-direction.md`, "The next phase": special rules are fetched by the agent); design D3 |
| `approve-meaning`: "The withdraw route refuses a close that lacks its disposition entry." | The boundary holds even if the rule is not fetched: the command refuses and prints the rule | design D8 (`close-incomplete`) |
| `write-meaning`: "End the design with a section `## Self-check`: what you checked against the list in `what-solution`, what is uncertain, and how the written proposal and design differ from what the owner approved. … The route refuses the change while that section is empty." | The Self-check section takes the place of `review-meaning` | owner, 2026-11-20 (the Self-check section); design D8 (the route's refusal) |
| `write-meaning`: "Start the disposition with `./osgk record-header --file ideas/<slug>/ledger.md --record idea-ledger --kind disposition --outcome became --target "change <name>"`, which writes its header with the `outcome` and `target` lines; the route refuses a disposition that lacks them." | The one refusal of the trial's run was a `became` disposition without its `outcome` and `target` lines. The helper writes both when asked (`bin/record.mjs`, read; the route's refusal names the same call), so the step names how (the adoption, correction 4) | archived change `trial-outcome-cards`, `findings.md`, Stage 2 (the refused attempt of run `f-1`, call 29) |
| `write-meaning`: "**The calls.** `./osgk target-creation-check change <name> --idea <slug>`, then `./osgk worktree create <name> --idea <slug>`; on re-entry only the second. … without the flag a re-entry is refused as a collision." | The card named no call form for its two helpers. `worktree create` takes the change's own branch for reuse only from `--idea <slug>` and repeats the check on every call, so a re-entry without the flag was refused as a collision | change `adopt-outcome-cards`, `findings.md`, round 1, F3; findings R3-1 and R3-2 of the independent reading (session 3) |
| `what-solution`: "`./osgk openspec-show <name>` prints one" | The command for the fetched fact `project.spec-text` | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `what-solution`: "Hold the solution to the project's own context, which the Facts section gives (`project.context`)." | The step names the fact it uses and says why. The use was sentence 1.1 of the fact's Definition at the base | The same |
| `single-change-or-sequence`: "that the Facts section gives (`sequence.item-status`)" | The step names the printed fact in place of the helper | The same |
| `write-meaning`: "The route refuses the `became` close with `follow-up-unconfirmed` while a follow-up the idea raised is `unconfirmed`: confirm it for a target with `osgk follow-up point` or drop it in the owner's words first." | The close step names the route's check, so the planner settles the follow-up before the close (F `follow-ups`, "Before a close"); C6's run d-l2 closed the idea with a follow-up still unconfirmed (row D-2) | design D1 of change `pass-offs-proven-live` |

## change.write

Element trace: `history/adopted-drafts/change.mapping.md`, section `change.write`. Rewritten as a card of opening lines and lists. The five steps, the records and the route stay. The criteria of the self-check are one list, "A sound plan", in `write-plan`. The self-check `review-plan-fidelity` stays a step, because its line is a record that the gate review reads; a Self-check section of a record would need the route command to refuse an empty one, and that command is not built.

| Field | Change | Why | Source |
|---|---|---|---|
| `read-approved-meaning`, `write-plan`, Ref | `planning.project-context` is added to both | The boundary on the project's own context left the Definition of fact `project.context` and is a pasted rule, which each step that cites the fact cites | owner, 2026-11-20 (a fact's definition says what its value means); design D5; example C |
| `write-plan`, Ref | `evidence.experiments` leaves | The rule is `fetched`. The step's line "An experiment" names it and the command, before an experiment is planned | design D3 |
| `write-plan`, Ref | `evidence.live-behaviour-check` leaves | The rule is `fetched` since this group. The step's line "A live check" names it and the command, before a live behaviour check is planned | design D3; placement model, "When a rule may be fetched" |
| `write-plan`, Ref; `review-plan-fidelity`, Ref | `work.delegation` leaves both, and `work.task-size` is added to both | The steps named `work.delegation` for the size of a task. That standard is the rule `work.task-size` now, split from it in group G1. What stays in `work.delegation` is for a session that hands work on, which this action does not do | owner 2026-11-09 (HANDOFF §c item 29: the task standard is stated once; review mapping H-K6, H-K7, H-K8); placement model, "A card pastes a rule whole" |
| `write-plan`, Ref | `planning.sufficiency-after-approval`, `planning.fidelity-in-delivery`, `evidence.proof-work` and `evidence.reuse-in-a-change` are added | Each holds paragraphs split in group G1 from a rule the step cited at the base (`planning.minimum-sufficiency`, `planning.outcome-fidelity`, `evidence.least-elaborate-method`, `evidence.reuse-truthfully`). The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| The steps, their types, `Of`, `Against`, `Options`, `Produces`, `Mutates`; Records; the route | none |  |  |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1–4 | card · kept | The Purpose is unchanged. |  |
| read-approved-meaning 1 | code | `osgk change.write <name>` prints what the item listed: the chain at the tip of `change/<name>` (`chain-reader`: the proposal and design at their approval commit, the intent, the specs, the tasks, the ledger), the schema's artifact paths, the facts `project.context` and `plan.progress` with each task's tick, and the open items, with a proposal or design newer than the tasks named. The list of what to read left the step; the step keeps "A correction" and "Only what the plan needs" (C4 design D1, D15). | change R414; design D1 of change `change-write-and-planning-review` |
| read-approved-meaning 2–3 | card · kept |  |  |
| plan-documentation 1–6 | card · kept | Each sentence is an item with a lead. The step is written to no outcome yet: no run of this action exists to show which of its method an agent does unprompted. |  |
| write-plan 1–2 | card · kept |  |  |
| write-plan 3 | card · shortened | Four items: "The tasks", "Proofs", "An agent-facing surface", and the choice the design leaves open. Cut: "that one worker can carry out and prove alone from repository-local sources, sized for one worker session (`work.delegation`), with its inputs, dependencies and proof stated; tasks that can run independently are marked so and dependent ones are in order; small related tasks may be grouped". The rule `work.task-size` says each of these, the step cites it, and the item names it. Everything else is word for word. | owner 2026-11-09 (HANDOFF §c item 29: the task standard is stated once; review mapping H-K6, H-K7, H-K8); change R15g, R191a |
| write-plan 4–6 | card · kept |  |  |
| write-plan 7 | card · kept | Back on the card word for word: the rule's paragraph "Material proof machinery" does not say "and assumptions", which this sentence does (finding R4-2 of the independent reading (session 4)). | |
| write-plan 8–14 | card · kept | 9 opens "On re-entry"; 10 to 12 are its item "The specs"; 13 is its item "The tasks"; 14 is "Before the route". The mark `plan-readiness` (C4) is closed: the route `plan written` runs `plan-readiness` before its commit, refuses `plan-not-ready` with each exact failure, and commits nothing; every sentence stays on the card (C4 design D2). | design D2 of change `change-write-and-planning-review` |
| review-plan-fidelity 1 | card · shortened | "The plan meets every item of the list "A sound plan" in `write-plan`, after re-reading every affected part of the plan, not only the edited files." The criteria are that list, items (a) to (e), word for word but for the size of a task, which is `work.task-size` in item (d). The step stays a step: its line in the review entry is a record that `plan-faithful` of `review.planning` reads. | change R10b, R15g, R56a, R103c; owner 2026-11-09 (HANDOFF §c item 29: the task standard is stated once; review mapping H-K6, H-K7, H-K8) |
| review-plan-fidelity 2 | card · kept |  |  |
| meaning-still-holds 1–6 | card · kept |  |  |

| New text | Why | Source |
|---|---|---|
| `write-plan`: "The route's command runs `plan-readiness`, which refuses the plan unless …" | The step lists the readiness checks by name, so a plan is written to pass them (pattern "plan-not-ready") | change `pass-offs-proven-live`, design D2.6 |
| `write-plan`: "After a correction, the start prints the latest disposition entry's Owner direction section: carry it into this section in the owner's words, citing that entry." | The execution direction given during a correction reaches the revised plan (C5 return 3); `change.write`'s start prints the section | design D9 of change `change-complete-and-review-dispose` |
| `read-approved-meaning`: "Read what the plan is written from: the approved meaning and, on re-entry, the plan as it stands." | The short opening line of the step | placement model, "A step is a short opening line and a list" |
| `read-approved-meaning`: "The run block, the open items and the facts `project.context` and `plan.progress` (each task with its tick) are what the plan is written from: read them in full before writing." | The step names the two facts its Ref lists, which the start command prints now that the list of what to read left the step | design D1, D15 of change `change-write-and-planning-review` |
| `plan-documentation`: "Decide the documentation, and draft in full every document the decision names." | The short opening line of the step | placement model, "A step is a short opening line and a list" |
| `write-plan`: "Write the specs and the tasks under the project's own conventions and per-artifact rules, which the Facts section gives (`project.context`)." | The step names the fact it uses and says why | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `write-plan`: "Each task is a bounded unit, sized, ordered and grouped as `work.task-size` says." | The item names the rule that holds the cut clauses | owner 2026-11-09 (HANDOFF §c item 29: the task standard is stated once; review mapping H-K6, H-K7, H-K8) |
| `write-plan`: "Before you plan an experiment, print the gate: `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect)." | The line that names the fetched rule | design D3 |
| `write-plan`: "Before you plan a live behaviour check, print `./osgk rule evidence.live-behaviour-check` (run plainly: no pipe, head, tail or redirect)." | The line that names the fetched rule | design D3 |
| `write-plan`: "`plan.progress` shows which tasks are ticked." | The step names the fact it uses and says why | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `write-plan`: "Work to this list; `review-plan-fidelity` checks the plan against it." | One list for the artifact: its author works to the list that the self-check checks | placement model, "One list for each artifact" |
| `write-plan`: "When a task copies or applies material the plan holds (a draft, a quoted text, a list of values), check that the material as written passes the task's proof, and correct whichever of the two is wrong before the plan is written." | In experiment B5 a task's proof required the code's exact text, but the draft the task applied had `\"` in its place. Both executors followed the draft, and the proof failed | design D1 ("After a fail") of change `change-execute-and-delivery-review`; its evidence 2.2 and `plan-review.md`, "B5 owner decision" |
| `write-plan`: "A change that writes no delta records it with `skip_specs: true` in the change's `.openspec.yaml`, so OpenSpec reports its planning complete." | In run `a-r2` of experiment B5 a planner wrote a no-delta design and plan-readiness check 1 refused it, because K never named `skip_specs` to a planner | Plan Review round 3 (Execute escalation 1) of change `change-execute-and-delivery-review`; its task 3.2 and `plan-review.md` |
| `write-plan`: "When the owner has given direction on how the work is done (who does it, how many sessions run, in what order, on which model and reasoning, and constraints given for execution), at the meaning's approval or while the plan is written, write it in an `## Execution direction` section of `design.md`, the one part of the design written here: the owner's words quoted, citing the entry that holds them, kept apart from the planner's realisation of them, which adds nothing that binds beyond those words. When the owner names the executor's model and reasoning, one line `Executor pair: <provider/model> <level>` starts the executor on that pair, and no other line does; a model named for workers is an agreed orchestration (`sessions.orchestration`), not the executor's pair. A task the direction sends to a fresh worker carries the `Isolated:` mark. With no direction the section reads "none"." | Direction given only in the ledger's origin entry and in group headings was not followed in run `b-l5`; the plan is what every executor reads Revised at Change Review round 1 (RF8): the quote is kept apart from the realisation, and only the `Executor pair:` line names the pair | design D14 of change `change-execute-and-delivery-review`; owner, 2026-11-23 ("why can't the planner just convey the direction in the plan itself?", approved); the clause on the disposition entries' Owner direction sections: design D9 (C5 return 3) of change `change-complete-and-review-dispose` |

## review.planning

Element trace: `history/adopted-drafts/review.mapping.md`, section `review.planning`. A gate review: its eight steps, its record and its routes stay. Each review step keeps its criteria word for word, as an opening line and a lettered list.

| Field | Change | Why | Source |
|---|---|---|---|
| Notes | the acceptance preview's fields and `plan passed`'s `--where` | The preview shows `Proof:` with the `Independent:` and `Isolated:` notes where given, and no `Level: none`; the relay line names the tasks' independence notes (C4 D17.2 revised). `plan passed` takes `--where here` or `--where apart`: apart prints the launch rule line and starts the executor, here is refused `simple-change-only` after an isolated plan review | design D6, D9 of change `change-execute-and-delivery-review` |
| `read-plan`, `objective-sound`, `research-settled`, `solution-follows`, `done-items-reached`, `plan-faithful`, `envelope-and-sequence`, Ref | `review.gate-scope` is added | Split in group G1 from `review.rigor`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `objective-sound`, `solution-follows`, `plan-faithful`, Ref | `planning.sufficiency-after-approval` is added | Split in group G1 from `planning.minimum-sufficiency`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `objective-sound`, `research-settled`, `solution-follows`, `plan-faithful`, Ref | `planning.explore-in-review` is added | Split in group G1 from `planning.explore-stance`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `research-settled`, Ref | `evidence.skipped-checks` is added | Split in group G1 from `evidence.validate-relative-to-claim`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `research-settled`, `done-items-reached`, Ref | `evidence.reuse-in-a-change` is added | Split in group G1 from `evidence.reuse-truthfully`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `research-settled`, `done-items-reached`, Ref | `evidence.proof-work` is added | Split in group G1 from `evidence.least-elaborate-method`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `solution-follows`, `done-items-reached`, Ref | `planning.fidelity-in-delivery` is added | Split in group G1 from `planning.outcome-fidelity`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `plan-faithful`, Ref | `work.task-size` is added | Split in group G1 from `work.delegation`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `execute-now-or-hold`, Ref | `work.handed-on` is added | The pattern for work handed on: the step that chooses where the work runs cites the rule | owner 2026-11-20 (`owner-direction.md`, "The next phase"); design D7; example D, "The other pairs" |
| `read-plan`, Ref | `git.head` leaves | The step reads the chain at the plan commit, which the records name and `chain-reader` returns with each record. It reads no value of the checkout's own commit. The fact stays the `session` command's | placement model, "Facts"; design D5 |
| `research-settled`, Ref | `evidence.experiments` leaves | The rule is `fetched`. The step's line "An experiment" names it and the command | design D3 |
| `plan-faithful`, Ref | `work.delegation` leaves | The step named `work.delegation` for the size of a task. That standard is the rule `work.task-size` now, split from it in group G1 | owner 2026-11-09 (HANDOFF §c item 29: the task standard is stated once); placement model, "A card pastes a rule whole" |
| `envelope-and-sequence`, Ref | `roadmap.relationship` leaves | The rule is `fetched`. The step's line "A sequence item" names it and the command | design D3 |
| `execute-now-or-hold`, Ref | `sessions.route-kinds` leaves | The rule is `fetched`. The step's line "Before a launch" names it and the command | design D3 |
| `execute-now-or-hold`, Ref | `sessions.launches` leaves | The rule is `fetched`. The step's line "Before a launch" names it and the command | design D3 |
| `execute-now-or-hold`, Ref | `sessions.waiting` leaves | The rule is `fetched`. The step's line "Before a launch" names it and the command | design D3 |
| The steps, their types, `Of`, `Against`, `Options`, `Produces`, `Blocked if`; Records; the routes | none |  |  |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1–3 | card · kept | The Purpose is unchanged. |  |
| read-plan 1 | code | `osgk review.planning <name>` prints what the item listed: the chain at the plan commit (`chain-reader --at`: the intent, the research, the proposal and design at their approval commit, the specs, the tasks, the drafted documents, the ledger with its origin entry and approvals), the plan commit's `Osgk-Readiness` trailer, the earlier review and disposition entries with their numbers and the coverage the last disposition set (`review.coverage`), and every idea's summary (`idea.summary`). The list of what to read left the step (C4 design D5, D15). | design D5 of change `change-write-and-planning-review` |
| read-plan 2 | card · kept | Under "Coverage and rigor". |  |
| read-plan 3 | card · kept | Under "Bounded coverage". |  |
| read-plan 4–5 | card · shortened | 4, under "A readiness result", is reworded: D2's refusal means no readiness defect is recorded, so the readiness result is the plan commit's `Osgk-Readiness` trailer and a plan commit without it is refused at admission. 5, under "An isolated review", names `./osgk reviewer-dispatch <name>`, which puts the aligned proposed ideas into the packet. | design D5, D6 of change `change-write-and-planning-review` |
| objective-sound 1 | card · shortened | The sentence is whole, word for word but for the capital and the full stop of each item: an opening line and the items (a) to (d). Two changes: "and unique among existing ideas and active changes" opens item (a) as "It is unique …", and the item names the fact that holds every idea's summary, `idea.summary`. | review R775 |
| research-settled 1 | card · shortened | The sentence is whole, word for word but for the capital and the full stop of each item: an opening line and the items (a) to (d). "Is" is added twice, so that (a) and (b) are sentences. | review R38a, R194, R248, R249 |
| solution-follows 1 | card · shortened | The sentence is whole, word for word but for the capital and the full stop of each item: an opening line and the items (a) to (e). | review R58m, R241, R647, R666b, R668 |
| done-items-reached 1 | card · shortened | The sentence is whole, word for word but for the capital and the full stop of each item: the items (a) to (f), under a new opening line. | review R58k, R74, R232a, R233, R235b, R240a, R408a, R452b, R742a |
| plan-faithful 1 | card · shortened | The sentence is whole, word for word but for the capital and the full stop of each item: an opening line and the items (a) to (c). | review R25, R58e, R60, R200, R225a, R267, R268, R270 |
| plan-faithful 2–4 | removed · repeats | `work.task-size`, "One task, one worker", says the three sentences, and the step cites it. Item (d) names the rule: "Each task is a bounded unit, sized, ordered and grouped as `work.task-size` says." | owner 2026-11-09 (HANDOFF §c item 29: the task standard is stated once; review mapping H-K6, H-K7, H-K8) |
| plan-faithful 5 | card · kept | Item (e). |  |
| plan-faithful 6 | card · shortened | The sentence is whole, word for word but for the capital and the full stop of each item: the items (f) to (h). | review R511, R512, R655, R666a, R669 |
| plan-faithful 7 | card · kept | Item (i). |  |
| envelope-and-sequence 1 | card · shortened | The sentence is whole, word for word but for the capital and the full stop of each item: an opening line and the items (a) to (c). | review R58h, R286, R58g, R255 |
| envelope-and-sequence 2 | card · kept | Item (d). |  |
| execute-now-or-hold 1–8 | card · kept | Each sentence after the question is an item with a lead. |  |

| New text | Why | Source |
|---|---|---|
| `read-plan`: "Write the entry in one call, header and body: `./osgk record-header --file <ledger> --record change-ledger --kind review --body-file -`, with the body under the template's headings on standard input (a here-document)" | The step that drafts the entry shows the one-call form (pattern: two calls per entry) | change `pass-offs-proven-live`, design D3 |
| `read-plan`: "Read the chain at the plan commit, and settle the coverage and the rigor of this review." | The short opening line of the step | placement model, "A step is a short opening line and a list" |
| `read-plan`: "The run block (the chain at the plan commit, with the plan commit's readiness trailer), the open items and the facts `review.coverage` (the earlier review and disposition entries, and the coverage the last disposition set) and `idea.summary` are what this review reads first: read them in full, then whatever records each judgment needs." | The step names what the start command prints, now that the list of what to read left the step | design D5, D15 of change `change-write-and-planning-review` |
| `read-plan`: "`./osgk ledger-query --kind review --of <baseline>` shows whether a review entry for the baseline exists, and `./osgk ledger-query coverage <entry>` gives the coverage the last disposition set." | The step gives the calls that observe the fetched fact `review.coverage` | owner, 2026-11-20 ("what is being observed and why"); design D5; the Definition of `ledger-query` |
| `done-items-reached`: "The plan reaches every done item of the intent, and its planned proof is sound:" | The short opening line of the step: the base sentence had none before its first clause | placement model, "A step is a short opening line and a list" |
| `plan-faithful`: "Each task is a bounded unit, sized, ordered and grouped as `work.task-size` says." | The item names the rule that holds the three removed sentences | owner 2026-11-09 (HANDOFF §c item 29: the task standard is stated once; review mapping H-K6, H-K7, H-K8) |
| `research-settled`: "When the research or the plan holds an experiment, print `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect) before you judge this line." | The line that names the fetched rule | design D3 |
| `envelope-and-sequence`: "When the change is an item of a sequence, print `./osgk rule roadmap.relationship` (run plainly: no pipe, head, tail or redirect) before you judge this line." | The line that names the fetched rule | design D3 |
| `execute-now-or-hold`: "The route `plan passed` hands the plan to `change.execute` (`work.handed-on`). … Execution runs here, in this session, only for a simple change. … For any other change the route starts an executor apart." | The pattern for work handed on: the step that chooses where the execution runs cites the rule | owner, 2026-11-20 (`owner-direction.md`, "The next phase"); design D7; example D, "The other pairs" |
| `execute-now-or-hold`: "Before you start a session for the execution, print `./osgk rule sessions.launches sessions.waiting sessions.route-kinds` (run plainly: no pipe, head, tail or redirect)." | The line that names the three fetched session rules, in one call | design D3 |
| `execute-now-or-hold`: "When that executor must be replaced under the same `plan passed`, start it again with `--covered-by "plan passed at <commit>"` and `--restart-reason "<text>"`; a revised plan needs a new `plan passed` instead." | Several executor starts under one `plan passed`, each restart with its reason (C5 return 1) | owner-approved C5 return 1; design D9 of change `change-complete-and-review-dispose` |
| `plan-faithful`: "(j) Every execution direction in the owner's words in the change's records, including the Owner direction sections of the disposition entries, and any given when execution is approved, appears in the Execution direction section of `design.md`, quoted and kept apart from the planner's realisation of it, which adds nothing that binds beyond the owner's words; the executor's pair is named only on its `Executor pair:` line. When this review runs in the planner's own context, the line says that the check is the planner checking its own plan. A direction given at `plan passed` that the plan does not hold is an open line reaching the plan: nothing is executed from words outside the plan." | A judgment check that the direction reached the plan, with the self-check note (Plan Review round 8, RF7) | design D14 of change `change-execute-and-delivery-review`; owner, 2026-11-23 ("why can't the planner just convey the direction in the plan itself?", approved) |

## review.worker

Element trace: `history/adopted-drafts/review.mapping.md`, section `review.worker`. Every sentence stays, word for word; the sentences after each opening line are items with a lead. Its card now shows the review entry's template (schema §2, "Templates on a returning action's card").

| Field | Change | Why | Source |
|---|---|---|---|
| `inspect-and-challenge`, Ref | `review.gate-scope` is added | Split in group G1 from `review.rigor`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `inspect-and-challenge`, Ref | `evidence.skipped-checks` is added | Split in group G1 from `evidence.validate-relative-to-claim`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `inspect-and-challenge`, Ref | `planning.explore-in-review` is added | Split in group G1 from `planning.explore-stance`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `inspect-and-challenge`, Ref | `sessions.owner-questions` leaves | The Purpose states the boundary for this action: "never talk to the owner". The rest of the rule is for the session that brings a question to the owner | placement model, question 4; design D7; example D (the same change on `research.execute`) |
| Context, Profile, the steps, their types, `Produces`; the route | none | The pattern for work handed on leaves this action as it is: an isolated review is always fresh | example D, "The other pairs" |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1–3 | card · kept | The Purpose is unchanged. |  |
| read-product 1–3 | card · kept |  |  |
| inspect-and-challenge 1–3 | card · kept |  |  |

## change.execute

Element trace: `history/adopted-drafts/execute.mapping.md`, section `change.execute`. Every sentence stays word for word, as opening lines and lists: much of the text is the owner's own wording, and no run of this action exists. The pattern for work handed on changes the Context and adds two sentences to `next-tasks`. `do-here` stays until item C5 builds the hand-on in the same context.

| Field | Change | Why | Source |
|---|---|---|---|
| `plan-executable`, Blocked if | "found at a task boundary" becomes "found by the check before `tasks done`" | The follow-ups check runs once (D5) | change `pass-offs-proven-live`, design D5 |
| Session context | "the level the plan names" and "the plan names another level" become the pair rule | The plan names no level: the executor's pair comes from the owner's words or an agreed orchestration, otherwise the `executor` role's default through `model-roles`. The same rule replaces the level in `session`'s pair paragraphs for the executor and `execute.worker` | design D3, D6 of change `change-execute-and-delivery-review` |
| Notes | the routes' handoffs | `tasks done` folds the unit files, needs every task ticked and the drafted entry of the tests run before the commit (`tasks-open`, `no-tests-entry`), commits the delivered work with the records, and continues here or returns to the planner with `--direction route <commit>`; blocked returns from an executor, then stops at `review.dispose` (C6) | design D9 of change `change-execute-and-delivery-review` |
| Context | `same` becomes `either` | The pattern: `review.planning` chooses where the execution runs. Here, in the planner's session, only for a simple change; apart for any other. The profile stays `executor` | owner 2026-11-20 (`owner-direction.md`, "The next phase": one pattern for work that is handed on), which narrows the owner's decision of 2026-11-09 (`history/adopted-drafts/execute.mapping.md`, Q7, point 1); schema §6a; design D7 |
| `are-the-tasks-done`, Ref | `evidence.reuse-in-a-change` is added | Split in group G1 from `evidence.reuse-truthfully`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `are-the-tasks-done`, Ref | `git-changes` is added | The step gives the call that observes the fetched fact `git.changes`, and the card shows what to run while the helper is not built | design D5; schema invariant 19 |
| `next-tasks`, Ref | `work.task-size` is added | Split in group G1 from `work.delegation`, which the step cites still. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `next-tasks`, Ref | `work.handed-on` is added | The pattern for work handed on: the step that chooses where the work runs cites the rule | owner 2026-11-20 (`owner-direction.md`, "The next phase"); design D7; example D, "The other pairs" |
| `verify-units`, Ref | `review.gate-scope` is added | Split in group G1 from `review.rigor`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `verify-units`, Ref | `evidence.skipped-checks` is added | Split in group G1 from `evidence.validate-relative-to-claim`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `are-the-tasks-done`, `verify-units`, Ref | `sessions.route-kinds` leaves | The rule is `fetched`. The line "Before the first launch" of `delegate-tasks` names it and the command; a session that starts no other session takes its routes by their commands. It needs one thing of the rule, what happens at a return to the planner session; `are-the-tasks-done` holds those two sentences word for word (finding R4-3 of the independent reading (session 4)) | design D3 |
| `next-tasks`, Ref | `sessions.orchestration` leaves | The rule is `fetched`. The step's line "Who does the work" names it and the command | design D3 |
| `do-here`, `verify-units`, Ref | `evidence.live-behaviour-check` leaves | The rule is `fetched`. The step's line "A live check" names it and the command | design D3 |
| `do-here`, Ref | `evidence.experiments` leaves | The rule is `fetched`. The step's line "An experiment" names it and the command | design D3 |
| `delegate-tasks`, Ref | `sessions.launches` leaves | The rule is `fetched`. The step's line "Before the first launch" names it and the command | design D3 |
| `delegate-tasks`, Ref | `sessions.waiting` leaves | The rule is `fetched`. The step's line "Before the first launch" names it and the command | design D3 |
| The steps, their types, `Options`, `Invokes`, `Passes`, `Expects`, `Then`, `Blocked if`, `Produces`, `Mutates`; Records; the route | none |  |  |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1–4 | card · kept | The Purpose is unchanged: "in this context or in fresh sessions" already states the two forms. |  |
| are-the-tasks-done 1 | card · kept | The question. |  |
| are-the-tasks-done 2 | code | `osgk change.execute <name>` prints what the sentence listed: the chain at the plan commit and at the tip (`chain-reader`: the specs, the tasks with their proofs, the drafted documents, the ledger's evidence, review and disposition entries), `plan.progress`, `git-changes`, the follow-ups for the change, and the re-entry reading, one state per task, from the ticks and the drafted entries in the ledger and the unit files. The list of what to read left the step; the mark `change.execute` (C5) is closed, moved to the command (C5 design D2, D13). | design D2 of change `change-execute-and-delivery-review` |
| are-the-tasks-done 3–11 | card · kept | Each sentence after the question is an item with a lead; 5 to 7 are one item, "A revised plan". The judgment sentences stay: the command prints each task's state, and the step decides what to do with it (C5 design D2). | design D2 of change `change-execute-and-delivery-review` |
| plan-executable 1–6, 8–9 | card · kept | The first sentence is the opening line, as the owner wrote it. "At each task boundary" and "take the blocked route" stay: the removal of the paragraph "During execution" from the always-on topic `follow-ups` rests on them. |  |
| plan-executable 7, 10 | card · shortened | The check for new follow-ups runs once, before `tasks done`, and the `tasks done` route runs it too (`follow-up-new`); the per-boundary moments and "start no further unit, finish and verify the units in hand" go, since no unit remains in hand at that point. | change `pass-offs-proven-live`, design D5 |
| next-tasks 1 | card · shortened | The question is kept. Its Statement is rewritten to the starting position: the executor decides what runs here and what apart, by the size of the work and the plan's `Independent:` notes, and an `Isolated:` task runs in a fresh worker; the plan names no level (C5 design D3). The mark `execute.worker` (C5) is closed. | design D3 of change `change-execute-and-delivery-review` |
| next-tasks 2 | card · kept | Under "A unit". |  |
| next-tasks 3 | code | `osgk execute.worker <name> --unit <tasks>` and `osgk session start --profile worker --action execute.worker --unit <tasks>` compose the packet from the plan's structured fields: each task's text and proof, the drafts it applies, the design's envelope and recovery terms, and its Execution direction section (D14). The run block prints the tasks' notes the units are formed from (C5 design D3, D4). | design D3, D4 of change `change-execute-and-delivery-review` |
| next-tasks 4–5 | card · kept | Under "An archived change" and "The loop". |  |
| do-here 1 | code | `osgk execute.worker <name> --unit <tasks>`, run in this session, prints execute.worker's card with the unit's packet, and its route `return` checks the drafted entries and brings the label back to change.execute; the step repeated the worker's method. The mark `execute.worker` (C5) is closed (C5 design D3, D4). | design D3, D4 of change `change-execute-and-delivery-review` |
| delegate-tasks 1–10 | card · kept | 3 to 9 are the owner's record of 2026-11-09 on a stopped worker session and stay word for word, although `recovery.bounded`, "When a session stops or is lost", says the same. |  |
| verify-units 1–8 | card · kept | Each sentence after the first is an item with a lead. |  |

| New text | Why | Source |
|---|---|---|
| `verify-units`: "Write the entry in one call, header and body: `./osgk record-header --file <ledger> --record change-ledger --kind evidence --body-file -`, with the body under the template's headings on standard input (a here-document)" | The step that drafts the entry shows the one-call form (pattern: two calls per entry) | change `pass-offs-proven-live`, design D3 |
| `are-the-tasks-done`: "Before you take `tasks done`, with the delivery staged, run the tests that cover what changed and write their `change-ledger` › evidence entry, the tests run before the commit; the route refuses without it." | The card names the tests entry before `tasks done`, the pattern "no-tests-entry" of the R1 rounds | change `pass-offs-proven-live`, design D2.6 |
| `are-the-tasks-done`: "The run block (the chain at the plan commit and at the tip, `plan.progress`, `./osgk git-changes` for the fact `git.changes`, the follow-ups for the change, the re-entry reading with one state per task, the tasks' notes, and the change's executor and worker sessions), the open items and the facts are what this step reads first: read them in full, then whatever records each judgment needs." | The step names what the start command prints, now that the list of what to read left the step (C5 design D2). It replaces the sentence that gave the calls of `chain-reader` and `git-changes`, which the command now runs | design D2 of change `change-execute-and-delivery-review` |
| `plan-executable`: "The CLI's state is in `plan.progress`." | The step names the printed fact it uses | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `next-tasks`: "You choose where each unit runs, and when (`work.handed-on`, "Here or apart"). … `do-here` is the form in this context, and `delegate-tasks` is the form apart." | The pattern for work handed on: the step that chooses where the tasks run cites the rule and names its two forms | owner 2026-11-20 (`owner-direction.md`, "The next phase": one pattern for work that is handed on); design D7; example D, "The other pairs" |
| `next-tasks`: "When the run block shows an Execution direction, print `./osgk rule sessions.orchestration` (run plainly: no pipe, head, tail or redirect) and follow the direction; a departure from it returns to the owner through the planner before it is used." | The line "Who does the work" now names the plan's Execution direction, which the run block prints in full or as "none": in run `b-l5` an executor started no workers though the direction was in the change ledger's origin entry, which no executor read in full | design D14 of change `change-execute-and-delivery-review`; owner, 2026-11-23 ("why can't the planner just convey the direction in the plan itself?", approved) |
| `do-here`: "Before you run an experiment, print `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect)." | The line that names the fetched rule | design D3 |
| `do-here`: "Before you run a live behaviour check, print `./osgk rule evidence.live-behaviour-check` (run plainly: no pipe, head, tail or redirect)." | The line that names the fetched rule | design D3 |
| `delegate-tasks`: "`./osgk session read <reference>` reads the session and says where its record is, which is the fact `session.record`." | The step gives the call that observes the fetched fact it lists | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `delegate-tasks`: "Before you start the first worker session, print `./osgk rule sessions.launches sessions.waiting sessions.route-kinds` (run plainly: no pipe, head, tail or redirect)." | The line that names the three fetched session rules, in one call | design D3 |
| `verify-units`: "Before you judge the run of a live behaviour check, print `./osgk rule evidence.live-behaviour-check` (run plainly: no pipe, head, tail or redirect)." | The line that names the fetched rule | design D3 |
| `are-the-tasks-done`: "The route's command delivers the packet once and tells you the result. … After a return, do not wait for a reply: your turn ends." | The two sentences of the fetched rule `sessions.route-kinds`, "Return to the planner session", that a session needs which does every task itself and so never reaches the line "Before the first launch" (finding R4-3 of the independent reading (session 4)) | `sessions.route-kinds`, which this step pasted at the base; design D3 |
| `next-tasks`: "work.delegation: independent tasks in parallel, dependent tasks in order; you decide which tasks you do in this context and which you hand to one or several fresh workers, by the size of the work and the plan's `Independent:` notes; a task the plan marks `Isolated:` runs in a fresh worker." | The Statement at the starting position: the plan names no level, and the executor decides | design D3 of change `change-execute-and-delivery-review` |
| `next-tasks`: "The run block prints each task's `Depends on:`, `Independent:` and `Isolated:` notes, which the units are formed from. `./osgk execute.worker <name> --unit <tasks>` composes a unit's packet from the plan for a fresh worker that `./osgk session start --profile worker --action execute.worker --unit <tasks>` starts; a unit kept here is carried out from the tasks the run block prints, with no packet. The session that carried a unit out is recorded on its evidence entries." | The item "The packet" names the commands that compose a worker's packet; a unit kept here has none (earlier: design D3, D4 of change `change-execute-and-delivery-review`) | change `pass-offs-proven-live`, design D4 |
| `do-here`: "Carry out each unit kept in this context under this card, then go on to `verify-units`: no `./osgk execute.worker` start, no worker card and no `return` route." | No worker ritual when one session does the unit; replaces the hand-on to execute.worker in the same context | change `pass-offs-proven-live`, design D4 |
| `do-here`: "For each task of the unit, in order: post its start line `▶ <number> <short title> (N/M): <a few words>` before its first tool call; resolve its repository-local source first; carry it out with short build, check and fix loops; and draft its evidence entry in `ledger.md`, under `change.execute`, with its `task` and its outcome (done, partly done, or blocked), in one call (`--body-file -`)." | The worker's method, for a unit done here | change `pass-offs-proven-live`, design D4 |
| `do-here`: "A failing attempt is corrected under `recovery.bounded` within the task's scope; anything else stops the task with its cause recorded in its evidence entry as blocked." | The worker card's stops and blocked conditions, moved in | change `pass-offs-proven-live`, design D4 |
| `do-here`: "A thing noticed that belongs to another target is drafted and added with `osgk follow-up add`, as unconfirmed, with its one-line summary, the primary target it suggests and the analysis note under the nine headings." | The follow-up drafting duty, moved in from the worker's return | change `pass-offs-proven-live`, design D4 |
| `do-here`: "The rule is per unit: on any pass of the loop some units can be done here and others handed to fresh workers at `delegate-tasks`, and a unit handed to a worker keeps the worker's start, card and return." | Mixed and looped execution | change `pass-offs-proven-live`, design D4 |

## execute.worker

Element trace: `history/adopted-drafts/execute.mapping.md`, section `execute.worker`. Written by example D, "The other pairs": the Purpose holds in both forms of the pattern, and the Context is `either`. The steps keep their sentences; the parts of an evidence entry are the template's, which the card now shows.

| Field | Change | Why | Source |
|---|---|---|---|
| Session context | "moves to another level" becomes the pair rule | A fresh worker is started when the owner's words or an agreed orchestration name another pair for the unit; the plan names no level | design D3, D6 of change `change-execute-and-delivery-review` |
| Context | `fresh` becomes `either` | The pattern: `change.execute` chooses where each unit runs | owner 2026-11-20 (`owner-direction.md`, "The next phase": one pattern for work that is handed on); schema §6a; example D, "The other pairs" |
| `is-each-task-done`, Ref | `evidence.skipped-checks` is added | Split in group G1 from `evidence.validate-relative-to-claim`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `do-task`, Ref | `evidence.live-behaviour-check` leaves | The rule is `fetched`. The step's line "A live check" names it and the command | design D3 |
| `do-task`, Ref | `evidence.experiments` leaves | The rule is `fetched`. The step's line "An experiment" names it and the command | design D3 |
| `is-each-task-done`, Ref | `sessions.owner-questions` leaves | The Purpose states the boundary for this action: it has no stop, and a decision that only the owner can make goes back with the task's entry. The rest of the rule is for the session that brings a question to the owner | placement model, question 4; design D7; example D (the same change on `research.execute`) |
| The steps, their types, `Produces`, `Mutates`; the route | none |  |  |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1 | card · shortened | "the tasks handed to this session" becomes "the tasks that `change.execute` hands over": in the same context no other session exists. The rest is word for word. | owner 2026-11-20 (`owner-direction.md`, "The next phase": one pattern for work that is handed on), which changes the card's wording of the conversion (`history/adopted-drafts/execute.mapping.md`, section `execute.worker`, Purpose) |
| purpose 2–3 | card · kept |  |  |
| purpose 4 | card · shortened | "the orchestrator" becomes "`change.execute`, which verifies each task and ticks it": the caller is an action, in either form. | owner 2026-11-20 (`owner-direction.md`, "The next phase": one pattern for work that is handed on); execute R438 |
| purpose 5 | card · shortened | The obligation sentence is whole. "This session never calls the CLI, never ticks a task" stays, as "This action never calls the CLI and never ticks a task": the caller ticks, in either form. "Never talks to the owner" becomes "it has no stop: a decision that only the owner can make goes back with the task's evidence entry, as a blocked task", which holds in both forms. | owner 2026-11-20 (`owner-direction.md`, "The next phase": one pattern for work that is handed on), which narrows the decision C3 (no CLI, no tick, no owner) in the card's wording of the conversion (`history/adopted-drafts/execute.mapping.md`, section `execute.worker`, Purpose); execute R73b |
| do-task 1–6 | card · kept | Each sentence is in an item with a lead; 1 and 2 are "The start line". |  |
| is-each-task-done 1 | card · kept |  |  |
| is-each-task-done 2 | template | The parts of an evidence entry are the headings of the evidence template (Claim, Command or observation, Result, Path or commit, Limitation), which this card now shows (schema §2, "Templates on a returning action's card"). Its Result section says what the entry of a live behaviour check and of an experiment holds. The step keeps when the entry is drafted, the `task` property and the outcome values with "the exact unmet condition". | execute R87c, R174a |
| is-each-task-done 3–4 | card · kept |  |  |

| New text | Why | Source |
|---|---|---|
| `do-task`: "This action is started only in a fresh worker session; a unit that `change.execute` keeps in its own session is done under its `do-here`, with no `execute.worker` start." | The one execute.worker sentence | change `pass-offs-proven-live`, design D4 |
| `is-each-task-done`: "Write the entry in one call, header and body: `./osgk record-header --file <ledger> --record change-ledger --kind evidence --body-file -`, with the body under the template's headings on standard input (a here-document)" | The step that drafts the entry shows the one-call form (pattern: two calls per entry) | change `pass-offs-proven-live`, design D3 |
| `do-task`: "Carry out each task in the packet, in order." | The short opening line of the step | placement model, "A step is a short opening line and a list" |
| `do-task`: "Before you run an experiment, print `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect)." | The line that names the fetched rule | design D3 |
| `do-task`: "Before you run a live behaviour check, print `./osgk rule evidence.live-behaviour-check` (run plainly: no pipe, head, tail or redirect)." | The line that names the fetched rule | design D3 |

## review.delivery

Element trace: `history/adopted-drafts/review.mapping.md`, section `review.delivery`. A gate review: its four steps, its record and its route stay. Each review step keeps its criteria word for word, as an opening line and a lettered list. `read-delivery` says what the entry records when the reviewing session executed the delivery.

| Field | Change | Why | Source |
|---|---|---|---|
| `read-delivery`, `review-delivery`, `documents-match-plan`, `outcome-evidenced`, Ref | `review.gate-scope` is added | Split in group G1 from `review.rigor`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `read-delivery`, Ref | `git-changes` is added | The step gives the call that observes the fetched fact `git.changes`, and the card shows what to run while the helper is not built | design D5; schema invariant 19 |
| `review-delivery`, Ref | `evidence.reuse-in-a-change` is added | Split in group G1 from `evidence.reuse-truthfully`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `review-delivery`, `outcome-evidenced`, Ref | `planning.explore-in-review` is added | Split in group G1 from `planning.explore-stance`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `outcome-evidenced`, Ref | `planning.fidelity-in-delivery` is added | Split in group G1 from `planning.outcome-fidelity`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `outcome-evidenced`, Ref | `planning.sufficiency-after-approval` is added | Split in group G1 from `planning.minimum-sufficiency`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `outcome-evidenced`, Ref | `evidence.skipped-checks` is added | Split in group G1 from `evidence.validate-relative-to-claim`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `outcome-evidenced`, Ref | `evidence.proof-work` is added | Split in group G1 from `evidence.least-elaborate-method`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `read-delivery`, Ref | `git.head` leaves | The step reads the delivery at its commit, which `review-baseline` returns with the baseline. It reads no value of the checkout's own commit. The fact stays the `session` command's | placement model, "Facts"; design D5 |
| `review-delivery`, `outcome-evidenced`, Ref | `roadmap.relationship` leaves | The rule is `fetched`. The line "A sequence item" of `review-delivery` names it and the command, before the delivery is reviewed; `outcome-evidenced` follows that step | design D3 |
| `outcome-evidenced`, Ref | `evidence.experiments` leaves | The rule is `fetched`. The step's line "An experiment" names it and the command | design D3 |
| Context, Profile, Isolation; the steps, their types, `Of`, `Against`, `Produces`, `Blocked if`; Records; the route | none | The Context stays `same`. When the planner's session executed a simple change, the route `tasks done` continues there | example D, "The other pairs" |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1–3 | card · kept | The Purpose is unchanged. |  |
| read-delivery 1 | code | `osgk review.delivery <name>` reads the delivery against the baseline and prints it: `review-baseline`, the chain at the delivery commit, `plan.progress`, `git-changes`, the earlier review and disposition entries with `review.coverage`, the intent's done items, and the not-independent line when this session made the tasks done commit. The list of what to read leaves the step; the item now names what the command printed. | design D8 of change `change-execute-and-delivery-review` |
| read-delivery 2–5 | card · kept | Each is an item with a lead. |  |
| review-delivery 1 | card · shortened | The sentence is whole, word for word but for the capital and the full stop of each item: the items (a) to (i), under a new opening line. | review R100, R151a, R154a, R155a, R155c, R155d, R175a, R318, R394a, R394b, R395 |
| review-delivery 2–4 | card · kept | 2 is item (j); 3 and 4 are the item "Follow-ups for the change". |  |
| documents-match-plan 1 | card · shortened | The sentence is whole, word for word but for the capital and the full stop of each item: an opening line and the items (a) to (d). | review R149g, R150b, R298, R309, R325, R326 |
| documents-match-plan 2–5 | card · kept | Each is an item with a lead. |  |
| outcome-evidenced 1 | card · shortened | The sentence is whole, word for word but for the capital and the full stop of each item: an opening line and the items (a) to (i). | review R149d, R164a, R165a, R167, R303a, R305, R310, R350, R351, R360 |
| outcome-evidenced 2 | card · kept | Item (j). |  |

| New text | Why | Source |
|---|---|---|
| `read-delivery`: "Write the entry in one call, header and body: `./osgk record-header --file <ledger> --record change-ledger --kind review --body-file -`, with the body under the template's headings on standard input (a here-document)" | The step that drafts the entry shows the one-call form (pattern: two calls per entry) | change `pass-offs-proven-live`, design D3 |
| `read-delivery`: "Read the delivery at its commit against the review baseline, and settle the coverage, the rigor and the scope of this review." | The short opening line of the step | placement model, "A step is a short opening line and a list" |
| `read-delivery`: "The Facts section gives the task counts and the next task's state as the CLI reports them (`plan.progress`)." | The step names the printed fact it uses | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `read-delivery`: "`./osgk review-baseline <change>` returns the baseline, the delivery commit and the paths changed between them, and `./osgk git-changes` the changed and untracked paths of the worktree." | The step gives the calls that observe the fetched facts `review.baseline` and `git.changes` | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `read-delivery`: "`./osgk ledger-query --kind review --of <baseline>` shows whether a review entry for the baseline exists, and `./osgk ledger-query coverage <entry>` gives the coverage the last disposition set." | The step gives the calls that observe the fetched fact `review.coverage` | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `read-delivery`: "When this session executed the delivery under review, which `work.handed-on` allows only for a simple change, the review is not independent: say so in the entry's Isolation section (`review.isolation`, "In the same context as the work")." | The pattern: the review of a delivery by the session that executed it is not independent, and its entry says so | owner 2026-11-20 (`owner-direction.md`, "The next phase": one pattern for work that is handed on); design D7; example D, "The other pairs" |
| `review-delivery`: "The delivery carries out the plan:" | The short opening line of the step: the base sentence had none before its first clause | placement model, "A step is a short opening line and a list" |
| `review-delivery`: "When the change is an item of a sequence, print `./osgk rule roadmap.relationship` (run plainly: no pipe, head, tail or redirect) before you review the delivery." | The line that names the fetched rule | design D3 |
| `outcome-evidenced`: "When the evidence holds an experiment, print `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect) before you judge this line." | The line that names the fetched rule | design D3 |

## review.dispose

Element trace: `history/adopted-drafts/review.mapping.md`, section `review.dispose`. Every sentence stays word for word, as opening lines and lists. The three steps, the two records, the seven routes and the one stop stay.

| Field | Change | Why | Source |
|---|---|---|---|
| `read-open-items`, `verify-each-finding`, `correction-reach`, Ref | `review.gate-scope` is added | Split in group G1 from `review.rigor`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `verify-each-finding`, Ref | `planning.sufficiency-after-approval` is added | Split in group G1 from `planning.minimum-sufficiency`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `verify-each-finding`, Ref | `evidence.skipped-checks` is added | Split in group G1 from `evidence.validate-relative-to-claim`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `verify-each-finding`, Ref | `evidence.reuse-in-a-change` is added | Split in group G1 from `evidence.reuse-truthfully`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `correction-reach`, Ref | `roadmap.relationship` leaves | The rule is `fetched`. The step's line "A sequence item" names it and the command | design D3 |
| `correction-reach`, Ref | `sessions.route-kinds` leaves | The rule is `fetched`. The step's line "Before a launch" names it and the command | design D3 |
| `correction-reach`, Ref | `sessions.launches` leaves | The rule is `fetched`. The step's line "Before a launch" names it and the command | design D3 |
| `correction-reach`, Ref | `sessions.waiting` leaves | The rule is `fetched`. The step's line "Before a launch" names it and the command | design D3 |
| The steps, their types, `Options`, `Stop`, `Ask`, `Produces`; Records; the seven routes | none | The stop at the round limit, its question and every route stay as they were |  |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1–3 | card · kept | The Purpose is unchanged. |  |
| read-open-items 1–2 | code | The start command prints the open lines, their source kept apart, with the records they concern (ledger.open-items). The mark `review.dispose` (C6) is closed, moved to the command. | design D6 of change `change-complete-and-review-dispose` |
| verify-each-finding 1–9 | card · kept | Each sentence is in an item with a lead; 6 to 9 are one item, "A follow-up for the target". |  |
| correction-reach 1–14 | card · kept | Each sentence after the question is in an item with a lead; 13 and 14 are one item. The stop at the round limit is sentence 11, "The round", with the step's `Stop` and `Ask`, which are unchanged. The route command counts the round and refuses a third unattended round (round-limit), as `review.correction-routing`, "The round count", defines it. The mark `ledger-query` (C6) is closed, moved to the command. | design D6 of change `change-complete-and-review-dispose` |

| New text | Why | Source |
|---|---|---|
| `verify-each-finding`: "Write the entry in one call, header and body: `./osgk record-header --file <ledger> --record change-ledger --kind "review disposition" --body-file -`, with the body under the template's headings on standard input (a here-document)" | The step that drafts the entry shows the one-call form (pattern: two calls per entry) | change `pass-offs-proven-live`, design D3 |
| `read-open-items`: "Read every open line addressed here, with the records it concerns." | The short opening line of the step | placement model, "A step is a short opening line and a list" |
| `read-open-items`: "The open-items block of this card holds the open lines (`ledger.open-items`), and `./osgk ledger-query` finds the earlier entries." | The step names the printed fact it uses, and the built helper it lists | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `verify-each-finding`: "Verify each line against the whole change, then accept, narrow or reject it." | The short opening line of the step | placement model, "A step is a short opening line and a list" |
| `correction-reach`: "`./osgk ledger-query execution-approval` gives the recorded execution approval of the plan a correction corrects." | The step gives the call that observes the fetched fact `review.execution-approval` | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `correction-reach`: "`./osgk ledger-query rounds` gives the round within the current count." | The step gives the call that observes the fetched fact `review.round-count` | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `correction-reach`: "A correction that stays within the delivery and changes no protected meaning, such as a wording change the owner asks for, is made here, with no hand-over, whatever its class: `rework --where here`." | The planner's guide to choosing `here` for a small revision inside the approved meaning, keyed on reach, not class (Change Review round 1, FI1) | owner, 2026-11-20, and owner confirmation 6; design D8 of change `change-complete-and-review-dispose` |
| `correction-reach`: "Before you start a session for a correction, print `./osgk rule sessions.launches sessions.waiting sessions.route-kinds` (run plainly: no pipe, head, tail or redirect)." | The line that names the three fetched session rules, in one call | design D3 |
| `correction-reach`: "When the change is an item of a sequence, print `./osgk rule roadmap.relationship` (run plainly: no pipe, head, tail or redirect) before you classify the sequence impact." | The line that names the fetched rule | design D3 |

## change.complete

Element trace: `history/adopted-drafts/complete.mapping.md`, section `change.complete`. The six steps already are opening lines with named paragraphs, and their sentences stay word for word. Every record, route and stop stays. Each step now names the facts it reads.

| Field | Change | Why | Source |
|---|---|---|---|
| `owner-acceptance`, Ref | `planning.fidelity-in-delivery` is added | Split in group G1 from `planning.outcome-fidelity`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `owner-acceptance`, `record-completion`, Ref | `routing.open-items-at-a-close` is added | Split in group G1 from `routing.close-with-a-trace` and `routing.follow-up-outcomes`: it holds what a close needs on the ordinary path, which these two steps cited `routing.follow-up-outcomes` for | placement model, "A card pastes a rule whole"; the adoption, correction 3 |
| `ready-to-archive`, Ref | `review.gate-scope` is added | Split in group G1 from `review.rigor`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
| `ready-to-archive`, Ref | `review-baseline` is added | The step gives the call of this helper for the fetched facts it lists, and the card shows what to run while the helper is not built | design D5; schema invariant 19 |
| `ready-to-archive`, `links-and-integration-check`, `record-completion`, Ref | `integrate-paths` is added | The step gives the call of this helper for the fetched facts it lists, and the card shows what to run while the helper is not built | design D5; schema invariant 19 |
| `owner-acceptance`, `ready-to-archive`, Ref | `roadmap.relationship` leaves | The rule is `fetched`. The line "A sequence item" of `owner-acceptance`, the first step, names it and the command | design D3 |
| `ready-to-archive`, Ref | `git.head` leaves | The step reads the delivery commit from the review entry and from `review-baseline`. It reads no value of the checkout's own commit. The fact stays the `session` command's | placement model, "Facts"; design D5 |
| `archive-change`, Ref | `git.archive-location` leaves | The step itself verifies "that the change exists only at its archive location". No call observes the fact for it: `admission` reads it when the action starts | placement model, "Facts"; design D5 |
| Route `archived`, Information | The pointer for 'Other open items' names `routing.open-items-at-a-close` in place of `routing.close-with-a-trace` | The paragraph "Other open items" is in that rule since group G1. Nothing the route writes changes | the adoption, correction 3 and correction 5 |
| The steps, their types, `Options`, `Stop`, `Ask`, `Produces`, `Mutates`, `Blocked if`; Records; the routes' names, kinds, targets, `Decided by` and `Command` | none | Every record and route stays |  |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1–3 | card · kept | The Purpose is unchanged. |  |
| owner-acceptance 1–10 | card · kept |  |  |
| owner-acceptance 11 | card · shortened | Word for word but for its pointer: the paragraph on asking about unconfirmed follow-ups is the always-on topic `follow-ups`, "Asking", since example B. | design D3 (the paragraph moved in groups G1 and G2; `adoption/README.md`, correction 5) |
| owner-acceptance 12 | card · shortened | Word for word but for its pointer: "Follow-ups for a closing change" is in `routing.open-items-at-a-close`, which the step cites. | design D3 (the paragraph moved in groups G1 and G2; `adoption/README.md`, correction 5) |
| owner-acceptance 13–16 | card · kept |  |  |
| ready-to-archive 1, 3 | card · kept |  |  |
| ready-to-archive 2 | card · shortened | Word for word but for the three link paragraphs ("The links", "Link resolution and rewrites", "Incoming links"), which left the step: `link-inventory` inventories every link destination with its class, computes each rewrite and lists the incoming links and executable dependencies, and `osgk change.complete <change> --step ready-to-archive` runs it, saves the inventory and prints the ambiguous links and the incoming dependencies for the agent's judgment. The `Blocked if` on links stays. The mark `ready-to-archive` 1–3 (C6) is closed, moved to the command. | design D1 and D10 of change `change-complete-and-review-dispose` |
| resolve-before-archive 1–2 | card · kept |  |  |
| archive-change 1–2, 5–6 | card · kept |  |  |
| archive-change 3–4 | code | `osgk change.complete <change> --step archive-change` compares the real specs with the practice archive's saved digests as soon as `openspec-archive` succeeds, before any other effect, and on a divergence restores them under `recovery.spec-restoration`, printing the comparison and the restoration result; the step's line "What is observed" says so, and its `Blocked if` on a failed restoration or a comparison that cannot be set up stays. | design D1 and D3 of change `change-complete-and-review-dispose` |
| links-and-integration-check 1–6 | card · kept |  |  |
| record-completion 1–11 | card · kept |  |  |
| record-completion 12–16 | code | `osgk change.complete <change> --route archived` refuses `follow-up-open (stop)`, before the completion commit and under the completion lock, while a follow-up the change raised is unconfirmed or one for the change is open (the draft in the worktree standing for the committed file), and names the blocked route and the owner question at the acceptance stop on re-entry under `recovery.archived-change`. One sentence of the step says so. The mark `record-completion` 1–16 (C6) is closed, moved to the command. | design D1 of change `change-complete-and-review-dispose` |

| New text | Why | Source |
|---|---|---|
| `owner-acceptance`: "The Facts section gives each sequence's items with their derived status (`sequence.item-status`). … `./osgk ledger-query acceptance` gives the results that an earlier acceptance entry records, and `./osgk project-context` the repository's publication policy, which says what a yes sets going." | The step names the printed fact and gives the calls that observe the two fetched facts | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `owner-acceptance`: "When the change is an item of a sequence, print `./osgk rule roadmap.relationship` (run plainly: no pipe, head, tail or redirect) before you present the acceptance." | The line that names the fetched rule | design D3 |
| `ready-to-archive`: "The Facts section gives the task counts (`plan.progress`) and the follow-ups the change raised, with their status (`follow-ups.raised`). … `./osgk review-baseline <change>` gives the review baseline, the delivery commit and whether the branch differs from that commit only in records. … `./osgk integrate-paths` gives the default branch's tip and, with the tip recorded for the practice archive, the spec paths the change touched that changed on the default branch since. … `./osgk integration-check` reads the project's declared pre-integration check." | The step names the two printed facts and gives the calls that observe the fetched facts | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `links-and-integration-check`: "`./osgk integrate-paths` says whether the default branch moved and which spec paths the change touched have changed on it since the practice archive, and `./osgk integration-check` reads the declared check and runs it." | The step gives the calls that observe the fetched facts | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `record-completion`: "`./osgk integrate-paths` returns the default branch's tip that the entry records." | The step gives the call that observes the fetched fact | owner, 2026-11-20 ("what is being observed and why"); design D5 |
| `ready-to-archive`: "`./osgk change.complete <change> --step ready-to-archive` runs these with `link-inventory` and prints a guard table with the ambiguous links and the incoming dependencies for your judgment." | The step names the command that replaced its three link paragraphs, and what it prints for judgment | design D1 of change `change-complete-and-review-dispose` |
| `archive-change`: "`./osgk change.complete <change> --step archive-change` calls `openspec-archive` once, compares the real specs with the practice archive's saved result as soon as the archive succeeds and, on a divergence, restores them as `recovery.spec-restoration` requires; it prints the result class, the warnings, the comparison and any restoration result." | The step names the command that replaced its comparison and restoration sentences | design D1 of change `change-complete-and-review-dispose` |
| `ready-to-archive`: "the step keeps the last passing result outside every tracked tree, in the change's practice-result store (`<git common dir>/osgk/complete/<change>/`): the same result serves the comparison after the archive and the pre-integration check on the integrated tree, and the completion entry records its path once." | Replaces "keep the last passing result outside the repository as one file", which the store of D3 no longer matches: the step keeps the result itself, in the change's practice-result store | design D3 of change `change-complete-and-review-dispose`; Change Review round 1, RF7 |
| `resolve-before-archive`: "`./osgk change.complete <change> --step resolve-before-archive` applies a default update only when every conflict is whitespace-only, and otherwise refuses `default-update-refused (stop)`; it prints what it applied and the proof." | The step names its command and the refusal that holds the mechanical bound (RF5) | design D3 of change `change-complete-and-review-dispose`; Change Review round 1, RF7 |
| `links-and-integration-check`: "`./osgk change.complete <change> --step links-and-integration-check` runs these with the link rewrites and the archived checks, and prints the result of each." | The step names its command | design D3 of change `change-complete-and-review-dispose`; Change Review round 1, RF7 |
| `record-completion`: "`./osgk change.complete <change> --step record-completion` drafts the completion entry from these results; fill in the success measures and the dispositions, and leave the drafted Pre-integration check line as written." | The step names its command, says that it drafts the entry, and that the drafted Pre-integration check line stays as written | design D3 of change `change-complete-and-review-dispose`; Change Review round 1, RF7 |
