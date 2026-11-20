# Table: the two pasted routing rules

## routing.close-with-a-trace

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.2 | boundary | shorten | The three closing outcomes and who writes the entry. |
| 1.3 | description | keep | `change.propose`'s record line uses the name "the escapes". |
| 1.4 | description | cut | The route's command commits every entry. |
| 2.1–2.2 | boundary | keep | Content moves before the close; no command checks the order. |
| 2.3–2.4 | description | cut | The open-items block shows the follow-up at the action's start (preamble `open-items`). |
| 2.5 | boundary | keep | No disposition before the content has moved. |
| 2.6 | description | cut | Describes the route's end. |
| 3.1–3.2 | boundary | shorten | A filled table, one row for each part. |
| 3.3–5.3 | description | cut | The parts and the rows without content are the disposition template's own text (`templates/idea-ledger/disposition.md`, "Trace"), which the agent fills. |
| 6.1 | boundary | keep | What a cell says. |
| 7.1–7.2 | boundary | keep | An empty cell keeps the idea open. |
| 8.1–9.3 | boundary | keep | The other open items, by kind. |
| 10.1–10.2 | boundary | keep | When no trace is needed. |
| 10.3 | boundary | shorten | The pointer to `routing.follow-up-outcomes` is in 9.1. |
| 11.1–11.2 | boundary | keep | Fully used, or used in part. |
| 12.1–15.6 | description | cut | A copy of the disposition template, which the agent already writes into. |
| 16.1 | description | cut | "What carries it" is required only of a `linked` rule. |

## routing.follow-up-outcomes

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.5 | boundary | shorten | One question at a stop. "Which makes it `open`" is the command's effect. |
| 2.1–2.3 | boundary | shorten | The closing rule. |
| 3.1–3.3 | boundary | shorten | A closing change's follow-ups. The re-entry detail is the action's own. |
| 4.1–4.6 | boundary | shorten | An idea that becomes a change. |
| 4.7 | boundary | cut | Repeats "Closing an idea". |
| 5.1–5.5 | boundary | shorten | Closing an idea; the realized sequence joins the first sentence. |
| 6.1 | boundary | keep | What orphaned means. |
| 6.2–6.5 | description | cut | The exact test is command `follow-up`'s (Definition, "`list`", `--orphaned`), which says each case and prints at use. |
| 6.6 | boundary | keep | A follow-up does not move by itself. |
| 7.1 | boundary | keep | The three cleanup moments. |
| 7.2 | boundary | cut | "Three moments only" says it. |
| 8.1–8.2 | boundary | shorten | Recommend, then apply to the follow-up itself. Joined to "Cleanup". |
| 8.3 | description | cut | The route commits follow-up files (command `follow-up`, "Committing"). |
| 8.4–8.5 | boundary | keep | Nothing in the ledger; unanswered stays open. |
| 8.6 | description | cut | A late answer waits for the next commit, as "Committing" says. |
| 9.1–9.3 | boundary | shorten | Proposed ideas come forward only when aligned. |
| 9.4–9.5 | description | shorten | The steps that compare are named on their own cards. The condition stays in one clause. |
| 9.6 | boundary | keep | No unrelated proposed ideas at a stop. |
| 10.1 | boundary | shorten | Alignment. |
| 10.2 | boundary | keep | Overlap is managed, and unmanaged overlap is a finding. |
| 10.3 | boundary | shorten | Which verb takes one in. |
| 11.1–11.2 | boundary | keep | The closing message. |
| 11.3 | description | cut | `list` returns `authority` (Definition, "`list`"). |
| 11.4–11.5 | boundary | keep | Proposed ideas as next steps. |
| 11.6–11.8 | description | cut | Restates "Proposed ideas", "Cleanup" and `routing.owner-messages`. |
| 11.9 | boundary | keep | A next step starts through its action. |
| 12.1 | description | cut | "What carries it" is required only of a `linked` rule. |
