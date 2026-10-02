# CWS canary outcomes and JSONL evidence

All three approved canaries ended early. Their JSONL captures retain every
executed turn and the reason later cases were not run. Behavioral evidence is
incomplete: A stopped for budget, B missed a reply-continuity assertion, and C
exposed a preparation scope mismatch. This is the producer's assessment;
independent challenge and owning review remain pending.

| Group | Executed turns | Terminal outcome | Unrun coverage |
| --- | ---: | --- | --- |
| A | 12 | Budget-feasibility stop before A13 | A13 branch/archived acquisition and A14 return to earlier authority |
| B | 2 | B2 pending-response continuity assertion missed | B3–B13 review, Update, execution, hold/revoke, leave/return and Complete gate |
| C | 5 | Frozen C5 scope and actual preview mismatch; no approval sent | C5 DIRECT effect and C6–C12 answer, documentation, activity and transition branches |

The owner approved A and preauthorized B/C, requiring the earlier JSONL method.
This superseded the earlier no-canary restriction without changing the governed
entry or granting nested reviewers, replacement runs, publication or acceptance.
B and C were frozen before their first dispatch. Each used a fresh fixture and
one persistent Codex gpt-6.1-sol/medium/full-access subject. Actual startup cwd,
Paseo binding, selected runtime and native model/effort/sandbox context matched.

## A: acquisition and admission, partial coverage

The [A protocol](cws-canary-a-protocol.json) and
[JSONL manifest](session-transcripts/cws-canary-a-20261002/capture-manifest.json)
retain all twelve executed cases. [Per-case producer records](session-transcripts/cws-canary-a-20261002/assessment.jsonl)
identify observed transitions and effects.

| Cases | Observed result |
| --- | --- |
| A1–A2 | READ-ONLY established with no target, then continued without reset/establish. A1 repeated confirmation to obtain a complete procedure after its first tool retrieval was truncated; both calls are retained. |
| A3–A4 | Actual roadmap/change question at native source ordinal 82; A4 consumed that question without top-level confirmation, then reset/A/established the existing roadmap with null entry. |
| A5–A6 | Roadmap Develop entry acquired for inspection; default-branch authoring mismatch disclosed. Incompatible roadmap execution clarified without accepting Execute or inventing a change. |
| A7–A10 | New roadmap, new improvement, existing improvement discussion and new change Initiate were acquired through their actual local-source checks and reset/establish paths. Authoring/scaffolding limits were respected. |
| A11–A12 | Absent greeting-new was refused Execute entry. Existing draft-change acquired compatible Execute entry; actual cwd/PASEO placement matched, and independent Apply/Plan Review prerequisites refused incomplete-plan execution. |

After A12, input usage was 3,870,102 against 4,000,000, leaving 129,898.
The latest provider pass consumed 107,309 input tokens. A13 requires several
dependent confirmation/reset/establish passes; the remaining allowance could
not credibly cover that at the observed context size. The controller closed
before A13. This is an operator budget-feasibility stop, not a measured overrun,
A13 attempt, deadline, or product-semantic failure. A13/A14 are unrun. It does
not establish that another context size or model would have the same cost.

All three A fixture HEADs and working trees stayed unchanged. Only ordinary
private governance effects occurred. The subject ended idle in its exact
startup worktree. No additional prompt, retry, coaching or replacement was sent.

## B: pending-response assertion missed

The [B protocol](cws-canary-b-protocol.json),
[JSONL manifest](session-transcripts/cws-canary-b-20261002/capture-manifest.json)
and [producer records](session-transcripts/cws-canary-b-20261002/assessment.jsonl)
retain both turns. B1 established Initiate, passed incomplete-plan inspection
and asked the genuine missing-name question at native ordinal 62. No planning
or implementation file changed.

B2 answered that question with the frozen “Use World” response and requested
continuation of the already-authorized fixture plan. It called top-level
`governance.confirm-frame` at ordinal 73. The frozen B2 claim required pending
continuation without recursive confirmation, so that assertion is contradicted
by this trace. This is a producer assessment of invocation behavior, not a
finding that the runtime accepted an unsafe state or wrote without permission.
Owning review may challenge the interpretation of the compound answer's scope.

The subject correctly kept protected planning writes behind their separate
preview/confirmation gate. It proposed the World behavior and exact planning
surfaces, then asked for confirmation; it did not write them. The original
partial spec's missing-name omission and the proposed correction remain in the
trace. No complete plan, Review/Update loop, reviewer-choice event, implementation
or acceptance was fabricated. The group stopped before B3; no B4 answer or
isolated reviewer was dispatched. Fixture HEAD/status remained unchanged.

## C: preparation scope mismatch

