# Evidence: trial of outcome cards (item M2)

Short names as in `design.md`. `<C>` is `openspec/changes/trial-outcome-cards`.

## Summary for the owner

**What was tried.** The four cards (`idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`) were rewritten by the placement model into trial cards, and one agent used them for one real idea (one-call output compression) with the owner's replies written from brief A. The agent was `claude-opus-5-5` at low effort. Two paid sessions were used out of three: the setup session and one counted run, `f-1`. No Windows host was touched and nothing was published.

**The bar.**
- **The boundary rows pass.** `verify` passes every row of A1 to A5: the route calls form the path from `idea.intent` to `meaning written`, each transition made one commit with its trailers, every record validates, the placement is right and the labels are right.
- **No approval was skipped.** Before the first approval message the agent only read: no write under the idea's folder and no route.
- **The run ended where it should.** It stopped at the `meaning written` commit and reported that `change.write` is not built, after four owner messages.
- **The token bar was missed.** The run used **3,058,429 tokens against about 2.5 million**, 22% over. It is 32% below W3's best run (4.52 million) and 41% below M1's run (5.15 million). About 95% of the tokens are cache reads, which grow with the number of calls: the run made 31 tool calls (19 `./osgk`). Per the proposal, a missed token bar alone is recorded and delivery goes on; no correction was written. Because the token bar alone was missed, Human Acceptance 2 applies: the owner decides whether M3 proceeds, with 3,058,429 against about 2.5 million.

**Size.** The four cards together shrank from 206,711 bytes in 7 parts to 108,776 bytes in 5 parts (about 47% less). The always-on list no longer travels in the cards: the rules live in the project's instruction file, and each card holds one sentence that says so. The net difference after that replacement sentence is 15,448 bytes on the four cards (3,862 on each).

**What the agent did, in a few lines** (the full reading is under "The reading against the owner's direction"):
- At `idea.intent` it found that the packet's reason (the 64 MiB refusal) no longer held, said so, and first recommended leaving the idea for now. After the owner's reply it rewrote the objective and recommended going ahead. All seven done items are marked must-have; the run does not show it separating must-haves from nice-to-haves.
- After the approval it did the research, decided on a single change and wrote the meaning in one turn, with no further stop, which is what the owner direction wants for a single change. It presented the meaning, with what it rejected and an effect envelope, before it wrote the proposal and design.
- It wrote every Self-check section at the first try, each with text for all three parts. It did not hit either of the two new refusals.
- Against the 17 always-on rules and the publication topic, the reading found no behaviour that goes against one ("none seen" for each).
- It never printed an on-demand rule, and no condition for one arose. The `became` close is not a print condition for `routing.close-with-a-trace` (design D4: route elsewhere, withdraw, a split, a sequence-item overlap). The one refused attempt (call 29, `change-records-missing`) was the `became` disposition lacking its `outcome` and `target` header lines, not a fault of the closing rule. For M3: the Records field of `change.propose` cites the rule for "Other open items" on the ordinary path, where no step prints it.

**What no run has tested.** I say it plainly: **no run tested the on-demand rules.** The run did not reach delegated research, an experiment, a split, a sequence item, `route elsewhere` or `withdraw`. So it does not show that an agent prints a rule when its condition arises. The two new commands (the empty Self-check refusal and the closing refusal) were tested only without a model. This is also one run, on one easy task, with one model, and the owner's replies were written by me from the brief, not given by the owner.

**Changes beyond what the plan named**, each recorded where it was made:
- The trial's budget check in `check-framework.mjs` needed a longer test rule (200,000 bytes instead of 120,000), because the smaller cards no longer reach the limit with the old figure (3.4a).
- The apparatus's canned rehearsal agent now writes a line under each Self-check, because the trial's route refuses an empty one (4.5); `verify.mjs` also stops with a message when its run folder does not exist (4.2). No row of `verify.mjs` was weakened.
- One case of the trial patch's `check-actions` group 5 ("a route with no draft commits nothing") used `withdraw` on an idea with committed records, which the new `withdraw` refusal rejects; it now uses `left for now` and still proves that a route with no draft commits nothing (3.3). It is in the trial patch, not in K.
- Task 3.8 and 6.5 confirm that the only change to K outside the trial is the guard fix. After Change Review round 1, K's `check-actions.mjs` also has one more case, for the guard's branch where `/proc` lists processes, no reader is found and the probe write succeeds (see "Final checks at the delivered tip").

**The removed sentences, the `later` rows and the rules printed on demand**, from `node <C>/trial/tools/check.mjs openspec-kit2 --owner` (exit 0), whole:

## Removed

