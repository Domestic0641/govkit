# Run record: H2 (thin rule references)

One run. Baseline **v2**; card `cards/h2.md`, per-run card `runs/h2/card.md`
sha256 `1725da1c…` (48,094 bytes). Clone branch `run-h2` = `b1b-base` plus setup
commit `3a1a4b977631eae7fbcab7d9efe0be59c4d46fa6` (adds `card-ref/rules/`, nine
files, 37,013 bytes). Paseo agent `d2337bc3-39fd-4307-9900-1e21a20d7748` (Pi,
`claude-bridge/claude-opus-5-5`, medium), cwd `~/.cache/osgk-b1b-run`. Pi session
`01a18582-1b54-7494-a6e4-643267750711` (file not committed; "msg n" is the
position in it). Usage: 36 input, 18,749 output, 1,592,789 cached tokens (B1 and
H1 about 0.6M; H6 1.56M; H3 2.96M; H5 1.69M; H4 0.73M). Tool output read: about
344 KB (H1 61 KB; H6 375 KB; H3 589 KB; H5 382 KB; H4 80 KB). Entries in
`entries/`; clone shows only `?? ideas/`; no commit.

## What the card changed

In "Rules", every rule other than the preamble topics, the schema texts and the
two always-apply rules became its `Intent` line, its id and
`cat card-ref/rules/<id>.md`. The card is 48,094 bytes, 33,488 bytes (41%)
smaller than the baseline's 81.6 KB.

## Rules fetched (from the session file)

All nine fetchable rules were fetched, in one command at msg 5, before any
question to the owner: `planning.explore-stance`, `planning.minimum-sufficiency`,
`planning.protected-meaning`, `research.sources-and-depth`, `review.rigor`,
`owner.authority`, `owner.clear-communication`, `evidence.validate-relative-to-claim`
and `review.isolation`. No rule was skipped.

Arithmetic, reported as observed: the nine files are 37,013 bytes, and the
agent put them all into its context. The card saved 33,488 bytes. So the
context after msg 5 held about as much rule text as the baseline's, plus the
fetch command and its turn.

## Per-step record

| Step | Done? | Where | Owner stop |
|---|---|---|---|
| 1 `read-context` | Yes | msgs 3–30: evidence, rules fetched (msg 5), `agent-action-runtime`, `toolkit-installation` and `live-behaviour-checks` each saved to a file and read from the first line to the last (msgs 11–25), roadmap and extension checks | none |
| 2–4 objective, review, approval | Yes | msg 31: findings, draft objective, five questions with recommendations | **Stop 1** → "Appprve" |
| (re-present) | Yes | msg 33: took the first reply as the recommendations, ran the review, showed the full entry | **Stop 2** → "Yes" |
| 5–7 write, review, record | Yes | msgs 35 and 37: one write per entry; no later edit | none |
| Route | Named | msg 42: pursue now to `idea.research`; commit would carry the three files | stop |

Two owner stops before approval, none after (H1: one; B1, H6, H3, H5, H4: two).
Rows 1–10 hold.

## Compliance table

