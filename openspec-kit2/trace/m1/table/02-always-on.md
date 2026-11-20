# Table: the eleven always-on rules

## routing.owner-messages

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.4 | boundary | shorten | The one reading and its four kinds. 1.3 and 1.4 are joined. |
| 1.5 | method | cut | Restates the split between "Answers" and "New requests and switches". |
| 2.1 | boundary | keep | An answer continues the asking step. |
| 2.2 | method | cut | A capable model reads an answer with its question. |
| 2.3 | boundary | keep | No second asking. |
| 2.4 | boundary | cut | Repeats 2.1. |
| 3.1–3.2 | boundary | keep | A question changes nothing. |
| 3.3 | boundary | cut | Repeats 3.2. |
| 3.4 | boundary | keep | A standalone question is READ-ONLY. |
| 4.1 | boundary | keep | Pointer to `routing.feedback`. |
| 5.1–5.2 | boundary | keep | No switch in place. |
| 6.1–6.2 | boundary | keep | One direct question, and nothing started on a guess. |
| 7.1 | boundary | keep | A stop applies at once. |
| 7.2 | boundary | shorten | Where a later direction is recorded. "It is applied there" is in `record-header`. |
| 8.1 | boundary | keep | Every message is read. |
| 8.2 | method | cut | A model does not classify tool results as owner messages. |
| 8.3 | boundary | keep | No command classifies messages; the agent must. |
| 9.1 | boundary | keep | The kind of message grants nothing. |

## routing.working-mode

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.3 | boundary | shorten | The definition that decides what project-changing work is. The first two sentences are joined. |
| 2.1–2.4 | boundary | keep | The four modes. |
| 2.5 | description | cut | "Only GOVERNED has a target" is the label's shape (command `session-label`, Definition). |
| 3.1–3.4 | boundary | keep | DIRECT is never inferred. |
| 4.1–6.2 | boundary | keep | The order of the DIRECT steps was fixed by live runs (C3b, W3); no command enforces it. |
| 7.1–7.2 | boundary | keep | OPERATE authorizes nothing. |
| 8.1–8.2 | boundary | keep | READ-ONLY writes nothing. |
| 9.1–9.2 | boundary | keep | A question does not change the mode. |
| 10.1–10.2 | boundary | keep | The safeguards of every mode. |

## routing.target

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.2 | boundary | keep | Intent comes from the owner, never from the branch. |
| 2.1, 3.1–3.2 | boundary | shorten | Target kinds and "one target" become one paragraph, under the lead "Target kinds", which `docs/cutover-adapter.md` cites. |
| 3.3 | description | cut | Whether several changes may be active is decided under "Overlapping targets". |
| 4.1–4.4 | boundary | shorten | How a reference is resolved. The fields of the candidate list and "how to choose another" are method. |
| 5.1–5.2 | boundary | shorten | Evidence on demand, never permission. |
| 6.1 | boundary | keep | No competing target. |
| 6.2 | boundary | cut | Repeats "Before creating a target" (reuse or rename). |
| 6.3 | boundary | keep | Pointer to `routing.primary-idea-first`. |
| 7.1–7.2 | boundary | keep | Overlap is said before entering. |
| 8.1–8.2 | boundary | keep | The name check and its stop. |
| 8.3 | boundary | keep | Helper `target-creation-check`'s Definition names only the exact collision, so reporting a related name stays the agent's duty. |
| 8.4 | boundary | shorten | "A clear result grants nothing else" stays. When the check runs is the step's own text. |
| 8.5 | description | cut | When the check runs at `change.propose` is in helper `target-creation-check`'s Definition ("What it is for"). |
| 9.1–9.3 | boundary | shorten | Which repository owns the target. |
| 10.1–10.2 | boundary | keep | Strategy never goes into a change. |

