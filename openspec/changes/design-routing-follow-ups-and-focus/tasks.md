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