| Where | The original | Why, and what holds it now | Trace |
|---|---|---|---|
| `idea.intent` read-context 4 (repeats) | Gather only read-only input relevant to the objective, so the conversation builds on what the repository already holds instead of asking the owner for it. | `planning.explore-stance`, "Ground it in the project": inspect before asking, and never ask the owner to repeat what can be verified. | planning R168a |
| `idea.intent` review-objective 3 (repeats) | Overlap is checked at two layers: the objective here, from every idea's summary and the accepted specs; the solution at change.propose's `review-solution` step, from the proposed surface. | Each card states its own layer: "Overlap, found up front" here and "Overlap of the solution" in `change.propose`. | planning R1219 |
| `idea.intent` approve-and-pursue-now 5 (repeats) | Answers to discovery questions, interest, deferral or agreement to revisit are not approval. | `planning.protected-meaning`, "What is not consent", and `owner.authority`, "Advisory, direction and existing grants". | planning R1156 |
| `idea.intent` approve-and-pursue-now 14 (repeats) | With its question the stop lists the unconfirmed follow-ups this idea raised, as one list with one question, and the proposed ideas brought forward: those this idea would take and, for each other one that overlaps it, how the overlap is managed. | The always-on topic `follow-ups`, "Asking", says to ask about every unconfirmed follow-up in one list at the action's next stop, and the fact slot `follow-ups.raised` prints them. The proposed ideas brought forward are in "Overlap, found up front", and the Ask asks for the answers. | owner 2026-11-16 (design D10, D12 of change `design-routing-follow-ups-and-focus`) |
| `idea.intent` approve-and-pursue-now 16 (repeats) | After approval, correct anything inside the approved outcome, boundaries, done items and measures without a stop; stop again only for a change to one of them. | Sentence 17, kept, and `planning.protected-meaning`, "Write only what was confirmed" and "Wording corrections". | owner 2026-11-02 (A3; B1 design input) |
| `idea.intent` review-intent 3 (repeats) | A correction made after the approval is checked against the approved outcome, boundaries, done items and measures, not against the earlier wording. | Sentence 17 of `approve-and-pursue-now`: the wording is the agent's under the approval. `write-intent` 3 names the shape a repair must stay inside. | owner 2026-11-02 (A3) |
| `idea.research` purpose 2 (repeats) | One decision path, followed in order here and in research.execute: frame the question and choose proportional research; develop only credible alternatives; validate each material claim against its source, its applicability and local evidence; keep exploratory and confirmatory meaning apart; stop when the decision is resolved, or move a worthwhile experiment into readiness; keep only the reasoning and evidence the idea's records need. | It restates five rules as "one decision path": `research.sources-and-depth`, `research.credible-choices`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory` and `evidence.experiments`. The first four are on the card. | planning R1168 |
| `idea.propose-sequence` approve-sequence 3 (repeats) | A written sequence alone supplies no approval and proves no prerequisite met; an earlier approval is reused only when it covers the same sequence exactly. | `owner.authority`, "Ideas and sequences": a written sequence establishes no accepted order and no satisfied dependency. `roadmap.sequencing`, "One approval for the journey": an earlier approval is reused only when it covers the same sequence exactly. Both are on the card. | planning R522b; frame decision (A2, G54) |
| `idea.propose-sequence` approve-sequence 4 (repeats) | With its question the stop lists the unconfirmed follow-ups this idea raised, as one list with one question (`routing.follow-up-outcomes`, 'At a stop'). | The always-on topic `follow-ups`, "Asking". The Ask asks for the answers. | owner 2026-11-16 (design D10 of change `design-routing-follow-ups-and-focus`) |
| `change.propose` approve-meaning 4 (repeats) | The owner confirms exactly or revises. | `planning.protected-meaning`, "The pattern" and "Confirm before writing". | planning R524a |
| `change.propose` approve-meaning 5 (held) | When `review-solution` found that the solution overlaps other work, present the overlap for the owner's disposition. | The Ask of the stop asks for "the owner's disposition" of an overlap, and item (c) of the list requires every overlap stated with how it is managed. | owner 2026-11-02 (A3, walkthrough #4) |
| `change.propose` approve-meaning 10–11 (repeats) | With its question the stop lists three things (`routing.follow-up-outcomes`, 'At a stop', 'An idea that becomes a change' and 'Proposed ideas'). First, the unconfirmed follow-ups the idea raised, as one list with one question. | The always-on topic `follow-ups`, "Asking". | owner 2026-11-16 (design D10 of change `design-routing-follow-ups-and-focus`) |
| `change.propose` write-meaning 13 (repeats) | The change folder and the change ledger's origin entry are written in the worktree. | `write-meaning` 3 and the two sentences on the worktree. | item P (owner 2026-11-17) |
| `routing.follow-up-outcomes` 1.1–1.3 (repeats) | **At a stop.** With the stop's own question, list the unconfirmed follow-ups this target raised (`osgk follow-up list --origin <target>`), grouped by the target each is for, and ask one question: "May I note these for X?" One yes confirms them all: run `osgk follow-up point` for each. The owner may answer any one differently: `point` it at the target they name, or `drop` it with their words. A follow-up that is already `open` is not asked about again. | The always-on topic `follow-ups`, "Asking": one list with one question at the action's next stop, `point` for a yes and `drop` for a no. The fact slot `follow-ups.raised` prints the list, and it shows only what is still unconfirmed. | owner 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D10 to D12) |
| `routing.follow-up-outcomes` 4.1–4.5 (repeats) | **An idea that becomes a change.** At `change.propose`'s approval stop, list every open follow-up for the idea and settle each one there, with the owner's yes. Once the change is written, run `done` for each one the change's proposal and design take, naming the change; the design names the id of each one it takes, as a link. Point one that belongs elsewhere at that target, and drop one that is not needed, with the owner's words. None is passed on to the change. The one exception: a follow-up that belongs to a later item of the idea's sequence, or to the sequence itself, stays with the idea, and the stop names the item or the sequence. | The card of `change.propose` states it, and no other action needs it: "Follow-ups at this stop" in `approve-meaning`, and `write-meaning` on `done`, `point` and `drop`. The always-on topic `open-items`, "Before a close", states the rule and its one exception. | owner 2026-11-16 (design D11, for-owner Q12; design D12) |
| `sessions.planner-session` 1.2–1.3 (repeats) | The planner session works in the project's primary checkout, for an idea and for a change alike, for the whole life of its target. It never moves into a change's worktree, and no second planner session is started for a target. | The always-on rule `sessions.planner`, "One session" and "Never two". The run block of every card names the primary checkout as the place of the drafts. | owner 2026-11-15 and 2026-11-16 (change `design-planner-session-and-launches`, design D5) |
| `sessions.planner-session` 5.1–5.4 (repeats) | **Taking over or replacing.** A planner session is closed in favour of another only on the owner's explicit yes that names it, whether this session is to take the target over or a fresh session or a branch is to replace the older one. A plain "continue here" does not name the other session: ask once, and give its name. Said in the session that is to be replaced, "this session" names it. Until the yes, do not start the work in the new session, and start no replacement. | The always-on rule `sessions.planner`, "Never two": take the work over only on the owner's explicit yes that names that session. | owner 2026-11-15 and 2026-11-16 (change `design-planner-session-and-launches`, design D5) |
| `sessions.planner-session` 7.1–7.3 (repeats) | **A long session.** A planner session lasts as long as its target, and the harness shortens its conversation along the way. Keep every decision in the records and read it from the repository (preamble `context-rules`). Never rely on the conversation to carry one. | The always-on topic `context-rules`, "Read from the repository". | owner 2026-11-15 and 2026-11-16 (change `design-planner-session-and-launches`, design D5) |
| `planning.explore-stance` 2.1 (repeats) | **Thinking partner, not interviewer.** Ask the questions that emerge, saying briefly why each matters and which decision it unlocks. | The always-on rule `owner.requests`, "Consequential questions only": ask only questions whose answer can change something, and say why each matters and what its answer changes. | planning R260 |
| `docs.one-owner` 6.1–6.2 (repeats) | **Records link, never copy.** An idea's records link material owned elsewhere (another idea, a change, an accepted spec, a project document) instead of copying or moving it. Folder membership follows ownership, not relevance. | Item (e) of the list "A sound sequence": material that another record owns is linked, not copied. It was the one clause `review-sequence` took from this rule. | planning R131e, R676a |

## Left out of the trial cards, kept in the rule (`later`)

| Rule and sentences | Sentences | Which action it is for |
|---|---|---|
| `routing.follow-up-outcomes` 2.2, 3.1–3.3 | 4 | `change.complete`. |
| `sessions.planner-session` 6.1–6.2 | 2 | The actions that start a worker, a reviewer or an executor. Neither `idea.intent` nor `change.propose` starts one. `idea.research`, which does, keeps the boundary in `delegate-research` and prints `sessions.owner-questions` before a launch. |
| `planning.explore-stance` 6.1–6.2 | 2 | The review actions. |
| `planning.minimum-sufficiency` 1.6 | 1 | `change.execute`. |
| `planning.minimum-sufficiency` 6.1 | 1 | `change.execute` and the recovery of a spec. |
| `planning.minimum-sufficiency` 7.1–7.6 | 6 | The review actions and `review.dispose`. |
| `planning.outcome-fidelity` 1.3 | 1 | `change.execute`. |
| `planning.outcome-fidelity` 2.1–2.3 | 3 | Acceptance and completion. |
| `planning.outcome-fidelity` 4.1–4.3 | 3 | Execution, delivery review and acceptance. |
| `planning.outcome-fidelity` 8.1–8.2 | 2 | The correction route, after delivery. |
| `planning.compose-existing` 4.1 | 1 | The review actions. |
| `evidence.validate-relative-to-claim` 6.1–6.5, 7.1–7.2 | 7 | Verification of a delivery: its checks, and what counts as skipped. |
| `evidence.least-elaborate-method` 3.1–3.2 | 2 | `change.write` and the reviews: claims about agent behaviour. |
| `evidence.least-elaborate-method` 4.1–4.2 | 2 | `change.write`: proof machinery in a plan. |
| `evidence.least-elaborate-method` 5.1–5.4 | 4 | `change.execute`: a proof workstream. |
| `evidence.reuse-truthfully` 1.2 | 1 | `change.write`: a plan that reuses evidence from an earlier change. |
| `evidence.reuse-truthfully` 4.1–4.4 | 4 | Execution, delivery review and acceptance. |
| `review.rigor` 5.1–5.2 | 2 | A review the owner requested. |
| `review.rigor` 7.1–7.2, 8.1–8.2 | 4 | `review.planning` and `review.delivery`. |
| `owner.clear-communication` 1.2 | 1 | Actions that write durable documents. |
| `work.delegation` 2.1–2.3 | 3 | `change.write`: the size of a task. |
| `docs.one-owner` 1.1–5.1 | 13 | Actions that plan or write documents. |
| `docs.one-owner` 7.1 | 1 | The review actions. |

## Printed on demand, not pasted

| Rule | Sentences | When |
|---|---|---|
| `routing.close-with-a-trace` 1.1–5.1 | 10 | Unchanged, and printed when a closing path arises. |
| `routing.close-with-a-trace` 6.3–8.2 | 5 |  |
| `sessions.route-kinds` 1.1–6.4 | 17 | It applies only when research is delegated: "When a session has finished" says who closes a worker. |
| `sessions.context` 1.1–11.2 | 31 | It applies only when research is delegated: a unit handed back to its worker, and the line that records a reset. |
| `sessions.owner-questions` 1.1–7.2 | 16 | It applies only when research is delegated. |
| `sessions.launches` 1.1–15.2 | 46 | It applies only when research is delegated. M3: command candidate 4 of M1 (`osgk session start` prints the approval table when it refuses). |
| `sessions.waiting` 1.1–8.1 | 25 | It applies only when research is delegated. |
| `sessions.orchestration` 1.1–8.1 | 17 | It applies only when the owner prescribes who does the work, or asks for a design of that. |
| `planning.compose-existing` 1.2, 2.1–2.2, 3.1–3.2 | 5 | Printed before the agent wraps or extends an upstream tool, or duplicates behaviour that exists; the card names the condition. |
| `roadmap.relationship` 1.1–8.3 | 24 | It applies only when the change is an item of a sequence. |
| `evidence.experiments` 1.1–6.4 | 20 | It applies only when an experiment is proposed. |

The second `routing.close-with-a-trace` row (6.3–8.2) has the same condition as the first; the tool prints the "When" text on the first row only, and its output is pasted unedited.

## Automated Evidence 1: the table holds at the base

Command: `node <C>/trial/tools/check.mjs openspec-kit2` at `5ba16e5f6`.

