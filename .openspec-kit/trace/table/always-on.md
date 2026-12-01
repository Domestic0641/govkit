# Table: the always-on text

One section for each preamble topic and for each rule with `Applies: always` at the base. A row names sentences of the Statement as it stands in the reference copy (`../../reference/framework-before-m3.md`); `node .openspec-kit/bin/trace.mjs split <id>` prints them with their numbers. [`../README.md`](../README.md) explains the columns, the placements and the walk back to the original kit.

## follow-ups

Sorted by example B. The topic stays in the static text. One paragraph is removed, because only the session that runs `change.execute` acts on it; parts of three paragraphs become the fetched rules `follow-ups.outside-governed` and `follow-ups.common-purpose` and join `sessions.another-repository`; and four lines name the fetched rules. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–8.1 | rule · kept |  |  |
| 8.2 | rule · shortened | "The owner's "now" is a request to work on the follow-up's target now" stays. The instruction to start the session is now the line that names `sessions.from-a-follow-up`, which holds the call. | owner 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D9 to D12) |
| 8.3–11.1 | rule · kept |  |  |
| 12.1–12.3 | removed · repeats | Only `change.execute` acts on it. Its step `plan-executable` says it: "at each task boundary" and "take the blocked route". | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| 13.1 | rule · kept |  |  |
| 13.2–14.2 | rule (follow-ups.outside-governed) · kept | Moved whole. The line "Outside GOVERNED" names the situation and the command. |  |
| 15.1 | rule · kept |  |  |
| 15.2 | rule · restored | Words put back from before M1: "When you notice the item". | finding R1-2 of the independent reading (session 1) |
| 15.3 | removed · repeats | `sessions.another-repository`, "Remove sensitive detail first" and "A qualified checkout on this host". The line in this paragraph names that rule. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D12) |
| 15.4 | rule (sessions.another-repository) · kept | Moved whole, under the lead "What the new session enters". |  |
| 15.5 | removed · repeats | `sessions.another-repository`, "No qualified checkout". | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D12) |
| 16.1–17.1 | rule · kept |  |  |
| 17.2–18.3 | rule (follow-ups.common-purpose) · kept | Moved whole. The line "Common purpose" names the situation and the command. |  |
| 19.1 | rule · shortened | The sentence is whole; its pointer follows the paragraph: "Cleanup" is in `routing.open-items-at-a-close` since group G1. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D11); finding R5-2 of the independent reading (session 5) |
| 20.1 | rule · shortened | The sentence is whole; its pointer follows the paragraph: "The closing rule" is in `routing.open-items-at-a-close` since group G1. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D11); finding R5-2 of the independent reading (session 5) |
| 21.1–21.2 | rule · kept |  |  |
| 21.3 | rule · shortened | Reworded: the route also commits the drafts of closed sessions for its target; a file still left is a finding. | change `owner-stops-by-turn`, decision 6 |

| New text | Why | Source |
|---|---|---|
| "print `./osgk rule sessions.from-a-follow-up` before you start its planner session" | The line that names the fetched rule | owner, 2026-11-20 (`owner-direction.md`, "The next phase"); design D4 |
| "When you notice an item there that belongs to a target, print `./osgk rule follow-ups.outside-governed` before you offer it to the owner." | The same | The same |
| "On a yes, print `./osgk rule sessions.another-repository` before you start anything there." | The same | The same |
| "Before you recommend it, print `./osgk rule follow-ups.common-purpose`." | The same | The same |
| "The route also commits each follow-up draft whose origin or destination is the route's target and whose writing session is closed or no longer known, from any checkout of the repository, and names each draft it leaves with its session." | The route commits the drafts of closed sessions for its target, from any checkout. | change `owner-stops-by-turn`, decision 6 |

## blocked-route

Stays whole in the static text: any step of any action may meet a blocker, without warning, and a session must know the route before it reads a card.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–4.2 | rule · kept |  |  |

## context-rules

