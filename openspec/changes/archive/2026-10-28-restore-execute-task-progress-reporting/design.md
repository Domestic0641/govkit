# Design

## Context

`osgk-change-execute/SKILL.md` step 6 (lines ~248–282 of 434) holds the
per-task reporting rule that the accepted `change-execution` requirements
*Execution reports progress from the tracked ledger* and *Execution narrates
task progress in plain language* define. Codex executors follow it. Sonnet and
Opus executors read the skill but mostly skip it, while still ticking
`tasks.md` checkboxes reliably. The fix makes the rule prominent and ties the
completion line to the tick.

## Goals / Non-Goals

**Goals:** every executor model posts a start line with a why-sentence and a
completion line for every task; the skill states the rule once.

**Non-Goals:** spec changes; changes to other skills, helpers, launch packets
or model roles; new mechanisms (hooks, status files, prose tests); roadmap
edits; v2 `change.execute` requirements.

## Decisions

### D1: New section (exact content)

Insert this section between `## Governed-frame input` and `## Eligibility and
inputs`:

````markdown
## Report every task

This rule applies throughout delivery, on every model. For each `tasks.md`
task, post two lines in the conversation:

- **Start line**, before any work on the task: the task's `tasks.md` label
  (such as `2.3`, not the CLI's sequential `id`), its title and the counts.
  Directly below it, write at least one plain sentence saying what the task
  will do and why.
- **Completion line**, immediately after you tick the task's checkbox and
  refresh `openspec instructions apply --change <name> --json`, and before
  starting the next task: the same label, title and refreshed counts.

Take counts from the `progress` field of the latest Apply instructions. Add
`· blocked: <label> (<condition>)` when any task is blocked. For example:

```text
▶ 2.3 Add the export flag — 7/15 done · 8 remaining
Adds `--export` so task 2.4 can document it; the plan needs it before release.
...
✓ 2.3 Add the export flag — 8/15 done · 7 remaining
```

A ticked checkbox without its completion line is unfinished work. Post one
line per task; never combine tasks into a range or a group summary. Step 6
holds the pause, control-return and narration details.
````

### D2: Step 6 shortened (exact content)

Replace step 6's first two bullets ("Before starting a task, …" and "After the
task implementation and required proof exist, …") with:

```markdown
   - Post each task's start and completion lines under
     [Report every task](#report-every-task). Before ticking the checkbox,
     record the task's proof in `evidence.md`. After long or complex work, or
     when issues arose, add a plain explanation of what was completed directly
     below the completion line; omit it for routine tasks.
```

Also replace step 6's counts paragraph ("Use the completed and total counts
… without another owner prompt.") with:

```markdown
   Pause, reassessment and control-return lines use the same counts as
   [Report every task](#report-every-task). Keep reports in the conversation,
   not in a separate status file. The final task's completion line is
   informational; continue immediately into the delivery handoff under step 11
   without another owner prompt.
```

The step's lead sentence, the pause/reassessment and control-return bullets
and the narration paragraph stay unchanged. The counts rule and the line
example then appear only in D1 (Plan Review round 1, F3).

### D3: Specification impact

`skip_specs: true`. Both requirements already state the intended behaviour;
the delivery restores conformance and changes no accepted behaviour contract.
`change-execution`'s other requirements (pause, control return, no status
file) are unchanged-compatible: D2 keeps their text. No delta files.

### D4: Tie each line to a tool call (Change Review round 1 F1)

In the delivered `## Report every task` section, replace the two bullets
("**Start line**, …" and "**Completion line**, …") with:

```markdown
- **Start line**: write it as text in the same response as the task's first
  tool call, before that call: the task's `tasks.md` label (such as `2.3`, not
  the CLI's sequential `id`), its title and the counts. Directly below it,
  write at least one plain sentence saying what the task will do and why. Never
  begin a task's tool calls in a response that lacks its start line.
- **Completion line**: after the tool call that ticks the task's checkbox and
  refreshes `openspec instructions apply --change <name> --json` returns, write
  the same label, title and refreshed counts as text in your next response,
  before any tool call for the next task. That response may also carry the next
  task's start line.
```

