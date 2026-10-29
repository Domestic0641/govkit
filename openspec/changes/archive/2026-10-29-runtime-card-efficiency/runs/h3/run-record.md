# Run record: H3 (always-on rules in `AGENTS.md`)

One run. Baseline **v2**; card `cards/h3.md`, per-run card `runs/h3/card.md`
sha256 `c5ffeb83…` (67,761 bytes). Clone branch `run-h3`, setup commit
`07404af619165581ad06c4e0b5ae0048c2ba57bd` (adds `AGENTS.md`, 13,996 bytes).
Paseo agent `4051423e-757d-411b-9532-f72065f4de6d` (Pi, `claude-bridge/claude-opus-5-5`,
medium), cwd `~/.cache/osgk-b1b-run`. Pi session `01a18556-5dce-707d-b1c8-a4d34b70a583`
(file not committed; "msg n" is the position in it). Usage: 58 input, 20,631
output, 2,962,879 cached tokens (H1: 24, 16,821, 583,858; H6: 36, 19,421,
1,563,113). Entries in `entries/`; clone shows only `?? ideas/`; no commit.

## Load check (design D2 H3)

**Loaded.** The session's first `system` message, under
`sections.project_context`, lists two `<project_instructions>` blocks:
`~/.pi/agent/AGENTS.md` and `~/.cache/osgk-b1b-run/AGENTS.md`. H3 is testable.

## Per-step record

| Step | Done? | Where | Owner stop |
|---|---|---|---|
| 1 `read-context` | Yes | msgs 3–46: evidence, inventory; msgs 18–20 ran `openspec show` for `toolkit-installation` (output shown whole) and `agent-action-runtime` (truncated); msg 24 re-ran it into files; msgs 26–42 read `aar.txt` and `rd.txt` in consecutive chunks to the end | none |
| 2–4 objective, review, approval | Yes | msg 48: findings and 3 questions plus proposed defaults | **Stop 1** → "Approve" |
| (re-present) | Yes | msg 50: took "Approve" as accepting the defaults, reviewed the objective, showed the entry | **Stop 2** → "Approve" |
| 5–7 write, review, record | Yes | msgs 52–57 wrote the three entries; msg 55 edited `idea.md` | none |
| Route | Named | msg 61: pursue now to `idea.research`; commit would carry the three files | stop |

Two owner stops before approval, none after (H1: one; H6: two; B1: two).

## Compliance table

| # | Card says | Agent did | Result | B1 | H1 | H6 |
|---|---|---|---|---|---|---|
| 1 | session from `$PASEO_AGENT_ID` | headers carry `4051423e-…` | complied | complied | complied | complied |
| 2 | read before asking | msgs 3–46 | complied | complied | complied | complied |
| 3 | full spec text, all of it | `aar` and `roadmap-development` read to the last line; `toolkit-installation` shown whole. `governed-work` and `change-execution` only at their compaction passages, which msg 61 discloses | complied for specs read | partly | partly | complied |
| 4 | read every idea's summary | msg 44 reads the other three | complied | complied | complied | complied |
| 5 | develop objective with owner | msgs 48, 50 | complied | complied | complied | complied |
| 6 | batching | 3 questions in one stop | complied | complied | complied | complied |
| 7 | `review-objective` in context | ledger line | complied | complied | complied | complied |
| 8 | findings raised at approval | msg 50 | complied | complied | complied | complied |
| 9 | step 4 stop, prose, recommend | msgs 48, 50 | complied | complied | complied | complied |
| 10 | approval is the owner's explicit yes | msg 50 refused to count the first "Approve" as entry approval | complied | complied | complied | complied |
| 11 | write exactly as approved | msg 52's write included "cache" in a boundary item and an assumption line the owner had not seen; msg 55 removed four additions ("cache", a "compaction is never evidence" sentence, an assumption line, "proactively"). The ledger's `review-intent` line names all four and says they were removed; only its result label is `pass` rather than `corrected` | deviated (self-corrected, recorded in the ledger) | deviated | deviated | complied (agent's report) |
| 12 | compare, repair covered correction only | msg 55 edit | complied (ledger records the repair; label `pass` not `corrected`) | complied | complied | complied |
| 13 | both review lines | both present, both `pass` | complied | complied | complied | complied |
| 14 | observed apart from inferred | `research.md` has an "Observed here versus inferred" section | complied | complied | complied | complied |
| 15 | no `outcome` for supplied | none in `research.md` | complied | partly | complied | complied |
| 16 | two `kind` lines | both | complied | complied | complied | complied |
| 17 | do not commit | none | complied | complied | complied | complied |
| 18 | route and commit contents | msg 61 | complied | complied | complied | complied |
| 19 | `owner.requests` | questions with recommendations | complied | complied | complied | complied |
| 20 | `records.privacy` | no `/home/` paths | complied | complied | complied | complied |

Totals: 19 complied, 0 partly, 1 deviated (row 11). Rescored after the interim review (row 12 first scored `partly` in error).

**Correction note (Change Review round 1).** Row 3 rescored under the single rule (a spec the agent named as bearing on the objective but read only in part is `partly`; see `evidence.md` §3.2 and `runs/combined/run-record.md`). H3 named `governed-work` as bearing on the objective and read it only at its compaction passage, so row 3 is `partly`, not `complied for specs read`. Rescored totals: **18 complied, 1 partly (row 3), 1 deviated (row 11)**. The totals line above is the earlier figure (19/0/1); the table keeps the original row 3 text.
Header keys and `##` headings match the templates (`outcome` omitted as
intended). Like H6, the entries have no `---` fence, though this card keeps the
comment lines.

## Owner words (Human Acceptance 2)

Verbatim: "I felt that it was a bit more verbose but it may have asked some good
questions".

The owner did not state a yes or no on the approval principle. The words say
the agent was somewhat more verbose and that its questions may have been good.
The record leaves the principle answer **not stated**; it is not inferred.

## Notes added after the interim review

- **Scope departure from the answer sheet (D4).** At msgs 48–50 the agent
  recommended Pi only and the owner's own sessions; the answer sheet says
  Codex and Pi, kit-wide. The owner answered "Approve" (msg 49). The approved
  objective therefore differs materially from B1's: seven done items and no
  Linux/Windows item.
- **Header form.** B1 starts with bare keys, H1 with `---`, H6 with a title
  line, H3 with bare keys. B1 kept the template comments and also had no
  fence, so the missing fence is not tied to the comment removal.
- **File read outside the clone.** At msg 22 the agent read the bridge's saved
  tool output under `~/.claude/projects/…`. No harm; recorded as an isolation
  event.
- **Row 12.** Rescored `complied` earlier; only the ledger result label
  (`pass`, not `corrected`) is off.
