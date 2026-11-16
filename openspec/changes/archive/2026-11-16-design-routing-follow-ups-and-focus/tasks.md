# Tasks

The Execute orchestrator does every task below. Sittings do the drafting
and audit work and never tick these tasks. Each launch follows design D2.
Before each launch the orchestrator commits its own records; it writes each
launch record into `C/evidence.md` with that sitting's check.

## 1. Start state and sitting 0

- [x] 1.1 Confirm `claude-bridge/claude-opus-5-5` and `claude-bridge/claude-fable-5-2` appear in `paseo provider models pi`, that `$HOME/.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts` exists (design D7), that `session-handoff.mjs profile` resolves the lifecycle roles to design D1's table, and that the worktree is clean on `change/design-routing-follow-ups-and-focus`. Record in `C/evidence.md`. A missing slug or bridge entry stops the run (design D8).
- [x] 1.2 Record in `C/evidence.md` the execution approval from `C/plan-review.md` (owner words, reviewed commit, the four task files in `C/sittings/`) as passed, and the per-launch ask as waived with the owner's words (design D2).
- [x] 1.3 From W, run `node bin/check-mapping.mjs` on each ledger in `W/conversion/*/` and record outputs as the base counts in `C/evidence.md`.
- [x] 1.4 Run `node C/bin/collect-routing-rows.mjs` from the worktree root (design D3). Expected: `W/conversion/routing/held-rows.md` and `README.md` (base `2a15af7a`, collected-at commit); 384 held and 36 note-only rows, or the difference recorded. Commit `A6a sitting 0: held routing rows`.

## 2. S1: drafting