Stays whole in the static text. "Read from the repository" and "What a route carries" hold at every step and every route. "Isolated review" is three sentences on what a presiding session may send a reviewer; three actions act on it, so it is no one card's.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.3 | rule · kept |  |  |

## record-header

Stays whole in the static text: every action writes an entry, and "A direction for a later point" applies to an owner message at any moment.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.2 | rule · kept |  |  |
| 2.3 | rule · shortened | Reworded: it points to `owner.authority`, "In the record". | change `owner-stops-by-turn`, decision 4 |
| 3.1–4.4 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "`--help` shows only the session form of the command, with each kind's required level-2 body headings in order; an `--idea`, `--change` or `--action` equal to the label's value is accepted and ignored, and the output says so, and a different value is refused." | A session sees the form it can use, and a flag that repeats the label is no error | change `cutover-proof` (C7a), design D7 |
| "A command writes what it measures (commits, counts, times, owner turns); no template asks an agent for it." | Mechanical values are written by the command | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| "Reuse an earlier owner message as `owner.authority` says ("In the record")." | Points to `owner.authority`, "In the record". | change `owner-stops-by-turn`, decision 4 |

## findings-route

Stays whole in the static text: five sentences that every action with a review step needs, and that tell any session what an open line stops.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.1 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "Taken from `idea.research` while research unit files exist, the route folds them into `research.md` first, in its own commit, and then re-routes." | The findings route no longer leaves unit files unfolded, as `research complete` does not. Design D5 also named `research.execute`; that action has one route, `return`, and takes no `findings` route, so only `idea.research` folds (Change Review round 1, F6; evidence 3.2) | change `cutover-proof` (C7a), design D5 |

## how-to-work

Not in the static text: the renderer prints it on every card. Its first line is corrected (the adoption, correction 7): a card no longer lists the always-on rules, so the line says where they are.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | rule · shortened | "Read the always-on rules first" becomes "The always-on rules are in your instruction file, and they apply to every step." The card holds no list to read: the rules are in the session's instruction file, loaded when it started. | owner 2026-11-20 (one sentence in place of the always-on list; design D4 and D8) |
| 1.2–1.4 | rule · kept |  |  |

## how-to-read-a-step

Unchanged. It reaches no session by itself: it is on no card and not in the static text. `./osgk rule how-to-read-a-step` prints it for an agent or a maintainer who asks, and the front end shows it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.22 | rule · kept |  |  |

## open-items

Stays in the static text: every action starts with its open items, and a follow-up for the target may be taken up at any step. Two pointers follow text that moved.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–8.1 | rule · kept |  |  |
| 8.2 | rule · shortened | The pointer to the preamble topic `follow-ups`, "During execution", is gone with that paragraph (example B). The sentence now says who takes the route and when: "A new one goes to `review.dispose` by the blocked route, which the session that runs `change.execute` takes when its one check before `tasks done` finds it." The step `plan-executable` of `change.execute` holds the check, run once before `tasks done` (change `pass-offs-proven-live`, design D5). | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| 8.3–9.1 | rule · kept |  |  |
| 9.2 | rule · shortened | The sentence is whole; its pointer follows the paragraphs: "The closing rule" and "Closing an idea" are in `routing.open-items-at-a-close`, and "An idea that becomes a change" is on the card of `change.propose` ("Follow-ups at this stop"). | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D11 and D12) |

## routing.owner-messages

Stays whole: it governs how a session reads every owner message, before any action has started and in the middle of one.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–9.1 | rule · kept |  |  |

## routing.working-mode

Stays whole: the working mode is settled before any action starts, and a session in DIRECT, OPERATE or READ-ONLY has no card. The numbered steps for DIRECT stay too: the first of them must happen before any tool call, so a fetch could not deliver it in time.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–10.2 | rule · kept |  |  |

## routing.target

Stays whole: the target is identified before any action starts.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–9.2 | rule · kept |  |  |