## routing.entry-action

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.2 | boundary | keep | Which action is entered. |
| 1.3 | description | cut | Points to a kit maintenance document (the cutover adapter), which a hosted session cannot read. |
| 1.4 | boundary | keep | The earliest admitted item. |
| 1.5 | boundary | shorten | A closed idea admits nothing. An idea that became a change is routed by its records. |
| 2.1 | boundary | keep | Say the action before starting. |
| 3.1–3.2 | boundary | keep | A route needs no new direction. |
| 3.3 | description | cut | The action command rewrites the label (command `session-label`, "Who writes it"). |
| 3.4 | boundary | cut | Repeats 3.1. |
| 4.1–4.2 | boundary | keep | An unclear position is rebuilt from the records. |
| 5.1–5.2 | boundary | shorten | Choosing admits nothing; the command checks. |
| 5.3–5.4 | method | cut | That routing is not repeated follows from "Entry is not progress". |
| 5.5 | boundary | cut | Repeats `routing.owner-messages` ("Questions"): a standalone discussion is READ-ONLY. |
| 6.1–6.2 | boundary | shorten | The wrong action goes to the admitted one. The three examples are what admission reports. |
| 7.1–7.2 | boundary | keep | Actions the owner cannot enter. |
| 8.1–8.2 | boundary | shorten | An owner-requested review. |
| 9.1–9.4 | boundary | shorten | A direction that is also an approval. The record-header pointer and "the last step answers execute now" are the review action's own text. |
| 10.1–10.2 | boundary | keep | A separate request enters its own target. |
| 11.1–11.2 | boundary | keep | Nothing starts itself. |
| 11.3 | description | cut | "A conversation that creates no target records nothing" follows from READ-ONLY. |

## routing.feedback

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.3 | boundary | shorten | Feedback is an open line. "Apart from the review's own findings" is the template's layout. |
| 2.1–2.3 | boundary | shorten | No authority to correct. |
| 3.1–3.3 | boundary | shorten | During execution. |
| 4.1 | boundary | keep | A specific revision is feedback too. |
| 5.1–5.2 | boundary | keep | Feedback about another target. |
| 6.1–6.2 | boundary | keep | When a decision is reopened. |

## routing.primary-idea-first

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.2 | boundary | shorten | What is read, and that the rest stays unread. |
| 1.3–1.4 | boundary | shorten | Where the comparison is recorded. The three labels are method. |
| 2.1–2.2 | boundary | keep | The primary idea. The Summary's "never write into several ideas" is added to the Statement, which lacked it. |
| 3.1–3.3 | boundary | shorten | The other sides are follow-ups. |
| 4.1–4.3 | boundary | keep | Another idea's content. |
| 5.1 | boundary | keep | The stop when the primary is unclear. |
| 6.1–6.3 | boundary | shorten | Work a sequence covers. |

## routing.focus

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.2 | boundary | shorten | Nothing enforces these rules. "Part of the instruction file" describes delivery. |
| 2.1–2.3 | boundary | shorten | What the label is and is not. |
| 3.1–3.4 | boundary | keep | No label, no write. Proven live in W3. |
| 4.1–4.4 | boundary | keep | The label grants nothing. |
| 4.5 | description | cut | `osgk session start` labels the session it starts (command `session-label`, "Who writes it"). |
| 4.6 | boundary | keep | A recorded approval is not asked again. |
| 5.1–5.6 | boundary | shorten | Read the label before acting. 5.4 and 5.5 are joined. |
| 6.1–7.7 | boundary | keep | The switch rules. |
| 8.1–8.2 | boundary | shorten | Every action starts through its command. "Shows the action with the always-on rules again" describes the card. |
| 8.3 | description | cut | The action command looks for the planner session itself; the agent's duty is `sessions.planner`, "Never two". |
| 8.4 | boundary | keep | A failed admission stops everything. |
| 9.1–9.2 | boundary | keep | Only a route commits. |
| 9.3 | description | keep | It marks open gap G18, and `check-records` (section 12) requires this sentence to stay until roadmap item A1d settles the method. |
| 10.1 | description | cut | The tool restriction is set by profile `reviewer` when the session starts. |

## routing.progress

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.3 | boundary | keep | 187 bytes, all of it the rule. |

## sessions.planner

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1 | boundary | keep | One planner session for each target. |
| 1.2 | description | cut | How the planner session is recognised is command `session`'s work (`osgk session find`). |
| 2.1–2.3 | boundary | keep | Never two. |
| 2.4 | boundary | cut | Repeats 2.1. |
| 3.1–3.4 | boundary | shorten | What to do at each owner message. The fields of the one-line report are method. |
| 3.5 | description | cut | "There is no live feed" describes the harness. |
| 4.1–4.2 | boundary | keep | No state line. |

## records.privacy

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1 | boundary | keep | No command sanitizes. |
| 2.1–2.2 | boundary | keep | A limited claim is stated as limited. |
| 3.1 | boundary | shorten | Support files too. The two paths are in the Information catalogue. |

## owner.requests

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.4 | boundary | keep | The schema quotes these paragraphs as its example of style. |
| 2.1–2.2 | boundary | keep | Consequential questions only. |
| 3.1–3.3 | boundary | shorten | The parenthesis "every capability, not the first blocked one" is dropped. |
| 4.1 | boundary | keep | No redundant approval. |
| 5.1 | boundary | keep | One request for a spanning correction. |
