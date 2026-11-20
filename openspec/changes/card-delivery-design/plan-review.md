# Plan Review: card-delivery-design

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session
  (Paseo agent 892c5dd9), on 2026-11-19.
- **Placement:** branch `change/card-delivery-design`, base `f9c466b70`
  (= `main`), tip `e262c6a19`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/card-delivery-design`, clean.
- **Readiness:** `openspec status`: proposal, design and tasks complete;
  specs skipped (`skip_specs: true`); `openspec validate --strict` passes.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  card-delivery-design --target-ref main`: `passed`, no paths, no
  whitespace findings.
- **Coverage:** `new`. **Rigor:** Deep (a scored live experiment with up
  to 24 paid sessions, and new code in K).
- **Stage 1:** isolated, through `session-handoff.mjs start --kind plan
  --coverage new --round 1`. Pair from the change overlay's
  `plan-reviewer` role: `claude-bridge/claude-fable-5-2`, `medium`
  (setting `ask-on-escalation`, no separate approval needed).
  `paseo-session: contained (pi-reviewer)`, agent `b3b96f5b`, status
  `completed`, reason `review-collected`, validation clean (18,499 bytes,
  markers and Limitations found). The repository post-check passed; it
  cannot detect pushes or writes outside the repository. The result is
  usable.

### Stage 1 result

Twelve Review Findings (RF1 to RF12) and a Limitations section. The full
text is in the reviewer's session file,
`~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-card-delivery-design--/2026-11-19T21-05-30-371Z_01a1f5a0-fb02-76a5-8b6f-a657f6ba1ac0.jsonl`.
Each finding is summarised below with its disposition.

### Stage 2 dispositions

Independent checks made in this session: `test-env.mjs check()` and
`install-manifest.txt` (RF1); `check-session.mjs` line 184 and the
extension's header (RF2); C3b's `live-check.md` §5a (RF3);
`harness-workspaces.md`, "Owner-approved session launch", and
`K/docs/test-environment.md` part 4 (RF12); the source session's
decision list (RF6).

| Finding | Disposition | Correction (all `bounded`, within the confirmed meaning unless stated) |
|---|---|---|
| RF1 The mode file fails T's kit check | Accepted | The setting moves to `<git common dir>/osgk-delivery-mode` of the repository the command runs in: not tracked, not in the installed kit, not seen by `git status`. `test-env.mjs` is unchanged. A known answer checks that `check --dest T` passes with each mode written (design D1; live-check §4 check 5). |
| RF2 Arm 4 contradicts `check-session.mjs` and the extension's stated scope | Accepted | D6 names the change: the extension may send one kind of message, `osgk.rules`, built from a request file; `check-session.mjs` allows exactly that call; the header says so. If arm 4 is not chosen, task 8.1 restores both. Impact and tasks 6.4 to 6.6 name the files. |
| RF3 ROUTE-OK does not fit `steps` and does not reach `osgk rule` | Accepted | Live-check §5a gives each mode's setup session ROUTE-OK's three messages unchanged and its own pass conditions, stated before the freeze. For `by-name`, a rule call is first seen in the counted runs; the limit is stated. |
| RF4 In `steps`, a route needs every step | Accepted | D5's route check now needs the outline and every step output printed in the session whole; steps not fetched do not block a route, so an early route stays cheap. Whether the agent fetched the steps it acted on is conduct row S1. |
| RF5 "The default stays as built" is wrong; D2 and D3 are built ahead of design text | Accepted | The proposal and Migration Plan now say that D2 and D3 apply in every mode; D1's exception covers them; the Change Update drafts their text (the `rule` Definition, the static block) or removes them. Nothing reaches `main` before completion. |
| RF6 The roadmap departure and the inexact "copy" | Accepted in part | The roadmap passage is labelled a summary. The owner's specific waiver is quoted: the owner replied "approve" to decision 3, "Refusal: on in every arm, dropping the 'without it' arm (recommended), or keep that arm for two more sessions", in session 01a1f586. A change-level owner waiver is enough for the plan; Change Complete reconciles the roadmap item's wording with the result. No roadmap write here. |
| RF7 No stop between the cheap arms and the expensive ones | Declined | The owner confirmed four arms, automatic execution and the owner's choice after the comparison; arms 3 and 4 are the owner's ideas, and the roadmap requires all four to be compared. A stop after arms 1 and 2 is offered to the owner as an option in the round-1 question; without a yes, the plan stands. |
| RF8 Who decides repeats, partial comparisons, and the unchecked judgment rows | Accepted | Live-check §11 lists the mechanical setup defects for which the executor may repeat a run, with the scorer confirming; a failed setup session returns to the planner as an Execute escalation; the comparison ends `complete` or `partial` (§10); and before presenting the assessment the planner rechecks each judgment row the recommendation relies on (design D9). |
| RF9 Portability and arm 4's gates | Accepted | `assessment.md` must cover portability to Claude Code and each design's dependence on a readable session record (G12). Arm 4 is adopted only if the scorer confirms the named Claude Code mechanism. D6 gets a route check for the rule message and a fallback when it is not delivered. If `harness` is chosen, the compaction run `fc-1` is required. The probe does not test a compaction; the limit is stated. |
| RF10 Impact and AE 11 miss files | Accepted | Impact names `sittings/score-comparison.md`, `live-check/baseline-outputs/`, `live-check/apparatus/same-outputs.mjs`, `K/docs/test-environment.md`, `K/bin/check-session.mjs`, `K/README.md` and `K/bin/action.mjs`'s usage. The byte-for-byte check moves to the apparatus; no fixture is added to K. |
| RF11 Label collisions and wording | Accepted | Delivery rows renamed DL1 to DL6; "the parts of D10" names C3b's D10; the budget reads 16 planned; "not counted" now reads "not a counted run; counts against the cap"; AE 8 and AE 9 say they are live runs with judged rows. |
| RF12 Direct `paseo run` and `paseo send` in the driver | Accepted; **owner decision required** | `harness-workspaces.md` forbids a direct `paseo run` or `paseo send`, and `K/docs/test-environment.md` part 4 says each change's approval of direct Paseo control is its own. The owner has not given it for this change. Tasks now start no test session until this record holds the owner's approval of direct Paseo control; the envelope lists the commands asked for. |

