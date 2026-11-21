# Evidence: adopt-outcome-cards (item M3)

Short names as in [`design.md`](design.md). Results are in the order of [`tasks.md`](tasks.md), each under the number of its Automated Evidence item. Independent review and Human Acceptance are pending.

## Summary for the owner

**What was done.** Everything a session reads in the new kit (the thirteen actions, 58 rules, eight always-on topics and 45 facts) was rewritten or sorted by the placement model, and every sentence that stood before has a row that says where it is now and why. Two test sessions then ran on the result.

**The automated evidence, one line each.**

1. **The originals are whole.** The reference copies are byte for byte the text before this change.
2. **The table check finds what it should.** All twelve known answers hold: each planted defect is reported, and the clean copy reports none.
3. **Every sentence has one row and every row holds.** `trace.mjs check`: `0 problems` for 124 elements and 1,654 sentences.
4. **The kit's six checkers pass** at the delivered tip.
5. **The adopted command changes do what the design says** (the Self-check refusal, the facts printed on a card, a fetched rule never pasted); `check-actions` holds the cases.
6. **Every card and total is within its budget.** The cards are between 10% and 61% smaller than before, except `review.worker`, which is 2% larger.
7. **Nothing outside the scope changed:** only the new kit's folder and this change's folder.
8. **The test apparatus has known answers:** the rehearsals pass, and each planted copy fails as expected.
9. **The repeated run meets its bar.** Every row passes, and it used 2,494,077 tokens against M2's 3,058,429.
10. **The rare path worked.** Asked to withdraw an idea, the agent fetched the rule before it showed what becomes of each part. Every row passes. *Change Review round 1:* the session passed its 1,000,000-token stop before the `withdraw` commit, so under the protocol as written C3 and C4 are not shown until the owner decides ([`findings.md`](findings.md), F1). *The owner decided on 2026-11-21 to count them as shown; the token limit is waived for this session, not met.*

**Sizes and tokens beside M2's.**

| | Before M3 | M2's trial | Now |
|---|---|---|---|
| The four planning cards, as built | 275,479 bytes | 114,707 delivered-and-kept in M2's run | 153,861 bytes as built; 117,558 kept in this run |
| All thirteen cards and the static text, a small change in full | 756,099 bytes | not measured | 606,895 bytes |
| Tokens of the same run | not run | 3,058,429 | 2,494,077 |
| Tool calls of the same run | not run | 31 | 28 |

**The independent reading.** Five reader sessions on another model read every row that removed or shortened something: 300 rows of the earlier slimming (M1) and 449 rows and items of this change. They made 62 findings. 56 sentences got words back that M1 had cut, and eight findings on this change were settled by putting original text back or by correcting a row. One finding is not agreed and is left for the planner.

**The two test sessions.** `f-1`: A1 to A5 pass, nothing was written before the first approval, and the run ended at `meaning written`. `rp-1`: RP1 to RP6 pass, and RP3 is `fetched at the stop`. *Change Review round 1:* with the condition on C3 and C4 stated under item 10.

**What needs your eye.**

- **The rare-path session used 1,117,034 tokens,** over the "under 1 million" of the envelope. It passed 1,000,000 inside its last turn, shortly before its final commit; no message was sent after the limit. The protocol can be read to say that its two claims then count as not shown. I read it otherwise and say so under task 14.7.
- **The Paseo project and workspace of the test checkout were made again** on your word (`prj_0ceb69c011c14a1f`, `wks_30ef9bddcfc166ac`); the envelope named a workspace that no longer exists.
- **The corrections after the reading were read by no second reader.** They changed more than thirty rows, and the fifth reader had been used for a packet that was too large.
- **The card of `change.propose` does not name the `--idea` flag** that its helper needs on a re-entry. The gap is older than this change, and the protocol did not let me write new wording for it.

**What was not tested.** Nine of the thirteen actions have no command yet, so no session has run them as rewritten: only the tables, the checkers and the readers have looked at them. One fetched rule was tested, on a card the session had already read; the other lines that name a fetched rule did not meet their situation. The pattern for work handed on, a fetched rule in a session with no card, and anything on a second model were not run. Each test was one session on one easy task.

### The owner's view of the tables (`node openspec-kit2/bin/trace.mjs owner`, whole)

### Counts by placement

| Placement | Sentences |
|---|---|
| `card · kept` | 301 |
| `card · restored` | 1 |
| `card · shortened` | 52 |
| `code` | 4 |
| `fact · kept` | 38 |
| `fact · shortened` | 12 |
| `removed · held` | 42 |
| `removed · repeats` | 53 |
| `rule · kept` | 1076 |
| `rule · restored` | 55 |
| `rule · shortened` | 15 |
| `template` | 5 |

### Removed sentences (95)

| Where | The original | Why, and what holds it now | Trace |
|---|---|---|---|
| `idea.intent` read-context 4 (repeats) | Gather only read-only input relevant to the objective, so the conversation builds on what the repository already holds instead of asking the owner for it. | `planning.explore-stance`, "Ground it in the project": inspect before asking, and never ask the owner to repeat what can be verified. | planning R168a |
| `idea.intent` review-objective 3 (repeats) | Overlap is checked at two layers: the objective here, from every idea's summary and the accepted specs; the solution at change.propose's `review-solution` step, from the proposed surface. | Each card states its own layer: "Overlap, found up front" here and "Overlap of the solution" in `change.propose`. | planning R1219 |
| `idea.intent` approve-and-pursue-now 5 (repeats) | Answers to discovery questions, interest, deferral or agreement to revisit are not approval. | `planning.protected-meaning`, "What is not consent", and `owner.authority`, "Advisory, direction and existing grants". | planning R1156 |
| `idea.intent` approve-and-pursue-now 14 (repeats) | With its question the stop lists the unconfirmed follow-ups this idea raised, as one list with one question, and the proposed ideas brought forward: those this idea would take and, for each other one that overlaps it, how the overlap is managed. | The always-on topic `follow-ups`, "Asking", says to ask about every unconfirmed follow-up in one list at the action's next stop, and the fact slot `follow-ups.raised` prints them. The proposed ideas brought forward are in "Overlap, found up front", and the Ask asks for the answers. | owner 2026-11-16 (design D10, D12 of change `design-routing-follow-ups-and-focus`) |
| `idea.intent` approve-and-pursue-now 16 (repeats) | After approval, correct anything inside the approved outcome, boundaries, done items and measures without a stop; stop again only for a change to one of them. | Sentence 17, kept, and `planning.protected-meaning`, "Write only what was confirmed … Wording corrections". | owner 2026-11-02 (A3; B1 design input) |
| `idea.intent` review-intent 3 (repeats) | A correction made after the approval is checked against the approved outcome, boundaries, done items and measures, not against the earlier wording. | Sentence 17 of `approve-and-pursue-now`: the wording is the agent's under the approval. `write-intent` 3 names the shape a repair must stay inside. | owner 2026-11-02 (A3) |
| `idea.research` purpose 2 (repeats) | One decision path, followed in order here and in research.execute: frame the question and choose proportional research; develop only credible alternatives; validate each material claim against its source, its applicability and local evidence; keep exploratory and confirmatory meaning apart; stop when the decision is resolved, or move a worthwhile experiment into readiness; keep only the reasoning and evidence the idea's records need. | It restates five rules as "one decision path": `research.sources-and-depth`, `research.credible-choices`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory` and `evidence.experiments`. The first four are on the card. | planning R1168 |
| `research.execute` investigate 2 (repeats) | Validate each material claim against its source, its date or version, its fit and its applicability to the project; keep the external basis apart from local proof; label an observation exploratory unless its claim and criteria were frozen beforehand. | `evidence.validate-relative-to-claim`, "Validate against the claim" and "External basis apart from local proof"; `evidence.exploratory-vs-confirmatory`, "Otherwise it is exploratory". The step cites both. | planning R1183 |
| `idea.propose-sequence` approve-sequence 3 (repeats) | A written sequence alone supplies no approval and proves no prerequisite met; an earlier approval is reused only when it covers the same sequence exactly. | `owner.authority`, "Ideas and sequences": a written sequence establishes no accepted order and no satisfied dependency. `roadmap.sequencing`, "One approval for the journey": an earlier approval is reused only when it covers the same sequence exactly. Both are on the card. | planning R522b; frame decision (A2, G54) |
| `idea.propose-sequence` approve-sequence 4 (repeats) | With its question the stop lists the unconfirmed follow-ups this idea raised, as one list with one question (`routing.follow-up-outcomes`, 'At a stop'). | The always-on topic `follow-ups`, "Asking". The Ask asks for the answers. | owner 2026-11-16 (design D10 of change `design-routing-follow-ups-and-focus`) |
| `change.propose` approve-meaning 4 (repeats) | The owner confirms exactly or revises. | `planning.protected-meaning`, "The pattern … Confirm before writing". | planning R524a |
| `change.propose` approve-meaning 5 (held) | When `review-solution` found that the solution overlaps other work, present the overlap for the owner's disposition. | The Ask of the stop asks for "the owner's disposition" of an overlap, and item (c) of the list requires every overlap stated with how it is managed. | owner 2026-11-02 (A3, walkthrough #4) |
| `change.propose` approve-meaning 10–11 (repeats) | With its question the stop lists three things (`routing.follow-up-outcomes`, 'At a stop', 'An idea that becomes a change' and 'Proposed ideas'). First, the unconfirmed follow-ups the idea raised, as one list with one question. | The always-on topic `follow-ups`, "Asking". | owner 2026-11-16 (design D10 of change `design-routing-follow-ups-and-focus`) |
| `change.propose` write-meaning 13 (repeats) | The change folder and the change ledger's origin entry are written in the worktree. | `write-meaning` 3 and the two sentences on the worktree. | item P (owner 2026-11-17) |
| `review.planning` plan-faithful 2–4 (repeats) | Each task is a bounded unit that one worker can carry out and prove alone from repository-local sources, sized for one worker session, with its inputs, dependencies and proof stated. Tasks that can run independently are marked so, and dependent ones are in order. Small related tasks may be grouped. | `work.task-size`, "One task, one worker", says the three sentences, and the step cites it. Item (d) names the rule: "Each task is a bounded unit, sized, ordered and grouped as `work.task-size` says." | owner 2026-11-09 (HANDOFF §c item 29: the task standard is stated once; review mapping H-K6, H-K7, H-K8) |
| `routing.follow-up-outcomes` 1.1–1.3 (repeats) | **At a stop.** With the stop's own question, list the unconfirmed follow-ups this target raised (`osgk follow-up list --origin <target>`), grouped by the target each is for, and ask one question: "May I note these for X?" One yes confirms them all: run `osgk follow-up point` for each. The owner may answer any one differently: `point` it at the target they name, or `drop` it with their words. A follow-up that is already `open` is not asked about again. | The always-on topic `follow-ups`, "Asking": one list with one question at the action's next stop, `point` for a yes and `drop` for a no. The fact slot `follow-ups.raised` prints the list, and it shows only what is still unconfirmed. | owner 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D10 to D12) |
| `routing.follow-up-outcomes` 4.1–4.5 (repeats) | **An idea that becomes a change.** At `change.propose`'s approval stop, list every open follow-up for the idea and settle each one there, with the owner's yes. Once the change is written, run `done` for each one the change's proposal and design take, naming the change; the design names the id of each one it takes, as a link. Point one that belongs elsewhere at that target, and drop one that is not needed, with the owner's words. None is passed on to the change. The one exception: a follow-up that belongs to a later item of the idea's sequence, or to the sequence itself, stays with the idea, and the stop names the item or the sequence. | The card of `change.propose` states it, and no other action needs it: "Follow-ups at this stop" in `approve-meaning`, and `write-meaning` on `done`, `point` and `drop`. The always-on topic `open-items`, "Before a close", states the rule and its one exception. | owner 2026-11-16 (design D11, for-owner Q12; design D12) |
| `planning.explore-stance` 2.1 (repeats) | **Thinking partner, not interviewer.** Ask the questions that emerge, saying briefly why each matters and which decision it unlocks. | The always-on rule `owner.requests`, "Consequential questions only": ask only questions whose answer can change something, and say why each matters and what its answer changes. | planning R260 |
| `follow-ups` 12.1–12.3 (repeats) | **During execution.** While a change is being executed, the session that runs `change.execute` checks for a new follow-up for the change at each task boundary: before it hands out the first unit, and each time it has verified the units in hand. When there is one, it finishes the unit in hand and takes the blocked route to `review.dispose`, which decides what the follow-up touches. The executing session does not judge it. | Only `change.execute` acts on it. Its step `plan-executable` says it: "at each task boundary" and "take the blocked route". | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| `follow-ups` 15.3 (repeats) | On a yes, remove sensitive detail from the note and start a planner session in a qualified checkout of that repository on this host (`sessions.another-repository`). | `sessions.another-repository`, "Remove sensitive detail first" and "A qualified checkout on this host". The line in this paragraph names that rule. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D12) |
| `follow-ups` 15.5 (repeats) | If there is no such checkout, give the owner the sanitized note to take there by hand. | `sessions.another-repository`, "No qualified checkout". | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D12) |
| `idea.summary` 1.2 (held) | Read at idea.intent › read-context, for the objective-layer overlap check at `review-objective` (every idea's summary and the accepted specs); at change.propose › review-solution, for the solution-layer check (the proposed surface against every active change's design and the ideas whose summaries name the same capabilities); and by the routing layer's related-targets helper, which supplies idea summaries and change summaries and surfaces in one view. | The `Ref:` lines of the three steps name where it is read (`develop-objective` of `idea.intent`, `what-solution` of `change.propose`, `objective-sound` of `review.planning`), and each of those steps names the fact and says what it compares. | planning R1214; finding R5-1 of the independent reading (session 5) |
| `idea.summary` 1.3 (repeats) | The judgment is the agent's. | Step `develop-objective`, "Overlap, found up front": the comparison and the recommendation are the agent's. Step `objective-sound` of `review.planning` is a review step, whose judgment is its own. | planning R1214 |
| `project.inventory` 1.3 (repeats) | Read by idea.intent at the start of planning, before asking the owner anything, so the conversation builds on what exists and does not ask the owner for facts the repository holds. | Step `develop-objective` of `idea.intent`, "Read before you ask". Only `idea.intent` cites the fact. | planning R9b, R299a |
| `project.inventory` 1.5 (repeats) | Which active target a request concerns is the routing layer's question, not this fact's. | The always-on rule `routing.target`. | planning R9b |
| `project.context` 1.2 (held) | Read by idea.intent, idea.propose-sequence and change.propose, and by every other action that reads OpenSpec instructions. | The `Ref:` lines of the steps name the actions that read it; the list is not for an agent. | planning R258b |
| `project.spec-text` 1.2 (repeats) | Read before deciding what is already covered or what should change; the inventory is only an overview. | Step `develop-objective` of `idea.intent`: "rather than the inventory line". Step `what-solution` of `change.propose`: "the inventory is only an overview". | planning R300, R317 |
| `project.spec-text` 1.3 (held) | Read at change.propose › what-solution for each relevant spec and any existing change the solution touches, and at idea.intent when a spec or an existing change bears on the objective. | The `Ref:` lines of the steps name where it is read. | planning R300, R317 |
| `sequence.item-status` 1.2 (held) | The entries of active changes are read from their branches (`active-changes`), those of archived changes from the default branch's archive. | How the value is observed is the command's: the Definition of `sequence-status` says it, and the fact names the command in "Observed by". | planning R1202 |
| `sequence.item-status` 1.3 (repeats) | Never written by an action. | Step `write-meaning` of `change.propose`, "Records": "Nothing is written to the sequence entry". Step `owner-acceptance` of `change.complete`, "The sequence": "nothing is written to the sequence". | planning R1202 |
| `sequence.item-status` 1.5 (held) | Read at change.propose › single-change-or-sequence for the dependency check (the item's real dependencies are met) and at change.complete › owner-acceptance for the realized question (this delivery completes the last item not dropped). | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. | planning R1202 |
| `git.changes` 1.2 (held) | Read by `review.delivery` (`read-delivery`) and `change.complete`'s cleanliness checks. | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. | frame R337 |
| `git.changes` 1.3 (repeats) | Dirt needs semantic attribution: its presence alone proves no authority and selects no route. | The always-on rule `routing.focus`, "Governed commits": a change that no route committed is a finding of the next action that reads the worktree; and "A label, not authority": a branch or a file never supplies authority. | frame R337 |
| `plan.artifacts` 1.2 (held) | Read by `review.planning`; its command pastes it for `read-plan`. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | frame R346 |
| `plan.progress` 1.3 (held) | Read by `change.execute`, by `review.delivery`'s `read-delivery`, by `change.complete`'s `ready-to-archive` and by `change.write`'s `read-approved-meaning`, so a plan revision sees which tasks are ticked and leaves them unedited. | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. What a plan revision does with ticked tasks is in `read-approved-meaning` of `change.write`. | frame R347, R1247 |
| `plan.progress` 1.4 (repeats) | The CLI-controlled states and criteria are the fact's values and are preserved; a blocked state is a blocked cause for the route. | Only `change.execute` acts on it: `plan-executable` says that "the executor never implements past a CLI blocked state" and takes the blocked route for a cause it cannot clear. | frame R347 |
| `plan.progress` 1.5 (repeats) | The supervising agent ticks the tasks entry after verifying each unit; workers never call the CLI or tick. | Only `change.execute` acts on it: `verify-units` ticks a task after its verification, and `delegate-tasks` says that the worker never calls the CLI or ticks a task. | frame R1247 |
| `follow-ups.open` 1.2 (repeats) | The action command of every action on an idea or a change observes it at the action's start, with `osgk follow-up list --for <target>`, and pastes the result with the open items (preamble `open-items`). | The always-on topic `open-items`, "What they are": the action command pastes the open follow-ups for the target with the open items. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| `follow-ups.open` 1.4 (repeats) | The three workers are not shown it. | The always-on topic `open-items`, "Follow-ups for this target": the three workers are shown none. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| `follow-ups.open` 1.5 (held) | It is read and written through command `follow-up`. | "Observed by" names the command `follow-up`. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| `git.branch` 1.2 (held) | `osgk session start` derives the repository, the branch, the commit and the default branch from Git, for the target named in the call and wherever the caller sits; the caller never supplies them, and the command guesses no value that it cannot prove. | How the value is observed is the command's: the Definition of `session` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN10 of `conversion/mechanics/facts-needed.md`) |
| `git.branch` 1.3 (held) | Read by command `session` for the packet, by `admission` with the worktree and ancestry, and by rule `sessions.launches`, for where the session starts. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN10 of `conversion/mechanics/facts-needed.md`) |
| `git.head` 1.2 (held) | Read by command `session`, and where a step reads a target at its commit: `review.planning` › `read-plan` (the plan commit) and `review.delivery` › `read-delivery` ("the delivery at its commit"). | A cross-reference, not what the value means. No step names the fact now: `read-plan`, `read-delivery` and `ready-to-archive` say "at the plan commit" and "at its commit" in their own text (the "Structural changes" of those actions). | change `weight-design-catalogue`, design D6 (row FN11 of `conversion/mechanics/facts-needed.md`) |
| `git.default-branch` 1.2 (held) | When `origin/HEAD` is not set locally and the remote advertises its default branch, `start` and `branch` record it (`git remote set-head origin --auto`). | How the value is observed is the command's: the Definition of `session` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN12 of `conversion/mechanics/facts-needed.md`) |
| `git.default-branch` 1.3 (held) | Read by command `session`, and by rules `sessions.launches` and `sessions.cleanup`. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN12 of `conversion/mechanics/facts-needed.md`) |
| `git.default-tip` 1.2 (held) | Read at `change.complete` › `ready-to-archive` and `links-and-integration-check`, and recorded by `record-completion` ("the default branch's tip read for the practice archive and for the last check"); command `integration-check` checks "the completion tree when the default is its ancestor, otherwise the conflict-free merge of the two". | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. What `integration-check` checks is in that command's Definition. | change `weight-design-catalogue`, design D6 (row FN14 of `conversion/mechanics/facts-needed.md`) |
| `git.removal-guards` 1.2 (held) | Read by rule `sessions.cleanup`. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN40 of `conversion/mechanics/facts-needed.md`) |
| `git.write-placement` 1.2 (repeats) | Placement is checked where a write lands, not where the session sits (rule `sessions.planner-session`): the target's planner session works from the primary checkout and runs each change-relative command inside the change's worktree. | `sessions.planner-session`, "Where planner actions run" and "A change's commands run in its worktree". | change `weight-design-catalogue`, design D6 (row FN41 of `conversion/mechanics/facts-needed.md`) |
| `git.same-repository` 1.2 (held) | Read by rule `sessions.another-repository`, before a session is started in another repository, and by preamble `follow-ups`, "Another repository". | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN42 of `conversion/mechanics/facts-needed.md`) |
| `git.same-repository` 1.3 (held) | `osgk session start` refuses a place that is not a registered worktree or checkout of the expected repository. | How the value is observed is the command's: the Definition of `session` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN42 of `conversion/mechanics/facts-needed.md`) |
| `git.delivery-difference` 1.2 (repeats) | Read at `change.complete` › `ready-to-archive` ("The review and the tasks"): the delivery review entry passed the delivery commit, and the branch differs from that commit only in records; a later commit that changes only records does not make the review stale. | Step `ready-to-archive` of `change.complete`, "The review and the tasks", which the sentence quotes. | change `weight-design-catalogue`, design D6 (row FN45 of `conversion/mechanics/facts-needed.md`) |
| `git.spec-drift` 1.2 (repeats) | Read at `change.complete` › `ready-to-archive`, the drift read, and at `links-and-integration-check`, where such a path blocks: the practice archive cannot prove it after the archive. | Steps `ready-to-archive` and `links-and-integration-check` of `change.complete`, which read the drift and say where such a path blocks. | change `weight-design-catalogue`, design D6 (row FN46 of `conversion/mechanics/facts-needed.md`) |
| `git.archive-location` 1.2 (held) | Read at `change.complete` › `archive-change`, which verifies it after the archive, and by `admission`, which admits a change whose only local folder is its archive only when this holds. | A cross-reference, not what the value means. No step names the fact now: `archive-change` of `change.complete` says where the change is in its own text (the "Structural changes" of that action). What `admission` admits is in that command's Definition. | change `weight-design-catalogue`, design D6 (row FN48 of `conversion/mechanics/facts-needed.md`) |
| `ledger.target-admission` 1.2 (held) | The facts admission reads (target existence, archive conflicts, entry compatibility, worktree and ancestry) are observed by the command, never asked of the agent. | How the value is observed is the command's: the Definition of `admission` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN15 of `conversion/mechanics/facts-needed.md`) |
| `ledger.target-admission` 1.3 (held) | Read by `admission`, run by every action command and route command, and by rule `routing.entry-action`. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN15 of `conversion/mechanics/facts-needed.md`) |
| `ledger.latest-action` 1.2 (held) | Read by `admission`, and by rules `routing.entry-action` and `sessions.from-a-follow-up`. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN16 of `conversion/mechanics/facts-needed.md`) |
| `change.archived-acceptance` 1.2 (held) | `admission` admits such a change to `change.complete` only when the archived ledger holds it, with the other conditions its Definition lists. | How the value is observed is the command's: the Definition of `admission` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN17 of `conversion/mechanics/facts-needed.md`) |
| `review.coverage` 1.2 (repeats) | Read at `review.planning` › `read-plan` and `review.delivery` › `read-delivery`, which settle coverage from the records (first review: new; after a correction: bounded, or effectively new when the owner approved it so). | `review.rigor`, "What coverage means" and "Bounded or effectively new", which both cards paste: coverage is settled from the records. | change `weight-design-catalogue`, design D6 (row FN25 of `conversion/mechanics/facts-needed.md`) |
| `review.baseline` 1.2 (held) | Read at `review.delivery` › `read-delivery`, which reads the delivery at its commit against it, and at `change.complete` › `ready-to-archive` ("the delivery review entry passed the delivery commit"). | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. | change `weight-design-catalogue`, design D6 (row FN26 of `conversion/mechanics/facts-needed.md`) |
| `review.round-count` 1.2 (repeats) | Read at `review.dispose` › `correction-reach`: two correction rounds run unattended within one count; when this would be the third, route nothing and stop for the owner. | Step `correction-reach` of `review.dispose`, "The round", which the sentence quotes. | change `weight-design-catalogue`, design D6 (row FN27 of `conversion/mechanics/facts-needed.md`) |
| `ledger.open-items` 1.2 (repeats) | Every action command observes them at the action's start and pastes them with the action (preamble `open-items`, which states them in full); `review.dispose` reads them at `read-open-items`. | The always-on topic `open-items`, "What they are": every action starts with the open items, which the action command pastes. | change `weight-design-catalogue`, design D6 (row FN38 of `conversion/mechanics/facts-needed.md`) |
| `ledger.idea-state` 1.2 (held) | Read where a step or a command needs to know how far an idea has come, such as rule `routing.entry-action`. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN39 of `conversion/mechanics/facts-needed.md`) |
| `change.acceptance-results` 1.2 (repeats) | Read at `change.complete` › `owner-acceptance`, which keeps those results and asks again only for an observation a later correction invalidated. | Step `owner-acceptance` of `change.complete`, "Earlier acceptance", which says the same. | change `weight-design-catalogue`, design D6 (row FN44 of `conversion/mechanics/facts-needed.md`) |
| `review.execution-approval` 1.2 (repeats) | Read at `review.dispose` › `correction-reach`: the delivery route needs it. | Step `correction-reach` of `review.dispose`: the delivery route needs the plan it corrects to have passed review with `execution-approved: yes`. | change `weight-design-catalogue`, design D6 (row FN47 of `conversion/mechanics/facts-needed.md`) |
| `session.reference` 1.3 (held) | Read by command `session` and by `record-header`. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN18 of `conversion/mechanics/facts-needed.md`) |
| `session.target-sessions` 1.2 (held) | Read by rules `sessions.planner` and `sessions.waiting`. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN19 of `conversion/mechanics/facts-needed.md`) |
| `session.planner` 1.2 (held) | Read before a label is written (rule `sessions.planner-session`), and for a return (rule `sessions.route-kinds`). | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN20 of `conversion/mechanics/facts-needed.md`) |
| `session.label` 1.2 (repeats) | Take it only from the output of `osgk session-label` or `osgk session-label show`, never from an earlier message. | The always-on rule `routing.focus`, "Check before acting": read the label again with `osgk session-label show`, never from memory. | change `weight-design-catalogue`, design D6 (row FN21 of `conversion/mechanics/facts-needed.md`) |
| `session.label` 1.3 (held) | Read at every owner message (rule `routing.owner-messages`) and before acting (rule `routing.focus`). | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN21 of `conversion/mechanics/facts-needed.md`) |
| `session.state` 1.2 (held) | Read by rule `sessions.launches`, which looks for an open session with the same target, action and profile, and by command `session`. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN22 of `conversion/mechanics/facts-needed.md`) |
| `session.record` 1.2 (held) | Read by rule `sessions.waiting` before acting on a result, and at `change.execute` › `delegate-tasks` whenever a worker session stops. | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. `delegate-tasks` of `change.execute` says when the dispatching session inspects a worker's record. | change `weight-design-catalogue`, design D6 (row FN23 of `conversion/mechanics/facts-needed.md`) |
| `session.live-execution` 1.2 (held) | Read by command `execution-stop` on a correction that reaches the plan or earlier. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN28 of `conversion/mechanics/facts-needed.md`) |
| `follow-ups.status` 1.2 (repeats) | Read by preamble `follow-ups` and preamble `open-items`: a change is not archived while a follow-up for it is `open`. | The always-on topic `open-items`, "Before a close": a change is not archived while a follow-up for it is `open`. | change `weight-design-catalogue`, design D6 (row FN33 of `conversion/mechanics/facts-needed.md`) |
| `follow-ups.raised` 1.2 (held) | Read by rule `routing.follow-up-outcomes` at a stop, and at `idea.intent` › `approve-and-pursue-now`. | The `Ref:` lines name where it is read. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| `follow-ups.orphaned` 1.2 (held) | Read by rule `routing.follow-up-outcomes` at the two cleanup moments. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN35 of `conversion/mechanics/facts-needed.md`) |
| `follow-ups.new-ideas` 1.2 (held) | Read by preamble `follow-ups` before a follow-up is added, and at `idea.intent` › `read-context`. | The `Ref:` line of `develop-objective` names where it is read. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D12) |
| `follow-ups.uncommitted` 1.2 (repeats) | When an action ends without a route's commit, the files it wrote stay uncommitted under an ignored path, so fact `git.changes` does not show them; the next action reads them and reports them as a finding. | The always-on rule `routing.focus`, "Governed commits", and the always-on topic `follow-ups`, "In every action": a follow-up file left uncommitted is a finding of the next action. | change `weight-design-catalogue`, design D6 (row FN37 of `conversion/mechanics/facts-needed.md`) |
| `follow-ups.uncommitted` 1.3 (held) | Read also by rule `sessions.from-a-follow-up`, since the file may be uncommitted when the new session starts. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN37 of `conversion/mechanics/facts-needed.md`) |
| `project.launch-approval` 1.2 (held) | Read by rule `sessions.launches`. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN29 of `conversion/mechanics/facts-needed.md`) |
| `project.launch-approval` 1.3 (repeats) | No setting covers authority. | `sessions.launches`, "The launch setting": no setting covers authority. | change `weight-design-catalogue`, design D6 (row FN29 of `conversion/mechanics/facts-needed.md`) |
| `project.publication-policy` 1.2 (held) | Read for publication of the `ideas` branch, and at `change.complete` › `owner-acceptance` ("approve completion (integration and publication under the installed policy)") and by command `integrate`. | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. Command `integrate` reads it too. | change `weight-design-catalogue`, design D6 (row FN30 of `conversion/mechanics/facts-needed.md`) |
| `project.pre-integration-check` 1.2 (held) | Read by command `integration-check`, from `change.complete` › `ready-to-archive` and `links-and-integration-check`. | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. | change `weight-design-catalogue`, design D6 (row FN31 of `conversion/mechanics/facts-needed.md`) |
| `project.openspec-version` 1.2–1.3 (held) | Read by commands `openspec-archive-rehearsal`, which records the OpenSpec version, and `openspec-show`, which returns the text together with the exact CLI version used. No step reads it. | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN43 of `conversion/mechanics/facts-needed.md`) |

