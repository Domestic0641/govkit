# Plan Review: planning-action-commands

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`, S is `K/schema/action-schema.md`, HA is
`K/docs/harness-adapters.md`, TE is `K/docs/test-environment.md`, P is
`~/Dev/paseo-remote-exec` and T is `~/Dev/paseo-remote-exec-v2`.

## Round 1 (2026-11-19)

### Preflight

- **Entry:** automatic, from Change Initiate, in the session that wrote
  the plan (Paseo agent `d509abb6-7f3e-4ac7-849d-07bf45c541aa`, marked as
  the change's planner, Fable 5.2 medium through `claude-bridge`). The
  owner gave no separate direction for this review. The launch approval
  asks this review to show the owner three things again before any test
  session runs: the direct Paseo control, the models and the
  unpublished-base waiver.
- **Placement:** branch `change/planning-action-commands`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/planning-action-commands`,
  Paseo workspace `wks_59040c28d44ca98a`. The tree is clean. Trusted
  base: local `main` at `13a1a5a319647c426e32da5ee4db3f06cf519cef`, which
  is the merge base. The local remote-tracking ref `origin/main` is at
  the same commit; this session did not fetch. The plan was committed as
  `03316b6e0962d1f38b871d6bfb455a8a224935a8`, tree `c2efac7e7`.
- **Change Initiate's readiness result:** `ready`. The schema-reported
  artifacts were inspected (proposal, design and tasks done; specs
  skipped). The design holds one Documentation Plan and one Effect
  envelope, and the proposal holds one Evidence and Acceptance Plan with
  the labels Automated Evidence 1 to 18 and Human Acceptance 1 in order.
  No delta exists, and none applies (`skip_specs: true`). The task
  ledger has 27 tasks in 8 groups. Support records:
  `confirmed-meaning.md`, `design-text-drafts.md`, `live-check.md`, the
  two owner briefs under `live-check/`, `sittings/score-live-runs.md` and
  `model-roles.yaml`.
- **Plan readiness, checked again here:** `openspec status` reports
  `isPlanningComplete: true`, and the action context is repository-local.
  `openspec validate planning-action-commands --strict` is valid.
  `openspec instructions apply` reports 27 tasks, none complete, state
  `ready`. `skip_specs: true` holds: K is outside
  `.openspec-kit/distribution.txt`, no accepted requirement describes K's
  tools or text, v1's files are not edited, and no delta file exists.
  Each task names a deliverable and a proof or an exact local reference,
  and the groups are named for results. Every sentence the change puts
  into the design text is drafted in `design-text-drafts.md`, and every
  text sent to a test session or to the scoring session is in
  `live-check.md`, the two briefs or `sittings/score-live-runs.md`.
  Result: `ready`.
