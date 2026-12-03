# Table: the rules a card pastes or an agent fetches

One section for each rule that is not always-on at the base, and one for each rule that is new. A row names sentences of the rule's Statement as it stands in the reference copy (`../../reference/framework-before-m3.md`); `node .openspec-kit/bin/trace.mjs split <rule id>` prints them with their numbers. [`../README.md`](../README.md) explains the columns, the placements and the walk back to the original kit.

## routing.close-with-a-trace

Applies: `pasted` at the base, `fetched` now. The rule is the trace table of the three rare closes: route elsewhere (absorbed or superseded) and withdraw. The line "Rare paths" names it in `approve-and-pursue-now` of `idea.intent` and in `approve-meaning` of `change.propose`, the two cards that carried it at the base. The route `withdraw` prints it when it refuses a close without its disposition entry. It gains the sentences on these paths that the two stops held; their rows are in `actions.md`.

The five tests: (1) the owner weighs or chooses route elsewhere or withdraw, or the agent is about to propose a split; (2) the ordinary path of both actions ends in an approval, and the trial's run met none of the three; (3) the line holds the choice back until the trace table is shown; (4) the card names the three paths itself; (5) the stop, the options and the disposition entry stay on the card and in the routes.

Its paragraph "Other open items" is not fetched: `change.propose` closes the idea as `became` on its ordinary route and needs it there (correction 3 of the adoption; archived change `trial-outcome-cards`, `findings.md`, RF1). It is in the pasted rule `routing.open-items-at-a-close`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.3 | rule · kept |  |  |
| 3.1 | rule · shortened | Reworded: a dropped row of the trace table carries the owner's words, `dropped: "<the owner's words>"`, in place of "dropped, owner approved". | change `owner-stops-by-turn`, decision 3 |
| 4.1–4.2 | rule · kept |  |  |
| 5.1 | rule (routing.open-items-at-a-close) · kept | Moved with its list, under the same lead. Every close needs it, and the ordinary close is on the card of `change.propose`, which pastes that rule. |  |
| 6.1–6.2 | rule (routing.open-items-at-a-close) · shortened | Each of the two list items pointed to a paragraph of `routing.follow-up-outcomes`. That paragraph is now in the same rule as the list, so the pointer reads ("Closing an idea", below) and ("The closing rule", below). | owner 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D10 to D12) |
| 6.3–7.2 | rule (routing.open-items-at-a-close) · kept |  |  |
| 8.1–8.2 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "At `change.propose` the owner may also withdraw the idea because the objective or its solutions are unwise or unjustified." | The rule is read at the stop of either action, so it says which withdrawal belongs to `change.propose` alone. The Ask of `approve-meaning` names it at the base | change `adopt-outcome-cards`, `adoption/README.md` ("The four trial actions are adopted as the trial left them"); roadmap item M2 |
| "A `became` disposition, written when the idea became a change, closes it too, except to that change's own correction: `review.dispose`'s revise objective sends the change back to the idea, and `idea.intent` runs on it again in the same planner session." | The run (e) rehearsal: `revise objective` handed to `idea.intent`, which refused `idea-closed` for the idea the change came from; design D6 has the same planner continue in the idea | design D6 of change `change-complete-and-review-dispose` |

## routing.follow-up-outcomes

The rule keeps "Proposed ideas", the judgment that five cards share. Its closing paragraphs are now the pasted rule `routing.open-items-at-a-close`. One paragraph is added, "Closing and cleanup", which says where they are: the always-on topics `open-items` and `follow-ups` point to this rule for them.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.3 | removed · repeats | The always-on topic `follow-ups`, "Asking": one list with one question at the action's next stop, `point` for a yes and `drop` for a no. The fact slot `follow-ups.raised` prints the list, and it shows only what is still unconfirmed. | owner 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D10 to D12) |
| 2.1–2.2, 3.1–3.3 | rule (routing.open-items-at-a-close) · kept | Moved whole, under their own leads. `change.complete` archives on its ordinary path and pastes that rule. The other four cards archive no change. |  |
| 4.1–4.5 | removed · repeats | The card of `change.propose` states it, and no other action needs it: "Follow-ups at this stop" in `approve-meaning`, and `write-meaning` on `done`, `point` and `drop`. The always-on topic `open-items`, "Before a close", states the rule and its one exception. | owner 2026-11-16 (design D11, for-owner Q12; design D12) |
| 5.1, 6.1–6.2, 7.1–7.4, 10.1–10.3 | rule (routing.open-items-at-a-close) · kept | Moved whole, under their own leads. `change.propose` and `change.complete` close an idea or a change on their ordinary path and paste that rule. `idea.intent` closes an idea only on a rare path, and its line "Rare paths" names the rule with `routing.close-with-a-trace` in one call. `idea.propose-sequence` and `review.planning` close nothing. |  |
| 5.2 | rule (routing.open-items-at-a-close) · shortened | The sentence is whole but for its pointer to `routing.close-with-a-trace`: the paragraph "Other open items" is in this rule since group G1. | change `adopt-outcome-cards`, `findings.md`, round 1, F4 |
| 8.1–9.3 | rule · kept | "Proposed ideas". |  |

| New text | Why | Source |
|---|---|---|
| "The closing rule, closing an idea, the orphaned follow-ups and the cleanup moments are in `routing.open-items-at-a-close`, which the cards of `change.propose` and `change.complete` carry; elsewhere, print it with `./osgk rule routing.open-items-at-a-close`. … What an idea settles when it becomes a change is on the card of `change.propose`." | The always-on topics `open-items` and `follow-ups` point to this rule for the paragraphs that moved, so it says where they are | change `adopt-outcome-cards`, design D3; roadmap item M2 (the trial text, which pointed to `routing.close-with-a-trace`) |

## sessions.planner-session

Unchanged but for words put back from before M1 (the `restored` rows), and `pasted` as at the base: steps of five later actions cite it. **The Summary's sentence on a planner's self-close** ("A planner session closes itself only with `--owner-words` quoted from an owner message of its own session that names it …") is new text of change `cutover-proof` (C7a), design D2: a planner closes itself only on an owner yes that names it, checked against the owner messages of its own session. The trace check reads the Statement only, so the sentence has no row in the table below. No step of the four built actions cites it now. `read-context` of `idea.intent` is gone, and `write-meaning` of `change.propose` holds the one paragraph it used; the "Structural changes" of those two actions say what holds the rest on their cards.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · shortened | Word for word, with one exception added: the work of `change.complete` after the owner's yes runs in the completion worker. | change `non-github-local-integration` (roadmap item K2) design D9, audit rows 14; owner, 2026-11-26 (completion in a fresh worker as in v1, shape B; the simple-change exception dropped: "agre and approve") (divergence 3) |
| 1.2–3.2 | rule · kept |  |  |
| 4.1 | rule · shortened | "A session becomes a target's planner session when the owner directs it to the target", the case the owner decides. The cases a route decides are now the route command's (command `session-launch`, built by Sb): one new sentence says so, and the next keeps the words put back from before M1, "a fresh session, or a branch of the planner session, takes the work over" (finding R1-5 of the independent reading, session 1). | change `routes-that-start-sessions`, design D7 |
| 4.2–4.3 | rule · shortened | Reworded and given the hand-off: a session the owner starts, outside the target's workspace, hands planner work on (design D10). | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| 5.1 | rule · shortened | Reworded: a planner session is closed in favour of another on the owner's word that names it, given first or as a yes to a question that names it. | change `owner-stops-by-turn`, decision 1 |
| 5.2–7.3 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "A session becomes a target's planner session when the owner directs it to the target; in every other case the route's command makes it one (command `session-launch`), and you start no planner session yourself." | The mark on 4.1 and 4.2–4.3: the ways a session becomes one, other than the owner's, are the route command's | change `routes-that-start-sessions`, design D7 |
| "The command continues a planner session whose route leads to a target that has none open, or starts a fresh one because none is open or because the context is reset for a planner action (a fresh session, or a branch of the planner session, takes the work over), which happens only once the older planner session may be closed ("Taking over or replacing")." | The rest of the base 4.1, with the words put back from before M1 | The same |
| ", except `change.complete`'s work after the owner's yes, which runs in the completion worker (`sessions.context`)" | Amends the owner rule for one action (divergence 3) | change `non-github-local-integration` (roadmap item K2) design D9, audit rows 14; owner, 2026-11-26 (completion in a fresh worker as in v1, shape B; the simple-change exception dropped: "agre and approve") |
| "A session the owner starts has no label (`routing.focus`, "No label") and becomes one only in these ways." | The hand-off replaces labelling in place outside the target's workspace (D10) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "Under Paseo, such a session that enters a planner action from a workspace that is not the target's own, nor its lineage's, does not become the planner: the action command hands the work off to a planner session that it starts in the target's workspace, with the owner's words (command `session-launch`, "The hand-off")." | The hand-off replaces labelling in place outside the target's workspace (D10) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "When the owner starts a fresh session so that an action runs with a fresh context, the action runs there: start no further session for the same purpose, except that hand-off." | The hand-off replaces labelling in place outside the target's workspace (D10) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |

## sessions.route-kinds

Applies: `pasted` at the base, `fetched` now. Whole rule, unchanged. It says what a route's command does when work passes to another session, and who closes a session that has finished. Named, with `sessions.launches` and `sessions.waiting` in one call, by `delegate-research` of `idea.research` ("Before the first launch"), `delegate-tasks` of `change.execute` ("Before the first launch"), `execute-now-or-hold` of `review.planning` and `correction-reach` of `review.dispose` ("Before a launch"): the four cards that carried it at the base.

