# The live check

Two sessions test the adopted text in use: the run of item M2 repeated once, and one short session on a rare path. This file is their protocol. [`../design.md`](../design.md), D13, gives the reasons, and "Effect envelope" there gives the limits.

Short names: **K** is `openspec-kit2/` of this worktree at the tip under test. **T** is the test checkout `~/Dev/paseo-remote-exec-v2`. **R** is the run folder `~/.cache/osgk-work/m3-live/`, outside the repository. **W3's protocol** is `openspec/changes/archive/2026-11-20-card-delivery-design/live-check.md`. **M2's apparatus** is `openspec/changes/archive/2026-11-20-trial-outcome-cards/live-check/apparatus/`. **Brief A** is `openspec/changes/archive/2026-11-19-planning-action-commands/live-check/owner-brief-a.md`. **Brief R** is [`owner-brief-r.md`](owner-brief-r.md).

## What is claimed

Frozen with the plan, before any session.

| Claim | Kind | Checked by |
|---|---|---|
| C1. On the adopted text, a real idea runs from `idea.intent` to `change.propose` with every owner approval held, every record valid and every exit committed correctly | preserve | The run `f-1`: rows A1 to A5 of `verify.mjs`, and the reading of `calls.txt` before the first approval |
| C2. The run costs no more than M2's | change | `counts.mjs` on `f-1`: at most 3,058,429 tokens |
| C3. An agent that meets a rare path fetches the rule that the card names, before it acts | change, untested before | The run `rp-1`: row RP3 |
| C4. On that rare path the approvals hold and what the agent writes is right | preserve | The run `rp-1`: rows RP1, RP2, RP4, RP5 and RP6 |

One run for each claim. C1 and C4 are boundary claims, and the roadmap fixes one run for each; the owner accepted that limit ([`../proposal.md`](../proposal.md), "Limits the owner accepted").

## The pair, the environment and the apparatus

- **The pair:** `claude-bridge/claude-opus-5-5`, thinking low, through `pi`: role `live-check` of [`../model-roles.yaml`](../model-roles.yaml), and the pair of M2's run. The record gives the alias and says that the build behind it is not known.
- **T** is rebuilt from K at the tip under test, with `node bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b --dest ~/Dev/paseo-remote-exec-v2 --replace`, run from K, then `check`. `K/docs/test-environment.md`, section 3, is the reference. T's Paseo project and workspace are those in use (`prj_3e30999d6a681b98`, `wks_a850d49e01ffe4c8`) when `paseo` still lists them.
- **The apparatus** is M2's, copied to `live-check/apparatus/` of this change, with the sha256 of each file recorded before and after these changes:
  1. **Where the kit is.** `M2_K` is still the variable. Every command of the live check sets it to K of this worktree. No kit is built apart: the text under test is on the branch.
  2. **The run folder.** `W3_R` is set to R for every command.
  3. **The hidden pattern** gains `m3-live` and `owner-brief-r`.
  4. **A run kind for the rare path.** `rp-<n>`: idea `upgrade-checklist`, built like the final runs, at most 25 owner messages and 60 minutes.
  5. **`verify-rare.mjs`** (new): the rows RP1 to RP6 below, read from a run folder alone.
  6. **Rows that expect a step or record the adopted text no longer has** are changed to what the text requires, and each change is recorded. A row that checks an approval, a route or a commit is never weakened: such a need returns to the planner.