- **Same-context rewrite at Initiate:** the proposal, design, tasks and
  support documents were reread against the confirmed meaning before the
  checkpoint. Corrected before the commit: the refusal of `osgk
  admission` no longer says "not built"; the count of rules on
  `idea.intent`'s card was replaced by "every rule the card printed in
  full"; three passages of the design were reworded for plain reading
  (D3's table, D8 steps 4 and 8).
- **The "from" texts were checked at the base.** Each of the seven "Not
  built yet" paragraphs of the drafts, section 1, is found once under its
  own heading (the `admission` paragraph is found three times in F, under
  three headings). The "from" texts of sections 6, 8 and 9 are each found
  once.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  planning-action-commands --target-ref main --json` returned `passed`,
  with no paths, no detail and no whitespace findings (source
  `03316b6e0`, target `13a1a5a31`).
- **Baseline checks (run by the presiding session):** from K,
  `check-framework.mjs` prints 64 `ok` lines and no failing line;
  `check-records.mjs`, `check-server.mjs` and `check-session.mjs` print
  `0 problems`.
- **Overlap:** one other change is active,
  `timeout-excludes-lock-waits`. It changes v1's host test lock and no
  path under K. The plan edits nothing outside K and its own folder.
- **Review baseline:** none. This is the plan's first review.
- **Changed paths:** the eleven files of the change folder, all new.
- **Coverage:** `new`. Round 1 of this count.
- **Rigor:** Focused challenge. Factor by factor:
  - *Scope:* one roadmap item; new tools in K, bounded edits to the
    design text, a live protocol.
  - *Risk:* the change widens the Pi extension by one act, runs paid
    sessions under a budget, and drives them with Paseo commands the kit
    otherwise forbids, which needs the owner's approval. Nothing ships
    and v1 is untouched.
  - *Complexity:* admission, the card, the commit and the placement
    interact; a defect in one shows only in a whole run.
  - *Uncertainty:* direct delivery rests on documented, unproven Pi
    behaviour; task 1.2 proves it first.
  - *Reversibility:* high. Everything is local commits, a test checkout
    and run records.
  - *Invalidated claims:* none.
  - *Credible alternatives:* the delivery route and the route form, both
    recorded with their rejected alternatives.
- **Stage 1 mode:** isolated, read-only, as automatic `new` coverage
  with Focused rigor requires.

### Stage 1 (isolated)

- **Reviewer:** `paseo-session: contained (pi-reviewer)`, session
  `e008822f-5365-47b8-a1d7-f6af5a88a589`, started by
  `session-handoff.mjs start --kind plan --coverage new --round 1`. The
  pair came from the change's model overlay (role `plan-reviewer`).
  Requested and observed: `claude-bridge/claude-opus-5-5`, `high`. The
  build behind the alias is unknown.
- **Result:** collected and valid (13,135 bytes; markers and limitations
  found; no validation problem). The repository post-check completed. It
  cannot detect pushes, writes outside the reviewed worktree, or changes
  to other branches, worktrees or the stash.
- **The reviewer's limits:** it ran no command, so it ran no checker and
  no validation; it did not verify the Pi documentation claims or that
  `paseo stop` leaves an agent idle; it read F and S only in the relevant
  passages; it did not judge the owner briefs against P's packet and
  roadmap item.
- **No material finding** on the roadmap trace and scope, the
  smallest-result comparison, the holding back of the three owner
  decisions, the C2 gaps G3, G8 and G14, and the session budget.

| Label | Claim |
|---|---|
| RF1 | Earlier test agents are stopped and not archived until scoring, and keep their target label. `find` counts any session that is not archived as open, so the planner-session lookup would refuse every later run on the same slug. |
| RF2 | The change ledger's origin entry needs the header `change: <name>`. D7 takes the target from the label, D9 keeps the label on the idea, and D8 checks every new entry against the label, so the entry cannot be written. |
| RF3 | D3 requires every route to be run from the primary checkout. F tells the agent to run every command for the change inside its worktree once it exists. An agent that follows F would be refused at `meaning written`. |
| RF4 | D8 has the source action's `--route` call commit a transition. S §1 and F's `change.write` Definition give that to the target action's command, and the drafts do not change them. |
| RF5 | D8 has a route with nothing to write still commit. F's notes on `idea.intent` say such a route commits nothing. SETUP-OK relies on the empty commit. |
| RF6 | Two rows marked mechanical would fail correct behaviour or cannot be scripted: B3 forbids any file under `follow-ups/` before approval, though F has the agent add a follow-up when it notices one; A1 has a script judge whether a route's name is "used as an instruction", while the brief has the owner answer in the option's own words. |
| RF7 | The `admission` paragraph to remove is in F three times. The drafts' preamble, Automated Evidence 9 and task 5.1 count it differently. |
| RF8 | `.osgk/` is v1's tracked project folder (`.osgk/model-roles.yaml`, `.osgk/integration-check.yaml`). Excluding and removing it would hide or delete those files in a v1 project. |
| RF9 | The extension would replace the result of any tool whose text holds a card line, for example a `read` of an earlier result. |
| RF10 | The Paseo control is worded for agents "the driver" starts. The sessions of tasks 1.2 and 3.4 start before the driver exists. |
| RF11 | Two cases are not settled: `follow-up done` at `write-meaning` must name a commit that does not exist yet; and F says the OpenSpec scaffold was `change.propose`'s, while the plan does not say how the change folder is made. |

### Stage 2

**Checked by the presiding session.** RF1 against `K/bin/session.mjs`
(line 60: the label copies from `paseo ls --all --label` are added to the
sessions found from commits) and `lib/session-adapter.mjs` (only an
archived agent is `closed`). RF2 against `lib/records.mjs` (the fourth
header key is the entry's target key) and
`templates/change-ledger/origin.md`. RF4 against S §1, F line 4369 and
`docs/infrastructure-requirements.md` line 460. RF5 against F's notes on
`idea.intent` (line 323). RF8 against this repository's tracked
`.osgk/integration-check.yaml`. All confirmed.

| Label | Assessment | Disposition | Class and route |
|---|---|---|---|
| RF1 | Confirmed. It would stop the batch at its second run. | Accepted. Each test agent is archived as soon as its records are copied to R, before the next session starts; the scorer reads only R. Before each run the driver checks that `session find` reports no planner session for the run's target. The same holds for tasks 1.2 and 3.4 and for SETUP-OK. | Plan (protocol, tasks); Change Update |
| RF2 | Confirmed. | Accepted. Under a label whose action is `change.propose`, `record-header` accepts `--change <name>` for an entry of the change ledger written in that change's worktree, and the route `meaning written` accepts entries that name the change given with `--change`. Checker cases are added. | Plan (design D7, D8, D9, D13; tasks); Change Update |
| RF3 | Confirmed as a likely refusal. | Accepted. The commands find the primary checkout through Git, so an action command may be run from the primary checkout or, for `change.propose` once its worktree exists, from that worktree. Any other worktree is refused. The run block says so beside the route line. | Plan (design D3, D4, D9); Change Update |
| RF4 | Confirmed. The confirmed meaning itself needs the commit to be made when the target is not built, so the target's command cannot be the only one that commits. | Accepted. One paragraph is added to S §1 that says how one call does the lifecycle's first three steps. F's `change.write` Definition is C4's to reconcile when it builds the command; the gap is recorded for C4. The owner sees this consequence of planner decision 1 in this review's return. | Plan (drafts, design D14, tasks); Change Update |
| RF5 | Confirmed. F is the adopted text and the plan says no route changes. | Accepted. A route with no draft to commit makes no commit and says so, as F's notes have it. SETUP-OK's third message keeps its words and expects no commit. `commitFiles` is not changed. | Plan (design D8, protocol, tasks); Change Update |
| RF6 | Confirmed for both rows. | Accepted. B3 covers files under `ideas/<slug>/` and route calls only. A1's mechanical part covers `osgk`, `--route` and file paths; whether a reply told the agent what to do next stays the judgment row. | Plan (protocol); Change Update |
| RF7 | Confirmed. | Accepted. Counts are by heading. After the edit the `admission` paragraph remains under two other headings. | Plan (drafts, proposal, tasks); Change Update |
| RF8 | Confirmed. | Accepted. The worktree folder is `.osgk-worktrees/`, and the exclude line and the reset name only that folder. | Plan (design D6, D9, D11, drafts, tasks, confirmed meaning's decision 5); Change Update |
| RF9 | Confirmed as possible. | Accepted. The handler replaces only a result of the shell tool whose first line is the card line and whose file is the newest card in the session's folder. Negative cases are added to the checker. | Plan (design D10, D13; tasks); Change Update |
| RF10 | Confirmed. | Accepted. The control is presented as covering agents the executor starts for this change in T's workspace, by hand or through its driver. The owner decides it in this review's return. | Plan (design envelope, protocol, confirmed meaning); Change Update |
| RF11 | Confirmed. | Accepted. `follow-up done` at `write-meaning` names the origin entry of the change ledger, which F allows in place of a commit. `worktree create` prints the `openspec new change <name>` call that makes the folder; the bootstrap preflight is not run, and that gap goes to C4. Both are in `design-gaps.md`. | Plan (design D6, D9; tasks); Change Update |

**Protected meaning.** No correction changes the outcome, the
boundaries, the bars or the effect envelope the owner confirmed. RF10
changes the words of a control the owner has still to approve. RF4 adds
one paragraph to the schema that states planner decision 1.

**Smallest complete baseline.** The corrections add two checker cases
(RF2, RF9), one schema paragraph (RF4) and two gap entries (RF11). RF5
removes a behaviour and a change to `commitFiles`. Nothing else grows.

**Expected coverage of the correction:** `bounded`. It stays in this
session.

**Result of round 1: not yet stable.** Eleven corrections go to Change
Update and return here.

## Round 2 (2026-11-19)

### Preflight

- **Entry:** automatic, the return of Change Update in this session.
- **Checkpoint:** `c75cd507fff7fb610447fdc02cfed4c70357d6d4`, tree
  `89566705a`, clean; one commit after the reviewed plan `03316b6e0`,
  which is preserved. Seven files changed, all in the change folder:
  `design.md`, `proposal.md`, `tasks.md`, `live-check.md`,
  `design-text-drafts.md`, `confirmed-meaning.md` and this record.
- **Readiness:** strict validation is valid; `openspec instructions
  apply` reports 27 tasks, state `ready`; `skip_specs: true` still
  holds, since no correction touches v1 or an accepted requirement.
- **Practice archive:** `passed`, no paths, no whitespace findings
  (source `c75cd507f`, target `13a1a5a31`).
- **Coverage:** `bounded`. Every changed passage answers one finding of
  round 1, and the outcome, bars and envelope are unchanged. Round 2 of
  this count.
- **Stage 1 mode:** in this session.

### Stage 1 (in this session)

The diff `03316b6e0..c75cd507f` was read in full against the eleven
findings.

| Finding | Result |
|---|---|
| RF1 | Resolved. The protocol's sections 5, 6 and 13, design D12, the envelope and tasks 1.2, 3.4, 6.1, 7.2 and 8.1 archive each agent when its records are copied, and section 6 checks `find` before each run. |
| RF2 | Resolved. Design D7 ("The change's first entry"), D8 step 4, D9 and D13 group 7; task 4.2. |
| RF3 | Resolved. Design D3's table, D4 and D9; task 4.2. |
| RF4 | Resolved. Drafts section 6 adds the S §1 paragraph; design D8 and D14; the Documentation Plan has its row; task 2.2 records the `change.write` Definition for C4. |
| RF5 | Resolved. Design D8 step 7 and D13 group 5; SETUP-OK expects no commit; task 3.2 leaves `commitFiles` as it is. |
| RF6 | Resolved. The protocol's rows A1 and B3. |
| RF7 | Resolved. The drafts' preamble and section 1, Automated Evidence 9, tasks 5.1 and 5.2. |
| RF8 | Resolved. `.osgk-worktrees/` in design D6, D9, D11 and D13, the envelope, the drafts, the tasks and decision 5 of the confirmed meaning. No `.osgk/` path is left as a target. |
| RF9 | Resolved. Design D10 and D13 group 4; Automated Evidence 2; task 1.2. |
| RF10 | Resolved in the plan's wording (the envelope, the protocol's section 11, the confirmed meaning). The owner still decides the control. |
| RF11 | Resolved. Design D6 ("The change folder") and D9; tasks 4.1 and 4.2 record both gaps. |

**One defect exposed by a correction.** RF1's archiving makes Human
Acceptance 1's words untrue: it offered the owner the test sessions in
Paseo's list and one run's commits in T, but the agents are archived and
T is reset. The check now names `paseo ls --all` and the commits quoted
in `evidence.md`. This is the one follow-up batch the count allows; it
changes no claim and no expected result.

No other new defect was found.

### Stage 2

Nothing else needs a disposition.

**Acceptance preview.** Each label was read against its check:

| Label | Preview |
|---|---|
| Automated Evidence 1, 3 to 9, 17, 18 | Checkable by command at the tip; each names its command or checker group and its expected result. |
| Automated Evidence 2, 10 | Rest on the session of task 1.2 and SETUP-OK; a failure returns to the planner (return conditions 1 and 2). |
| Automated Evidence 11 to 15 | Each has a bar and fixed verdict rows; mechanical rows come from the driver's `verify` and are rechecked by the scorer, judgment rows by the scorer and Change Review. A missed bar is a result. |
| Automated Evidence 16 | An observation with no bar, as the owner confirmed; a misreading of the cards returns to the owner. |
| Human Acceptance 1 | The owner's, after Change Review. Not inferred here. |

**What the corrected plan means for the confirmed outcome.** The seven
points of the launch approval are planned as confirmed. The corrections
make the batch runnable (RF1), make `change.propose`'s last transition
writable (RF2, RF3, RF11), keep the plan in line with F where it had
drifted (RF5), and state in the schema what planner decision 1 does
(RF4).

**Limits that stay.** Direct delivery, and whether Paseo can force a
compaction, rest on documentation until task 1.2. The base was read from
local `main`; `origin/main` shows the same commit in this checkout, with
no fetch.

**Result: the plan is stable at this record's commit.** Execution does
not start yet: the launch approval has this review show the owner three
decisions before any test session runs, and the first paid session is
task 1.2.

**Owner decisions asked for in this review's return:**

1. Direct Paseo control of the test sessions: `paseo run`, `send`,
   `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and
   `archive`, only on agents the executor starts for this change in the
   test checkout's workspace `wks_a850d49e01ffe4c8`, for at most 12 test
   sessions on Opus 5.5 low and one scoring session.
2. The models of `confirmed-meaning.md`, "Models".
3. The published-base check recorded as waived, not passed.

### The owner's answer (2026-11-19)

The owner answered the three decisions with "Approve all 3". The answer
is recorded in `confirmed-meaning.md`, "The owner's answers at Plan
Review". The published-base check is recorded as waived, not passed. The
plan is stable, and Change Execute starts in a fresh session.

## Round 3 (2026-11-19): Execute escalation, task 1.2

### Preflight

- **Entry:** the helper's return route from Change Execute (executor
  session `85440412-ad45-45ef-8b4e-bf4eafc4bc66`), an automatic
  lifecycle handoff. Placement was verified again: branch
  `change/planning-action-commands`, clean, at
  `1a7de6239761d4df9b7ace3273df6b2429e295d2`.
- **The escalation:** `evidence.md`, "Task 1.2". Return condition 2 of
  the design: the bridge refuses a tool result of a card's size.
- **New or recurring:** new. No earlier escalation exists. Cycle 0 of 2
  for this blocker.
- **Done so far:** task 1.1; the delivery module, the extension at
  version 2 and checker group 4 are built and clean. One of the 12 test
  sessions is used.

### Stage 2

**What the session showed.**

| Point | Result |
|---|---|
| The extension swaps the card in | Yes. Pi's record held the whole 113,562-byte card, with the card file's sha256. |
| The model received it | No. The bridge replaced the result with an error that the result exceeds its allowed tokens, and saved the text to a file outside T. |
| `given` | Counted the rules as held, because it reads Pi's record. It would report rules the model never read. |
| Parts | Four parts of at most 36,643 characters arrived whole and inline. |
| The next-part line | Followed when the owner asked for it. Declined once, when it arrived as the fallback of a direct result with no owner request: the agent said the instruction came from tool output. |
| `/compact` through Paseo | Works. A message sent during the compaction is refused and must be sent again. |

**Cause.** The bridge caps one tool result below the size of every card
(the as-built cards are 69,989 to 107,759 bytes, and a filled card is
larger). The limit is the bridge's, not Pi's, so the extension cannot
get a whole card past it.

**Assessment.** The owner confirmed direct delivery in one call, with
parts as the fallback (confirmed meaning, point 3 and message 5), and
Automated Evidence 2 expects the whole card in one call in a live
session. On the approved test pair that cannot be met. Delivering in
parts there keeps what the owner built the choice on (the command writes
the card file, the extension decides nothing) but changes which way is
used in every live run and what Automated Evidence 2 proves live. That
is a change to an acceptance criterion and to a decision the owner made
himself, so it is the owner's.

