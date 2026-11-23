# Plan Review: change-write-and-planning-review

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session (Paseo agent `29568559`), on 2026-11-21.
- **Placement:** branch `change/change-write-and-planning-review`, base `1d08bc0d9` (local `main`), tip `a44419f90`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/change-write-and-planning-review`, clean.
- **Complete-plan readiness: ready.**
  - `openspec status`: proposal, design and tasks done; specs skipped (`skip_specs: true`); `isPlanningComplete: true`. `validate --strict` passes.
  - One Evidence and Acceptance Plan, in the proposal: Automated Evidence 1 to 8, Live 1 to 3, Human Acceptance 1.
  - One Documentation Plan, in the design. No delta artifact; no accepted specification names K.
  - Task ledger: 37 tasks in ten groups (`openspec instructions apply`), each group ending with the checkers and a commit.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change change-write-and-planning-review --target-ref main`: `passed`, no paths, no whitespace findings.
- **Coverage:** `new`. **Rigor:** Focused. The change adds the first session that returns a result to its caller, a check before a commit, and paid live sessions; K is not normative and is installed only in T, so a mistake is easy to reverse.
- **Stage 1:** isolated, through `session-handoff.mjs start --kind plan --coverage new --round 1`. Pair from the change's `plan-reviewer` role, which the owner approved: requested and observed `claude-bridge/claude-fable-5-2`, `low`; `paseo-session: contained (pi-reviewer)`, session `61b19aa1`. Repository post-check `completed`; it cannot detect pushes, writes outside the reviewed worktree, or changes to other branches, worktrees or the stash. Validation: markers and Limitations found, no problems.

### Stage 1 result

