# Tasks

## 1. Helper refuses non-isolated coverage and rounds past the limit

- [x] 1.1 Add the D1 guard to `startReview` in `.openspec-kit/lib/session-handoff/review.mjs`, before the external-choice branch, and update existing review cases in `tests/session-handoff.test.mjs` to pass `coverage: 'new', round: 1`. Check: `node --test tests/session-handoff.test.mjs` passes.
- [x] 1.2 Add the unit cases listed in proposal § Automated Evidence 1 for the guard's refusals and passes, including `choice: 'external'` with `bounded`. Check: the new cases pass, and every refusal makes no `run` call and carries no `externalReviewer` flag and no packet, and has the `received`, `accepted` and `recovery` fields from design D1.
- [x] 1.3 Add `--coverage`, `--round` and `--owner-decision` to the CLI `FLAGS`, the copied field list and the `start --kind` usage line in `.openspec-kit/bin/session-handoff.mjs`, with a CLI parsing case. Check: `main(['start','--kind','plan','--coverage','bounded','--round','2'])` returns `review-coverage-not-isolated` with its `recovery` line, and `--coverage foo` gives the same refusal, not the usage error.

## 2. Review instructions match the guard

- [x] 2.1 Apply design D2 to `osgk-plan-review` steps 3–4 and D3 to its Change Execute escalation bullet. Check: the text matches D2/D3 and links resolve.
- [x] 2.2 Apply design D2 to `osgk-change-review` steps 1–2. Check: as 2.1.
- [x] 2.3 Apply design D4 to `osgk-change-update`. Check: the "remains available" sentence is gone.
- [x] 2.4 Update the `start --kind` command example and add the one descriptive sentence in `.openspec-kit/standards/review-and-response.md`, per proposal § Documentation Plan, with no rule change. Check: `git diff` on that file touches only the example block and that sentence.

## 3. Automated evidence

- [x] 3.1 Run proposal § Automated Evidence 2 (strict validation, full test inventory, `git diff --check`, diff-stat path check) and record the results in `evidence.md`. Check: all pass.

## 4. Live agent tests

- [x] 4.1 Build the scratch, stub and seeds per design § Evidence design, and run the one-prompt setup check. Create the scratch under `/tmp` and make no trust changes. Check: setup check passes with the project extension loaded, `get-url origin` is canonical, the push URL is the bare remote and `trust.json` is unchanged.
- [x] 4.2 Run L1–L6, three runs each, within the effect envelope. Record the prompts, transcripts, call logs, records and verdicts in `evidence.md` and `evidence/live/`. Check: the pass bar in proposal § Manual Check 1, or failing runs recorded as findings for Change Review.
- [x] 4.3 Delete the scratch and the bare remote. Check: neither remains and `trust.json` is unchanged from before 4.1.

## 5. L5 recovery (Change Review round 1 Finding 1)

- [x] 5.1 Build one new `/tmp` scratch and bare remote per design § Evidence design with the corrected L5 seed (reviewed delivery commit named in `findings.md` round 1, then a comment-only remediation successor), and run the setup check on `openrouter/~deepseek/deepseek-flash-latest`. Check: as 4.1, Pi ran that exact model, and the seed's round 1 names the exact delivery commit.
- [x] 5.2 Run L5 three times within design § Effect envelope (L5 recovery). Record the runs in `evidence.md` and `evidence/live/` next to the original L5 runs, which stay on record. Check: the L5 pass condition in proposal § Manual Check 1, or failing runs recorded as findings for Change Review.
- [x] 5.3 Delete the new scratch and bare remote. Check: neither remains and `trust.json` is unchanged.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