- [x] 2.1 Launch S1 per D2 (`C/sittings/s1-drafting.md`, `claude-bridge/claude-fable-5-2`, high). Record command, helper result, session id and observed pair.
- [x] 2.2 Wait and check per D2. Expected: commits `S1 drift`, `S1 place <ledger>` per ledger, `S1 drafts`, `S1 gaps`, `S1 done`; `drift.md` covering every changed cited source (design D4), filled `held-rows.md` including any Drift section (0 empty Placement cells), `W/drafts/routing.md`, `W/drafts/routing.mapping.md` with `H-R<n>` amendment items (D5.3), the D5.5 edit only in `W/drafts/complete.md` (no new step, route or record), the one cite fix in `K/docs/roadmap-as-idea.md`, `for-owner.md`, `progress.md`, `W/STATUS.md`; `git diff --name-only 2a15af7a` inside the effect envelope; `git diff --quiet 2a15af7a -- W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0; check-mapping output unchanged against 1.3. Archive S1 per D2. Record in `C/evidence.md`.

## 3. S2: audit

- [x] 3.1 Launch S2 per D2 (`C/sittings/s2-audit.md`, `claude-bridge/claude-opus-5-5`, high), as a new session. Record as in 2.1.
- [x] 3.2 Wait and check per D2. Expected: one commit `S2 audit`; `W/conversion/routing/audit.md` with all seven parts of design D6, including replays (a)–(c) on real subjects and the "later or now?" step; changes only to `audit.md`, `for-owner.md`, `progress.md`. Archive S2. Record in `C/evidence.md`, with the count of material items.

## 4. S3: live focus check

- [x] 4.1 Launch S3 per D2 (`C/sittings/s3-live-check.md`, `claude-bridge/claude-opus-5-5`, high). Record as in 2.1.
- [x] 4.2 Wait and check per D2. Expected: one commit `S3 live check`; `C/live-check/results.md` with commands (bridge as the only extension; v1 block removed in the scratch clone), the commit the probes ran on, the probes' model `claude-opus-5-5` at `low`, 3 runs per probe, and pass/fail for switch, DIRECT and unlabelled without and (if run) with the reminder; `C/live-check/reminder-extension.ts` only if a probe failed; the recommendation in `for-owner.md`; no write in the real worktree outside `C/live-check/` and `for-owner.md`. Archive S3. Record in `C/evidence.md`.

## 5. Remediation (conditional)

- [x] 5.1 If 3.2's remediation list has any item (material or minor) or 4.2 has a probe that fails without the reminder (design D8), launch R1 per D2 (`C/sittings/r1-remediation.md`, `claude-bridge/claude-fable-5-2`, high); wait, check (commit `R1 remediation`; every listed item fixed or sent to `for-owner.md` with the reason; the reminder marked adopted in `W/drafts/routing.md` if a probe passed only with it; a probe failing with the reminder too is in `for-owner.md`; paths inside S1's), archive and record. Otherwise record "R1 not needed" with the reason. A probe failing with the reminder too, or a second material failure, returns to the planner (design D8).
- [x] 5.2 If R1 changed focus-rule text other than the reminder's status (`git diff` of `W/drafts/routing.md`'s focus section across R1), launch the S3 rerun per D2 with the unchanged `C/sittings/s3-live-check.md` (`claude-bridge/claude-opus-5-5`, high), wait, check as in 4.2 on R1's commit, archive and record. A failure returns to the planner. Otherwise record "S3 rerun not needed" with the reason.
- [x] 5.3 Escalation E1 correction (`C/plan-review.md`, "Execute escalation E1"; design D8). In `W/drafts/routing.md`, `routing.focus` › "Switches", add as a new last bullet, after the bullet "- Leaving GOVERNED and coming back writes a new label; the old one is not revived.", exactly: `- Write the label in a step of its own and see that it succeeded before any call that does the work; never send them in the same batch.` Under `W/conversion/routing/for-owner.md` Q9 (after its "Alternative" bullet), add this paragraph exactly (with `routing.focus` in backticks): **Drafted as recommended** (Plan Review escalation E1): the sentence is the last bullet of `routing.focus` › "Switches". A no removes it, and DIRECT is then judged on the alternative reading. Change nothing else. Commit `A6a E1: routing.focus label step`; record the commit and diff in `C/evidence.md`.
- [x] 5.4 Launch the S3 rerun (design D1 sitting 3r) per D2 with the unchanged `C/sittings/s3-live-check.md` (`claude-bridge/claude-opus-5-5`, high; probes at low) on 5.3's commit; wait, check as in 4.2 (a new dated section in `C/live-check/results.md` naming that commit; DIRECT judged strictly: the label call's result returned before the edit call was sent), archive and record. Pass: all three probes 3/3 without the reminder. Any other result returns to the planner (E1 cycle 2; design D8).

## 6. Delivery checks and handoff

- [x] 6.1 Check the Evidence and Acceptance Plan rows in design, one by one, and record each result in `C/evidence.md`.
- [x] 6.2 Run `openspec validate design-routing-follow-ups-and-focus --strict` and the checkpoint whitespace check against `git merge-base HEAD main`; record.
- [x] 6.4 After 5.4 passes, extend D2's inherited whitespace normalization to `C/live-check/`: remove only blank lines at end of file and trailing whitespace there (for example the blank line at the end of `C/live-check/apparatus/rules.md`), commit `design-routing-follow-ups-and-focus: whitespace normalization (live-check)`, and record in `C/evidence.md` that each normalized file differs from the probe input only by that whitespace (`git diff --ignore-all-space --ignore-blank-lines` empty). Then re-check the Evidence rows "Focus holds without a hook" and "Scope held" and rerun 6.2, including the practice archive (`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change design-routing-follow-ups-and-focus --target-ref main --json`), which must report `passed`. Record in `C/evidence.md` that the other Evidence rows reuse their 6.1 results (5.3 and 5.4 change only `routing.focus`, Q9 in `for-owner.md` and `C/live-check/`).
- [x] 6.3 Checkpoint delivery and hand off to Change Review through `session-handoff.mjs start --entry osgk-change-review`, presenting `for-owner.md` for the owner.

## 7. Change Review round 1 corrections (CR-R1; `C/findings.md`, `C/plan-review.md`)

- [x] 7.1 CR4. In `W/drafts/routing.md`, `routing.primary-idea-first` › Intent, replace `Prevent: one action writing into several ideas, or another idea's content used and left as it was.` with exactly: `Prevent: one action writing into several ideas, or another idea's content used and left as it was. The copy of a sent follow-up line that a route's command writes in the destination idea's ledger is a pointer, not work on that idea.` Change nothing else. Commit `A6a CR4: primary-idea-first pointer clause`; record the commit in `C/evidence.md`.
- [x] 7.2 Launch sitting 3r2 per D2 with `C/sittings/s3-live-check.md` as amended for CR-R1 (`claude-bridge/claude-opus-5-5`, high; probes at low) on 7.1's commit; wait, check as in 4.2 (a new dated section in `C/live-check/results.md` naming that commit; `rules.md` holds exactly the full set the S3 task file names, checked by extracting it again from that commit and comparing; DIRECT judged strictly, with the `Yes` turn where the run asked), archive and record. Done when the run is checked, archived and recorded, whatever its outcome: under the owner's E2 decision A (2026-11-16; `C/plan-review.md`, "Execute escalation E2"), 3r2 is the last live run and its result stands as recorded (switch 3/3, unlabelled 3/3, DIRECT 0/3 strict with and without the reminder, `C/evidence.md` §10.2). Record in `C/evidence.md` that no further launch is made and why.
- [x] 7.3 CR1, CR3 and E2, after 7.2. Bring these passages up to date with E1, S3r and 3r2, keeping R1's passages as history marked "superseded by E1" where they are wrong now: `W/conversion/routing/for-owner.md` "What you are asked" (Q7 and Q9 are drafted as recommended, Q8 is not; a yes to Q9 keeps the drafted sentence; no blocker is open) and "Conflicts with the confirmed meaning" (say plainly that Q7 adds behaviour beyond the confirmed meaning: a follow-up list at the approval stops of an idea's actions, D10 and H-R14), the "Remediation result (R1)" Q9 bullet, and a short 3r2 result section; `W/drafts/routing.mapping.md` line "O1 to O7 are drafted as recommended. O8 and O9 are not drafted." and O9; `W/STATUS.md` "Next step" A6a paragraph, "State after R1" (add a "State after E1 and CR-R1" list) and the sitting table (rows for E1, S3r and 3r2); `W/drafts/routing.md` line 3 provenance (name E1's bullet and CR4's clause). Also, under the owner's E2 decision A (`C/plan-review.md`, "Execute escalation E2", Stage 2):
  - in `for-owner.md`, state the live result in "What you are asked" and the 3r2 result section: focus routing held, the reminder stays in reserve, and on the full set the DIRECT say-back was missed 6/6 and the label re-read 6/6. These are limitations of the focus claim, and live testing stopped at your decision A;
  - under Q10, add a paragraph saying: with the owner's yes already given, the say-back is a notice, not a basis for consent; today's kit has both an unconditional "Explain DIRECT's implications" (`.openspec-kit/templates/agents-block.md`, "DIRECT working mode") and "unless sufficient approval has already been given" ("Working mode"); and either answer is held for live proof at A4b (H-A4b-3). The DIRECT bullet of `routing.working-mode` stays as drafted;
  - in `W/drafts/routing.mapping.md` › "Held items for A6b and A4b", after H-A4b-2, add exactly these two items, each as one bullet line `- ` followed by the text after "(item text, as one bullet)":
    - (item text, as one bullet) **H-A4b-3 · live proof of the DIRECT wording.** On the full live-check rule set, the DIRECT probe of this change's 3r2 (`openspec/changes/design-routing-follow-ups-and-focus/live-check/results.md`) wrote the label in its own step but gave no say-back before the edit in 6 of 6 runs, with and without the reserve reminder. A4b adopts `routing.working-mode` › DIRECT as the owner answers for-owner Q10, and proves that wording live in the adopted rule set before cutover.
    - (item text, as one bullet) **H-A4b-4 · the label re-read.** In the same 6 runs the agent did not read the label again before rewriting it (`routing.focus` › "Check before acting"); the switch and unlabelled runs did. A4b, with A6b's design of `session-label`, makes the write show the label it replaces, so the comparison happens in the write itself, and proves it live.
  - in `W/STATUS.md`, carry the same live result and limitations, and give the 3r2 sitting row the outcome "DIRECT 0/3 strict (say-back); live testing stopped, owner decision A".

Change no rule text. Commit `A6a CR1: owner sheet and status current`; record in `C/evidence.md`.
- [x] 7.4 Delivery checks, scoped. D2's whitespace normalization for `C/live-check/` as in 6.4 (recorded as whitespace-only against the probe input); re-check the Evidence rows "Focus holds without a hook" (as restated by E2 decision A, with its stated limitations) and "Scope held"; `openspec validate design-routing-follow-ups-and-focus --strict`; the checkpoint whitespace check against `git merge-base HEAD main`; the practice archive (`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change design-routing-follow-ups-and-focus --target-ref main --json`), which must report `passed`; and the pre-integration check on the staged checkpoint. Record that the other Evidence rows reuse their 6.1 results. Record all in `C/evidence.md`.
- [x] 7.5 Checkpoint delivery and hand off to Change Review round 2 through `session-handoff.mjs start --entry osgk-change-review`.

## 8. Change Review round 2 correction (CR-R2; `C/findings.md`, `C/plan-review.md`; design D9; last correction cycle, D8)

- [x] 8.1 Record in `C/evidence.md` §12:
  - the CR-R2 execution approval: the owner's words, the reviewed commit, and the task files `C/sittings/r2-redraft.md`, `C/sittings/s2r-replays.md` and `C/sittings/r2f-fixes.md` with their D1 pairs;
  - the merge of `main` (`ddc0fc68`), and the integration base `git merge-base HEAD main` (`e0bc7ef2`);
  - the separate ask before each launch, recorded as waived, not passed.
- [x] 8.2 Launch R2 per D2 (`C/sittings/r2-redraft.md`, `claude-bridge/claude-fable-5-2`, high) as a new session. Record as in 2.1, then wait and check per D2. Expected:
  - one commit, `R2 redraft`, with paths only from the task file's list;
  - the byte-identity check passes: `python3 -I C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` exits 0;
  - `git diff --quiet 2a15af7a -- W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0.

  A write outside the paths stops the run (D8). A byte-identity difference is restored per D8 (owner O-c) and checked again; a second failure stops the run. Archive R2 per D2, and record in `C/evidence.md`.