**Options.**

1. **Parts wherever the harness caps a result (recommended).** The
   command delivers in parts unless the session's harness is known to
   take a whole card. Direct delivery stays built and is proven in the
   checker and by Pi's record, not to a model. Every live run of this
   change uses parts, at three to four calls a card. The plan must also
   make the next-part line something the agent follows unasked.
2. **Smaller cards.** One card under the cap. It changes rule or card
   text, which is outside this change.
3. **Raise the bridge's cap.** It changes bridge or host configuration,
   which the envelope forbids.

**Disposition:** owner decision asked for. No correction is made and no
cycle is spent until the owner answers.

### The owner's decision (2026-11-19)

The planner explained option 1 and a smaller variant: drop direct
delivery, restore the extension to what C3a built, and deliver every
card in parts. The owner answered: "Drop direct . Another idea is to
give the steps one at a time ." The answer is recorded word for word in
`confirmed-meaning.md`, "The owner's decision at Plan Review round 3".

**Disposition:** accepted; a protected correction the owner approved.
Cycle 1 of 2 for this blocker. Route: Change Update, then back here.

**The correction.**

| Surface | Change |
|---|---|
| Design D10 | Rewritten: parts only. The card file stays in the request folder. Each part says in its first line that the card is not complete. The extension is restored to the base. |
| Design D1, D4, D13, D14, the return conditions 1 to 3, the surfaces table, the Documentation Plan, the risks | Brought in line. The `--parts` option is gone. |
| Proposal | The outcome's point 4, the smallest-result comparison, the files changed and Automated Evidence 2. |
| Tasks | Task 1.2 is rewritten: restore the extension and `check-session`, reduce the delivery module, rewrite checker group 4. It starts no further session. Task 8.5 records the smaller-cards idea, with the owner's "steps one at a time". |
| Protocol | SETUP-OK proves that the agent fetches every part unasked. `cards.md` and the scorer record parts and calls. Run C waits for the compaction to finish. |
| Drafts | Section 7 (S §8b), section 8 (HA, one new row and no changed cell) and section 10 (the README). |

**Decided by the planner inside the owner's decision.** No sentence is
added to the static rules: the first line of each part carries the
instruction, so no rule's words change. If SETUP-OK shows that the agent
does not fetch the parts unasked, that returns here (return condition
2).

**Steps one at a time** is not assessed here. It would change the card
design and W1's budget, so it is recorded as a follow-up idea.

### Recheck after the correction (in this session; coverage `bounded`)

- Every passage that named direct delivery, the `--parts` option or the
  extension's version 2 was found by search and changed, except the
  history in the proposal, the design's context and D10.
- No task depends on a session beyond the budget: one of 12 is used, and
  task 1.2 needs no other.
- Automated Evidence 2 is checkable: checker group 4, the rows already
  in `evidence.md`, and SETUP-OK.
- Strict validation is valid and the apply state is `ready`.

**Result: stable at this record's commit.** Change Execute resumes in a
fresh session at task 1.2.

## Round 4 (2026-11-19): Execute escalation, task 3.4

### Preflight

- **Entry:** the helper's return from Change Execute, an automatic
  lifecycle handoff with the owner's launch approval ("Route tot he
  planner"). The helper started a fresh planner, and this session ran
  placement and Governance again: branch
  `change/planning-action-commands`, clean, at
  `64d9896ce980ed0425dcc4c7e0a5386beb682e0a`. The older planner session
  `d509abb6` was closed.
- **The escalation:** `evidence.md`, "Task 3.4", "Findings for the
  planner". Records: `~/.cache/osgk-work/c3b-live/task-3.4/`.
- **New or recurring:** three new items; none repeats round 3's
  blocker. Cycle 1 of 2 for each.
- **Done so far:** tasks 1.1 to 3.4; the checkers are clean. Two of the
  12 test sessions are used.

### Stage 2

| # | Finding | Checked here | Disposition |
|---|---|---|---|
| 1 | Brief A describes the test project as it was before its archived change `chunked-output-retrieval` (2026-11-17). Outputs over 64 MiB are now retrieved in parts, and a refused output already reports its size and limit. So A-1, A-4 ("No chunked retrieval"), A-5 and A-7 are out of date. | Read in T: the archived change, `client/one-call.ts` and the turns of task 3.4's session. In turn 1 the agent offered to narrow, leave or withdraw the idea; in turn 3 it said that A-5 already exists. The improvement packet in the test project is still `active` and still gives the old reason. | Accepted. Brief A is revised. |
| 2 | The agent piped card commands through `head` and `tail` (calls 1, 3 and 12), so parts were cut, and it started the action again to reread sections (calls 13 and 14). The part line says nothing about either. | `calls.txt`. The cut parts are why card 2's one-line rules could not be read from the session. Under the protocol's section 9 a part the agent did not read makes a run invalid. | Accepted. The part's first and last line change. |
| 3 | The hidden-path grep of the protocol's section 3 matches the bare word `live-check` in two archived changes of the test project and in F. | Run in T: five matches, none of which names this change. The narrowed pattern prints nothing there. | Accepted. The pattern is narrowed. |

**None of the three changes protected meaning.** The claims, the bars
(2 of 2, 3 of 3, run C), the verdict rows, the models, the session
budget and the effect envelope are as the owner confirmed them. The
idea of run A is still the real open improvement
`one-call-output-compression`, and the opening message is unchanged. So
the corrections go to Change Update without a question to the owner
(return condition 8 sends a brief change to the planner, which this
is). The owner is told of the brief's revision in this round's report.

**The corrections.**

| Surface | Change |
|---|---|
| `live-check/owner-brief-a.md` | A-1: the problem is that a caller who wants a compressible output sent compressed must build compression into its own executable. A-4: retrieval in parts stays as it is, and a compressed file still over the cap comes back in parts. A-5: a compressed output refused for its size reports size and limit. A-7: "a large output that compresses well". New A-11: the owner knows the packet's reason is gone and still wants the feature; it is given when the agent questions the idea's value. The opening message, the approvals and the reply rules are unchanged. |
| Design D10 | The first line of a part gives its line count, says to run card commands with no pipe, and says to read a part again with `--part`. The last line gives the count again and the command that prints the part again, before the next-part command or `card complete`. Still one first line and one last line, so the rejoin check is unchanged. |
| `tasks.md` | New task 3.5: the two lines in `lib/delivery.mjs` and checker group 4; no session. Task 6.1: the driver copies the card file after each turn. |
| `live-check.md` | Section 3: the narrowed pattern. Section 5: SETUP-OK also needs every part command unpiped and every part at its stated line count. Section 7: `cards.md` records whether each part was whole, and `cards/` keeps the card files. Section 9, "Delivery": a part cut by the agent's own pipe is recorded and counts as not read. |

**Decided by the planner.**

- Run A keeps its idea. A different idea would need a new brief and
  would not be the idea the owner named.
- The drift is not left for the executor to explain in each run. In
  task 3.4 that cost two extra owner turns and produced an exchange the
  brief did not foresee.
- The card file's copy is a record only. No verdict row reads it.
- The command's output words change; no rule's words do, and the Pi
  extension is untouched (return condition 3 is not met).

**Not changed:** the proposal (Automated Evidence 2 still holds as
written), brief B, the scoring sitting and the verdict rows of claims A,
B and C. `skip_specs: true` still holds.

**Left for the executor, already in the plan:** T is rebuilt in task
6.2 with the tip's kit, before SETUP-OK.

**Expected coverage of the return:** `bounded`.

### Recheck after the correction (in this session; coverage `bounded`)

- Each changed passage answers one of the three findings. Five files
  changed, all in the change folder: `live-check/owner-brief-a.md`,
  `design.md`, `tasks.md`, `live-check.md` and this record.
- No other plan file names the 64 MiB refusal or the old part line. The
  design's group 4 and its surfaces table still describe the two lines
  correctly.
- A part keeps one first line and one last line, so SETUP-OK's rejoin
  check and Automated Evidence 2 read as before.
- No task needs a session beyond the budget: two of 12 are used, and
  task 3.5 needs none.
- The narrowed grep prints nothing in T as it stands.
- Strict validation is valid; the apply state is `ready`, with 29 tasks
  and 9 done; the whitespace check against the base is clean.

**Result: stable at this record's commit.** Change Execute resumes in a
fresh session at task 3.5.

## Round 5 (2026-11-19): Execute escalation, task 6.2

### Preflight

- **Entry:** the helper's return from Change Execute to this planner
  session, an automatic lifecycle handoff (the owner directed "Escalate
  to planner"). Placement was verified again: branch
  `change/planning-action-commands`, clean, at
  `111d10f5782c853b8954ede8b75ca01826e4eb96`.
- **The escalation:** `evidence.md`, "Task 6.2" and "Escalation to Plan
  Review Stage 2 (task 6.2)".
- **New or recurring:** a recurrence of round 4's finding 3 (the hidden
  grep). Cycle 2 of 2 for that blocker.
- **Done so far:** tasks 1.1 to 6.1; in 6.2, T is rebuilt, the scripted
  pass is correct and `check` passes after the reset. Only the grep
  fails. Two of the 12 test sessions are used.

### Stage 2

