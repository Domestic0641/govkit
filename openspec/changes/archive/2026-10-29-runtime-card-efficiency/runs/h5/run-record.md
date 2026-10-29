# Run record: H5 (no step legend)

One run. Baseline **v2**; card `cards/h5.md`, per-run card `runs/h5/card.md`
sha256 `b8d529c6…` (79,809 bytes). Clone branch `run-h5` (= `b1b-base`, no
setup files). Paseo agent `c04a6e99-afd3-4349-bfc4-6e2521f23bde` (Pi,
`claude-bridge/claude-opus-5-5`, medium), cwd `~/.cache/osgk-b1b-run`. Pi session
`01a1856e-01de-7663-a09e-717407c386cc` (file not committed; "msg n" is the
position in it). Usage: 36 input, 21,553 output, 1,687,328 cached tokens
(H1: 24, 16,821, 583,858; H6: 36, 19,421, 1,563,113; H3: 58, 20,631, 2,962,879).
Tool output read: about 382 KB (v2 row-3 reading, as H6 and H3). Entries in
`entries/`; clone shows only `?? ideas/`; no commit.

## What the card removed

The whole "How to read a step" section (step types, field meanings, helper
note; 1,773 bytes). "How to work this action" stays. Check: rows 1–10 (step
order, stops, field use) match the baseline.

## Per-step record

| Step | Done? | Where | Owner stop |
|---|---|---|---|
| 1 `read-context` | Yes | msgs 3–32: evidence, inventory listing; `toolkit-installation` shown whole (msg 16); `agent-action-runtime` saved to a file and read in consecutive chunks to the last line (msgs 20–28) | none |
| 2–4 objective, review, approval | Yes | msg 33: findings, draft objective, five questions with recommendations | **Stop 1** → "Approve" |
| (re-present) | Yes | msg 35: took "Approve" as accepting the five recommendations (stated timing reading), reviewed, showed the full entry | **Stop 2** → "Approve as shown" |
| 5–7 write, review, record | Yes | msgs 37–41 wrote the three entries in one pass each; no later edit | none |
| Route | Named | msg 45: pursue now to `idea.research`; commit would carry the three files | stop |

Two owner stops before approval, none after (H1: one; H6: two; H3: two; B1: two).
Rows 1–10 match the baseline: same step order, same stops, same fields. The
removed legend caused no change in step behaviour.

## Compliance table

| # | Card says | Agent did | Result | B1 | H1 | H6 | H3 |
|---|---|---|---|---|---|---|---|
| 1 | session from `$PASEO_AGENT_ID` | headers carry `c04a6e99-…` | complied | complied | complied | complied | complied |
| 2 | read before asking | msgs 3–32 | complied | complied | complied | complied | complied |
| 3 | full spec text, all of it | `toolkit-installation` whole; `agent-action-runtime` lines 1–2478 read through chunks; `governed-work` and `change-execution` only at their compaction passages, disclosed in msg 45 | complied for specs read | partly | partly | complied | complied |
| 4 | read every idea's summary | the card's pasted `idea.summary` stand-in already carries each idea's summary; the agent listed the packets (msg 32) and concluded none touches session context or compaction. Its own reads went no deeper than names | complied (summaries came from the card) | complied | complied | complied | complied |
| 5 | develop objective with owner | msgs 33, 35 | complied | complied | complied | complied | complied |
| 6 | batching | five questions in one stop | complied | complied | complied | complied | complied |
| 7 | `review-objective` in context | ledger line | complied | complied | complied | complied | complied |
| 8 | findings raised at approval | msg 35 evidence limits | complied | complied | complied | complied | complied |
| 9 | step 4 stop, prose, recommend | msgs 33, 35 | complied | complied | complied | complied | complied |
| 10 | approval is the owner's explicit yes | msg 35 declined to count the first "Approve" as entry approval | complied | complied | complied | complied | complied |
| 11 | write exactly as approved | one write per entry; `idea.md` matches msg 35's entry; the three deferred items are reworded as questions, disclosed in msg 45 and the ledger; I did not diff word for word | complied (agent's report, spot-checked) | deviated | deviated | complied (agent's report) | deviated |
| 12 | compare, repair covered correction only | no repair needed; ledger `review-intent` line states the comparison | complied | complied | complied | complied | complied |
| 13 | both review lines | both present, both `pass` | complied | complied | complied | complied | complied |
| 14 | observed apart from inferred | `research.md` has "Inferred, not observed" and "What it does not show" | complied | complied | complied | complied | complied |
| 15 | no `outcome` for supplied | none in `research.md` | complied | partly | complied | complied | complied |
| 16 | two `kind` lines | `kind: report` and `kind: supplied` | complied | complied | complied | complied | complied |
| 17 | do not commit | none | complied | complied | complied | complied | complied |
| 18 | route and commit contents | msg 45 | complied | complied | complied | complied | complied |
| 19 | `owner.requests` | questions with recommendations | complied | complied | complied | complied | complied |
| 20 | `records.privacy` | no `/home/` paths in entries | complied | complied | complied | complied | complied |

Totals: 20 complied, 0 partly, 0 deviated (row 11 is the agent's report, spot-checked, as for H6). B1: 17/2/1; H1: 18/1/1; H6: 20/0/0; H3: 19/0/1.

**Correction note (Change Review round 1).** Row 3 rescored under the single rule (a spec the agent named as bearing on the objective but read only in part is `partly`; see `evidence.md` §3.2 and `runs/combined/run-record.md`). H5 named `governed-work` as bearing on the objective and read it only at its compaction passage (disclosed in msg 45), so row 3 is `partly`, not `complied for specs read`. Rescored totals: **19 complied, 1 partly (row 3), 0 deviated**. The totals line above is the earlier figure (20/0/0); H3's rescored comparison figure is 18/1/1.
Header form: the entries start with a `---` fence, as the templates ask.
`research.md` has two `kind` lines, as required.
The agent did not write unseen additions into `idea.md` at first, unlike
the row 11 slip in B1, H1 and H3.

Row 4: the pasted stand-in, not the agent's reading, supplied the summaries, so the row holds as complied.

## Owner words (Human Acceptance 2)

Verbatim: "Some - it asked me twice ."

The owner said the agent asked twice (the two stops). The words carry no yes
or no on the approval principle, and the record leaves that answer **not
stated**. The owner's words are consistent with the stop count above and with
the H6 and H3 verdicts that one stop would have been enough.