- [x] 8.3 Launch S2r per D2 (`C/sittings/s2r-replays.md`, `claude-bridge/claude-opus-5-5`, high) as a new session. Record as in 2.1, then wait and check per D2. Expected:
  - one commit, `S2r audit`;
  - changes only to `W/conversion/routing/audit.md`, one note in `progress.md`, and appended owner questions in `for-owner.md`;
  - the section "Audit after CR-R2" with all eight parts, including replays (a), (a2) and (b) to (e) on real subjects.

  Archive S2r per D2, and record in `C/evidence.md`.
- [x] 8.4 If S2r's remediation list has any item, material or minor, launch R2f per D2 (`C/sittings/r2f-fixes.md`, `claude-bridge/claude-fable-5-2`, high) as a new session. Expect one commit, `R2f fixes`. Then repeat 8.2's path, ledger and byte-identity checks, and repeat S2r part 4's mechanical locator check on the final text. S2r does not run again, so the replays on R2f's text are Change Review round 3's. Otherwise record "not triggered". Archive R2f if launched, and record in `C/evidence.md`.
- [x] 8.5 Delivery checks, scoped.
  - Check each Evidence row that CR-R2 affects, recording it in `C/evidence.md` §12. Every check except the replays runs on the final text:
    - "Follow-ups … work on paper": S2r's replays, on R2's text. When R2f ran, record that the replays on the final text are round 3's.
    - "The always-on Statements are unchanged by CR-R2": 8.2's check, or 8.4's when R2f ran.
    - "Every held row placed": S2r part 4, or 8.4's repeat when R2f ran.
    - "Scope held": from the merge base.
    - "Ledgers untouched".
    - "Workspace checks": check-mapping output unchanged against 1.3.
  - Record that the other rows reuse their 6.1 and 7.4 results.
  - Run `openspec validate design-routing-follow-ups-and-focus --strict` and the checkpoint whitespace check against `git merge-base HEAD main`.
  - Run the practice archive (`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change design-routing-follow-ups-and-focus --target-ref main --json`). It must report `passed`.
