# Table: the review and recovery rules

## review.rigor

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.2 | boundary | keep | Calibrate to the change. |
| 1.3 | method | cut | What an assessment weighs: cost against benefit. |
| 2.1–2.2 | boundary | shorten | Rigor and coverage are recorded first. The four rigor levels keep their names; their one-line glosses repeat 1.2. |
| 3.1–3.6 | boundary | keep | The meaning of each coverage value. |
| 3.7 | description | cut | A helper's refusal text does not change coverage; `revision` is not a value. Both describe the old tooling. |
| 3.8 | boundary | keep | Documentation decision and surfaces are reviewed separately. Moved to the last paragraph. |
| 4.1–4.2 | boundary | shorten | Bounded unless it replaces the result. |
| 4.3 | boundary | keep | A returned correction is rechecked at bounded scope. `review.correction-routing` is on `review.dispose` only. |
| 5.1–5.2 | boundary | shorten | An owner-requested review. |
| 6.1–6.2 | boundary | shorten | What every review does. The list of fifteen qualities is cut to those a model would not list unasked. |
| 7.1 | method | cut | How to judge completeness, correctness and coherence. |
| 7.2 | boundary | shorten | Style preference is not a finding. |
| 8.1–8.2 | boundary | shorten | What is repeated and reopened. |
| 9.1 | boundary | shorten | The actual result, not the producer. |
| 9.2–9.3 | method | cut | Where judgment stays, and testing a changed procedure's routing when the plan requires it. |

## review.isolation

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.2 | boundary | shorten | Where isolation applies. |
| 2.1–2.3 | boundary | shorten | By rigor, once each. "Simple changes skip the ceremony" is the reason. |
| 3.1, 3.3 | boundary | shorten | Effectively new. |
| 3.2 | boundary | cut | "The first delivery review of that plan then follows" says it carries forward. |
| 4.1 | boundary | shorten | When the owner asks. "Dispatched from the planning session" is `reviewer-dispatch`'s. |
| 5.1–5.2 | boundary | keep | Decided from facts; fail closed. |

## review.correction-routing

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.3 | boundary | shorten | One disposer; local findings; feedback keeps its source. |
| 2.1–2.7 | boundary | shorten | The disposition of each item, as one paragraph. "State the concern" and "inspect delivery evidence when relevant" are ordinary. |
| 3.1 | method | cut | Evidence gaps are items like any other. |
| 4.1–4.2 | boundary | shorten | Trace a material correction. |
| 5.1–5.6 | boundary | keep | Where a correction goes. |
| 6.1–6.2 | boundary | keep | Re-entry after delivery. |
| 6.3 | description | cut | "Plan review has no delivery step" describes the action. |
| 7.1–7.2 | boundary | shorten | What stays in the change. |
| 8.1 | boundary | cut | "Where a correction goes" and `roadmap.relationship` say it. |
| 9.1 | boundary | keep | The combined effect. |
| 10.1–10.2 | boundary | cut | Restates "Where a correction goes". |
| 10.3 | boundary | keep | An independent outcome is a new idea. Joined to "What stays in the change". |
| 11.1–11.2 | boundary | shorten | Sequence corrections. |
| 12.1 | boundary | shorten | Bounded corrections route automatically. |
| 12.2 | boundary | cut | Repeats 1.2: a local correction is made where it was raised. |
| 13.1–14.2 | boundary | shorten | When the owner decides, and who asks. |
| 15.1–15.3 | boundary | shorten | Feedback versus direction. |
| 16.1–16.2 | boundary | shorten | Documentation findings. |
| 17.1–17.2 | boundary | shorten | Review writes only its records. |
| 17.3 | description | cut | Helper `openspec-archive-rehearsal` fails closed when validator and archive guards disagree (Definition, "What it is for"). |
| 18.1–18.4 | boundary | shorten | The round count. No command counts rounds for the agent at disposal; helper `ledger-query` only reports them. |
| 19.1–19.2 | boundary | keep | The limit. |

## recovery.bounded

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1, 2.1 | boundary | shorten | The rule and its reach. |
| 1.2 | boundary | cut | "When to stop and escalate" says it. |
| 1.3 | boundary | shorten | Review rounds have their own limit: kept here. `review.correction-routing` is not on every card that carries this rule. |
| 3.1–4.3 | boundary | shorten | What a correction rests on and may change. |
| 5.1 | boundary | shorten | Before trying again. |
| 6.1–6.2 | boundary | shorten | The fastest faithful check. |
| 6.3 | method | cut | When to build a faster check. |
| 7.1–8.1 | boundary | shorten | When to stop. |
| 9.1 | method | cut | A cross-reference to `evidence.least-elaborate-method`. |
| 9.2 | boundary | keep | Experiment integrity applies to every retry. Joined to "Costly runs". |
| 10.1–11.1 | boundary | shorten | The allowance of two. |
| 12.1 | method | cut | Advice on planning such runs. |
| 13.1–13.3 | boundary | shorten | The recovery envelope. |
| 14.1–14.2 | boundary | keep | How to escalate. |
| 14.3 | boundary | cut | "Never repeat a correction already tried" and the stop rule cover it. |
| 15.1–15.9 | boundary | shorten | A stopped or lost session. The original's inline numbering is removed. |
| 16.1–16.2 | boundary | keep | Failed writes and publications. |

## recovery.mechanical-resolution

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1 | boundary | keep | Mechanical only. |
| 2.1–2.2 | boundary | shorten | The two classes. What the practice archive marks, and the verification list, are helper `openspec-archive-rehearsal`'s (Definition, "What a run checks"). |
| 3.1 | boundary | keep | The classifier authorizes nothing. |
| 4.1 | description | cut | "What carries it" is required only of a `linked` rule. The helper is named in the first paragraph. |

## recovery.spec-restoration

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1 | boundary | keep | Each clause limits what restoration may touch. |
| 2.1 | boundary | keep | Not a formatting failure. |
| 3.1 | description | cut | "What carries it" is required only of a `linked` rule. The helper is named in the first paragraph. |

## recovery.archived-change

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–2.4 | boundary | keep | Four prohibitions. |
| 3.1 | description | cut | "What carries it" is required only of a `linked` rule. |