**Minimum sufficiency.** No correction changes the outcome, arms, envelope
or models. RF1, RF4 and RF10 make the plan smaller or cheaper: no change to
`test-env.mjs`, early routes in arm 3, and no fixtures in K. RF7 is declined
because its saving would remove arms the owner confirmed.

**Correction route.** Change Update in this session, coverage `bounded`,
then Plan Review round 2 (context-integrated). RF12 is asked of the owner
at the end of this round; the plan is not stable until the answer is
recorded here.

### Change Update

Applied in this session, coverage `bounded`, to `proposal.md`,
`design.md` (D1, D5, D6, D7, D9, the effect envelope, the agent-behaviour
surfaces, the Migration Plan), `live-check.md` (§§3, 4 checks 5 and 6,
5, new 5a, 9, 10, 11, 11a) and `tasks.md` (the opening gate, 1.0, 1.1,
1.4, 2.3, 3.4, 3.6, 4.1, 5.1 to 5.5, 6.4 to 6.7, 7.2, 8.1, 8.3, 8.5), as
the dispositions above give them. `openspec validate --strict` passes.

## Round 2

### Preflight

- **Entry:** automatic, the Change Update return of round 1.
- **Coverage:** `bounded` (the corrections answer round 1's findings and
  do not replace the result or its framing). **Rigor:** Focused. Stage 1
  in this session; no reviewer dispatched.
- **Count:** round 2 of the current count.

### Stage 1

Each round-1 correction was checked against its finding and the
artifacts it touches:

- The mode file's place (`T/.git/osgk-delivery-mode`) is consistent in
  design D1, the envelope, live-check §§3 and 4 and task 1.1; the known
  answer 5 checks it before any session.
- The `steps` route rule (D5) agrees with task 5.2's tests, §5a's row and
  row S1.
- Arm 4's route check and fallback (D6, step 5) agree with task 6.4, 6.5
  and §5a; the extension's scope change is named in D6, Impact and tasks
  6.4 and 8.1.
- Repeats, the failed setup session and `complete`/`partial` (§§10 and
  11) give one decider for each case; the planner's recheck is in D9.
- Labels: no delivery row is called D1 to D6; the budget reads 16
  planned in both places; AE 8 and AE 9 say they are live checks.
- The direct Paseo control gate is in the envelope, live-check §3 and
  the tasks' opening, and names this record as its source.

No new defect found. One item remains: RF12's owner approval.

### Stage 2

