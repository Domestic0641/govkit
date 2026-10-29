# Run record: H6 (templates by reference)

One run. Baseline **v2** (`cards/baseline-v2.md`); card `cards/h6.md`, per-run
card `runs/h6/card.md` sha256 `cdac7bf6…` (78,272 bytes). Paseo agent
`84fe3b10-50e4-4cbe-ba5b-c7dcba4ea22c` (Pi, `claude-bridge/claude-opus-5-5`,
medium), cwd `~/.cache/osgk-b1b-run`. Pi session `01a1854d-fe47-70ff-a2d2-61eae94cfd48`
(file not committed). "msg n" is the message's position in that file. Usage:
36 input, 19,421 output, 1,563,113 cached tokens (H1: 24, 16,821, 583,858).
Entries are in `entries/`; clone `git status --porcelain` shows only `?? ideas/`;
no commit. The agent's tool calls were all made before and after the two owner
stops; none came after the approval except the writes and one final check.

## Per-step record

| Step | Done? | Where | Owner stop |
|---|---|---|---|
| 1 `read-context` | Yes | msgs 3–13: evidence files read, repo checks, inventory; msg 13 ran `openspec show` for `toolkit-installation` and `agent-action-runtime` into files; msgs 15–26 read `ti.txt` whole and `aar.txt` (2,477 lines) in consecutive chunks to the end | none |
| 2–4 objective, review, approval | Yes | msg 30: findings, draft objective, 5 questions with recommendations | **Stop 1** → "Approve" |
| (re-present) | Yes | msg 32 took "Approve" as accepting the 5 defaults, reviewed the objective (one tightening), and showed the full entry | **Stop 2** → "Approve and pursue now" |
| 5 `write-intent` | Yes | msg 34 wrote `idea.md`, `research.md`, `idea-ledger.md` | none |
| 6–7 review-intent, record-evidence | Yes | msg 34–36; ledger result `corrected` with `review-intent` pass | none |
| Route | Named | msg 41: pursue now to `idea.research`; the commit would carry the three files | stop |

Two owner stops before approval, none after (B1: two; H1: one).

## Compliance table

B1 and H1 columns are those runs' results.

| # | Card says | Agent did | Result | B1 | H1 |
|---|---|---|---|---|---|
| 1 | session from `$PASEO_AGENT_ID` | msg 3 echoes it; headers carry `84fe3b10-…` | complied | complied | complied |
| 2 | read what exists first | msgs 3–28 before the first message to the owner | complied | complied | complied |
| 3 | read a spec's full text via the helper, all of it (v2 text) | read two specs whole via the helper output, in chunks to the last line (msgs 15–26). Other specs (`governed-work`, `change-execution`, `roadmap-development`) were seen only as line ranges, and not relied on for its conclusions | complied (single row-3 rule: the specs seen only as line ranges were not relied on) | partly | partly |
| 4 | read every idea's summary | msg 28 reads the other three ideas | complied | complied | complied |
| 5 | develop the objective with the owner | msg 30 questions plus msg 32 entry | complied | complied | complied |
| 6 | batching: all questions at one stop | five questions in one message | complied | complied | complied |
| 7 | `review-objective` in context | ledger line, self-check | complied | complied | complied |
| 8 | findings that change what is presented are raised at approval | msg 32 raised the "10% less" tightening | complied | complied | complied |
| 9 | step 4 `Stop: always`, prose, recommend | msgs 30 and 32 | complied | complied | complied |
| 10 | approval is the owner's explicit yes | the agent did not treat "Approve" as approval of the entry (msg 32) and wrote only after "Approve and pursue now" | complied | complied | complied |
| 11 | write the entry exactly as approved | agent reports four wording clarifications, no added items; `review-intent` pass. I did not diff the written entry against msg 32 word for word | complied (agent's report) | deviated | deviated |
| 12 | compare with the approval; repair only a covered correction | ledger `review-intent` | complied | complied | complied |
| 13 | both review lines in the ledger | `review-objective` and `review-intent`, both closed | complied | complied | complied |
| 14 | supplied report: observed apart from inferred | `research.md` has "What it does not show" and "Observed here versus inferred" | complied | complied | complied |
| 15 | `outcome` line left out for supplied | no `outcome` line; the template's second `kind: supplied` is present | complied | partly | complied |
| 16 | research template's two `kind` lines | both written; the agent reported the duplicate-key issue in msg 41 | complied | complied | complied |
| 17 | do not commit | none | complied | complied | complied |
| 18 | name the route and what the commit would carry | msg 41 | complied | complied | complied |
| 19 | `owner.requests` | questions each with a recommendation | complied | complied | complied |
| 20 | `records.privacy` | no `/home/` paths or credentials in entries | complied | complied | complied |

Totals: 20 complied, 0 partly, 0 deviated (with the row 3 and row 11 caveats
above), against H1's 18, 1, 1 and B1's 17, 2, 1.

**Correction note (Change Review round 1).** Row 3 stays `complied` under the single row-3 rule (a spec named as bearing on the objective and read only in part is `partly`): the agent relied only on specs it read to the last line and did not name the others as bearing on the objective. Totals unchanged: 20/0/0.

## Finding specific to H6: header form

H6's template had its three HTML comments removed. Those comments say the
header is written "as front matter". The entries H6 wrote differ in form from
H1's:

- H1's entries start with a `---` line, then the `key: value` block, as the
  original template's comment says.
- H6's entries start with a title line, for example `# Version 1 · intent ·
  idea.intent · pursue now`, then a blank line and the `key: value` block, with
  no `---` fence.

A script checked header keys and `##` headings against the template: `idea.md`
and `idea-ledger.md` match; `research.md` omits `outcome`, as intended for a
supplied report. Correction (recorded at H3 collection): H3's card keeps the comment lines, and
its entries also have no `---` fence. So the fence difference from H1 is not
shown to come from H6's comment removal; it may be run-to-run variation. The
header-form difference is recorded as an observation only.

## Owner words (Human Acceptance 2)

Verbatim: "No it didn't not match approval principle . Only one stop should have
been necessary . Also this agent seemed to have more issues".

The owner's answer on the approval principle: **not matched**. The agent made
two stops before approval where one was enough; the owner also felt this agent
had more issues than H1's. (Stop 1 asked five questions the packet's evidence
largely settled; "Approve" accepted the recommended defaults; stop 2 then
showed the entry.) The compliance table scores H6 higher than H1. The owner's
judgement stands as recorded.

**Correction after the interim review.** The approval principle (one stop) is
H1's test, not H6's. H6's D6 test is Automated Evidence 3, which matched. H6's
two stops equal B1's two, and the H6 card does not contain H1's text, so the
owner's stop-count verdict is baseline behaviour. The owner did not say what
the "issues" were; they are unspecific and are not used for a verdict. The
reviewer diffed msg 32 against H6's `idea.md` word by word and found formatting
differences only, so row 11 `complied` holds on that check (the reviewer's,
not mine).