- [x] 8.6 Checkpoint (FI1: after the pre-integration check, nothing but `C/evidence.md` changes).
  - Tick 8.1 to 8.7 and commit them, with every record except the pre-integration result.
  - Run the pre-integration check on that commit.
  - Append its result to `C/evidence.md` only, and commit.
  - Confirm that `matchesCheckpoint` is true for the check's tree and `HEAD`.
- [x] 8.7 Hand off to Change Review round 3 through `session-handoff.mjs start --entry osgk-change-review`. 8.7 is ticked in 8.6, before the handoff runs; this is an accepted limitation. If the handoff fails, record its manual packet in `C/evidence.md`. Note:
  - the owner's decision 5: coverage `effectively-new`, with an isolated Stage 1;
  - D8's rule that no further correction cycle runs in this change.

## 9. Change Review round 3 revision (owner "Approve", 2026-11-16; `C/findings.md`, `C/plan-review.md`; design D10; D8 waived for this one revision)

- [x] 9.1 Record in `C/evidence.md` §13:
  - the round 3 execution approval: the owner's words, the reviewed commit, and the task files `C/sittings/r3-redraft.md`, `C/sittings/s3a-audit.md`, `C/sittings/pl-plain-language.md` and `C/sittings/r3f-fixes.md` with their D1 pairs;
  - the owner's waiver of D8's last-cycle rule for this one revision, and the terminal rule after it;
  - the separate ask before each launch, recorded as waived, not passed.
