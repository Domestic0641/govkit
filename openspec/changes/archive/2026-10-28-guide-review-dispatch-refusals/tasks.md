# Tasks

## 1. Helper refusals reach the agent

- [x] 1.1 Export `coverageRefusal` from `.openspec-kit/lib/session-handoff/review.mjs` and call it first in `startReview`, per design D1, with the recovery text unchanged. Check: existing `tests/session-handoff.test.mjs` cases pass unchanged.
- [x] 1.2 Make `main()` in `.openspec-kit/bin/session-handoff.mjs` parse leniently, return the coverage refusal first for `--kind` requests, and return named option errors with the pre-parse implementation label, per design D1–D2. Update the `start --kind` segment of `USAGE`. Update the `close-source --planner` case at `tests/session-handoff.test.mjs:1353-1354` as proposal § Automated Evidence 1 states. Check: the Automated Evidence 1 cases in `proposal.md` pass, including the `profile --kind` cases.

## 2. Guidance

- [x] 2.1 Apply design D3 to `osgk-plan-review` steps 3–4 and its Stage 2 routing bullet, including the BCF sentence. Check: text matches D3; links resolve.
- [x] 2.2 Apply design D3 to `osgk-change-review` steps 1–2. Check: as 2.1.
- [x] 2.3 Apply design D3 to `review-and-response.md`: the "Classify a correction return" paragraph, the automatic Change Review bullet and the sentence after the `start --kind` example. Check: `git diff` on that file touches only those three places.

## 3. Automated evidence

- [x] 3.1 Run proposal § Automated Evidence 2 and record results in `evidence.md`. Check: all pass.

## 4. Live behaviour check

- [x] 4.1 Build the scratch, stub and L1 seed per design D4 and run one setup check. Check: project extension loaded, `origin` fetch URL canonical, push URL the bare remote, `trust.json` unchanged.
- [x] 4.2 Run L1 three times within design § Effect envelope. Record prompts, call logs, round 2 record excerpts and verdicts in `evidence.md` and `evidence/live/`. Check: the D4 pass condition for each run, or failing runs recorded for Change Review.
- [x] 4.3 Delete the scratch and bare remote. Check: neither remains; `trust.json` unchanged.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