The five tests: (1) the agent is about to start another session, which is a choice it makes; (2) a session that keeps the work in its own context never does, and the trial's run did not; (3) the line holds the launch back until the rules are printed; (4) the line's own words name the situation; (5) no stop, record or exit is in the rule. A later group splits the rule if the ordinary path of one of its actions needs a part of it pasted (task 8.2 and the tasks like it).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–6.4 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "The route's command ends its output with each commit it made, as `commit: <full id> on <branch>` followed by `paths: <the paths that commit changed>`, or with `commit: none`; only a line asking you to relay the acceptance preview comes after them. … Read them there, not with `git log` or `git show`." | The agent no longer runs `git log` or `git show` to learn what a route committed: the command prints each commit and its paths, and nothing but the line that asks for the acceptance preview to be relayed comes after them | change `fewer-mechanical-steps`, decision 2 |
| "A closed session stays closed: the kit reads its last reply from the session's own record and sends it nothing, because reading its log through the harness or sending to it starts it again; the one exception is a return that reopens a closed planner session on purpose." | Reading a closed session's log or sending to it started its process again, which kept running unseen; the kit no longer does either, except a deliberate reopen of a planner session, which un-archives it | change `closed-agents-stay-stopped`, decision 1 |

## sessions.context

`pasted`, as at the base: the routes of six later actions may hand the work to another session, and their steps cite it. Example D changes its paragraph 9, which is two paragraphs now: "Handed-on work" and "Two contexts are fixed". No step of the four built actions cites it now: their route commands continue in the same session. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · kept |  |  |
| 1.2 | rule · shortened | Word for word, with the exception for completion added in parentheses: "and work" becomes "; work". | change `non-github-local-integration` (roadmap item K2) design D9, audit rows 14; owner, 2026-11-26 (completion in a fresh worker as in v1, shape B; the simple-change exception dropped: "agre and approve") (divergence 3) |
| 1.3–6.1 | rule · kept |  |  |
| 6.2 | rule · shortened | Reworded: the same, for a branch that takes over the work of the session it copies. | change `owner-stops-by-turn`, decision 1 |
| 7.1–8.1 | rule · kept |  |  |
| 8.2 | rule · restored | Words put back from before M1: "in the route's commit, from what it settled or". | finding R1-6 of the independent reading (session 1) |
| 8.3 | rule · kept |  |  |
| 9.1 | rule · shortened | "Runs in a session of its own and never in the planner session" stays for a change that is not simple. For a simple change the owner lets execution run in the planner's session. "When work comes back to it, that session is resumed like any other" is now in "Handed-on work", for every such action. | owner 2026-11-20 (`owner-direction.md`, "The next phase": a simple change in one session), which narrows the owner's decision of 2026-11-09 (`history/adopted-drafts/execute.mapping.md`, Q7, point 1) |
| 9.2 | rule · kept |  |  |
| 9.3 | rule · shortened | "Do not choose otherwise" stays; "for either" goes, as the fixed contexts are now three. | change `non-github-local-integration` (roadmap item K2) design D9, audit rows 1, 2, 5 and 14; owner, 2026-11-26 (completion in a fresh worker as in v1, shape B; the simple-change exception dropped: "agre and approve") (divergence 3) |
| 10.1–11.2 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "Where an action whose Context is `either` first runs is chosen when the work is handed on (`work.handed-on`). … That choice is not a reset and needs none of the reasons above." | The choice of the pattern is told apart from a reset, which needs a reason | owner, 2026-11-20; design D7 |
| "of a change that is not simple (`work.handed-on`, "A simple change in one session")" | The fixed context is narrowed to the changes that are not simple | The same |
| "When work comes back to such an action, the session that did it is resumed like any other." | The second half of base sentence 9.1, said for every action whose Context is `either` | The same |
| "A change's completion after the owner's yes runs in a fresh worker." | The third fixed context, beside execution and isolated review (divergence 3); kept short so that `idea.intent` stays within its card limit | change `non-github-local-integration` (roadmap item K2) design D9, audit rows 1, 2, 5 and 14; owner, 2026-11-26 (completion in a fresh worker as in v1, shape B; the simple-change exception dropped: "agre and approve") |
| "(except completion, below)" | The same exception in "Resume is the default", pointing at the fixed context | change `non-github-local-integration` (roadmap item K2) design D9, audit rows 14; owner, 2026-11-26 (completion in a fresh worker as in v1, shape B; the simple-change exception dropped: "agre and approve") |
| "Three contexts are fixed." | The paragraph's lead, renamed from "Two contexts are fixed" | change `non-github-local-integration` (roadmap item K2) design D9, audit rows 14; owner, 2026-11-26 (completion in a fresh worker as in v1, shape B; the simple-change exception dropped: "agre and approve") |
| "When a branch takes over the work of the session it copies, that session does no more of it and is closed once the branch has started; a planner session is closed in this way only on the owner's explicit word that names it, given first or as a yes to a question that names it." | The takeover of a planner's work closes the copied session on the owner's word, as for any planner session. | change `owner-stops-by-turn`, decision 1 |

## sessions.owner-questions

Unchanged, and `pasted` as at the base: steps of five later actions cite it. Example D adds the paragraph "In the planner's own session" after the second; no base sentence changes. `review-research` of `idea.research` no longer cites it: `delegate-research` states the boundary ("the worker never talks to the owner") and names the rule in the call of its line "Before the first launch".

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–6.2 | rule · kept |  |  |
| 7.1 | rule · shortened | Word for word but for a pointer to `owner.authority`, "In the record". | change `owner-stops-by-turn`, decision 4 |
| 7.2 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "When an action that does handed-on work runs in the target's planner session (`work.handed-on`, "Here or apart"), that session still talks with the owner as the planner. … The action gains no stop: a decision that only the owner can make goes back with its result, and the calling action asks it at its own stop or takes the blocked route." | In the same context the session that does the work is the session the owner works in, so "a worker never asks the owner" needs its exception said | owner, 2026-11-20; example D, reading 2 |

## sessions.launches

Applies: `pasted` at the base, `fetched` now. Whole rule, unchanged. Named by `delegate-research` of `idea.research` ("Before the first launch"), `delegate-tasks` of `change.execute` ("Before the first launch"), `execute-now-or-hold` of `review.planning` and `correction-reach` of `review.dispose` ("Before a launch"): the four cards that carried it at the base.