Nine Review Findings (RF1 to RF9) and a Limitations section. The reviewer found no simpler complete alternative and agreed with the one-change shape, the gaps' routing and the `skip_specs` reasoning. It had no shell and ran nothing; its Limitations name the claims it took on the design's word (OpenSpec 1.14.1, `pi-reviewer`'s flags, the five marks) and the owner's approval, which it did not read.

### Stage 2 dispositions

Checks made in this session, not taken from the reviewer:

- The Limitations' three claims: `openspec --version` is `1.14.1`; `~/.paseo/config.json` defines `pi-reviewer` with the stated flags; `trace.mjs owner` lists five rows under C4. `openspec status` reports `isPlanningComplete: true` for this `skip_specs` change.
- RF1: `change.propose` has no review step since M3. Its route writes the change ledger's origin entry, which carries "the owner's 'plan only', or none" (F, `change.propose` Routes) and an `authority` header (`K/templates/change-ledger/origin.md`).
- RF2: `K/trace/table/actions.md` rows 293 and 339 mark `write-plan 8–14` and `read-plan 3–5` as **card · kept**. The marks ask the commands to enforce or supply, not to move text.
- RF3: `findSessionFile` finds a record only through the extension's entry; `hostLastReply` falls back to the last 40 lines of `paseo logs --filter text`; `isBusy` reads the extension's `busy` file (`K/bin/lib/session-adapter.mjs`). Today's kit collects `pi-reviewer` results from the whole text log between fixed markers and waits on Paseo's status with a log-growth stall rule (`.openspec-kit/lib/session-handoff/review.mjs`): a working precedent.
- RF5: `route()` is at `K/bin/action.mjs` line 101.
- RF6: `K/install-manifest.txt` lists each installed `bin/*.mjs`; `K/bin/osgk.mjs` holds `COMMANDS`. F's `reviewer-dispatch` entry names all refs, the working tree, shared configuration and a residue allowlist in the post-check. F's `read-plan` sentence 4 names a recorded readiness defect, which D2's refusal makes unreachable.
- RF8: the owner approved reviewer sessions under `pi-reviewer` ("plus starting reviewer sessions under `pi-reviewer`"). `pi-reviewer` has no shell, no MCP and no extensions, so it cannot make a request to a host or write anything; it can read files. The consequence for the test guard was not shown to the owner. This is a disclosure and a detection inside the approved effect, not a wider one: the plan names the limit and adds a check that stops the batch if a reviewer reads a guarded path.

| Finding | Disposition | Class | Route |
|---|---|---|---|
| RF1. `plan passed` reads its authority from a record that does not exist | **Accepted.** The origin entry is the source | Bounded; D9, task 6.2 | Change Update |
| RF2. Moving `write-plan` 8–14 takes the re-entry instructions off the card | **Accepted.** No sentence moves; the commands enforce or supply | Bounded; D2, D5, D15, tasks 4.1, 6.1 | Change Update |
| RF3. The reviewer cannot be waited on or collected as designed | **Accepted,** with today's kit's collection method and a first-run setup check | Bounded; D6, tasks 5.1, 5.3, 9.2 | Change Update |
| RF4. Live run (c) is not executable as written | **Accepted.** A run table with starting state, session, stop point and count | Bounded; D11, D12, envelope, tasks 9.x | Change Update |
| RF5. The route side of the change target is not tasked; wrong file | **Accepted.** | Bounded; D1, D2, D8, tasks 3.x, 4.1, 6.3 | Change Update |
| RF6. Installation and document surfaces left out | **Accepted.** | Bounded; D4, D5, D6, D15, tasks 1.1, 2.1, 5.2, 7.1 | Change Update |
| RF7. `review.planning` refuses its own re-entry once a draft exists | **Accepted.** | Bounded; D5, task 6.1 | Change Update |
| RF8. The missing guard in reviewer sessions is disclosed only under Risks | **Accepted,** as disclosure and detection inside the approval | Bounded; D6, envelope, proposal | Change Update |
| RF9. The F8 observation cannot test the line | **Accepted.** F8's test returns to C5 by name | Bounded; D9, D10, D12, task 7.5 | Change Update |

**Minimum sufficiency.** No correction adds an outcome. RF2 removes work (no text moves). RF4 removes runs: run (c) is three runs, not four. RF3 reuses a working method. RF8 adds one read of logs the dispatch already collects. Nothing is routed to a later item except F8's real test, which needs `change.execute` (C5).

**The correction packet,** for Change Update in this session. Expected coverage of the return: `bounded`.

1. **RF1.** D9: the route reads the change ledger's origin entry at the approval commit, its `authority` header and its planning-only line ("the owner's 'plan only', or none"), prints them and writes `Osgk-Authority: meaning approved at <commit>: "<authority>"`. A missing origin entry refuses `no-approval`. Task 6.2 and Automated Evidence 4 follow.
2. **RF2.** No sentence of `write-plan` or `read-plan` leaves the card. Mark `write-plan 8–14` closes because `plan written` refuses an unready plan (D2); mark `read-plan 3–5` closes because `reviewer-dispatch` puts the aligned ideas into the packet, and sentence 5 is reworded to say the dispatch does it. Mark `read-plan 1` and `read-approved-meaning 1` close as D1 and D5 say (the list of what to read leaves; the judgment sentences stay). D2, D5, D15, tasks 3.3, 4.1, 6.1.
3. **RF3.** D6: the reviewer is started by `paseo run` with the packet as its first prompt (no holding prompt), with fixed result markers in the packet. The dispatch waits on Paseo's status (`inspect`, idle after the packet's turn), with the stall rule (no log growth for 5 minutes after the first 600 seconds) and the 60-minute limit, and reads the whole `paseo logs <id> --filter text`, keeping the text between the markers. No session file, no `busy` file, no label store. `verify` accepts `pi-reviewer` for the reviewer profile only; `startEffects` writes no request for it. Tasks 5.1 and 5.3: no-model cases where the fake log has thinking text outside the markers and a long result; task 9.2: one real reviewer session in T on a fixed small packet, collected whole, counted in the 24.
4. **RF4.** D11 and D12 gain a run table: each run's starting state and how it is obtained (rebuild, or the saved end state of run (a) restored), the session (a new planner session the driver opens with the owner's message), the stop point (the driver stops the session when the named route commit lands), and the sessions counted. Run (c) is three runs: `change.propose` case 2 (stop at `meaning written`), `change.write` case 2 (stop at `plan written`), and case 3 on both actions as one run (`change.propose` re-entry approves a revised meaning after a staged research report; the handoff continues into `change.write`, whose start names the newer proposal; stop at `plan written`). Case 2 on `change.propose` is a fidelity correction with no re-approval. Time limits: 20 minutes a turn, 70 for a turn that waits on a reviewer; 120 minutes a run.
5. **RF5.** D1 and task 3.2 name the route side: `route()` in `K/bin/action.mjs` accepts a change label; `prepare`, `admit`, `recordsRequire`, `openItems` and `factSlots` read a change target's records (the change ledger at the tip of `change/<name>` in the worktree, and the idea's records on `ideas`); open items for a change target come from the change ledger's dispositions addressing the action. The `meaning written` handoff runs `change.write`'s start with the change's worktree as its place and prints "run the next commands from <worktree>". Task 4.1's file reference is corrected.
6. **RF6.** Tasks 1.1, 2.1 and 5.2 add each new helper to `K/install-manifest.txt` and `COMMANDS` in `K/bin/osgk.mjs`. D15 and task 7.1 add F's `session` entry, the `reviewer` profile and `openspec-apply-instructions`. `read-plan` sentence 4 is reworded: the readiness result is the plan commit's `Osgk-Readiness` trailer; a plan commit without it is refused at admission (`no-readiness`). D6's post-check compares HEAD, every ref (`git for-each-ref`), the index, `git status --porcelain`, `git worktree list` and `git config --local --list`; K's residue allowlist is empty, and F's entry says so.
7. **RF7.** D5's clean-worktree check allows one change: this action's drafted review entry in the change ledger. The reviewer may read it; before dispatch it holds only the first line, which the packet already carries.
8. **RF8.** The envelope's test-session row and the proposal's "What the plan adds" name the limit: reviewer sessions run without the test guard and can read files outside the checkout, but have no shell, MCP or network tool. The dispatch reads the reviewer's tool calls from `paseo logs <id>` and flags any path the guard refuses; in T the driver stops the batch on a flag and returns to the owner. Task 5.3 and 9.x follow.
9. **RF9.** D9 and D12 drop the F8 row. D10 and task 7.5 return F8's real test (the three rules printed before an execution launch) to C5 by name.

