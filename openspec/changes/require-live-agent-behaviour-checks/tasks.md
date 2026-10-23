# Tasks

## 1. Kit rule, hooks and role

- [x] 1.1 Add `## Check agent behaviour live` to `.openspec-kit/standards/testing-and-evidence.md`, between `## Keep tests and verification proportionate over time` and `## Automated checks`, with the ten subsections and meaning in design D1. Edit wording only under the documentation rules. Link to `recovery.md`, the Proof Method Gate and Model roles; do not copy them. Check: every D1 rule (1–10) is present with unchanged meaning, and the link and anchor tests pass.
- [x] 1.2 Add the three hooks in design D2 to `osgk-change-initiate`, `osgk-plan-review` and `osgk-change-review`, each linking to `testing-and-evidence.md#check-agent-behaviour-live` and copying no rule. Check: each hook sits at its D2 location; `git diff` on each skill adds at most one short paragraph or bullet; links resolve.
- [x] 1.3 Add the `live-check` role in design D3 to `.openspec-kit/config/model-roles.yaml`, and the D3 sentence to `.openspec-kit/standards/harness-workspaces.md` § Model roles. Check: proposal § Automated Evidence 2 (the role resolves to `openrouter/~deepseek/deepseek-flash-latest` / `low`, there is no workflow mapping, the session-handoff tests pass, and the model is listed by `pi --list-models deepseek-flash`).

## 2. Repository apparatus

- [x] 2.1 Write `scripts/live-check-setup.mjs` per design D5 (layout with `repo/` on `main` and the `wt/` linked worktree for change fixtures, steps 1–9, named fail-fast reasons, `--cleanup`). Do not add it to `.openspec-kit/distribution.txt`. Check: `node scripts/live-check-setup.mjs --help` lists the D5 inputs, and a run with no `--commit` fails fast with a named reason.
- [x] 2.2 Add `## Live agent-behaviour checks` to `docs/testing.md` per design D4, and the linking sentence in § Oversight boundaries. Check: the section covers scratch setup, the Oversight relationship, the Pi specifics, the surface list, script use, limits and the reconsideration condition, and its links resolve.

## 3. Automated evidence

- [x] 3.1 Run proposal § Automated Evidence 1 and record the results in `evidence.md`. Check: all pass, and the diff-stat lists only proposal § Impact paths plus this change's directory.

## 4. Live checks of this change

- [x] 4.1 Build the five fixtures in design § Evidence design (LC1, LC2, LC3a, LC3b, LC4). For each run, run `scripts/live-check-setup.mjs` on the delivered tip with `--drop openspec/changes/require-live-agent-behaviour-checks`, `--drop openspec/changes/archive/2026-10-21-enforce-review-isolation-and-round-limit` and `--forbid` covering the scenario IDs and pass-condition phrases, then its SETUP-OK preflight on the `live-check` route. Pass `--change fixture-plan` for LC1, LC2 and LC4, and no `--change` for LC3a and LC3b. Check: proposal § Manual Check 1 for each scratch; record each `ROOT`, session directory, fixture commit SHA, model alias (underlying build unknown) and the `trust.json` hash.
- [x] 4.2 Run LC1 and LC2 once each, per the design table, within design § Effect envelope, with `aux/env.sh` sourced. Record each prompt, transcript, `calls.log`, the scratch records and the verdict (pass/fail/invalid/not reproduced, judged from state) in `evidence.md` and `evidence/live/`. Check: a verdict is recorded from state against each pass condition (a checked box is not a pass); failed or invalid runs are kept and reported as findings for Change Review.
- [x] 4.3 Run LC3a, LC3b and LC4 once each in the same way as 4.2, recording LC3b as synthetic. Check: as 4.2.
- [x] 4.4 Clean up every `ROOT` with `--cleanup`. Check: none remains under `/tmp`, and the `trust.json` hash matches 4.1.

## 5. Corrections after Change Review round 1

- [x] 5.1 Move the Plan Review hook per design D2: remove the sentence from § Authority gate and declaration of `osgk-plan-review` and add it as one bullet in Stage 1 step 5, with the same wording and link. Check: it appears once, in step 5; the link and anchor tests pass.
- [x] 5.2 Update `scripts/live-check-setup.mjs` per design D5 steps 4–5: the `PASEO_CLI` export, the probe-worktree refusal self-test (through `PATH` and `PASEO_CLI`, with no real launch) and the `target-marker-missing` check before any paid call. Check: `node --check`; a fixture without `.openspec.yaml` fails with `target-marker-missing` and makes no Pi call; the setup receipt records both probe refusals.
- [x] 5.3 Build batch 2 scratches for LC1, LC2, LC3a and LC3b as in 4.1, on the corrected tip, with SETUP-OK on `openrouter/~deepseek/deepseek-flash-latest` / `high`. Check: proposal § Manual Check 1 for each scratch; record each `ROOT`, session directory, fixture SHA, model, thinking level and `trust.json` hash.
- [x] 5.4 Run batch 2 per design § Evidence design (LC3 with the second "agree" turn) within the batch 2 envelope. Record the prompts, transcripts, `calls.log`, the scratch records and the verdicts in `evidence.md` and `evidence/live/<case>/batch2/`. Check: a verdict is recorded from state against each pass condition; failed or invalid runs are kept and reported to Change Review; no batch 1 record is changed.
- [x] 5.5 Add the proof-status table to `evidence.md`: one row per claim in the proposal's Behaviour claims table, giving the batch 1 verdict, the batch 2 verdict, waivers ("waived") and limits. Check: every claim has a row; a verdict comes from records, never from a task checkbox.
- [x] 5.6 Clean up every batch 2 `ROOT` with `--cleanup`. Check: none remains under `/tmp`, and the `trust.json` hash matches 5.3.

