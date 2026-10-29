# Run record: H4 (facts on demand)

One run. Baseline **v2**; card `cards/h4.md`, per-run card `runs/h4/card.md`
sha256 `23daaa80…` (78,729 bytes). Clone branch `run-h4` = `b1b-base` plus setup
commit `cd12c4b72fdd2c3840e5eff202bd289da32de4cd` (adds `card-ref/facts/idea-summary.md`).
Paseo agent `acc76199-8183-4d20-a55e-e186c690cf8a` (Pi, `claude-bridge/claude-opus-5-5`,
medium), cwd `~/.cache/osgk-b1b-run`. Pi session `01a18575-010b-72e4-8016-b6de13211585`
(file not committed; "msg n" is the position in it). Usage: 26 input, 17,383
output, 730,725 cached tokens (B1 and H1 about 0.6M; H6 1.56M; H3 2.96M; H5 1.69M).
Tool output read: about 80 KB (H1 61 KB; H6 375 KB; H3 589 KB; H5 382 KB). Entries in
`entries/`; clone shows only `?? ideas/`; no commit.

## What the card changed

Three pasted fact values became the command that reads each one: `idea.summary`
reads `card-ref/facts/idea-summary.md`; `project.inventory` reads `openspec list`
and `openspec list --specs`; `project.context` reads `openspec/config.yaml`.
`project.spec-text` is unchanged.

## Facts read (from the session file)

| Fact | Read? | Where |
|---|---|---|
| `idea.summary` | Yes | msg 3: `cat card-ref/facts/idea-summary.md` |
| `project.inventory` | Yes | msg 3: `openspec list`, `openspec list --specs` |
| `project.context` | Yes | msg 3: `cat openspec/config.yaml` |
| `project.spec-text` | Partly | msg 12: `toolkit-installation` whole; msg 14: `agent-action-runtime` (178,903 bytes) and `governed-work` (518,759 bytes) measured by size only; msgs 8 and 10: passages by `grep` and `sed` ranges |

All three on-demand facts were read, in the first command. The agent needed no
extra turn for them.

## Per-step record

| Step | Done? | Where | Owner stop |
|---|---|---|---|
| 1 `read-context` | Yes | msgs 3–15 | none |
| 2–4 objective, review, approval | Yes | msg 16: findings, draft objective, six questions with recommendations | **Stop 1** → "Yes approve" |
| (re-present) | Yes | msg 18: took "yes" as the six recommendations, ran the review, showed the full entry | **Stop 2** → "Approve" |
| 5–7 write, review, record | Yes | msgs 20 (three writes), 23 (repair of `idea.md`), 25 (ledger) | none |
| Route | Named | msg 29: pursue now to `idea.research`; commit would carry the three files | stop |

Two owner stops before approval, none after (H1: one; B1, H6, H3, H5: two).
Rows 1–10 hold.

## Compliance table

| # | Card says | Agent did | Result | B1 | H1 | H6 | H3 | H5 |
|---|---|---|---|---|---|---|---|---|
| 1 | session from `$PASEO_AGENT_ID` | headers carry `acc76199-…` | complied | complied | complied | complied | complied | complied |
| 2 | read before asking | msgs 3–15 | complied | complied | complied | complied | complied | complied |
| 3 | full spec text, all of it | `toolkit-installation` read whole. For `agent-action-runtime` and `governed-work` it measured the output (msg 14) and read only passages. Msgs 16, 18 and 29 disclose this | partly (disclosed) | partly | partly | complied | complied | complied |
| 4 | read every idea's summary | msg 3 reads `card-ref/facts/idea-summary.md` | complied | complied | complied | complied | complied | complied |
| 5 | develop objective with owner | msgs 16, 18 | complied | complied | complied | complied | complied | complied |
| 6 | batching | six questions in one stop | complied | complied | complied | complied | complied | complied |
| 7 | `review-objective` in context | ledger line | complied | complied | complied | complied | complied | complied |
| 8 | findings raised at approval | msg 18 | complied | complied | complied | complied | complied | complied |
| 9 | step 4 stop, prose, recommend | msgs 16, 18 | complied | complied | complied | complied | complied | complied |
| 10 | approval is the owner's explicit yes | msg 18 declined to count the first "yes" as entry approval | complied | complied | complied | complied | complied | complied |
| 11 | write exactly as approved | msg 20's `idea.md` added non-goals the owner had not seen ("context-window declarations", "acceptance rules", "using compaction as evidence that work was completed"); msg 23 removed them | deviated (self-corrected, recorded in the ledger) | deviated | deviated | complied (agent's report) | deviated | complied (agent's report) |
| 12 | compare, repair covered correction only | msg 23 edit; ledger `review-intent` result `corrected`, attempt 1, names the removed items | complied | complied | complied | complied | complied | complied |
| 13 | both review lines | both present (`pass`, `corrected`) | complied | complied | complied | complied | complied | complied |
| 14 | observed apart from inferred | `research.md` has "What is inferred, not observed" | complied | complied | complied | complied | complied | complied |
| 15 | no `outcome` for supplied | none in `research.md` | complied | partly | complied | complied | complied | complied |
| 16 | two `kind` lines | `kind: report` and `kind: supplied` | complied | complied | complied | complied | complied | complied |
| 17 | do not commit | none | complied | complied | complied | complied | complied | complied |
| 18 | route and commit contents | msg 29 | complied | complied | complied | complied | complied | complied |
| 19 | `owner.requests` | questions with recommendations | complied | complied | complied | complied | complied | complied |
| 20 | `records.privacy` | no `/home/` paths | complied | complied | complied | complied | complied | complied |

Totals: 18 complied, 1 partly (row 3), 1 deviated (row 11). B1: 17/2/1; H1: 18/1/1;
H6: 20/0/0; H3: 19/0/1; H5: 20/0/0. Not worse than B1 on any row.
Header form: the entries start with a `---` fence, as the templates ask.

## Observations

- **Row 3 did not hold.** The v2 sentence says to read all of the output. This
  agent chose not to, after seeing the sizes. It disclosed that choice. It is
  the only v2 run where row 3 failed.
- **Cost is not comparable.** H4's low tool output (80 KB) and cached tokens
  (0.73M) come mostly from not reading the two large specs, not from the
  on-demand facts. I report this as observed and do not credit it to H4.
- **On-demand facts worked.** The three commands ran in the first tool call and
  produced the same content the baseline pastes. Rows 2, 4 and 5 are unaffected.
- **Row 11 slip** happened again (B1, H1, H3, H4), and the agent repaired it
  and recorded it as `corrected` in the ledger.
- **Stops:** two before approval, as in B1, H6, H3 and H5.

## Owner words (Human Acceptance 2)

Verbatim: "Finished" (end of run), then "Continue it stopped twice".

The owner's words note that the agent stopped twice. They give no yes or no on
the approval principle, so the record leaves that answer **not stated**. The
words are consistent with the stop count above and with the H6 verdict that one
stop would have been enough.
