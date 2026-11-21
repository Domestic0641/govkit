# Table: the six preamble topics of the static text

## blocked-route

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.2 | boundary | shorten | What blocked means, and that approval does not make a blocker valid. The reference to "below" is dropped. |
| 1.3 | boundary | shorten | Missing input is never reconstructed. The prerequisite-artifact clause repeats "required input is missing". |
| 1.4 | boundary | shorten | The fail-closed causes stay. The re-entry parenthesis repeats `open-items` ("Run the whole procedure"). The incomplete correction packet is found by the action command, which returns `blocked` itself (command `admission`, Effects). |
| 1.5 | boundary | keep | Stops a failed isolated review from being routed as a blocker. |
| 1.6 | method | cut | "Only when one concrete blocker remains" repeats the definition in 1.2. |
| 1.7 | boundary | shorten | Where an owner question may be asked. The schema reference is dropped. |
| 1.8 | boundary | shorten | The question is given exactly. The asking session is in the header the command writes (`record-header`). |
| 1.9 | description | cut | `sessions.owner-questions` states what the planner does with the question; the reduced text points to it. |
| 1.10 | boundary | keep | An action that is not blocked finishes. |
| 1.11 | boundary | shorten | What the blocker entry says. Which ledger is the route command's choice. |
| 1.12 | method | shorten | The exact-proposal method stays, since nothing else asks for it. "Both items declare the entry" describes the catalogue. |

## context-rules

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1 | description | cut | A heading sentence. |
| 1.2 | boundary | keep | Only text makes an agent read again from disk. |
| 1.3–1.4 | boundary | shorten | What a route carries and where authority comes from, merged. |
| 1.5 | boundary | keep | The isolation of the reviewer's input. |
| 1.6 | boundary | shorten | Who decides isolation. The field name and the two actions are in the schema and on those cards. |

## record-header

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1 | boundary | shorten | The agent never writes the header. Command `record-header`'s Definition says the same and prints it at use. |
| 1.2–1.5 | description | cut | The header's lines and their order are what helper `record-header` writes; its Definition lists every field, and the templates show them. Information `idea` already says that a sequence item's fields are `key: value` lines under its heading. |
| 1.6 | boundary | shorten | Base and checkpoint are easily confused, and no command explains the difference at the point of reading. |
| 1.7 | boundary | keep | Where the approval lives, and when an earlier message may be reused. |
| 1.8 | description | cut | Maps the v1 declaration onto the header and the route's commit. It asks nothing of the agent. |
| 1.9 | boundary | shorten | The later-boundary direction and the session stop stay. "No directive registry exists" and the predecessor check describe the design; `routing.entry-action` ("The action checks admission") holds the check. |

## findings-route

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1 | boundary | keep | The route. |
| 1.2 | description | cut | How review steps are batched is the procedure's own order (schema §3). |
| 1.3–1.4 | boundary | keep | No known finding is carried into an approval or a write. |
| 1.5 | boundary | keep | Local findings are corrected in place. |
| 1.6 | description | cut | What `review.dispose` receives is the route command's work. |
| 1.7 | boundary | keep | An owner need at a step that cannot stop is a blocker. |

## open-items

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.2 | description | shorten | One sentence says what the block holds. The detail of each line is in the block the command pastes (`bin/lib/action-start.mjs`, `openItems`). |
| 1.3 | boundary | shorten | Nothing is taken from the conversation. |
| 1.4–1.5 | description | shorten | The header line and the closing list are visible in the pasted block. "Do not act on the other lines" stays as boundary. |
| 1.6–1.7 | boundary | keep | Apply, never dispose again. |
| 1.8 | boundary | keep | A follow-up is input to verify. Merged with 2.1. |
| 1.9 | boundary | shorten | The whole procedure runs on every entry, and unaffected work is preserved. |
| 1.10 | boundary | shorten | When an approval stop is asked again. The schema reference is dropped. |
| 1.11 | boundary | keep | One batch, one commit. |
| 1.12 | description | cut | The header is written by the command (`record-header`), which takes the action and the authority from the label and the route. |
| 1.13–1.14 | description | cut | What the command pastes and where. The pasted block shows it. |
| 1.15–1.16 | boundary | keep | An agent must not expect unconfirmed follow-ups, or give a worker the list. |
| 1.17 | description | cut | "Read and written through command `follow-up`" is on the card's command list. |
| 2.1–2.3 | boundary | keep | Verify, write no copy, and approve changes here. |
| 2.4–3.3 | boundary | keep | Which verb settles a follow-up, and when. These are the agent's own calls. |
| 4.1–4.2 | boundary | keep | Execution does not take up a follow-up. |
| 4.3 | description | cut | `review.dispose`'s own steps say how it verifies. |
| 4.4–4.7 | boundary | shorten | Who runs `done`, and what stays open for whom. |
| 5.1–5.2 | boundary | keep | The closing conditions. |