The five tests: (1) the agent is about to start another session, which is a choice it makes; (2) a session that keeps the work in its own context never does, and the trial's run did not; (3) the line holds the launch back until the rules are printed; (4) the line's own words name the situation; (5) no stop, record or exit is in the rule. A later group splits the rule if the ordinary path of one of its actions needs a part of it pasted (task 8.2 and the tasks like it).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.5 | rule · kept |  |  |
| 2.6 | rule · shortened | "under every setting" is dropped with the launch setting: an escalation needs the owner's approval. | change `non-github-local-integration` (roadmap item K2) design D11 and 3.7r2 amendment 2; owner, 2026-11-27 ("2 remove it now") |
| 3.1 | rule · shortened | One clause is added: `osgk session start` prints the table of owner acts when it refuses a launch that none of them covers. | change `routes-that-start-sessions`, design D7 |
| 4.1–4.8 | code | Command `session-launch` (`osgk session start`) prints the table with its refusal `launch-not-approved` for a launch that no act covers (command candidate 4 of item M1). | change `routes-that-start-sessions`, design D7 |
| 5.1 | rule · kept |  |  |
| 5.2 | rule · shortened | Gains the exception: the hand-off's planner session is the action's own session (amendment 9). | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| 6.1–8.1 | rule · shortened | The launch setting is removed: only its `ask-on-escalation` behaviour stays, as one fixed rule, "Launches start by themselves"; no launch implies authority. | change `non-github-local-integration` (roadmap item K2) design D11 and 3.7r2 amendment 2; owner, 2026-11-27 ("auto orchestrate sessions", "2 remove it now") |
| 9.1–15.2 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "A change's executor may be started again under the same `plan passed` only with `--restart-reason "<text>"`, which the start records and the run block prints; the start is refused while the earlier executor is in a turn, and otherwise closes it first, so one executor runs at a time." | Several executor starts under one `plan passed` (C5 return 1); `osgk session start` refuses `restart-reason-needed` and `executor-in-turn` | owner-approved C5 return 1; design D9 of change `change-complete-and-review-dispose` |
| "The owner's yes at `change.complete`'s acceptance covers the launch of the completion worker." | Restores v1, where the completion approval is the launch provenance; the separate launch yes v1 asked under its launch approval setting is gone with that setting (design D11) | change `non-github-local-integration` (roadmap item K2) design D9, audit rows 13; owner, 2026-11-26 (completion in a fresh worker as in v1, shape B; the simple-change exception dropped: "agre and approve") |
| "Entering an action, or approving a route into one, never covers such a session, except the hand-off's planner session, which is that action's own session ("The hand-off")." | The hand-off (D10, amendments 5 and 6) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "Under Paseo, an unlabelled session whose workspace is not titled for the target or its lineage, in the target's project, does not label itself when it enters a planner action." | The hand-off (D10, amendments 5 and 6) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "A target's lineage includes the changes its idea produced: a planner session of such a change, archived or not, that enters an action of the idea is the idea's planner and continues in place, with no hand-off and no overlap refusal." | A planner moving from its finished change to the change's idea is the same lineage, not an overlap | change `kit-breaking-defect-fixes`, design decision 5 (task 5.1) |
| "After admission and the planner lookup, the action command starts the target's planner session in the target's workspace, with the owner's message as its task (`--owner-message-file`, a file the session writes under `~/.cache/osgk/handoff/`) and the owner's words as its label's direction; the calling session is its starter, stores nothing, prints one line, and its turn ends." | The hand-off (D10, amendments 5 and 6) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "A return with no target from that planner is refused `return-target-needed`." | The hand-off (D10, amendments 5 and 6) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "A refused launch prints its cause and fix and tells the owner to retry the same message; no packet is printed." | The hand-off (D10, amendments 5 and 6) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "An uncertain launch is never retried." | The hand-off (D10, amendments 5 and 6) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "A session whose own workspace cannot be read is refused `workspace-unknown`." | The hand-off (D10, amendments 5 and 6) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "Inside the target's or its lineage's workspace, or under another adapter, the session becomes the planner in place." | The hand-off (D10, amendments 5 and 6) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "`osgk session-label set` always labels in place." | The hand-off (D10, amendments 5 and 6) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-26 (a hand-opened session hands planner work to the target's own planner session) |
| "Start a launch that an owner act above covers, without asking." | The one fixed rule that replaces the launch setting (D11) | change `non-github-local-integration` (roadmap item K2) design D11 and 3.7r2 amendment 2; owner, 2026-11-27 ("auto orchestrate sessions", "2 remove it now") |
| "Ask only before an escalation." | The one fixed rule that replaces the launch setting (D11) | change `non-github-local-integration` (roadmap item K2) design D11 and 3.7r2 amendment 2; owner, 2026-11-27 ("auto orchestrate sessions", "2 remove it now") |
| "No launch implies an approval of meaning, an acceptance or a publication." | The one fixed rule that replaces the launch setting (D11) | change `non-github-local-integration` (roadmap item K2) design D11 and 3.7r2 amendment 2; owner, 2026-11-27 ("auto orchestrate sessions", "2 remove it now") |

## sessions.waiting

Applies: `pasted` at the base, `fetched` now. Whole rule, unchanged. Named by `delegate-research` of `idea.research` ("Before the first launch"), `delegate-tasks` of `change.execute` ("Before the first launch"), `execute-now-or-hold` of `review.planning` and `correction-reach` of `review.dispose` ("Before a launch"): the four cards that carried it at the base. The always-on rule `sessions.planner`, "At each owner message", tells a planner session what to do while another session works on its target, so nothing needed to recognise that moment is fetched.

The five tests: (1) the agent is about to start another session, which is a choice it makes; (2) a session that keeps the work in its own context never does, and the trial's run did not; (3) the line holds the launch back until the rules are printed; (4) the line's own words name the situation; (5) no stop, record or exit is in the rule. A later group splits the rule if the ordinary path of one of its actions needs a part of it pasted (task 8.2 and the tasks like it).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–8.1 | rule · kept |  |  |

## sessions.orchestration

Applies: `pasted` at the base, `fetched` now. Whole rule, unchanged. Named by the line "Who does the work" of `what-solution` (`change.propose`) and of `next-tasks` (`change.execute`), and by the line "Before the first launch" of `delegate-research` (`idea.research`): the three cards that carried it at the base.

The five tests: (1) the owner prescribes who does the work and with which model, or asks for a design of that, in a message; (2) where the owner says nothing the default pattern applies, and no run has met the situation; (3) the line says to print the rule before acting on the owner's words; (4) the line names the situation; (5) the rule changes who does the work and never which records, approvals or reviews there are.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–5.1 | rule · kept |  |  |
| 5.2 | rule · shortened | Limit 2 now names the plan's Execution direction section for a change, and the revision route for one given after the plan passed; for a target with no plan the entry the current action commits, as before | design D14 of change `change-execute-and-delivery-review`; owner, 2026-11-23 ("why can't the planner just convey the direction in the plan itself?", approved) |
| 5.3–8.1 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "2. The agreed orchestration is recorded with the target. For a change it is in the plan's design, in its Execution direction section; one given after the plan passed changes the plan through the revision route (`change.write`). Otherwise, for a target with no plan, it is in the entry that the current action commits, with the owner's words. Nothing else stores it." | Limit 2 reworded to match the plan's Execution direction section (Plan Review round 8, RF7) | design D14 of change `change-execute-and-delivery-review` |

## planning.explore-stance

The paragraph "In a review" is split off as the pasted rule `planning.explore-in-review`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.3 | rule · kept |  |  |
| 2.1 | removed · repeats | The always-on rule `owner.requests`, "Consequential questions only": ask only questions whose answer can change something, and say why each matters and what its answer changes. | planning R260 |
| 2.2–5.2 | rule · kept |  |  |
| 6.1–6.2 | rule (planning.explore-in-review) · kept | Only a review applies the stance read-only. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |

## planning.minimum-sufficiency

The sentence on implementation and the paragraphs "Restoration needs no request" and "In review" are split off as the pasted rule `planning.sufficiency-after-approval`. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.5 | rule · kept |  |  |
| 1.6 | rule (planning.sufficiency-after-approval) · kept | Under the lead "The smallest implementation". It applies once a plan is approved, which no action of the four built ones reaches. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |
| 2.1–3.3 | rule · kept |  |  |
| 4.1 | rule · restored | Words put back from before M1: "compatibility … state, recovery, environment coverage". | finding R2-1 of the independent reading (session 2) |
| 5.1–5.3 | rule · kept |  |  |
| 6.1 | rule (planning.sufficiency-after-approval) · kept | It applies to an implementation that violates accepted requirements. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |
| 7.1–7.6 | rule (planning.sufficiency-after-approval) · kept | It is for a gate review and for `review.dispose`. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |

## planning.outcome-fidelity

The sentence on execution and three paragraphs are split off as the pasted rule `planning.fidelity-in-delivery`. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.2 | rule · kept |  |  |
| 1.3 | rule (planning.fidelity-in-delivery) · kept | Under the lead "Unfinished until done". It applies during execution. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |
| 2.1 | rule (planning.fidelity-in-delivery) · restored | Words put back from before M1: "or other terminal result". It applies before acceptance or completion. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). | finding R2-2 of the independent reading (session 2) |
| 2.2–2.3 | rule (planning.fidelity-in-delivery) · kept | It applies before acceptance or completion. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |
| 3.1–3.2 | rule · kept |  |  |
| 4.1–4.3 | rule (planning.fidelity-in-delivery) · kept | It applies when real use shows an unexpected problem: in execution, the delivery review and acceptance. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |
| 5.1–5.5 | rule · kept |  |  |
| 5.6 | rule · restored | Words put back from before M1: "fixtures, validators, scorers, recovery, proof venues and evidence-only helpers … next usable state". | finding R2-3 of the independent reading (session 2) |
| 6.1 | rule · restored | Words put back from before M1: "setup, automation, migration, recovery, simplification or … and what they should be able to accomplish". | finding R2-4 of the independent reading (session 2) |
| 6.2 | rule · restored | Words put back from before M1: "Observable, derivable or restorable state never becomes a user input because manual transcription is possible.". | finding R2-5 of the independent reading (session 2) |
| 7.1–7.3 | rule · kept |  |  |
| 8.1–8.2 | rule (planning.fidelity-in-delivery) · kept | It applies to owner evidence that arrives after a delivery. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |

## planning.protected-meaning

Every sentence is kept. Two paragraphs are added, "The pattern" and "The self-check": the shared pattern of the objective, the sequence and the meaning, stated once (roadmap item M2; owner 2026-11-20). Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.5 | rule · kept | The core boundary of the three approval stops. |  |
| 2.1 | rule · restored | Words put back from before M1: "state and … tools, packages, mechanisms … failure … rollback, operations". The core boundary of the three approval stops. | finding R2-6 of the independent reading (session 2) |
| 2.2–3.3 | rule · kept | The core boundary of the three approval stops. |  |
| 4.1 | rule · restored | Words put back from before M1: "the governing objective; the owner of the write … the planning effects and mutation surfaces". The core boundary of the three approval stops. | finding R2-7 of the independent reading (session 2) |
| 4.2–6.2 | rule · kept | The core boundary of the three approval stops. |  |
| 7.1 | rule · restored | Words put back from before M1: "Proportionately, with no universal template, vocabulary or readability score.". The core boundary of the three approval stops. | finding R2-8 of the independent reading (session 2) |
| 8.1–8.2 | rule · kept | The core boundary of the three approval stops. |  |