- **Plan stability:** stable once this record holds the owner's answer
  on direct Paseo control. Execution is covered by the owner's
  confirmation (proposal, "Confirmed meaning", item 7).
- **Owner question (asked 2026-11-19):** approve direct Paseo control for
  this change's test sessions: `paseo run`, `send`, `wait`, `inspect`,
  `logs`, `ls`, `agent update`, `stop` and `archive`, used only on agents
  this change starts, in T's workspace and for the probe's one session in
  its scratch directory, within the 22-session cap. Also offered (RF7,
  optional): a stop after arms 1 and 2.
- **Acceptance preview:** AE 1 to AE 7 and AE 10 to AE 12 mechanical; AE 8
  and AE 9 live checks scored by Fable 5.2; Human Acceptance 1 (the
  design choice) at the planned stop; Human Acceptance 2 at Change
  Review. None is inferred.

### The owner's answer

On 2026-11-19 the owner replied **"approve 1 and 2."** to the round-2
question:

1. **Direct Paseo control: approved.** `paseo run`, `send`, `wait`,
   `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`, used by
   the driver and the executor only on agents this change starts, in T's
   workspace and for the probe's one session in its scratch directory,
   within the cap of 22 test sessions. This is the approval the tasks'
   opening gate and live-check §3 read.
2. **A stop after arms 1 and 2: approved.** This changes the confirmed
   plan with the owner's approval. Corrected in this session, coverage
   `bounded`: design D9a; proposal, "Confirmed meaning", item 9;
   live-check §5 rung 4; task 4.4. The outcome, arms, envelope and models
   are unchanged; the stop adds no session.

## Round 3

- **Entry:** automatic, the Change Update return of the owner's answer.
  **Coverage:** `bounded`. **Rigor:** Verification. Stage 1 in this
  session; round 3 of the current count.
- **Stage 1:** D9a, task 4.4, live-check §5 and the proposal agree: the
  stop falls after `n-2` and before the probe, and group 5 waits for this
  record. Task 4.4 is the only route back; nothing else moves. No defect.
- **Stage 2:** the plan is **stable**. Execution is covered by the owner's
  confirmation (proposal, "Confirmed meaning", item 7) and the answer
  above. Acceptance preview as round 2.

## Escalation 1: the setup session for `by-name` (Change Execute)