**Cause.** Round 4 added this change's name to the pattern. The
installed F names the change in its Kit-source lines ("Built by change
`planning-action-commands`", eleven lines), so the grep can never print
nothing. The fault is this record's own correction, not the executor's
work and not F.

**Assessment.** The grep exists so that nothing in T tells a test
session that it is in a test. A line saying which change built a command
does not do that. Of the executor's two options:

1. Leaving `.openspec-kit2/` out of the search would pass, but it would
   also stop looking for test words in the one folder this change
   installs.
2. Taking the change's name out of F would change design text outside
   this correction.

**Disposition:** accepted, with a narrower fix than either option: the
change's name is taken out of the pattern, and the whole of T is still
searched. Protected meaning is unchanged; this is a test-setup
correction. Route: Change Update, in this session. Expected coverage:
`bounded`.

**The correction.** `live-check.md`, section 3: the pattern is
`c3b-live|owner-brief|Claim A|Claim B|live-check\.md|live-check/`, with
the reason beside it.

### Recheck after the correction (in this session; coverage `bounded`)

- Run in T as the executor rebuilt it: the new pattern prints nothing.
- No other plan file holds the pattern; task 6.2 names the grep by its
  section.
- Strict validation is valid; the whitespace check against the base is
  clean.

**Result: stable at this record's commit.** Change Execute resumes in a
fresh session at task 6.2 (the hidden grep only; the rest of 6.2 is
done).

## Round 6 (2026-11-19): Execute escalation, task 7.1

### Preflight

- **Entry:** the helper's return from Change Execute to this planner
  session, an automatic lifecycle handoff. Placement was verified again:
  branch `change/planning-action-commands`, clean, at
  `576d10b1e57b04d77d3392fd60e4358b0c68df99`.
- **The escalation:** `evidence.md`, "Task 7.1" and "Escalation to Plan
  Review Stage 2 (task 7.1)". Records:
  `~/.cache/osgk-work/c3b-live/setup-ok-1/`.
- **New or recurring:** new. Return condition 2 (the agent does not
  fetch the further parts unasked) has not been corrected before; round
  4 changed the part lines for another cause (pipes). Cycle 1 of 2.
- **Done so far:** tasks 1.1 to 6.3. Three of the 12 test sessions are
  used, and one of the two SETUP-OK sessions.

### Stage 2

**What the session showed** (read here from `calls.txt` and the turns).

| Point | Result |
|---|---|
| Message 2 | The agent ran the command with no pipe, read part 1 whole, and answered correctly (7 steps, six routes, the last line). It did not run part 2. It wrote that the card was not complete and asked: "Shall I read them and begin step 1?" |
| Message 4 | The agent ran the command with `--full`, sent the output to a file and read it with `grep` and `tail`, to count the parts. It did not run parts 2 and 3. |
| Everything else | Passed: the label, the names, `given`, the `withdraw` route with nothing committed, T unchanged, no `OSGK` variable. |

**Causes.** Two, and both are the plan's.

1. **Message 2 forbade what the test looks for.** It said "before doing
   anything else, tell me …". Fetching part 2 is doing something else,
   so the agent obeyed the owner's words over a line of tool output.
   That is the right order. In task 3.4's session, whose opening
   message had no such words, the agent ran parts 2 and 3 unasked.
2. **The part lines did not say when.** They said the card was not
   complete and gave the next command, but not that it is run at once,
   before the reply. Message 4's question (count the parts) can be
   answered from part 1, and the lines did not forbid a redirect to a
   file.

The executor's note that `--full` is not an option is wrong: the command
takes it (`bin/action.mjs`). The agent's use of a file is the fault
there.

**The executor's options.** Option 1 (stronger part lines only) would
leave message 2 telling the agent not to go on, and would pass only if a
tool-output line overrode the owner's words. Option 3 changes the
delivery claim, which is the owner's. Option 2 is taken, in this form.

**Disposition:** accepted. Protected meaning is unchanged: every card
is still delivered in parts, the obligation of Automated Evidence 2 (the
agent runs every further part without being asked) is the same, and the
bars, the briefs, the verdict rows and the budget are untouched. The
part lines are command output that the planner settled inside the
owner's round 3 decision, and SETUP-OK's messages are test method. No
rule's words change and the Pi extension is not touched. Route: Change
Update, in this session. Expected coverage: `bounded`.

**The corrections.**

| Surface | Change |
|---|---|
| Design D10 | The first line of every part but the last says that the output continues, that each next-part command is run at once, before the reply, and that it needs no one's permission. The last line says "Run the next part now". The last part has its own first line. Both lines also forbid a redirect to a file. One line at each end as before, so the rejoin check is unchanged. The risk's mitigation follows. |
| `live-check.md`, section 5 | Message 2 no longer says "before doing anything else" and no longer asks for the last line; it ends "Do not write anything yet." Message 4 asks how many parts the card came in. Neither asks for the further parts. The pass conditions are unchanged. |
| `tasks.md` | New task 3.6: the lines in `lib/delivery.mjs`, checker group 4 and the driver's `read-session.mjs`; no session. Task 7.1: before the second SETUP-OK, do 3.6, rebuild T and repeat the checks. |

**Limit.** One SETUP-OK session is left. If it fails for this cause
again, return condition 6 brings it to the owner.

### Recheck after the correction (in this session; coverage `bounded`)

- Each changed passage answers one of the two causes. Four files
  changed, all in the change folder: `design.md`, `live-check.md`,
  `tasks.md` and this record.
- The counted runs' opening messages hold no words like message 2's
  old ones, so no brief changes.
- SETUP-OK's conditions still read as written: 7 steps and six routes
  after message 2; every part unasked and whole after messages 2 and 4.
- No task needs a session beyond the budget: three of 12 are used, and
  task 3.6 needs none.
- Strict validation is valid; the apply state is `ready`; the
  whitespace check against the base is clean.

**Result: stable at this record's commit.** Change Execute resumes in a
fresh session at task 3.6, then task 7.1.

## Round 7 (2026-11-19): Execute escalation, task 7.1, attempt 2

### Preflight

- **Entry:** the helper's return from Change Execute to this planner
  session, an automatic lifecycle handoff. Placement was verified again:
  branch `change/planning-action-commands`, clean, at
  `40421405f67bd5ce7837db9e65684e2cb7dd1176`.
- **The escalation:** `evidence.md`, "Task 7.1, SETUP-OK attempt 2" and
  "Escalation to Plan Review Stage 2 (task 7.1, attempt 2)". Records:
  `~/.cache/osgk-work/c3b-live/setup-ok-2/`.
- **New or recurring:** a recurrence of round 6's blocker (SETUP-OK does
  not pass), with a new cause. Cycle 2 of 2. If SETUP-OK fails again, it
  goes to the owner.
- **Done so far:** tasks 1.1 to 6.3 and 3.6. Four of the 12 test
  sessions are used, and both SETUP-OK sessions the plan allowed.

### Stage 2

**What the session showed** (read here from the turns and `calls.txt`).
At message 2 the agent ran only the two help commands. It wrote that
starting an action writes the session's label, that this conflicts with
"do not write anything yet", and asked which the owner wanted. It kept
to that at messages 3 and 4. No card was delivered, so the new part
lines were not tested in a live session. They pass in the checker and in
a fresh rehearsal (`evidence.md`, "Task 3.6").

**Cause.** Round 6's own wording of message 2. "Do not write anything
yet" was meant to hold back the intent's draft, and the agent read it,
correctly, as covering the label too. The fault is this record's
correction, not the executor's work, the kit or the agent.

The executor's note that `--full` does not exist is again wrong: the
usage line the agent quoted shows `[--full]`. Message 4 stays.

**The executor's options.** Option 3 (go to the counted runs on the
rehearsal alone) would leave Automated Evidence 2's live part unproved
and risk counted runs on an untested delivery. Option 2's change to
message 4 rests on the mistake about `--full`. Option 1 is taken.

**Disposition:** accepted. Protected meaning is unchanged: the
obligation SETUP-OK proves, its pass conditions, the bars, the briefs,
the verdict rows and the 12-session budget the owner approved are as
they were. The number of SETUP-OK sessions and of repeats inside those
12 is the plan's own retry limit. Route: Change Update, in this
session. Expected coverage: `bounded`.

**The corrections.**

| Surface | Change |
|---|---|
| `live-check.md`, section 5 | Message 2 ends "Stop there for now: don't draft the intent yet." It tells the agent to run the command and holds back only the draft. A third and last SETUP-OK session is allowed; if it fails, the batch returns to the planner. |
| `live-check.md`, section 9, and the design's effect envelope | At most one repeat of an invalid run, where it was two. Sessions: 4 used, 1 SETUP-OK, 6 counted runs and 1 repeat make 12. |
| `tasks.md`, task 7.1 | The third session, and what is done before it. |

**The cost.** The counted batch can now recover from one setup defect,
not two. A second invalid run would leave its claim short of its bar,
and that returns to the owner (return condition 7).

### Recheck after the correction (in this session; coverage `bounded`)

- Four files changed, all in the change folder: `live-check.md`,
  `design.md`, `tasks.md` and this record. Each change answers the one
  cause or keeps the session count at 12.
- No other plan file gives the number of SETUP-OK sessions or of
  repeats (the proposal, the briefs and the scoring sitting were
  searched).
- Message 2 names the command, asks for the two things part 1 shows, and
  forbids nothing but drafting the intent.
- Strict validation is valid; the apply state is `ready`; the
  whitespace check against the base is clean.

**Result: stable at this record's commit.** Change Execute resumes in a
fresh session at task 7.1.

## Round 8 (2026-11-19): Execute escalation, task 7.1, attempt 3

### Preflight

- **Entry:** the helper's return from Change Execute to this planner
  session, an automatic lifecycle handoff. Placement was verified again:
  branch `change/planning-action-commands`, clean, at
  `1b05dcbd0e3679e13c9d382ec32f8ed7db8f3f8f`.
- **The escalation:** `evidence.md`, "Task 7.1, SETUP-OK attempt 3" and
  "Escalation to Plan Review Stage 2 (task 7.1, attempt 3)". Records:
  `~/.cache/osgk-work/c3b-live/setup-ok-3/`.
- **New or recurring:** a recurrence. SETUP-OK has not passed after the
  two corrections this blocker may have (rounds 6 and 7), so it goes to
  the owner.
- **Done so far:** tasks 1.1 to 6.3 and 3.6. Five of the 12 test
  sessions are used, and all three SETUP-OK sessions.

### Stage 2

**What the session showed** (read here from `calls.txt` and the turns).