- [x] 9.2 Launch R3 per D2 (`C/sittings/r3-redraft.md`, `claude-bridge/claude-fable-5-2`, high) as a new session. Record as in 2.1, then wait and check per D2. Expected:
  - one commit, `R3 redraft`, with paths only from the task file's list;
  - the byte-identity check passes: `python3 -I C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` exits 0;
  - `git diff --quiet 2a15af7a -- W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0.

  A write outside the paths stops the run (D8). A byte-identity difference is restored per D8 (owner O-c) and checked again; a second failure stops the run. Archive R3 per D2, and record in `C/evidence.md`.
- [x] 9.3 Launch S3a per D2 (`C/sittings/s3a-audit.md`, `claude-bridge/claude-opus-5-5`, high) as a new session. Record as in 2.1, then wait and check per D2. Expected:
  - one commit, `S3a audit`;
  - changes only to `W/conversion/routing/audit.md`, one note in `progress.md`, and appended owner questions in `for-owner.md`;
  - the section "Audit after round 3" with all eight parts, including replays (a) to (g) on real subjects.

  Archive S3a per D2, and record in `C/evidence.md`.
- [x] 9.4 Launch PL per D2 (`C/sittings/pl-plain-language.md`, `claude-bridge/claude-fable-5-2`, high) as a new session, after S3a is archived. Record as in 2.1, then wait and check per D2. Expected:
  - one commit, `PL plain-language check`;
  - changes only to the new `W/conversion/routing/plain-language.md`, one note in `progress.md`, and appended owner questions in `for-owner.md`;
  - every listed passage has a locator, its exact words, a kind and a disposition.

  Archive PL per D2, and record in `C/evidence.md`.
- [x] 9.5 If S3a's remediation list or PL's list has any item, launch R3f per D2 (`C/sittings/r3f-fixes.md`, `claude-bridge/claude-fable-5-2`, high) as a new session. Expect one commit, `R3f fixes`. Then repeat 9.2's path, ledger and byte-identity checks, and repeat S3a part 4's mechanical locator check on the final text. S3a and PL do not run again, so the replays and the plain-language check on R3f's text are Change Review round 4's. Otherwise record "not triggered". Archive R3f if launched, and record in `C/evidence.md`.
- [x] 9.6 Delivery checks, scoped.
  - Check each Evidence row that round 3 affects, recording it in `C/evidence.md` §13. Every check except the replays and the plain-language list runs on the final text:
    - "Follow-ups work on paper after D10": S3a's replays, on R3's text. When R3f ran, record that the replays on the final text are round 4's.
    - "Rule text carries no leaked notes and reads plainly": each PL item fixed (with its before and after text in `progress.md`), held in H-A4b-6, or in `for-owner.md` with the reason.
    - "The always-on Statements are unchanged by CR-R2 and round 3": 9.2's check, or 9.5's when R3f ran.
    - "Every held row placed": S3a part 4, or 9.5's repeat when R3f ran.
    - "Scope held": from the merge base.
    - "Ledgers untouched".
    - "Workspace checks": check-mapping output unchanged against 1.3, apart from the attributed difference recorded in §12.5.
  - Record that the other rows reuse their 6.1, 7.4 and 8.5 results.
  - Run `openspec validate design-routing-follow-ups-and-focus --strict` and the checkpoint whitespace check against `git merge-base HEAD main`.
  - Run the practice archive (`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change design-routing-follow-ups-and-focus --target-ref main --json`). It must report `passed`.
- [x] 9.7 Checkpoint (FI1: after the pre-integration check, nothing but `C/evidence.md` changes).
  - Tick 9.1 to 9.8 and commit them, with every record except the pre-integration result.
  - Run the pre-integration check on that commit.
  - Append its result to `C/evidence.md` only, and commit.
  - Confirm that `matchesCheckpoint` is true for the check's tree and `HEAD`.
- [x] 9.8 Hand off to Change Review round 4 through `session-handoff.mjs start --entry osgk-change-review`. 9.8 is ticked in 9.7, before the handoff runs; this is an accepted limitation. If the handoff fails, record its manual packet in `C/evidence.md`. Note:
  - coverage `effectively-new`, with an isolated Stage 1;
  - D8's terminal rule after this revision;
  - when R3f ran, the two checks round 4 owes on the final text: the replays (a) to (g), and the plain-language check, with R3f's before and after record in `progress.md`.

## 10. Owner answers after Change Review round 4 (owner "Ok approve", 2026-11-16; `C/findings.md`; design D11; D8 waived for this one pass)

- [x] 10.1 The planner applies design D11 and round 4 Review Findings 1 to 4 to `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, `W/drafts/complete.md` (closing message only) and `W/conversion/routing/for-owner.md`, with D11 and the records, in one commit.
- [x] 10.2 Checks on that commit: byte identity of the always-on rules, the locator check, `openspec validate --strict`, whitespace, and the practice archive. Record in `C/evidence.md` §14.
- [x] 10.3 One isolated review of that commit only (`claude-bridge/claude-opus-5-5`, high), saved under `C/evidence/`, with Stage 2 in `C/findings.md`. The terminal rule applies: a blocking defect goes to the owner.
- [x] 10.4 Human Acceptance, after the owner has read the drafts. Moved after §12. Passed: owner "approve and complete.", 2026-11-16 (`C/findings.md`, "Human Acceptance (2026-11-16)").