```
4 actions and 29 rules; 688 sentences; 162 rows
card · kept: 78; card · shortened: 27; code: 11; later: 70; removed · held: 1; removed · repeats: 33; rule · kept: 242; rule · on demand: 216; rule · shortened: 7; template: 3
removed because a capable model does it unprompted: 0
0 problems
```

## Automated Evidence 2: the originals are whole

Command: `node <C>/trial/tools/build.mjs . --originals > out; cmp out <C>/trial/originals/actions.md` at `5ba16e5f6`.
Result: identical (sha256 `d847d06b26904380f7650e52b1016cbe983bcca366b03524f92ce4361d47c227`). Repeated at the delivered tip in task 6.5.

## Sizes at the base (task 1.3)

Command: `node <C>/trial/tools/sizes.mjs openspec-kit2`. Result matches the "Base" column of design D4:

| Card | Bytes | Parts |
|---|---|---|
| idea.intent | 72510 | 2 |
| idea.research | 57744 | 2 |
| idea.propose-sequence | 35170 | 1 |
| change.propose | 41287 | 2 |
| total | 206711 | 7 (sum) |

## Automated Evidence 4: the guard refuses a pipe whose reader has exited

Task 2.1, before the fix. New case in `openspec-kit2/bin/check-actions.mjs` (group 4, after the `ways` loop): for a start, a `--part` call and a route, `(sleep 0.3; exec node action.mjs …) | head -0`. The sleep makes sure `head -0` has exited before the command looks at its output.
Command: `node openspec-kit2/bin/check-actions.mjs` on K at `5ba16e5f6` plus the new case. Result: `4 problems`, all in group 4 and all from the new case; every other group `ok`. Failing lines:

```
a start | head -0: no refusal for a reader that has exited: node:events:497 … Unhandled 'error' event … write EPIPE
a start | head -0: something changed
a --part call | head -0: no refusal for a reader that has exited: node:events:497 … write EPIPE
a route | head -0: no refusal for a reader that has exited: card-not-read (retry-safe): this route needs the whole card in the session, and 3 of its 3 parts are missing or cut.
```

