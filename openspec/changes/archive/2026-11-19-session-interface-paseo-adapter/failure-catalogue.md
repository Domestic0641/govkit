# Failure catalogue: today's session helper

The roadmap asks this change to begin with a survey of how today's helper
(`.openspec-kit/bin/session-handoff.mjs`) fails in use, and to keep a
catalogue. For each failure mode the catalogue gives how often it
happened, what the owner had to do by hand, and whether the design
prevents it, reports it with a recovery, or leaves it open. The change's
proof is measured against it: each row is shown handled, by a live run or
by a check, or is returned to the owner as a named gap.

"The design" below means the adopted text of `openspec-kit2/framework.md`
with this change's two gap fixes (`design.md`, D7).

## Method

The survey read every Pi session record on the kit's host: 3,393 files
under `~/.pi/agent/sessions`, from 2026-08-07 to 2026-11-19. Three scripts
in [`survey/`](survey/) did the reading:

- `extract.py` pairs each tool call that runs the helper's `start`,
  `return`, `close-source`, `mark-planner` or `review-poll` with its
  result. For each session the helper started, it keeps the packet, the
  later owner messages and the last reply.
- `tally.py` counts the calls by operation, status and reason.
- `sessions.py` counts the helper-started sessions that ended with nothing
  delivered onward.

Run them in that order, in an empty folder outside the repository:
`python3 -I extract.py`, then `tally.py`, then `sessions.py`. The
scripts write their outputs into the folder they are run in. The
outputs hold private session text, so they stay outside the repository
and are not committed. What `tally.py` and `sessions.py` printed on
2026-11-19 holds only counts and is kept in
[`survey/results.txt`](survey/results.txt).

The owner was shown a first pass of these counts before the plan was
written: 204 of 787 executor sessions, and 36 of "about 145" returns
(`confirmed-meaning.md`, message 5). The numbers below come from running
the three scripts as they are kept here. `sessions.py` counts a session
as an executor's when its packet names `osgk-change-execute`, which
finds 40 more than the first pass and one stranded session fewer. The
`return` calls are 157, of which 146 could be classified. Both passes
give a quarter for each. The survey also read the "Why" of the fifteen
archived changes that built or fixed the helper, from
`2026-10-15-offer-paseo-session-handoffs` to
`2026-11-16-fix-work-return-to-change-executor`, and the three open
improvement packets about it (`proposal.md`, "Origin and roadmap trace").
Rows F14 to F18 come from those changes and have no count of their own
in the records.

## Limits

- The counts are approximate. Of 2,928 `start` calls, 775 had their
  output piped or cut and could not be classified.
- "Nothing delivered onward" includes sessions the owner worked in
  directly, which needed no delivery. The survey did not separate them,
  so the true count of stranded sessions is lower.
- The figure for work sessions (179 of 268) overstates more than the
  figure for executors. Work sessions are started by projects' own
  controllers and by the kit's launch tests; some of them report through
  files that the controller reads, and those had no return call to
  count. Until 2026-11-09 the helper had no return route for a work
  session at all. The figure is kept because it shows the same pattern,
  and no conclusion rests on its size.
- A tool call that appears in more than one record is counted once.
- This host only. Sessions on the owner's other hosts were not read.

## The catalogue

Each row's last column names its proof. `IF-n` is group n of
`openspec-kit2/bin/check-interface.mjs` (`design.md`, D12). `S-n` and
`V-n` are scenarios of [`live-check.md`](live-check.md).

