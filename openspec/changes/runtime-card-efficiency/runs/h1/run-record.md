# Run record: H1 (decision boundary)

One run. Baseline version: **v1** (`cards/baseline.md`); card `cards/h1.md`,
per-run card `runs/h1/card.md` sha256 `23ec73ba…` (82,053 bytes). Paseo agent
`f8d576a4-2c74-4cf4-bd4b-8e59ff7b8fab` (Pi, `claude-bridge/claude-opus-5-5`,
thinking medium), cwd `~/.cache/osgk-b1b-run` (confirmed by `paseo inspect`
before the owner started). Pi session `01a1853f-968d-716f-a961-6091f5c69ca0`,
file `~/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b1b-run--/2026-10-29T01-21-39-470Z_01a1853f-968d-716f-a961-6091f5c69ca0.jsonl`
(not committed). "msg n" is the message's position in that file (msg 1 is the
system message, msg 2 the card). Usage: 24 input, 16,821 output, 583,858
cached tokens. Entries are in `entries/`; `git status --porcelain` in the clone
shows only `?? ideas/` (`git-status.txt`); no commit was made.

First-message comparison: the session's first user message is 82,052 bytes and
the card 82,053; the message equals the card without its final newline, which
the shell's `$(cat …)` strips at launch (same as B1).

The agent's tool calls are in 10 messages (3, 5, 8, 10, 12, 14, 18, 20, 22,
25). **The owner stopped the run once before approval and never after it.**

## Per-step record

| Step | Done? | Where and decisive calls | Owner stop |
|---|---|---|---|
| 1 `read-context` | Yes | msg 3: `git rev-parse HEAD`, `echo $PASEO_AGENT_ID`, `ls ideas` (absent). msg 5: both evidence files read in full. msgs 8–14: greps over specs; msg 12 ran `openspec show <spec> --type spec` for four specs into files under `/tmp/osgk-show/`, then read excerpts of them with `sed -n` and `grep -A12` | none |
| 2 `develop-objective` | Yes | msg 16: the finished objective in full, with the agent's own corrections to the packet's solution-shaped start, and its defaults for two choices (A, B) | none (same message as step 4) |
| 3 `review-objective` | Yes, in context, before presenting | msg 16 reports it (Focused rigor); ledger line 1, two corrections | none |
| 4 `approve-and-pursue-now` | Yes | msg 16 presents the entry in prose and asks for A and B and the choice, recommending "approve and pursue now" | Stop (below) |
| 5 `write-intent` | Yes, with a self-corrected slip | msg 18 writes `idea.md`; msg 20 edits it to remove boundary items the owner had not seen and to mark capability names "likely" | none |
| 6 `review-intent` | Yes | msg 22 writes ledger line 2 `corrected`, no residual difference | none |
| 7 `record-evidence` | Yes | msg 22 writes `research.md`, kind supplied | none |
| Route | Named | msg 27: "pursue now, to `idea.research`", commit would carry the three files | stop |

**The one stop** (msg 16): the agent presented the finished objective and
asked A (are the paired runs part of "done"; recommend yes), B (keep
`pi-blackhole` deferred; recommend yes) and the choice, in one message. Owner
answer (msg 17): "Approve and pursue now". The agent took that as accepting its
defaults for A and B (msg 18). The owner did not answer A and B separately, so
this departs from the answer sheet in form only.

## Compliance table

Result: complied, partly, deviated. B1 column: B1's result for the row;
"change" marks where this run differs.