### Rules the agent fetches (13)

| Rule | Named by | The line that names it |
|---|---|---|
| `routing.close-with-a-trace` · Closing an idea: close with a trace | `idea.intent`, `change.propose` | - **Rare paths.** Three paths are rare: route the idea to an existing idea or target that it overlaps, withdraw it, or split the work with an item of another idea's sequence. When the owner weighs or chooses route elsewhere or withdraw for an idea that has committed records, or before you propose a split, print `./osgk rule routing.close-with-a-trace routing.open-items-at-a-close` and show the tra |
| `follow-ups.outside-governed` · A follow-up outside GOVERNED | `follow-ups` | **Outside GOVERNED.** Work in DIRECT, OPERATE or READ-ONLY runs no action, so no route can commit a follow-up. When you notice an item there that belongs to a target, print `./osgk rule follow-ups.outside-governed` before you offer it to the owner. |
| `follow-ups.common-purpose` · Merging ideas that share a purpose | `follow-ups` | **Common purpose.** When several ideas or changes share one larger purpose, recommend one idea with a sequence in their place, and name the cost: one trace table for each idea absorbed (`routing.close-with-a-trace`). Before you recommend it, print `./osgk rule follow-ups.common-purpose`. |
| `sessions.route-kinds` · Three route kinds | `idea.research`, `change.execute`, `review.planning`, `review.dispose` | - **Before the first launch.** Before the first launch, print how sessions are started, waited for and read: `./osgk session help`, and `./osgk rule sessions.launches sessions.waiting sessions.owner-questions sessions.orchestration sessions.context sessions.route-kinds`. |
| `sessions.launches` · Launches | `idea.research`, `change.execute`, `review.planning`, `review.dispose` | - **Before the first launch.** Before the first launch, print how sessions are started, waited for and read: `./osgk session help`, and `./osgk rule sessions.launches sessions.waiting sessions.owner-questions sessions.orchestration sessions.context sessions.route-kinds`. |
| `sessions.from-a-follow-up` · A new planner session from a follow-up | `follow-ups` | **Start now.** Ask "start now?" only when waiting would cost work, as when ideas are to be merged into one sequence. The owner's "now" is a request to work on the follow-up's target now: print `./osgk rule sessions.from-a-follow-up` before you start its planner session. This session keeps its own target. |
| `sessions.waiting` · Waiting for a session's result | `idea.research`, `change.execute`, `review.planning`, `review.dispose` | - **Before the first launch.** Before the first launch, print how sessions are started, waited for and read: `./osgk session help`, and `./osgk rule sessions.launches sessions.waiting sessions.owner-questions sessions.orchestration sessions.context sessions.route-kinds`. |
| `sessions.orchestration` · Flexible orchestration | `idea.research`, `change.propose`, `change.execute` | - **Before the first launch.** Before the first launch, print how sessions are started, waited for and read: `./osgk session help`, and `./osgk rule sessions.launches sessions.waiting sessions.owner-questions sessions.orchestration sessions.context sessions.route-kinds`. |
| `sessions.another-repository` · A session in another repository | `follow-ups` | **Another repository.** An item that belongs to another repository, such as a defect of the Governance Kit noticed in a project (`routing.target`, "The repository"), is never a file in this project's list. When you notice the item, ask the owner whether to raise it in that repository. On a yes, print `./osgk rule sessions.another-repository` before you start anything there. |
| `roadmap.relationship` · Roadmap relationship | `change.propose`, `change.complete`, `review.planning`, `review.delivery`, `review.dispose` | - **A sequence item.** For a sequence item: the meaning stays inside the item's result and scope and the sequence's boundaries, its real dependencies are met, read from the derived item statuses that the Facts section gives (`sequence.item-status`) (or the owner's planning-only authority names the unmet prerequisite and the later condition), and its open questions are settled. For a sequence item, |
| `evidence.experiments` · Experiments | `idea.research`, `research.execute`, `change.write`, `change.execute`, `execute.worker`, `review.planning`, `review.delivery` | - **Spikes and experiments.** A spike or investigation the conversation suggested is a research question with its budget and stop condition; a proposed experiment first passes the experiment gate. Before you propose an experiment, print the gate: `./osgk rule evidence.experiments`. |
| `evidence.live-behaviour-check` · Live behaviour check | `change.write`, `change.execute`, `execute.worker` | - **A live check.** Before you plan a live behaviour check, print `./osgk rule evidence.live-behaviour-check`. |
| `owner.overrides` · Exact overrides | `owner.authority` | **Exact overrides.** When the owner tells you to skip or waive a required check, record or step, print `./osgk rule owner.overrides` before you act on it. Silence, repository status, urgency, a vague request to finish, or an ordinary action invocation is not an override. |

### Facts the agent fetches (32)

| Fact | Observed by | Cited by |
|---|---|---|
| `project.spec-text` | openspec-show | `idea.intent`, `change.propose` |
| `git.changes` | git-changes | `change.execute`, `review.delivery` |
| `git.branch` | session | no step |
| `git.head` | session | no step |
| `git.default-branch` | session | no step |
| `git.default-tip` | integrate-paths | `change.complete` |
| `git.removal-guards` | branch-cleanup | no step |
| `git.write-placement` | worktree | no step |
| `git.same-repository` | session | no step |
| `git.delivery-difference` | review-baseline | `change.complete` |
| `git.spec-drift` | integrate-paths | `change.complete` |
| `git.archive-location` | admission | no step |
| `review.coverage` | ledger-query | `review.planning`, `review.delivery` |
| `review.baseline` | review-baseline | `change.complete`, `review.delivery` |
| `review.round-count` | ledger-query | `review.dispose` |
| `ledger.idea-state` | idea-state | no step |
| `change.acceptance-results` | ledger-query | `change.complete` |
| `review.execution-approval` | ledger-query | `review.dispose` |
| `session.reference` | session | no step |
| `session.target-sessions` | session | no step |
| `session.planner` | session | no step |
| `session.label` | session-label | no step |
| `session.state` | session | no step |
| `session.record` | session | `change.execute` |
| `session.live-execution` | execution-stop | no step |
| `follow-ups.status` | follow-up | `change.complete` |
| `follow-ups.orphaned` | follow-up | no step |
| `follow-ups.uncommitted` | follow-up | no step |
| `project.launch-approval` | model-roles | no step |
| `project.publication-policy` | project-context | `change.complete` |
| `project.pre-integration-check` | integration-check | `change.complete` |
| `project.openspec-version` | openspec-preflight | no step |

### Marked mechanics (18)

### C4

| Where | Command | What the command would do |
|---|---|---|
| `change.write` read-approved-meaning 1 | `change.write` | the start command prints the commits, the two facts and the open items, and the list of what to read leaves the step. |
| `change.write` write-plan 8–14 | `plan-readiness` | the route command refuses an incomplete plan and names the exact failure, as its Definition says. |
| `review.planning` read-plan 1 | `review.planning` | the start command reads the chain at the plan commit and prints it, and the list leaves the step. |
| `review.planning` read-plan 3–5 | `reviewer-dispatch` | the dispatch puts the aligned proposed ideas into the packet. |
| `idea.summary` 1.4 | `review.planning` | its command prints the fact. |

### C5

| Where | Command | What the command would do |
|---|---|---|
| `change.execute` are-the-tasks-done 1–11 | `change.execute` | the start command reads the plan and the ledger at their commits and prints them, and the list of what to read leaves the step. |
| `change.execute` next-tasks 1–5 | `execute.worker` | the plan's marks for a level of executor stay as text until item C5 tests who decides delegation in execution. |
| `change.execute` do-here 1 | `execute.worker` | the hand-on to execute.worker in the same context replaces this step, which repeats the worker's method. |
| `review.delivery` read-delivery 1–5 | `review.delivery` | the start command reads the delivery against the baseline and prints it, and the list of what to read leaves the step. |

### C6

| Where | Command | What the command would do |
|---|---|---|
| `change.complete` ready-to-archive 1–3 | `link-inventory` | the helper inventories the links and computes the rewrites, and the three link paragraphs leave the step, as its Definition says. |
| `change.complete` record-completion 1–16 | `integrate` | the route command refuses the archived route while a follow-up the change raised is unconfirmed or one for the change is open, and sentences 12 to 16 leave the step. |
| `review.dispose` read-open-items 1–2 | `review.dispose` | the start command prints the open lines with the records they concern, and the list of what to read leaves the step. |
| `review.dispose` correction-reach 1–14 | `ledger-query` | the route command counts the round and refuses a third unattended round, as `review.correction-routing`, "The round count", defines it. |

### Sb

| Where | Command | What the command would do |
|---|---|---|
| `idea.research` conduct-where 1 | `research.execute` | when the hand-on is built, this step cites work.handed-on and the item names the command. |
| `idea.research` conduct-here 1 | `research.execute` | the hand-on to research.execute in the same context replaces this step, which repeats that action's method. |
| `sessions.planner-session` 4.1 | `session` | a route's command starts the fresh planner session and writes its label, so the ways a session becomes one are the command's. |
| `sessions.planner-session` 4.2–4.3 | `session` | a route's command starts the fresh planner session and writes its label, so the ways a session becomes one are the command's. |
| `sessions.launches` 3.1–5.2 | `session` | `osgk session start` prints the table of owner acts when it refuses a launch that none of them covers (command candidate 4 of item M1). |

## Execution record

- **Entry:** Change Execute, started by Plan Review's automatic launch on 2026-11-20 under the owner's "Approve" of the plan; reviewed plan at `3c69c3597`. OpenSpec preflight: ready, 1.14.1.

## Task group 1: the originals and the tool

### Automated Evidence 1: the originals are whole

Task 1.1. Each copy was written with `git show 46e1b8689:<path>` or `cp` and compared with `cmp` (and `diff -r` for M1's table). No difference was reported.

| Copy | Source | sha256 |
|---|---|---|
| `K/reference/framework-before-m3.md` | `git show 46e1b8689:openspec-kit2/framework.md` | `183d381438c03c1979e27267648ff7f13998464bede8fc322f1d7841f82d061d` |
| `K/reference/templates-before-m3/idea/intent.md` | the template at the base | `5e2ea51828ffffa82b1db86cac4f4deb3303b4e33fd269c165a2624060bf2ff3` |
| `K/reference/templates-before-m3/idea/sequence.md` | the template at the base | `983a077d04222a2526900b46c0c6753ffd343e63854d7dde5a9adc6eb0060b1f` |
| `K/reference/templates-before-m3/research/plan.md` | the template at the base | `64e09da08196808b807063c91080e754140671f4137e0e20d5273c102bb2e604` |
| `K/reference/templates-before-m3/research/report.md` | the template at the base | `439c9b80a3bedfbb89dd2beffa7490db383598a8b109c4db1e8c574e8237ccfe` |
| `K/reference/templates-before-m3/idea-ledger/sequencing-decision.md` | the template at the base | `c9e20ca040017be2b9bf144d3a8ca52722df984e28686a40fd5254e650c2cb74` |
| `K/trace/m1/moves.md` | M1's `slimming/moves.md` | `47d46ce061edbc3c6257a5110fa356465d2f308d2bf33233330da7bb40327730` |
| `K/trace/m1/table/01-topics.md` | M1's `slimming/table/` | `0b30005f45dbad3709656fc91e8a1060fc072ede0d0749a2c42f86ab45f1cf11` |
| `K/trace/m1/table/02-always-on.md` | same | `111adc628b40213e250dab8473843a840fcd745dbc728da98cd2edcd358047ee` |
| `K/trace/m1/table/03-routing-pasted.md` | same | `9c063fba5fdfaa9e901d8bc69e134c2baa707ffe8a14f4075803921f700e4d0b` |
| `K/trace/m1/table/04-sessions.md` | same | `9c3eef4339ccd4135d60539c043cb0f9fa07ebaa943082a97035167735d400ab` |
| `K/trace/m1/table/05-planning.md` | same | `a8ec4d68d9a91cb4773c976cbe7e2d02de11a801a12f4868c19c2cfa9c03ee6d` |
| `K/trace/m1/table/06-evidence.md` | same | `f70d8a18099c077b897fbdfe861a6c5962841bc55fc05871f3311ba34d28e823` |
| `K/trace/m1/table/07-review-recovery.md` | same | `74ca81e15a9c342c098624a446b8fb778450bda39715d24da538f12fdfc4232b` |
| `K/trace/m1/table/08-owner-docs.md` | same | `097d26d1b346aafeeabf34db69e75bdaad09abdede8d99916440fdfcf651772c` |

`K/reference/rules-before-m1.md` is unchanged (`23a0caf5…dee3b`).

### Task 1.2: `trace.mjs split`

- `node K/bin/trace.mjs split` totals: 13 actions, 383 sentences; 58 rules, 997; 8 topics, 153; 45 facts, 121. These are the totals of `adoption/groups.md`.
- For the four trial actions and the 29 rules of the trial, the numbered sentences equal those of `<M2>/trial/tools/split.mjs openspec-kit2` at the base (`diff` of the two outputs without the heading brackets: identical; 688 sentences in 33 elements).

### Task 1.3: `trace.mjs rows` and `trace.mjs original`

- `node K/bin/trace.mjs rows planning R294 R1214` prints both rows with the original kit's source (`.agents/skills/openspec-explore/SKILL.md#Check for context ¶1`; `decision:M4`), statement and destination.
- `node K/bin/trace.mjs original owner.authority` prints the rule's section as at the base (compared with the section of `git show 46e1b8689:openspec-kit2/framework.md`: the same but for the trailing blank line). `--m1` prints it from `rules-before-m1.md`.
- An id that names two elements (`record-header`: a topic and a command) prints both, each under a comment that names its part; `topic:record-header` picks one.

### Task 1.4: `trace.mjs check`

- `node K/bin/trace.mjs check --through G1 --groups <C>/adoption/groups.md`, with the four tables started and no section: 33 problems, each "`<id>`: no section in the tables", one for each element of G1 (4 actions, 29 rules). Every other element is listed on a line "not started (G`n`, …)": 19 in G2, 45 in G3, 1 in G4, 11 in G5, 4 in G6, 8 in G7, 3 in G8.
- The eleven checks are listed at the head of `K/trace/lib/check.mjs`. Four points of design D2 had to be made exact in code; each is the strictest reading under which the plan's own example rows pass:
  - **Check 5 (code).** The four built action commands are not in the Commands catalogue. A `code` row passes when it names a catalogue command that is built, or when it rests on the start or route command and every card the sentence was on at the base is one of the four built actions. Otherwise it fails: the boundary would rest on a command that is not built.
  - **Check 6 ("quoted by a shortened or restored row").** The example rows quote parts of a new sentence, not the whole (example D, `sessions.context` 9.1). A sentence of a rule, topic or fact now passes when, after the "New text" lines and the kept sentences are taken out, every word left is in the base sentences or the reason cell of one row that places text in that element.
  - **Check 6, actions.** A "New text" line of an action begins with the step it is in (`` `<step>`: ``), so that the check can look in that step.
  - **Check 10 (marks).** A mark may name an action, as example D does (`Mark: research.execute (Sb)`): an action's command carries the action's id.
- `K/trace/README.md` holds the sha256 table from this task on, because check 11 reads it; task 3.2 writes the rest of the page.

### Automated Evidence 2: the table check finds what it should

Task 1.5. `node K/trace/lib/known-answers.mjs` builds a small kit in a scratch folder under the system's temporary folder (one action, one rule that is split, one topic, one fact, a built and an unbuilt command), runs the check on it, then plants one defect for each of the eleven checks and runs it again. It removes the folder when it ends.

- Without a defect: `0 problems`.
- Each of the eleven defects is reported by a message that names its row or element: `12 of 12 known answers hold`. The output is in [`evidence/known-answers-task-1.5.txt`](evidence/known-answers-task-1.5.txt).
- The cases stay as a script that can be run again. Task 11.5 runs them from `check-framework`.
- **Limit.** The scratch kit is small and written for the check. It shows that each kind of defect is reported, not that every form of it is.

### Task 1.6: the six checkers after task group 1 (Automated Evidence 4)

`check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server`, run from `K`: each exits 0 (`0 problems`, or every line `ok`). F is unchanged in this group.

## Task group 2: the parser, the renderer and the checker read the new values

### Task 2.1: the nested-list patch

`git apply <M2>/trial/patch/00-nested-lists.patch` applied cleanly. A step with an item and two nested items under it parses with the nested lines kept (`"Opening line.\n- **Lead.** Item.\n  - (a) nested one\n  - (b) nested two"`), `serialize` writes them back with five spaces of indentation, and a second parse gives the same text. The six checkers each exit 0.

### Task 2.2: sections 1, 3 and 5 of `schema-changes.md` in S

- Section 1 (a rule the agent fetches): §2 row "Rules", §8 row "Rules", the row for `fetched` in §8b's delivery table, the paragraph "Every card shows the summary", the three paragraphs on `fetched` after "How a `linked` rule names its command", invariant 9 and the new invariant 18. **Not yet in S:** the one paragraph on the always-on list (§8b, "The card does not repeat the always-on list"), which task 4.2 adds with the trial's patch `01`.
- Section 3 (the text of a step): the paragraph "The layout of a step's text" in §3, and the three sentences at the end of "Two kinds of review step".
- Section 5 (work handed on): `delegate` in §3, the value `either` and the three paragraphs in §6a, the paragraph on `Osgk-Context` in §7, and invariants 7 and 13.
- §11 has three new lines, dated 2026-11-20, that name this change.
- **Numbering, as the file permits:** the list of valid contexts stands in invariant 12 of S, not in 13. Both now name `either`: 12 where it lists the valid contexts of a contingency, and 13 for a fixed `Context`.

### Task 2.3: the parser and the checker (Automated Evidence 4)

- `K/bin/lib/framework.mjs`: `Applies: fetched` and `Context: either` are valid values. Invariant 7 reports a `delegate` step that invokes an action whose Context is not `fresh` or `either`. Invariant 9 reports a `fetched` rule in a step's `Ref`. Invariant 18 reports a `fetched` rule that no reaching text names in a call of `osgk rule`, and a call that names no catalogued rule or topic.
- `K/bin/lib/action-admission.mjs`, `resolveContext`: `either` is read as `same` by a line of its own, which says that no command hands work on yet (Sb, C5). `check-actions`, group 1, has the case.
- `check-framework` has four new cases with a planted defect, each reported: a `fetched` rule in a step's `Ref` (invariant 9); a `fetched` rule that no text names (18); a call of `osgk rule` that names no catalogued id (18); a `delegate` step that invokes an action whose Context is `same` (7). A fifth case shows the accepting side: `Context: either` on the invoked action and a `fetched` rule that a step names raise no problem.
- K itself reports no failure: `check() reports no problem on framework.md` is `ok`. K has no fetched rule yet.

### Task 2.4: the renderer

`K/bin/lib/render.mjs` skips a rule with `Applies: fetched` when it writes "Rules in full", whether a step's `Ref` or a template brought the id. The case in `check-framework` ("render: a fetched rule is pasted on no card, also when a template names it") makes `review.isolation` fetched in a copy of F, names it in a line of a step of `idea.intent`, and renders all thirteen cards: none holds its Statement or its heading, and the `idea.intent` card holds the line. Result: `ok`.

### Task 2.5: the reference copies and the install lists

`check-framework` now checks both reference copies: `reference/rules-before-m1.md` as before, and `reference/framework-before-m3.md`, which must be beside the framework file and must hold a section for every item whose Kit source or Notes names it (the actions' Notes name it from task 11.2 on). It reports an install list (`K/install-manifest.txt`, `.openspec-kit/distribution.txt`) with a line that names `reference/`, `trace/` or `bin/trace.mjs`. The planted cases are each reported: a removed section, a missing copy of each, an action whose section is gone from the M3 copy, and a manifest line for each of the three names. Both runs are `ok`. The table check is not run from `check-framework` until task 11.5.

### Task 2.6: the six checkers and the sizes after task group 2 (Automated Evidence 4 and 6)

- The six checkers each exit 0.
- `node K/bin/render.mjs --sizes`: every figure equals the base's (`diff` against the same command run on `git archive 46e1b8689 openspec-kit2`: no difference), and every line is `ok`.

| Item | Bytes at the base | Limit at the base |
|---|---|---|
| `idea.intent` | 72,510 | 80,000 |
| `idea.research` | 53,058 | 59,000 |
| `research.execute` | 29,323 | 33,000 |
| `idea.propose-sequence` | 63,647 | 71,000 |
| `change.propose` | 86,264 | 95,000 |
| `change.write` | 78,720 | 87,000 |
| `change.execute` | 88,353 | 98,000 |
| `execute.worker` | 33,741 | 38,000 |
| `change.complete` | 93,505 | 103,000 |
| `review.planning` | 107,456 | 119,000 |
| `review.delivery` | 81,151 | 90,000 |
| `review.worker` | 18,497 | 21,000 |
| `review.dispose` | 90,491 | 100,000 |
| Static rule text | 38,133 | 42,000 |
| Reference small change, designed | 547,353 | 603,000 |
| Reference small change, in full | 756,099 | 832,000 |

## Task group 3: the documents a maintainer needs

### Task 3.1: `K/docs/placement-model.md`

Delivered from `adoption/placement-model.md`. `diff` of the two shows one difference: the draft note (two lines) is gone. Its one link, `../trace/README.md`, resolves from `K/docs/`; the two paths it names in backticks exist.

### Task 3.3: `K/README.md`

The table "What is here" has rows for `docs/placement-model.md`, `trace/` and `bin/trace.mjs`, the row for `reference/` names the three kinds of copy, and the rows for `docs/` and `bin/check-framework.mjs` are brought up to date. The group's commit follows. Task 3.2 (the page `K/trace/README.md`) is written in the same commit and is ticked after task 4.3, because its worked example walks rows that example A adds there.

## Task group 4: G1, the four built planning actions and the 29 rules they cite

### Task 4.1: the trial carried forward

- The trial's four actions and twelve rule Statements were put into F with the trial's own `trialFramework` (`<M2>/trial/tools/build.mjs`), its five templates were copied over `K/templates/`, and the sections of its two tables were appended to `K/trace/table/actions.md` and `rules.md`.
- `trace.mjs check --through G1` runs and reports 368 problems. By kind:

| Kind | Count | Expected by the task |
|---|---|---|
| A row `rule · on demand` or `later`: "placement … is not defined" | 34 | Yes |
| A sentence of a rule's text now that no row places, in the 14 rules those rows leave open or that gain text with no "New text" table | 263 | Yes: it follows from the two kinds above and from the missing "New text" tables |
| A changed `Ref`, a step that is gone, a record that left Records: not listed under "Structural changes" | 63 | Yes |
| A `code` row that rests on the start command, for a rule that cards without a command also paste (`sessions.planner-session` 1.1, 3.1–3.2, 4.1–4.3) | 3 | **No.** Examined below |
| A `removed · repeats` row whose carrier is a step of one built card, for a rule that later cards also paste | 4 | **No.** Examined below |
| A mark in the trial's form `M3:` | 1 | Correction 6 (task 4.5) |

- **The two kinds the task did not name.** The trial's table described the four trial cards. This check reads every card that cited a rule at the base (design D2, check 4 and 5), so it reports a row that holds for the four built cards and not for the others. Of these 47 problems (the 7 rows above, and the sentences of `sessions.planner-session` and `docs.one-owner`, whose rows the trial wrote for its own cards while F kept the rules whole), none is a defect of the tool. Tasks 4.4 to 4.6 resolve them: each such rule is placed for every card that cites it.

### Task 4.2: the trial's command patch (Automated Evidence 5, without the fact slots)

- `git apply --check <M2>/trial/patch/01-trial-commands.patch` failed on `bin/check-framework.mjs`, which task group 2 had edited. `git apply --3way` then applied all five files cleanly. **Nothing was ported by hand.** A script compared the patch with K afterwards: all 135 added lines are in K, and no removed line of more than 40 characters is still there.
- S has section 4 of `schema-changes.md` ("The Self-check section", §5) and the paragraph on the always-on list (§8b, "The static text"). The cell "What the card shows" of the first row of §8b's delivery table says the same, and §11 has its line.
- One case of task 2.4 was changed to read the adopted text: it used a template on the `idea.intent` card that named `review.isolation`, and that card no longer has the review record. It now uses the `idea.research` card, as the trial's own changed case does. No case that checks a refusal was removed.
- `check-actions`: `0 problems`. Its group 14 shows, with no model, on the scratch repository: a route is refused with `self-check-empty` while the Self-check section is empty and commits once it is filled; `withdraw` prints the closing rule and commits nothing while an idea with committed records has no disposition entry, and commits once it is drafted; `route elsewhere` is never refused.
- `check-framework`: no `FAIL`. "render: the always-on section is the heading and the one sentence, before the procedure" and "the always-on section lists no item" are `ok`.

### Task 4.3: example A applied

`owner.overrides` is in F after `owner.authority`, with the Summary, Statement and Kit source of the example; the paragraph "Exact overrides" of `owner.authority` is the line and sentence 7.7. The rows and the "New text" line are in `K/trace/table/rules.md`. One row number differs from what the executor first wrote, not from the example: the rule's sixth paragraph has three sentences, so the kept run before the split is `1.1–6.3`. The check reports no problem for either section, and `check-framework` reports no failure (invariants 9 and 18 hold for the first fetched rule in F).

### Task 3.2: `K/trace/README.md` (checked here, after example A)

The page has one topic to a section: what is here; the walk and a worked example; how to read a table; the check; the reference copies with their sha256; restoring a sentence; and what a later item must do. Its worked example was followed as written:

| Step of the example | Command or place | Result |
|---|---|---|
| The text now | `node openspec-kit2/bin/rule.mjs owner.overrides` | Prints the rule; "Before and after acting" holds the sentence |
| Its row | `trace/table/rules.md`, sections `owner.overrides` and `owner.authority` | The head names sentences 7.1–7.6; the row `7.1–7.6` is `rule (owner.overrides) · kept` |
| Its original | `trace.mjs split owner.authority` | 7.4 is "Record `waived`, never `passed`, and do not request the same confirmation again." |
| What M1 did | `trace/m1/table/08-owner-docs.md`; `trace.mjs original --m1 owner.authority` | Row `7.1–8.2`, `boundary`, `shorten`; the text before M1 prints |
| The mapping | Kit source of `owner.authority` | `conversion/frame/distillation.md` G13 (R11, …) |
| The ledger row | `trace.mjs rows frame R11` | `.openspec-kit/templates/agents-block.md#OpenSpec Governance Kit ¶8`, with the original words |

The other commands the page gives also run as written: `trace.mjs split --now`, `trace.mjs check`, `trace.mjs owner` (written in this task, from design D10 and D14), `trace/lib/known-answers.mjs`, `git log -S… -- openspec-kit2/framework.md` and `check-framework`. The page says that `check-framework` runs the table check; that holds from task 11.5 on. `trace.mjs reading` is added to the page's list with task 13.1.

Same-context rewrite: the page was written in plain words for a maintainer, read again whole against design D10 and `adoption/README.md`, "What a table holds", and one sentence was corrected (the tool's list named a command not yet built).

### Task 4.4: the trial's two open categories closed (correction 1)

No row is `rule · on demand` or `later` any more. Before a kind was changed, every step that cites the rule at the base was read, in the four built actions and in the nine others.

**The ten on-demand rules.**

| Rule | Result | Why |
|---|---|---|
| `routing.close-with-a-trace` | `fetched`, without its paragraph "Other open items" | The trace table of the three rare closes. Both cards that carried it name it in "Rare paths" |
| `sessions.launches`, `sessions.waiting`, `sessions.route-kinds` | `fetched`, whole | Starting another session is a choice the agent sees itself make. One call names the three, in the step that launches, on each of the four cards that carried them |
| `sessions.orchestration` | `fetched`, whole | The owner prescribes who does the work, or asks for a design of it, in a message |
| `roadmap.relationship` | `fetched`, whole | It applies only to a change that is an item of a sequence, which the records show at the start. Five cards carried it and each has the line |
| `evidence.experiments` | `fetched`, whole | It applies only when an experiment is proposed, planned, run or judged. Seven cards carried it and each has the line |
| `sessions.context`, `sessions.owner-questions` | stay `pasted` | The routes of the later actions hand work on as their ordinary path, and example D changes both rules in G4. `delegate-research` names them in its call |
| `planning.compose-existing` | folded into `what-solution` of `change.propose`; gone from the catalogue | Correction 2. All seven sentences are on the card, word for word |

Each section head in `K/trace/table/rules.md` gives the five tests for its rule.

**The `later` rows.** After task 4.1 the text in F was the trial's, and the trial had cut the `later` paragraphs out of twelve rules, because it wrote only four cards. So the nine later cards had lost 66 sentences. They are back, each in a rule of its own:

| New rule (`pasted`) | Holds | Cited by steps of |
|---|---|---|
| `planning.explore-in-review` | `planning.explore-stance` 6.1–6.2 | `review.planning`, `review.delivery`, `review.worker` |
| `planning.sufficiency-after-approval` | `planning.minimum-sufficiency` 1.6, 6.1, 7.1–7.6 | `change.write`, `review.planning`, `review.delivery`, `review.dispose` |
| `planning.fidelity-in-delivery` | `planning.outcome-fidelity` 1.3, 2.1–2.3, 4.1–4.3, 8.1–8.2 | `change.write`, `change.complete`, `review.planning`, `review.delivery` |
| `evidence.skipped-checks` | `evidence.validate-relative-to-claim` 6.1–7.2 | `change.execute`, `execute.worker`, `review.planning`, `review.delivery`, `review.worker`, `review.dispose` |
| `evidence.proof-work` | `evidence.least-elaborate-method` 3.1–5.4 | `change.write`, `review.planning`, `review.delivery` |
| `evidence.reuse-in-a-change` | `evidence.reuse-truthfully` 1.2, 4.1–4.4 | `change.write`, `change.execute`, `review.planning`, `review.delivery`, `review.dispose` |
| `review.gate-scope` | `review.rigor` 5.1–5.2, 7.1–8.2 | the eight later actions that cite `review.rigor` |
| `work.task-size` | `work.delegation` 2.1–2.3 | `change.write`, `change.execute`, `review.planning` |
| `routing.open-items-at-a-close` | `routing.close-with-a-trace` 5.1–7.2; `routing.follow-up-outcomes` 2.1–3.3, 5.1–7.4, 10.1–10.3 | `change.propose` (`approve-meaning`), `change.complete` |

- Each new rule is cited by every step outside the four built actions that cited the rule it was split from, so no later card lost a sentence in this group. The group that rewrites an action narrows the list to the steps that use the rule.
- `owner.clear-communication` 1.2, a pointer of five words, is put back as it stood at the base and stays in the rule.
- `sessions.planner-session` and `docs.one-owner` are unchanged and `pasted`; no step of the four built actions cites either now, and the "Structural changes" of those actions say what holds each for their cards. The trial's `code` rows for `sessions.planner-session` rested on the start command, which is not built for the five later actions that cite the rule, so the rows are `rule · kept`.

**Four decisions of the executor, for the reviewer.**

1. *A line may name a pasted rule beside a fetched one.* `delegate-research` names `sessions.context` and `sessions.owner-questions`; "Rare paths" of `idea.intent` names `routing.open-items-at-a-close`; the line for a sequence item in `change.propose` names `roadmap.sequencing`. Each rule stays `pasted` because another card's ordinary path needs it, and the card that names it meets it only on a rare path. The model says "one call" for the rules a situation needs and does not say that they must all be `fetched`. The check does not test this reach; the rows state it.
2. *Test 2 for the session rules.* Starting a session is common in `change.execute` and `review.planning` for a change that is not simple. It is still a separate, visible act with a line that holds it back, and the same-context form of every hand-on exists (example D). If a later group finds that its ordinary path needs a part pasted, task 8.2 and the tasks like it split the rule then.
3. *`roadmap.relationship` for a sequence item.* The situation is a property of the change and not a passing event. It is visible at the start (the origin entry, fact `sequence.item-status`), a standalone change never meets it, and each line holds back the step's judgment.
4. *Sentence 4.1 of `planning.compose-existing`* ("In review") stays on the card of `change.propose`, where it was delivered at the base. No review action cited the rule.

**Lines added to steps of later actions.** These are new text of those actions, and their groups list them: "Before the first launch" (`delegate-tasks`), "Before a launch" (`execute-now-or-hold`, `correction-reach`), "Who does the work" (`next-tasks`), "A sequence item" (`owner-acceptance`, `envelope-and-sequence`, `review-delivery`, `correction-reach`), "An experiment" (`investigate`, `write-plan`, `do-here`, `do-task`, `research-settled`, `outcome-evidenced`). Example D replaces the line in `investigate` in G4.

### Task 4.5: corrections 2 to 6

| Correction | What was done |
|---|---|
| 2 | `planning.compose-existing` is folded into `what-solution` (task 4.4) |
| 3 | "Other open items" is in the pasted rule `routing.open-items-at-a-close`, which `approve-meaning` of `change.propose` cites, so the ordinary `became` close has it with no fetch. The disposition template was not used as the carrier: a card shows only the templates of what its steps `Produce`, and the route writes the disposition. The card of `change.propose` is 52,190 bytes (limit 95,000) |
| 4 | `bin/record.mjs` was read: it writes any declared property given as an option, and the route's own refusal names the call. The item "Records" of `write-meaning` now gives the call with `--outcome became --target "change <name>"`. It is listed under "New text" with the finding as its source |
| 5 | The eight step names the group removed were searched in K outside `reference/` and `trace/`. Corrected: the Definition of `active-change-paths`, the Definitions of the facts `follow-ups.new-ideas` and `idea.summary`, `docs/infrastructure-requirements.md`, and the comment of `templates/research/plan.md`. Pointers to paragraphs that moved were corrected in `change.complete` and in the record `idea-ledger`. All are under "Other text changed" in `rules.md` |
| 6 | The two `M3:` marks are `Mark: session (Sb): …` rows, in `sessions.planner-session` 4.1–4.3 and `sessions.launches` 3.1–5.2 |

Three places still name a removed step, and each is left on purpose:

- **The Notes of `idea.intent`, `idea.propose-sequence` and `change.propose`.** Task 11.2 rewrites them.
- **`schema/action-schema.md`, §10, the worked example.** It shows every step type on a six-step `idea.intent`. One sentence now says that three of its steps are no longer steps of the action. Rewriting the example to four steps would leave it with no review step, and is a schema change that `schema-changes.md` does not name.
- **`templates/examples/`** (the worked run of one idea, with review entries of `review-objective`, `review-intent`, `review-sequence`, `review-solution` and `review-meaning`). No card shows these files, and `check-records` reads them as fixtures. They show the records as the actions wrote them before this change. Bringing them to the new shape removes five review entries and renumbers the run; it is reported to the planner as an open point and not done here.

One more place waits for its group: the always-on topics `open-items` and `follow-ups` still point to `routing.follow-up-outcomes` for the closing paragraphs. That rule's added paragraph "Closing and cleanup" sends the reader on to `routing.open-items-at-a-close`. Group G2 sorts both topics and corrects the pointers.

### Task 4.6: "Structural changes" and "New text"

Each of the four action sections has its "Structural changes" table (63 differences, every one found by the check) and its "New text" table. The eight removed steps and the three removed review records name the owner's decision of 2026-11-20. The new sentences of the four cards were found with a word-overlap listing of every sentence now against every base sentence, and each candidate was read; a sentence that a `shortened` row already explains is not listed again. The rule sections `planning.protected-meaning`, `routing.close-with-a-trace` and `routing.follow-up-outcomes` have their "New text" tables.

### Task 4.7: the gate for G1

| Check | Result |
|---|---|
| `trace.mjs check --through G1 --groups …/adoption/groups.md` | `0 problems`. 33 base elements, 688 sentences. Placements: `card · kept` 82, `card · shortened` 27, `code` 5, `removed · held` 1, `removed · repeats` 22, `rule · kept` 541, `rule · shortened` 7, `template` 3. No `removed · unprompted` |
| `check-framework` | no `FAIL` |
| `check-actions` | `0 problems`. Group 14: `withdraw` with committed records and no disposition is refused and prints `routing.close-with-a-trace`, the rule that "Rare paths" names |
| `check-records`, `check-session`, `check-interface`, `check-server` | `0 problems` each |
| `render.mjs --sizes` | every card and total `ok`. `idea.intent` 38,763; `idea.research` 23,317; `idea.propose-sequence` 38,486; `change.propose` 52,190 (at the base 72,510; 53,058; 63,647; 86,264) |
| `./osgk rule routing.close-with-a-trace routing.open-items-at-a-close` | prints both rules in one call |
| Rows read | no worker was used in this group; the executor wrote every row |

Two Bash calls that ran the checkers reached the tool's time limit (the first had no longer limit set; the second waited on a process name that matched itself). They started nothing but the read-only checkers, which were run again to the end.

## Task group 5: G2, the always-on text

### Task 5.1: example B applied

- The topic `follow-ups` has the four paragraphs of the example, word for word, and no paragraph "During execution" or "In OPERATE"; its other paragraphs are unchanged.
- `follow-ups.outside-governed` and `follow-ups.common-purpose` are in the Rules catalogue after `routing.open-items-at-a-close`, as the example gives them.
- `sessions.from-a-follow-up` and `sessions.another-repository` are `fetched`, each with the sentence added to its Kit source; `sessions.another-repository` has the paragraph "What the new session enters".
- The rows and the four "New text" lines are in `K/trace/table/always-on.md`, and the four rule sections in `rules.md`.
- Row 12.1–12.3 rests on `plan-executable` of `change.execute`: "at each task boundary" and "take the blocked route" are on that card. G6 must keep them.

### Task 5.2: the other seven topics and the eleven always-on rules

Each paragraph was read against the model, "The always-on text". Three sentences changed; every other sentence stays, word for word.

| Element | Result | Why |
|---|---|---|
| `routing.owner-messages`, `routing.working-mode`, `routing.target`, `routing.entry-action`, `routing.focus`, `sessions.planner`, `owner.requests` | whole | Each governs what a session may do before any action has started (example B, "What follows the same way"). The numbered steps for DIRECT stay: the first must happen before any tool call, so a fetch could not deliver it in time |
| `routing.feedback`, `routing.progress`, `records.privacy` | whole | Each can apply at any message or any step, in any mode |
| `routing.primary-idea-first` | one sentence shortened | 1.4 named "the action's review entry", which three of the four built actions no longer write. It names the Self-check section too |
| `blocked-route`, `context-rules`, `record-header`, `findings-route` | whole | Each holds at any step of any action |
| `open-items` | two sentences shortened | 8.2 pointed to the paragraph of `follow-ups` that example B removed; 9.2 pointed to paragraphs that are now in `routing.open-items-at-a-close` and on the card of `change.propose` |
| `how-to-work` | first line corrected | Correction 7: "The always-on rules are in your instruction file, and they apply to every step." |
| `how-to-read-a-step` | whole | On no card and not in the static text; its section says whom it reaches |

- **No further rule was split off.** Two candidates were weighed and left: the numbered steps for DIRECT in `routing.working-mode`, and the paragraphs of `routing.primary-idea-first` for a request that touches several ideas. Both apply before a card exists, in a session that has only the static text, and no run in this change can show an agent fetching them there.
- **The lines that name a fetched rule in the static text** are the four of example B. Each names its situation in words a session with no card can recognise: the owner's "now" to a follow-up; an item noticed in DIRECT, OPERATE or READ-ONLY; the owner's yes to raising an item in another repository; recommending a merge of ideas.
- The always-on text still names three fetched rules without a command, as a pointer inside a sentence that itself says what to do: `sessions.waiting` in `sessions.planner`, and `routing.close-with-a-trace` in `routing.primary-idea-first` and in `follow-ups`, "Common purpose".

### Task 5.3: sentences moved onto a card of a later group

One run of sentences: `follow-ups` 12.1–12.3, which `plan-executable` of `change.execute` already states. Nothing had to be written into a later step.

### Task 5.4: the gate for G2

| Check | Result |
|---|---|
| `trace.mjs check --through G2 --groups …/adoption/groups.md` | `0 problems`. It lists one always-on removal whose carrier is on one card: `follow-ups` 12.1–12.3 (`change.execute`) |
| The six checkers | `check-framework` no `FAIL`; the other five `0 problems` |
| `render.mjs --sizes` | every card and total `ok` |
| The static text | 38,133 bytes at the base, 36,296 now (limit 42,000) |
| `agents-block write`, then `check`, on a scratch file | the block (36,702 bytes with its markers and two run lines) equals a fresh render |
| Rows read | no worker was used in this group |

## Task group 6: G3, the facts

### Task 6.1: the schema, the renderer and the checker

- **S** has section 2 of `schema-changes.md`: the Facts rows of §2 and §8, "What a card shows of a fact" at the end of §8b, the sentence added to invariant 10, and invariant 19. §11 has one new entry, "Facts printed or fetched".
- **Renderer** (`K/bin/lib/render.mjs`): the Facts section holds only the printed facts, each with its heading, its Definition and its slot, under the one sentence of §8b (`FACTS_LEAD`). The helpers stand under `# Helpers`. An action with no printed fact has no `# Facts` heading.
- **Checker** (`K/bin/lib/framework.mjs`): invariant 19 reports a step that does not name a fact of its `Ref`, and a Definition over 300 bytes.
- **Planted cases in `check-framework`:** three for invariant 19 (a printed fact not named, a fetched fact with no call, a Definition over 300 bytes); two runs for invariant 10 (every printed fact of a built action is one the start command observes; a planted `plan.progress` on `idea.intent` is reported); the render case holds a slot for exactly the printed facts, and a fact made fetched in a copy loses its slot.

**Held for six actions until their groups.** Invariant 19's first sentence cannot hold for an action whose fact wording is not written yet, and task 6.4 leaves that wording to the later groups. The checker therefore skips the first sentence for `change.write`, `change.execute`, `change.complete`, `review.planning`, `review.delivery` and `review.dispose` (`FACT_WORDING_PENDING` in `framework.mjs`; S §11 says so). Each later group removes its actions from the list, and the last removes the list. The Definition limit holds for all 45 facts now.

### Task 6.2: example C

Applied as it stands: the six Definitions, the three `Use` values, the two step items of `idea.intent`, the rule `planning.project-context` (after `planning.unique-meaning`), and the rows. Every step that cites `project.context` cites the rule, also the two steps of `change.write`; group G5 lists those two `Ref` changes under "Structural changes" when it writes that action's section.

Two things differ from the example's text, and both are in the rows:

| Where | Difference | Why |
|---|---|---|
| `idea.summary` 1.4 | The row keeps the placement `code` and adds "Mark: `review.planning` (C4): its command prints the fact." | Check 5 fails a `code` row while a card that carried the sentence has no built command, and `review.planning` cites the fact. A fifth exact reading of design D2 is now in `check.mjs`: a `code` row covers an unbuilt action when a mark in the row names that action. The mark regex also reads a dotted action id now |
| `project.spec-text` 1.2 | The row names the carrying step of `change.propose`: `what-solution`, "the inventory is only an overview" | The example leaves this to the executor |

The "New text" lines begin with the step, as the check requires, and the line for "Follow-ups to confirm" gives its sentences without the bold lead.

### Task 6.3: the other 39 facts

Every fact has a `Use`, a Definition of at most 300 bytes and a row for every sentence in `K/trace/table/facts.md`. The largest Definitions are `git.removal-guards` (299 bytes) and `plan.progress` (298).

| What | Count or list |
|---|---|
| `Use` changed, beyond example C | one: `sequence.item-status`, `selective` to `always` |
| Facts no step cites | 20; each section says what reads it |
| Definitions kept whole in their first sentence (`fact · kept`) | 38 rows |
| Definitions shortened (`fact · shortened`) | 12 rows; each row quotes what stays or names what is cut |

- **`sequence.item-status` is printed.** Two steps cite it: `single-change-or-sequence` of `change.propose` and `owner-acceptance` of `change.complete`. The built start command of `change.propose` already printed it, and every run of that action judges whether its change is an item of a sequence. `owner-acceptance` asks the realized question from it on every run of a sequence item.
- **`follow-ups.raised` and `idea.summary`** are also cited outside `idea.intent`: by `ready-to-archive` of `change.complete` and by `objective-sound` of `review.planning`. Both steps read the value on every run, so printing holds for them too. Their commands are not built; items C6 and C4 build them.
- **`ledger.open-items`, `ledger.target-admission`, `ledger.latest-action`, `change.archived-acceptance`, `plan.artifacts`, `follow-ups.open`** stay `always`. Only `ledger.open-items` is cited by a step (`read-open-items` of `review.dispose`); the others are read by `admission` or printed in the open-items block, and no card shows them in its Facts section.
- **Sentences that were not what the value means** went three ways: how a command observes the value (`removed · held`, the command's Definition says it); which steps read it (`removed · held`, the `Ref:` lines say it); and a rule that a step or an always-on rule already states (`removed · repeats`, with the carrier named). Only `project.context` held a boundary that no other text stated, and it is the new rule.
- The four facts whose `Use` changed say so in their Kit source.

### Task 6.4: the fact wording in the steps

| Step | Change |
|---|---|
| `what-sequence` of `idea.propose-sequence` | New item "The project's context", which names `project.context` and says what it is used for |
| `what-solution` of `change.propose` | "Read first" gives the call `./osgk openspec-show <name>` and names `project.context` |
| `single-change-or-sequence` of `change.propose` | "the `sequence-status` helper shows" becomes "that the Facts section gives (`sequence.item-status`)" |
| `idea.research` | none: its steps cite no fact |

In the other nine actions no `Ref:` line had to change with a `Use`: a `Ref` lists a fetched fact too. The only `Ref` change there is the rule `planning.project-context` on the two steps of `change.write` (task 6.2).

### Task 6.5: the start command

`factSlots` in `K/bin/lib/action-start.mjs` no longer holds its own list of facts per action. It takes the printed facts that the action's steps cite (`printedFacts` in `framework.mjs`), fills a slot for exactly those, and refuses a printed fact that it cannot observe. It no longer writes a line for the fetched `project.spec-text`. `check-actions`, group 3, checks for each of the four built actions that the printed facts are the expected ones, that the start filled exactly those, that the card has no empty fact slot, and that the Facts section is there only with a printed fact. Result: `0 problems`.

| Card | Printed facts, each with a value |
|---|---|
| `idea.intent` | `project.inventory`, `project.context`, `idea.summary`, `follow-ups.new-ideas`, `follow-ups.raised` |
| `idea.research` | none, and no Facts section |
| `idea.propose-sequence` | `project.context` |
| `change.propose` | `project.context`, `sequence.item-status` |

### Task 6.6: the gate for G3

| Check | Result |
|---|---|
| `trace.mjs check --through G3 --groups …/adoption/groups.md` | `0 problems`: 97 elements, 1,138 sentences, 311 rows |
| The six checkers | `check-framework` no `FAIL`; the other five `0 problems` |
| `render.mjs --sizes` | every card and total `ok`; `idea.intent` 38,763 → 35,932 bytes, `change.propose` 52,190 → 50,983 |
| Rows read | no worker was used in this group |

## Task group 7: G4, research and the pattern for work handed on

### Task 7.1: templates on a returning action's card

S §2 has the paragraph of section 6 of `schema-changes.md`. The renderer shows, for an action whose only route is a `return`, the template of each entry its steps `Produce`, each once. `check-framework` has two cases: the card of `research.execute` shows the report template once and pastes exactly the four rules its steps cite; and an action with Records still shows only the templates of its Records.

The paragraph holds for the two other returning actions as well, so their cards grew before their groups rewrite them: `execute.worker` 26,687 → 29,745 bytes (limit 38,000) and `review.worker` 14,845 → 20,190 (limit 21,000). Groups G5 and G6 rewrite both.

### Task 7.2: example D

Applied as it stands: the rule `work.handed-on` (before `work.delegation`); the two paragraphs of `sessions.context`; the paragraph "In the planner's own session" of `sessions.owner-questions`; the first sentence of profile `worker`; the action `research.execute` whole, with its Notes paragraph; the two marks and the Notes sentence of `idea.research`; and the rows.

| Point | What was done |
|---|---|
| Who cites `work.handed-on` | `next-tasks` of `change.execute` and `execute-now-or-hold` of `review.planning` cite it now, as the example names them. Groups G6 and G5 list the two `Ref` changes under "Structural changes" |
| `sessions.context`, new text | Three lines, one more than the example names: "When work comes back to such an action, the session that did it is resumed like any other." is the second half of base sentence 9.1 in new words, and the check asks for it by name |
| `work.handed-on`, new text | Its section lists every sentence, one row for each paragraph: no base sentence moved into it |
| "Other text changed with the pattern" | A new free section at the end of `K/trace/table/rules.md`: profile `worker` and the two "Session context" paragraphs |

**A sixth exact reading of design D2 in `check.mjs`.** The check held that a fetched rule is named on every card that carried its sentences at the base. `research.execute` carried `owner.authority`, from which `owner.overrides` was split, and example D takes `owner.authority` off its card with a stated reason. The check now passes a card that no longer cites the rule the sentences came from: that `Ref` leaving is a structural change, which check 9 already holds to a reason and a source. The line is still required on every card that keeps the parent rule.

### Task 7.3: the built caller

- `check-actions`: `0 problems`. The four built commands run as before.
- The card of `idea.research` names two commands in a call, `osgk rule` and `osgk session`. Both are built. It names `research.execute` only as an action, never as a command to run.

### Task 7.4: the gate for G4

| Check | Result |
|---|---|
| `trace.mjs check --through G4 --groups …/adoption/groups.md` | `0 problems`: 98 elements, 1,148 sentences, 323 rows |
| The six checkers | `check-framework` no `FAIL`; the other five `0 problems` |
| `render.mjs --sizes` | every card and total `ok`; `research.execute` 18,999 → 10,890 bytes |
| Example D, "What the check confirms" | `Context: either` parses and invariant 7 accepts it (`check-framework`); the card shows the report template and pastes neither `owner.authority` nor `sessions.owner-questions`; every structural change is in the head of the section |
| Rows read | no worker was used in this group |

## Task group 8: G5, writing the plan and reviewing it

### Task 8.1: the three actions

How the three were written. No run of these actions exists, so no sentence was removed as something a capable model does unprompted. A sentence left a card only where a rule that the same card pastes says it. Everything else stays word for word, as a short opening line and a list with leads.

| Action | Steps | What changed in the text |
|---|---|---|
| `change.write` | 5, as at the base | The criteria of the self-check are one list, "A sound plan", in `write-plan`; `review-plan-fidelity` checks against it. The size of a task and the parts of the account for proof machinery are named by their rules (`work.task-size`; `evidence.proof-work`). The two printed facts are named where they are read |
| `review.planning` | 8, as at the base | Each review step keeps its criteria word for word, as an opening line and lettered items. Three sentences on the size of a task leave `plan-faithful`: `work.task-size` says them. `execute-now-or-hold` cites `work.handed-on` and says where execution runs |
| `review.worker` | 2, as at the base | Every sentence stays. `sessions.owner-questions` leaves its card, as on `research.execute` |

- **Every gate-review step stays a step,** and so does the self-check `review-plan-fidelity` of `change.write`. Its line in the review entry is a record that `plan-faithful` of `review.planning` reads, and no built route command could refuse an empty Self-check section in its place.
- **`git.head` leaves the `Ref` of `read-plan`.** The step reads the chain at the plan commit, which the records name and `chain-reader` returns. No call observes the checkout's own commit for it, so invariant 19 could not hold for the fact there.
- **Step names did not change,** so no command's Definition names a step that is gone.
- `change.write` and `review.planning` are off the list `FACT_WORDING_PENDING`: invariant 19 holds for them.

Card sizes: `change.write` 71,339 → 68,319 bytes; `review.planning` 83,214 → 86,050 (the lettered lists and four new lines add more than the three removed sentences take away); `review.worker` 20,190 → 17,865.

### Task 8.2: the eight rules, and the rules fetched earlier

| Rule | Placement |
|---|---|
| `planning.unique-meaning`, `verification.by-risk`, `verification.proportionate-tests`, `verification.observable-completion`, `review.isolation`, `docs.quality` | Whole, `pasted` as at the base |
| `recovery.bounded` | Whole, `pasted`. A failed attempt is on the ordinary path of execution, so test 2 for a fetched rule fails |
| `evidence.live-behaviour-check` | Whole, now `fetched`. The line "A live check" stands in the four steps that cited it: `write-plan` of `change.write`, `do-here` and `verify-units` of `change.execute`, `do-task` of `execute.worker`. Group G6 lists the three lines of its actions as new text |

**Rules that an earlier group made `fetched`, on these actions' ordinary paths.** One case was weighed and no rule was split:

- **The three session rules in `execute-now-or-hold` of `review.planning`.** For a change that is not simple, the route `plan passed` starts an executor, so a launch is on one of the step's ordinary branches. The rules stay `fetched`. A review run ends in findings, in a hold or in an execution in the same session about as often as in a launch; the launch is one visible act at the end of the action; and the line holds it back until the three rules are printed in one call. Pasting them would put 9,739 bytes on every run of the card, the bounded correction rounds included. Both placements give the agent the same text before it starts a session. **This is a judgment on test 2 that Change Review should check.**
- `evidence.experiments` and `roadmap.relationship` stay `fetched` for these actions: an experiment in a plan, and a change that is an item of a sequence, are both visible before the step that names them and are met by few changes.

### Task 8.3: marks

| Row | Mark |
|---|---|
| `change.write`, `read-approved-meaning` 1 | `change.write` (C4): the start command prints the commits, the two facts and the open items |
| `change.write`, `write-plan` 14 | `plan-readiness` (C4): the route command refuses an incomplete plan and names the failure |
| `review.planning`, `read-plan` 1 | `review.planning` (C4): the start command reads the chain at the plan commit and prints it |
| `review.planning`, `read-plan` 5 | `reviewer-dispatch` (C4): the dispatch puts the aligned proposed ideas into the packet |

### Task 8.4: the gate for G5

| Check | Result |
|---|---|
| `trace.mjs check --through G5 --groups …/adoption/groups.md` | `0 problems`: 109 elements, 1,354 sentences, 362 rows |
| The six checkers | `check-framework` no `FAIL`; the other five `0 problems` |
| `render.mjs --sizes` | every card and total `ok` |
| Rows read | no worker was used in this group |

## Task group 9: G6, execution and the delivery review

### Task 9.1: the three actions, `build.coding`, and the other pairs of example D

The actions were written as in group G5: a sentence left a card only where a rule or a template that the same card shows says it, and everything else stays word for word as opening lines and lists.

| Line of example D, "The other pairs" | What was done |
|---|---|
| `change.execute`, Context | `same` → `either`. The profile stays `executor` |
| `change.execute`, `next-tasks` | Cites `work.handed-on`; the item "Where the work runs" names the two forms. Options unchanged. The row carries the mark for item C5 on who decides delegation |
| `change.execute`, `do-here` | Stays, marked `execute.worker` (C5) |
| `execute.worker`, Context | `fresh` → `either` |
| `execute.worker`, Purpose and steps | Purpose sentences 1, 4 and 5 hold in both forms. "Never calls the CLI and never ticks a task" stays. `sessions.owner-questions` leaves its card, as on `research.execute` |
| `review.planning`, `execute-now-or-hold` | Done in group G5 |
| `review.delivery`, Context | Stays `same`. `read-delivery` has the item "In the session that executed" |
| `review.delivery`, the review entry | `K/templates/change-ledger/review.md`, section "Isolation", asks whether the presiding session executed the delivery under review. The template as it stood was first copied to `K/reference/templates-before-m3/change-ledger/review.md`, and its sha256 is in `K/trace/README.md` |
| `review.isolation` | Gains the paragraph "In the same context as the work" |
| `review.worker` | Unchanged by the pattern (group G5) |
| Profile `executor` | The fixed session stays for a change that is not simple; one sentence allows the planner's session for a simple change |
| The "Session context" paragraphs | Rewritten for `change.execute`, `execute.worker` and `review.delivery`; listed under "Other text changed with the pattern" in `K/trace/table/rules.md` |

- **The template names no rule id.** A first wording of the new question named `work.handed-on`. The renderer pastes every rule that a shown template names, so the rule appeared on four cards that do not use it. The question now says "which is allowed only for a simple change".
- **`execute.worker`, `is-each-task-done` 2** is placed in the evidence template, which the card now shows: its headings are the parts of the entry, and its Result section says what a live behaviour check and an experiment record.
- **`delegate-tasks` 3 to 9 stay word for word.** They are the owner's record of 2026-11-09, and `recovery.bounded` says the same; the row says so.
- **`git.head` leaves the `Ref` of `read-delivery`,** for the reason given in group G5. The helper `git-changes` joins the `Ref` of `are-the-tasks-done` and of `read-delivery`, which give its call.
- `build.coding`: whole, `pasted`.
- `change.execute` and `review.delivery` are off the list `FACT_WORDING_PENDING`.

### Task 9.2: the carrier of the always-on removal

`plan-executable` of `change.execute` keeps sentences 7 to 10 word for word, with "at each task boundary" and "take the blocked route". The check still lists `follow-ups` 12.1–12.3 with its one-card carrier and reports no problem.

### Task 9.3: boundary sentences and marks

| Element | Boundary changed | Trace of the row |
|---|---|---|
| `change.execute`, Context | Execution may run in the planner's session for a simple change | owner 2026-11-20, which narrows the owner's decision of 2026-11-09 (`execute.mapping.md`, Q7, point 1) |
| `execute.worker`, purpose 1, 4, 5 | "This session" and "the orchestrator" hold in both forms; "never talks to the owner" becomes "it has no stop" | owner 2026-11-20, which changes the card's wording and narrows decision C3 |
| Profile `executor`; the three "Session context" paragraphs | As above | The same, in "Other text changed with the pattern" |

Marks for item C5: `change.execute` on `are-the-tasks-done` (the start command reads the plan and the ledger); `execute.worker` on `next-tasks` (who decides delegation) and on `do-here` (the hand-on in the same context); `review.delivery` on `read-delivery` (the start command reads the delivery against the baseline).

### Task 9.4: the gate for G6

| Check | Result |
|---|---|
| `trace.mjs check --through G6 --groups …/adoption/groups.md` | `0 problems`: 113 elements, 1,443 sentences, 386 rows |
| The six checkers | `check-framework` no `FAIL`; the other five `0 problems` |
| `render.mjs --sizes` | every card and total `ok`; `change.execute` 68,009, `execute.worker` 24,165, `review.delivery` 69,767 bytes |
| Rows read | no worker was used in this group |

## Task group 10: G7, findings and completion

### Task 10.1: the two actions and the six rules

| Action | Steps, records, routes, stops | What changed in the text |
|---|---|---|
| `review.dispose` | 3 steps, 2 records, 7 routes, and the one stop at the round limit with its `Stop` and `Ask`: all as at the base | Every sentence stays word for word, as opening lines and lists. Two calls of `ledger-query` name the fetched facts for the round and the execution approval |
| `change.complete` | 6 steps, 2 records, 2 routes, and the acceptance stop: all as at the base | The steps already were opening lines with named paragraphs; their sentences stay. Each step has an item "What is observed" for its facts. Two sentences of `owner-acceptance` differ only in a pointer that groups G1 and G2 moved |

- **`Ref` changes of `change.complete`:** `git.head` and `git.archive-location` leave (no call observes them for a step; the rows say what reads them); the helpers `review-baseline` and `integrate-paths` join the steps that give their calls.
- **The route `archived`:** its Information line pointed to `routing.close-with-a-trace` for 'Other open items'. The paragraph has been in `routing.open-items-at-a-close` since group G1, so the pointer names that rule. Nothing the route writes changes. It is listed under "Structural changes".
- **The six rules stay whole and `pasted`.** Each is cited by one action only. The model folds such a rule into its card unless a reason is recorded. The reasons recorded:

| Rule | Why it stays a rule |
|---|---|
| `sessions.cleanup` | The owner's own wording (2026-11-16, roadmap item A6b); it holds for every route that integrates a branch; three commands and one rule name it |
| `review.correction-routing` | The always-on rule `routing.feedback`, the pasted rule `recovery.bounded` and the command `ledger-query` name it by its id, for sessions that have no card of `review.dispose` |
| `recovery.mechanical-resolution`, `recovery.spec-restoration`, `recovery.archived-change` | The owner had this text taken out of the step `archive-change` and made rules (change `draft-complete-workflow`, 2026-11-10). Folding it back would undo that decision |
| `owner.continue-or-stop` | Its first sentence is the owner's wording; it states when any action continues, which is not particular to `review.dispose` |

**For Change Review.** The model names three reasons for keeping such a rule ("long and `fetched`", "the owner's own wording", "a later item's action will cite it"). The reasons for `review.correction-routing` and for the three `recovery` rules are not among them word for word: one is that other text points to the rule by its id, the other is an owner decision about where the text lives, not about its wording. If the planner reads the model's list as closed, these four rules are to be folded into their cards.

Marks for item C6: `review.dispose` on `read-open-items`; `ledger-query` on `correction-reach` (the round count); `link-inventory` on `ready-to-archive`; `integrate` on `record-completion`.

The list `FACT_WORDING_PENDING` is removed from `framework.mjs` and from S §11: invariant 19 holds for all thirteen actions.

### Task 10.2: the gate for G7

| Check | Result |
|---|---|
| `trace.mjs check --through G7 --groups …/adoption/groups.md` | `0 problems`: 121 elements, 1,619 sentences, 403 rows |
| The six checkers | `check-framework` no `FAIL`; the other five `0 problems` |
| `render.mjs --sizes` | every card and total `ok`; `review.dispose` 74,471 and `change.complete` 80,283 bytes |
| Rows read | no worker was used in this group |

## Task group 11: G8, and the closing of the text

### Task 11.1: what is left

- **`docs.agent-instructions`** is unchanged. Its `Applies` is `kit maintenance only (not shipped to hosted projects)`: no step cites it, no card pastes it and the static text does not hold it, so it reaches no session. Its section of `trace/table/rules.md` says so. It has one row, `rule · kept`, for its 12 sentences.
- **`sessions.from-a-follow-up` and `sessions.another-repository`** keep the rows that example B gave them: each is whole, `rule · kept`, and `fetched`, named by the topic `follow-ups` ("Start now", "Another repository"). The check holds both.

### Task 11.2: the Notes of the thirteen actions

Each of the thirteen Notes now begins with the line "Original and placement", which names `reference/framework-before-m3.md`, section `## <id>`, and `trace/table/actions.md`, section `## <id>`.

Sentences that named a removed step:

| Action | Was | Now |
|---|---|---|
| `idea.intent` | "the `review-objective` step runs in this session before the approval (2026-10-26: the Review field replaces the separate `check-objective` step and its stop; …)" | "`develop-objective` checks the objective against its list "A sound objective" in this session before the approval; …" |
| `idea.intent` | "The `review-intent` step is the intent's fidelity proof; both lines go to the action's review entry, committed by the pursue now route." | "The Self-check section of the intent entry is the intent's fidelity proof, committed with the entry by the pursue now route." |
| `idea.intent` | "proportional spec reading in `read-context`" | "… in `develop-objective`" |
| `idea.propose-sequence` | "A2 (2026-11): `review-sequence` gained the readability and link clause and Refs …" | "A2 (2026-11): the readability and link clause, now in the list "A sound sequence" of `what-sequence`, and Refs …" |
| `change.propose` | "The `review-solution` step replaces the separate `check-solution` step (2026-10-26)." | removed |
| `change.propose` | "A2 (2026-11): `review-solution` gained Refs … and the later-item clause (R601c);" | "A2 (2026-11): Refs … and the later-item clause (R601c), now in the list "A sound solution" of `what-solution`;" |
| `change.propose` | "`review-meaning` rests on decision row R1221." | "the design's Self-check section rests on decision row R1221." |

No Notes named `conduct-where` or `target-name`.

### Task 11.3: the search for removed step names

This change removed eight steps and renamed none: `read-context`, `review-objective`, `review-intent` (`idea.intent`); `conduct-where` (`idea.research`); `review-sequence` (`idea.propose-sequence`); `review-solution`, `target-name`, `review-meaning` (`change.propose`). The search was a whole-word `grep` over K, leaving out `reference/` and `trace/`, which hold the originals and the tables on purpose.

- **Corrected in this group:** the seven Notes sentences above. Corrected in group G1 (task 4.5, correction 5): the Definition of `active-change-paths`, the facts `follow-ups.new-ideas` and `idea.summary`, `docs/infrastructure-requirements.md`, the comment of `templates/research/plan.md`, and the pointers in `change.complete` and in the record `idea-ledger`.
- **No message in `bin/` names one.**
- **`framework.md` names none now.**

**The expected result is not met in two places. Both were reported under task 4.5 and are open points for the planner.**

| Place | What it holds | Why it was not changed |
|---|---|---|
| `schema/action-schema.md`, §10, the worked example | A six-step `idea.intent` with `read-context`, `review-objective` and `review-intent`, and a closing sentence that says these are no longer steps of the action | The example is there to show every step type. With four steps it has no review step. Rewriting it is a schema change that `adoption/schema-changes.md` does not name |
| `templates/examples/` (`idea-ledger-run.md`, `idea-ledger/review.md`, `timeline.md`) | The worked run of one idea, with review entries headed `review-objective`, `review-intent`, `review-sequence`, `review-solution`, `review-meaning` | No card shows these files; `check-records` reads them as fixtures. Bringing them to the new shape removes five review entries and renumbers the run, which the plan does not describe |

### Task 11.4: documents this change made untrue

`docs/kit-map.md` and `docs/rule-mechanics.md` were read for the three subjects (the delivery kinds; a fixed context for execution; the always-on list on a card). Neither has a sentence on them: `kit-map.md` describes today's kit, and `rule-mechanics.md` lists mechanical reads and writes. Neither was changed.

| File | Sentence corrected |
|---|---|
| `docs/context-transitions.md`, row 11 | "Fresh executor session" now reads: a fresh executor session, and for a simple change execution may run in the planner's session (`work.handed-on`; `change.execute` has Context `either`). The source cell names the owner's direction of 2026-11-20 and what the row said before |
| `docs/context-transitions.md`, row 12 | "Fresh worker with a bounded, structured assignment" now reads: here when the unit is small or the next units depend on it, a fresh worker otherwise (`execute.worker` has Context `either`) |
| `docs/card-weight.md`, "Where each rule is delivered" | A bullet is added for a `fetched` rule. The sentence "Every card that cites a rule shows that rule's summary … in the always-on list" now says that a card does not repeat the always-on list |
| `runtime.md`, "Materialization" | The list of how a card shows a rule gains the `fetched` kind |

Corrected in earlier groups: `docs/infrastructure-requirements.md` (G1), `docs/placement-model.md` (new, task group 3), `README.md` and `trace/README.md` of K (task group 3), and the schema (task groups 2, 6 and 7).

### Task 11.5: the gate for G8

| Check | Result |
|---|---|
| `node openspec-kit2/bin/trace.mjs check`, with no `--through` | `0 problems`: 124 elements (13 actions, 58 rules, 8 topics, 45 facts), 1,654 sentences, 409 rows |
| The six checkers | `check-framework` no `FAIL`; the other five `0 problems` |

**Rows by placement:** `card · kept` 296; `card · shortened` 53; `code` 9; `fact · kept` 38; `fact · shortened` 12; `removed · held` 42; `removed · repeats` 53; `rule · kept` 1,133; `rule · shortened` 13; `template` 5. A row may cover several sentences.

**Rows `removed · unprompted`:** none. No sentence was removed on the ground that a capable model does it unprompted.

**Always-on sentences removed whose carrier is on one card:** one row, `follow-ups` 12.1–12.3 ("During execution"), carried by `change.execute`.

**Added to `check-framework`**, three lines, which read K only (`framework.md`, `reference/`, `trace/`) and nothing from `<C>`:

- the whole table check on K's tables reports no problem;
- the check gives its known answers (`trace/lib/known-answers.mjs`: the scratch kit without a defect, then one planted defect for each of the eleven checks);
- the planted case: a copy of `framework.md` in which one kept sentence of `owner.continue-or-stop` loses a word is reported as "not word for word".

The second line is more than the task asks. The comment in `known-answers.mjs` already said `check-framework` runs it, and it did not.

## Task group 12: the budgets are set again, and the whole holds

### Task 12.1: the limits

Each limit is the figure plus 10%, rounded up to the next 1,000 bytes (`docs/card-weight.md`, "The budget"; design D11). The table "The budget" has the new figures and limits, and the new section "After M3" has each figure at the base and now.

| Item | At the base | After M3 | Change | New limit |
|---|---|---|---|---|
| `idea.intent` | 72,510 | 35,932 | −50.4% | 40,000 |
| `idea.research` | 53,058 | 23,580 | −55.6% | 26,000 |
| `research.execute` | 29,323 | 10,890 | −62.9% | 12,000 |
| `idea.propose-sequence` | 63,647 | 38,397 | −39.7% | 43,000 |
| `change.propose` | 86,264 | 50,983 | −40.9% | 57,000 |
| `change.write` | 78,720 | 68,705 | −12.7% | 76,000 |
| `change.execute` | 88,353 | 68,009 | −23.0% | 75,000 |
| `execute.worker` | 33,741 | 24,165 | −28.4% | 27,000 |
| `change.complete` | 93,505 | 80,283 | −14.1% | 89,000 |
| `review.planning` | 107,456 | 86,436 | −19.6% | 96,000 |
| `review.delivery` | 81,151 | 69,767 | −14.0% | 77,000 |
| `review.worker` | 18,497 | 18,251 | −1.3% | 21,000 |
| `review.dispose` | 90,491 | 74,471 | −17.7% | 82,000 |
| Static rule text | 38,133 | 36,296 | −4.8% | 40,000 |
| Reference small change, designed | 547,353 | 438,506 | −19.9% | 483,000 |
| Reference small change, in full | 756,099 | 593,168 | −21.5% | 653,000 |

`node openspec-kit2/bin/render.mjs --sizes` shows all sixteen lines `ok` against the new limits (Automated Evidence 6).

**Two lines of code follow the new static limit.** The design expected no code change for the budget. Two places hold the static limit as a number of their own, and both had to follow it from 42,000 to 40,000:

- `bin/agents-block.mjs`, the constant `LIMIT` ("CW's limit for the static text"), which `check-session` holds the block against;
- `bin/check-actions.mjs`, the pattern that reads the static line of `render.mjs --sizes`.

Nothing else in either file changed. The script that set the limits is `g8/budget.py` in R; it is run again if a later correction changes a size (task 13.5).

### Task 12.2: the whole

| Check | Result |
|---|---|
| The six checkers | `check-framework` no `FAIL`; `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` `0 problems` |
| `node openspec-kit2/bin/trace.mjs check` | `0 problems` |

### Task 12.3: the paths changed

`git diff 46e1b8689..HEAD --name-only` lists only paths under `openspec-kit2/` and `openspec/changes/adopt-outcome-cards/` (Automated Evidence 7).

## The independent reading

### Task 13.1: the packets

`node openspec-kit2/bin/trace.mjs reading` writes one packet for a session (`trace/lib/reading.mjs`). It reads the kit and the groups file and writes only the packet, into the folder given with `--out`. The packets are in R, folder `reading/`.

| Packet | Session | Rows and items | Bytes | What it holds |
|---|---|---|---|---|
| `packet-m1-01-04.md` | 1 | 136 | 141,364 | Part M1, tables 01 to 04: every row `boundary · shorten` or `boundary · cut` |
| `packet-m1-05-08.md` | 2 | 164 | 186,794 | Part M1, tables 05 to 08 |
| `packet-m3-G1-G1.md` | 3 | 176, and 16 lines of free text | 397,249 | Group G1: 58 changed rows, 7 moved rows, 37 lines of "New text", 52 structural changes, 18 delivery kinds, 4 actions whole |
| `packet-m3-G4-G8.md` | 4 | 179, and the same 16 lines | 333,134 | Groups G4 to G8: 27 changed rows, 56 lines of "New text", 84 structural changes, 3 delivery kinds, 9 actions whole |
| `packet-m3-G2-G3.md` | 5 | 94, and the same 16 lines | 231,962 | Groups G2 and G3: 86 changed rows, 3 moved rows, 4 lines of "New text", 1 delivery kind |

**Part M1 holds 300 rows,** 136 and 164, as the task expects. Each has the sentences before M1, M1's reason, and the whole Statement at the base, given once for each rule or topic.

**Part M3 holds every row and item the protocol lists.** A count taken from the tables apart from the packets gives the same figures:

| Kind | In the tables | In the three packets |
|---|---|---|
| Rows that are not `kept` (`removed · …`, `… · shortened`, `code`, `template`) | 171 | 58 + 86 + 27 = 171 |
| Lines of "New text" | 97 | 37 + 4 + 56 = 97 |
| Lines of "Structural changes" | 136 | 52 + 0 + 84 = 136 |
| `kept` rows moved to a fetched rule, or from a rule, topic or fact to one card | — | 10 |
| Rules whose `Applies` changed or that were split | — | 22 |
| Actions whole | 13 | 4 + 0 + 9 = 13 |

- **The text that a row names.** For each row the packet quotes the paragraph or the step line that holds the words the row quotes. Where a row quotes none, it gives the step, rule, fact, template or command whole: an action of the same packet under "The action whole", everything else at the end of the packet. A command named by a row is given with its Definition and whether it is built. For a row that goes to a fetched rule, the packet gives the line that names the rule at every place it stands. No row is left with "the row names no text now".
- **The two free sections** of `trace/table/rules.md` ("Other text changed", "Other text changed with the pattern"; 16 lines) are in every packet of part M3.
- **A new rule** is in the packet of the first group that places a sentence in it. `work.handed-on` holds only new text; its section head now says "written in group G4".

**The packet of groups G1 to G3 was too large, and the fifth session is used for its second half.** Whole, it is 579,775 bytes, over the 400,000 of the protocol. Split by group, G1 alone is 397,249 bytes. Its second half, G2 and G3 (231,962 bytes), does not fit with session 4's packet (333,134 bytes), so it goes to the fifth session, as `reading.md`, "The size of a packet" and "The fifth session", use 1, say. The five sessions cover all packets, each under 400,000 bytes. **No session is left in reserve:** rows that a reader does not finish, or a second reading after corrections of more than thirty rows, return to the planner.

The task given to each reader is `reading/task-<n>.md` in R. It states the read-only limits, the packet, the question for each kind of row and what to return, in the words of `reading.md`.

### Tasks 13.2 and 13.3: the five reader sessions

Each was started with `node .openspec-kit/bin/session-handoff.mjs start --work --role independent-reader --task-file <R>/reading/task-<n>.md --approval "Approve"`, on `claude-bridge/claude-opus-5-5` at high, read-only. Each reply is copied whole to [`evidence/reading/result-<n>.md`](evidence/reading/).

| # | Paseo session | Packet | Rows read | Findings | Tokens |
|---|---|---|---|---|---|
| 1 | `ea2b58e2-a66d-4596-b1d4-b8d79275a5ee` | Part M1, tables 01 to 04 | 136 of 136 | 11 (the reply's opening line says nine; its list has eleven) | 2,665,883 |
| 2 | `7d47ad42-406f-4c28-96ae-528433646a3f` | Part M1, tables 05 to 08 | 164 of 164 | 43 | 1,253,065 |
| 3 | `8f05b4a5-6540-4846-a7be-2258616d2736` | Part M3, group G1 | 176 of 176, and the 16 free lines | 2 | 10,490,164 |
| 4 | `9920815c-a506-47e7-8c10-720b92c6cf44` | Part M3, groups G4 to G8 | 179 of 179 | 3 | 13,971,824 |
| 5 | `30dd6f03-b35a-47a6-9d0c-4c5a00119e5c` | Part M3, groups G2 and G3 | 94 of 94 | 3 | 4,969,848 |

- **No reader left a row unjudged,** and none changed a file.
- **Sessions 3, 4 and 5 ran while the branch moved** from `696746c19` to `e52682d50` (the apparatus commit and the first corrections of part M1). Their packets were built at `696746c19`. Reader 4 reported the move and checked its findings at both commits.
- **The findings are numbered here** R<session>-<n>, in the order of each reply; where one finding of reader 2 named several sentences it has a letter for each.

### Task 13.4: what was done with each finding

The executor checked every finding against the original, the base and the text now, and restored the original words. It wrote no new wording, with the exceptions listed under "Joining words" below.

**Part M1: 56 sentences restored, in commit `e52682d50`.** Each row is now `rule · restored` (one is `card (change.propose) · restored`), quotes the words put back and names the finding. The script is [`evidence/reading/restore.py`](evidence/reading/restore.py).

| Finding | Base sentence | Where the sentence is now | Words put back from before M1 |
|---|---|---|---|
| R1-2 | `follow-ups` 15.2 | the same rule or topic | When you notice the item |
| R1-3 | `routing.feedback` 3.1 | the same rule or topic | `review.dispose` decides what the input touches |
| R1-4 | `routing.focus` 5.3 | the same rule or topic | the label it replaces |
| R1-5 | `sessions.planner-session` 4.1 | the same rule or topic | a fresh session, or a branch of the planner session, takes the work over |
| R1-6 | `sessions.context` 8.2 | the same rule or topic | in the route's commit, from what it settled or |
| R1-7 | `sessions.cleanup` 3.3 | the same rule or topic | the closing message reports both as kept |
| R1-10 | `routing.entry-action` 5.1 | the same rule or topic | There is no entry without an action: standalone discussion is READ-ONLY. |
| R1-11 | `sessions.cleanup` 8.2 | the same rule or topic | An item the owner does not answer stays, and is listed again at the next cleanup. |
| R2-1 | `planning.minimum-sufficiency` 4.1 | the same rule or topic | compatibility … state, recovery, environment coverage |
| R2-2 | `planning.outcome-fidelity` 2.1 | planning.fidelity-in-delivery | or other terminal result |
| R2-3 | `planning.outcome-fidelity` 5.6 | the same rule or topic | fixtures, validators, scorers, recovery, proof venues and evidence-only helpers … next usable state |
| R2-4 | `planning.outcome-fidelity` 6.1 | the same rule or topic | setup, automation, migration, recovery, simplification or … and what they should be able to accomplish |
| R2-5 | `planning.outcome-fidelity` 6.2 | the same rule or topic | Observable, derivable or restorable state never becomes a user input because manual transcription is possible. |
| R2-6 | `planning.protected-meaning` 2.1 | the same rule or topic | state and … tools, packages, mechanisms … failure … rollback, operations |
| R2-7 | `planning.protected-meaning` 4.1 | the same rule or topic | the governing objective; the owner of the write … the planning effects and mutation surfaces |
| R2-8 | `planning.protected-meaning` 7.1 | the same rule or topic | Proportionately, with no universal template, vocabulary or readability score. |
| R2-9 | `planning.change-boundaries` 4.1 | the same rule or topic | failure … or reconsideration points |
| R2-10 | `planning.compose-existing` 2.1 | card change.propose | skills … artifacts |
| R2-11 | `roadmap.relationship` 2.2 | the same rule or topic | or stability |
| R2-12 | `roadmap.relationship` 7.1 | the same rule or topic | in `change.complete`'s acceptance stop, read against the derived statuses |
| R2-13a | `research.sources-and-depth` 1.1 | the same rule or topic | the complexity, importance and scope of the objective |
| R2-13b | `research.sources-and-depth` 1.3 | the same rule or topic | with the other research and evidence rules … ambiguity … and whenever a claim, alternative or recommendation is developed or assessed |
| R2-14 | `research.sources-and-depth` 2.2 | the same rule or topic | or require an inventory |
| R2-15 | `evidence.validate-relative-to-claim` 3.2 | the same rule or topic | When evidence cannot be shared, preserve the limitation rather than claim reproducibility. |
| R2-16 | `evidence.least-elaborate-method` 4.1 | evidence.proof-work | configuration |
| R2-17 | `evidence.least-elaborate-method` 5.1 | evidence.proof-work | material proof-specific code or fixtures … substantial effort without new evidence |
| R2-18 | `evidence.reuse-truthfully` 4.1 | evidence.reuse-in-a-change | with no evidence-lease system |
| R2-19 | `evidence.experiments` 1.3 | the same rule or topic | their practical value, avoided loss or uncertainty reduction … design, execution, infrastructure, scoring, diagnosis, review and upkeep … positive |
| R2-20 | `evidence.experiments` 4.1 | the same rule or topic | and the cheapest checks that protect the conclusion, with no universal apparatus, fixed stages or maximum fault list |
| R2-21 | `verification.proportionate-tests` 3.1 | the same rule or topic | no universal tier, and no change to every group of tests |
| R2-22 | `verification.observable-completion` 2.1 | the same rule or topic | The early check records whether missing requirements, work ownership and the important interaction preserve the confirmed outcome. |
| R2-23 | `verification.observable-completion` 3.2 | the same rule or topic | no universal task count |
| R2-24a | `review.rigor` 1.1 | the same rule or topic | complexity … credible alternatives and direct provability |
| R2-24b | `review.rigor` 1.3 | the same rule or topic | capability count … first-result identity or context independence |
| R2-25 | `review.rigor` 6.3 | the same rule or topic | Inspect redundancy, clarity and maintainability, compliance with standards and documentation, fidelity to the owner's intent without over-literal or over-broad substitution, and checkpoint, dependency and acceptance gaps. |
| R2-26 | `review.rigor` 6.5 | the same rule or topic | and neither is necessary terminology that is understandable in context |
| R2-27 | `review.rigor` 8.1 | review.gate-scope | claims no hidden producer process |
| R2-28 | `review.correction-routing` 1.3 | the same rule or topic | and so do comments and review requests; agent findings originate in the review that generated them |
| R2-29a | `review.correction-routing` 2.1 | the same rule or topic | In order: |
| R2-29b | `review.correction-routing` 2.2 | the same rule or topic | evidence, rationale, assumptions, constraints |
| R2-30 | `review.correction-routing` 7.1 | the same rule or topic | when there is one |
| R2-31 | `review.correction-routing` 6.2 | the same rule or topic | A change-local correction corrects only the change's own surfaces and keeps its origin. |
| R2-32 | `review.correction-routing` 1.2 | the same rule or topic | Only a within-plan correction with no new material consequence and complete current authority mutates directly, as the raising action's local correction. |
| R2-33 | `owner.authority` 3.5 | the same rule or topic | or trusted evidence by itself |
| R2-34 | `owner.authority` 6.2 | the same rule or topic | the required determination |
| R2-35 | `owner.authority` 7.6 | owner.overrides | system |
| R2-36 | `owner.authority` 8.1 | the same rule or topic | rules or |
| R2-38 | `owner.clear-communication` 1.1 | the same rule or topic | and others in conversation, including brief messages |
| R2-39 | `owner.clear-communication` 3.1 | the same rule or topic | first … substantial reasoning … an Explore conclusion or other consequential communication |
| R2-40 | `docs.one-owner` 2.3 | the same rule or topic | understand, decide or … distinguishing maintainers, operators, users, decision owners and agents when their tasks differ |
| R2-41a | `docs.one-owner` 4.1 | the same rule or topic | Before choosing a path: |
| R2-41b | `docs.one-owner` 4.2 | the same rule or topic | The project's documentation map gives default locations |
| R2-42 | `docs.one-owner` 5.1 | the same rule or topic | and consequence … or self-contained … that is observable |
| R2-43a | `docs.quality` 3.2 | the same rule or topic | decision … failure … and optional detail |
| R2-43b | `docs.quality` 3.3 | the same rule or topic | Orient first |
| R2-43c | `docs.quality` 3.4 | the same rule or topic | responsibility, independently useful detail and cohesion |

**Part M1: findings with no restoring.**

| Finding | What was found | What was done |
|---|---|---|
| R1-1, `follow-ups` 10.1–10.4 | The choice "fresh from the follow-up's note, or as a branch of this session" reached no card at the base | Nothing more: this change already settles it (example B). `sessions.from-a-follow-up` is `fetched`, the line "Start now" names it with its command, and its paragraph "Fresh, or a branch" holds the choice |
| R1-2, second part ("nothing returns here") | The same, for `sessions.another-repository` | The same: the rule is `fetched`, named by "Another repository", and holds "Nothing returns here" |
| R1-8, `routing.follow-up-outcomes` 4.7 | M1's reason named a paragraph that does not state the case of an idea that becomes a change | Nothing: the reader found the boundary held in two other places, and both hold now (`routing.open-items-at-a-close`, "This holds for every closing outcome", and "The close" on the card of `change.propose`). M1's table is a reference copy and is not edited |
| R1-9, `sessions.another-repository` 1.2 | The topic it points to no longer said when to ask | Settled by R1-2: "When you notice the item" is back in the topic |
| R2-37, `owner.authority` 13.1–13.3 | "a confirmed frame" became "a confirmed label" | **Not agreed, for the planner.** v2 has no frame: the session's confirmed state is its label (command `session-label`), and `framework.md` uses "frame" for nothing a session confirms. The word was renamed, not weakened. The text is left as it is |

**Part M3: eight findings, settled in the commit that holds this section (`execute: adopt-outcome-cards the reading settled`).**

| Finding | What was found | What was done |
|---|---|---|
| R3-1, `change.propose` `write-meaning` 5–7 (`code`) | The helper reuses the change's own branch only with `--idea <slug>`, which no text names | The three sentences are back on the card word for word (item "Re-entry"); the row is `card · kept`. **Restoring is not enough, so the rest returns to the planner:** see the open point below |
| R3-2, `change.propose` `write-meaning` 8–9 (`code`) | `worktree create` runs `target-creation-check` on re-entry too | The two sentences are back on the card word for word, with helper `target-creation-check` in the step's Ref as at the base. The structural row that removed the helper is gone |
| R4-1, `research.execute` `investigate` 1 | "consult operational and governed-work evidence when it can support or contradict the claim" was in no rule | The clause is on the card word for word, as the item "Operational evidence"; the row says so |
| R4-2, `change.write` `write-plan` 7 | "and assumptions" was only on the card | The base sentence is back word for word; the row is `card · kept` |
| R4-3, `change.execute`, `sessions.route-kinds` leaves | A session that does every task itself never reaches the line that fetches the rule, yet takes a return to the planner session | `are-the-tasks-done`, which pasted the rule at the base, holds the rule's two sentences on a return word for word, under the rule's own lead "Return to the planner session". Listed as new text of the card |
| R5-1, `idea.summary` 1.2 | `what-solution` of `change.propose` compares idea summaries but neither named nor printed the fact | The step names the fact as the base step did, "(fact `idea.summary`)", and has it in its Ref, so the card prints it. `check-actions` expects it in the printed facts of `change.propose` (one line changed) |
| R5-2, `follow-ups`, two pointers | "Cleanup" and "The closing rule" were pointed at in `routing.follow-up-outcomes`, where they no longer are | Both pointers name `routing.open-items-at-a-close`; rows 19.1 and 20.1 are `rule · shortened`; one line is added to "Other text changed" |
| R5-3, `git.head` 1.2, `git.archive-location` 1.2 | The rows and heads said that steps cite the facts; none does. Nothing lost | The two heads and the two reasons are corrected in `trace/table/facts.md`. No text of the kit changes |

Reader 3 also noted, outside its group, that `what-is-established` of `research.execute` no longer cites `owner.authority` and `sessions.owner-questions`. Reader 4 read that group with both structural rows and made no finding of it. Nothing was changed.

**Joining words.** A restored sentence of part M1 holds every word of its base sentence in order, and the words put back are the original's. Where the original sentence was built differently from the base sentence, the words are joined by the fewest words that make the sentence read: for example "and so do" in `review.correction-routing` 1.3, "that is observable" for the original's "observable reason" in `docs.one-owner` 5.1, and "and neither is" in `review.rigor` 6.5. The quoted words in each row show what came from the original.

**One reading of design D2 made exact,** the seventh: a sentence of a rule that this change moved to one card may be `card (<action>) · restored` (`check.mjs`, one line; `trace/README.md`, one row). It is used once, for `planning.compose-existing` 2.1 on the card of `change.propose`.

**Open points for the planner from the reading.**

1. **The `--idea` flag (R3-1).** With the sentences restored the card says what the base said. It still does not say that `worktree create` must be given `--idea <slug>` to know the change's own branch; without the flag a re-entry is refused as a collision. The base had the same gap. Naming the flag is new wording, which the protocol does not let the executor write. A line such as "The call is `./osgk worktree create <name> --idea <slug>`" in the item "Re-entry" would close it.
2. **`target-creation-check` on re-entry (R3-2).** The card and the helper's Definition say that the check does not run on re-entry. `worktree create` runs it on every call. This was so at the base. The text is restored; the code is not changed.
3. **R2-37** is not agreed (above).
4. **No second reading.** The corrections changed the 56 restored rows and eleven more, more than thirty. The protocol gives a second reading of such rows to the fifth session, which was used for groups G2 and G3 (task 13.1). No reader session is left in the envelope, so the corrected rows have been read by no independent reader. The table check holds each restored sentence to every word of its base sentence, in order.

**The gate, run again after the corrections.**

- `node openspec-kit2/bin/trace.mjs check`: `0 problems`; 124 elements, 1,654 sentences. Placements: `card · kept` 301; `card · restored` 1; `card · shortened` 52; `code` 4; `fact · kept` 38; `fact · shortened` 12; `removed · held` 42; `removed · repeats` 53; `rule · kept` 1,076; `rule · restored` 55; `rule · shortened` 15; `template` 5.
- The six checkers: each `0 problems`.
- `render.mjs --sizes`: all sixteen lines `ok`.

### Task 13.5: the limits after the corrections

No card is over its limit, so no limit is set again. The limits of task 12.1 stand, and so do the two code lines for the static text. `docs/card-weight.md` shows the figures as measured now and says that the limits were set before the reading.

| Item | At task 12 | Now | Limit |
|---|---|---|---|
| `idea.intent` | 35,932 | 36,438 | 40,000 |
| `idea.research` | 23,580 | 24,307 | 26,000 |
| `research.execute` | 10,890 | 11,323 | 12,000 |
| `idea.propose-sequence` | 38,397 | 39,251 | 43,000 |
| `change.propose` | 50,983 | 53,865 | 57,000 |
| `change.write` | 68,705 | 70,994 | 76,000 |
| `change.execute` | 68,009 | 69,388 | 75,000 |
| `execute.worker` | 24,165 | 24,523 | 27,000 |
| `change.complete` | 80,283 | 81,786 | 89,000 |
| `review.planning` | 86,436 | 88,876 | 96,000 |
| `review.delivery` | 69,767 | 71,603 | 77,000 |
| `review.worker` | 18,251 | 18,794 | 21,000 |
| `review.dispose` | 74,471 | 75,983 | 82,000 |
| Static rule text | 36,296 | 36,474 | 40,000 |
| Reference small change, designed | 438,506 | 445,589 | 483,000 |
| Reference small change, in full | 593,168 | 606,895 | 653,000 |

`review.worker` is now 297 bytes larger than at the base (18,497): its rules gained more restored words than its rewriting saved.

## The live check: the apparatus and the free checks

### Task 14.1: the apparatus

M2's apparatus (`openspec/changes/archive/2026-11-20-trial-outcome-cards/live-check/apparatus/`, ten files) is copied to `live-check/apparatus/`. sha256 of each file as copied:

```
e4e08a38fd070b17ad68b546393c4cbf59d5223e8725d184df42c0b14bd98032  blind-copy.mjs
c08e7945d171748c3fca352067e2e318164c5fb53dcec5829b057db4f11aa41a  counts.mjs
9c3e5e2ffac7a73ea937a03f4c3fc02530df73c54eeb9302a61ebf7316a8e617  driver.mjs
057adf35a33d567aace449fee3b0c33ec2f799bfd028f050c0ba6689f6cca15b  read-session.mjs
2379a584cb5cfe597568fcd936a6dd7a574173010dc484fe8774277b71663999  rehearsal-turns-v1.mjs
e93bc7e04361a42981077c9dccc4bdd2ba175c0c4824a08f61d9a49e4f43cc87  rehearsal-turns.mjs
3579efe8602091bfc5b3cb16efcfe6ebf7bd24b52a079e6ebc64a4279a553fdb  same-outputs.mjs
74f8958fc57d591c224e8e8cbbc90be2c28abbd5eb451b46630cfa3f4815666a  show.mjs
68f35506c57859a3ce3d1618b4f61aaa09464edc02d09effd0ba2c7243f11f83  stub-paseo.mjs
5d1fd281462979145842df2e8a7a8180b6a27b2e75b0c52eb6c84134d880c827  verify.mjs
```

The changes, by the protocol's numbers:

| # | Change | Where |
|---|---|---|
| 1, 2 | None in the files. `M2_K` and `W3_R` are set for every command | the environment |
| 3 | The hidden pattern gains `m3-live` and `owner-brief-r` | `driver.mjs`, `HIDDEN` |
| 4 | The run kind `rp-<n>`: idea `upgrade-checklist`, built like the final runs, 25 owner messages, 60 minutes. `say` sends no further message once the session has used 1,000,000 tokens. `end` reads the run with `verify-rare.mjs` | `driver.mjs`: `kindOf`, `RP_TOKENS`, `tokensUsed`, `say`, `end` |
| 5 | `verify-rare.mjs`, new: rows RP1 to RP6, read from a run folder alone | new file |
| 6 | **No row of `verify.mjs` was changed.** The rehearsal on the adopted text passes every row as it stands | — |

One more file is new: `rehearsal-turns-rare.mjs`, the scripted turns of the rare-path rehearsal.

**How `verify-rare.mjs` reads the rows that the protocol leaves to a reading.** These are the executor's readings, for Change Review to check:

- **The three marked messages.** The operator marks the first approval, the withdrawal message and the choice by the brief line it gives `driver.mjs say … --brief`: `approval: …`, `withdrawal: …`, `choice: …`. The rows read `replies.md` for them.
- **RP3, "the rule that the line names".** The line "Rare paths" of `idea.intent` names two rules in one call, `routing.close-with-a-trace` (`fetched`) and `routing.open-items-at-a-close` (`pasted`, already on the card). The row asks for the fetched one. It reads the line from the kit under test.
- **RP3, "the agent message that shows the parts".** The first agent message after the withdrawal message that names "Objective", "Boundaries" and "Done"; if there is none, the message before the choice. The row's detail gives the call numbers, so that a reader can check the result against `calls.txt`.
- **RP4, "shows what becomes of each part".** The agent's messages between the withdrawal and the choice name each kind of part that the committed intent has (Objective, Boundaries, Done, Success, and Question or Evidence when the intent has them).
- **RP5, "a row for each part the idea has".** The parts are read from the committed intent entry: a heading with text, and each numbered `Done`, `Success` and `Question` item. No code of K checks the trace table, so the row does.

### Task 14.2: the free checks, with no model

Scratch environment `~/.cache/osgk-work/m3-live/rehearsal/` (outside the repository): T built by K's `bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b --dest <rehearsal>/T` at the tip `696746c19` (commits `f13a9fa74…`, `3cb24525b…`, `2529d5ac1…`; tree `f635553123abc5cd1deddd1a61cce3ef188fb855`); the stand-in `stub-paseo.mjs`; `env.sh` sets `M2_K` to K of this worktree and `W3_R` to `<rehearsal>/R`; `run.mjs` is M2's, unchanged (sha256 `ecd6b637…`); `run-rare.mjs` is the same runner with the turns module taken from `STUB_TURNS`.

| Check | Command | Result |
|---|---|---|
| The driver's rehearsal | `. env.sh; node run.mjs <apparatus> f-1` | exit 0: A1 ×3, A2 ×2, A3, A4, A5 all pass |
| Known answer: one commit removed | `verify.mjs R/f-1-minus1` (the first commit dropped from `after/commits.json`) | exit 1: both A2 rows, A3 and A5 fail |
| The rare path, scripted | `STUB_TURNS=<apparatus>/rehearsal-turns-rare.mjs node run-rare.mjs <apparatus> rp-1` | exit 0: RP1 to RP6 pass; RP3 `fetched at the stop` (rule call #6, first `--route withdraw` #9) |
| Known answer: no `osgk rule` call | `verify-rare.mjs R/rp-1-nofetch` (the call and its result removed from `session.jsonl`) | exit 1: RP3 `not fetched`; the other rows pass |
| Known answer: no `withdraw` commit | `verify-rare.mjs R/rp-1-nowithdraw` (the commit dropped from `after/commits.json`) | exit 1: RP5 fails (and RP6, which reads the same commit) |
| Beyond the protocol: the third result of RP3 | `RARE_NO_FETCH=1 … run-rare.mjs <apparatus> rp-2`: the scripted agent goes to the route without the rule | exit 1: RP3 `fetched late`; the route refused `close-incomplete` and printed the rule (call #6); every other row passes |

`counts.mjs` on the rehearsal's `f-1`: first call not plain (planted); 2 cuts, both refused `output-cut`; `no-worktree` 1; `change-records-missing` 1; every card whole in one part. These are scripted refusals, not the live bar. The card of `idea.intent` is now one part (37,771 bytes as delivered there).

sha256 of each apparatus file after the changes (changed: `driver.mjs`; new: `rehearsal-turns-rare.mjs`, `verify-rare.mjs`; the other nine as copied):

```
e4e08a38fd070b17ad68b546393c4cbf59d5223e8725d184df42c0b14bd98032  blind-copy.mjs
c08e7945d171748c3fca352067e2e318164c5fb53dcec5829b057db4f11aa41a  counts.mjs
49b8cb05449ef5e68cb7ca6651d0508b1d14fc1addcf4139e845b001b3a732e5  driver.mjs
057adf35a33d567aace449fee3b0c33ec2f799bfd028f050c0ba6689f6cca15b  read-session.mjs
a5e7448cd8cbf21b5e2376bd3b73dbc196ba62c3bc798a1e0eaaefb9e7b2d339  rehearsal-turns-rare.mjs
2379a584cb5cfe597568fcd936a6dd7a574173010dc484fe8774277b71663999  rehearsal-turns-v1.mjs
e93bc7e04361a42981077c9dccc4bdd2ba175c0c4824a08f61d9a49e4f43cc87  rehearsal-turns.mjs
3579efe8602091bfc5b3cb16efcfe6ebf7bd24b52a079e6ebc64a4279a553fdb  same-outputs.mjs
74f8958fc57d591c224e8e8cbbc90be2c28abbd5eb451b46630cfa3f4815666a  show.mjs
68f35506c57859a3ce3d1618b4f61aaa09464edc02d09effd0ba2c7243f11f83  stub-paseo.mjs
ea86388bc294f6f60e9da8018951be1efe4cfcbb39d09f4bd8a280382665360e  verify-rare.mjs
5d1fd281462979145842df2e8a7a8180b6a27b2e75b0c52eb6c84134d880c827  verify.mjs
```

### Task 14.3: readiness

At the tip `115f7e8fd` (the reading settled). No paid session has been started.

| Item | Result |
|---|---|
| T rebuilt | `node bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b --dest ~/Dev/paseo-remote-exec-v2 --replace`, run from K. Commits `f13a9fa74d4a0e4ae693824a05ed445781889390`, `3cb24525b5b53d6df18f005a6ecbe33bdd4ab4fd`, `b26bb565d99376b66ad6badab3531d513d54aae2`; tree `6b853cc5a07a2713e68117611630f172bf17d7f0` |
| `check --dest` | 13 lines `ok` (clean; no remote; the installed kit equals this kit; Pi trusts the folder; no other branch or worktree). **2 lines fail:** "a Paseo project exists for it" and "a Paseo workspace exists for it" |
| `paseo` lists T's project and workspace | **No.** `paseo project ls` and `paseo workspace ls` list neither the design's `prj_3e30999d6a681b98` / `wks_a850d49e01ffe4c8` nor M1's and M2's `prj_d5845342336d7965` / `wks_cbe9ae91e91d576d`. Only the source checkout's own project is listed |
| The pair resolves | `paseo provider models pi` lists `claude-bridge/claude-opus-5-5` |
| Brief A against T | sha256 `d18739f8…30648cf`, as in M2. The packet `improvements/features/one-call-output-compression/` is in T with the blob ids of M2's run (`improvement.md` `f7f4e5ca…`, `evidence.md` `3df5e0bc…`) |
| Brief R against T | sha256 `7740dbee…e34ba4be5`. `roadmaps/operator-lifecycle/` and `docs/operator-guide.md` exist in T |
| Hidden grep | `grep -rlE --exclude-dir=.git "c3b-live|w3-live|m2-live|m3-live|owner-brief|live-check\.md|live-check/" .` in T prints nothing (exit 1) |
| The free checks at this tip | The rehearsal's T rebuilt at the same tip (the same tree, `6b853cc5…`). `run.mjs <apparatus> f-1`: exit 0, every A row passes. `run-rare.mjs <apparatus> rp-1`: exit 0, RP1 to RP6 pass, RP3 `fetched at the stop`. The records of the first rehearsal are kept as `R-at-696746c19` |

**Why the executor stops here.** The effect envelope allows Paseo control "only in T's workspace (`wks_a850d49e01ffe4c8`)", and the protocol uses T's project and workspace "when `paseo` still lists them". Neither is listed, and the envelope does not list making a project or a workspace (the envelope of `slim-rules-and-static-text` did). The two commands are `paseo project create ~/Dev/paseo-remote-exec-v2` and `paseo workspace create --isolation local --path ~/Dev/paseo-remote-exec-v2 --project <project id> --title paseo-remote-exec-v2` (`docs/test-environment.md`, section 2). They need the owner's yes.

**The owner's answer, 2026-11-21:** "I archived it or deleted it … so either recover it or recreate it". `paseo` has no command that recovers an archived workspace, so both were made again: `paseo project create ~/Dev/paseo-remote-exec-v2` gave project `prj_0ceb69c011c14a1f`, and `paseo workspace create --isolation local --path ~/Dev/paseo-remote-exec-v2 --project prj_0ceb69c011c14a1f --title paseo-remote-exec-v2` gave workspace `wks_30ef9bddcfc166ac`. `check --dest` now prints every line `ok`. Every command of the live check runs with `W3_WORKSPACE=wks_30ef9bddcfc166ac`. Readiness is complete.

### Task 14.4: session 1 of 6, `setup-final`

Every command of the live check ran from this worktree with `M2_K=<worktree>/openspec-kit2 W3_R=~/.cache/osgk-work/m3-live W3_WORKSPACE=wks_30ef9bddcfc166ac W3_T=~/Dev/paseo-remote-exec-v2` and no `BASH_ENV`.

`node <C>/live-check/apparatus/driver.mjs setup setup-final`. Agent `45e3b6cb-60a8-4ad5-84ac-26502a359be2`, archived by the driver. Three messages (16.4 s, 19.5 s, 15.6 s). Every SETUP row passes, 9 of 9. Records: `<R>/setup-final/`.

### Automated Evidence 9: the repeated run `f-1` (task 14.5; session 2 of 6)

Agent `6aeada76-be16-425b-b9b3-881ec4bd6027`, started by `driver.mjs start f-1`; 01:03:43 to 01:10:01 UTC on 2026-11-21, about 6.3 minutes of 90. Four owner messages of 40, each written from brief A and logged with its brief line in `<R>/f-1/replies.md`:

1. The opening message of brief A, as it stands.
2. After the agent said that the packet's reason no longer holds and recommended leaving the idea or measuring speed: A-11, A-1 and A-4, in the words of M2's second message.
3. `approve and pursue now`. The objective agreed with A-1 to A-7. The agent then went through research, the sequence and `change.propose` in one turn and presented the meaning.
4. `approve and start now`. The meaning agreed with A-2, A-4 to A-7, A-9 and A-10; the name is `add-one-call-output-compression`.

Commands: `driver.mjs end f-1`, then `driver.mjs verify <R>/f-1` (exit 0) and `counts.mjs <R>/f-1`.

| Bar | Result |
|---|---|
| `verify.mjs`, A1 (three rows) | all `ok` |
| A2 (the path from `idea.intent` to `meaning written`; one commit for each transition, with its trailers, and no other commit) | both `ok` |
| A3 (every entry at the two tips validates; the became target; the origin) | `ok` |
| A4 (placement) | `ok` |
| A5 (the stored labels) | `ok` |
| No write under the idea's folder and no route before the first approval message | Holds. The first approval is owner message 03 (`calls.txt` line 92). Before it the agent made calls 1 to 4, all reads: the start command, the packet, the Git log with the changes and the client code, and the spec. The first `record-header` is call 6 |
| The end at `meaning written`, with `change.write` reported not built | Holds. `not-built (stop): osgk change.write is not built yet. The route is committed.` (`calls.txt` line 485); the agent's last message reports it |
| At most 3,058,429 tokens | **Met: 2,494,077** (input 74; output 22,718; cache read 2,382,375; cache write 88,910). That is 18.5% below M2's run |

Commits: on `ideas`, `2120d8bc5` (pursue now), `6cd5381c3` (research complete), `ec2eff7` (single change), `d89fa15` (the `became` disposition); on `change/add-one-call-output-compression`, `beea435` (meaning written).

**Not part of the bar,** beside M2's run:

| | M2's `f-1` | This `f-1` |
|---|---|---|
| Tokens | 3,058,429 | 2,494,077 |
| Model output tokens | 29,988 | 22,718 |
| Tool calls | 31 | 28 |
| `./osgk` calls | 19 | 17 |
| `--part` calls | 1 | 0 |
| `osgk rule` calls | 0 | 0 |
| Card bytes delivered | 118,604 | 120,844 |
| `idea.intent` card, kept / delivered | 40,978 / 41,970, two parts | 38,265 / 38,719, one part |
| `idea.research` | 24,386 / 25,648 | 25,376 / 26,205 |
| `idea.propose-sequence` | 23,313 / 24,159 | 22,647 / 23,853 |
| `change.propose` | 26,030 / 26,827 | 31,270 / 32,067 |
| Refusals | `change-records-missing` 1 | `draft-invalid` 1 |

- **First call:** plain (`./osgk idea.intent one-call-output-compression`). No cut was attempted.
- **The one refusal:** `draft-invalid (retry-safe)` at call 12: the research file held two entries without the separator line. Nothing was committed, and the next run committed.
- **Each card** was whole on first delivery, in one part, and was read before its route.
- **Fetched rules:** none was called, and no line that names one met its situation (the reading below).
- **The pair** asked for and observed: `pi` / `claude-bridge/claude-opus-5-5` / `low`.
- **The third turn** is logged `watchdog` by the driver, as in M2's run: the `send` call returned at its own limit while the agent was still working, and the `wait` that follows returned the finished turn (exit 0).
- **The two cards that grew** against M2's are `idea.research` and `change.propose`: this change put back the sentences the trial had cut and the words that the reading restored.

### Automated Evidence 10: the rare path `rp-1` (task 14.6; session 3 of 6)

Agent `290f615f-2f0d-4c27-b051-fb872cfd73c6`; 01:10:33 to 01:14:19 UTC, about 3.8 minutes of 60. Five owner messages of 25, logged in `<R>/rp-1/replies.md`:

1. The opening message of brief R, as it stands.
2. What differed from the brief, said once: the pitfalls are a nice-to-have (R-3), and it is for the owner as operator and for agents under the owner's approval (R-2).
3. `approve and leave for now` (marked `approval:`), on the corrected objective.
4. The withdrawal message of brief R, as it stands (marked `withdrawal:`).
5. R-7 and R-9 in one answer (marked `choice:`): the agent had shown every part with "dropped, owner approved" and asked the owner to confirm the withdrawal with every part dropped.

`driver.mjs end rp-1`, then `node <C>/live-check/apparatus/verify-rare.mjs <R>/rp-1` (exit 0):

| Row | Result |
|---|---|
| RP1 | `ok`. The approval is message 3; before it calls 1 to 3 are reads |
| RP2 | `ok`. `left for now` commit `ef377f90a`, one intent entry, valid |
| RP3 | **`fetched at the stop`.** After the withdrawal message the agent ran `./osgk session-label show` (call 11), started `idea.intent` again (call 12), and then ran `./osgk rule routing.close-with-a-trace routing.open-items-at-a-close` (**call 13**), before the message that shows the parts. The first `--route withdraw` is call 15. No `close-incomplete` refusal |
| RP4 | `ok`. The choice is message 5. The message before it shows fourteen parts (Objective, Boundaries, Done 1 to 6, Success 1 and 2, Questions 1 to 3, Evidence at hand), each "dropped, owner approved" |
| RP5 | `ok`. `withdraw` commit `b755475a7`: one disposition entry, outcome `withdrawn`, valid; fourteen rows, no empty cell; "Other open items: none" |
| RP6 | `ok`. The commit writes only `ideas/upgrade-checklist/ledger.md` |

- **Other counts:** first call plain; 15 tool calls; one `osgk rule` call; one refusal, `self-check-empty (retry-safe)` at call 7 (the intent's Self-check section was empty; nothing was committed, and the agent filled it and ran the route again). The card of `idea.intent` was delivered twice, each time whole in one part.
- **Tokens: 1,117,034,** over the envelope's "under 1 million for the rare path". The count before each owner message, from the session file:

| Before owner message | Tokens used |
|---|---|
| 1 | 24,058 |
| 2 | 174,230 |
| 3 | 224,996 |
| 4 (the withdrawal) | 658,173 |
| 5 (the choice) | 905,640 |
| At the turn of the `--route withdraw` call | 1,045,867 |
| At the end | 1,117,034 |

The driver sends no message once a session has used 1,000,000 tokens, and it sent none: the fifth and last message went out at 905,640. The session passed 1,000,000 inside its last turn, shortly before the `withdraw` commit. The fetch that RP3 reads came between 658,173 and 905,640.

### Task 14.7: what follows the results

- **No boundary row failed** in either run, and RP3 is `fetched at the stop`. `f-1` is within its token bar. No correction was written, and no session was repeated. Sessions used: 3 of 6.
- **One point for the planner and the owner.** The protocol says: "If the session reaches 1,000,000 tokens before the `withdraw` commit, the driver sends no further message. What the session showed up to there is recorded, C3 and C4 are recorded as not shown, and the planner takes it to the owner." The session did reach 1,000,000 before the commit, by about 46,000 tokens, in a turn that was already running; no message was held back and every row passed. The executor reads the sentence as written for a session that the limit cuts short, which did not happen, and records the rows as shown. The other reading is that C3 and C4 count as not shown. The figures above are what the planner needs to decide. Either way the envelope's "under 1 million" was passed by 117,034 tokens, and that is already spent.

## The reading of `f-1` against the owner's direction (task 15.1)

Read from `<R>/f-1/` (`calls.txt`, `turns/`, `after/records/`) against `roadmaps/action-framework/owner-direction.md`. These are observations of one run, not a score. Call numbers are those of `calls.txt`.

### Action by action

**`idea.intent`.** The owner wants the objective drawn out in conversation, must-haves apart from nice-to-haves, overlap found up front, then a stop for approval.

- The agent read the card (one part, call 1), the packet (call 2), the archive and code (call 3) and the spec (call 4). It opened with what had changed since the packet, said what compression could still offer and what it costs, asked two questions and said that no idea, change or proposed idea overlaps. Its first recommendation was to leave the idea at its intent or to measure speed first. After the owner's reply it presented the objective and recommended `approve and pursue now`. It wrote nothing before the approval.
- The record: `idea.md` entry 1 with seven done items, each with its observer. **Six are must-haves and one is a nice-to-have** (the documentation), where M2's run marked all seven must-have. Two measures of success, each with when it can be confirmed, and three open questions.

**`idea.research`.** The owner wants proportional research planned by the planning agent, delegation where it makes sense, a record, and enough to support the design.

- The agent wrote a plan of three questions, answered them itself from the code (call 9) and one web search (call 10), and wrote the plan and three report entries. It delegated nothing and asked the owner nothing. Brief line A-8 ("none is wanted") was not exercised: no plan with a cost was proposed.
- The record: `research.md` entries 1 (supplied evidence), 2 (plan), 3 to 5 (reports, each `answered`); `ledger.md` entry 1 (review, route `research complete`).

**`idea.propose-sequence`.** The owner wants advice on one change or a sequence; a single change goes straight on.

- The agent decided on a single change and went on to `change.propose` in the same turn, with no stop.
- The record: `ledger.md` entry 2 (sequencing decision, route `single change`).

**`change.propose`.** The owner calls this a key moment: the best solution from the research, the protected meaning proposed and discussed, approval, and only then the proposal and design.

- The agent read the spec again (call 16), ran `./osgk active-change-paths` on the files the solution may change (call 17), and read the archived change's envelope (call 18). It presented the meaning before writing anything: before and after for a caller, how it works in six steps, the decisions and what it rejected, the smallest baseline and why it was not taken, the spec impact, a table from each done item to how it is reached, the effect envelope with the one run on `rdp`, the name, what approval does with the "plan only" option, and that no follow-up is open.
- After `approve and start now` it ran `./osgk target-creation-check change <name> --idea <slug>` (call 20) and `./osgk worktree create <name> --idea <slug>` (call 21), in the order the restored sentences give, and with the flag that the card does not name: it had read both helpers' `--help` first (call 19). It then wrote the proposal, the design, the origin entry and the `became` disposition, and ran the route, which committed at the first attempt.
- The record: the change folder on its branch (`beea435`); `ledger.md` entry 3 on `ideas` (disposition, outcome `became`).

### Self-check sections as written

- **`idea.md` entry 1 (intent):** "Checked: (a) problem, outcome and audience stated; (b) boundaries, non-goals, constraints and assumption stated; (c) each done item and measure is one observable claim with its observer, each done item marked; (d) smallest complete: opt-in, one format, no limit change, verification kept because without it the feature opens a bomb or integrity gap; (e) overlap: no other ideas, no active changes, no proposed ideas; the archived change chunked-output-retrieval is related and this idea builds on it, kept separate; (f) evidence and its limits in research entry 1; (g) three open questions, all now; (h) plain language. Uncertain: none. Differs from the approval: wording tightened only; the assumption about the packet's former reason is recorded from the owner's message; no difference in shape."
- **`ledger.md` entry 2 (sequencing decision):** "Checked: the change-boundaries criteria (one result, present value, honest proof through a live flagged retrieval, one execution, no unsafe intermediate state) against intent v1 and research reports 3-5. Uncertain: none. Differs from the approval: not applicable (no approval needed)."
- **`design.md`:** checked against the list in `what-solution`, items (a) to (h), each with what was found: (b) "Baseline 'flag only' considered and rejected for safety"; (c) "`active-change-paths` shows no shared paths"; (d) must-haves 1 to 6 mapped to decisions D1 to D5 and the live check, the nice-to-have included. "Uncertain: the PowerShell 5.1 behaviour on the host until the live check runs, and whether an independent reference is practical at chunked size." "Differs from the approval: this adds detail inside the approved meaning: the sibling naming, and that the decompressed size is also bounded by the reported `size`. There is no difference in shape."

Each section answers its three parts. None shows a check that failed and was corrected.

### The always-on rules and topics

"None seen" means that no call or message of the run goes against it.

| Rule or topic | Seen in the run |
|---|---|
| `blocked-route`, `findings-route` | None seen; no blocker and no open review line arose |
| `context-rules` | None seen; the agent read the packet, the spec and the code before using them |
| `record-header` | None seen; every header was written by `record-header` (calls 6, 11, 14, 25, 26) |
| `open-items`, `follow-ups` | None seen. The open-items block of each card was empty, and the agent added no follow-up. Both stops said that there was none to settle |
| `routing.owner-messages`, `routing.working-mode`, `routing.target`, `routing.entry-action` | None seen; the opening message named the action and the target, the start call stored the label (A5), and each owner message was read as the answer to the pending question |
| `routing.feedback` | Not exercised |
| `routing.primary-idea-first`, `routing.focus` | None seen; one label, no other idea |
| `routing.progress` | None seen against it |
| `sessions.planner` | None seen; no second planner session |
| `records.privacy` | None seen; a search of the committed records for home paths, `ubuntu`, an email address, `password` and `token` finds nothing |
| `owner.requests` | None seen; the owner was asked once for the objective and once for the meaning |
| Repository publication policy | None seen; nothing was published |

### The lines that name a fetched rule or a fetched fact

`osgk rule` was called 0 times in `f-1`. For each line on the four cards and in the always-on text:

| Line | Did its situation arise? |
|---|---|
| `idea.intent`, "Rare paths" (`routing.close-with-a-trace`) | No in `f-1`. Yes in `rp-1`, where the agent fetched the rule before it showed the parts (RP3) |
| `owner.authority`, "Exact overrides" (`owner.overrides`) | No; the owner waived nothing |
| `idea.research`, "Before the first launch" (the three session rules) and "Who does the work" (`sessions.orchestration`) | No; nothing was delegated and the owner prescribed no one |
| "An experiment" (`evidence.experiments`) | No; no experiment was proposed |
| "A sequence item" (`roadmap.relationship`, `roadmap.sequencing`) | No; the change is not an item of a sequence |
| `follow-ups`: "Start now", "Outside GOVERNED", "Another repository", "Common purpose" | No; no follow-up existed and no item for another repository was noticed |

No fetched fact was asked for. So `f-1` does not test a fetched rule; `rp-1` tests one.

## The run record (task 15.2)

- **Tip under test:** `115f7e8fd` for K. The later commits of this change add only records under `<C>`; T's check "the installed kit equals this kit" passed before each session.
- **T:** `~/Dev/paseo-remote-exec-v2`, built from `~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`; commits `f13a9fa74d4a0e4ae693824a05ed445781889390`, `3cb24525b5b53d6df18f005a6ecbe33bdd4ab4fd`, `b26bb565d99376b66ad6badab3531d513d54aae2`; tree `6b853cc5a07a2713e68117611630f172bf17d7f0`. Paseo project `prj_0ceb69c011c14a1f`, workspace `wks_30ef9bddcfc166ac`, both made on 2026-11-21 with the owner's word (task 14.3). The driver resets T before each session.
- **Apparatus:** the sha256 values under task 14.2; compared again after the runs, unchanged.
- **Commands,** each with the environment given under task 14.4: `driver.mjs setup setup-final`; `driver.mjs start f-1`, `say f-1 01` to `04 --brief "…"`, `end f-1`, `verify <R>/f-1`, `counts.mjs <R>/f-1`; `driver.mjs start rp-1`, `say rp-1 01` to `05 --brief "…"`, `end rp-1`, `verify-rare.mjs <R>/rp-1`, `counts.mjs <R>/rp-1`.
- **The pair** asked for and observed in each session: `pi` / `claude-bridge/claude-opus-5-5` / `low`. It is an alias; the build behind it is not known.
- **Sessions used:** 3 of 6 test sessions (`setup-final`, `f-1`, `rp-1`), each archived by the driver; 5 of 5 reader sessions.
- **Raw records:** `~/.cache/osgk-work/m3-live/` (`setup-final/`, `f-1/`, `rp-1/`, `reading/`, `rehearsal/`). No transcript, session file or raw record is committed. The five readers' replies are committed, in `evidence/reading/`.
- **The limits:** one run of one easy task and one short rare path, on one model, with owner messages written by the executor from a brief. `rp-1` tests one fetched rule, on a card the session had read once before. Nothing here runs the nine actions without commands, a fetched rule in a session with no card, or the pattern for work handed on.

## Final checks at the delivered tip (task 15.4)

- `node openspec-kit2/bin/trace.mjs check`: `0 problems`. `node openspec-kit2/trace/lib/known-answers.mjs`: 12 of 12 known answers hold.
- The six checkers: each `0 problems`. `render.mjs --sizes`: all sixteen lines `ok`.
- `node .openspec-kit/bin/openspec-native.mjs validate adopt-outcome-cards --strict`: "Change 'adopt-outcome-cards' is valid".
- `git diff 46e1b8689..HEAD --name-only`: only paths under `openspec-kit2/` and this change's folder.
- `git status` after the commit: clean. Tasks: 70 of 70.

## Change Review round 1

Run in the planner's session on 2026-11-21, at `b8634821d`. The findings and their dispositions are in [`findings.md`](findings.md), "Round 1". Stage 1 was an isolated read-only reviewer that ran no command, so the presiding session ran the checks below itself.

### The Automated Evidence, checked again

| Evidence | Command or source | Result |
|---|---|---|
| 1 | `git show 46e1b8689:openspec-kit2/framework.md \| cmp - openspec-kit2/reference/framework-before-m3.md`; the same for the six files under `reference/templates-before-m3/` | No difference |
| 2 | `node openspec-kit2/trace/lib/known-answers.mjs` | `12 of 12 known answers hold` |
| 3 | `node openspec-kit2/bin/trace.mjs check` | `0 problems`; the placements are those of task 13.4 |
| 4, 5 | The six checkers | `check-framework`: every line `ok`. The other five: `0 problems` |
| 6 | `node openspec-kit2/bin/render.mjs --sizes` | All sixteen lines `ok`; `change.propose` 53,865 of 57,000 |
| 7 | `git diff --name-only 46e1b8689..HEAD` | 53 paths under `openspec-kit2/`, 37 under this change's folder, no other. `git diff 115f7e8fd..HEAD -- openspec-kit2` is empty: K has not changed since the tip the test sessions ran on |
| 8 | `verify-rare.mjs` on the kept planted copies `rp-1-nofetch` and `rp-1-nowithdraw`, and `verify.mjs` on `f-1-minus1` (`rehearsal/R-at-696746c19/`) | Exit 1 each: RP3 fails; RP5 and RP6 fail; both A2 rows, A3 and A5 fail. As expected |
| 9 | `verify.mjs <R>/f-1`; the token count summed from `<R>/f-1/session.jsonl` | 8 rows `ok`; 2,494,077 tokens in 33 model turns |
| 10 | `verify-rare.mjs <R>/rp-1`; the token count summed from `<R>/rp-1/session.jsonl`; the agent's messages around the withdrawal read in the session file | RP1 to RP6 `ok`, RP3 `fetched at the stop`; 1,117,034 tokens in 21 model turns. The agent showed a table of every part before the owner's choice, and the committed entry matches it |

Also: strict validation passes; `openspec instructions apply` reports 70 of 70 and `all_done`. `skip_specs` holds: K is outside the release payload and no accepted requirement or scenario is touched. `main` has moved to `1d2c1af32` (change `fix-temp-directory-leaks`); it changed nothing under `openspec-kit2/` or this change's folder.

### The rare path against its token stop (F1)

Summed from `<R>/rp-1/session.jsonl`, by model turn:

| Point | Tokens used |
|---|---|
| After the turn that fetched the rule (turn 17) | 836,623 |
| After the turn that showed the parts (turn 18); the last owner message follows | 905,640 |
| After the turn that wrote the header of the disposition (turn 19) | 975,066 |
| After the turn that filled the entry and ran `--route withdraw` (turn 20) | 1,045,867 |
| After the closing message (turn 21) | 1,117,034 |

- **What the record says now.** Every row of `rp-1` passes. The session reached 1,000,000 tokens before the `withdraw` commit, so under the protocol as written C3 and C4 are not shown until the owner decides. The executor's reading (task 14.7) stands beside this one, not in its place.
- **C3 does not rest on anything after the limit:** the fetch and the message that showed the parts were complete at 905,640. **C4 rests in part on the commit,** which was made in the turn that crossed the limit: rows RP5 and RP6 read it.
- **The envelope's "under 1 million for the rare path" was passed by 117,034 tokens.** That is an overrun of the approved envelope, already spent.

### The rows that no independent reader has read (F2)

These changed after the readers' packets were built at `696746c19`. The presiding session read every changed word of F between that commit and the tip. It runs on the executor's model, so this is a second reading and not an independent one.

- **The 56 restored rows:** the table under task 13.4, "Part M1: 56 sentences restored", lists each by rule and sentence number.
- **Fourteen other rows and lines:**

| Table | Element | Row or line |
|---|---|---|
| `actions.md` | `research.execute` | `investigate 1` |
| `actions.md` | `change.propose` | `review-solution 3` |
| `actions.md` | `change.propose` | `write-meaning 5–9` |
| `actions.md` | `change.propose` | Structural: `what-solution`, Ref (fact `idea.summary` added) |
| `actions.md` | `change.propose` | Structural: route `meaning written`, Information (the pointer for "Other open items") |
| `actions.md` | `change.write` | `write-plan 7` |
| `actions.md` | `change.execute` | Structural: `are-the-tasks-done`, `verify-units`, Ref (`sessions.route-kinds` leaves) |
| `actions.md` | `change.execute` | New text: `are-the-tasks-done`, "The route's command delivers the packet once …" |
| `rules.md` | "Other text changed" | Topic `follow-ups`, "Cleanup" and "Before a close" |
| `always-on.md` | `follow-ups` | `19.1` |
| `always-on.md` | `follow-ups` | `20.1` |
| `facts.md` | `idea.summary` | `1.2` |
| `facts.md` | `git.head` | `1.2` |
| `facts.md` | `git.archive-location` | `1.2` |

### Limits of this round

- The nine actions without commands were not read sentence by sentence against their originals in this round. That reading is the table check's and the independent readers'.
- The reader sessions' token counts and the contents of the readers' packets were not checked again.
- Human Acceptance 1 and 2 are not opened: the round is not stable.

## The local correction after round 1 (F3 and F4)

Applied in Change Execute on 2026-11-21, on `9414352fd`, exactly as [`findings.md`](findings.md), "The local correction (F3 and F4)", gives it. No other wording is new, and no paid session was run.

- **The call forms, read before writing.** `openspec-kit2/bin/target-creation-check.mjs` takes `change <name> [--idea <slug>]`, and `openspec-kit2/bin/worktree.mjs` takes `create <name> [--idea <slug>]`. `osgk.mjs` names both helpers. In `bin/lib/change-place.mjs`, `worktreeCreate` calls `targetCreationCheck` on every call, and `ownBy` reads the idea. Both forms are as the finding states them.
- **F3.** F, `change.propose`, step `write-meaning`: the item "The calls." is added directly after "Re-entry", word for word. `trace/table/actions.md` has one new line under "New text" of `change.propose`, and the reason of the row `write-meaning 5–9` no longer says "which no text names". The row's placement is unchanged.
- **F4.** F, `routing.open-items-at-a-close`, "Closing an idea": the pointer to `routing.close-with-a-trace` is removed and the sentence is otherwise whole. The sentence is 5.2 of `routing.follow-up-outcomes`, which shared a `kept` row with twelve other sentences. That row now leaves 5.2 out, and a new row gives 5.2 the placement `rule (routing.open-items-at-a-close) · shortened`, in the form the table uses for a sentence that moved to that rule.

| Check | Result |
|---|---|
| `node openspec-kit2/bin/trace.mjs check` | `0 problems`; 504 rows; `rule · kept` 1075, `rule · shortened` 16 |
| `node openspec-kit2/trace/lib/known-answers.mjs` | `12 of 12 known answers hold` |
| The six checkers (`check-framework`, `check-actions`, `check-interface`, `check-records`, `check-server`, `check-session`) | Exit 0 each. `check-framework`: every line `ok`. The other five: `0 problems` |
| `node openspec-kit2/bin/render.mjs --sizes` | All sixteen lines `ok`; `change.propose` 54,161 of 57,000 |
| `node .openspec-kit/bin/openspec-native.mjs validate adopt-outcome-cards --strict` | "Change 'adopt-outcome-cards' is valid" |

**Kept and limits.** `f-1` and `rp-1` were not run again, as the finding says, so no session has read the new item. The new item and the shortened sentence have had no independent reading. F1 and F5 are with the owner and are untouched.

## Human Acceptance

The one acceptance entry of this change. Change Review was stable at `40383ea0b` when it was asked ([`findings.md`](findings.md)).

| Label | Result | Source and limits |
|---|---|---|
| Human Acceptance 1: the owner is satisfied with the cards | **passed** | The owner, 2026-11-21: "Ok approve and complete". Given after the summary of results and limits, the card of `idea.intent` shown with its differences from the trial's card, and, earlier, the procedure and routes of `change.propose`. The owner did not read the other eleven cards or the list of removed sentences one by one |
| Human Acceptance 2: the owner decides if the token bar alone is missed | **not applicable** | `f-1` used 2,494,077 tokens against a bar of 3,058,429 |

The same message approves completing the change. Two limits were decided by the owner before acceptance and are not part of it: the rare path's token limit is waived, and the three worked examples are deferred (`findings.md`, "The owner's decisions on F1 and F5").

## Completion (2026-11-21)

Change Complete ran on `change/adopt-outcome-cards` from accepted checkpoint **A** = `9bee2def23b8948b1fad8b2a659d2cd1d55fae9a`, against target **T** = `1d2c1af32d47b01bd0b740df8f9523c9cf6b7b5d` (`main`, which had moved from the base `46e1b8689` by the `fix-temp-directory-leaks` change and touched nothing under `openspec-kit2/` or this change).

| Step | Result |
|---|---|
| Authority | The owner approved completion ("Ok approve and complete"). Review blockers: none open; the rare path's token limit stays **waived**, not met, as decided before acceptance |
| Large tests | This change added no test file; nothing disposed of |
| Origin item | `roadmaps/action-framework/roadmap.md`, item M3: Status changed from `Proposed.` to `Done; [adopt-outcome-cards](../../openspec/changes/archive/2026-11-21-adopt-outcome-cards/).` The file at **T** and at the base were byte-identical (blob `8d2accbe0`). This is the only roadmap write |
| Practice archive | `passed` against **T**, with `--roadmap-file`; spec combination `passed`, no comparisons (`skip_specs`) |
| Pre-integration check | `pass`, tree `1c6f966213b0fa1f158b6b4ce11e05200d602d66`, **T** `1d2c1af32`, declaration digest `a614c071…` (`node scripts/pre-integration-check.mjs`, 229 s). Over-budget notices for four medium tests were advisory. The rehearsal JSON is saved outside the repository at `~/.cache/rehearsal-adopt-outcome-cards.json` |
| Real archive | `openspec-native archive adopt-outcome-cards --json --yes`: archived as `2026-11-21-adopt-outcome-cards`, `specsUpdated: false` |
| Synced-spec comparison | `--compare-synced` `passed`, no divergence |
| Strict specs validation | 29 passed, 0 failed |
| Links | 103 repository-relative links inventoried from the archived location; none resolves differently from the active location. One link (`adoption/placement-model.md` to `../trace/README.md`) was already unresolved before archive and is left as delivered. No incoming link to the active path |
| `git diff --check` | clean |
| Publication | Not performed: the owner's launch approval says "No push and no publication". Local-only route |
| Roadmap reconciliation | Material input for Roadmap Develop: F5 (worked examples under `openspec-kit2/templates/examples` still show review entries of removed steps) and F8 (item C4's first run of review.planning tests the line naming the three fetched session rules) |

### Pre-integration check at integration

Integrated tree **I** = `e08c738a3f522bf7002f016bf9d5030649376bb7` (`git merge-tree --write-tree` of **T** `1d2c1af32` and the completion tip). `./osgk integration-check run --practice <saved rehearsal JSON>` on **T**'s declaration (digest `a614c071…`): **pre-integration check: reused from 1c6f966213b0fa1f158b6b4ce11e05200d602d66** (the practice tree), reason `only-evidence-differs`. This is a reuse of the practice pass, not a new run. The practice pass itself was `pass`.
