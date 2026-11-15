# Tasks

The Execute orchestrator does every task below. Sittings do the drafting
and audit work and never tick these tasks. Each launch follows design D2.
Before each launch the orchestrator commits its own records; it writes each
launch record into `C/evidence.md` with that sitting's check.

## 1. Start state and sitting 0

- [ ] 1.1 Confirm `claude-bridge/claude-opus-5-5` and `claude-bridge/claude-fable-5-2` appear in `paseo provider models pi`, and the worktree is clean on `change/design-routing-follow-ups-and-focus`. Record in `C/evidence.md`. A missing slug stops the run (design D8).
- [ ] 1.2 Record in `C/evidence.md` the execution approval from `C/plan-review.md` (owner words, reviewed commit, the four task files in `C/sittings/`) as passed, and the per-launch ask as waived with the owner's words (design D2).
- [ ] 1.3 From W, run `node bin/check-mapping.mjs` on each ledger in `W/conversion/*/` and record outputs as the base counts in `C/evidence.md`.
- [ ] 1.4 Run `node C/bin/collect-routing-rows.mjs` from the worktree root (design D3). Expected: `W/conversion/routing/held-rows.md` and `README.md`; 384 held and 36 note-only rows, or the difference recorded. Commit `A6a sitting 0: held routing rows`.

## 2. S1: drafting

- [ ] 2.1 Launch S1 per D2 (`C/sittings/s1-drafting.md`, `claude-bridge/claude-fable-5-2`, high). Record command, helper result, session id and observed pair.
- [ ] 2.2 Wait and check per D2. Expected: commits `S1 drift`, `S1 place <ledger>` per ledger, `S1 drafts`, `S1 gaps`, `S1 done`; `drift.md`, filled `held-rows.md` (0 empty Placement cells), `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, the D5.5 edit only in `W/drafts/complete.md`, the one cite fix in `K/docs/roadmap-as-idea.md`, `for-owner.md`, `progress.md`, `W/STATUS.md`; `git diff --name-only 2a15af7a` inside the effect envelope; check-mapping counts with no new problems against 1.3. Archive S1 per D2. Record in `C/evidence.md`.

## 3. S2: audit

- [ ] 3.1 Launch S2 per D2 (`C/sittings/s2-audit.md`, `claude-bridge/claude-opus-5-5`, high), as a new session. Record as in 2.1.
- [ ] 3.2 Wait and check per D2. Expected: one commit `S2 audit`; `W/conversion/routing/audit.md` with all seven parts of design D6, including replays (a)–(c); changes only to `audit.md`, `for-owner.md`, `progress.md`. Archive S2. Record in `C/evidence.md`, with the count of material items.

## 4. S3: live focus check

- [ ] 4.1 Launch S3 per D2 (`C/sittings/s3-live-check.md`, `claude-bridge/claude-opus-5-5`, high). Record as in 2.1.
- [ ] 4.2 Wait and check per D2. Expected: one commit `S3 live check`; `C/live-check/results.md` with commands, the probes' model `claude-opus-5-5` at `low`, and pass/fail for switch, DIRECT and unlabelled, with and (if run) without the reminder; `C/live-check/reminder-extension.ts` only if a probe failed; the recommendation in `for-owner.md`; no write in the real worktree outside `C/live-check/` and `for-owner.md`. Archive S3. Record in `C/evidence.md`.

## 5. Remediation (conditional)

- [ ] 5.1 If 3.2 counts any material item or 4.2 has a probe that fails with the reminder too, launch R1 per D2 (`C/sittings/r1-remediation.md`, `claude-bridge/claude-fable-5-2`, high); wait, check (commit `R1 remediation`; every material item fixed or sent to `for-owner.md`; paths inside S1's), archive and record. Otherwise record "R1 not needed" with the reason. A second material failure returns to the planner (design D8).

## 6. Delivery checks and handoff

- [ ] 6.1 Check the Evidence and Acceptance Plan rows in design, one by one, and record each result in `C/evidence.md`.
- [ ] 6.2 Run `openspec validate design-routing-follow-ups-and-focus --strict` and the checkpoint whitespace check against `git merge-base HEAD main`; record.
- [ ] 6.3 Checkpoint delivery and hand off to Change Review through `session-handoff.mjs start --entry osgk-change-review`, presenting `for-owner.md` for the owner.