## routing.entry-action

Stays whole: it decides which action a session enters, so no card can hold it. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–4.2 | rule · kept |  |  |
| 5.1 | rule · restored | Words put back from before M1: "There is no entry without an action: standalone discussion is READ-ONLY.". | finding R1-10 of the independent reading (session 1) |
| 5.2–7.2 | rule · kept |  |  |
| 8.1 | rule · shortened | Word for word but for a pointer to `owner.authority`, "In the record". | change `owner-stops-by-turn`, decision 4 |
| 8.2–10.2 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "Run `./osgk help` for the table of owner intent and entry action, with each action marked built or not built." | A session reads the table of owner intent and entry action where it enters an action, and `osgk help` prints it | change `routing-adapter` (roadmap item R2a), design D6 |

## routing.feedback

Stays whole: owner feedback can arrive at any message, in any session, and the rule says what the session may not do with it. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–2.3 | rule · kept |  |  |
| 3.1 | rule · restored | Words put back from before M1: "`review.dispose` decides what the input touches". | finding R1-3 of the independent reading (session 1) |
| 3.2–6.2 | rule · kept |  |  |

## routing.primary-idea-first

Stays in the static text: it applies while a request is being routed, before a card exists, and `develop-objective` of `idea.intent` names it for an overlap. One sentence follows the records that the four built actions write now.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.3 | rule · kept |  |  |
| 1.4 | rule · shortened | "in the action's review entry" becomes "in the Self-check section of the entry the action writes, or in the action's review entry where it writes one". `idea.intent`, `idea.propose-sequence` and `change.propose` write no review entry now, and the Self-check section of the intent template asks for the candidates compared, with the judgment on each. | owner 2026-11-20 (the Self-check section) |
| 2.1–6.2 | rule · kept |  |  |

## routing.focus

Stays whole: the label and the check before acting hold in every session, at every message. Some words are put back from before M1 (the `restored` rows).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–5.2 | rule · kept |  |  |
| 5.3 | rule · restored | Words put back from before M1: "the label it replaces". | finding R1-4 of the independent reading (session 1) |
| 5.4–9.3 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "Under Paseo, when the session is unlabelled and its workspace is not titled for the target or its lineage, a planner action hands off (command `session-launch`, "The hand-off"): write the owner's message to a file under `~/.cache/osgk/handoff/` and pass it as `--owner-message-file`." | The trigger of the hand-off, in words a session can apply (amendment 4) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-27 (a hand-opened session hands planner work to the target's own planner session) |
| "If you ask the owner to confirm the target, name the new planner session, its workspace and its pair in the question; if the owner named the target outright, ask nothing and enter the action, whose one line tells the owner." | The owner's question names the new session; none when the target is named outright (amendment 4) | change `non-github-local-integration` (roadmap item K2) design D10 and its 3.7r2 amendments; owner, 2026-11-27 (a hand-opened session hands planner work to the target's own planner session) |

## routing.progress

Stays whole: three sentences that apply during any longer tool work.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.3 | rule · kept |  |  |

## sessions.planner

Stays whole: it says what a session does when the owner asks it to work on a target, before any action starts, and at each owner message while another session works on the target.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–4.2 | rule · kept |  |  |

## records.privacy

Stays whole: any step of any action may write or report, in any mode.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–3.1 | rule · kept |  |  |

## owner.requests

Stays whole: how to ask the owner applies at any step, and in conversation before an action starts.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–4.1 | rule · kept |  |  |
| 5.1–5.1 | rule · kept |  |  |

| New text | Why | Source |
|---|---|---|
| "Asking again an unanswered question is never redundant." | A bare approval left the stop's other questions open, and "no redundant approvals" read as a reason not to ask them again; a plain approval now accepts every recommendation (change `owner-stops-by-turn`, decision 2) | change `fix-and-prove-v2-gaps` (roadmap item K3) design D2; owner, 2026-11-27 (confirmation of the fixes) |