| New text | Why | Source |
|---|---|---|
| "An objective, a sequence and the meaning of a change are each settled in the same way. … Develop it with the owner, and check it against the list on the action's card. … Stop, and explain it as this rule says." | One pattern for the three approvals, stated once, so that each approval step says only what is particular to it (the model, "The patterns the model applies") | roadmap item M2 ("One pattern for the three approvals"); change `adopt-outcome-cards`, `adoption/README.md` ("The four trial actions are adopted as the trial left them") |
| "Write exactly what was approved. … Then compare what was written with what was approved." | The same | The same |
| "The record of each of the three has a Self-check section. … Fill it after the write: what you checked, what is uncertain, and how the result differs from what was approved. … The route refuses the record while the section is empty." | A Self-check section takes the place of the self-review steps | owner, 2026-11-20 (the Self-check section); design D8 (the route's refusal) |

## planning.change-boundaries

Unchanged but for words put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.3 | rule · kept | The judgment of `single-change-or-sequence` in two actions. |  |
| 4.1 | rule · restored | Words put back from before M1: "failure … or reconsideration points". The judgment of `single-change-or-sequence` in two actions. | finding R2-9 of the independent reading (session 2) |
| 4.2–7.1 | rule · kept | The judgment of `single-change-or-sequence` in two actions. |  |

## planning.compose-existing

Folded into the card of `change.propose`, the one action whose step cited it, and gone from the Rules catalogue (the model, "Rules cited by one action or by none"). It is not fetched: the reading of the trial's run found that its condition "is a matter of reading", because composing what exists is the ordinary way to a solution, so tests 1 and 2 fail (correction 2 of the adoption). Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.2 | card (change.propose) · kept | In `what-solution`, the item "Compose before building" and the three items under it. Sentence 4.1 stays with the others: no review action cited the rule at the base, and on this card it tells the author what the delivery review holds the result to. |  |
| 2.1 | card (change.propose) · restored | Words put back from before M1: "skills … artifacts". In `what-solution`, the item "Compose before building" and the three items under it. Sentence 4.1 stays with the others: no review action cited the rule at the base, and on this card it tells the author what the delivery review holds the result to. | finding R2-10 of the independent reading (session 2) |
| 2.2–4.1 | card (change.propose) · kept | In `what-solution`, the item "Compose before building" and the three items under it. Sentence 4.1 stays with the others: no review action cited the rule at the base, and on this card it tells the author what the delivery review holds the result to. |  |

## roadmap.relationship

Applies: `pasted` at the base, `fetched` now. Whole rule, unchanged. Named by the line "A sequence item" of `single-change-or-sequence` (`change.propose`), `owner-acceptance` (`change.complete`), `envelope-and-sequence` (`review.planning`), `review-delivery` (`review.delivery`) and `correction-reach` (`review.dispose`): the five cards that carried it at the base. Some words are put back from before M1 (the `restored` rows).

The five tests: (1) the change is an item of a sequence, which its origin entry and the fact `sequence.item-status` show when the action starts; (2) a standalone change never meets the rule, and the runs of the test task did not; (3) each line says to print the rule before the step's judgment; (4) each card says "a sequence item" itself, and `change.propose` keeps on its card that the meaning stays inside the item's result and scope; (5) no stop, record or exit is in the rule: the completion entry, the origin entry and the realized question stay on the cards.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.1 | rule · kept |  |  |
| 2.2 | rule · restored | Words put back from before M1: "or stability". | finding R2-11 of the independent reading (session 2) |
| 3.1 | rule · shortened | "Status is derived, never written." The sentence is whole and gains one clause at its end: except that an item no origin entry names is delivered once the change its `change:` line names is archived without a ledger, as a change governed before origin entries existed is. | design decision 4 of change `fast-state-commands` |
| 3.2 | rule · shortened | "Write no sequence status, command or link in any planning or change route." The sentence is whole and gains one clause at its end: except an item's `change:` line, which only a governed sequence update writes, and only for a change archived without a ledger. | design decision 4 of change `fast-state-commands` |
| 3.3–6.4 | rule · kept |  |  |
| 7.1 | rule · restored | Words put back from before M1: "in `change.complete`'s acceptance stop, read against the derived statuses". | finding R2-12 of the independent reading (session 2) |
| 7.2–8.3 | rule · kept |  |  |

## roadmap.sequencing

Unchanged, and `pasted`: `what-sequence` of `idea.propose-sequence` cites it. `change.propose` no longer cites it and names it, with `roadmap.relationship`, in the call of its line for a sequence item.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–4.1 | rule · kept |  |  |

## research.sources-and-depth

Unchanged but for words put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · restored | Words put back from before M1: "the complexity, importance and scope of the objective". The judgment of how much research. | finding R2-13a of the independent reading (session 2) |
| 1.2 | rule · kept | The judgment of how much research. |  |
| 1.3 | rule · restored | Words put back from before M1: "with the other research and evidence rules … ambiguity … and whenever a claim, alternative or recommendation is developed or assessed". The judgment of how much research. | finding R2-13b of the independent reading (session 2) |
| 2.1 | rule · kept | The judgment of how much research. |  |
| 2.2 | rule · restored | Words put back from before M1: "or require an inventory". The judgment of how much research. | finding R2-14 of the independent reading (session 2) |
| 3.1–5.1 | rule · kept | The judgment of how much research. |  |

## research.credible-choices

Unchanged.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.1 | rule · kept | The judgment of which alternatives to develop. |  |

## evidence.validate-relative-to-claim

The paragraphs "Not applicable versus not verified" and "A skipped check never passes" are split off as the pasted rule `evidence.skipped-checks`. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.1 | rule · kept |  |  |
| 3.2 | rule · restored | Words put back from before M1: "When evidence cannot be shared, preserve the limitation rather than claim reproducibility.". | finding R2-15 of the independent reading (session 2) |
| 4.1–5.1 | rule · kept |  |  |
| 6.1–7.2 | rule (evidence.skipped-checks) · kept | They are for the verification of a plan, a delivery or a finding: its checks, and what counts as skipped. The research cards verify no such check. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |

## evidence.exploratory-vs-confirmatory

Unchanged. The template of `research` › report no longer names it, because the template states it; so the card of `idea.intent` no longer carries it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.1 | rule · kept | Cited by the research steps. |  |

## evidence.least-elaborate-method

Three paragraphs are split off as the pasted rule `evidence.proof-work`. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.2 | rule · kept |  |  |
| 3.1–3.2 | rule (evidence.proof-work) · kept | They are for the proof a plan proposes and an execution carries out: claims about agent behaviour, proof machinery, and a proof workstream. The research cards plan no proof of a delivery. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |
| 4.1 | rule (evidence.proof-work) · restored | Words put back from before M1: "configuration". They are for the proof a plan proposes and an execution carries out: claims about agent behaviour, proof machinery, and a proof workstream. The research cards plan no proof of a delivery. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). | finding R2-16 of the independent reading (session 2) |
| 4.2 | rule (evidence.proof-work) · kept | They are for the proof a plan proposes and an execution carries out: claims about agent behaviour, proof machinery, and a proof workstream. The research cards plan no proof of a delivery. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |
| 5.1 | rule (evidence.proof-work) · restored | Words put back from before M1: "material proof-specific code or fixtures … substantial effort without new evidence". They are for the proof a plan proposes and an execution carries out: claims about agent behaviour, proof machinery, and a proof workstream. The research cards plan no proof of a delivery. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). | finding R2-17 of the independent reading (session 2) |
| 5.2–5.4 | rule (evidence.proof-work) · kept | They are for the proof a plan proposes and an execution carries out: claims about agent behaviour, proof machinery, and a proof workstream. The research cards plan no proof of a delivery. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |

## evidence.reuse-truthfully

One sentence and the paragraph "Broader evidence and acceptance evidence" are split off as the pasted rule `evidence.reuse-in-a-change`. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · kept |  |  |
| 1.2 | rule (evidence.reuse-in-a-change) · kept | Under the lead "Evidence from an earlier change". It is for a plan that reuses an earlier change's evidence. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |
| 2.1–3.3 | rule · kept |  |  |
| 4.1 | rule (evidence.reuse-in-a-change) · restored | Words put back from before M1: "with no evidence-lease system". It is for execution, the delivery review and acceptance. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). | finding R2-18 of the independent reading (session 2) |
| 4.2–4.4 | rule (evidence.reuse-in-a-change) · kept | It is for execution, the delivery review and acceptance. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |

## evidence.experiments

Applies: `pasted` at the base, `fetched` now. Whole rule, unchanged. Named by the line "Spikes and experiments" of `research-needed` (`idea.research`) and by the line "An experiment" of `investigate` (`research.execute`), `write-plan` (`change.write`), `do-here` (`change.execute`), `do-task` (`execute.worker`), `research-settled` (`review.planning`) and `outcome-evidenced` (`review.delivery`): the seven cards that carried it at the base. Some words are put back from before M1 (the `restored` rows).

The five tests: (1) the agent is about to propose, plan, run or judge an experiment; (2) `evidence.least-elaborate-method`, "When an experiment is chosen", which the planning cards paste, puts an experiment last, and no run of the test task held one; (3) each line holds that act back until the gate is printed; (4) the same pasted paragraph says when an experiment may be chosen at all; (5) the stop for costly research stays in `plan-questions`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.2 | rule · kept |  |  |
| 1.3 | rule · restored | Words put back from before M1: "their practical value, avoided loss or uncertainty reduction … design, execution, infrastructure, scoring, diagnosis, review and upkeep … positive". | finding R2-19 of the independent reading (session 2) |
| 2.1–3.2 | rule · kept |  |  |
| 4.1 | rule · restored | Words put back from before M1: "and the cheapest checks that protect the conclusion, with no universal apparatus, fixed stages or maximum fault list". | finding R2-20 of the independent reading (session 2) |
| 4.2–6.4 | rule · kept |  |  |

## review.rigor

Three paragraphs are split off as the pasted rule `review.gate-scope`. Of the four built actions only `review-research` of `idea.research` cites the rule now. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · restored | Words put back from before M1: "complexity … credible alternatives and direct provability". | finding R2-24a of the independent reading (session 2) |
| 1.2 | rule · kept |  |  |
| 1.3 | rule · restored | Words put back from before M1: "capability count … first-result identity or context independence". | finding R2-24b of the independent reading (session 2) |
| 2.1–4.3 | rule · kept |  |  |
| 5.1–5.2 | rule (review.gate-scope) · kept | It is for a review that the owner requested. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |
| 6.1–6.2 | rule · kept |  |  |
| 6.3 | rule · restored | Words put back from before M1: "Inspect redundancy, clarity and maintainability, compliance with standards and documentation, fidelity to the owner's intent without over-literal or over-broad substitution, and checkpoint, dependency and acceptance gaps.". | finding R2-25 of the independent reading (session 2) |
| 6.4 | rule · kept |  |  |
| 6.5 | rule · restored | Words put back from before M1: "and neither is necessary terminology that is understandable in context". | finding R2-26 of the independent reading (session 2) |
| 7.1–7.2 | rule (review.gate-scope) · kept | They are for a review that has a baseline and a producer: a gate review, its reviewer, and the steps that verify returned work or dispose findings. The check of a research round has neither. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |
| 8.1 | rule (review.gate-scope) · restored | Words put back from before M1: "claims no hidden producer process". They are for a review that has a baseline and a producer: a gate review, its reviewer, and the steps that verify returned work or dispose findings. The check of a research round has neither. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). | finding R2-27 of the independent reading (session 2) |
| 8.2 | rule (review.gate-scope) · kept | They are for a review that has a baseline and a producer: a gate review, its reviewer, and the steps that verify returned work or dispose findings. The check of a research round has neither. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |

## owner.authority