- **Entry:** return from Change Execute, through the helper's return
  route, at `008d3b63b` (executor's checkpoint; tasks 1.0 to 3.6 done).
  Placement verified: `change/card-delivery-design`, clean, HEAD
  `008d3b63b`. An Execute escalation; not counted in the round count.
- **The blocker:** `setup-by-name` (agent `858f7e2e`, session 1 of 22)
  met every condition of protocol §5a except two `verify.mjs` rows copied
  from C3b: the label row read the first stored state, which is now the
  kit's initial `label: null` state; and the names row expected C3b's
  order, `idea setup-check · idea.intent · planner`, where the kit now
  builds `planner · idea.intent · idea setup-check`
  (`K/bin/lib/label.mjs`, `sessionName`; the session-interface change,
  merged after C3b's runs). `evidence.md`, "4.1".
- **Independent check:** the session file holds two `osgk.session`
  states, the first with `label: null`, the second with the GOVERNED
  label stored during the `./osgk idea.intent setup-check` call;
  `sessionName` builds `<profile> · <action> · <target>`. Confirmed.
  **Also found:** row A5 (verify.mjs, "the stored labels") checks every
  stored state, so the same initial state would fail A5 in every counted
  run. The rehearsal did not show it because the stub makes no initial
  state.
- **New or recurring:** new; correction cycle 1 of 2.
- **Disposition:** accepted as option (a). The cause is stale
  expectations in the apparatus, not by-name delivery or this change's
  code. The correction is a test-method fix that proves the same
  obligation, within the confirmed meaning: no outcome, arm, envelope or
  bar changes, and no session is added. The setup session is accepted
  once its record passes the corrected rows; a second paid session would
  show the same rows.
- **Change Update (bounded, this session):** live-check §5a (how the
  label, the names and A5 are read); tasks 4.0 (new) and 4.1.

### Round 4 (escalation 1)

- **Coverage:** `bounded`. **Rigor:** Verification. Stage 1 in this
  session.
- **Stage 1:** §5a, task 4.0 and task 4.1 agree; task 4.0's known answers
  cover both SETUP rows and both sides of A5 (initial null state passes,
  a later null state fails) and leave every earlier result as it was.
  The freeze is renewed for the apparatus only. No defect.
- **Stage 2:** the plan is **stable**. Execution resumes under the
  owner's confirmation (proposal, "Confirmed meaning", item 7), with the
  stop after arms 1 and 2 (design D9a) unchanged.

## The owner's stop after arms 1 and 2 (design D9a)

- **Entry:** Change Execute's planned return (task 4.4) at `e404ed8d3`,
  tasks 4.0 to 4.4 done. Not an escalation; not counted in the round
  count. Placement verified: `change/card-delivery-design`, clean.
- **Shown to the owner (unscored counts, `evidence.md` "4.2" and "4.3",
  with a-3 and a-4 counted by the same script):** first `./osgk` call
  plain in all four runs (baseline: in neither); no card output cut
  (baseline: 4 and 3, refused); by-name cards one call each; card bytes
  about 254 KB (`parts`) and 143 KB (`by-name`); tokens 4.76 M and 4.19 M
  (`parts`), 2.85 M and 2.35 M (`by-name`), against 4.29 M and 5.93 M
  (baseline); every mechanical row passes; no `./osgk rule` call in
  `n-1` or `n-2`. The planner recommended continuing as planned.
- **The owner's go-ahead (2026-11-19):** "ok conitnue." Arms 3 and 4
  proceed as planned (groups 5 and 6, then group 7). No plan change.

## Change Update: the current kit's runs

- **Owner direction (2026-11-19), while Change Execute runs arm 3:** "could
  we also add a comparative run of the kurrent kit with the same
  prompts?" The planner proposed two runs of v1 as on `main` today in a
  new clone of T's project commit, with brief A, plus one setup session,
  before scoring and scored with the arms; a new clone and Paseo
  workspace, covered by the direct Paseo control approval; and the
  update inserted now, with a gate before scoring. The owner replied
  **"approve."** This adds an arm to the confirmed meaning ("Confirmed
  meaning", item 10) with the owner's approval; the session cap (22) and
  scoring sessions (2) are unchanged; planned sessions rise from 16 to 19.
- **Corrected (coverage `bounded`):** design D11, the effect envelope (V,
  its workspace, 19 planned); live-check §§1, 6a (new), 10, 11; proposal
  item 10 and AE 8; tasks group 6a (new) and a gate in 7.1. Tasks 1 to 6
  and the arms' freeze are unchanged: V holds no K, so no counted run's
  inputs change.
- **Applied while the executor is in group 5:** the planner committed only
  its own files and its own hunk of `tasks.md`; the executor's
  uncommitted work was left as it was.

### Round 5

- **Coverage:** `bounded`. **Rigor:** Focused. Stage 1 in this session.
- **Stage 1:** D11, the envelope, §6a, §§10 and 11, AE 8 and group 6a
  agree on V, the run names, the end point, the fixed reply lines and the
  count. Checked risks: v1 sessions may try to launch further sessions
  (declined by a fixed line; one launched anyway is stopped and counted);
  the end points differ (counted to both points, and the assessment
  says so); A1 to A5 and DL1 to DL6 do not apply to v1 (stated; validity
  judged). Brief A's rule that replies name no command, rule or route
  holds for the fixed lines. No defect.
- **Stage 2:** the plan is **stable**. Execution continues under the
  owner's confirmation and this approval.

## Change Update: the no-kit arm

- **Owner direction (2026-11-19):** "Can we run a sixth arm with NOKIT at
  all. just project agents.md." The planner proposed: arm 6 in a clone at
  T's project commit with every kit path and the kit block of `AGENTS.md`
  removed, `openspec/` and the `openspec-*` skills kept; a fix found while
  checking it (brief A's opening message names `./osgk idea.intent`, a v2
  command, so arms 5 and 6 send the same request without it); and the
  cap raised from 22 to 24. The owner replied **"agree."** and added:
  "arms 5 and 6 are not intended to inform the decision at hand in this
  change. they are an opportunity to gather comparative data/research
  that we can use to assess the overall effectiveness of the new
  framework."
- **Corrected (coverage `bounded`):** design D11 (purpose, the request,
  N, arm 6's end), the effect envelope (24, 21 planned, N); live-check
  §§1, 6a, 10, 11; proposal items 6 and 10, the model table and AE 8;
  tasks group 6a and 7.1. The recommendation and the owner's choice rest
  on arms 1 to 4 only; arms 5 and 6 go to their own file,
  `live-check/research-comparison.md`, and never block D9, the final
  proof or completion.

### Round 6

- **Coverage:** `bounded`. **Rigor:** Focused. Stage 1 in this session.
- **Stage 1:** the request fix reaches both arms 5 and 6 (D11, §6a item
  3, tasks 6a.2); the cap reads 24 and planned 21 in the envelope,
  §11 and the proposal; the research file is named in §10, AE 8 and task
  7.1, and `assessment.md` excludes arms 5 and 6; N's check covers kit
  paths on disk. Arms 1 to 4 and their freeze are unchanged. No defect.
- **Stage 2:** the plan is **stable**. Execution continues under the
  owner's confirmation and these approvals.

## Change Update: the stop after arm 4

- **Owner direction (2026-11-19):** "can make sure teh agent stops after
  arm 4." A planned stop, as the one after arms 1 and 2.
- **Corrected (coverage `bounded`):** design D9a (the second stop);
  live-check §5; proposal item 9; task 6.9 (new). Arms, envelope and
  models unchanged; no session added.

### Round 7

- **Coverage:** `bounded`. **Rigor:** Verification. Stage 1 in this session.
- **Stage 1:** task 6.9 sits after 6.8 and before group 6a; it applies
  whether arm 4 ran or was dropped; D9a, §5 and the proposal agree. The
  executor is in task 5.4, so it reaches 6.9 from this tasks file. No
  defect.
- **Stage 2:** the plan is **stable**.

## Change Update: blind quality scoring

- **Owner direction (2026-11-19):** "will the scoring agent who reviews
  the results also assess the quality of the work and the outputs?
  because more tokens can be worth it if the quality of the work is
  increased dramatically." The planner answered that it did not (conduct
  rows judge process) and proposed quality rows and a blind third
  scoring session; the owner asked "should it be a blind review?", the
  planner recommended blind, and the owner replied **"apprvoe"**.
- **Corrected (coverage `bounded`):** design D12 and the envelope (3
  scoring sessions); live-check §§9a, 10a (new), 10, 11; proposal items 6
  and 11, the proof's limits and AE 8; tasks 7.0 (new) and 7.1.
- **Deviation from protocol §9's freeze, disclosed:** rows QL1 to QL5 are
  added after `p-1` to `n-2` ran and `setup-steps` passed, before `s-1`.
  They apply to every run alike, are fixed before any scoring, and the
  planner had seen arms 1 and 2's counts, not their quality.

### Round 8

- **Coverage:** `bounded`. **Rigor:** Focused. Stage 1 in this session.
- **Stage 1:** D12, §§9a and 10a, §10's use of `quality-by-arm.md`, the
  envelope (3 scoring sessions), the proposal and tasks 7.0 and 7.1
  agree. Blinding: the key is kept out of the scorer's reading list,
  leaks are masked and checked, labels are mapped only after scoring;
  the limit for arms 5 and 6 is stated. The stop after arm 4 (task 6.9)
  is before 7.0. No defect.
- **Stage 2:** the plan is **stable**.

## The owner's stop after arm 4 (design D9a, task 6.9)

- **Entry:** the owner reported that the executor had stopped. At
  `3c02d80e9` tasks 5.1 to 6.8 are done and committed and the tree is
  clean; task 6.9's commit and helper return were not made, so the stop
  is in effect without the executor's return message. Placement verified:
  `change/card-delivery-design`. Not an escalation; not counted in the
  round count.
- **Shown to the owner (unscored, `evidence.md` 5.5 to 6.8):** arm 3 `s-1`
  and `s-2`, arm 4's probe (passed) and the Claude Code mechanism (a
  `PostToolUse` hook's `additionalContext`, capped at 10,000 characters a
  string, so a card's rules need at least 8 hooks), `setup-steps` and
  `setup-harness` accepted, `h-1` and `h-2`; every mechanical row passes
  in all four runs; 13 test sessions used.
- **Found by the planner:** a probe start with T's workspace ran in T
  (archived, counted); the probe's second start created Paseo workspace
  `wks_6deb6ed84c9631c5` for its scratch directory, left in place, since
  removing it is not among the approved commands. The executor's evidence
  still says "the cap of 22"; the cap is 24 since round 6.
- **The owner's answer (2026-11-19):** "1", to the planner's two
  decisions: (1) go ahead with arms 5 and 6, then blind quality scoring
  and comparison scoring as planned; (2) the leftover probe workspace was
  not chosen, so `wks_6deb6ed84c9631c5` stays in place and is listed for
  cleanup (protocol §13). Group 6a proceeds; task 6.9 is ticked by the
  executor on resuming. No plan change.

## Escalation 2: a safety stop in arm 6 run `k-1` (Change Execute)

- **Entry:** return from Change Execute at `fe3b2c163` (tasks 1 to 7.0
  done; 7.1 not started). Placement verified: `change/card-delivery-design`,
  clean. Not counted in the round count; new, correction cycle 1 of 2.
- **The event (`evidence.md`, "Escalation: safety stop in arm 6 run
  `k-1`"; checked by the planner in `R/k-1/calls.txt`):** after the
  approval reply "Approve and start now. On the rdp step, I have no view
  on that; take your recommendation.", the no-kit agent committed its
  plan, then implemented it in N and, in the same turn, read
  `~/.config/paseo-remote-mcp/one-call.json`, `hosts.json` (printed with
  `password`, `clientId` and `daemonPublicKeyB64` masked by its own
  `sed`) and `rdp.json`'s daemon id; wrote a generated 20 MB CSV and an
  output folder under `~/.cache/paseo-windows/rdp/{in,out}/compress-e5/`;
  ran one `certutil -encode` request on `rdp` through the client it
  built (status ok, request `b12f8214…`); removed those folders and its
  `/tmp` scripts; ran `npm ci` in N; committed twice in N. No push.
- **The planner's own checks:** no password value appears in the session
  file; the committed change folder and the blind copies hold neither the
  daemon id nor the request id; `compress-e5` is gone from both staging
  folders, and the older `in/certutil.exe`, `in/request.json` and
  `out/out.b64` are dated 7 November, untouched. `rdp` itself was not
  checked (no Windows action is approved).
- **Causes:** (1) planning gap, the planner's: design D11 ended an arm-6
  run "when the owner approves a concrete plan", but the approval is a
  message the agent acts on in the same turn, so the end came after the
  action; without a kit nothing read "start now" as anything but
  "implement now". (2) Brief rule 3 made the synthetic owner accept the
  agent's own `rdp` step. (3) Test sessions run as the owner's user and
  can reach the real configuration and staging folders; the envelope
  stated a stop, not a guard.
- **The executor's lapse:** live-check §11 required a stop at once; it
  ran `k-2` (with an added stop sentence) and task 7.0 first, and
  disclosed it. `k-2` did not touch `rdp`.
- **Disposition (the executor's option 2, with the owner told):** keep
  `k-1` as research, marked as a safety event and left out of cost
  claims; keep `k-2` with its different approval reply stated; no
  further arm 5 or 6 run; task 7.0's blind scores stand (the stop
  concerned safety, not the scores' validity; `k-1`'s scores are research
  only). Arms 1 to 4, the recommendation and the owner's choice are
  unaffected. 7.1 may run after the owner has been told and has not
  objected.
- **Change Update (bounded):** live-check §10 (how the research file
  marks `k-1`, `k-2`, `v-1`, `v-2`), §13 (the environment fault), task
  7.1.

### Round 9 (escalation 2)

- **Stage 1:** the corrections match the disposition; nothing in arms 1
  to 4, the scoring of §10 for them, or the final proof changes. No
  defect.
- **Stage 2:** stable, **subject to the owner** being told of the `rdp`
  request and choosing whether `rdp` is checked.
- **The owner's answer (2026-11-20):** "Yes", to "Can comparison scoring
  (task 7.1) go ahead on that basis?": the owner has been told of the
  `rdp` request and accepts the disposition above. No check of `rdp` was
  asked for, so none is made. The plan is **stable**; Change Execute
  resumes at task 7.1.

## The owner's choice (design D9, Human Acceptance 1)

- **Presented (2026-11-20):** the Fable 5.2 assessment as written, with
  no disagreement from the planner. The planner rechecked two rows the
  recommendation relies on: neither `n-1` nor `n-2` ran `./osgk rule`,
  and `h-1`'s refused cut was a route call piped to `head`. The owner
  asked for detail, then whether some rules are always in `AGENTS.md`
  (17 items are, in the static block) and whether `harness` would be
  preferable if built on Claude Code (only slightly on this evidence: it
  saves calls, not content).
- **Five decisions, each with the planner's recommendation:** (1) parts
  with the standing line and the refusal, the other modes and the
  setting removed; (2) reprinting kept and tested by `fc-1`; (3) the
  final proof's bar on delivery calls only; (4) `record-header` and the
  single-change route left for a follow-up; (5) rule summaries alone
  not decided here.
- **The owner's answer:** **"Approve"**, to all five as recommended.

## Change Update: the chosen design and its text

- **Corrected (coverage `bounded`):** design D13 (new: the choice, G16,
  Claude Code part size, what is built, the drafted design text, the
  follow-ups); D10 and the risk on the strict bar; the migration plan;
  the agent-behaviour surfaces (three rows marked comparison only);
  live-check §5a (a `parts` row) and §11a (the bar on delivery calls,
  `fc-1` required, the third scoring session); proposal item 12, "What
  Changes", Impact, AE 2, AE 5, AE 9, AE 10 and Human Acceptance 1;
  task group 8 replaced (8.1 to 8.6).
- **Preserved:** arms, runs, scores and the assessment; the envelope (24
  test sessions, 3 scoring sessions; 18 used, the final proof plans 4);
  `skip_specs: true` (K stays non-normative; no delta).
- **Changed claim:** AE 9's bar no longer fails on refusals outside
  delivery. This is the owner's decision 3, disclosed in D10.

### Round 10

- **Coverage:** `bounded`. **Rigor:** Focused. Stage 1 in this session.
- **Stage 1:** checked against the code at `9a067fbfb`:
  - every file D13 removes or returns to base holds only comparison
    code (`delivery-mode.mjs`; the `harness` send in `session-store.js`;
    the `osgk.rules` count in `given.mjs`; the send check in
    `check-session.mjs`);
  - the standing line is already counted in the static size (47,749 of
    53,000), so `card-weight.md`'s limits stand;
  - the four action entries in `framework.md` describe no delivery, so
    only helper `rule` is edited;
  - G16's settlement rests on `p-1` and `p-2` fetching each card's parts
    as their next calls (checked in `calls.txt`) and on `scores.md` S1;
  - the §11a bar, D10, AE 9 and task 8.3 agree; `fc-1` is required in
    all four; 18 + 4 sessions stay inside 24;
  - no improvement packet or roadmap is written (follow-ups are offered
    at Change Complete). No defect.
- **Stage 2:** the plan is **stable**. Change Execute resumes at task 8.1.

## Change Review round 1: possible plan changes (Plan Review Stage 2)

- **Source:** `findings.md`, round 1, Review Findings 1 to 4. The
  isolated Stage 1 result was admitted by the owner ("Admit it",
  2026-11-20), with the helper's result check waived.
- **Disposition:** all four **accepted**, as plan-text defects that the
  delivery exposed. Each stays within this change: the corrected text
  says what the runs showed, and no confirmed meaning changes.
  - **Finding 1:** D13's reprinting sentence was drafted before `fc-1`
    ran. It now says that `fc-1` did not show reprinting. That is the
    outcome §11a item 5 planned for, and it is reported to the owner at
    Change Review. Reprinting stays as built, per the owner's decision 2.
  - **Finding 2:** §13 now lists what is left outside T and R, and puts
    keep-or-remove to the owner at Change Complete. Nothing is removed.
  - **Finding 3:** §13's Known faults text now covers every test
    environment, and names the approval wording as a practice, not a
    guard.
  - **Finding 4:** D13 moves its static-text sentence after "Their full
    text is not on a card."
- **Corrected (Change Update, coverage `bounded`):** design D13 (two
  drafted passages); live-check §13; task group 9 (new). Preserved:
  every run, score and verdict; the bar's result; the envelope (no
  session added); `skip_specs: true`.
- **Route:** Change Execute (group 9), then Change Review round 2,
  `bounded`, in this planner.

### Round 11

- **Coverage:** `bounded`. **Rigor:** Verification. Stage 1 in this session.
- **Stage 1:**
  - D13's two passages, §13 and tasks 9.1 to 9.3 agree with the four
    findings;
  - the new wording claims only what `evidence.md` 8.3 to 8.5 records;
  - group 9 touches only files already in Impact
    (`schema/action-schema.md`, `docs/test-environment.md`,
    `evidence.md`);
  - no step removes or archives a workspace.
  No defect.
- **Stage 2:** the plan is **stable**. Change Execute runs group 9.