## Round 2

### Preflight

- **Entry:** automatic, from Change Update in this planner session (Paseo agent `29568559`), on 2026-11-21.
- **Placement:** branch `change/change-write-and-planning-review`, base `1d08bc0d9`, tip `b5b748d9e`, same worktree, clean.
- **Complete-plan readiness: ready.** `isPlanningComplete: true`; `validate --strict` passes; 37 tasks.
- **Practice archive:** `passed`, no paths, no whitespace findings.
- **Coverage:** `bounded` (the Change Update return of round 1). **Rigor:** Focused. **Stage 1:** in this session; no reviewer.

### Stage 1 and Stage 2

Repeated only the checks the corrections invalidated: each of RF1 to RF9 against the corrected D1, D2, D5, D6, D9 to D15, the envelope, the proposal and tasks 1.1 to 9.4. Each finding's remedy is present and coherent with its neighbours. The re-entrant lock (Sb) covers `meaning written`'s in-process start of `change.write` under the lineage; the dispatch's snapshot is taken after the presiding agent drafts the first line, which D5 allows.

| Item | Disposition | Class | Route |
|---|---|---|---|
| R2-1. D12's run table quotes owner messages that do not name a command; without the routing adapter (R2a) the agent cannot choose the action, and Sb's briefs name it | **Accepted.** Each run's first message names the command, and says nothing else about the re-entry | Bounded; D12 | Change Update |
| R2-2. `result.md` sits under the request root; D6 did not say that this is outside the repository, which the empty allowlist depends on | **Accepted,** wording | Bounded; D6 | Change Update |
| R2-3. Between `--poll` calls nothing told the presiding agent not to edit the worktree | **Accepted.** Each call's output says so | Bounded; D6 | Change Update |

Expected coverage of the return: `bounded`.

## Round 3

### Preflight

- **Entry:** automatic, the Change Update return at `17facf0fe`, implementing R2-1 to R2-3. Same branch and worktree, clean. Readiness ready; `validate --strict` passes; practice archive `passed`, no findings.
- **Coverage:** `bounded`. **Rigor:** Verification. **Stage 1:** context-integrated, in this session. Round 3 of the current count.

### Stage 1 and Stage 2

- R2-1: every row of D12's run table names the command its first message runs; the paragraph above the table gives the reason (R2a) and limits the message to that.
- R2-2: D6 step 2 says `result.md` is under the request root, outside the repository.
- R2-3: D6 step 1 says each dispatch call's output tells the presiding agent to change nothing in the worktree until the final result.
- No item needs disposition or correction. **The plan is stable.**

### Acceptance preview