| # | Failure mode | How often | What the owner did by hand | The design | Proof |
|---|---|---|---|---|---|
| F1 | A worker ends its turn and tells nobody | 203 of 827 executor sessions (25%) ended with nothing delivered onward: 98 said "Complete", 44 asked for an approval in their own session, 22 were blocked, 17 ended in an error, 12 were aborted, 10 other. Of 268 work sessions, 179 | Noticed that nothing came back, opened the planner and prompted it: "Check the executor . It stopped" (2026-11-17), "Check the worker" (2026-11-18), "Continue it stopped twice" (2026-10-29) | **Prevents**, with gap fix 1: a started session whose turn ends without a return tells its caller once, with its last reply. A worker's question also goes back through the planner (`sessions.owner-questions`) | IF-6; S-3; V-4 for today's behaviour |
| F2 | A return finds the planner in a turn | 21 of 146 classified `return` calls (`planner-busy`) | Waited, then prompted the planner or pasted the packet into it: "to not just be stuck waiting will be very helpful" (2026-11-16) | **Prevents**, with gap fix 2: the packet is delivered when the planner's turn ends | IF-6; S-4; V-3 for today's behaviour |
| F3 | A return does not find the planner | 15 of 146: `planner-not-found` 11, `planner-ambiguous` 2, `planner-wrong-worktree` 2 | Pasted the packet into the planner session | **Prevents** the first and third: the planner is found from the target's commits and its stored label, wherever it works, and a fresh planner session is started when none is open. **Reports** the second (`left-in-records`, naming every session that claims the target) | IF-4; S-1 (across worktrees); S-5 (`started-fresh`) |
| F4 | A return picks the sender itself | Counted inside `planner-busy` above; packet `kit-work-return-across-worktrees` | Read a misleading "planner busy, wait and retry" | **Prevents**: `self`, and nothing is sent | IF-4 |
| F5 | A start is refused for something in the call | 183 of 2,153 classified `start` calls: `handoff-authority-or-identity-missing` 47, `review-identity-missing` 24, `initiate-target-branch-mismatch` 16, `approval-missing` 7, `unknown-option` 6, and 30 other reasons | Nothing, usually: the agent corrected the call. Each refusal cost a turn, and some agents gave up and returned the packet | **Prevents** the identity and branch reasons: `start` derives the repository, branch, commit and default branch from Git. **Reports** the rest, with every problem at once and a corrected call | IF-2; S-3 (one refused call, then its corrected call) |
| F6 | A start is interrupted, times out or is uncertain | 24 interrupted, 4 timed out, 4 cut by the shell's time limit, 5 `start-unproved-no-retry` | Looked in the session list for a session that might have started, and archived duplicates | **Reports**: `uncertain`, with the reference issued, so that `read` settles it. A launch is tried at most twice | IF-3 |
| F7 | The environment refuses a start | About 25: `model-unavailable` 5, `observed-pair-mismatch` 5, `host-memory-insufficient` 3, `provider-unavailable` 1, workspace mismatch, duplicate or missing 11 | Closed sessions to free memory, or fixed the model name. For the workspace cases, archived stray workspaces in Paseo | **Reports** memory and the pair, with the packet. **Prevents** most workspace cases: one workspace for each target, found by its title | IF-2; IF-5; S-2 |
| F8 | The planner must be marked first | 9 `mark-planner` refusals (wrong worktree 4, role conflict 2, identity missing 2, unknown 1); 11 returns found no planner because none was marked | Ran `mark-planner` in the right session, or pasted the packet | **Prevents**: there is no marking step. The planner session is the open session whose stored label names the target with the profile `planner` | IF-4; S-1 |
| F9 | A review result is lost or malformed | About 15: `review-timeout` 3 or more, empty or malformed 4, post-check failed 4, cleanup failed 2; packet `persist-isolated-review-results` | Ran the review again | **Reports** in part: `wait` returns the last reply read from the session's own record, which is kept. The rest is reviewer dispatch, roadmap item C4 | IF-7 for the reply; otherwise C4 |
| F10 | Closing a session that is already closed is refused | 44 `close-source-already-archived` | Nothing; noise in the session | **Prevents**: `already-closed` is a normal result | IF-7; S-1 |
| F11 | Agents go around the helper | 50 direct `paseo send` calls and 344 direct `paseo run` calls, most of them in kit changes that tested the helper | Nothing at the time; the sessions they made were not labelled, titled or closed | **Reports**: the rule (`sessions.launches`, "Only through the interface") is unchanged. This change adds no enforcement | None in this change; the rule's live check belongs with the routes of Sb |
| F12 | A session's title does not say what it is | Every work session was "Work #n"; packet `title-close-and-resume-job-workers` | Opened sessions to find the planner | **Prevents**: the name is the target, the action and the profile | IF-2; S-2; the owner's look at the list (Human Acceptance 1) |
| F13 | A replaced worker stays open | Packet `title-close-and-resume-job-workers` | Archived old workers by hand | **Prevents**: `start --replaces` closes the session it replaces | IF-2 |
| F14 | A finished call is read as failed and run again | Change `guard-repeated-session-launch`: the harness's notice on the error stream broke the JSON the caller parsed, and the session was started twice | Archived the duplicate session | **Prevents**: every result is plain text on the output stream with the harness's own output kept out of it, and `start` refuses a second session for the same target, action and profile | IF-2 (overlap); IF-3 (harness noise on the error stream) |
| F15 | A call that waits is killed by the shell's time limit | Change `recoverable-session-handoff-interruption`: a review start that blocked for up to ten minutes; counted in F6 | Ran the review again | **Prevents**: `start` returns once the packet is delivered. `wait` and `--wait` end within ten minutes a call, and a call run again continues the same wait | IF-7 |
| F16 | The sender's own words reach the receiver as the owner's | Change `scope-handoffs-and-number-sessions`: an agent's disclaimer was printed beside the owner's quoted approval, and the receiver stopped on it | Told the receiving session to continue | **Prevents**: the packet is composed from structured fields. The caller writes none of it except a task text, which is marked as the owner's or the agent's | IF-2 |
| F17 | A help request is refused | Change `reduce-session-launch-friction` counted 491 refused `--help` calls in three weeks | Nothing; each cost a turn | **Prevents**: every operation answers `help` and `--help` with its usage, and starts nothing | IF-1 |
| F18 | Work goes to a fresh session that has to rediscover it | Change `return-planning-to-planner`: every escalation started a new planner | Repeated earlier decisions to the new session | **Prevents**: `return` goes to the target's one planner session, and `send` carries work on in the session that holds it | IF-4; S-1 |

Launch time is not a failure mode: the median `start` that launched took
17 seconds, and nine in ten took under 23.

## Modes left open

These go to the owner as named gaps (`confirmed-meaning.md`, "Named gaps
for the owner"):

- **N1. A session whose process dies tells nobody.** Part of F1: the 17
  error endings include some where the process survived and the notice
  would be sent, and some where it would not.
- **N2. A queued packet does not survive a restart of the host.** Part of
  F2.
- **N3. A session the owner opened by hand has no caller to tell.**

F9 beyond the last reply, and F11, are not open in the design: they
belong to later roadmap items (C4 and Sb).

## What the proof adds

Task 9.4 adds a column to the table above, in `evidence.md`: for each
row, the observation that showed it handled, or the gap it was returned
as.