The paragraph "Exact overrides" is split off as the fetched rule `owner.overrides`; the rule keeps the line that names the situation and the sentence on what is not an override. Every other sentence is kept: it is the authority boundary of every approval. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.4 | rule · kept |  |  |
| 3.5 | rule · restored | Words put back from before M1: "or trusted evidence by itself". | finding R2-33 of the independent reading (session 2) |
| 3.6–4.2 | rule · kept |  |  |
| 4.3 | rule · shortened | Moved into the paragraph "In the record" (an earlier owner message stands as the approval only when it already confirms every point and the named sequence). | change `owner-stops-by-turn`, decision 4 |
| 4.4 | rule · shortened | Word for word but for a pointer to "In the record". | change `owner-stops-by-turn`, decision 4 |
| 5.1–6.1 | rule · kept |  |  |
| 6.2 | rule · restored | Words put back from before M1: "the required determination". | finding R2-34 of the independent reading (session 2) |
| 6.3 | rule · kept |  |  |
| 7.1–7.5 | rule (owner.overrides) · kept | Moved whole. A waiver is a rare event that the agent sees in the owner's message; the line "Exact overrides" in this rule names it and the command. |  |
| 7.6 | rule (owner.overrides) · restored | Words put back from before M1: "system". Moved whole. A waiver is a rare event that the agent sees in the owner's message; the line "Exact overrides" in this rule names it and the command. | finding R2-35 of the independent reading (session 2) |
| 7.7 | rule · kept | It says what is not an override, so it is needed to recognise the situation and stays. |  |
| 8.1 | rule · restored | Words put back from before M1: "rules or". | finding R2-36 of the independent reading (session 2) |
| 8.2–14.3 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "When the owner tells you to skip or waive a required check, record or step, print `./osgk rule owner.overrides` before you act on it." | The line that names the fetched rule | owner, 2026-11-20 (`owner-direction.md`, "The next phase": special rules are fetched by the agent); design D3 |
| "The kit checks only that the owner took a turn, never what they wrote; what their words mean is your judgment, recorded in the entry." | The kit never reads what the owner wrote; that is the agent's judgment | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| "A command that needs the owner's yes (closing a planner session, closing a session on the owner's answer, releasing a branch, replacing a planner session, starting a session on `--approval`) passes on the owner's latest turn in the calling session, unless the kit has asked for that stop and the owner has not taken a turn since: then it refuses, says what it asks, and passes once the owner has answered." | What a command that needs the owner's yes checks: the owner's latest turn, unless the kit has asked and no turn followed. | change `owner-stops-by-turn`, decision 1 |
| "The kit asks by a command's own refusal or by a list or report that puts the question (`cleanup`)." | Says how the kit asks: by its own refusal or by a list or report. | change `owner-stops-by-turn`, decision 1 |
| "So a direction the owner gives first answers the stop it names, and you act on it at once; act only on a turn whose words direct that stop." | A direction given first answers the stop it names. | change `owner-stops-by-turn`, decision 1 |
| "The words you pass are the record of the owner's words, checked for form only." | The words passed are the record, checked for form only. | change `owner-stops-by-turn`, decision 1 |
| "A message the kit delivers is never an owner turn." | A message the kit delivers is not an owner turn. | change `owner-stops-by-turn`, decision 1 |
| "When the session's record cannot be read, the command says so, names the file it looked for and asks once more; the next call passes, so the owner is asked once more and no more." | An unreadable session record asks once more and then passes. | change `owner-stops-by-turn`, decision 1 |
| "The owner's words go in the `authority` line of the entry that rests on them, quoted as said; an entry that rests on no owner decision says `none needed`." | The paragraph "In the record": where the owner's words go. | change `owner-stops-by-turn`, decision 4 |
| "`measure` counts an approval stop as an owner turn followed by an entry whose `authority` line is not `none…`." | What `measure` counts as an approval stop. | change `owner-stops-by-turn`, decision 9.2 of the plan (task 9.2) |
| "Other places that ask for the owner's words cite this paragraph." | Other places cite this paragraph. | change `owner-stops-by-turn`, decision 4 |

## owner.clear-communication

Unchanged but for words put back from before M1 (the `restored` rows). The trial text left out sentence 1.2; it is put back as it stood at the base.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · restored | Words put back from before M1: "and others in conversation, including brief messages". Sentence 1.2 is a pointer of five words to `docs.quality`, which the cards that write a durable document paste. It stays where it is: split off, it would be a rule of one pointer. | finding R2-38 of the independent reading (session 2) |
| 1.2–2.4 | rule · kept | Sentence 1.2 is a pointer of five words to `docs.quality`, which the cards that write a durable document paste. It stays where it is: split off, it would be a rule of one pointer. |  |
| 3.1 | rule · restored | Words put back from before M1: "first … substantial reasoning … an Explore conclusion or other consequential communication". Sentence 1.2 is a pointer of five words to `docs.quality`, which the cards that write a durable document paste. It stays where it is: split off, it would be a rule of one pointer. | finding R2-39 of the independent reading (session 2) |
| 4.1–5.2 | rule · kept | Sentence 1.2 is a pointer of five words to `docs.quality`, which the cards that write a durable document paste. It stays where it is: split off, it would be a rule of one pointer. |  |

| New text | Why | Source |
|---|---|---|
| "Refer to an item by a short descriptive name, and put its number or code in brackets after it when the reader needs to find it: "the round count (task 1.2)", never "1.2" alone." | Names first: a reader finds an item by a short name, with its code in brackets. | change `owner-stops-by-turn`, decision 5 |

## work.delegation

The paragraph "One task, one worker" is split off as the pasted rule `work.task-size`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.2 | rule · kept |  |  |
| 2.1–2.3 | rule (work.task-size) · kept | It is the size of a task in a plan, which `change.write` writes and `review.planning` checks. Only some of the actions that paste this rule use it, so it is a rule of its own that their steps cite (the model, "A card pastes a rule whole"). |  |

## docs.one-owner

Unchanged but for words put back from before M1 (the `restored` rows), and `pasted`: steps of four later actions cite it. No step of the four built actions cites it now: `review-sequence` of `idea.propose-sequence` is gone, and item (e) of the list "A sound sequence" holds the one clause that step took from it (the "Structural changes" of that action).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.2 | rule · kept |  |  |
| 2.3 | rule · restored | Words put back from before M1: "understand, decide or … distinguishing maintainers, operators, users, decision owners and agents when their tasks differ". | finding R2-40 of the independent reading (session 2) |
| 2.4–3.2 | rule · kept |  |  |
| 4.1 | rule · restored | Words put back from before M1: "Before choosing a path:". | finding R2-41a of the independent reading (session 2) |
| 4.2 | rule · restored | Words put back from before M1: "The project's documentation map gives default locations". | finding R2-41b of the independent reading (session 2) |
| 4.3 | rule · kept |  |  |
| 5.1 | rule · restored | Words put back from before M1: "and consequence … or self-contained … that is observable". | finding R2-42 of the independent reading (session 2) |
| 6.1–7.1 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "Before changing such content, find every other place that states it, in documents and code, and make each a link, a copy that names the source, or remove it." | A copy of a rule in code or another document is changed with it | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |

## owner.overrides

New rule, `fetched`. It holds sentences 7.1–7.6 of `owner.authority`. Named by `owner.authority`, "Exact overrides", which every card that pastes that rule carries.

## routing.open-items-at-a-close

New rule, `pasted`. It holds sentences 5.1–7.2 of `routing.close-with-a-trace` and sentences 2.1–3.3, 5.1–7.4 and 10.1–10.3 of `routing.follow-up-outcomes`. Cited by steps of `change.propose`, `change.complete`. The card of `idea.intent` names it in its line "Rare paths".

## planning.explore-in-review

New rule, `pasted`. It holds sentences 6.1–6.2 of `planning.explore-stance`. Cited by steps of `review.planning`, `review.delivery`, `review.worker`. These are the steps that cited the rule it was split from, outside the four built actions; each later group narrows the list to the steps that use it when it rewrites its actions.

## planning.sufficiency-after-approval

New rule, `pasted`. It holds sentences 1.6, 6.1 and 7.1–7.6 of `planning.minimum-sufficiency`. The lead "The smallest implementation" is new, as layout. Cited by steps of `change.write`, `review.planning`, `review.delivery`, `review.dispose`. These are the steps that cited the rule it was split from, outside the four built actions; each later group narrows the list to the steps that use it when it rewrites its actions.

## planning.fidelity-in-delivery

New rule, `pasted`. It holds sentences 1.3, 2.1–2.3, 4.1–4.3 and 8.1–8.2 of `planning.outcome-fidelity`. The lead "Unfinished until done" is new, as layout. Cited by steps of `change.write`, `change.complete`, `review.planning`, `review.delivery`. These are the steps that cited the rule it was split from, outside the four built actions; each later group narrows the list to the steps that use it when it rewrites its actions.

## evidence.skipped-checks

New rule, `pasted`. It holds sentences 6.1–7.2 of `evidence.validate-relative-to-claim`. Cited by steps of `change.execute`, `execute.worker`, `review.planning`, `review.delivery`, `review.worker`, `review.dispose`. These are the steps that cited the rule it was split from, outside the four built actions; each later group narrows the list to the steps that use it when it rewrites its actions.

## evidence.proof-work

New rule, `pasted`. It holds sentences 3.1–5.4 of `evidence.least-elaborate-method`. Cited by steps of `change.write`, `review.planning`, `review.delivery`. These are the steps that cited the rule it was split from, outside the four built actions; each later group narrows the list to the steps that use it when it rewrites its actions.

## evidence.reuse-in-a-change

New rule, `pasted`. It holds sentences 1.2 and 4.1–4.4 of `evidence.reuse-truthfully`. The lead "Evidence from an earlier change" is new, as layout. Cited by steps of `change.write`, `change.execute`, `review.planning`, `review.delivery`, `review.dispose`. These are the steps that cited the rule it was split from, outside the four built actions; each later group narrows the list to the steps that use it when it rewrites its actions.

## review.gate-scope

New rule, `pasted`. It holds sentences 5.1–5.2 and 7.1–8.2 of `review.rigor`. Cited by steps of `change.write`, `change.execute`, `change.complete`, `review.planning`, `review.delivery`, `review.worker`, `review.dispose`. These are the steps that cited the rule it was split from, outside the four built actions; each later group narrows the list to the steps that use it when it rewrites its actions.

## work.task-size

New rule, `pasted`. It holds sentences 2.1–2.3 of `work.delegation`. Cited by steps of `change.write`, `change.execute`, `review.planning`. These are the steps that cited the rule it was split from, outside the four built actions; each later group narrows the list to the steps that use it when it rewrites its actions.

## sessions.from-a-follow-up

Applies: `pasted` at the base, `fetched` now. Whole rule, now `fetched`. Named by the preamble topic `follow-ups`, "Start now". No step cited it at the base, so no card carried it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · kept |  |  |
| 1.2 | rule · shortened | The call now names `--action` and `--slug`, which the call needs for a follow-up for an existing target and for a new idea. | change `routing-adapter` (roadmap item R2a), design D4 |
| 1.3–4.1 | rule · kept |  |  |
| 4.2 | removed · held | The always-ask step went with the launch setting. | change `non-github-local-integration` (roadmap item K2) design D11 and 3.7r2 amendment 2; owner, 2026-11-27 ("auto orchestrate sessions", "2 remove it now") |
| 5.1 | rule · shortened | The call now returns `exists` when the destination has a planner session; the sentence names that result. | change `routing-adapter` (roadmap item R2a), design D4 |
| 5.2 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "--action <action id>` (with `--slug <slug>` for a follow-up for a new idea)" | The call needs the entry action for an existing target and the slug for a new idea | change `routing-adapter` (roadmap item R2a), design D4 |

## sessions.another-repository

Applies: `pasted` at the base, `fetched` now. Whole rule, now `fetched`. Named by the preamble topic `follow-ups`, "Another repository". It gains sentence 15.4 of `follow-ups`. No step cited it at the base, so no card carried it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–6.1 | rule · kept |  |  |

## follow-ups.outside-governed

New rule, `fetched`. It holds sentences 13.2–14.2 of the preamble topic `follow-ups`. Named by that topic, "Outside GOVERNED", which every session carries.

## follow-ups.common-purpose

New rule, `fetched`. It holds sentences 17.2–18.3 of the preamble topic `follow-ups`. Named by that topic, "Common purpose", which every session carries.

## planning.project-context

New rule, `pasted`. It holds sentences 1.3–1.6 of the Definition of fact `project.context`, word for word. The four leads are new, as layout. Cited by every step that cites the fact: `develop-objective` of `idea.intent`, `what-sequence` of `idea.propose-sequence`, `what-solution` of `change.propose`, and `read-approved-meaning` and `write-plan` of `change.write`.

## work.handed-on

New rule, `pasted`, written in group G4. All of its text is new: the owner's pattern for work that is handed on (owner, 2026-11-20, `owner-direction.md`, "The next phase"; roadmap item M3; design D7; example D). No base sentence moved into it. Cited by `next-tasks` of `change.execute` and `execute-now-or-hold` of `review.planning`, the steps that choose where the work runs. `plan-questions` of `idea.research` cites it when roadmap item Sb builds the hand-on.

| New text | Why | Source |
|---|---|---|
| "Work that one action hands to another follows one pattern, for research, for execution, for the tasks of an execution and for a review: the calling action plans the work; it hands the work to the action that does it; that action returns; and the caller assesses the result." | The owner's pattern, in its four steps | owner, 2026-11-20 (`owner-direction.md`, "The next phase"); roadmap item M3, "One pattern for work handed on" |
| "The action that does the work runs here, in the session that hands it on, or apart, in one or more fresh sessions. … Here, it does all of the handed work. … Apart, the caller may hand the whole, single units or groups to as many workers as it finds efficient. … Choose by the size of the work (`work.delegation`): here when the work is small or the next steps depend on it; apart when its output would crowd this session's context, when a cheaper model is named for it, or when independent units can run at once. … The execution of a change is the one exception: it runs in the planner's session only for a simple change, as the last paragraph says." | The two forms and how to choose between them | The same; `work.delegation` for the choice by size |
| "In both forms the action starts through its command, writes its records and leaves by its route, and no owner stop changes. … The command that hands the work on records the choice with its reason." | What does not differ between the forms | The same; example D, reading 1 |
| "For a simple change the whole chain may run in one session: the reviewed plan, execution, its tasks and the delivery review. … A change is simple when `review.isolation` gives it no isolated review. … The review of a delivery by the session that executed it is not independent, and its entry says so. … For any other change, execution runs in a session of its own and never in the target's planner session, so that the session that presides over the delivery review did not do the work." | When the whole chain may run in one session | The same; design D7; example D, reading 3 |

## planning.unique-meaning

Unchanged, and `pasted` as at the base. Cited by review steps of `review.planning` and by `review.dispose`: comparing meaning across targets is the ordinary work of those steps.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–5.3 | rule · kept |  |  |

## evidence.live-behaviour-check

Applies: `pasted` at the base, `fetched` now. Whole rule, unchanged. Named by the line "A live check" of `write-plan` (`change.write`), of `do-here` and `verify-units` (`change.execute`) and of `do-task` (`execute.worker`): the three cards that carried it at the base.

The five tests: (1) the agent is about to plan, run or judge a live behaviour check; (2) a change meets it only when it touches an agent-facing surface and no faithful mechanical proof exists (`evidence.proof-work`, "Agent behaviour claims"), which a change of ordinary code does not; (3) each line holds that act back until the rule is printed; (4) what tells the agent that a live check is due stays on the cards: the item "An agent-facing surface" of `write-plan`, the pasted paragraph "Agent behaviour claims", and the task that names the check; (5) no stop, record or exit is in the rule. The sentence "a live behaviour check is judged from state, tool calls and transcript, never from the agent's own claims" stays in `verify-units`, so that boundary holds even if the rule is not fetched.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–6.4 | rule · kept |  |  |

## verification.by-risk

Unchanged, and `pasted` as at the base: choosing the proof of a task is the ordinary work of the steps that cite it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.2 | rule · kept |  |  |

## verification.proportionate-tests

Merged into `verification.testing-standard` by change `testing-standard` (design decision 1): both rules reached the same steps. Its base sentences are kept there; the paragraphs change `carry-v1-changes` added are listed under that rule's "New text", rewritten or kept.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.2 | rule (verification.testing-standard) · kept | The rule `verification.testing-standard`, paragraphs "Tests earn their cost" and "Text assertions" | change `testing-standard` design decision 1 |
| 3.1 | rule (verification.testing-standard) · restored | The rule `verification.testing-standard`, paragraph "Cheap checks stay light", with the words put back from before M1: "no universal tier, and no change to every group of tests". | finding R2-21 of the independent reading (session 2); change `testing-standard` design decision 1 |
| 3.2–3.3 | rule (verification.testing-standard) · kept | The rule `verification.testing-standard`, paragraph "Cheap checks stay light" | change `testing-standard` design decision 1 |
| 4.1–4.2 | rule (verification.testing-standard) · shortened | The rule `verification.testing-standard`, paragraph "The testing guide": the same consultation, now after the sentence on reading the guide, and the update condition widened to the level and the declared sizes, lanes, budgets and limits, so that it agrees with change.write's `plan-documentation` | change `testing-standard` design decisions 1 and 6 |
| 5.1–6.2 | rule (verification.testing-standard) · kept | The rule `verification.testing-standard`, paragraphs "Broad runs" and "Fixtures and harnesses" | change `testing-standard` design decision 1 |

## verification.testing-standard

New, `pasted`: the rule `verification.proportionate-tests` merged with the testing standard by change `testing-standard` (design decisions 1 and 9). The base sentences it keeps have their rows under `verification.proportionate-tests`. It replaces the test-suite contract that `docs/testing.md` held, and carries the original kit's `standards/testing-and-evidence.md` section "Declare a test-suite contract" (tag `v1-final`); what a project declares is the testing-guide template's, `templates/project/testing-guide.md`.

| New text | Why | Source |
|---|---|---|
| "The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. … Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level." | The decisions only the owner makes; a large test leaves them, judged by planning and review against the criteria in "Large tests" (owner, 2026-12-03, reversing change `carry-v1-changes` design D3) | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
| "Each test proves one named behaviour that no other test already proves, through the code's outside interface, so that reorganising the code does not break it. … It is small, running in-process, unless it says why no small test proves its claim, and it passes from a clean checkout." | Folds in the paragraph "The named claim" of `verification.proportionate-tests` (change `carry-v1-changes` design D4 statement 1), with the outside interface and the small default | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
| "A large test crosses into the network, real services or a whole system. … It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. … The plan names each large test, and a change adds no other." | Replaces the paragraph "Large tests" of `verification.proportionate-tests`: a large test is judged against criteria, not approved by the owner; the boundary that a change adds no large test its plan does not name stays here, its one shared home | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
| "There is one kind of test, written at two moments. … The plan names the tests that prove the change does what it promises: each is committed before the code it proves and changed afterwards only by a plan correction, so that the promise does not bend to the code. … The executor then tests the rest of what its code does, because that follows how the code is divided, which is settled while writing it. … For each new behaviour, anything a caller could notice, error paths included, the executor asks: if this broke, would a planned or existing test fail? … If one would, it adds nothing; if none would, it adds a test. … A test that runs the code but would not fail if it broke does not count. … Code with no behaviour of its own, such as wiring, plain data, logging or generated code, needs no test of its own. … New behaviour the executor leaves untested is listed with the reason. … A bug fix is proven by a test that fails on the old code." | One kind of test, written at two moments: the plan names the tests that prove the change; the executor tests each new behaviour no test would catch if it broke, and lists any left untested; a fix proven by a test failing on the old code (owner, 2026-12-03, option C, change ledger entries 18 and 19) | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
| "A timeout catches a hang; a slow test or run is reported, never failed. … A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes." | Timeouts catch hangs only; flaky tests are fixed or quarantined | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
| "Read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. … Consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. … Plan a guide update only when the project's level or a declared size, lane, budget or limit changes, or a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition." | Kept from `verification.proportionate-tests`, with the paragraph "The project's criteria" folded in as its first sentence (change `carry-v1-changes` design D4 statement 2) and its update condition widened to the level and the declarations, so that it agrees with change.write's `plan-documentation` | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
| "Each test removes every temporary folder, worktree or process it creates, including when it fails. … A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. … Such a guard proves only the entries it checks. … Do not rely on a file-level cleanup hook whose timing the runner does not guarantee." | The cleanup duty of the original kit's fixtures guidance, shortened by cutting only; kept from `verification.proportionate-tests` | change `carry-v1-changes` design D4 statement 3; execute ledger R491 |
| "Every paragraph above applies at every level. … A suite seldom grows slow or untrusted from one bad decision, but from many reasonable ones with no number attached, and these habits cost almost nothing. … The project keeps a time target for its everyday run. … A project is at Start until its testing guide names another level, and it moves up only when the next level's entry condition holds and has been measured, never in case it is needed." | The level every project with tests starts at: every paragraph before it applies at every level; its reason, the time target and how a project moves up | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
| "A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. … By then each change runs the suite several times, and on a shared host each run slows the others. … Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. … Limits only go down, and tests moved between lanes meet every limit of their new lane. … Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. … Lane time is watched as a trend." | The level Growing: its entry condition, reason and judgment | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
| "A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. … At this size wall time on a shared host is too noisy to judge by, and a tightened check catches changes already under way. … A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. … Lane times are judged only on the project's named reference machine. … A test check that tightens states its effect and gives changes already under way a grace period." | The level Large: its entry condition, reason and judgment | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
| "The standard sets no whole-project coverage target, no test or mapping for every line of code, no test-first method, no ratio of test kinds and no mutation testing." | What the standard leaves out, so that no session adds it | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |

## verification.observable-completion

Unchanged but for words put back from before M1 (the `restored` rows), and `pasted` as at the base. Six actions cite it, and each meets it on its ordinary path: planning the proof, giving evidence, judging it, and the owner's acceptance.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.2 | rule · kept |  |  |
| 2.1 | rule · restored | Words put back from before M1: "The early check records whether missing requirements, work ownership and the important interaction preserve the confirmed outcome.". | finding R2-22 of the independent reading (session 2) |
| 2.2–3.1 | rule · kept |  |  |
| 3.2 | rule · restored | Words put back from before M1: "no universal task count". | finding R2-23 of the independent reading (session 2) |
| 4.1–6.4 | rule · kept |  |  |

## review.isolation

`pasted`, as at the base: the two gate reviews decide isolation on every run. No base sentence changes. One paragraph is added, "In the same context as the work" (example D, "The other pairs").

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–5.2 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "The review of a delivery by the session that executed it is allowed only where this rule gives no isolated review. … Where it gives one, the review steps run in `review.worker` as always." | The pattern lets a simple change run in one session, its delivery review included. The rule that decides isolation says where that ends | owner 2026-11-20 (`owner-direction.md`, "The next phase": one pattern for work that is handed on); design D7; example D, reading 3 |

## recovery.bounded

Unchanged, and `pasted` as at the base. A failed attempt is an event, but it is on the ordinary path of execution, where fixing an implementation or a test to reach the approved result is everyday work (test 2 for a fetched rule fails). The planning and review steps that cite it plan and judge the recovery terms of every costly run. No part is split off: each paragraph is met by at least two of the seven citing actions.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.2 | rule · kept |  |  |
| 1.3 | rule · shortened | The clause that gave the round limit is now a link to `review.correction-routing`. | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| 2.1–9.2 | rule · kept |  |  |

## docs.quality

Unchanged but for words put back from before M1 (the `restored` rows), and `pasted` as at the base: the steps that cite it write or judge documents on their ordinary path.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.1 | rule · kept |  |  |
| 3.2 | rule · restored | Words put back from before M1: "decision … failure … and optional detail". | finding R2-43a of the independent reading (session 2) |
| 3.3 | rule · restored | Words put back from before M1: "Orient first". | finding R2-43b of the independent reading (session 2) |
| 3.4 | rule · restored | Words put back from before M1: "responsibility, independently useful detail and cohesion". | finding R2-43c of the independent reading (session 2) |
| 4.1–6.2 | rule · kept |  |  |

## build.coding

Unchanged but for one added paragraph, and `pasted` as at the base: the steps of `change.execute` and `execute.worker` that cite it write code on their ordinary path.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–4.2 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "Run formatters, fixers and code-fix tools on the explicit files you own, never on a directory or the repository root." | Agents are told to scope wide-rewriting tools to the files they own; the mechanical enforcement is in `change.execute`'s refusals | change `guard-uncommitted-work-at-ticks` |

## sessions.cleanup

Unchanged but for words put back from before M1 (the `restored` rows), and `pasted` as at the base: `change.complete` takes the inventory before its acceptance stop and cleans up after every integration. Only one action cites it. It is kept as a rule and not folded into that card, for this reason: it is the owner's own wording (owner, 2026-11-16, roadmap item A6b: the three classes, word for word); it holds for "every route that integrates a branch into the default branch … whatever its target"; and the commands `branch-cleanup`, `checkpoint-publish` and `session` and the rule `routing.open-items-at-a-close` name it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.4 | rule · kept |  |  |
| 2.1 | rule · shortened | Word for word for a route that integrates other than completion; a change's completion integrates and cleans up in the completion worker, from the primary checkout. | change `non-github-local-integration` (roadmap item K2) design D9, audit rows 6 and 11; owner, 2026-11-26 (completion in a fresh worker as in v1, shape B; the simple-change exception dropped: "agre and approve") (divergence 1) |
| 2.2–3.2 | rule · kept |  |  |
| 3.3 | rule · restored | Words put back from before M1: "the closing message reports both as kept". | finding R1-7 of the independent reading (session 1) |
| 4.1–5.1 | rule · kept |  |  |
| 5.2 | rule · shortened | Reworded: the session is closed on the owner's word that names it, a yes to the list or a direction. | change `owner-stops-by-turn`, decision 1 |
| 5.3 | rule · shortened | Reworded: without that word it stays open. | change `owner-stops-by-turn`, decision 1 |
| 6.1–8.1 | rule · kept |  |  |
| 8.2 | rule · shortened | Reworded: the commands that apply each answer, `branch-cleanup --release <branch>` with the owner's words as the record. | change `owner-stops-by-turn`, decision 1 |
| 9.1 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "The owner may ask for the list at any time, outside an integration. … Take the same inventory with `osgk cleanup list`, show it with one recommendation per item, and apply the answer as in "A later answer". … Nothing is removed without that answer, and no background process watches for leftovers." | The owner may ask for the leftover list outside an integration; `osgk cleanup list` takes it read-only. | change `change-complete-and-review-dispose` (item C6), design D5: the owner's confirmation of the paragraph as written |
| "For a change's completion, the completion worker runs the integration and the cleanup from the project's primary checkout; for another route that integrates, the target's planner session runs them from there." | The completion worker, placed in the primary checkout by `--place`, integrates and cleans up (divergence 1) | change `non-github-local-integration` (roadmap item K2) design D9, audit rows 6 and 11; owner, 2026-11-26 (completion in a fresh worker as in v1, shape B; the simple-change exception dropped: "agre and approve") |
| "It is closed only on the owner's word that names it: a yes to the list that names it, or a direction to close it." | The cleanup closes a session on the owner's word that names it. | change `owner-stops-by-turn`, decision 1 |
| "Apply each answer through the same commands: `branch-cleanup --release <branch>` for a branch or a worktree, with the owner's words as the record; `osgk session close` for a session; `osgk follow-up drop` or `point` for a follow-up or a proposed idea." | The commands that apply a cleanup answer take `--release <branch>` and `--owner-words` as the record. | change `owner-stops-by-turn`, decision 1 |

## review.correction-routing

Unchanged but for words put back from before M1 (the `restored` rows), and `pasted` as at the base: `review.dispose` routes corrections on every run. Only one action cites it. It is kept as a rule and not folded into that card, for this reason: other text names it by its id for sessions that have no card of `review.dispose`: the always-on rule `routing.feedback` ("No authority"), the pasted rule `recovery.bounded` and the command `ledger-query`. Its one-disposer sentence and local-finding clause are the owner's design of 2026-10-26.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · kept |  |  |
| 1.2 | rule · restored | Words put back from before M1: "Only a within-plan correction with no new material consequence and complete current authority mutates directly, as the raising action's local correction.". | finding R2-32 of the independent reading (session 2) |
| 1.3 | rule · restored | Words put back from before M1: "and so do comments and review requests; agent findings originate in the review that generated them". | finding R2-28 of the independent reading (session 2) |
| 2.1 | rule · restored | Words put back from before M1: "In order:". | finding R2-29a of the independent reading (session 2) |
| 2.2 | rule · restored | Words put back from before M1: "evidence, rationale, assumptions, constraints". | finding R2-29b of the independent reading (session 2) |
| 2.3–6.1 | rule · kept |  |  |
| 6.2 | rule · restored | Words put back from before M1: "A change-local correction corrects only the change's own surfaces and keeps its origin.". | finding R2-31 of the independent reading (session 2) |
| 7.1 | rule · restored | Words put back from before M1: "when there is one". | finding R2-30 of the independent reading (session 2) |
| 7.2–14.2 | rule · kept |  |  |
| 15.1–15.4 | rule · shortened | The paragraph "The round count" is rewritten: the kit counts the rounds and an owner turn, not the owner's words, starts again at 1 | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| 15.5 | rule · shortened | The paragraph is rewritten: the kit counts the rounds and any owner turn starts again at 1 | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| 16.1–16.2 | rule · shortened | The paragraph "The limit stops for the owner" is rewritten: the limit applies only to a route that corrects, and the reply is an owner turn | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |

| New text | Why | Source |
|---|---|---|
| "Only a disposition that routes a correction is a round: one taken by `blocked` or `resume` is not." | The kit writes the round and the owner's turn starts again at 1; the limit stops a correcting route | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| "The kit counts the rounds and writes each disposition's round; no agent counts or types it." | The kit writes the round and the owner's turn starts again at 1; the limit stops a correcting route | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| "The first counted disposition after a review is round 1, each next one adds 1, and any owner turn since the previous counted disposition starts again at 1, whatever the owner wrote and wherever the target is in its lifecycle." | The kit writes the round and the owner's turn starts again at 1; the limit stops a correcting route | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| "An owner turn is a message the owner wrote in the session that takes the route or in a session of the target; a message the kit sends or relays is not one." | The kit writes the round and the owner's turn starts again at 1; the limit stops a correcting route | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| "The count runs across both ledgers, baselines and sessions." | The kit writes the round and the owner's turn starts again at 1; the limit stops a correcting route | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| "The first correction and one return run unattended." | The kit writes the round and the owner's turn starts again at 1; the limit stops a correcting route | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| "On the third round, `review.dispose` routes nothing and stops for the owner; the limit applies only to a route that corrects, and `blocked` and `resume` are never refused for it." | The kit writes the round and the owner's turn starts again at 1; the limit stops a correcting route | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| "The owner's reply is an owner turn, so the route taken again starts at round 1." | The kit writes the round and the owner's turn starts again at 1; the limit stops a correcting route | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| "When the record of the session taking the route cannot be read, the route says so and names the file it looked for, a blocked cause for the owner." | The kit writes the round and the owner's turn starts again at 1; the limit stops a correcting route | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |

## recovery.mechanical-resolution

Unchanged, and `pasted` as at the base. Only one action cites it. It is kept as a rule and not folded into that card, for this reason: the owner had this text taken out of the step `archive-change` and made a rule (restructure R3 of change `draft-complete-workflow`, 2026-11-10, on the owner's feedback of that day). Folding it back would undo that decision. Two steps of the card cite it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.1 | rule · kept |  |  |

## recovery.spec-restoration

Unchanged, and `pasted` as at the base. Only one action cites it. It is kept as a rule and not folded into that card, for this reason: the owner had this text taken out of the step `archive-change` and made a rule (restructure R3 of change `draft-complete-workflow`, 2026-11-10, on the owner's feedback of that day).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.1 | rule · kept |  |  |

## recovery.archived-change

Unchanged, and `pasted` as at the base. Only one action cites it. It is kept as a rule and not folded into that card, for this reason: the owner decided that this paragraph is a rule (correction FB1-CR1 of change `draft-complete-workflow`, 2026-11-10). Four steps of the card cite it, so that it is stated once.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.4 | rule · kept |  |  |

## owner.continue-or-stop

Unchanged, and `pasted` as at the base: `correction-reach` of `review.dispose` holds the one stop at the round limit and continues without the owner otherwise. Only one action cites it. It is kept as a rule and not folded into that card, for this reason: its first sentence is the owner's wording, and the paragraph "Permission to act is not permission to continue" was reworded on the owner's direction of 2026-11-16 (roadmap item A6b). It states when any action continues and when control returns, which is not particular to `review.dispose`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.2 | rule · kept |  |  |
| 4.1–5.1 | rule · kept |  |  |
| 5.2 | rule · shortened | The launch setting is gone: where the launch asks the owner a question (an escalation), that question is part of the transition. | change `non-github-local-integration` (roadmap item K2) design D11 and 3.7r2 amendment 2; owner, 2026-11-27 ("auto orchestrate sessions", "2 remove it now") |

| New text | Why | Source |
|---|---|---|
| "Never end a wrong-version stop by installing or upgrading software; ask the owner." | A wrong OpenSpec version stop was ended by installing the pinned version | change `fix-and-prove-v2-gaps` (roadmap item K3) design D7; owner, 2026-11-27 (confirmation of the K3 plan) |

## docs.agent-instructions

Unchanged. Its `Applies` is `kit maintenance only (not shipped to hosted projects)`, as at the base: no step cites it, no card pastes it and the static text does not hold it, so it reaches no session. It governs how the kit's maintainers write agent instructions, this framework among them, and stays in the catalogue for them.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–7.1 | rule · kept |  |  |

## build.kit-fixes

A new rule: it has no base sentence and its section holds no row. `fetched`. Named by the line "A defect in the governing kit" of `plan-executable` of `change.execute`. It states two things the owner agreed at the plan of change `governed-cutover` (design D13): a defect in the governing kit found mid-change is fixed in a separate small change that is integrated first, and a merged kit change that breaks governance is reverted.

| New text | Why | Source |
|---|---|---|
| "When a change in progress finds a defect in the kit that governs it, do not fix it inside that change." | A change that fixes its own governing kit mid-way changes the rules it is governed by | change `governed-cutover`, design D13 |
| "Record the defect, take it to the owner, and fix it in a separate small change that is integrated first; the change that found it then takes the default branch update." | A change that fixes its own governing kit mid-way changes the rules it is governed by | change `governed-cutover`, design D13 |
| "The one exception is a change whose own purpose is to replace the governing kit; its plan names the exception." | A change that fixes its own governing kit mid-way changes the rules it is governed by | change `governed-cutover`, design D13 |
| "A merged kit change that breaks governance is reverted at once, as one revert of its merge, before any further work relies on it." | A change that fixes its own governing kit mid-way changes the rules it is governed by | change `governed-cutover`, design D13 |
| "The fix is then a new change." | A change that fixes its own governing kit mid-way changes the rules it is governed by | change `governed-cutover`, design D13 |


## Other text changed

Text outside the Statements, Definitions of facts and steps that the tables cover, changed because a group removed or renamed what it named (the adoption, correction 5). Each line gives the place, the change, and the group.

| Place | Change | Group |
|---|---|---|
| Command `active-change-paths`, Definition | "calls it at `review-solution`" becomes "calls it at `what-solution`": the step is gone and `what-solution` runs the comparison | G1 |
| Fact `follow-ups.new-ideas`, Definition | "`read-context`" becomes "`develop-objective`", which reads the fact now. Group G3 rewrites the Definition | G1 |
| Fact `idea.summary`, Definition | "`read-context`", "`review-objective`" and "`review-solution`" give way to `develop-objective` and `what-solution`. Group G3 rewrites the Definition | G1 |
| `docs/infrastructure-requirements.md`, "Overlap is checked at two layers" | The two steps named are `develop-objective` and `what-solution` | G1 |
| `templates/research/plan.md`, leading comment | `conduct-where` leaves the list of steps that write the plan | G1 |
| `schema/action-schema.md`, §10, closing note | One sentence says that the worked example keeps the earlier six-step shape and that three of its steps are no longer steps of `idea.intent` | G1 |
| Step `owner-acceptance` of `change.complete` | Two pointers follow the paragraphs that moved: "At a stop" is the preamble topic `follow-ups`, "Asking"; "Follow-ups for a closing change" is in `routing.open-items-at-a-close` | G1 |
| Step `ready-to-archive` of `change.complete`; record `idea-ledger` (Information) | The pointers to "At the close" and "Other open items" name `routing.open-items-at-a-close` | G1 |
| Preamble topic `follow-ups`, "Cleanup" and "Before a close" | The two pointers name `routing.open-items-at-a-close`, which holds "Cleanup" and "The closing rule" since group G1 (finding R5-2 of the independent reading (session 5)). The rows are in `always-on.md` | G1, corrected after the reading |

## Other text changed with the pattern

Text that has no table section and that the pattern for work handed on changes (example D). Each line gives the place, the change, and its source.

| Place | Change | Source |
|---|---|---|
| Profile `worker`, Definition, first sentence | "Runs in a fresh session on one delegated packet, such as a research question; returns results to the planner and never talks with the owner." becomes "Does work that another action hands on, such as a research question: in a fresh session on one packet, or in the session that hands the work on (`work.handed-on`). It returns its result to the action that handed the work on. In a session of its own it never talks with the owner." | owner, 2026-11-20 (`owner-direction.md`, "The next phase"); example D, reading 2 |
| `research.execute`, Notes, "Session context" | Rewritten for Context `either`: `idea.research` chooses when it hands the questions over | The same |
| `idea.research`, Notes, "Session context" | One sentence added: the research runs in `research.execute` in either form, and `conduct-here` is the same-context form until roadmap item Sb builds the hand-on | The same |
| Profile `executor`, Definition | "In a session of its own, apart from the target's planner session" and "its session is never the target's planner session, whatever its model" stay for a change that is not simple. One sentence is added: "For a simple change the planner's session may run the execution (`work.handed-on`, "A simple change in one session")." "It never talks with the owner" becomes "In a session of its own it never talks with the owner" | owner, 2026-11-20 (`owner-direction.md`, "The next phase": a simple change in one session), which narrows the owner's decision of 2026-11-09 (`history/adopted-drafts/execute.mapping.md`, Q7, point 1); example D, "The other pairs" |
| `change.execute`, Notes, "Session context" | Opens with `either`: here, in the planner's session, only for a simple change; apart for any other. The rest of the paragraph is unchanged and describes the form apart | The same |
| `execute.worker`, Notes, "Session context" | Opens with `either`: `change.execute` chooses for each unit; `do-here` hands on to `osgk execute.worker <name> --unit <tasks>` in the executor's session (built by change `change-execute-and-delivery-review`, design D4; before it, `do-here` was the same-context form). The level sentence becomes D3's pair rule. The rest is unchanged | The same; design D3, D4 of change `change-execute-and-delivery-review` |
| `review.delivery`, Notes, "Session context" | "It never runs in the executor's session" becomes "It never runs in a separate executor's session", and one sentence says that the route `tasks done` continues in the planner's session when that session executed a simple change, and that the entry says the review was not independent | The same |
| `idea.research`, Notes, "Session context", last sentence (Sb) | "until roadmap item Sb builds the hand-on in the same context, `conduct-here` is that form" becomes: here, this session runs the command and its route gives the label back; apart, fresh workers run it and return | change `routes-that-start-sessions`, design D2 and D7 |
| `research.execute`, Notes, "Session context" (Sb) | The sentence on the form here names the command and says that the planner session keeps its profile and that the route `return` gives its label back to `idea.research` | The same |
| `templates/research/plan.md`, leading comment and section "Questions" (Sb) | A unit of questions is a section `### Unit <name>` with its packet, its `Where: here, <reason>` or `Where: fresh, <reason>` line and its `What to return:` line, which `osgk research.execute` reads | The same |
| Helper `session`, Definition, first sentence (Sb) | "**Not built yet.** Two things are not built:" becomes "**Two things are not built yet:**": the helper is built, and the sentence names the two parts that are not, so a `code` row may rest on it | change `routes-that-start-sessions`, design D7 |
| Template `templates/change-ledger/review.md`, section "Isolation" | One question is added: whether the presiding session executed the delivery under review; if it did, the entry says that the review was not independent. The template as it stood is in `reference/templates-before-m3/change-ledger/review.md` | The same |