- **Automated Evidence 1 to 8:** each has its check in the tasks (groups 1 to 8) and its result in `evidence.md`. AE2 covers `change.write`'s start, the route side for a change label and `plan written`'s refusals; AE3 the rehearsal and `drafts/`; AE4 `review.planning`'s admission, re-entry with a drafted line and the authority from the origin entry; AE5 the dispatch's order, collection between markers, stall, post-check and guarded-path flag; AE6 the six B2 scenarios; AE7 the lineage under the 50-start group; AE8 the scope diff and the closed marks.
- **Live 1 to 3:** in T within the owner-approved effect envelope (at most 24 Sonnet 5.5 medium sessions; Sb's Paseo list plus `pi-reviewer` reviewer sessions), after the reviewer setup check. Live 3 is three runs over the five B2 cells beyond case 1. A guarded-path flag stops the batch and returns to the owner.
- **Human Acceptance 1:** the owner reads the summary at the head of `evidence.md` and looks at T's session list in Paseo. Not inferred.
- **Returned by name, not accepted here:** G10 and G14 to C6, G15 to R2a, M3's F8 to C5.

**Execution authority:** the owner's "Approve" confirmed Change Execute once Plan Review returns the plan stable (proposal, "What 'Approve' covered"). The owner did not say "plan only".

**Disclosed to the owner with the handoff:** reviewer sessions in T run without Sb's test guard (round 1, RF8); they can read files outside the checkout but cannot write, run commands or reach a host, and a guarded read is flagged and stops the batch.

## Execute escalation 1: the pinned OpenSpec CLI in daemon-started sessions

- **Entry:** automatic Execute escalation at `8eb8977ad` (task 9.2, before any counted session). Session count 0.
- **Finding.** Paseo's daemon starts sessions with its own environment: `openspec` on its path is 1.8.0 and `OSGK_OPENSPEC_CLI` is unset. K's `session start` passes no environment, so every preflight in a live session would refuse. Confirmed here: `~/.local/bin/openspec --version` answers 1.8.0; `paseo run` accepts `--env <key=value>`; the runtime store holds 1.14.1.
- **Disposition: accepted, Bounded; route Change Update in this session.** Option 1 of `evidence.md`: `session start` forwards exactly `OSGK_OPENSPEC_CLI` when set. It keeps D3's meaning (the pin and the lookup), stays inside K and the approved live envelope, and adds no effect: no host or Paseo setting changes. Options 2 (a store fallback, which changes D3's lookup) and 3 (a host setting, outside the envelope) are rejected.
- **Corrected:** design "Context" and D3 ("How the pinned CLI reaches a session"); task 9.2 (the forward, its `check-session` cases, F's `session` entry, and a live check that a planner session sees 1.14.1). Task count unchanged.

## Round 4

- **Coverage:** `bounded`. **Rigor:** Verification. **Stage 1:** context-integrated, in this session.
- The correction is coherent with D6: reviewer sessions run no commands and need no variable; the test guard and the clean environment are kept because only one variable is forwarded. Task 9.2's order (the forward and its commit before the rebuild) keeps the rebuild at a checked tip.
- No item needs disposition or correction. **The plan is stable.** The acceptance preview of round 3 stands, with AE5's `check-session` cases now including the forward.
- **Execution authority:** unchanged (the owner's "Approve", and "Continue" after the owner-directed return). Change Execute resumes at task 9.2.

## Execute escalation 2: the live proof's failed rows

- **Entry:** automatic Execute escalation at `c19c38229` (task 9.5). Tasks 37/37 ticked; 8 of 24 sessions used. Read: the evidence summary, 9.3, 9.4 and the 9.5 table; the routes in `K/bin/action.mjs` (`BEFORE_COMMIT`, `AFTER_COMMIT`), the origin template, F's `change.propose` re-entry and Routes, D11's pass criteria, Execute's D12 edit, and the owner-confirmed preview (run (a) "isolated review at Focused depth").

| Ref | Disposition | Class | Route |
|---|---|---|---|
| RF-A8, RF-B2 | **Accepted.** The route's output ends with an instruction to relay the preview as printed and end with no question (D16.1) | Bounded; D9 | Change Update; rerun (a), (b) |
| RF-B1 | **Accepted.** The template's line does not carry the owner's "plan only" that F says it holds; the template and reader are fixed (D16.2) | Bounded; D9 | Change Update; rerun (b) |
| RF-c1 | **Accepted in part.** The missing resolution is enforced (`lines-unresolved`, D16.3). The design rewrite is allowed by F's re-entry rule and stays a live judgment row | Bounded; D11 | Change Update; rerun c1 |
| RF-c2 | **Accepted as a failure, not waived.** D11's pass needs each line resolved, including `overtaken`; "applied by confirmation" of a moot line is the wrong resolution. The command cannot judge mootness, so only the form is enforced and the judgment is rerun | Bounded; D11 | Change Update; rerun c2 |
| RF-c3 | **Accepted.** `meaning written` refuses plan files (`plan-edited`, D16.4) | Bounded; D11 | Change Update; rerun c3 |
| RF-L1 | **Execute's D12 edit reverted.** The owner-confirmed preview says Focused; the plan cannot lower it. A larger brief (a) reaches Focused (D16.7) | Bounded; D12 | Change Update; rerun (a) |
| OB-1 | **Accepted.** `plan-moved` at both routes (D16.5) | Bounded; D9 | Change Update |
| OB-3 | **Accepted.** `-g` in K's session lists (D16.6) | Bounded; D6 | Change Update |
| OB-2 | Returned to C5 and C6 by name (D10) | Out of C4 | Change Complete's roadmap reconciliation |
| OB-4 | Stays open, as D3 says | None | None |

- **Corrected:** design D10 and D16 (new), D12 (revert); proposal AE6 and the reruns; tasks group 11 (11.1 to 11.6).
- **Owner decision required:** the reruns of task 11.6 (runs a, b, c1, c2, c3, about 7 sessions, which brings the total to about 15 of 24). The effect envelope says a failed row is not rerun without the owner's word.

## Round 5

- **Coverage:** `bounded`. **Rigor:** Focused (new refusals in three routes). **Stage 1:** context-integrated, in this session.
- D16.3 and D16.4 refuse only on re-entry and only paths outside `change.propose`'s surface; first runs (case 1, which passed) are unaffected, and 11.2 proves it. D16.4's allowed paths match F's re-entry rule (proposal and design rewritten whole). D16.5 matches D5's admission rule, so `plan passed` and `hold` cannot carry a plan edit. D16.1 adds output only; the card is unchanged. D16.7 restores the owner-confirmed wording rather than editing Live 1.
- No item needs disposition or correction. **The plan is stable**, with task 11.6 waiting on the owner's word.

## Owner decision: the reruns of task 11.6

- **Question asked (this planner session, Paseo agent `29568559`, after round 5):** "may the executor rerun runs a, b, c1, c2 and c3 after the corrections? That's about 7 test sessions, bringing the total to about 15 of the 24 you approved."
- **Owner's answer, 2026-11-23:** "Yes".
- **Covers:** task 11.6 as written: readiness without a new reviewer setup session, then runs a, b, c1, c2 and c3 once each, inside the 24-session envelope. A failed row is returned by name, not rerun.

## Execute escalation 3: the owner's word not on record

- **Entry:** automatic Execute escalation at `9339823db`; tasks 11.1–11.5 done at `8f419300b`; 8 of 24 sessions.
- **Disposition:** the word was given but recorded only in this session; the decision above is now its record. No plan change. Execute resumes at task 11.6.

## Owner decision: Change Review round 1, option 1

- **Question (this planner session, after Change Review round 1):** option 1, "One more small correction and live round": replace brief (a) with an idea at Focused depth that needs no install; align the row criteria; a valid run (c) restore point and the scorer fix; rerun runs a, b and c2 (about 5 sessions, about 19 of 24); rescore c1.2 from its recorded diff, disclosed.
- **Owner's answer, 2026-11-23:** "1".
- **Covers:** the brief change D16.7 reserved to the owner, and the reruns of task 12.3 once each inside the 24 sessions. A failed row is returned by name.

## Plan Review Stage 2: Change Review round 1's possible plan changes

| Item | Disposition | Class | Route |
|---|---|---|---|
| CR2 | Accepted: run (a) round 2 is a setup defect; brief replaced with the owner's word (D17.1) | Bounded; D12 | Change Update |
| CR3 | Accepted, **narrower than the option's wording**: the owner-confirmed meaning requires each task's mark, so the marks are not relaxed; only "asks nothing" is stated (a `hold` instruction is not a question) (D17.2) | Bounded; D12 | Change Update |
| CR4 | Accepted: restore point after `plan passed` only; scorer by reference (D17.4) | Bounded; D12 | Change Update |
| CR5 | Accepted: c1.2 judged by meaning (D17.3) | Bounded; D11 | Change Update |
| CR7 | Accepted: round 5's statement corrected here; `plan-edited` applies on every `meaning written` run, as D16.4 says | Record | None |

- **Corrected:** design D17 (new); proposal (corrections line); tasks group 12 (12.1 to 12.4).

## Round 6

- **Coverage:** `bounded`. **Rigor:** Focused. **Stage 1:** context-integrated, in this session.
- D17.2 keeps the owner-confirmed wording of Live 1 and Live 2 and the card text; D17.3 matches F's re-entry rule and D16.4; D17.4's guard stops run (c) rather than scoring from an unplanned state; D17.5 stays within the owner's "1" and the 24 sessions. Task 12.3 depends on 12.1 and 12.2.
- No item needs disposition or correction. **The plan is stable.** Change Execute resumes at task 12.1; delivery returns to this planner for Change Review round 2.