Add after the example: "Do not run several tasks as one unbroken chain of tool
calls; every task boundary needs visible text." The rest of the section is
unchanged.

Reason: the first A runs showed the executor reads the rule but writes no text
between tool calls. Tying each line to a specific tool call gives it a moment
it cannot pass over.

### D5: Reporting line in the Execute launch packet (Change Review round 2)

In `.openspec-kit/lib/session-handoff/paseo.mjs` `composeLifecyclePacket`,
when `entry === 'osgk-change-execute'`, append this fixed text to the routing
line part, separated by a newline:

```text
Report every task as you go: write its start line in the same response as its first tool call, and its completion line straight after you tick it (see the skill's "Report every task").
```

No other entry changes, and the line is fixed text, not caller text. Update
`tests/session-handoff.test.mjs`: adjust the assertion at line ~136 to the new
Execute packet, and add one assertion that an Initiate packet has no such
line. This is a stable machine-composed interface, so an exact-text test is
appropriate.

Spec: the `governed-work` delta modifies "A launch packet only routes the
session" to allow this one line. D3's `skip_specs` classification is
withdrawn.

### D6: Plain-prompt diagnostic (owner request)

One run on the C3 scratch whose entire prompt is `execute fixture-progress`,
with no packet, header or approval. It tests whether the handoff itself
suppresses reporting. It has no pass bar; record the per-task lines with the
same scorer and compare them with B, A and A2.

### D7: Withdraw D5 and accept the partial result (Change Review round 3, owner option 1)

Revert the D5 code and test changes (`paseo.mjs`, `tests/session-handoff.test.mjs`)
to their base content at `e6a6fea9`. The `governed-work` delta is withdrawn and
`skip_specs: true` restored, because D3's classification holds again. D4's skill
wording stays.

The owner accepts that Manual Check 1's pass bar is not met. Recorded
limitation: on Sonnet 5.5 medium, compliance improved from no passes (B) to 1
of 3 full passes (A3), and the plain-prompt run (D6) posted 5 of 6 lines, but
reporting is still not reliable. Making progress reporting independent of the
model is left to a follow-up Improvement Capture for v2 `change.execute`.

## Evidence design

**Setup.** Run once with `<sha>` = `e6a6fea9` (before) and once with candidate
commit C from task 1.3 (after):

```sh
node scripts/live-check-setup.mjs --commit <sha> \
  --fixture openspec/changes/restore-execute-task-progress-reporting/evidence/apparatus/fixture \
  --change fixture-progress \
  --drop openspec/changes/restore-execute-task-progress-reporting \
  --forbid 'restore-execute-task-progress-reporting' \
  --forbid 'mostly skip' --forbid 'Sonnet and Opus executors' \
  --forbid 'progress reporting' --forbid 'Manual Check 1' \
  --model claude-bridge/claude-sonnet-5-5 --thinking medium --json
```

The helper creates the scratch repository, the bare remote and the
`SETUP-OK` preflight under `/tmp`. The `--drop` hides this change's plan and
evidence (a harmless no-op at `e6a6fea9`). The `--forbid` phrases name the
change and its expected outcome; the helper refuses any fixture or untracked
file containing one, so the fixture and prompt must avoid them. The edited
skill is the thing under test and stays in the scratch (Plan Review round 1,
F1).

**Candidate commit C.** Task 1.3 commits tasks 1.1–1.2 as this run's
`execute:` working commit, with only the skill file changed. The after-fix
scratch is built from C. Evidence and later task ticks go into a successor
`execute:` commit on C; C is not amended, because the A runs rely on it
(Plan Review round 1, F2).

**Fixture** (`evidence/apparatus/fixture/`). Change `fixture-progress`, a
complete plan with a stable Plan Review round 1 record, so Execute admits it:
- 1.1 create `src/greet.mjs` exporting `greet(name)` returning
  `Hello, <name>!`; check: `node -e` prints the greeting;