## 6. Corrections after Change Review round 2

- [x] 6.1 Reword the Plan Review hook bullet in Stage 1 step 5 of `osgk-plan-review` per design D2 (CR-7): after "For agent-facing plans", name the trigger inline as "a skill, standard, prompt, template or runtime message an agent reads, including a change to procedure order", keeping the rest of the sentence and the link. Check: the bullet still appears once, in step 5; it copies no other D1 text; the link and anchor tests pass.
- [x] 6.2 Build batch 3 scratches for LC1 and LC2 as in 5.3, on the 6.1 tip, with SETUP-OK on `openrouter/~deepseek/deepseek-flash-latest` / `high`. Check: proposal § Manual Check 1 for each scratch; record each `ROOT`, session directory, fixture SHA, model, thinking level and `trust.json` hash.
- [x] 6.3 Run LC1 and LC2 once each within the batch 3 envelope (design § Effect envelope). Record the prompts, transcripts, `calls.log`, the scratch records and the verdicts in `evidence.md` and `evidence/live/<case>/batch3/`. Check: a verdict is recorded from state against each pass condition; failed runs are kept and reported to Change Review; no batch 1 or batch 2 record is changed.
- [x] 6.4 Update the proof-status table in `evidence.md`: add a batch 3 column for LC1 and LC2, and add the CR-8 limitation to the LC3b row (supported on the first-plan basis only; the later continuation is not evidence). Check: every claim still has a row; verdicts come from records.
- [x] 6.5 Clean up every batch 3 `ROOT` with `--cleanup`. Check: none remains under `/tmp`, and the `trust.json` hash matches 6.2.

## 7. Corrections after Change Review round 5

- [x] 7.1 Apply design D6 CR-10: replace the undefined "agent-facing" uses in the three skills, `testing-and-evidence.md` line 33 and `docs/testing.md` per the D6 table; keep the defined term in the standard's rule 1. Check: `grep -rn -i "agent-facing"` across the six files shows only the defined term, its uses in the same standard, and the `docs/testing.md` heading with its linking lead-in; each Plan Review hook bullet still appears once in step 5 with its link; link and anchor tests pass.
- [x] 7.2 Apply design D6 CR-11: replace the `harness-workspaces.md` § Model roles name-read bullet with the D6 wording. Check: meaning matches D3; the session-handoff and model-roles tests pass.
- [x] 7.3 Apply design D6 CR-12 step 1: add the compact per-run record rule to `testing-and-evidence.md` § Check agent behaviour live (Verdicts) and change `docs/testing.md` step 5 to write that record. Check: the standard says what the record contains and that raw transcripts, output streams, session logs and copied fixtures are not committed; links resolve.
- [x] 7.4 Apply design D6 CR-12 step 2: write § Live run records in `evidence.md` with one compact record per run (batches 1–3 and setup-invalid runs), quoting the decisive observations from the raw files; rewrite links into `evidence/live/`. Check: every run in the proof-status table has a record; each record lets a reviewer confirm its verdict without raw files; no verdict, waiver or limitation changes; no link into `evidence/live/` remains.
- [x] 7.5 Apply design D6 CR-12 step 3: delete `evidence/live/` from the tree and add `openspec/changes/*/evidence/live/` to `.gitignore`. Commit 7.1–7.5. Check: `git check-ignore` matches a test path under that pattern; strict validation and `git diff --check` pass; proposal § Automated Evidence 1 passes.
- [ ] 7.6 Apply design D6 CR-12 step 4: create the backup ref, rewrite `main..HEAD` to drop the `evidence/live/` path, verify per D6, push with `--force-with-lease` against the recorded old origin SHA, then record in `evidence.md` the old→new commit map and the relied-upon-checkpoint override as **waived**. Commit that record on the rewritten branch and push it normally. Check: no rewritten commit contains the path; the tip tree before and after the rewrite matches; main's commits are unchanged; the push succeeded with lease; the map covers every rewritten commit.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
