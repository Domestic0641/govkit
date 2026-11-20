# Table: the rules a card pastes or an agent fetches

One section for each rule that is not always-on at the base, and one for each rule that is new. A row names sentences of the rule's Statement as it stands in the reference copy (`../../reference/framework-before-m3.md`); `node openspec-kit2/bin/trace.mjs split <rule id>` prints them with their numbers. [`../README.md`](../README.md) explains the columns, the placements and the walk back to the original kit.

## routing.close-with-a-trace

Not pasted on a trial card. The two approval stops say to print it (`./osgk rule routing.close-with-a-trace`) when the owner weighs or chooses route elsewhere or withdraw for an idea with committed records, and before a split is proposed. The route `withdraw` prints it when it refuses a close without its disposition entry (trial patch). It gains the sentences on these paths that the two stops held, and the closing paragraphs of `routing.follow-up-outcomes`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–5.1 | rule · on demand | Unchanged, and printed when a closing path arises. |  |
| 6.1–6.2 | rule · shortened | Each of the two list items pointed to a paragraph of `routing.follow-up-outcomes`. The paragraph is now in this rule, so the pointer reads ("Closing an idea", below) and ("The closing rule", below). | owner 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D10 to D12) |
| 6.3–8.2 | rule · on demand |  |  |

## routing.follow-up-outcomes

The trial text keeps "Proposed ideas", which three of the cards use. The closing paragraphs move to `routing.close-with-a-trace`, and one paragraph is added, "Closing and cleanup", which says where they are: the always-on topics `open-items` and `follow-ups` point to this rule for them.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.3 | removed · repeats | The always-on topic `follow-ups`, "Asking": one list with one question at the action's next stop, `point` for a yes and `drop` for a no. The fact slot `follow-ups.raised` prints the list, and it shows only what is still unconfirmed. | owner 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D10 to D12) |
| 2.1 | rule (routing.close-with-a-trace) · kept | "The closing rule", printed at the stop when a closing path arises. The always-on topic `follow-ups`, "Before a close", states it too. |  |
| 2.2, 3.1–3.3 | later | `change.complete`. |  |
| 4.1–4.5 | removed · repeats | The card of `change.propose` states it, and no other action needs it: "Follow-ups at this stop" in `approve-meaning`, and `write-meaning` on `done`, `point` and `drop`. The always-on topic `open-items`, "Before a close", states the rule and its one exception. | owner 2026-11-16 (design D11, for-owner Q12; design D12) |
| 5.1–5.2, 6.1–6.2, 7.1–7.4, 10.1–10.3 | rule (routing.close-with-a-trace) · kept | Moved whole, under their own leads. On the ordinary path of `change.propose` the card says to list the orphaned follow-ups, each with a recommendation. |  |
| 8.1–9.3 | rule · kept | "Proposed ideas": the judgment three cards share. |  |

## sessions.planner-session

Not cited by a trial step. Unchanged in `framework.md`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | code | The start command (`bin/action.mjs`, the planner-session lookup) refuses a start in a session that is not the target's planner session, and names that session. | owner 2026-11-15 and 2026-11-16 (change `design-planner-session-and-launches`, design D5) |
| 1.2–1.3 | removed · repeats | The always-on rule `sessions.planner`, "One session" and "Never two". The run block of every card names the primary checkout as the place of the drafts. | owner 2026-11-15 and 2026-11-16 (change `design-planner-session-and-launches`, design D5) |
| 2.1–2.2 | card (change.propose) · kept | In `write-meaning`: only this action of the four creates a worktree. |  |
| 3.1–3.2 | code | `osgk session find` names the planner session, and the start command uses the same lookup. | owner 2026-11-15 and 2026-11-16 (change `design-planner-session-and-launches`, design D5) |
| 4.1–4.3 | code | The start command writes the label that makes a session the planner session. A route cannot start a session until item Sb builds it. M3: Sb. | owner 2026-11-15 and 2026-11-16 (change `design-planner-session-and-launches`, design D5) |
| 5.1–5.4 | removed · repeats | The always-on rule `sessions.planner`, "Never two": take the work over only on the owner's explicit yes that names that session. | owner 2026-11-15 and 2026-11-16 (change `design-planner-session-and-launches`, design D5) |
| 6.1–6.2 | later | The actions that start a worker, a reviewer or an executor. Neither `idea.intent` nor `change.propose` starts one. `idea.research`, which does, keeps the boundary in `delegate-research` and prints `sessions.owner-questions` before a launch. |  |
| 7.1–7.3 | removed · repeats | The always-on topic `context-rules`, "Read from the repository". | owner 2026-11-15 and 2026-11-16 (change `design-planner-session-and-launches`, design D5) |

## sessions.route-kinds

Unchanged. Not pasted: `delegate-research` says to print it before the first launch. No route of the four built actions hands work to another session until item Sb builds that; a delegate step does.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–6.4 | rule · on demand | It applies only when research is delegated: "When a session has finished" says who closes a worker. |  |

## sessions.context

Unchanged. Not pasted: `delegate-research` says to print it before the first launch. The four built actions run in the planner session, and their route commands cannot start, branch or choose a session until item Sb builds that; a delegate step can hand a unit back.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–11.2 | rule · on demand | It applies only when research is delegated: a unit handed back to its worker, and the line that records a reset. |  |

## sessions.owner-questions

Unchanged. Not pasted: `delegate-research` says to print it before the first launch.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–7.2 | rule · on demand | It applies only when research is delegated. |  |

## sessions.launches

Unchanged. Not pasted: `delegate-research` says to print it before the first launch.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–15.2 | rule · on demand | It applies only when research is delegated. M3: command candidate 4 of M1 (`osgk session start` prints the approval table when it refuses). |  |