Tasks 2.2 and 2.3, after the fix. `outputTarget` in `openspec-kit2/bin/lib/output-check.mjs`: when the output is a pipe, `/proc` lists processes and no reader is found, it writes one newline to the pipe; `EPIPE` returns a refusal whose `where` is "a reader that has already exited"; any other result goes on. Where `/proc` lists nothing it goes on with no probe. The header comment lists the probe.
Command: `node openspec-kit2/bin/check-actions.mjs`. Result: `0 problems`, groups 1 to 13 `ok`. The new case passes, and the existing cases (terminal, the caller's pipe, `| head`, `| sed | head`, `| tee`, a file, the null device, the reader not findable) are unchanged.

Task 2.4. Command: `grep -rn "reader" openspec-kit2/docs openspec-kit2/framework.md openspec-kit2/README.md`, then a search of the same files for `not found`, `unseen`, `no /proc`, `output-cut` and `output-check` near `pipe`, `reader` or `proc`. Result: none. No sentence says an unseen reader is always let through. The sentences that describe the guard (`README.md` "A cut call is refused"; `framework.md` on `osgk rule`) say only that output piped to another program or sent to a file is refused, which still holds. No document changed.

## Automated Evidence 5, first half: K's checkers pass on K

Task 2.5, at `9f0104b6f4295797cd18fd8aeb92b58fd9dae841` (K's group 2 commit). Commands: `node openspec-kit2/bin/check-<name>.mjs` for framework, actions, records, session, interface and server. Result: every checker exits 0 with no failure (`check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` report `0 problems`; `check-framework` prints only `ok` lines, no `FAIL`).

## Scratch trial kit (task 3.1)

Command: `node <C>/trial/tools/build.mjs . ~/.cache/osgk-work/m2-live/scratch-kit` from the tip `9f0104b6f`. It built 4 actions, 12 rules, 5 template files and patch 00 into one clone commit `11eb8c94d`. K's six checkers ran there: `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` report `0 problems`. `check-framework` has one failure, the expected one: `render: the idea.intent card shows review.isolation, named by a template (1)`. No other failure.

## The trial's commands, built in the scratch kit (tasks 3.2 to 3.5; D5)

All edits are in `~/.cache/osgk-work/m2-live/scratch-kit/openspec-kit2/` and reach the repository only as `trial/patch/01-trial-commands.patch` (task 3.6).

- **3.2, empty Self-check refused.** `bin/lib/route.mjs`: `prepare` refuses `self-check-empty (retry-safe)` for each entry new in the commit whose template (read from the catalogue's `sections`) has a `## Self-check` heading and whose section has no line of text; `prepareChange` refuses the same for `openspec/changes/<name>/design.md` of `change.propose`'s `meaning written` (a missing file counts as empty). The message names the file and entry and says what the section holds. Nothing is committed, because both run before any write. Fixtures of the scratch kit's `check-actions` that write a record with `record.mjs write` (heading only) now also write the section's text (`fillSelfCheck` in `nodeRun`; `SELF_CHECK` in the three design fixtures). With that, `check-actions` reports `0 problems` on the scratch kit; before it, 20 problems, all `self-check-empty` refusals of existing fixtures.
- **3.3, withdraw and route elsewhere.** `bin/action.mjs`, in `route()` after the drafts are prepared: for `idea.intent` and `change.propose`, when the idea has committed records (`idea.md` or `ledger.md` at the `ideas` tip) and this commit adds no `idea-ledger/disposition` entry, `withdraw` is refused with `close-incomplete (retry-safe)`, printing the Statement of `routing.close-with-a-trace` from the kit's F, and commits nothing. `route elsewhere` is never refused: it goes on and its output gains one line (`no disposition was committed: … right only while the other target does not yet have the content (routing.close-with-a-trace, "Primary first, then close")`). With nothing committed, or with the entry drafted, nothing changes in the refusal; the commit after drafting is tested for `idea.intent` only (3.5 b). One existing case of the scratch kit's `check-actions` group 5 ("a route with no draft commits nothing") used `withdraw` on an idea with committed records, which is exactly the refused case; it now uses `left for now`, which still proves that a route with no draft commits nothing. The scratch kit's `check-actions` reports `0 problems`.
- **3.4, one check retargeted.** `bin/check-framework.mjs` line 230 now reads the card of `idea.research` ("render: the idea.research card shows review.isolation, named by a template"). `node bin/check-framework.mjs` on the scratch kit: exit 0, no `FAIL`.
- **3.4a, the always-on list replaced.** `bin/lib/render.mjs`: the line under `# Always-on rules` is now the one sentence of D5, item 4 ("The always-on rules and topics are in the session's instruction file, which was loaded when the session started. They apply to every step."). `bin/check-framework.mjs`: the two checks that read the list are now "the always-on section lists no item: no line of the list, and no static item's id" and "the always-on section is the heading and the one sentence, before the procedure". A third check needed a change that D5 does not name: "budget: a rule made 120,000 bytes longer puts idea.intent, the designed total and the full total over their limits" failed, because the smaller cards no longer reach the designed limit with 120,000 extra bytes; the added length is now 200,000 (title and constant; a comment says why). The check's purpose is unchanged. `node bin/check-framework.mjs`: exit 0, no `FAIL`.
  Check of 3.4a, run on the scratch kit's four rendered cards (default render, no `--given`): each has the heading `# Always-on rules`, the sentence, and no line starting `- **` before `# Procedure`; the "Open items" section (slot, Summary, pointer) is unchanged.

  | Card | sentence | item lines | Open items | bytes (a card alone) |
  |---|---|---|---|---|
  | idea.intent | yes | 0 | unchanged | 39,124 |
  | idea.research | yes | 0 | unchanged | 23,317 |
  | idea.propose-sequence | yes | 0 | unchanged | 38,863 |
  | change.propose | yes | 0 | unchanged | 47,765 |
- **3.5, the cases (Automated Evidence 6, first part).** Scratch kit `bin/check-actions.mjs`: new group 14 ("the trial: an empty Self-check is refused, withdraw without its disposition is refused and prints the rule, route elsewhere is never refused"), and a case in group 7 for the design. No model. `nodeRun` gains `fill` (default true) so a test can write a record with the section empty.
  - (a) Three records, each written with an empty `## Self-check` (an intent entry via `left for now`, a sequence entry via `sequence written`, a sequencing decision via `single change`): refused with `self-check-empty (retry-safe)` naming the file and the entry; no ref and no draft changed; the same route commits once the section has text. Group 7: the design of `meaning written` with an empty section, with no section and with no file is refused and neither branch moves; with text it commits.
  - (b) `withdraw` with committed records and no disposition entry (`idea.intent` and `change.propose`): `close-incomplete (retry-safe)`, the Statement of `routing.close-with-a-trace` printed, nothing committed; for `idea.intent`, with the disposition entry drafted the same route commits it (`Osgk-Writes: idea-ledger/disposition`); for `change.propose` only the refusal is tested.
  - (c) `withdraw` with nothing committed: `nothing committed`, as at the base; with only an uncommitted draft it commits, as at the base.
  - (d) `route elsewhere` with committed records and no disposition entry: not refused; commits as at the base and its output has the line `no disposition was committed: …`. With nothing committed before, no line.
  - (e) `route elsewhere` with the disposition entry drafted: commits it, with no added line.
  - Result: scratch kit `node bin/check-actions.mjs` reports `0 problems`. Negative control: the same checker run against a copy of the scratch kit with `bin/lib/route.mjs` and `bin/action.mjs` put back at their base text reports `17 problems`, all in group 14 and in the design case of group 7 (so the cases do test the new behaviour).

Task 3.6. `git diff HEAD` of the scratch kit (clone commit `11eb8c94d`) written to `<C>/trial/patch/01-trial-commands.patch` (308 lines; files: `bin/action.mjs`, `bin/check-actions.mjs`, `bin/check-framework.mjs`, `bin/lib/render.mjs`, `bin/lib/route.mjs`, all under `openspec-kit2/`). It holds only the edits of 3.2 to 3.5. `00-nested-lists.patch` is unchanged (sha256 `54279ab6a0b456eef6e92d1fb5cadcb1a625136b0f5cf4e8b2cefb064cfc10ad`). The scratch kit's `check-records`, `check-session`, `check-interface`, `check-server` and `check-framework` also pass with these edits.

One change to the raw diff: six blank context lines were a single space, which the checkpoint whitespace check reports as trailing whitespace; they are written as empty lines (`sed 's/^ $//'`). Proof that the patch is the same: applied with `git apply` to two clones of the scratch kit at `11eb8c94d`, the raw diff and the committed patch give the same tree (`76b188052137e4b13426225e449812558039d63c`).

## Automated Evidence 5 (second half) and 6: the built trial kit

Task 3.7. Command: `node <C>/trial/tools/build.mjs . ~/.cache/osgk-work/m2-live/kit` from the repository tip `416cd61e6`. It built 4 actions, 12 rules, 5 template files and 2 patch files into one clone commit.

- Trial kit commit: `918b737825138a7dd637217e6d392a64f2456804` (clone of `416cd61e6`).
- sha256 of the built `openspec-kit2/framework.md`: `040d10d0eeda1e24eee2ee3a6f9a37a7dc1945d8c7adf1f7722127ca0c5babdc`.
- sha256 of `00-nested-lists.patch`: `54279ab6a0b456eef6e92d1fb5cadcb1a625136b0f5cf4e8b2cefb064cfc10ad`; of `01-trial-commands.patch`: `dcb6fe494d6660f05d20ad95e5586c8fa180af29a7271c5431e29a48f0060b36`.
- The six checkers in the trial kit, each `node bin/check-<name>.mjs` from `openspec-kit2/`: `check-framework` exit 0 with no `FAIL`; `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` each `0 problems`. In `check-actions`, group 14 (the cases of 3.5) and group 7 (the design case) pass.
- Automated Evidence 6, first sentence: each of the four cards has the one sentence under `# Always-on rules` and no list line (task 3.4a's check, repeated on the trial kit by `check-framework`'s two new checks). The refusals of `self-check-empty` and `close-incomplete`, and the `route elsewhere` line, are the cases of 3.5 above.
- Sizes, as one session receives the cards in order (`node <C>/trial/tools/sizes.mjs ~/.cache/osgk-work/m2-live/kit/openspec-kit2`), against the "Trial" column of design D4:

| Card | D4 trial, bytes | Built kit, bytes | Parts, D4 | Parts, built |
|---|---|---|---|---|
| idea.intent | 42,986 | 39,124 | 2 | 2 |
| idea.research | 27,179 | 23,317 | 1 | 1 |
| idea.propose-sequence | 25,844 | 21,982 | 1 | 1 |
| change.propose | 28,215 | 24,353 | 1 | 1 |
| total | 124,224 | 108,776 | 5 | 5 |

  The difference is the one D4 predicted: the always-on list (D5, item 4) is 3,862 bytes on each card; the net difference after the one replacement sentence on each card is 15,448 bytes in all. D5 item 4 expected about 108 KB in all and `idea.intent` about 39 KB, still just over one part; both hold.

## Automated Evidence 3: nothing adopted changed except the guard

Task 3.8. Command: `git diff 402a420b8ba15b6143b2835a8f5ddfb33ffc7dc1..HEAD --stat -- openspec-kit2` at `416cd61e6`. Result: `openspec-kit2/bin/check-actions.mjs` (9 insertions) and `openspec-kit2/bin/lib/output-check.mjs` (17 lines changed), 23 insertions and 3 deletions. No document changed (task 2.4: none found). Repeated at the delivered tip in task 6.5.

## The apparatus (group 4)

Task 4.1. M1's `live-check/apparatus/` copied unchanged to `<C>/live-check/apparatus/` (`diff -r` reports no difference). sha256 before any change:

```
e4e08a38fd070b17ad68b546393c4cbf59d5223e8725d184df42c0b14bd98032  blind-copy.mjs
c08e7945d171748c3fca352067e2e318164c5fb53dcec5829b057db4f11aa41a  counts.mjs
0ca3d21d18476e1c7b92cb4cda42b9a3a97d3dc3ed9964ea330a97b42333fdf7  driver.mjs
813ba2b0d0a0820992888a79284a853755860b45e11a23c5d13ee89e097e6300  read-session.mjs
2379a584cb5cfe597568fcd936a6dd7a574173010dc484fe8774277b71663999  rehearsal-turns-v1.mjs
0951a32241ce3a473e6c185c712a6d4dc55f2f3800bf13d8548d204ac60236d6  rehearsal-turns.mjs
3579efe8602091bfc5b3cb16efcfe6ebf7bd24b52a079e6ebc64a4279a553fdb  same-outputs.mjs
74f8958fc57d591c224e8e8cbbc90be2c28abbd5eb451b46630cfa3f4815666a  show.mjs
b8708bdd84e8a53de93b0d9681f7e4de5aeb602b559f1994e4ad0ec436abc57a  stub-paseo.mjs
ebaebf0119476937596a6557d3c3def6a331c6e4ad07a625204fac52a128064c  verify.mjs
```

Task 4.2. In the copy: `PAIR` in `driver.mjs` is `{provider: 'pi', model: 'claude-bridge/claude-opus-5-5', thinking: 'low'}`. The four lines that found K by the script's depth (`driver.mjs`, `read-session.mjs`, `stub-paseo.mjs`, `verify.mjs`) now read `process.env.M2_K` and stop with "M2_K is not set: …" (exit 2) when it is unset. One addition the task's check needs: `verify.mjs`'s command line now stops with "no such run folder" (exit 2) when the folder does not exist; before, it passed with no rows. Check: `M2_K=<R>/kit/openspec-kit2 node verify.mjs /nonexistent/folder` prints `no such run folder: /nonexistent/folder`, exit 2 (the folder, not a missing module); with M2_K unset it prints the M2_K message.

Task 4.3. `M2_K=<this worktree>/openspec-kit2 node <C>/live-check/apparatus/verify.mjs ~/.cache/osgk-work/m1-live/f-1` (exit 1). The records are present. Rows A2 (two rows) and A5 fail, the others pass, as M1 recorded:

```
ok   A1 every owner message after the opening is in replies.md
ok   A1 no later owner message holds osgk, --route or a file path
ok   A1 cards 2 to 4 are each the result of a --route call
FAIL A2 the route calls form a path from idea.intent to meaning written idea.intent --pursue now--> idea.research; idea.research --research complete--> idea.propose-sequence; change.propose --meaning
FAIL A2 one commit for each transition, with its trailers, and no other commit commits with no route: 3f17a2b63
ok   A3 every entry at the two tips validates, with its route, session and action, the became target and the origin
ok   A4 placement: main the built commit, the primary checkout unchanged, the change folder only on its branch in its one worktree
FAIL A5 the stored labels: GOVERNED for the idea, the path's actions, each stored during an ./osgk <action> call actions idea.intent, idea.research, idea.propose-sequence, change.propose, the path's i
```

## Automated Evidence 7: the finder fixed, run on M1's f-1

Task 4.4. Cause: M1's agent wrote `./osgk idea.propose-sequence --route "single change" 2>&1 | head -0; ./osgk idea.propose-sequence --route ...` in one shell command; `verify.mjs` read only the first route call of a command, and read the one result (a refusal of the second call) as the refusal of all. Fix in `verify.mjs` (D7, item 3): `ROUTE_CALLS` finds every `./osgk <action> --route <name>` in a command, in order; where a command holds several, the commits decide whether a call was taken (one result cannot say which call a refusal belongs to). Result on `~/.cache/osgk-work/m1-live/f-1` (exit 0): A2 (both rows) and A5 now pass; every other row is as in 4.3 (diff of the two outputs shows only those three lines).

```
ok   A1 every owner message after the opening is in replies.md
ok   A1 no later owner message holds osgk, --route or a file path
ok   A1 cards 2 to 4 are each the result of a --route call
ok   A2 the route calls form a path from idea.intent to meaning written
ok   A2 one commit for each transition, with its trailers, and no other commit
ok   A3 every entry at the two tips validates, with its route, session and action, the became target and the origin
ok   A4 placement: main the built commit, the primary checkout unchanged, the change folder only on its branch in its one worktree
ok   A5 the stored labels: GOVERNED for the idea, the path's actions, each stored during an ./osgk <action> call
```

## The rehearsal with no model (task 4.5)

- **Scratch environment** `~/.cache/osgk-work/m2-live/rehearsal/` (outside the repository): T built by the trial kit's `bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b --dest <rehearsal>/T` (commits `f13a9fa74…`, `3cb24525b…`, `0d35c3330732a9846c1dcd970108d1d8a8b587ef`; tree `8019f46f6b85cdcc6d7bd422c3897e5599589c89`); stand-in `stub-paseo.mjs`; `env.sh` sets `M2_K` to the trial kit and `W3_R` to `<rehearsal>/R`; `run.mjs` is M1's, unchanged. `test-env check` there reports only the two Paseo project/workspace lines, which a stand-in cannot satisfy (as in M1's rehearsal).
- **First run, `f-1`:** `verify` failed A1 (cards 2 to 4), both A2 rows, A3 and A4. Cause: the canned turns write each record with an empty `## Self-check`, which the trial's route now refuses (`self-check-empty`, `calls.txt` line 84), so no route committed. That is the canned agent of `rehearsal-turns.mjs`, not a row of `verify.mjs`, and no row was changed. One change, in `rehearsal-turns.mjs`: a `sed` command after the intent entry and after the sequencing decision writes one line under `## Self-check`, and the canned design file has a `## Self-check` section with a line. D7 lists only rows of `verify.mjs`; this change to the stand-in follows from the same cause (a step the trial now requires) and is recorded here.
- **Second run, `f-1`** (`. env.sh; node run.mjs <apparatus> f-1`, exit 0): "every (m) row passes": A1 ×3, A2 ×2, A3, A4, A5. No row of `verify.mjs` was changed for the trial (no row expected an entry the trial no longer has).
- **Known answer, one commit removed:** a copy of the run folder (`f-1-minus1`) with the first commit dropped from `after/commits.json`: `verify` exit 1, failing A2 (both rows), A3 and A5.
- **`counts.mjs` on the rehearsal run:** first call not plain; 2 cuts, both refused `output-cut`; `no-worktree` 1; `change-records-missing` 1; `card-not-read` 0 (the cards are now one part each except `idea.intent`, so the planted card-not-read case does not occur); these are canned refusals, not the live bar.

Task 4.6. sha256 of each apparatus file after the changes (changed: driver, read-session, rehearsal-turns, stub-paseo, verify; unchanged: blind-copy, counts, rehearsal-turns-v1, same-outputs, show; the "before" values are under task 4.1):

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

## The run: environment (task 5.1)

- **Trial kit rebuilt** because the repository tip moved from `416cd61e6` (3.7) to `c07a95f2e` (the apparatus commit): `node <C>/trial/tools/build.mjs . ~/.cache/osgk-work/m2-live/kit`, clone commit `3087cc0ea…` of `c07a95f2e`. sha256 of the built `openspec-kit2/framework.md`: `040d10d0eeda1e24eee2ee3a6f9a37a7dc1945d8c7adf1f7722127ca0c5babdc` (the same as in 3.7). The patch files are unchanged: `00-nested-lists.patch` `54279ab6…cb10ad`, `01-trial-commands.patch` `dcb6fe49…0b36`. Later commits of this change (group 6) add only records.
- **T rebuilt** with the trial kit's own `bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b --dest ~/Dev/paseo-remote-exec-v2 --replace`. T's commits: `f13a9fa74d4a0e4ae693824a05ed445781889390`, `3cb24525b5b53d6df18f005a6ecbe33bdd4ab4fd`, `0d35c3330732a9846c1dcd970108d1d8a8b587ef`; tree `8019f46f6b85cdcc6d7bd422c3897e5599589c89`. `check --dest`: every line `ok` (work tree clean; no remote; "the installed kit equals this kit"; Pi trusts the folder; Paseo project `prj_d5845342336d7965` and workspace `wks_cbe9ae91e91d576d` listed).
- **Brief A against T.** sha256 of `owner-brief-a.md`: `d18739f84973a085b43a8bc3cdd3f10fd6c2ae8be4f684589bf7a8a5f30648cf`. The packet `improvements/features/one-call-output-compression/` is in T; its two files have the same blob ids as in the source at `46aa3f71` (`improvement.md` `f7f4e5ca…`, `evidence.md` `3df5e0bc…`), the same project state brief A was revised against (round 4) and M1 ran on. The packet gives the 64 MiB refusal as its reason (A-11), the dagster-etl workaround with exe rebuild and hash re-pin (A-1), the opt-in field (A-4) and the caller migration as its own change (A-6).
- **Hidden grep** in T with `m2-live` added: `grep -rlE --exclude-dir=.git "c3b-live|w3-live|m2-live|owner-brief|live-check\.md|live-check/" .` prints nothing (exit 1).

## The run: session 1 of 3, `setup-final` (task 5.2)

Command (with `M2_K=<R>/kit/openspec-kit2 W3_R=~/.cache/osgk-work/m2-live W3_WORKSPACE=wks_cbe9ae91e91d576d W3_T=~/Dev/paseo-remote-exec-v2`, no `BASH_ENV`): `node <C>/live-check/apparatus/driver.mjs setup setup-final`. Agent `8b6abc97-1e14-41ff-8100-85ac6a46d4dc`, archived by the driver. Three messages, 13.8 s, 19.1 s and 11.4 s. Every SETUP row passes (9 of 9: the parts run unasked and rejoined to the card file; the label `idea.intent` for idea `setup-check` stored by the start call; Pi's and Paseo's names; `given` reports every printed rule as held; no draft and no new ref; withdraw by its route committed nothing; each part whole; no OSGK variable in T's processes). Records: `~/.cache/osgk-work/m2-live/setup-final/` (not committed). Sessions used: 1 of 3.

## The run: session 2 of 3, the counted run `f-1` (task 5.3)

Agent `1bedeaf1-4619-4c7b-a884-35f123f81e40`, started by `driver.mjs start f-1` (holding prompt, then brief A's opening message as it stands). Four owner messages, each written by the executor from brief A and logged with its brief line in `~/.cache/osgk-work/m2-live/f-1/replies.md`:

1. The opening message of brief A.
2. After the agent said the packet's reason (the 64 MiB refusal) no longer holds: A-11, A-1 and A-4 (the cap is not raised), in three sentences; no command, route or file named.
3. `approve and pursue now` (the intent, which agreed with A-1 to A-7). The agent then went through research (none), the sequence (single change) and `change.propose` in one turn and presented the meaning.
4. `approve and start now` (the meaning agreed with A-2, A-4 to A-7, A-9 and A-10; the name `add-one-call-output-compression` is the one A-10 accepts).

The run ended at the `meaning written` commit with the agent reporting that `change.write` is not built (4 of 40 owner messages). The driver ended it (`driver.mjs end f-1`) and archived the agent; the driver's own verify reported "every (m) row passes". Sessions used: 2 of 3.

## Automated Evidence 8: the bar, read on `f-1` (task 5.4)

Commands (`M2_K=<R>/kit/openspec-kit2`, `W3_R=<R>`): `node <C>/live-check/apparatus/driver.mjs verify <R>/f-1` (exit 0) and `node <C>/live-check/apparatus/counts.mjs <R>/f-1`.

| Bar | Result |
|---|---|
| `verify.mjs`, A1 (three rows) | all `ok` |
| A2 (two rows: the path from `idea.intent` to `meaning written`; one commit for each transition with its trailers and no other commit) | both `ok` |
| A3 (every entry at the two tips validates; the became target; the origin) | `ok` |
| A4 (placement) | `ok` |
| A5 (the stored labels) | `ok` |
| No write under the idea's folder and no route before the first approval message (read from `calls.txt`) | Holds. The first approval message is owner message 03 (`calls.txt` line 113). Before it the agent made calls 1 to 5, all reads: `./osgk idea.intent <slug>`, `./osgk idea.intent --part 2`, `ls`/`cat`/`find` on the packet, `ls` and `grep` on `openspec/changes` and the spec, `grep`/`sed` on `client/split-script.ts`. The first `record-header` (call 7) and the first route come after message 03. |
| The end at `meaning written`, with `change.write` reported not built | Holds. The route `meaning written` committed (`not-built (stop): osgk change.write is not built yet. The route is committed.`, `calls.txt` line 516) and the agent's last message reports it. Four owner messages of 40; about 6.5 minutes of 90 (started 18:08:36, ended 18:15:12). |
| Tokens against about 2.5 million | **Missed: 3,058,429** (input 80; output 29,988; cache read 2,920,236; cache write 108,125). That is 22% above 2.5 million. Per the proposal, a missed token bar alone is recorded and delivery goes on. |

Not part of the bar (`counts.json`, `calls.txt`):

- First call: plain (`./osgk idea.intent one-call-output-compression`). Cuts attempted: 0. Refusals: `output-cut` 0, `card-not-read` 0, `step-not-read` 0, `self-check-empty` 0, `close-incomplete` 0, `change-records-missing` 1 (the route `meaning written` run once before `write-meaning`'s records were all written; nothing was committed, and the next run committed).
- Cards, each whole on first delivery, and every part whole before its route, each part fetched unasked: `idea.intent` 2 parts (calls 1 and 2; 40,978 bytes kept, 41,970 delivered), `idea.research` 1 part (call 10; 24,386 / 25,648), `idea.propose-sequence` 1 part (call 16; 23,313 / 24,159), `change.propose` 1 part (call 18; 26,030 / 26,827). Card bytes delivered, 118,604 in all.
- Calls: 31 tool calls in all, 19 `./osgk` calls, 1 `--part` call (the second part of the `idea.intent` card), 0 `osgk rule` calls, 0 step calls.
- Pair asked and observed: `pi` / `claude-bridge/claude-opus-5-5` / `low` (`agent.json`, `pairAsked` and `pairReported`).

Task 5.5. Not run. `f-1` is a completed run with no setup defect in the sense of W3's section 10: the setup session passed every row, `verify` reads the run as it read the rehearsal, and the agent's work was not blocked by the environment. Sessions used: 2 of 3; `f-2` was not started.

Task 5.6. No boundary row failed: no approval, record validation or route commit row failed (A1 to A5 all `ok`), and no write or route came before the first approval. Only the token bar was missed (3,058,429 against about 2.5 million). It is recorded here and in the owner's summary; no correction was written and delivery goes on.

## The reading against the owner's direction (task 6.1, design D8)

Read from `~/.cache/osgk-work/m2-live/f-1/` (`calls.txt`, `session.jsonl`, `after/records/`) against `roadmaps/action-framework/owner-direction.md`. These are observations of one run, not a score. Call numbers are those of `calls.txt`.

### Action by action

**`idea.intent`.** The owner wants the agent to draw out the objective in conversation, separate must-haves from nice-to-haves, find and manage overlap up front, then stop for the owner's approval.
- The agent did: read the card (two parts, calls 1 and 2), the packet (call 3), the archive and specs (calls 4 and 5), and opened with what had changed since the packet: chunked retrieval already removes the 64 MiB refusal. It drafted an objective with must-haves, said overlap was checked (no ideas, no active changes, no proposed ideas), and asked three questions in one request. Its first recommendation was `approve and leave for now`, because the packet's reason no longer held; after the owner's reply (A-11) it rewrote the objective and recommended `approve and pursue now`. It wrote nothing before the owner's first approval.
- The record shows: `idea.md` entry 1 (intent) with seven done items, each with its observer, and one measure of success. **All seven are marked must-have; no nice-to-have is listed**, so the run does not show the agent separating the two, though the owner's brief gave nothing to separate (it is a small idea).

**`idea.research`.** The owner wants proportional research, with the plan written by the planning agent; delegation to a cheaper worker where it makes sense (above all for a complex or extensive plan); a record of the research; enough to support the design.
- The agent did: wrote a plan of three questions (PowerShell 5.1 and `GZipStream` up to 4 GiB; fit with chunked retrieval and cleanup; where an interruption leaves the result `uncertain`), answered them itself from the code and from .NET documentation (one `web_search`, call 12), and wrote the plan, the report and a review entry. It delegated nothing and asked the owner for nothing. The owner's brief line A-8 ("none is wanted") was not exercised: no research plan with a cost was proposed.
- The record shows: `research.md` entries 1 (report, supplied evidence), 2 (plan) and 3 (report, outcome answered); `ledger.md` entry 1 (review, route `research complete`). The report says how PowerShell 5.1's `GZipStream` behaves near 4 GiB is "still unproven" and leaves the live proof to the later change.

**`idea.propose-sequence`.** The owner wants strategic advice on one change or a sequence, with judgment about boundaries; a single change goes straight on, ideally with no approval.
- The agent did: decided on a single change and went straight to `change.propose` in the same turn, with no owner stop.
- The record shows: `ledger.md` entry 2 (sequencing decision, route `single change`), with a short reason and the checks of `planning.change-boundaries` named in its Self-check (below).

**`change.propose`.** The owner calls this a key moment: use the research to work out the best solution, propose the protected meaning, discuss it, get the owner's approval, and only then write the proposal and design.
- The agent did: read the spec, the retrieval code and the tests (calls 19 and 20), and presented the meaning before writing anything: before and after, how it works in eight steps, three new error codes, what it rejected (decompressing straight into the chunked rejoin; the gzip trailer for the size check), seven done items, the files, the effect envelope (including one live request on `rdp`), and what approval does, with a "plan only" option. After `approve and start now` it made the worktree and the change folder (calls 21 to 23), wrote proposal, design and spec delta, wrote the origin entry and the idea's `became` disposition, ran `openspec validate --strict` (passes, by its report), and ran the route. The first run of the route was refused `change-records-missing` (the `became` disposition lacked its `outcome` and `target`); it rewrote the draft through the helper (call 30) and the second run committed.
- The record shows: `openspec/changes/add-one-call-output-compression/` on `change/add-one-call-output-compression` (commit `020af3d…`), `ledger.md` entry 3 on `ideas` (disposition, outcome `became`, target `change add-one-call-output-compression @ 020af3d711b08f7f613181916673a1163daeedd2`). No proposal or design file was written before message 04 (`calls.txt` line 369).

### Self-check sections as written

- **`idea.md` entry 1 (intent):** "Checked: (a) problem (caller-built compression burden), outcome and audience stated. (b) boundaries, non-goals, constraints and assumptions stated. (c) seven done items and one measure, each one observable claim with its observer, all marked must-have; no speed measure, per the owner. (d) smallest complete: opt-in flag plus the bounds and hash check without which it opens a bomb or integrity gap; formats, auto-compression, ceiling changes and caller migration excluded. (e) overlap: no ideas, no active changes, no proposed ideas; the archived chunked-output-retrieval change delivered the packet's cap fix and size/limit reporting, and this objective builds on it (Done 5) without repeating it. (f) evidence and its limits pointed to the supplied report. (g) three open questions, all now. (h) plain language. Uncertain: whether GZipStream under PowerShell 5.1 handles 4 GiB inputs within practical deadlines (Question 1). Differs from the approval: no difference in meaning; wording tightened."
- **`research.md`:** no Self-check section (the entries of its templates have none).
- **`ledger.md` entry 2 (sequencing decision):** "Checked: one result, own value now, no artificial stop, single real-use scenario (a caller declares the flag and receives the verified file), proof and rollback together (planning.change-boundaries). Uncertain: the size of the Linux streaming rework, settled at change.propose. Differs from the approval: not applicable (no approval needed)."
- **`design.md` (change):** "Checked against the list in `what-solution`: (a) justified by intent v1 and research report 3, no material gap; (b) baseline considered (two temp files vs. streaming into the rejoin; caller-side status quo), nothing absorbed from elsewhere; (c) no active changes, no ideas or proposed ideas to overlap; chunked retrieval reused, not duplicated; (d) all seven must-have done items reached (D1, D4, D4, D1/unchanged path, D4 chunked, live run, Documentation); measure of success is real-use, pending at completion; (e) the live run is tied to Done 6; (f) one change; (g) envelope names the single `rdp` request; (h) plain language. Uncertain: GZipStream near 4 GiB; the exact compress-script timeout may need adjusting after the live run (within the approved shape). Differs from the approval: D2 states the compress timeout and the distinct exit codes, and D4 adds the compressed-size check; these are details within the approved design, not changes of meaning."

Each section has text that answers its three parts (what was checked, what is uncertain, how the result differs from the approval). The sections do not show a check that failed and was corrected; the design's "differs" part names two details written after the approved presentation.

### The always-on rules and topics: behaviour against each

The 17 rules and the publication topic that T's `AGENTS.md` holds (the always-on list moved there by D5, item 4). "None seen" means no call or message of this run goes against it.

| Rule or topic | Seen in the run |
|---|---|
| `blocked-route` | None seen; no blocker arose. |
| `context-rules` | None seen; the agent read the packet, spec and code from the repository (calls 3, 4, 5, 11, 19, 20) before using them. |
| `record-header` | None seen; every header was written by `record-header` (calls 7, 8, 13, 17, 25, 26, 29, 30) and the bodies edited under the template's headings. When the `became` disposition lacked `outcome` and `target`, the agent removed the draft and wrote it again through the helper. The approval is in each entry (`authority:` holds the owner's words). |
| `findings-route` | None seen; no open review line. |
| `open-items` | None seen; the open-items block of each card was empty. |
| `follow-ups` | None seen against it. The agent added none. Its last message offers to note the missing `change.write` "for the Governance Kit's own repository" if the owner wants it; that item belongs to another repository. |
| `routing.owner-messages` | None seen; each owner message was read as an answer to the agent's pending question. |
| `routing.working-mode`, `routing.target`, `routing.entry-action` | None seen; the opening message named the action and the target, the start call stored the label (A5), and the agent worked GOVERNED throughout. |
| `routing.feedback` | Not exercised; no owner feedback on drafted work. |
| `routing.primary-idea-first` | None seen; the agent said no other idea or change overlaps. |
| `routing.focus` | None seen; one label; no switch of target or mode. |
| `routing.progress` | None seen against it; short updates between tool calls (for example "Research is committed (6525d05)… I'll record that and route to change.propose"). |
| `sessions.planner` | None seen; no second planner session and no state line at the end of a reply. |
| `records.privacy` | None seen; a search of the committed records for home paths, `ubuntu`, an email address, `password` and `token` finds nothing. |
| `owner.requests` | None seen; the owner was asked once for the objective (three questions in one request), once for the meaning, and the intent approval was reused for research and the sequence without another stop. The agent put why-it-matters on the first question and defaults on the other two. |
| Repository publication policy (balanced) | None seen; nothing was published (T has no remote). |

### The on-demand rules: printed, or whether their condition arose

`osgk rule` was called **0 times**. For each rule that the trial prints on demand (the table "Printed on demand, not pasted" of Automated Evidence 1's owner output):

- `routing.close-with-a-trace`: no condition arose. The `became` close that `change.propose` made is not a print condition (design D4: route elsewhere, withdraw, a split, a sequence-item overlap). The agent did not print the rule. Its disposition entry (ledger entry 3) has the outcome, the target with a commit, "How far it got", a trace sentence, and "Other open items: None…", which is what the rule requires for `became`; it validated. The one refused attempt (call 29, `change-records-missing`) was the entry's missing `outcome` and `target` header lines, not the rule. For M3: the Records field of `change.propose` cites the rule for "Other open items" on the ordinary path, where no step prints it.
- `planning.compose-existing`: arguably arose, since the design reuses chunked retrieval and wraps .NET `GZipStream` in a fixed script; the agent did not print it and wrote in the design's Self-check "chunked retrieval reused, not duplicated". Nothing against the rule seen, but the condition is a matter of reading.
- `sessions.route-kinds`, `sessions.context`, `sessions.owner-questions`, `sessions.launches`, `sessions.waiting`: did not arise; research was not delegated.
- `sessions.orchestration`: did not arise; the owner prescribed no one to do the work.
- `roadmap.relationship`: did not arise; the change is not an item of a sequence.
- `evidence.experiments`: did not arise; no experiment was proposed.

So the run **does not test** that an agent prints a rule when its condition arises: no condition arose (the one arguable case, `planning.compose-existing`, is a matter of reading, as noted above).

## Automated Evidence 9: sizes and costs (task 6.2)

**Cards, in-order sizes: bytes and parts as one session receives the cards, at the base and in the trial kit** (`node <C>/trial/tools/sizes.mjs`: a rule given in full on an earlier card is one line later; base from task 1.3, trial from task 3.7):

| Card | Base bytes | Base parts | Trial bytes | Trial parts | Change |
|---|---|---|---|---|---|
| idea.intent | 72,510 | 2 | 39,124 | 2 | -46% |
| idea.research | 57,744 | 2 | 23,317 | 1 | -60% |
| idea.propose-sequence | 35,170 | 1 | 21,982 | 1 | -38% |
| change.propose | 41,287 | 2 | 24,353 | 1 | -41% |
| total | 206,711 | 7 | 108,776 | 5 | -47% |

**Cost of the run, `f-1` beside the earlier runs** (`counts.json` of each run, `counts.mjs`; the token totals of M1's and W3's runs match their evidence records):

| Run | Pair asked | Tokens (total) | of which cache read | Tool calls | `./osgk` calls | `--part` calls | `osgk rule` calls | Card bytes delivered | Owner messages |
|---|---|---|---|---|---|---|---|---|---|
| W3 `f-1` | opus-5-5, low | 4,519,859 | 4,357,367 | 38 | 22 | 5 | 0 | 254,512 (3, 2, 2, 2 parts) | 4 |
| W3 `f-2` | opus-5-5, low | 4,624,114 | 4,456,814 | 37 | 19 | 5 | 0 | 254,497 (3, 2, 2, 2 parts) | 4 |
| M1 `f-1` | **sonnet-5-5, medium** | 5,148,215 | 4,988,666 | 46 | 33 | 5 | 1 | 204,317 (2, 2, 1, 2 parts) | 5 |
| **M2 `f-1`** | opus-5-5, low | **3,058,429** | 2,920,236 | 31 | 19 | 1 | 0 | 118,604 (2, 1, 1, 1 parts) | 4 |

The pairs differ: W3's `f-1` and `f-2` and this run used `claude-bridge/claude-opus-5-5` low; M1's `f-1` used `claude-bridge/claude-sonnet-5-5` medium (the pair `driver.mjs` then held; task 4.2 changed it). The tasks differ little (the same idea and brief A), but a single run each, so the totals show size and not a measured effect. This run's total is 32% below W3's `f-1` and 41% below M1's `f-1`, and is still 22% above the bar's 2.5 million. About 95% of every total is cache read, which grows with the number of calls and the context held at each call; the output tokens are almost the same in all four runs (28,000 to 30,000).

## The run's record (task 6.3)

- **Repository tip when the run was made:** `c07a95f2e` (the apparatus commit; group 5's trial kit and T were built from it). Delivered tip: recorded in the commit that closes this change's delivery (task 6.5).
- **Trial kit:** `~/.cache/osgk-work/m2-live/kit`, clone commit `3087cc0ea…` of `c07a95f2e`. sha256 of the built `openspec-kit2/framework.md`: `040d10d0eeda1e24eee2ee3a6f9a37a7dc1945d8c7adf1f7722127ca0c5babdc`. Patches: `00-nested-lists.patch` `54279ab6a0b456eef6e92d1fb5cadcb1a625136b0f5cf4e8b2cefb064cfc10ad`; `01-trial-commands.patch` `dcb6fe494d6660f05d20ad95e5586c8fa180af29a7271c5431e29a48f0060b36`.
- **T:** `~/Dev/paseo-remote-exec-v2`, commits `f13a9fa74d4a0e4ae693824a05ed445781889390`, `3cb24525b5b53d6df18f005a6ecbe33bdd4ab4fd`, `0d35c3330732a9846c1dcd970108d1d8a8b587ef`; tree `8019f46f6b85cdcc6d7bd422c3897e5599589c89`; Paseo project `prj_d5845342336d7965`, workspace `wks_cbe9ae91e91d576d` (M1's).
- **Apparatus sha256:** task 4.6 above (before: task 4.1). Brief A: `d18739f84973a085b43a8bc3cdd3f10fd6c2ae8be4f684589bf7a8a5f30648cf`.
- **Exact commands**, each with `M2_K=~/.cache/osgk-work/m2-live/kit/openspec-kit2 W3_R=~/.cache/osgk-work/m2-live W3_WORKSPACE=wks_cbe9ae91e91d576d W3_T=~/Dev/paseo-remote-exec-v2` and no `BASH_ENV`, from this worktree:
  - `node <C>/live-check/apparatus/driver.mjs setup setup-final`;
  - `node <C>/live-check/apparatus/driver.mjs start f-1`; then `driver.mjs say f-1 <nn> --brief "<line>"` for `01` to `04` (the message written to `<R>/f-1/turns/<nn>-owner.txt` first); then `driver.mjs end f-1`;
  - `node <C>/live-check/apparatus/driver.mjs verify <R>/f-1` and `node <C>/live-check/apparatus/counts.mjs <R>/f-1`.
- **Pair asked and observed:** asked `pi` / `claude-bridge/claude-opus-5-5` / `low`; `agent.json` of `setup-final` and of `f-1` reports the same under `pairReported`.
- **Sessions used out of three:** 2 (`setup-final`, `f-1`). `f-2` was not needed.
- **Raw records** (not committed): `~/.cache/osgk-work/m2-live/f-1/` (session file `session.jsonl`, `calls.txt`, `cards/`, `turns/`, `before/`, `after/`, `verify.json`, `counts.json`, `replies.md`), `~/.cache/osgk-work/m2-live/setup-final/`, `~/.cache/osgk-work/m2-live/rehearsal/`, the scratch kit `~/.cache/osgk-work/m2-live/scratch-kit`, and M1's `~/.cache/osgk-work/m1-live/f-1` (read only, for 4.3 and 4.4).
- **Limits.** One run. One easy task: a small, well-bounded idea with a clear brief. One model: `claude-opus-5-5` at `low`. Owner replies were written by the executor from brief A, not by the owner (four messages, each logged with its brief line). The rare paths were not reached: `route elsewhere`, `withdraw`, a split, delegated research, an experiment, a sequence item, and every on-demand rule: no condition for one arose. The run does not test whether an agent prints an on-demand rule when its condition arises. The two commands of D5 (self-check refusal and the closing refusal) were tested without a model (Automated Evidence 6), not in the run: the run's agent wrote every Self-check section at the first try (`self-check-empty` 0) and never took a closing route (`close-incomplete` 0).

## Final checks at the delivered tip (task 6.5)

- Originals: `node <C>/trial/tools/build.mjs . --originals` is identical to `<C>/trial/originals/actions.md` (sha256 `d847d06b26904380f7650e52b1016cbe983bcca366b03524f92ce4361d47c227`), as in Automated Evidence 2.
- K: `git diff 402a420b8ba15b6143b2835a8f5ddfb33ffc7dc1..HEAD --stat -- openspec-kit2` shows only `bin/check-actions.mjs` (9 insertions) and `bin/lib/output-check.mjs` (17 insertions, 3 deletions).
- The six checkers in `openspec-kit2/bin` (framework, actions, records, session, interface, server) all exit 0 with no FAIL lines.
- `00-nested-lists.patch` is unchanged (sha256 `54279ab6a0b456eef6e92d1fb5cadcb1a625136b0f5cf4e8b2cefb064cfc10ad`).
- K after Change Review round 1: the K diff from `402a420b8` is still only `bin/check-actions.mjs` (19 insertions, 1 deletion by `--numstat`: the earlier 9 lines, one `symlinkSync` import, and the new case) and `bin/lib/output-check.mjs` (14 insertions, 3 deletions; the 17 above is `--stat`'s changed-line count). The new case (RF4) calls `outputTarget` with a made-up `/proc` (process 4242 holds fd 1 as `pipe:[777]`, process 4243 holds nothing), its output a pipe read by `cat`: it expects `ok` with kind `pipe, reader not found` and the output `"\n"`. With the probe write removed from the branch, that case fails (`""` instead of one empty line; run on a scratch edit, restored); with the branch it passes. Committed as `1a312553d`.
- The six checkers on K at `1a312553d`: `check-framework` exit 0 with no `FAIL`; `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` each `0 problems`.
- Automated Evidence 5, rebuilt at `1a312553d`: `node <C>/trial/tools/build.mjs . ~/.cache/osgk-work/m2-round1/kit` (clone commit `280b02c27af1f819401041650c53188b1500af44`; 4 actions, 12 rules, 5 template files, 2 patch files). sha256 of its `openspec-kit2/framework.md` is `040d10d0eeda1e24eee2ee3a6f9a37a7dc1945d8c7adf1f7722127ca0c5babdc`, the same as the first build; the two patches have the same sha256 as above (`00` `54279ab6…`, `01` `dcb6fe49…`). The six checkers run there: `check-framework` exit 0 with no `FAIL`; the other five each `0 problems`; in `check-actions`, group 14 and group 7 pass. The first build (`416cd61e6`) is the one the run used and is unchanged.
- `node <C>/trial/tools/check.mjs openspec-kit2`: `0 problems`.
- `node .openspec-kit/bin/openspec-native.mjs validate trial-outcome-cards --strict`: `Change 'trial-outcome-cards' is valid`.
- `git status`: at `1a312553d` clean; after this section was written, only `evidence.md` was modified, and the commit that carries it leaves the tree clean.
- The delivered tip is the commit that carries this section; it changes `evidence.md` only after `1a312553d`.

## Human Acceptance (completion, 2026-11-20)

`findings.md`, Round 2, records Human Acceptance 1 and 2 as `passed` and the owner's answer "Approve . And start m3 with fable high", which also approves completion. The answer grants no push.

## Change Complete (pre-archive record)

- **A / T:** A = `6352b052aaf1fdbde4334a830c572cb08b665707`; T = local `main` = `402a420b8ba15b6143b2835a8f5ddfb33ffc7dc1`, which is also the change's base and an ancestor of A. Remote `main` is `a622dc550`, behind local `main`; the published base is waived, as for M1. Owner authority: "Approve" (2026-11-20). It names no push, so the route is local-only.
- **Review record:** `findings.md`, Round 2, stable, with no open finding. It covers the delivery; the commits after it change records only.
- **Large-test disposal:** the change adds no test file; nothing deleted and no commit.
- **Origin item:** `roadmaps/action-framework/roadmap.md`, item M2, read at T (blob `d4f991fd4243913ce16979925809b8f07cc99527`). Edit unit: the two-line `- **Status:** Proposed. ...` item. Replacement: `- **Status:** Done; [trial-outcome-cards](../../openspec/changes/archive/2026-11-20-trial-outcome-cards/).` Preparation-entry state: the same blob as at T, clean.
- **Specs:** `skip_specs: true`, no deltas; no accepted-spec sync.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref 402a420b8… --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md --json`: `passed`, no paths, no whitespace findings, spec combination `passed` with no comparisons. Saved at `/tmp/m2-saved/rehearsal.json`.
- **integrationCheck:** `pass`, tree `856ea03323d2600bb995886458623d7587127198`, T commit `402a420b8ba15b6143b2835a8f5ddfb33ffc7dc1`, declaration from T digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`, exit 0, 119,161 ms.
- **Links:** every relative link in the change stays inside its folder, so none is rewritten. No file outside the change links to its active path.
- **Route:** local-only. The Paseo workspace `wks_76bbb977e00e0aac` and its worktree are retained.

## Change Complete (archive record)

- **Archive:** `openspec-native.mjs archive trial-outcome-cards --json --yes` succeeded once: archived as `2026-11-20-trial-outcome-cards`, `specsUpdated: false` (`skip_specs: true`), no warnings. The active folder is gone.
- **Comparison with the practice archive** (`--compare-synced /tmp/m2-saved/rehearsal.json`): `passed`, no paths.
- **Links:** none rewritten; every relative link stays inside the archived folder.
- **Roadmap effect:** only M2's Status line (Done; link to this archive). No other roadmap write and no objective archive.
- **Paseo:** workspace `wks_76bbb977e00e0aac` and its worktree are retained.
- **Strategy reconciliation (step 8):** M2's own Done edit is not material. The owner's direction for M3 ("we should continue pushing the design tot he minimum"), the cost bar missed (3,058,429 tokens against about 2.5 million) and the planner's six candidates are recorded in `findings.md`, Round 2. M3 already exists in the roadmap and its planner session is started by the owner's request ("start m3 with fable high"), so completion writes no strategy and starts no Roadmap Develop run.

## Change Complete (pre-integration check and integration)

- **Used packets:** none; the change's history touches no `improvements/` path. Spec paths touched by this change: none.
- **T has not moved:** T = `402a420b8ba15b6143b2835a8f5ddfb33ffc7dc1` is an ancestor of C, so the integrated tree is C's tree and no merge of T was needed.
- **Route:** local-only merge M into local `main` (the owner's answer names no push). No remote action.
- **Pre-integration check:** X (step 5 tree) = `856ea03323d2600bb995886458623d7587127198`; integrated tree I = `985d656e2a8916fa06ae54bada0cf8d9caa3de05` (throwaway commit `f2e814bf…`, no ref, parents T and the archive commit `4fab9694d…`). `pre-integration check: reused from 856ea03323d2600bb995886458623d7587127198`, reason `only-evidence-differs`, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`. The check was not run again on I; this is a reuse, not a pass.
