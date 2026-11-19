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