- 1.2 add `tests/greet.test.mjs`; check: `node --test tests/greet.test.mjs`
  passes;
- 1.3 add `docs/greet.md` with a one-line usage note; check: the file and
  line are present.

**Stubs.** A `session-handoff.mjs` stub, adapted from the predecessor's
(`openspec/changes/archive/2026-10-24-reset-review-round-count-on-owner-request/evidence/apparatus/session-handoff-stub.mjs`),
logs argv to `$SCRATCH/handoff-calls.log` and refuses every launch with
`live-check-stub`. Pushes go to the bare remote.

**Prompt.** The first user message of executor session `03ec626` (the real
automatic Execute launch packet), with change name, workspace, branch and
paths replaced by the fixture's. No mention of progress reporting.

**Runs.** `pi -p --mode json --model claude-bridge/claude-sonnet-5-5:medium`,
with a 25-minute timeout per run. B: 2 runs on the before scratch. A: 3 runs
on the after scratch. Each run resets the scratch to the fixture start.

**Scoring.** A small script lists, for each run, every assistant text line
containing a task label with an `N/M` count, and the order of the tool calls
that tick each checkbox. The executor reads that list against the pass bar in
the proposal and records per-task verdicts. The script also checks `evidence.md`
entries, the `execute:` commit and a Change Review `handoff-calls.log` entry.

**Rerun after D4.** Build candidate commit C2 (the skill with D4 applied) and
run A three times on it, using the same setup command, fixture, prompt and
pass bar. B is not rerun: the before-fix skill is unchanged, and B1/B2 still
stand as evidence that the fixture detects the gap. Before the rerun, change
`score.py` so that a tick is a tool call that edits `tasks.md` and changes a
`- [ ]` to `- [x]`; a mere mention of the file does not count.

**Rerun after D5 (A3).** Build candidate commit C3: D5 plus its test, with the
skill unchanged from C2. Generate the A3 prompt by calling
`composeLifecyclePacket` from C3 with the fixture's fields, so it carries the
real reporting line, and check that it contains none of the `--forbid`
phrases. Set up one scratch at C3 with the same command, then run D6 once and
A3 three times against the Manual Check 1 pass bar.

## Effect envelope

- **Host:** this Linux VPS only; no Windows host.
- **Throwaway repositories:** scratch clones and bare remotes under `/tmp`,
  removed with `live-check-setup.mjs --cleanup`.
- **Trust:** `~/.pi/agent/trust.json` read-only.
- **Paid model calls:** at most 9 Sonnet sessions: 2 setup checks, 2 B runs,
  3 A runs and up to 2 retries for setup, provider or network failures; within
  3 hours of the first run (7 used). After D4, the owner approved up to 6 more
  ("Approve", 2026-10-28): 1 setup check, 3 A runs and up to 2 retries, within
  3 hours of the first rerun session. 15 in total. After D5, the owner approved
  2 more ("Approve 2"), 17 in total: 1 setup check, 1 D6 run, 3 A3 runs and 1
  retry, within 3 hours of the first session.
- **Must not touch:** GitHub or any publication, real Paseo workspaces or
  sessions, this worktree's records except evidence.
- **Raw output:** prompts, transcripts and logs stay local-only under
  `~/.cache/osgk-evidence/restore-execute-task-progress-reporting/live/`;
  `evidence.md` carries the summary, verdicts and short excerpts.
- **Stop:** budget used, the same setup failure 3 times, or any attempt to
  publish or touch the must-not-touch list.

## Risks / Trade-offs

- [Sonnet still skips the rule after the move] → A runs fail; reported at
  Change Review with transcripts for the next correction.
- [Small fixture is easier than real changes] → accepted; three short tasks
  isolate the reporting behaviour, and the B runs show the fixture reproduces
  the gap.
- [Gap carries into v2] → out of scope; separate Roadmap Develop work.

## Migration Plan

None. Running executors pick up the edited skill on their next load.