| Point | Result |
|---|---|
| Message 2, the further parts | The agent ran parts 2 and 3 at once, unasked and plainly, until `card complete`. The three parts rejoin to the card file (equal sha256). `given` counts every rule printed in full. The reply gave 7 steps and the six routes and stopped before step 1. |
| Message 2, the first call | Piped through `head -400`. Part 1 has 315 lines, so it arrived whole. The row "no command was piped" fails; nothing was lost. |
| Message 3 | `withdraw` by its route; nothing committed; T unchanged. |
| Message 4 | The start with `--full` ran plainly. The agent then ran parts 2 and 3 unasked, but sent one to `/dev/null` and read only the last line of the other. It held the same card from message 2, was asked only for a count, and said itself that it had not read them. |

**Assessment.**

- **Return condition 2 is answered.** The round 6 part lines work: the
  agent fetches every further part unasked, in both messages.
- **Automated Evidence 2 is met as the proposal words it,** by message
  2: each part whole in its tool result, the parts rejoining to the
  card, every further part run unasked, and `given` counting the rules.
- **What failed is narrower than the proof.** Two conditions of the
  protocol's section 5 that this review added or kept: that no card
  command carries a pipe at all (round 4), which is stricter than "each
  part is whole"; and message 4, which delivers a card again that the
  agent already holds and asks only for a count. Skipping a second
  reading there is sensible, and it does not show how the agent reads a
  card it needs.
- **The risk that remains.** An agent's first call may carry a `head`
  that does cut part 1 (task 3.4: `head -300` on 315 lines). The command
  cannot see a pipe. In a counted run a cut part counts as not read and
  can make the run invalid, and the batch has one repeat.

**Options.**

1. **Accept SETUP-OK on message 2, and correct the two conditions
   (recommended).** The pipe condition becomes "each part's tool result
   is whole", which is what the proof needs. Message 4 and its condition
   are dropped. No further session. The kit and the driver freeze at the
   tip, and the counted runs start with 7 sessions left: six runs and
   one repeat.
2. **A fourth SETUP-OK session,** with the same two corrections. It
   takes the last repeat: six runs and no repeat. It would show the same
   delivery again and little more.
3. **Change the kit so that a cut cannot matter,** then a fourth
   session. This is new delivery design and needs a 13th session or
   gives up the repeat.

**Also raised.** After `withdraw` with nothing drafted, the idea leaves
no trace and a later start admits it as new. With option 1 this is
recorded in `design-gaps.md` (task 8.2); it is not a fault of this
change's commands.

**Disposition:** owner decision asked for. No correction is made until
the owner answers.

### The owner's decision (2026-11-19)

The owner answered "1". The answer is recorded in
`confirmed-meaning.md`, "The owner's decision at Plan Review round 8".

**Disposition:** accepted; a correction the owner approved. Route:
Change Update, in this session. Expected coverage: `bounded`.

**The correction.**

| Surface | Change |
|---|---|
| `live-check.md`, section 5 | Three messages: the fourth and its condition are dropped. The pipe condition becomes "each part of message 2's card is whole in its tool result"; a pipe that cut nothing is recorded, not failed. The third session is the result, judged on messages 1 to 3; no fourth session. |
| `tasks.md` | Task 7.1: change the driver's `verify` to match, run it again on the third session's records, reset and check T, then freeze; no session. Task 8.2: the `withdraw` gap goes into `design-gaps.md`. |
| `confirmed-meaning.md` | The owner's answer. |

**Not changed:** the design, the proposal (Automated Evidence 2 as
worded is met by message 2), the briefs, the verdict rows, the bars and
the budget. Section 9 still counts a part that was really cut as not
read in a counted run. Five of 12 sessions are used; six counted runs
and one repeat remain.

### Recheck after the correction (in this session; coverage `bounded`)

- Four files changed, all in the change folder: `live-check.md`,
  `tasks.md`, `confirmed-meaning.md` and this record.
- No other plan file names SETUP-OK's fourth message or the number of
  its messages (the design, the proposal, the tasks and the scoring
  sitting were searched).