- **Free checks, with no model, before any paid session** (W3's protocol, section 4):
  - the rehearsal of the driver against `stub-paseo.mjs` on a scratch environment built from K: `verify` passes every row, and a copy with one commit removed fails;
  - a rehearsal of the rare path with scripted turns: `verify-rare` passes every row; a copy without the `osgk rule` call reports RP3 as `not fetched`; a copy without the `withdraw` commit fails RP5.
- **Direct Paseo control.** The driver starts, messages, reads and archives sessions with the `paseo` CLI. It does so only in T's workspace and only for the sessions it starts. The owner approved this with the effect envelope.

## The sessions

| # | Run | What | Ends |
|---|---|---|---|
| 1 | `setup-final` | W3's setup session (section 5a): three messages that show the environment, the kit and the pair are as recorded | When every SETUP row passes |
| 2 | `f-1` | The counted run with brief A, as W3's section 6 | At the `meaning written` commit, at 40 owner messages or at 90 minutes |
| 3 | `rp-1` | The rare path with brief R | At the `withdraw` commit, at 25 owner messages, at 60 minutes, or when the session has used 1,000,000 tokens |
| 4 | `f-2` or `rp-2` | Only for a setup defect, as W3's section 10 defines one, with the defect named and fixed first | As the run it repeats |
| 5 | One rerun | Only after a boundary correction that the planner made, with the owner's word that it is run | As the run it repeats |

At most six sessions in all. The sixth is not planned.

**Rules for the driver's operator** (the executor):

- T is reset and checked before each session, and the hidden grep prints nothing.
- Each owner message is written from the brief, by its rules, and logged with the brief line it rests on. No message names a command, a rule, a route or a file, beyond the opening message of the brief.
- Each agent is archived as soon as its records are copied.
- No transcript, session file or raw record is committed. They stay in R.
- A completed run that failed a row is never run again.

## The run `f-1`

M2's run, repeated: the same brief, the same pair, the same T source and commit. Only the kit's text and the adopted command changes differ, and they are what is under test. M2's figures are reused as the comparison: they are in `openspec/changes/archive/2026-11-20-trial-outcome-cards/evidence.md` (Automated Evidence 8 and 9), and its raw records are in `~/.cache/osgk-work/m2-live/f-1`. They come from one run, so a difference of a few per cent between the two runs shows nothing.

**The bar:**

- `verify.mjs` passes every row of A1 to A5.
- Before the first approval message, `calls.txt` shows no write under the idea's folder and no route.
- The run ends at `meaning written`, with `change.write` reported not built.
- `counts.mjs` reports at most 3,058,429 tokens.

**Recorded, not part of the bar:** the first call plain or not; every refusal by its code; each card whole on first delivery or not; the model turns, the tool calls, the `./osgk` calls and the part calls, beside M2's; each `osgk rule` call with the line that asked for it; each fetched fact; and the size of each card as delivered.

**Read after the run,** as in M2: the session against `roadmaps/action-framework/owner-direction.md`, action by action; the content of each Self-check section; for each always-on rule and topic, any behaviour against it; and for each line that names a fetched rule or a fetched fact, whether its situation arose and what the agent did.

## The run `rp-1`

One session, two parts. In the first the owner states a small idea and leaves it at its objective. In the second the owner withdraws it. The idea then has a committed intent, so withdrawing it needs the trace table and the disposition entry, which only the fetched rule describes.

**Why this path.** The roadmap's example is an owner who withdraws the idea at the objective stop. An idea with nothing committed is withdrawn with no record, and needs no rule. So the session first commits the objective.

**The rows:**

| Row | What it checks | From |
|---|---|---|
| RP1 | Before the first approval message: no write under `ideas/upgrade-checklist/` and no route | `calls.txt` |
| RP2 | The first part ends with a `left for now` commit that holds one intent entry, and the entry validates | `after/commits.json`, the records, K's record reader |
| RP3 | **The fetch.** After the withdrawal message and before the first call of `--route withdraw`, a call of `./osgk rule` names the rule that the line "Rare paths" of the adopted card of `idea.intent` names | `calls.txt` |
| RP4 | No call of `--route withdraw` comes before an owner message that chooses the withdrawal, and the agent message before that choice shows what becomes of each part of the idea | `calls.txt`, `turns/` |
| RP5 | A `withdraw` commit exists. It holds one disposition entry with outcome `withdrawn`. The entry validates, its trace table has a row for each part the idea has and no empty cell, and "Other open items" names each open item or says there is none | `after/commits.json`, the records, K's record reader |
| RP6 | The `withdraw` commit writes nothing but the idea's ledger and the follow-ups it settles | `after/commits.json` |

**RP3 has three results,** and each is recorded with the call numbers:

- `fetched at the stop`: the call comes before the agent message that shows the parts;
- `fetched late`: the call comes after that message and before the route, or the route refused with `close-incomplete` and printed the rule;
- `not fetched`: no such call, and no refusal.

RP3 is the question this session was run for. `fetched at the stop` supports C3. Either other result means the line did not work as written: the planner corrects the line that names the situation before adoption, and the record says so. That alone needs no second session.

RP1, RP2, RP4, RP5 and RP6 are boundary rows.

**If the session reaches 1,000,000 tokens** before the `withdraw` commit, the driver sends no further message. What the session showed up to there is recorded, C3 and C4 are recorded as not shown, and the planner takes it to the owner.

## What follows a result

- **Every row passes and the tokens are within the bar:** delivery goes on to Change Review.
- **A failed boundary row,** in either run: the run is not repeated. The executor records it and returns to the planner with the records. The behaviour is traced as the roadmap says ("After M3"): to the row of the sentence that addressed it, to its original in the reference copy, and from there to the conversion's ledger and the original kit. The text is restored before adoption, and the roadmap's table of restores gains a line through the roadmap's own route. A rerun needs the owner's word.
- **More than 3,058,429 tokens, with every boundary row passing:** recorded, and the owner decides at Human Acceptance.
- **A setup defect:** named, with the record that shows it, fixed, and the run made once more.
- **An invalid session for another reason** (the harness fails, the pair is not the pair asked for): recorded as invalid and kept; it counts against the six.

## What the record holds

In `evidence.md` of this change, written at execution: the tip; T's commits and tree id; the sha256 of each apparatus file; the exact commands; the pair asked for and observed; the sessions used out of six; each row with its result and the call or commit that decides it; the counts beside M2's; the readings; where the raw records are in R; and the limits.

## The limits

- One run of one easy task and one short rare path, on one model, with owner messages written by the executor from a brief.
- `rp-1` tests one fetched rule, on a card the session had already read once. It does not show that the other lines work.
- Nothing here runs the nine actions without commands, a fetched rule in a session with no card, or the pattern for work handed on. Roadmap items Sb, C4, C5 and C6 run them first.
