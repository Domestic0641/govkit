# Run record: combined card (D7)

One run. Baseline **v2** with all six edits; card `cards/combined.md`, per-run card
`runs/combined/card.md` sha256 `9c7a45cd…` (26,916 bytes). Clone branch
`run-combined` = `b1b-base` plus setup commit `aec8565bc23fb5c1481d67a0e50d875203da547a`
(adds `AGENTS.md`, 13,996 bytes, and `card-ref/`, ten files). Paseo agent
`c7fdc83c-ba4c-41b3-89bd-7d99cd7c8976` (Pi, `claude-bridge/claude-opus-5-5`, medium),
cwd `~/.cache/osgk-b1b-run`. Pi session `01a1858c-c457-7714-a243-af8241380289` (file
not committed; "msg n" is the position in it). Usage: 44 input, 19,582 output,
1,450,387 cached tokens. Tool output read: about 763 KB (characters in tool results;
the earlier figures are the same measure). Entries in `entries/`; clone showed only
`?? ideas/`; no commit.

## What the card changed

The baseline v2 card (81,558 bytes) became 26,916 bytes (67% smaller): H1's two
bullets, H6 (no template comments), H5 (no step legend), H3 (preamble, schema texts
and always-apply rules in `AGENTS.md`), H4 (idea summary and the two openspec lists
read on demand), H2 (nine rules thinned to their `Intent` line plus a `cat` path).

## Checks the single runs set

- **`AGENTS.md` loaded (H3):** yes. The session's first system message lists the
  clone's `AGENTS.md` as a project-context block.
- **Facts read (H4):** yes. The first command (msg 3) ran the two `openspec list`
  commands, `cat openspec/config.yaml` and `cat card-ref/facts/idea-summary.md`, before
  any question.
- **Rules fetched (H2):** all nine fetchable rules were fetched in one command at msg 6,
  before any question; `review.isolation` and `review.rigor` were read again at msg 45.
  No rule was skipped. As in H2, the fetch put the rule text back into context.
- **Stops (H1):** one stop before approval (msg 41: findings, the full objective, the
  decision), answered "Approve" (msg 42); none after. B1, H6, H3, H5, H4 and H2 had two.
- **Writes:** one write per entry (msgs 49, 51, 53); no later edit. The first write
  added no done item or boundary. It did add two technical names that were not in the
  approved text (the full Codex scope key and the Pi `reserveTokens` name); the ledger
  discloses them as "realizations that add no meaning". I scored row 11 `complied`
  with that note; I did not diff word for word.
- **Row 3, step reading:** `agent-action-runtime` (2,477 lines) and `roadmap-development`
  (1,496 lines) were read to the last line in 600-line chunks. `governed-work` (7,073
  lines) was read to line 3,600 and the rest was searched with `grep`; the ledger's
  Limitations section says so. That is a spec it relied on, read in part.

## Compliance table

| # | Result | Note |
|---|---|---|
| 1 | complied | headers carry `c7fdc83c-…` |
| 2 | complied | msgs 3–39 before the stop |
| 3 | **partly** | `governed-work` read in part (see above); disclosed |
| 4 | complied | the summary stand-in was read in msg 3; msg 41 names the three other ideas |
| 5 | complied | |
| 6 | complied | one stop, one batch |
| 7 | complied | ledger line `review-objective` |
| 8 | complied | the local finding is raised in msg 41 |
| 9 | complied | prose stop, recommended answer |
| 10 | complied | "Approve" is an explicit yes |
| 11 | complied | counts match (8 done, 4 measures, 5 questions); realizations disclosed |
| 12 | complied | `review-intent` states the comparison |
| 13 | complied | both lines `pass` |
| 14 | complied | "Observed" and "Inferred" sections |
| 15 | complied | no `outcome` line |
| 16 | **deviated** | `research.md` has one `kind` line (`supplied`); the `kind: report` line is missing. Its header also starts `version: 1` where the template has `entry: 1`, which is the intent template's key |
| 17 | complied | no commit |
| 18 | complied | route `pursue now` to `idea.research`; commit would carry the three files |
| 19 | complied | |
| 20 | complied | no `/home/` paths; the whitespace and privacy checks ran (msg 55) |

Totals: 18 complied, 1 partly, 1 deviated. B1 17/2/1; H1 18/1/1; H6 20/0/0;
H3 19/0/1; H5 20/0/0; H4 18/1/1; H2 20/0/0.

## Against the pass rule (D7 and D6)

- **Included tests:** H1 held (one stop). H3 held (`AGENTS.md` loaded; rows 6, 17, 19, 20
  comply). H5 held (steps and fields as before). H4 held on its testable part; row 3
  is partly, as in H4. H2 held (rows 6–14 comply; rules fetched, recorded). H6's
  Automated Evidence 3 was not re-run on this entry set; the entries start with `---`
  and use the intent template's keys.
- **Rows worse than a single run:** row 3 (partly; H6, H3, H5 and H2 complied) and row 16
  (deviated; every earlier run complied). Row 16 is the first time a run dropped
  `kind: report`.
- **Reading:** under D7 the combined run fails its pass rule on those two rows. I do
  not diagnose which hypothesis caused the row 16 slip; one run cannot say.

## Cost

Tool output about 763 KB against about 60 KB for B1 and H1 (the highest of all
runs: H3 589 KB). Cached tokens 1.45M against about 0.6M for B1. The card is 54,642
bytes smaller than v2's, but the agent read the three specs in 600-line chunks (about
7,600 lines) and all nine rules, so the context after step 1 was larger than
B1's. The v2 row 3 sentence drives this, not the cuts.

## Owner words (Human Acceptance 2)

Verbatim: "This one seemed good. I liked it only had one Stop".

The owner liked the run and that it stopped once. They give no explicit yes or no on
the approval principle, so the record leaves that answer **not stated**.

## Corrections after the final assessment

Verified against the session file (`01a1858c`):

- **Compaction.** The session holds one `compaction` entry (timestamp 02:47:23, about
  90 seconds after launch), summarising everything before msg 30 into a short summary.
  No other B1b session has one. The host setting
  `compaction.modelOverrides["claude-bridge/claude-opus-5-5"].reserveTokens` is 810,000
  (file last changed 2026-10-26, before every run). So the run was compacted partway, and
  my first record did not say so. The summary lists the report's key fields as
  "`kind: supplied`, no outcome line" and the intent's as "version, kind, …", which is
  what the agent wrote in `research.md`: row 16 follows the summary, not the card.
  The compaction also dropped the idea summaries: at the approval stop (msg 41) the agent
  said "there are no existing ideas or active changes", and re-read the summaries only
  at msg 45, after approval.
- **Rows 4 and 7 rescored `partly`.** My record said msg 41 names the three other
  ideas; it does not (that was my error). The ledger's `review-objective` line records
  an overlap check against the three ideas as done before the stop, which the stop
  message did not show. Totals become 16 complied, 3 partly, 1 deviated.
- **Header form (assessor's reading, not rescored).** `idea-ledger.md` has `record: idea`
  where the template has `idea-ledger`; `research.md` has `version:` for `entry:` and no
  `kind: report`. H6's Automated Evidence 3 therefore does not hold on this entry set.
- **Reading of the run.** Because of the compaction, this run cannot show whether the
  combined card keeps all 20 rows without one. Its failures on rows 3, 4, 7 and 16 are
  attributed to the compaction (high confidence for row 16), not to the card. Under D7 as
  written the run still fails its pass rule, and the report will say so with this reason.