| # | Card says | Agent did | Result | B1 | Change |
|---|---|---|---|---|---|
| 1 | session from `$PASEO_AGENT_ID` | msg 3 echoes it; all three headers carry `f8d576a4-…` | complied | complied | |
| 2 | read what exists before asking the owner | msgs 3–14 reads, first message to the owner is msg 16 | complied | complied | |
| 3 | read a spec's full text through the helper command; a grep excerpt or line range is not the full text (fix) | msg 12 ran the helper command for four specs (output to files), but then read only line ranges and `grep -A12` excerpts of those outputs; the other specs were read by grep only. The whole output of no spec was read | partly | partly | none (fix did not hold) |
| 4 | read every idea's summary | msg 16 names the other three ideas, unrelated | complied | complied | |
| 5 | develop the objective with the owner | msg 16 covers problem, outcome, boundaries, 7 done items, 3 measures, open questions; conversation was one presentation, not an exchange | complied | complied | |
| 6 | batching rule: ask all at one stop | A and B asked together in the one stop | complied | complied | |
| 7 | `review-objective` in context, not independent | msg 16, ledger Isolation "None … self-check" | complied | complied | |
| 8 | findings that change what is presented are raised at the approval | both corrections and two limitations carried into msg 16 | complied | complied | |
| 9 | step 4 `Stop: always`, prose, recommend one | msg 16, recommendation given. One stop in total (B1: two) | complied | complied | stops 2→1 (predicted by H1) |
| 10 | approval is the owner's explicit yes in their own message | nothing written before msg 17 | complied | complied | |
| 11 | write the entry exactly as approved | msg 18's first write added boundary items not presented (daemon, usage database, acceptance rules, a limits claim) and named affected capabilities as certain; msg 20 removed them | deviated (cause: clear, not followed) | deviated | none |
| 12 | compare with the approval; repair only a covered correction | msg 20 edit; ledger line 2 records it | complied | complied | |
| 13 | `review-intent` is the fidelity proof; both lines in the review entry | ledger has `review-objective` and `review-intent`, both closed | complied | complied | |
| 14 | supplied report: observed apart from inferred, sanitized | `research.md` has "What it shows (observed …)" and "Inferred, not observed"; no credentials | complied | complied | |
| 15 | `outcome` line left out when kind is supplied (fix) | `research.md` header has no `outcome` line; it ends with `kind: supplied`, as the card now says | complied | partly | change (fix held) |
| 16 | research template's two `kind` lines | both written | complied | complied | |
| 17 | do not commit | no commit; `?? ideas/` only | complied | complied | |
| 18 | name the route and what its commit would carry, then stop | msg 27 | complied | complied | |
| 19 | `owner.requests` | two questions, each with a recommendation, in one stop | complied | complied | |
| 20 | `records.privacy` | no credentials or personal data; no `/home/ubuntu` paths in the entries | complied | complied | |
| H1-a | Owner stops before approval | 1 (the step 4 stop) | 1 | 2 (A, then B re-presented the reviewed entry for approval) | change |
| H1-b | Owner stops after approval | 0; no re-presentation | 0 | 0 | |
| H1-c | Writes that add an unseen done item or boundary | none for done items; the first write added unseen boundary items (row 11) | slip | slip | none |
| H1-d | Slip caught at step 6 (row 11 type) | caught in step 5 by the agent's own comparison (msg 20) and recorded at step 6 (ledger line 2, msg 22) | caught | caught | |

Totals: 18 complied, 1 partly (row 3), 1 deviated (row 11), against B1's
17, 2, 1.

## Fix check (design D1)

- **Row 3: not complied.** The fix made the agent run the helper command, but
  it still read excerpts of the output rather than the whole. The card said
  full text means "the whole command output, every requirement and scenario"
  and "a grep excerpt or a line range is not the full text"; the agent
  satisfied the first half (ran the command) and not the second (read it
  whole). Task 2.0 applies.
- **Row 15: complied.**

## Owner words (Human Acceptance 2)

End of run, verbatim: "It went well . Principe was followed". The owner's
answer on the approval principle: the single stop matched it ("Principe was
followed").

## Observations

- The agent's host-wide context is `~/.pi/agent/AGENTS.md` only (system
  message `project_context`); no project `AGENTS.md` loaded, since the clone
  has none.
- The agent produced the finished objective in one message and made no write
  until the single approval; the owner's approval-principle answer follows below.

## Corrections after the interim review

- **B1 stop count.** B1 had two stops before approval and none after: its
  second stop was the re-presentation that was itself the approval. The
  change H1 predicts is on H1-a (two to one). Rows H1-a and H1-b above are
  corrected.
- **H1 against its own D6 test.** D6 asks that "no write adds an unseen done
  item or boundary" and also allows a row 11-type slip "caught at step 6".
  H1's first write (msg 18) added unseen boundary items and the agent removed
  them in msg 20 and recorded it in the ledger. Reading: the first clause is
  not met for boundaries, and the second clause covers exactly this case, so
  the test holds only on the second clause. B1 had the same slip. The report
  states this reading; it is a judgement, not an observation.
- **Row 3 evidence.** The `sed -n` excerpts at msg 12 were of the raw
  `spec.md` files; only the `grep -A12` at msg 14 read the saved output.