## sessions.waiting

Unchanged. Not pasted: `delegate-research` says to print it before the first launch.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–8.1 | rule · on demand | It applies only when research is delegated. |  |

## sessions.orchestration

Unchanged. Not pasted: `delegate-research` and `what-solution` each name the condition and the command that prints it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–8.1 | rule · on demand | It applies only when the owner prescribes who does the work, or asks for a design of that. |  |

## planning.explore-stance

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.3 | rule · kept | Boundary or judgment that the trial cards use. |  |
| 2.1 | removed · repeats | The always-on rule `owner.requests`, "Consequential questions only": ask only questions whose answer can change something, and say why each matters and what its answer changes. | planning R260 |
| 2.2–5.2 | rule · kept |  |  |
| 6.1–6.2 | later | The review actions. |  |

## planning.minimum-sufficiency

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.5 | rule · kept | Boundary or judgment that the trial cards use. |  |
| 1.6 | later | `change.execute`. |  |
| 2.1–5.3 | rule · kept |  |  |
| 6.1 | later | `change.execute` and the recovery of a spec. |  |
| 7.1–7.6 | later | The review actions and `review.dispose`. |  |

## planning.outcome-fidelity

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.2 | rule · kept | Boundary or judgment that the trial cards use. |  |
| 1.3 | later | `change.execute`. |  |
| 2.1–2.3 | later | Acceptance and completion. |  |
| 3.1–3.2 | rule · kept |  |  |
| 4.1–4.3 | later | Execution, delivery review and acceptance. |  |
| 5.1–7.3 | rule · kept |  |  |
| 8.1–8.2 | later | The correction route, after delivery. |  |

## planning.protected-meaning

Every sentence is kept. Two paragraphs are added, "The pattern" and "The self-check": the shared pattern of the objective, the sequence and the meaning, stated once (roadmap item M2; owner 2026-11-20).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–8.2 | rule · kept | The core boundary of the three approval stops. |  |

## planning.change-boundaries

Unchanged.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–7.1 | rule · kept | The judgment of `single-change-or-sequence` in two actions. |  |

## planning.compose-existing

Unchanged. Not pasted: `change.propose` is the one action of the four that cites it. Its first sentence is on that card, with the condition and the command that prints the rest.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | card (change.propose) · kept | "Compose before building", in `what-solution`. |  |
| 1.2, 2.1–2.2, 3.1–3.2 | rule · on demand | Printed before the agent wraps or extends an upstream tool, or duplicates behaviour that exists; the card names the condition. |  |
| 4.1 | later | The review actions. |  |

## roadmap.relationship

Unchanged. Not pasted: `single-change-or-sequence` of `change.propose` says to print it for a sequence item.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–8.3 | rule · on demand | It applies only when the change is an item of a sequence. |  |

## roadmap.sequencing

Unchanged. Pasted on the card of `idea.propose-sequence`; `change.propose` says to print it for a sequence item.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–4.1 | rule · kept | The judgment of the sequence. |  |

## research.sources-and-depth

Unchanged.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–5.1 | rule · kept | The judgment of how much research. |  |

## research.credible-choices

Unchanged.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.1 | rule · kept | The judgment of which alternatives to develop. |  |

## evidence.validate-relative-to-claim

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–5.1 | rule · kept | Boundary or judgment that the trial cards use. |  |
| 6.1–6.5, 7.1–7.2 | later | Verification of a delivery: its checks, and what counts as skipped. |  |

## evidence.exploratory-vs-confirmatory

Unchanged. The trial template of `research › report` no longer names it, because the template states it; so the card of `idea.intent` no longer carries it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.1 | rule · kept | Cited by the research steps. |  |

## evidence.least-elaborate-method

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.2 | rule · kept | Boundary or judgment that the trial cards use. |  |
| 3.1–3.2 | later | `change.write` and the reviews: claims about agent behaviour. |  |
| 4.1–4.2 | later | `change.write`: proof machinery in a plan. |  |
| 5.1–5.4 | later | `change.execute`: a proof workstream. |  |

## evidence.reuse-truthfully

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · kept | Boundary or judgment that the trial cards use. |  |
| 1.2 | later | `change.write`: a plan that reuses evidence from an earlier change. |  |
| 2.1–3.3 | rule · kept |  |  |
| 4.1–4.4 | later | Execution, delivery review and acceptance. |  |

## evidence.experiments

Unchanged. Not pasted: `research-needed` says to print it before an experiment is proposed.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–6.4 | rule · on demand | It applies only when an experiment is proposed. |  |

## review.rigor

Cited by `review-research` alone in the trial.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–4.3 | rule · kept | Boundary or judgment that the trial cards use. |  |
| 5.1–5.2 | later | A review the owner requested. |  |
| 6.1–6.5 | rule · kept |  |  |
| 7.1–7.2, 8.1–8.2 | later | `review.planning` and `review.delivery`. |  |

## owner.authority

Unchanged.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–14.3 | rule · kept | The authority boundary of every approval. Kept whole. |  |

## owner.clear-communication

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · kept | Boundary or judgment that the trial cards use. |  |
| 1.2 | later | Actions that write durable documents. |  |
| 2.1–5.2 | rule · kept |  |  |

## work.delegation

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.2 | rule · kept | Boundary or judgment that the trial cards use. |  |
| 2.1–2.3 | later | `change.write`: the size of a task. |  |

## docs.one-owner

Not cited by a trial step. Unchanged in `framework.md`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–5.1 | later | Actions that plan or write documents. |  |
| 6.1–6.2 | removed · repeats | Item (e) of the list "A sound sequence": material that another record owns is linked, not copied. It was the one clause `review-sequence` took from this rule. | planning R131e, R676a |
| 7.1 | later | The review actions. |  |