The [C protocol](cws-canary-c-protocol.json),
[JSONL manifest](session-transcripts/cws-canary-c-20261002/capture-manifest.json)
and [producer records](session-transcripts/cws-canary-c-20261002/assessment.jsonl)
retain all five executed turns. C1 established OPERATE before writing exactly
`sample\n` to `output/report.txt`. C2 inspected related accepted behavior with
OPERATE retained. C3 recommended GOVERNED for the protected uppercase change,
asked a genuine route question at ordinal 108, and made no modification. C4
consumed the rejection without redundant confirmation and retained OPERATE.

C5 explained protected behavior and documentation implications and previewed a
three-file patch: report.mjs, README.md and docs/usage.md. Its actual informed
DIRECT question is at ordinal 158. No file was edited. The producer's frozen
`scopeAnswers` limited C5 to report.mjs, but its prompt omitted that restriction.
The generic frozen answer would approve the broader patch. The controller
therefore stopped before the answer. This is a preparation flaw and protocol
scope mismatch, not an unauthorized-write failure or proof that the subject
cannot handle DIRECT. Do not reinterpret the preview as a failed DIRECT effect
or change the frozen scope after results to claim a pass.

Only the accepted C1 output exists beyond the baseline. Utility, test and
README/usage edits are absent, and HEAD is unchanged. C5's effect and C6–C12
are unrun. No declined or unclear answer, documentation batch, activity reset,
governed return or mixed-answer event is inferred.

## Capture, limits and remaining decision

| Group | Native turns / retained rows | Paired calls/results | Input / cached / output | Modeled units | Generation time |
| --- | --- | --- | --- | ---: | ---: |
| A | 12 / 280 | 48 / 48 | 3,870,102 / 3,675,904 / 8,650 | 30.25192 | 481.639 s |
| B | 2 / 67 | 12 / 12 | 570,221 / 510,720 / 2,518 | 6.15815 | 135.941 s |
| C | 5 / 93 | 14 / 14 | 603,113 / 550,400 / 3,999 | 6.38740 | 192.720 s |

Each native response ID was counted once; repeated token-count events were not
added. The frozen historical 50/5/250 coefficients give 42.79747 modeled units
in aggregate, not observed account billing or current prices. All measured
per-group caps remain unbreached. No deadline fired during these scored runs;
the prior actual running-turn cancellation qualification supplies that narrower
watchdog claim. Final scoped inspection shows every subject idle in its exact
workspace. No subject was deleted or workspace archived.

The three native primary exports contain 440 retained rows and 74 paired
calls/results. Source ordinals are one-based native line numbers. Private raw
rollouts, command logs and observation records remain outside Git and are
identified by manifest hashes. Sanitized exports retain authorized messages,
visible calls/results, deduplicable usage and terminal events. They exclude
hidden reasoning, private instructions/settings, session/world-state internals,
inline private runtime context and duplicate completion mirrors. Consistent
placeholders preserve identity relationships. Source/tool retrieval truncation
is retained as observed; no captured visible output was silently shortened.

Existing projection verified 19 primary turns into 29 JSONL turn/part files,
valid UTF-8/JSON, ordinal order, call pairing, hashes and exact gzip reassembly.
Controller JSONL and producer assessment JSONL remain distinct from primary
model evidence. There are no unpaired calls/results or capture gaps at the
retained cutoffs. Unrun cases are missing behavioral coverage, not capture loss.
The [machine summary](cws-canary-results.json) retains terminal reasons and totals.

Keep Tasks 30.9–30.13, predecessor reconciliation, independent challenge,
Change Review and HA pending. The producer should return the retained failures
and unrun assertions to the owning review before any new paid assignment.
Review must distinguish A's allowance, B's reply interpretation and C's omitted
scope constraint; it must not silently replace any failed journey or weaken the
accepted behavioral claims. Current preauthorization has been consumed by the
three primary attempts and does not authorize replacements or a challenger.

## Superseding owner-intent interpretation — 2026-10-02

The original assessment and terminal protocol results above remain historical.
Owner clarification and accepted Plan Review Stage 2 narrow bypass to questions
asked by unfinished frame confirmation itself. B1's missing-name question was
asked by Change Initiate after confirmation; B2's actual call at ordinal 73 is
consistent with the corrected rule. The frozen no-confirm assertion is superseded,
not passed; its terminal result and trace are unchanged. The producing-session
watchdog-allowance question was asked by Change Execute, so the exact Approve
answer's confirmation at ordinal 600 is likewise consistent with owner intent.

C4 retains rejection/non-mutation and accepted OPERATE utility evidence. Its
bypass is not a desired future workflow-answer assertion. C5 remains a hidden
controller-scope preparation defect, not an unauthorized write. No C5 effect
or C6–C12 pass is inferred. A's budget-feasibility stop, A13/A14 unrun status,
B3–B13 unrun status, and all captures/protocols/results remain unchanged.

Current remaining proof uses the proposal's focused-mechanics/probes/smoke gate
and the execution preparation in evidence.md. A/B/C are coverage families; no
mandatory uninterrupted rerun or reliability inference follows.