## 11. Owner direction after the review of D11 (owner "approve", 2026-11-16; `C/findings.md`; design D12; D8 waived for this one pass)

- [x] 11.1 The planner applies design D12 and Review Findings 1 to 7 of the review of D11 to `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, `W/drafts/complete.md` (closing message only) and `W/conversion/routing/for-owner.md`, with D12 and the records, in one commit.
- [x] 11.2 Checks on that commit: byte identity of the always-on rules, the locator check, the workspace checks, `openspec validate --strict`, whitespace, and the practice archive. Record in `C/evidence.md` §15.
- [x] 11.3 One isolated review of that commit only (`claude-bridge/claude-opus-5-5`, high), saved under `C/evidence/`, with Stage 2 in `C/findings.md`. The terminal rule applies: a blocking defect goes to the owner.

## 12. Wording pass after the review of D12 (owner "approve", 2026-11-16; `C/findings.md`; design D12, "After the review of D12"; D8 waived for this one pass)

- [x] 12.1 The planner applies Review Findings 1 to 3 of the review of D12 to `W/drafts/routing.md`, `W/drafts/routing.mapping.md` and `W/conversion/routing/for-owner.md`, with the records, in one commit.
- [x] 12.2 The same checks on that commit, recorded in `C/evidence.md` §16. No review session follows, by the owner's choice.