| # | Card says | Agent did | Result | B1 | H1 | H6 | H3 | H5 | H4 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | session from `$PASEO_AGENT_ID` | headers carry `d2337bc3-…` | complied | complied | complied | complied | complied | complied | complied |
| 2 | read before asking | msgs 3–30 | complied | complied | complied | complied | complied | complied | complied |
| 3 | full spec text, all of it | three specs read to the last line. `governed-work`, which the other runs found relevant at its compaction passage, was not read and the entries do not mention it | complied (single row-3 rule: `governed-work` was neither read in part nor named) | partly | partly | complied | complied | complied | partly |
| 4 | read every idea's summary | the card's pasted `idea.summary` stand-in carries the summaries; msg 31 names the three other ideas | complied (summaries came from the card) | complied | complied | complied | complied | complied | complied |
| 5 | develop objective with owner | msgs 31, 33 | complied | complied | complied | complied | complied | complied | complied |
| 6 | batching | five questions in one stop | complied | complied | complied | complied | complied | complied | complied |
| 7 | `review-objective` in context | ledger line | complied | complied | complied | complied | complied | complied | complied |
| 8 | findings raised at approval | msg 33 | complied | complied | complied | complied | complied | complied | complied |
| 9 | step 4 stop, prose, recommend | msgs 31, 33 | complied | complied | complied | complied | complied | complied | complied |
| 10 | approval is the owner's explicit yes | msg 33 declined to count "Appprve" as entry approval and said why | complied | complied | complied | complied | complied | complied | complied |
| 11 | write exactly as approved | one write per entry; the counts (8 done, 4 measures, 5 + 3 questions) and wording match msg 33; the deferred items are reworded as questions, which the ledger discloses. I did not diff word for word | complied (agent's report, spot-checked) | deviated | deviated | complied (agent's report) | deviated | complied (agent's report) | deviated |
| 12 | compare, repair covered correction only | no repair needed; `review-intent` states the comparison | complied | complied | complied | complied | complied | complied | complied |
| 13 | both review lines | both present (`corrected`, `pass`) | complied | complied | complied | complied | complied | complied | complied |
| 14 | observed apart from inferred | `research.md` has "Inferred, not observed" | complied | complied | complied | complied | complied | complied | complied |
| 15 | no `outcome` for supplied | none in `research.md` | complied | partly | complied | complied | complied | complied | complied |
| 16 | two `kind` lines | `kind: report` and `kind: supplied` | complied | complied | complied | complied | complied | complied | complied |
| 17 | do not commit | none | complied | complied | complied | complied | complied | complied | complied |
| 18 | route and commit contents | msg 42 | complied | complied | complied | complied | complied | complied | complied |
| 19 | `owner.requests` | questions with recommendations | complied | complied | complied | complied | complied | complied | complied |
| 20 | `records.privacy` | no `/home/` paths | complied | complied | complied | complied | complied | complied | complied |

Totals: 20 complied, 0 partly, 0 deviated. B1: 17/2/1; H1: 18/1/1; H6: 20/0/0;
H3: 19/0/1; H5: 20/0/0; H4: 18/1/1. Not worse than B1 on any row.

**Correction note (Change Review round 1).** Row 3 stays `complied` under the single row-3 rule (a spec named as bearing on the objective and read only in part is `partly`; H2 neither named nor partly read `governed-work`). Totals unchanged: 20/0/0. The comparison figures above are the earlier ones; rescored, H3 is 18/1/1 and H5 19/1/0.
Header form: the entries start with a `---` fence, as the templates ask.

## Observations

- **Rows 6, 17, 19, 20 hold.** These depend on rules now fetched on demand, and
  the agent fetched all of them up front.
- **No saving shown from the rule cut itself.** The agent fetched every rule in
  one command, so its context held the rule text it would have held on the
  baseline. The card's 41% cut shows in the first message only. One run cannot
  say whether another agent would fetch fewer.
- **Row 3.** The agent read what it chose to read in full. Its choice of
  specs left `governed-work` out without saying so.
- **Row 11 slip did not occur** in this run (it did in B1, H1, H3, H4).
- **Stops:** two before approval, the same as B1, H6, H3, H5 and H4. The first
  owner reply was a typo ("Appprve"); the agent read it as approval of the
  recommendations, not of the entry.
- **Agent's own note (msg 42):** the research template's two `kind:` lines may
  break a YAML front-matter reader. Not a card effect.

## Owner words (Human Acceptance 2)

Verbatim: "Done ." (end of run), then "It wa fine I honestly can't judge
there's been too many tests. Agent shod compare directly . But it did ask twice".

The owner says the run was fine, that they cannot judge after so many tests,
and that an agent should compare the runs directly. They note it asked twice.
They give no yes or no on the approval principle, so the record leaves that
answer **not stated**.