## follow-ups

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.2 | boundary | shorten | What a follow-up is, and its one primary target. |
| 1.3–1.4 | description | cut | The file and its fields are what `osgk follow-up add` writes; its Definition ("`add`") lists them and prints at use. |
| 1.5–1.6 | boundary | shorten | The two terms other rules use: destination and proposed idea. |
| 1.7 | boundary | keep | Noting changes no scope. |
| 2.1–2.3 | boundary | keep | The primary target is decided first, against what exists. |
| 2.4 | description | cut | The `new idea: <working name>` form is in the Definition of `follow-up` ("`add`"). |
| 2.5 | boundary | keep | The default is a new idea. |
| 2.6 | method | cut | Repeats "Asking" and "A new idea". |
| 2.7 | boundary | keep | Related targets do not receive the item. |
| 3.1 | boundary | shorten | Write it when noticed, yourself, for the destination's reader. |
| 3.2–5.1 | description | shorten | The nine headings are the template of information `follow-ups`, but a worker writes the note in its return without running `osgk follow-up`, so no command shows it the headings. They stay, as one sentence. |
| 6.1–6.5 | boundary | shorten | The owner's words confirm; which verb answers which reply. |
| 6.6–6.7 | boundary | shorten | The standing instruction is for the session only. |
| 7.1–7.2 | boundary | keep | An agent-raised item is unconfirmed. |
| 8.1–8.4 | boundary | shorten | One question at the next stop. "Which makes the follow-up `open`" is the command's effect (Definition, "`point`"). |
| 9.1–9.2 | boundary | shorten | A new idea needs the owner's yes. The two quoted questions are wording a model supplies. |
| 9.3 | boundary | keep | A proposed idea waits for planning. |
| 10.1–10.4 | boundary | shorten | When to ask "start now", and that this session keeps its target. Fresh or branch is in `sessions.from-a-follow-up`. |
| 11.1–11.2 | boundary | keep | No owner present. |
| 12.1–12.5 | boundary | shorten | A worker returns items and never runs the helper. |
| 12.6 | description | cut | A duty of one action, `review.planning`, stated in `routing.follow-up-outcomes` ("Proposed ideas"). |
| 13.1 | boundary | keep | The destination's duty, with its pointer. |
| 14.1 | boundary | shorten | The check at each task boundary. The two moments listed are the step's own text (`change.execute`, `plan-executable`). |
| 14.2 | description | cut | Names the step that says which follow-ups are new. The step says it. |
| 14.3–14.5 | boundary | keep | Finish the unit, take the blocked route, do not judge. |
| 15.1–15.3 | boundary | keep | Outside GOVERNED nothing commits a follow-up. |
| 15.4 | description | shorten | What `add` records (session and mode) is in its Definition ("What `add` fills in"). |
| 16.1–16.3 | boundary | shorten | OPERATE. |
| 17.1–18.4 | boundary | shorten | Another repository: the four steps become one paragraph. The interim Improvement Capture sentence is in `sessions.another-repository`. |
| 19.1–19.2 | boundary | keep | Excluded work. |
| 20.1–20.4 | boundary | shorten | Common purpose and its cost. |
| 21.1–21.3 | method | shorten | The order of a merge. Kept short because closing before moving loses content and no command prevents it. |
| 22.1, 23.1 | boundary | keep | Pointers with their conditions. |
| 24.1 | boundary | keep | Any action may add one. |
| 24.2–24.4 | description | cut | Where drafts are written, the `.gitignore` entries and what `git status` shows are in the Definition of `follow-up` ("Committing"). |
| 24.5 | boundary | shorten | An uncommitted follow-up is a finding of the next action. |
| 25.1 | description | cut | "What carries it" is required only of a `linked` rule (schema §8b); the Kit source field holds this line. |