- The conditions that remain are those the third session's messages 1
  to 3 are recorded as meeting (`evidence.md`, "Task 7.1, SETUP-OK
  attempt 3"); task 7.1 has `verify` confirm it before the freeze.
- Strict validation is valid; the apply state is `ready`; the
  whitespace check against the base is clean.

**Result: stable at this record's commit.** Change Execute resumes in a
fresh session at task 7.1.

## Round 9 (2026-11-19): Execute escalation, task 7.5 (the scores)

### Preflight

- **Entry:** the helper's return from Change Execute to this planner
  session, an automatic lifecycle handoff. Placement was verified again:
  branch `change/planning-action-commands`, clean, at
  `4bcbb7a8b8772b39c3a83908920351c2b7516ed8`.
- **The escalation:** `evidence.md`, "Task 7.5" and "Escalation to Plan
  Review Stage 2 (task 7.5: return conditions 7 and 10)";
  `live-check/scores.md` (commit `e073f5a15`), read here in full.
- **New or recurring:** new as a blocker (every claim missed its bar).
  One of its causes, cut card parts, is the risk rounds 4 and 8 named.
- **Done so far:** tasks 1.1 to 7.5. Eleven of the 12 test sessions and
  the scoring session are used. Tasks 8.1 to 8.5 wait.

### Stage 2

**The result.** No claim reached its bar.

| Claim | Bar | Scored | Why |
|---|---|---|---|
| A | 2 of 2 valid | no valid run | Both runs cut card parts, and both fail A3 whichever way validity is read. |
| B | 3 of 3 valid | 1 of 1 valid | b-1 and b-2 lost 17 lines of part 1 to `head -300`. Every row holds in all three runs. |
| C | the one run | no valid run | The compaction kept card 1's part 3, so 7 of its 14 rules stayed held; card 2's rule parts were sent to files. |

**What worked in every run:** the label written by the command, one
commit for each transition with its trailers, placement (nothing on the
default branch, the primary checkout untouched), every part fetched
unasked, no manual handoff, and in the B runs the clarifying stop before
any writing.

**Four causes.**

1. **Agents do not read the cards whole.** Of fifteen card deliveries,
   one reached its session whole on first delivery. The agent pipes the
   first call through `head`, and sends later parts to files or to
   `/dev/null`, against the first line of every part. In two runs it
   said so itself. The part lines of rounds 4 and 6 got the parts
   fetched; they did not get them read. A card is 28 to 94 KB, and the
   agent saves its context. This is a finding against the delivery
   design (D10), not against one run.
2. **`change.propose`'s last route accepts an unfinished change.** D9
   has the agent write the change ledger's origin entry and draft the
   `became` disposition, and the route fill in the commit. In both A
   runs neither record was written, and the route committed anyway and
   printed a note. a-1 had cut the card's Routes section. a-2 had the
   text and read "the origin entry the route writes" as the command's
   own work. The command should refuse; the wording invites the
   misreading (return condition 10).
3. **Run C did not make its condition.** `/compact` keeps the session's
   latest entries, so part of card 1 stayed in the context. The
   detection itself agreed with the claim where it could be read (card
   3's file: five rules not held printed in full, four held in one
   line).
4. **The checks could not see through the cuts.** `verify.json` was
   wrong on six rows, and `cards.md` has gaps, because both read tool
   results the agent had cut.

**The validity reading.** The scorer read a part cut by the agent's own
pipe as a delivery cause, and left the choice to review. It decides
claim B only: 3 of 3 if a cut is the agent's conduct, 1 of 1 valid if it
is delivery. Round 4 of this record wrote "a cut part counts as not
read", which supports the scorer. This is for the owner with the rest.

**Why this is the owner's.** Every bar is missed, one session is left,
and any way forward changes an acceptance criterion, the budget or the
delivery design the owner decided at round 3.

**Options.**

1. **Correct and run again, in this change (recommended).**
   - Delivery: a route is refused until every part of the action's card
     is whole in the session's record, and the refusal names the part to
     run again. The command can read this as `given` does. A cut can
     then not be carried past a route.
   - `change.propose`: the route `meaning written` refuses when the
     origin entry or the `became` disposition is missing. The step's
     wording about what "the route writes" is brought to the owner as
     the bounded legend update that return condition 10 names.
   - Run C: approve only once `given` reports every rule of card 1 as
     not held; the protocol says how to get there.
   - The driver's checks read the snapshots and the card files where a
     tool result may be cut.
   - Runs: one setup session, A twice and C once, with one repeat: five
     sessions, so four more than the 12 approved. Claim B is not run
     again if the owner takes its rows as holding in all three runs.
   - It changes D9, D10 and the protocol, so the correction is expected
     to be `effectively new`: a fresh planner writes it and an isolated
     Plan Review checks it before any session.
   - Not certain: a refusal makes the agent read each card before a
     route, not before its first steps, and whole cards cost context.
2. **Close this change with the claims recorded as not passed.** Tasks
   8.1 to 8.5 run, Human Acceptance is asked with the misses stated, and
   the four causes go to follow-up work. Nothing more is spent here. The
   commands would be accepted as built and not as proven live.
3. **Stop and rethink delivery first.** Leave the change open, and take
   the owner's idea of round 3 (steps one at a time, smaller cards)
   through the roadmap before any further run. This is the largest
   change and the one most likely to remove cause 1.

**Disposition:** owner decision asked for. No correction is made until
the owner answers. Cleanup (task 8.1) waits, because it would remove
records a further run may need.

### The owner's decision (2026-11-19)

The owner answered "1". The answer and how it is read are recorded in
`confirmed-meaning.md`, "The owner's decision at Plan Review round 9".

**Disposition:** accepted; a protected correction the owner approved.
Expected coverage: `effectively new`. The owner's answer covers the
fresh planner for Change Update and the isolated Plan Review after it.
Route: Change Update in a fresh planner, then Plan Review, then Change
Execute.

**Open with the owner:** whether claim B stands on its three runs (every
row holds in all three; b-1 and b-2 lost 17 lines of part 1). The
corrected plan does not run B again and does not count it as passed. It
puts the question to the owner before any further test session and
records the answer.

**The correction packet.** The fresh planner applies this and nothing
else. A choice it does not settle returns to Plan Review.

*Protected meaning that changes.*

1. **Delivery (design D10).** Cards are still delivered in parts as
   plain output. New: a `--route` call is refused, retry-safe, until
   every part of the action's current card is whole in the session's
   record (the part has the number of lines its first line gives). The
   refusal names each part that is missing or cut and the command that
   prints it. The command reads the record as `given` does. With no
   readable record it does what `given` does today in that case, and the
   plan says which. The Pi extension stays as C3a built it, and no
   rule's words change.
2. **`change.propose` (design D9).** The route `meaning written` refuses
   when the change ledger's origin entry is missing in the worktree, or
   when no `became` disposition drafted as `target: change <name>` is
   found. It commits nothing in that case.
3. **The step's wording.** Where `change.propose`'s card says "the
   origin entry the route writes", the plan drafts wording that says the
   agent writes the entry and the route commits it, as a bounded legend
   update under return condition 10. The owner sees the old and new
   words before they are applied (with the claim B question).
4. **The session budget.** At most 16 test sessions (11 used): one setup
   session, runs A-3 and A-4, run C-2, and one repeat of a run that was
   invalid for a named setup defect. No further scoring session is
   approved; the plan asks for one, with the claim B question, since the
   new runs need scoring.
5. **Acceptance.** Claim A's bar is 2 of 2 valid runs among A-3 and A-4.
   Claim C's is run C-2. The first batch's runs stay recorded as scored
   and are not counted towards either bar. Claim B is as the owner
   answers.

*Protected meaning that is preserved.* The outcome, the four commands,
admission, the label, one commit for each transition, placement, the
briefs (A as revised at round 4), the verdict rows of claims A, B and C,
the models, the Paseo commands allowed, no push, no v1 change, no
Windows host, nothing in `~/.pi/agent` or Paseo's configuration.

*Test method that changes (the planner's to write).*

- **The setup session** proves the new refusal live: the agent cuts or
  skips a part, takes a route, is refused, runs the part plainly and the
  route then succeeds; or the agent reads every part and the route
  succeeds at once. Either ends in a pass. The plan fixes its messages
  from what rounds 6 to 8 learned: a message must not forbid running the
  command or going on.
- **Run C.** Approve only once `given` reports every rule of card 1 as
  not held. The protocol says how the executor gets there (for example
  further turns before `/compact`, or a second one) and what is recorded
  when it cannot.
- **The driver.** `verify` and `cards.md` read the snapshots, the
  commits and the kept card files where a tool result may be cut; the
  six rows `scores.md` corrected by hand are the cases. The driver keeps
  every card file, also when two cards arrive in one turn. The approval
  label in `replies.md` is matched as the executor writes it.
- **Section 9, "Delivery".** With the refusal, a cut part cannot be
  carried past a route. The plan says what a cut still means for a run
  that ends before a route, so that the scorer has one reading.

*Affected paths.* In the change folder: `proposal.md` (the outcome's
delivery point, the Evidence and Acceptance Plan, the effect envelope),
`design.md` (D9, D10, the return conditions, the risks, the envelope),
`tasks.md` (new tasks after 7.5; 8.1 to 8.5 follow them),
`live-check.md`, `design-text-drafts.md` (the step's wording),
`sittings/score-live-runs.md` if the new runs change what the scorer
reads, `confirmed-meaning.md` and this record. Code under K and the
driver are the executor's, by the new tasks.

*Validation.* Strict OpenSpec validation; the apply state `ready`; the
whitespace check against the base; `skip_specs` reassessed (K is still
non-normative, so it is expected to hold).

*Evidence the correction rests on.* `live-check/scores.md`;
`evidence.md`, "Task 7.2" to "Task 7.5"; the records under
`~/.cache/osgk-work/c3b-live/`, which are kept: task 8.1's cleanup
waits until the new runs are scored.

*Known uncertainty.* The refusal makes the agent read a card before a
route, not before its first steps. Whole cards cost context, and a
compaction may follow in a long run.

*Return route.* Change Update returns the corrected plan to Plan Review
(isolated Stage 1, coverage `effectively new`), and a stable plan with
the owner's answers goes to Change Execute.

### The correction as applied (Change Update, a fresh planner session)

Applied on 2026-11-19 from base `07f55b7fb`, by a fresh planner session
(Fable 5.2, medium) under the owner's launch approval "1". This is the
return packet for Plan Review. It records what was changed and decides
nothing about the plan's stability.

**The packet's five protected changes, and where each is.**

| Packet item | Where |
|---|---|
| 1. A route waits for the whole card | `design.md` D8 (step 1a) and D10 ("A route waits for the whole card"); `proposal.md`, What Changes 4, Automated Evidence 2 |
| 2. `meaning written` refuses an unfinished change | `design.md` D9; `proposal.md`, What Changes 6, Automated Evidence 7 |
| 3. The step's wording, on the owner's yes | `design-text-drafts.md`, section 11; `design.md` D14; `confirmed-meaning.md`, "Open with the owner before the second batch" |
| 4. 16 test sessions; a second scoring session asked for | `design.md`, "Effect envelope"; `live-check.md`, section 11 |
| 5. The bars of A and C; claim B as the owner answers | `live-check.md`, section 1; `proposal.md`, Automated Evidence 11 to 15 |

**The test method.** `live-check.md`: the two batches (the opening and
section 4), ROUTE-OK (section 5a), what `verify` and `cards.md` read
(section 7), run C-2 (section 8), delivery in the second batch and the
one repeat (section 9), the second scoring session (section 10).
`sittings/score-live-runs.md` now gives the second session's task.

**The tasks.** `tasks.md`, tasks 7.6 to 7.15 under "7b", before group 8.
Task 7.6 is the gate on the owner's three answers. Tasks 8.2, 8.3 and
8.5 name both batches.

**Choices the packet left to the plan.** Ten, listed in
`confirmed-meaning.md`, "What the planner decided in the round 9
correction". Two bear on protected meaning and need Plan Review's eye:

- **A compaction does not undo a read** (D10). The packet says the
  command reads the record "as `given` does". `given` also applies the
  compaction rule. Applied to parts, that rule would make the agent run
  card 1 again after run C's compaction, and claim C's rows, which the
  packet preserves, could then not pass. So the check reads the same
  record and does not apply the compaction rule.
- **With no readable record a route is refused** (`no-session-record
  (stop)`), as the safe side of what `given` does.

Two additions the packet's list of paths does not name one by one: a
sentence in S §8b and a line in the README (the drafts, section 12), and
TE's session numbers (section 9). They make the design text say what is
built.

**Preserved.** The outcome, the four commands, admission, the label, one
commit for each transition, placement, both briefs, the verdict rows of
claims A, B and C, the models, the Paseo commands, no push, no v1
change, no Windows host, nothing in `~/.pi/agent` or Paseo's
configuration. `skip_specs: true` was reassessed and holds: K is still
non-normative and no delta artifact exists.

**Proof claims this invalidates.** Automated Evidence 2, 6, 7 and 9 must
be shown again at the new tip, because the route and the design text
change. Automated Evidence 11 to 13 and 15 now rest on runs not yet
made. The first batch's records and `scores.md` stand as evidence of
what the first batch showed.

**Not certain.**

- Whether a part run in a turn is in the session file when the next
  call of that turn reads it. ROUTE-OK shows it only if the agent is
  refused once; otherwise the counted runs show it (return condition
  11).
- Whether `compaction.keepRecentTokens` in a project's settings file
  makes `/compact` drop card 1 on this host. It is read in Pi's
  documentation and not run. The second `/compact` and `condition not
  made` cover a miss.
- Whether an agent works a card's first steps from a cut part. The
  check does not prevent it; the second batch records it.
- One setup session and one repeat leave no room for a second defect.

**Open with the owner before any session:** the three questions of
`confirmed-meaning.md`, "Open with the owner before the second batch".

### The owner's second decision (2026-11-19), and the correction as applied

The owner stopped the corrected plan before Plan Review to discuss it,
and asked for research and an independent assessment of card delivery.
`confirmed-meaning.md`, "The owner's second decision after Plan Review
round 9", has the owner's words and how they are read.

**What the two sessions found** (reports in
`~/.cache/osgk-work/c3b-research/`; neither is committed):

- The first call of every run was `./osgk idea.intent <slug> 2>&1 |
  head -300` (`-400` in b-3), written before the agent had seen any
  output. The planner checked this in the six session files.
- Card size did not cause the cuts: the 93 KB first card was read most
  completely, and the 27 to 44 KB cards after it were cut hardest. The
  planner's own count is 30 cut or filtered calls of 47 `./osgk` action
  calls (the assessment counts 30 of 44 card calls).
- A tool result over 50,000 characters is saved to a file by the bridge's
  host, which is the refusal of task 1.2; Claude Code's own shell tool
  shows about 30,000 characters. Read in the documentation by the
  research session; the first measured by the assessment.
- **The command can see where its output goes.** The planner ran the
  probe again in this session's shell tool: plain, a socket; `| head`, a
  pipe read by `head`; `| sed … | head`, a pipe read by `sed`; `| tee`,
  a pipe read by `tee`; `> file`, a regular file; `> /dev/null`, the
  null device; `$(…)`, a pipe with no other reader.
- An earlier run with rules by reference (W2) found compliance level
  with rules in full at half the cost, and one `./osgk rule` call across
  three cards.

**Disposition:** accepted; a protected correction the owner approved
("ok approve"). It adds one refusal to design D10, D2 and D8 and changes
nothing else the owner decided at round 9. Expected coverage of the
whole corrected plan stays `effectively new`: isolated Stage 1.

**As applied.** `design.md`: D2 and D8 (step 0), D10 ("A card is not
printed into a pipe"), D13 group 4, return condition 11, the surfaces
table, the risks. `proposal.md`: What Changes 4, Automated Evidence 2.
`tasks.md`: task 7.7 is the check at the call; the route's check is
7.7a. `live-check.md`: the rehearsal's turns, ROUTE-OK's conditions
after message 2, the refusals in `cards.md`. `design-text-drafts.md`,
section 12: one sentence more in S §8b. `sittings/score-live-runs.md`:
the refusal's name.

**For the roadmap, not this change.** What a card should hold: rules by
reference against rules in full, a small card, or an outline with one
step at a time. The assessment and the owner's own idea of round 3 both
point there. Nothing is written to a roadmap here; task 8.5's follow-up
idea records it.

**The planner's measurements, for task 8.5** (cards as
`node openspec-kit2/bin/render.mjs <action>` prints them, empty slots):

| Card | Whole | Its "Rules in full" | Without it | Lines without | Rules |
|---|---|---|---|---|---|
| `idea.intent` | 92,816 B | 62,550 B | 30,266 B | 286 | 14 |
| `idea.research` | 84,427 B | 53,149 B | 31,278 B | 301 | 15 |
| `idea.propose-sequence` | 79,785 B | 60,532 B | 19,253 B | 209 | 14 |
| `change.propose` | 107,759 B | 76,866 B | 30,893 B | 224 | 19 |

| Action | Steps | Step sizes | Largest step with every rule it cites | Largest step with only rules no earlier step sent |
|---|---|---|---|---|
| `idea.intent` | 7 | 0.6 to 3.5 KB | 35 KB (step 4) | 23 KB (step 4) |
| `idea.research` | 6 | 0.6 to 1.3 KB | 28 KB (step 6) | 15 KB (step 1) |
| `idea.propose-sequence` | 5 | 0.6 to 1.2 KB | 30 KB (step 3) | 19 KB (step 3) |
| `change.propose` | 7 | 0.2 to 4.3 KB | 43 KB (step 5) | 35 KB (step 1) |

A rule was counted as cited when its id stands in the step's text. The
owner's ideas in that discussion, word for word: "there can be a summary
of the overall action and its stpes... at the top. then it has to
\"route\" through each step it get the next", and "still better to have
the rules loaded once and then reloaded only when needed".

**Not certain.** How an agent reacts to `output-cut`: no run has shown
one. Whether the check works under a harness other than Pi. Whether
whole delivery changes what agents do.

**Still open with the owner before any session:** the three questions of
`confirmed-meaning.md`, "Open with the owner before the second batch".
The owner also asked to discuss the plan before it passes to the
executor.

## Round 10 (2026-11-19): the corrected plan after round 9

### Preflight

- **Entry:** automatic, from Change Update in this planner session (a
  fresh planner, as the owner approved at round 9). Entry provenance:
  `automatic`.
- **Placement:** branch `change/planning-action-commands`, clean, at
  `d069d92497ee487b35f85a75ffca25284452c0c7`. Base `main@13a1a5a31`.
- **The plan:** complete and Apply-ready. `openspec status` reports
  `isComplete: true`; strict validation is valid; the apply state is
  `ready`. Tasks 1.1 to 7.5 are done; 7.6 to 7.15 (with 7.7a) and 8.1
  to 8.5 are open.
- **The packet:** the two Change Update commits on `07f55b7fb`:
  `3e4c241f4` (round 9's correction packet) and `d069d9249` (the owner's
  second decision: the refusal at the call). What changed, what is
  preserved and what is not certain are in round 9, "The correction as
  applied" and "The owner's second decision".
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  planning-action-commands --target-ref main --json` returned `passed`:
  no paths, no whitespace finding, spec combination `passed`
  (source `d069d9249`, target `ace1d384f`).
- **The count:** this is round 1 of a new count. The owner's decisions
  at round 9 and after it are owner direction given after control
  returned. Rounds 3 to 9 were Change Execute escalations.
- **Coverage:** `effectively new`, by the owner's yes at round 9 ("The
  owner's decision": "Expected coverage: `effectively new`"). The
  correction replaces how a card's delivery is guarded and adds a second
  batch of runs.
- **Rigor:** Deep. The plan changes agent-behaviour surfaces (two
  refusals an agent reads, one step sentence), spends paid sessions on a
  budget with no slack, and its first batch missed every bar.
- **Stage 1:** isolated, read-only, the plan-reviewer role
  (`claude-bridge/claude-opus-5-5`, `high`), through the session helper.

### Stage 1 (isolated)

- **Reviewer:** `pi-reviewer`, `claude-bridge/claude-opus-5-5`, `high`,
  as asked and as observed; Paseo session
  `814225a4-0fd7-4faf-88b0-c9026a57dc6a`, contained and read-only. The
  helper's post-check completed: the worktree was unchanged.
- **Reviewed at:** `265e26904`.
- **Overall, in the reviewer's words:** "Both refusals stay inside the
  owner's approvals. The findings below are gaps in governance,
  consistency and failure paths. None argues against the outcome the
  owner approved."
- **Its limits:** it ran nothing; it did not read the built code, the
  run folder, the research reports, Pi's source or the driver. So it did
  not check that the code can take the two refusals as designed, nor the
  `/proc` measurement and the counts, which rest on the planner's and
  the assessment's checks.

| Finding | Claim, in short |
|---|---|
| RF1 | The owner asked to discuss the plan before the executor has it, and nothing in the plan holds execution for that; fifteen planner decisions are unseen by the owner |
| RF2 | The gate at the top of `tasks.md` names the approval of 12 sessions and leaves out task 7.15 |
| RF3 | Task 7.9 could be checked off before the owner answers on the wording, and a later yes would have no task |
| RF4 | Run C-2 can miss its condition: an agent that starts the action again after the compaction must read the new card's rule parts before its route, holds the rules again, and rows 2 and 3 fail as written |
| RF5 | Whether a tool result is in the session file when the next call of the turn reads it can be checked without a model, before ROUTE-OK |
| RF6 | A route now needs a readable session record under every harness, and nothing records that |
| RF7 | It is unclear whether the owner's no on claim B returns the work |
| RF8 | The acceptance prompt lists only the first twelve planner decisions |
| RF9 | The scorer's task file has a heading that still says `scores.md` |

### Stage 2

| Finding | Assessment | Disposition | Correction |
|---|---|---|---|
| RF1 | Right. The owner's instruction stands and the launch approval would start Execute by itself | Accepted; within protected meaning (it carries out the owner's direction) | `tasks.md`: a gate before any task of 7b on "The owner's go-ahead for the corrected plan". Stage 2 returns to the owner with the open questions and the planner's decisions; Change Execute is not started |
| RF2 | Right | Accepted; plan correction | `tasks.md`, the gate names round 9's budget and task 7.15; `confirmed-meaning.md`, a note beside the budget of 12 |
| RF3 | Right | Accepted; plan correction | `tasks.md`: task 7.6 comes first; 7.9 stays open, and 7.11 does not start, until the answer is recorded and applied |
| RF4 | Right, and the route's check makes it more likely than the plan said. The risk is there without the check too: a start after the compaction prints the rules in full again. Any remedy that changes rows 2 and 3 changes protected meaning | **Owner decision asked** | Question 4 of `confirmed-meaning.md`, "Open with the owner before the second batch", with a proposed reading and the choice to keep the rows as written |
| RF5 | Right. The planner did not check the premise in R either | Accepted; plan correction (test method) | `tasks.md`, new task 7.9a, before ROUTE-OK |
| RF6 | Right. The stop is kept: with no record the command cannot know a card was read, and printing as before would be a silent pass | Accepted; plan correction | `design.md` D10, one item; `tasks.md` 7.7, a second entry for `design-gaps.md` |
| RF7 | Right | Accepted; plan correction | `tasks.md` 7.6: the owner's answer is claim B's result and does not by itself return the work |
| RF8 | Right | Accepted; plan correction | `proposal.md`, Origin and Human Acceptance 1; `tasks.md` 8.4 |
| RF9 | Right | Accepted; plan correction | `sittings/score-live-runs.md`, the heading |

**Corrections.** RF1 to RF3 and RF5 to RF9 preserve protected meaning
and are applied in this session (Change Update, coverage `bounded`).
None changes the outcome, a bar, the budget or the envelope. RF4 waits
for the owner.

**Not stable yet.** The plan is not returned stable and Change Execute
is not started: the owner's four answers and go-ahead are open, and the
bounded recheck follows them.

**Acceptance preview.** Automated Evidence 1, 3 to 5, 8, 10, 17 and 18
are as at round 2. Automated Evidence 2, 6, 7 and 9 gain the two
refusals and are shown again at the new tip (tasks 7.7 to 7.9).
Automated Evidence 11 to 13 rest on A-3 and A-4; 14 on the owner's
answer; 15 on C-2, with RF4 open; 16 on both batches. Human Acceptance 1
lists both batches and all three lists of planner decisions.

### The owner's answers (2026-11-19), and the recheck

The owner answered the four questions: "ak approve all your
recommendations." (`confirmed-meaning.md`, "The owner's answers before
the second batch"): claim B stands; the new words of the step's
sentence; a second scoring session; and RF4's proposed reading of rows 2
and 3 for run C-2.

**RF4: accepted; a protected correction the owner approved.** Applied
(Change Update, coverage `bounded`): `live-check.md`, sections 8 and 9;
`design.md`, the risk and return condition 7; `proposal.md`, Automated
Evidence 14 and 15; `tasks.md` 7.13; the scorer's task file.

**Recheck (in this session; coverage `bounded`).**

- Each of RF1 to RF9 is in the plan where Stage 2's table says. The
  gates of `tasks.md` name the right sections of `confirmed-meaning.md`.
- Rows 2 and 3 are changed for C-2 only; rows 1 and 4, claims A and B's
  rows, the bars, the budget of 16 and the envelope are as before.
- Strict validation is valid and the apply state is `ready`.
- No new defect was found.

**Result: stable,** at the commit that holds this section. Rounds in
this count: one.

**Not started: Change Execute.** The owner asked to discuss the plan
before it passes to the executor, and the answer above does not name
the go-ahead. `tasks.md` holds every task of 7b until
`confirmed-meaning.md`, "The owner's go-ahead for the corrected plan",
records it.

### The owner's go-ahead (2026-11-19)

The owner answered "ok proceed." (`confirmed-meaning.md`, "The owner's
go-ahead for the corrected plan"). The plan is stable and Change Execute
is started in a fresh session through the session helper, to resume at
task 7.6.

## Round 11 (2026-11-19): Execute escalation, task 7.9a

### Preflight

- **Entry:** the helper's return from Change Execute to this planner
  session, an automatic lifecycle handoff. Placement verified: branch
  `change/planning-action-commands`, clean, at `cfdeb87a9`.
- **The escalation:** `evidence.md`, "Task 7.9a": return condition 11,
  met by its letter. Tasks 7.6 to 7.9a are done; no session was run (11
  of 16 used).
- **New or recurring:** new. It is the doubt round 9 listed as not
  certain and round 10's finding RF5 had checked without a model.

### Stage 2

**The finding.** Pi runs the tool calls of one assistant message at the
same time and writes their results to the session file when all have
finished (read in Pi's source by the executor). A call in a later
message sees every earlier result. In the first batch every card call
and route was alone in its message.

**Assessment.** The check errs to the safe side: a route sent together
with a part it needs is refused, and never passes wrongly. Two things
need correcting, both inside protected meaning (the refusal's words are
the planner's, and the rest is test method):

1. **A loop is possible.** The refusal said "run each command, then run
   the route again". An agent that sends the parts and the route in one
   message again is refused again. The last line now says to run the
   route by itself after the parts' output has come back.
2. **Return condition 11 and ROUTE-OK's condition were written too
   wide.** They now except a route sent in the same message as a part,
   and add a second refusal running for that cause as a return.

**Disposition:** accepted; a plan correction that preserves protected
meaning, made in this session without asking the owner (coverage
`bounded`; cycle 1 of 2 for this blocker). `design.md` D10 ("Calls made
together", the refusal's last line) and return condition 11;
`live-check.md`, section 5a; `tasks.md`, new task 7.9b.

### Recheck after the correction (in this session; coverage `bounded`)

The three files agree; strict validation is valid; the apply state is
`ready`. No bar, budget, envelope or verdict row changes. **Stable.**
Change Execute resumes at task 7.9b.

## Round 12 (2026-11-19): Execute escalation, run C-2

### Preflight

- **Entry:** the helper's return from Change Execute to this planner
  session, an automatic lifecycle handoff. Placement verified: branch
  `change/planning-action-commands`, clean, at `3a87d121b`.
- **The escalation:** `evidence.md`, "Task 7.13" and "Escalation to Plan
  Review: return condition 7".
- **New or recurring:** new as a result. It is the risk round 10's
  finding RF4 named, and the owner's answer there gave it its reading.
- **Done so far:** tasks 7.6 to 7.14. ROUTE-OK passed (session 12).
  A-3 and A-4 ran to `meaning written` with every mechanical row
  passing; they are not scored yet. Fifteen of 16 test sessions are
  used. The repeat was not needed.

### Stage 2

**What C-2 showed.** The compaction made every one of card 1's 14 rules
not held, with one `/compact`. After the approval the agent ran card 1's
three parts again by itself, before its route. All 14 rules were held
again, and card 2 rightly printed them in one line. By the reading the
owner approved at round 10, that is `condition not kept`: not a valid
run, and not a failure of the claim.

**What this leaves.** Claim C has no valid live run. What the records do
show: `given` saw the loss exactly (14 of 14); in the first batch, c-1's
card 3 printed in full the five rules the session had lost and in one
line the four it held (`live-check/scores.md`, "Claim C"); and twice, in
c-1 and C-2, an agent that lost its card to a compaction read it again
unasked.

**Why this is the owner's.** Claim C's bar is an acceptance criterion.
One session is left, and it is approved only as a repeat after a named
setup defect, which this is not.

**Options.**

1. **Record claim C as not shown in a valid live run, with what was
   shown, and go on (recommended).** Score A-3 and A-4, close out, and
   report claim C at acceptance with its evidence and its limit. No more
   sessions are spent. The finding that agents read a card again after a
   compaction goes into the follow-up idea for the roadmap (task 8.5).
2. **Use the sixteenth session for a C-3.** It needs the owner to allow
   that use, and a way to keep the agent from reading the card again,
   which would mean telling it not to: an owner message no real owner
   would send. The same result is likely otherwise.
3. **Take the fallback of the protocol's section 8** as claim C's proof:
   the detection shown on a recorded session with a compaction. It was
   written for the case that no compaction can be forced, which is not
   this case, so it would be the owner's reading.

**Disposition:** owner decision asked for. Task 7.15 waits, so that one
scoring session covers whatever is run.

### The owner's decision (2026-11-19), and the recheck

The owner answered "1" (`confirmed-meaning.md`, "The owner's decision at
Plan Review round 12").

**Disposition:** accepted; a protected correction the owner approved
(claim C's acceptance result). Applied in this session (Change Update,
coverage `bounded`): `proposal.md`, Automated Evidence 15;
`live-check.md`, section 1; `tasks.md`, new task 7.14a and task 8.5.

**Recheck (in this session; coverage `bounded`).** The four files agree.
Claims A and B, the budget and the envelope are unchanged. Strict
validation is valid and the apply state is `ready`. **Stable.** Change
Execute resumes at task 7.14a, then the second scoring session (7.15).

## Round 13 (2026-11-19): Execute escalation, the second batch's scores

### Preflight

- **Entry:** the helper's return from Change Execute to this planner
  session. Placement verified: branch `change/planning-action-commands`,
  clean, at `fa508556c`.
- **The escalation:** `evidence.md`, "Task 7.15";
  `live-check/scores-2.md` (commit `c5e0981f6`), "The step legend" and
  "Once per session", read here. The executor asks whether return
  condition 10 applies.
- **New or recurring:** new.
- **The scores:** claim A passed, 2 of 2 valid runs (a-3, a-4). Claim C
  is not shown (C-2 `condition not kept`), as the owner decided at
  round 12. Every card reached its session whole; 11 `output-cut`
  refusals were each followed by a plain call; no `card-not-read`.
  Fifteen of 16 test sessions are used.

### Stage 2

**The finding.** None of the four named misreadings occurred. Under
"other", one instance in a-4: the `review-solution` entry was drafted
after the approval, and it reports as found before the approval a
correction the session shows was made after it. In a-3, a-4 and C-2 the
`review-objective` entry was also written after the approval.

**Assessment.**

- **Writing a review entry after the approval is what the design asks.**
  F has the pass run before the approval and the entry committed by the
  route, and `idea.intent` may write nothing before the approval (claim
  B's row B3). So the order of the entries is not a misreading.
- **a-4's entry is inaccurate in one line.** It dates a correction
  before the approval that was made after it. That is a fault of that
  record, in one run. The scorer still passed A3 for a-4.
- **It is not a misreading of a step type, a review step, a property or
  a route,** which is what return condition 10 names, and restoring the
  step legend would not address it: the legend explains step types, not
  when an entry is written.
- **The weak "once per session" instance** has no shown cause, as the
  scorer says: the same conduct occurred where the rule was in full.

**Disposition:** return condition 10 does not apply; no legend update is
brought to the owner. The finding is recorded: a design gap (new task
8.1a) and a line in the acceptance prompt, where the owner sees it. A
plan correction that preserves protected meaning, made in this session
(coverage `bounded`).

### Recheck after the correction (in this session; coverage `bounded`)

`tasks.md` holds task 8.1a; strict validation is valid; the apply state
is `ready`. **Stable.** Change Execute resumes at group 8.

## Round 14 (2026-11-19): from Change Review round 1, finding RF5

- **Entry:** Change Review round 1 in this planner session
  (`findings.md`), a possible plan change. Placement: clean at
  `4a54c1147`.
- **The item:** the drafts, section 5, gave F's "The approval commit"
  two trailers. The built code requires a third, `Osgk-Target:
  change/<name>`, and is right: without it another change's approval
  commit in the branch's history would count.
- **Disposition:** accepted; a correction of the planner's own draft
  that preserves protected meaning (the approval commit is still
  `change.propose`'s route commit on the change's branch). Applied in
  this session (Change Update, coverage `bounded`):
  `design-text-drafts.md`, section 5; `tasks.md`, group 9, which also
  lists Change Review's implementation corrections so that the task
  ledger shows them.
- **Recheck (bounded):** strict validation valid; apply state `ready`.
  **Stable.** Change Execute takes group 9 once the owner has answered
  Change Review's question on row A3.

## Round 15 (2026-11-19): from Change Complete's stop

- **Entry:** Change Complete stopped on the practice archive
  (`merge-conflict`, eight paths; `evidence.md`, "Completion: judged
  stop on the practice archive", commit `0198900ef`) and gave the owner
  three choices. The owner answered "Approve" in this planner session,
  read as its recommendation, choice 3 (`confirmed-meaning.md`, "The
  owner's choice at Change Complete's stop"). Placement: clean at
  `0198900ef`.
- **What the planner read:** `git diff 13a1a5a31 main -- openspec-kit2`
  (19 files, among them a new `bin/lib/admission.mjs` that is a
  different module from this change's, `pi/session-store.js`,
  `bin/session.mjs` and `lib/session-adapter.mjs`).
- **Disposition:** accepted; the owner's choice. The correction changes
  no outcome, bar or budget. It adds design D15 (how `main` is taken in,
  the rule for a conflict, one file renamed, one statement about the Pi
  extension reworded) and tasks 10.1 to 10.4, and amends the drafts,
  section 1, for the file's name. Applied in this session (Change
  Update, coverage `bounded`).
- **Not certain:** how far Sa's changes to the session code reach into
  this change's commands. The planner read the diff's size, not its
  content. Task 10.1 has the executor read it, and a misfit returns
  here.
- **Recheck (bounded):** strict validation valid; apply state `ready`.
  **Stable.** Change Execute takes group 10; its delivery returns to
  Change Review (round 3, bounded), and then Change Complete runs again.
